import { useState } from 'react';
import { DesignSystemTest } from './components/DesignSystemTest';
import Avatar from './components/Avatar';
import ChatBubble from './components/ChatBubble';
import SuggestionChips from './components/SuggestionChips';

function App() {
  const [avatarState, setAvatarState] = useState<'idle' | 'listening' | 'talking'>('idle');
  
  const [messages, setMessages] = useState([
    { message: "Hello Natalie! I'm feeling a bit stressed today.", sender: 'user' as const, timestamp: '10:00 AM' },
    { message: "I'm sorry to hear that. Let's take a deep breath together. Would you like a calming tea recipe or a short story?", sender: 'natalie' as const, timestamp: '10:01 AM' },
    { message: "A tea recipe sounds lovely.", sender: 'user' as const, timestamp: '10:02 AM' },
    { message: "Wonderful choice. I recommend a warm Chamomile and Honey infusion. It's like a hug in a mug.", sender: 'natalie' as const, timestamp: '10:03 AM' },
  ]);

  const handleChipClick = (text: string) => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [...prev, { message: text, sender: 'user', timestamp: now }]);
    console.log(`Suggestion clicked: ${text}`);
  };

  return (
    <main className="min-h-screen bg-background">
      <nav className="p-6 flex justify-between items-center">
        <h1 className="text-2xl font-heading font-bold text-text">Natalie's Kitchen</h1>
        <div className="space-x-6 font-body text-sm">
          <a href="#" className="hover:text-primary transition-colors">Recipes</a>
          <a href="#" className="hover:text-primary transition-colors">Zen Mode</a>
          <a href="#" className="hover:text-primary transition-colors">About</a>
        </div>
      </nav>
      
      <header className="max-w-4xl mx-auto text-center py-20 px-6 flex flex-col items-center">
        <Avatar state={avatarState} />
        
        <div className="flex gap-4 mt-6">
          <button 
            onClick={() => setAvatarState('idle')} 
            className={`px-4 py-2 rounded-full text-xs font-body ${avatarState === 'idle' ? 'bg-primary text-background' : 'bg-gray-200 text-gray-600'}`}
          >
            Idle
          </button>
          <button 
            onClick={() => setAvatarState('listening')} 
            className={`px-4 py-2 rounded-full text-xs font-body ${avatarState === 'listening' ? 'bg-primary text-background' : 'bg-gray-200 text-gray-600'}`}
          >
            Listening
          </button>
          <button 
            onClick={() => setAvatarState('talking')} 
            className={`px-4 py-2 rounded-full text-xs font-body ${avatarState === 'talking' ? 'bg-primary text-background' : 'bg-gray-200 text-gray-600'}`}
          >
            Talking
          </button>
        </div>

        <h2 className="text-5xl font-heading font-bold text-text mb-6 mt-10">
          Cooking with Calm
        </h2>
        <p className="text-xl font-body text-text/80 mb-10 max-w-2xl mx-auto">
          A curated collection of recipes designed to bring peace and mindfulness into your kitchen.
        </p>
        <button className="bg-primary text-background px-8 py-3 rounded-full font-body font-medium hover:opacity-90 transition-opacity">
          Explore Recipes
        </button>
      </header>

      <section className="max-w-2xl mx-auto py-12 px-6">
        <h3 className="text-2xl font-heading font-semibold text-text mb-8 text-center">Conversation with Natalie</h3>
        <SuggestionChips 
          suggestions={["Tell me a recipe", "I need to relax", "Kitchen decor tips"]} 
          onChipClick={handleChipClick} 
        />
        <div className="flex flex-col mb-20">
          {messages.map((msg, i) => (
            <ChatBubble key={i} {...msg} />
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto py-12 px-6">
        <h3 className="text-2xl font-heading font-semibold text-text mb-8 text-center">Design System Verification</h3>
        <DesignSystemTest />
      </section>
    </main>
  );
}

export default App;
