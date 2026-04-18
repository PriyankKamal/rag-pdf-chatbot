import { useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatArea from "./components/ChatArea";
import ChatInput from "./components/ChatInput";

const API = "http://localhost:8000";

function App() {
  const [fileName, setFileName] = useState("");
  const [question, setQuestion] = useState("");
  // Start with an empty message array. The Sidebar handles the initial upload logic.
  const [messages, setMessages] = useState([]); 
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const addMessage = (role, text) => {
    setMessages((prev) => [...prev, { role, text }]);
  };

  const uploadPDF = async (pdf) => {
    if (!pdf || pdf.type !== "application/pdf") {
      alert("Please upload a valid PDF file");
      return;
    }

    setUploading(true);
    // Clear chat on new upload
    setMessages([]);
    setFileName(pdf.name);

    const formData = new FormData();
    formData.append("file", pdf);

    try {
      const res = await fetch(`${API}/upload`, { method: "POST", body: formData });
      const data = await res.json();
      // Add a greeting/acknowledgement message
      addMessage("ai", `Loaded: ${pdf.name}. Ask me anything about it.`);
    } catch (error) {
      addMessage("ai", `Upload failed for ${pdf.name}.`);
      setFileName("");
    } finally {
      setUploading(false);
    }
  };

  const askQuestion = async () => {
    if (!question.trim()) return;

    const q = question;
    addMessage("user", q);
    setQuestion("");
    setLoading(true);

    try {
      const res = await fetch(`${API}/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      const data = await res.json();
      addMessage("ai", data.answer || "No response found.");
    } catch (error) {
      addMessage("ai", "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-white text-gray-900 font-sans selection:bg-gray-100">
      <Sidebar 
        fileName={fileName} 
        uploading={uploading} 
        onUpload={uploadPDF} 
        onClear={() => setMessages([])} 
      />

      <main className="flex-1 flex flex-col relative">
        <ChatArea 
          messages={messages} 
          loading={loading} 
          dragActive={dragActive} 
          setDragActive={setDragActive}
          onUpload={uploadPDF}
          
          bottomRef={bottomRef}
          fileName={fileName}
        />
        
        <div className="p-6">
          <ChatInput 
            question={question} 
            setQuestion={setQuestion} 
            onSend={askQuestion} 
            uploading={uploading}
            loading={loading}
            fileName={fileName}
          />
        </div>
      </main>
    </div>
  );
}

export default App;