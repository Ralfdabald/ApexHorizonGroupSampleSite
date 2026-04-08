import Hero from './components/Hero'
import Pillars from './components/Pillars'
import CTA from './components/CTA'

function App() {
  return (
    <>
      <div className="noise-overlay" />
      <main className="bg-charcoal min-h-screen">
        <Hero />
        <Pillars />
        <CTA />
        
        <footer className="bg-charcoal py-8 border-t border-moss text-center">
          <p className="text-cream/40 font-heading tracking-widest text-sm uppercase">
            © {new Date().getFullYear()} Apex Horizon Group. All Rights Reserved.
          </p>
        </footer>
      </main>
    </>
  )
}

export default App
