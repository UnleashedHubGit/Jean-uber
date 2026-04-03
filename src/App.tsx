import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import WhoItIsFor from './components/WhoItIsFor';
import Results from './components/Results';
import HowItWorks from './components/HowItWorks';
import Services from './components/Services';
import Solution from './components/Solution';
import About from './components/About';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-dark selection:bg-accent selection:text-white">
      <Header />
      <main>
        <Hero />
        <Problem />
        <WhoItIsFor />
        <Results />
        <HowItWorks />
        <Services />
        <Solution />
        <About />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
