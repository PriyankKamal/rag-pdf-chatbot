import ReactMarkdown from 'react-markdown';
import { BotMessageSquare } from "lucide-react";

export default function MessageBubble({ role, text }) {
  const isUser = role === "user";
  
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} gap-3 animate-in fade-in slide-in-from-bottom-2`}>
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center mt-1">
          <BotMessageSquare size={16} className="text-gray-900"/>
        </div>
      )}
      
      <div className={`
        max-w-[80%] px-5 py-3 rounded-2xl leading-relaxed text-[15px]
        ${isUser 
          ? 'bg-gray-950 text-white font-medium' 
          : 'bg-white border border-gray-200 text-gray-950'}
      `}>
        {isUser ? (
          text
        ) : (
          /* THIS IS THE CRITICAL PART */
          <article className="prose prose-sm md:prose-base prose-slate max-w-none prose-p:leading-relaxed prose-li:my-0">
            <ReactMarkdown>{text}</ReactMarkdown>
          </article>
        )}
      </div>
    </div>
  );
}