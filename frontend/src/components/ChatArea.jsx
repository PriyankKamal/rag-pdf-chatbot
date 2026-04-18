import { FileText, Loader2, Zap, Search, MessageSquare, ShieldCheck } from "lucide-react";
import MessageBubble from "./MessageBubble";

export default function ChatArea({ messages, loading, dragActive, setDragActive, onUpload, bottomRef, fileName }) {
  
  // Suggested actions to make the "Empty State" look like a real product
  const suggestions = [
    { icon: <Zap size={18} className="text-amber-500" />, title: "Summarize", desc: "Get a quick overview of the entire PDF content." },
    { icon: <Search size={18} className="text-blue-500" />, title: "Extract Facts", desc: "Find specific data points or dates instantly." },
    { icon: <ShieldCheck size={18} className="text-emerald-500" />, title: "Analyze Logic", desc: "Check for consistency and key arguments." },
  ];

  return (
    <div 
      className={`flex-1 overflow-y-auto px-6 py-8 transition-all duration-300 relative 
        ${dragActive ? 'bg-blue-50/50' : 'bg-white'}`}
      style={{
        backgroundImage: `radial-gradient(#e5e7eb 1px, transparent 1px)`,
        backgroundSize: '32px 32px'
      }}
      onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
      onDragLeave={() => setDragActive(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragActive(false);
        onUpload(e.dataTransfer.files[0]);
      }}
    >
      {/* Drop Zone Overlay */}
      {dragActive && (
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center border-4 border-dashed border-blue-200 m-4 rounded-3xl pointer-events-none">
          <div className="text-center">
            <div className="bg-blue-600 text-white p-4 rounded-full inline-block mb-4 shadow-xl shadow-blue-200">
              <FileText size={40} />
            </div>
            <p className="text-xl font-semibold text-gray-900">Drop your PDF here</p>
            <p className="text-gray-500">Ready to analyze your document</p>
          </div>
        </div>
      )}

      {messages.length === 0 ? (
        <div className="h-full flex flex-col items-center justify-center max-w-3xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12 animate-in fade-in zoom-in duration-500">
            <div className="w-20 h-20 rounded-3xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-6 mx-auto shadow-sm">
              <MessageSquare size={40} className="text-gray-900" strokeWidth={1.5} />
            </div>
            <h2 className="text-3xl font-bold text-gray-950 tracking-tight">AI PDF Assistant</h2>
            <p className="text-gray-500 mt-3 text-lg">
              Unlock insights from your documents using Retrieval-Augmented Generation.
            </p>
          </div>

          {/* Suggestions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
            {suggestions.map((item, i) => (
              <div 
                key={i}
                className="p-5 bg-white/50 backdrop-blur-md border border-gray-200 rounded-2xl hover:border-gray-400 hover:shadow-md transition-all cursor-default group"
              >
                <div className="mb-3 p-2 bg-gray-50 rounded-lg w-fit group-hover:bg-white transition-colors">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-gray-900 text-sm mb-1">{item.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <p className="mt-12 text-xs font-medium text-gray-400 uppercase tracking-[0.2em]">
            {fileName ? `Ready to chat with ${fileName}` : "Upload a PDF to get started"}
          </p>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto space-y-8">
          {messages.map((msg, idx) => (
            <MessageBubble key={idx} role={msg.role} text={msg.text} />
          ))}
          {loading && (
            <div className="flex items-center gap-3 text-gray-400 text-sm pl-11">
              <Loader2 size={16} className="animate-spin" />
              <span>Analyzing context...</span>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      )}
    </div>
  );
}