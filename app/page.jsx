'use client';

import { useState } from 'react';
import { MessageCircle, Video, Book, Mic, Send, Loader2 } from 'lucide-react';

export default function HomePage() {
  const [activeMode, setActiveMode] = useState('dialogue');
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  
  const videos = [
    {
      id: 1,
      title: "Introduction to Economics - Complete Overview",
      url: "https://youtu.be/Ec19IjjvlCI",
      thumbnail: "📊",
      summary: "Comprehensive introduction covering fundamental economic principles including supply and demand, market equilibrium, and price mechanisms.",
      keyPoints: [
        "Supply and Demand basics",
        "Market Equilibrium concept",
        "Price Mechanisms in markets",
        "Consumer and Producer Surplus",
        "Elasticity fundamentals"
      ],
      examTips: [
        "Draw clear supply-demand graphs",
        "Label axes and equilibrium point",
        "Understand shifts vs movements",
        "Practice elasticity calculations",
        "Use real-world examples in answers"
      ]
    },
    {
      id: 2,
      title: "Market Structures Explained",
      url: "https://www.youtube.com/watch?v=Z_S0VA4jKes",
      thumbnail: "🏪",
      summary: "Detailed explanation of different market structures including perfect competition, monopoly, oligopoly, and monopolistic competition.",
      keyPoints: [
        "Perfect Competition characteristics",
        "Monopoly market power",
        "Oligopoly interdependence",
        "Barriers to entry",
        "Price determination in each market"
      ],
      examTips: [
        "Compare and contrast structures",
        "Know defining characteristics",
        "Provide real-world examples (Google, farmers market)",
        "Explain efficiency in each market",
        "Understand government intervention reasons"
      ]
    }
  ];

  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMessage = { role: 'user', content: inputText };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: inputText,
          mode: activeMode,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();

      const aiMessage = {
        role: 'assistant',
        content: data.response
      };

      setMessages(prev => [...prev, aiMessage]);

    } catch (error) {
      console.error('Error:', error);
      const errorMessage = {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
     
      <header className="bg-white shadow-md border-b-4 border-indigo-500">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-indigo-900 flex items-center gap-3">
                <Book className="w-8 h-8" />
                Interactive Economics Study Tool
              </h1>
              <p className="text-gray-600 mt-2">Powered by AI • Inspired by NotebookLM</p>
            </div>
            <div className="hidden md:flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                AI Active
              </div>
            </div>
          </div>
        </div>
      </header>

     
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-200">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
            <span className="text-2xl">🎯</span>
            Choose Your Study Mode
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => {
                setActiveMode('dialogue');
                clearChat();
              }}
              className={`p-6 rounded-xl border-2 transition-all transform hover:scale-105 ${activeMode === 'dialogue'
                  ? 'border-indigo-600 bg-gradient-to-br from-indigo-50 to-indigo-100 shadow-lg'
                  : 'border-gray-200 hover:border-indigo-300 bg-white'
                }`}
            >
              <div className={`w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center ${activeMode === 'dialogue' ? 'bg-indigo-600' : 'bg-gray-200'
                }`}>
                <Mic className={`w-8 h-8 ${activeMode === 'dialogue' ? 'text-white' : 'text-gray-600'}`} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Audio Dialogue</h3>
              <p className="text-sm text-gray-600">
                Interactive teacher-student conversation with AI
              </p>
            </button>

            <button
              onClick={() => {
                setActiveMode('videos');
                clearChat();
              }}
              className={`p-6 rounded-xl border-2 transition-all transform hover:scale-105 ${activeMode === 'videos'
                  ? 'border-purple-600 bg-gradient-to-br from-purple-50 to-purple-100 shadow-lg'
                  : 'border-gray-200 hover:border-purple-300 bg-white'
                }`}
            >
              <div className={`w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center ${activeMode === 'videos' ? 'bg-purple-600' : 'bg-gray-200'
                }`}>
                <Video className={`w-8 h-8 ${activeMode === 'videos' ? 'text-white' : 'text-gray-600'}`} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Video Summaries</h3>
              <p className="text-sm text-gray-600">
                Key concepts & exam tips from videos
              </p>
            </button>

            <button
              onClick={() => {
                setActiveMode('chat');
                clearChat();
              }}
              className={`p-6 rounded-xl border-2 transition-all transform hover:scale-105 ${activeMode === 'chat'
                  ? 'border-green-600 bg-gradient-to-br from-green-50 to-green-100 shadow-lg'
                  : 'border-gray-200 hover:border-green-300 bg-white'
                }`}
            >
              <div className={`w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center ${activeMode === 'chat' ? 'bg-green-600' : 'bg-gray-200'
                }`}>
                <MessageCircle className={`w-8 h-8 ${activeMode === 'chat' ? 'text-white' : 'text-gray-600'}`} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Chat Mode</h3>
              <p className="text-sm text-gray-600">
                Ask questions and get instant AI answers
              </p>
            </button>
          </div>
        </div>

       
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
        
          {activeMode === 'dialogue' && (
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center">
                    <Book className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                      Teacher-Student Dialogue
                    </h2>
                    <p className="text-sm text-gray-600">AI-powered interactive learning</p>
                  </div>
                </div>
                {messages.length > 0 && (
                  <button
                    onClick={clearChat}
                    className="px-4 py-2 text-sm bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors"
                  >
                    Clear Chat
                  </button>
                )}
              </div>

              {messages.length === 0 && (
                <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-6 mb-6 border-l-4 border-indigo-600">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xl">👨‍🏫</span>
                    </div>
                    <div>
                      <p className="text-gray-800 font-medium mb-2">Teacher:</p>
                      <p className="text-gray-700 leading-relaxed">
                        Welcome to your Economics study session! I'm your AI teacher, ready to help you understand
                        concepts from your chapter. Ask me anything about supply & demand, market structures,
                        elasticity, or any other economics topic. Let's start learning!
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''
                      }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-blue-600' : 'bg-green-600'
                      }`}>
                      <span className="text-white text-xl">
                        {msg.role === 'user' ? '🧑‍🎓' : '👨‍🏫'}
                      </span>
                    </div>
                    <div className={`flex-1 ${msg.role === 'user' ? 'text-right' : ''}`}>
                      <p className={`font-medium mb-1 ${msg.role === 'user' ? 'text-blue-800' : 'text-green-800'
                        }`}>
                        {msg.role === 'user' ? 'Student' : 'Teacher'}
                      </p>
                      <div className={`inline-block p-4 rounded-xl ${msg.role === 'user'
                          ? 'bg-blue-100 rounded-tr-none'
                          : 'bg-green-100 rounded-tl-none'
                        }`}>
                        <p className="text-gray-800 whitespace-pre-wrap">{msg.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                      <Loader2 className="w-6 h-6 text-white animate-spin" />
                    </div>
                    <div className="bg-green-100 p-4 rounded-xl rounded-tl-none">
                      <p className="text-gray-600">Teacher is thinking...</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSendMessage()}
                  placeholder="Ask your question as a student..."
                  disabled={isLoading}
                  className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-gray-100"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={isLoading || !inputText.trim()}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                  {isLoading ? 'Thinking...' : 'Ask'}
                </button>
              </div>
            </div>
          )}

          
          {activeMode === 'videos' && (
            <div className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
                  <Video className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Video Summaries & Exam Tips</h2>
                  <p className="text-sm text-gray-600">Learn from visualized concepts</p>
                </div>
              </div>

              <div className="grid gap-6">
                {videos.map(video => (
                  <div key={video.id} className="border-2 border-gray-200 rounded-xl p-6 hover:shadow-xl transition-all hover:border-purple-300">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="text-5xl">{video.thumbnail}</div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-purple-900 mb-2">
                          {video.title}
                        </h3>
                        <a
                          href={video.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 hover:underline font-medium"
                        >
                          <Video className="w-4 h-4" />
                          Watch on YouTube →
                        </a>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 mb-4 border-l-4 border-purple-600">
                      <p className="text-gray-800 leading-relaxed">{video.summary}</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-blue-50 rounded-lg p-4">
                        <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                          <span></span> Key Points to Learn
                        </h4>
                        <ul className="space-y-2">
                          {video.keyPoints.map((point, idx) => (
                            <li key={idx} className="text-gray-700 text-sm flex items-start gap-2">
                              <span className="text-blue-600 font-bold">•</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-green-50 rounded-lg p-4">
                        <h4 className="font-semibold text-green-900 mb-3 flex items-center gap-2">
                          <span></span> Exam Tips
                        </h4>
                        <ul className="space-y-2">
                          {video.examTips.map((tip, idx) => (
                            <li key={idx} className="text-gray-700 text-sm flex items-start gap-2">
                              <span className="text-green-600 font-bold">✓</span>
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        
          {activeMode === 'chat' && (
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">AI Chat Assistant</h2>
                    <p className="text-sm text-gray-600">Get instant answers to your questions</p>
                  </div>
                </div>
                {messages.length > 0 && (
                  <button
                    onClick={clearChat}
                    className="px-4 py-2 text-sm bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors"
                  >
                    Clear Chat
                  </button>
                )}
              </div>

              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-yellow-400 p-4 mb-6 rounded-lg">
                <p className="text-sm text-yellow-900 flex items-center gap-2">
                  <span className="text-xl">💡</span>
                  <span>Ask specific questions about economics concepts, definitions, calculations, or exam preparation!</span>
                </p>
              </div>

              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {messages.length === 0 && (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MessageCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <p className="text-gray-600 text-lg">Start asking questions to get help!</p>
                    <p className="text-gray-400 text-sm mt-2">Try: "Explain supply and demand" or "What is elasticity?"</p>
                  </div>
                )}
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl ${msg.role === 'user'
                        ? 'bg-blue-100 ml-12'
                        : 'bg-gray-100 mr-12'
                      }`}
                  >
                    <p className={`font-semibold mb-1 ${msg.role === 'user' ? 'text-blue-800' : 'text-gray-800'}`}>
                      {msg.role === 'user' ? '🧑‍🎓 You' : '🤖 AI Assistant'}
                    </p>
                    <p className="text-gray-800 whitespace-pre-wrap">{msg.content}</p>
                  </div>
                ))}
                {isLoading && (
                  <div className="bg-gray-100 p-4 rounded-xl mr-12">
                    <div className="flex items-center gap-3">
                      <Loader2 className="w-5 h-5 text-gray-600 animate-spin" />
                      <p className="text-gray-600">AI is thinking...</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSendMessage()}
                  placeholder="Type your economics question here..."
                  disabled={isLoading}
                  className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 disabled:bg-gray-100"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={isLoading || !inputText.trim()}
                  className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium flex items-center gap-2"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                  {isLoading ? 'Sending...' : 'Send'}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>


      <footer className="text-center py-10 text-gray-700 border-t-2 border-indigo-200 mt-16 bg-white/80 backdrop-blur">
        <p className="font-bold text-lg mb-2">Full Stack Internship Assignment</p>
        <p className="text-sm mb-1">Citrine & Sage Limited • December 2025</p>
        <p className="text-sm">Built with Next.js • Tailwind CSS • Lucide Icons • OpenAI API</p>
        <p className="text-xs mt-4 text-gray-500">
          Inspired by NotebookLM • Designed for interactive economics learning
        </p>
      </footer>
    </div>
  );
}