import { useEffect, useRef, useState } from 'react';
import { Send, Upload, FileText, Loader2, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

const RagChat=()=> {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState('');
  const fileRef = useRef(null);
  const endRef = useRef(null);
  const API = 'http://localhost:8000';

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const uploadPDF = async (file) => {
    if (!file) return;
    if (file.type !== 'application/pdf') return alert('Please upload a PDF file');
    setUploading(true);
    setFileName(file.name);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch(`${API}/upload`, { method: 'POST', body: formData });
      const data = await res.json();
      setMessages((p) => [...p, { role: 'ai', text: data.message || 'PDF uploaded successfully.' }]);
    } catch (e) {
      setMessages((p) => [...p, { role: 'ai', text: 'Upload failed.' }]);
    }
    setUploading(false);
  };

  const askQuestion = async () => {
    if (!question.trim() || loading) return;
    const q = question;
    setMessages((p) => [...p, { role: 'user', text: q }]);
    setQuestion('');
    setLoading(true);
    try {
      const res = await fetch(`${API}/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q })
      });
      const data = await res.json();
      setMessages((p) => [...p, { role: 'ai', text: data.answer || 'No response.' }]);
    } catch (e) {
      setMessages((p) => [...p, { role: 'ai', text: 'Something went wrong.' }]);
    }
    setLoading(false);
  };

  const clearChat = () => setMessages([]);

  const onDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    uploadPDF(file);
  };

  return (
    <div className='min-h-screen bg-zinc-950 text-white flex'>
      <aside className='w-80 border-r border-zinc-800 p-5 hidden md:flex md:flex-col'>
        <h1 className='text-2xl font-bold mb-5'>RAG Assistant</h1>
        <button onClick={clearChat} className='w-full bg-white text-black rounded-2xl p-3 font-medium mb-4'>+ New Chat</button>
        <button onClick={clearChat} className='w-full bg-zinc-900 rounded-2xl p-3 flex items-center justify-center gap-2 text-sm'><Trash2 size={16}/>Clear Messages</button>
        <div className='mt-6 text-sm text-zinc-400'>Current File</div>
        <div className='mt-2 p-3 rounded-2xl bg-zinc-900 break-all'>{fileName || 'No PDF uploaded'}</div>
      </aside>

      <main className='flex-1 flex flex-col'>
        <div className='p-4 border-b border-zinc-800 flex items-center justify-between gap-3'>
          <div>
            <div className='font-semibold'>AI PDF Chat</div>
            <div className='text-xs text-zinc-400'>Ask questions from your uploaded documents</div>
          </div>
          <input ref={fileRef} type='file' accept='.pdf' hidden onChange={(e) => uploadPDF(e.target.files[0])} />
          <button onClick={() => fileRef.current.click()} className='bg-zinc-900 hover:bg-zinc-800 px-4 py-2 rounded-2xl flex items-center gap-2'>
            {uploading ? <Loader2 className='animate-spin' size={16}/> : <Upload size={16}/>} Upload PDF
          </button>
        </div>

        <div
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={onDrop}
          className={`flex-1 overflow-y-auto p-6 space-y-4 transition ${dragActive ? 'bg-zinc-900/40' : ''}`}
        >
          {messages.length === 0 && (
            <div className='h-full flex items-center justify-center'>
              <div className='max-w-xl w-full border border-dashed border-zinc-700 rounded-3xl p-10 text-center'>
                <FileText className='mx-auto mb-3 text-zinc-400'/>
                <h2 className='text-xl font-semibold mb-2'>Drop your PDF here</h2>
                <p className='text-zinc-400 mb-4'>Upload a document and start chatting with your data.</p>
                <button onClick={() => fileRef.current.click()} className='bg-white text-black px-5 py-2 rounded-2xl'>Choose PDF</button>
              </div>
            </div>
          )}

          {messages.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`max-w-3xl p-4 rounded-2xl whitespace-pre-wrap ${m.role === 'user' ? 'ml-auto bg-white text-black' : 'bg-zinc-900 border border-zinc-800'}`}>
              {m.text}
            </motion.div>
          ))}

          {loading && <div className='bg-zinc-900 border border-zinc-800 p-4 rounded-2xl w-40 flex items-center gap-2'><Loader2 className='animate-spin' size={16}/>Thinking...</div>}
          <div ref={endRef} />
        </div>

        <div className='p-4 border-t border-zinc-800'>
          <div className='max-w-4xl mx-auto bg-zinc-900 rounded-2xl p-2 flex gap-2'>
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && askQuestion()}
              placeholder='Ask about your PDF...'
              className='flex-1 bg-transparent outline-none px-3 py-2'
            />
            <button disabled={loading} onClick={askQuestion} className='bg-white text-black px-4 rounded-xl disabled:opacity-50'>
              <Send size={18} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default RagChat