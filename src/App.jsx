import React, { useState, useRef, useEffect } from "react";

function App() {
  const [messages, setMessages] = useState([
    { text: "Hello! I am your TechPrint Pro 3000 AI assistant. How can I help you today?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userQuestion = input;
    setInput("");
    setMessages((prev) => [...prev, { text: userQuestion, sender: "user" }]);
    setIsLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: userQuestion }),
      });

      if (!response.ok) throw new Error("Network response error");

      const data = await response.json();
      setMessages((prev) => [...prev, { text: data.answer, sender: "bot" }]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        { text: "Could not connect to the local FastAPI server. Make sure uvicorn is running on port 8000!", sender: "bot" }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="flex flex-col h-screen bg-cover bg-center bg-no-repeat font-sans"
      style={{ 
        // A clean, bright abstract background image from Unsplash
        backgroundImage: "url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')" 
      }}
    >
      {/* Semi-transparent Glassmorphism overlay for the entire screen */}
      <div className="flex flex-col h-full bg-white/70 backdrop-blur-md">
        
        {/* Top Header */}
        <header className="bg-white/80 border-b border-gray-200/80 p-4 shadow-sm text-center backdrop-blur-sm">
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">TechPrint Pro 3000 chatbot</h1>
        </header>

        {/* Messages Feed Area */}
        {/* Messages Feed Area */}
        <main className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-sky-200 scrollbar-track-transparent">
          {/* Inner wrapper that keeps text centered while pushing scrollbar to the absolute right edge */}
          <div className="max-w-3xl w-full mx-auto space-y-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xl p-3.5 rounded-2xl shadow-sm border ${
                    msg.sender === "user"
                      ? "bg-sky-600 text-white rounded-br-none border-sky-700"
                      : "bg-white/90 text-slate-700 rounded-bl-none border-gray-100"
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-line">{msg.text}</p>
                </div>
              </div>
            ))}

            {/* Typing Loading Indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/90 border border-gray-100 p-3.5 rounded-2xl rounded-bl-none text-slate-400 text-sm flex items-center space-x-2 shadow-sm animate-pulse">
                  <span>Searching local knowledge base...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </main>

        {/* Input Form Footer */}
        <footer className="bg-white/80 border-t border-gray-200/80 p-4 backdrop-blur-sm shadow-inner">
          <form onSubmit={handleSend} className="max-w-3xl mx-auto flex space-x-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question about your local document..."
              className="flex-1 bg-white/90 text-slate-800 placeholder-slate-400 rounded-xl px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition duration-150 text-sm shadow-sm"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-sky-600 hover:bg-sky-700 disabled:bg-gray-300 text-white font-medium px-6 py-3 rounded-xl shadow-md disabled:shadow-none transition duration-150 text-sm"
            >
              Send
            </button>
          </form>
        </footer>
      </div>
    </div>
  );
}

export default App;