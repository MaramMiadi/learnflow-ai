'use client';
import { useState } from 'react';

export default function LessonPage({ params }: { params: { lessonId: string } }) {
  // Mock data for the 3-column layout
  const [chatInput, setChatInput] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);

  const askAi = async () => {
    // Mock AI call
    setAiResponse("I'm analyzing the context of this lesson...");
    setTimeout(() => {
      setAiResponse("Based on the video, React's virtual DOM minimizes direct DOM manipulation by diffing trees.");
    }, 1500);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-900">
      {/* LEFT COLUMN: Lesson Tree */}
      <aside className="w-64 border-r bg-white dark:bg-gray-800 dark:border-gray-700 p-4 flex flex-col shrink-0">
        <h2 className="font-semibold px-2 mb-4">Course Syllabus</h2>
        <ul className="space-y-2 text-sm">
          <li className="px-2 py-1.5 bg-blue-50 text-blue-700 rounded-md cursor-pointer font-medium">1. Introduction to React</li>
          <li className="px-2 py-1.5 text-gray-600 hover:bg-gray-100 rounded-md cursor-pointer">2. Components & Props</li>
          <li className="px-2 py-1.5 text-gray-600 hover:bg-gray-100 rounded-md cursor-pointer">3. State & Lifecycle</li>
        </ul>
      </aside>

      {/* CENTER COLUMN: Content */}
      <main className="flex-1 overflow-y-auto p-8 border-r dark:border-gray-700">
        <h1 className="text-3xl font-bold mb-6">Introduction to React (Lesson {params.lessonId})</h1>
        
        {/* Mock Video Player container */}
        <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-lg mb-8 flex items-center justify-center relative group">
          <p className="text-white relative z-10 flex flex-col items-center">
            <span className="bg-white/20 p-4 rounded-full mb-2 cursor-pointer hover:bg-white/30 transition">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            </span>
            Lesson Video Player Placeholder
          </p>
        </div>

        <div className="prose dark:prose-invert max-w-none">
          <h2>Overview</h2>
          <p>This lesson covers the fundamentals of React, a JavaScript library for building user interfaces. You will learn about the Virtual DOM, JSX syntax, and component composition.</p>
          
          <h3>Key Concepts</h3>
          <ul>
            <li>Virtual DOM vs Real DOM</li>
            <li>Functional Components</li>
            <li>JSX structure</li>
          </ul>
        </div>
      </main>

      {/* RIGHT COLUMN: AI Tutor */}
      <aside className="w-[400px] bg-white dark:bg-gray-800 flex flex-col shrink-0">
        <div className="p-4 border-b dark:border-gray-700 flex items-center justify-between">
          <h2 className="font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            AI Tutor Context
          </h2>
          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full">Llama 3</span>
        </div>
        
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          <div className="bg-blue-50 text-blue-800 p-3 rounded-lg text-sm">
            Hello! I am your AI tutor. I have loaded the context for "Introduction to React". How can I help you today?
          </div>
          
          {aiResponse && (
            <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg text-sm">
              {aiResponse}
            </div>
          )}
        </div>

        <div className="p-4 border-t dark:border-gray-700">
          <div className="flex gap-2 mb-3">
             <button className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded">Summarize</button>
             <button className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded">Generate Quiz</button>
          </div>
          <div className="flex gap-2">
            <input 
              className="flex-1 bg-gray-50 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ask about the lesson..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
            />
            <button 
              className="bg-blue-600 text-white px-3 space-x-2 py-2 rounded-lg hover:bg-blue-700"
              onClick={askAi}
            >
              Ask
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
