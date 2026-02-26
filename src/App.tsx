import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Solution } from './components/Solution';
import { Concept } from './components/Concept';
import { Features } from './components/Features';
import { Authority } from './components/Authority';
import { CTA } from './components/CTA';

function App() {
  return (
    <div className="min-h-screen bg-bg-dark text-text-main selection:bg-primary/30">
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Concept />
        <Features />
        <Authority />
        <CTA />
      </main>

      {/* Simple Footer */}
      <footer className="py-8 bg-[#05080f] text-center text-text-muted/50 text-sm border-t border-white/5">
        <p>&copy; {new Date().getFullYear()} Disciplina. Powered by HI — Human Intelligence.</p>
      </footer>
    </div>
  );
}

export default App;
