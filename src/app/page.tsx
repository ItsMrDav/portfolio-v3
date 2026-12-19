import Navigation from '@/components/ui/Navigation';
import Hero from '@/components/ui/Hero';
import About from '@/components/ui/About';
import Projects from '@/components/ui/Projects';
import Skills from '@/components/ui/Skills';
import Contact from '@/components/ui/Contact';

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="footer">
        <div className="footer__content">
          <p className="footer__text">
            © {new Date().getFullYear()} Davut Simsek. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
