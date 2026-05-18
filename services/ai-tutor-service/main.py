from fastapi import FastAPI, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
import os
import requests
import json
import redis
from typing import Optional, List
from groq import Groq

app = FastAPI(title="LearnFlow AI Tutor Service")

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
REDIS_HOST = os.getenv("REDIS_HOST", "redis")
COURSE_SERVICE_URL = os.getenv("COURSE_SERVICE_URL", "http://course-service:8000")

# Initialize Groq client
groq_client = Groq(api_key=GROQ_API_KEY) if GROQ_API_KEY else None

# Redis for memory
r = redis.Redis(host=REDIS_HOST, port=6379, decode_responses=True)

class ChatRequest(BaseModel):
    userId: str
    courseId: str
    lessonId: str
    question: str

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "ai-tutor-service"}

def get_lesson_content(lesson_id: str):
    # Retrieve lesson detailed content from course-service (simpler than passing huge content in req)
    try:
        res = requests.get(f"{COURSE_SERVICE_URL}/lessons/{lesson_id}", timeout=5)
        if res.ok:
            data = res.json()
            return data.get("content", "Lesson context unavailable.")
        return "Lesson Content: General educational guidance."
    except Exception as e:
        print(f"Course Service Context Error: {e}")
        return "Lesson context currently unavailable."

def get_history(user_id: str, lesson_id: str):
    key = f"chat:{user_id}:{lesson_id}"
    history = r.lrange(key, -10, -1) # Last 10 messages
    return [json.loads(m) for m in history]

def save_message(user_id: str, lesson_id: str, role: str, content: str):
    key = f"chat:{user_id}:{lesson_id}"
    r.rpush(key, json.dumps({"role": role, "content": content}))
    r.expire(key, 3600 * 24) # 24h memory

@app.post("/ask")
async def ask_tutor(req: ChatRequest):
    context = get_lesson_content(req.lessonId)
    history = get_history(req.userId, req.lessonId)
    
    # Build messages for Groq
    messages = [
        {
            "role": "system", 
            "content": (
                f"You are the LearnFlow AI Tutor. Your goal is to help students master their lessons.\n"
                f"Context for this lesson: {context}\n"
                f"Guidelines:\n"
                f"- Be concise but encouraging.\n"
                f"- Use educational analogies.\n"
                f"- If the student is stuck, don't just give the answer; guide them.\n"
            )
        }
    ]
    
    # Add history
    for msg in history:
        messages.append({"role": msg.get("role", "user"), "content": msg.get("content", "")})
        
    messages.append({"role": "user", "content": req.question})

    try:
        # Save user message
        save_message(req.userId, req.lessonId, "user", req.question)

        # Streaming response from Groq
        def generate():
            if not groq_client:
                yield "Error: GROQ_API_KEY not configured"
                return
                
            chat_completion = groq_client.chat.completions.create(
                messages=messages,
                model="llama-3.1-8b-instant",
                stream=True
            )
            
            full_response = ""
            for chunk in chat_completion:
                if chunk.choices[0].delta.content:
                    text = chunk.choices[0].delta.content
                    full_response += text
                    yield text
                    
            # Save AI response at the end
            save_message(req.userId, req.lessonId, "assistant", full_response)

        return StreamingResponse(generate(), media_type="text/plain")

    except Exception as e:
        print(f"AI Service Error: {e}")
        raise HTTPException(status_code=500, detail="AI Tutor is currently busy.")

@app.get("/history/{user_id}/{lesson_id}")
def fetch_history(user_id: str, lesson_id: str):
    return {"history": get_history(user_id, lesson_id)}

@app.delete("/history/{user_id}/{lesson_id}")
def clear_history(user_id: str, lesson_id: str):
    key = f"chat:{user_id}:{lesson_id}"
    r.delete(key)
    return {"status": "cleared"}
