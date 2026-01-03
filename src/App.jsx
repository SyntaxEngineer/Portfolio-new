import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Experience from './components/Experience/Experience';
import Projects from './components/Projects/Projects';
import Education from './components/Education/Education';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer'; // <--- Import this
import Skills from './components/Skills/Skills';
import About from './components/About/About';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer /> {/* <--- Add this */}
    </div>
  );
}

export default App;