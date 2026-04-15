import { DesignSystemTest } from './components/DesignSystemTest';

function App() {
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
      
      <header className="max-w-4xl mx-auto text-center py-20 px-6">
        <h2 className="text-5xl font-heading font-bold text-text mb-6">
          Cooking with Calm
        </h2>
        <p className="text-xl font-body text-text/80 mb-10 max-w-2xl mx-auto">
          A curated collection of recipes designed to bring peace and mindfulness into your kitchen.
        </p>
        <button className="bg-primary text-background px-8 py-3 rounded-full font-body font-medium hover:opacity-90 transition-opacity">
          Explore Recipes
        </button>
      </header>

      <section className="max-w-6xl mx-auto py-12 px-6">
        <h3 className="text-2xl font-heading font-semibold text-text mb-8 text-center">Design System Verification</h3>
        <DesignSystemTest />
      </section>
    </main>
  );
}

export default App;
