import React from 'react';

interface ChatBubbleProps {
  message: string;
  sender: 'user' | 'natalie';
  timestamp: string;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ message, sender, timestamp }) => {
  const isUser = sender === 'user';

  return (
    <div className={`flex w-full mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div 
        className={`max-w-[80%] px-5 py-3 shadow-sm ${
          isUser 
            ? 'bg-accent text-text rounded-3xl rounded-br-none' 
            : 'bg-primary/20 text-text rounded-3xl rounded-bl-none'
        }`}
      >
        <p className="font-body text-sm leading-relaxed">
          {message}
        </p>
        <span className="block text-[10px] text-text/50 mt-1 text-right font-body">
          {timestamp}
        </span>
      </div>
    </div>
  );
};

export default ChatBubble;
