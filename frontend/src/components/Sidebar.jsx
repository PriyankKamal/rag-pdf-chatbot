import { Upload, Trash2, FileText, Loader2 } from "lucide-react";
import { useRef } from "react";

export default function Sidebar({ fileName, uploading, onUpload, onClear }) {
  const fileRef = useRef(null);

  return (
    <aside className="w-72 bg-gray-50 border-r border-gray-200 p-6 flex flex-col">
      <div className="mb-10">
        <h1 className="text-xl font-bold tracking-tight text-gray-950">RAG Chat</h1>
        <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Intelligence Platform</p>
      </div>

      <div className="flex-1 space-y-6">
        <div>
          <label className="text-xs font-medium text-gray-500 mb-3 block uppercase tracking-wider">Document</label>
          <input 
            ref={fileRef} 
            type="file" 
            accept=".pdf" 
            hidden 
            onChange={(e) => onUpload(e.target.files[0])} 
          />
          
          <button
            onClick={() => !uploading && fileRef.current.click()}
            disabled={uploading}
            className={`w-full group flex items-center gap-3 p-3 rounded-xl text-sm font-medium transition-all duration-300 border 
              ${uploading 
                ? "bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed" 
                : "bg-white border-gray-200 hover:border-gray-900 text-gray-950 hover:bg-gray-50"
              }`}
          >
            {uploading ? (
              <div className="flex items-center gap-3 w-full">
                <Loader2 className="animate-spin" size={16} />
                <span className="animate-pulse">Uploading file...</span>
              </div>
            ) : (
              <>
                <Upload size={16} />
                <span>Upload PDF</span>
              </>
            )}
          </button>
        </div>

        {fileName && !uploading && (
          <div className="bg-white border border-gray-200 p-3 rounded-xl animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center gap-2 text-gray-400 mb-1">
              <FileText size={14} />
              <span className="text-[11px] font-medium uppercase tracking-tighter">Active File</span>
            </div>
            <p className="text-sm text-gray-900 truncate font-mono">{fileName}</p>
          </div>
        )}
      </div>

      {fileName && !uploading && (
        <button
          onClick={onClear}
          className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition-colors text-sm font-medium mt-auto pt-4 border-t border-gray-100"
        >
          <Trash2 size={16} />
          Clear Chat
        </button>
      )}
    </aside>
  );
}