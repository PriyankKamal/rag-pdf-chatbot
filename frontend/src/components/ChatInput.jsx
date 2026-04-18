import { SendHorizonal, Lock } from "lucide-react";

export default function ChatInput({ question, setQuestion, onSend, loading, uploading, fileName }) {
  // Logic: Block if loading, if uploading, if no text, OR if no file exists
  const isLocked = uploading || !fileName;
  const showLoading = loading || uploading;

  return (
    <div className="max-w-4xl mx-auto relative group">
      <div className={`relative flex items-center border rounded-2xl overflow-hidden transition-all duration-500 shadow-lg
        ${uploading 
          ? "bg-gray-50 border-gray-200 ring-4 ring-gray-100/50" 
          : "bg-gray-100 border-gray-200 focus-within:border-gray-400 focus-within:bg-white"
        }`}
      >
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !showLoading && onSend()}
          // Update placeholder based on state
          placeholder={
            uploading 
              ? "Please wait, indexing document..." 
              : fileName 
                ? `Query ${fileName}...` 
                : "Upload a PDF to start chatting"
          }
          disabled={isLocked || loading}
          className="flex-1 bg-transparent px-6 py-4 outline-none text-[15px] text-gray-900 disabled:placeholder:text-gray-400 transition-opacity duration-300"
        />

        <button
          onClick={onSend}
          disabled={isLocked || loading || !question.trim()}
          className={`mr-2 p-3 rounded-xl transition-all duration-300
            ${uploading 
              ? "bg-gray-200 text-gray-400" 
              : "bg-gray-950 text-white hover:bg-gray-800 disabled:opacity-10"
            }`}
        >
          {uploading ? <Lock size={18} /> : <SendHorizonal size={18} />}
        </button>
      </div>
      
      {/* Visual Indicator for the lock */}
      {uploading && (
        <div className="absolute -top-8 left-0 right-0 flex justify-center">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] animate-pulse">
            Processing engine active...
          </span>
        </div>
      )}
    </div>
  );
}