import React, { useEffect } from 'react';
import './App.css';
import Header from './components/header/Header';
import Home from './components/home/Home';
import Aos from 'aos';
import 'aos/dist/aos.css'; // same place in the CSS order as before (it used to come in via Home)
import Record from './components/record/Record';
import Service from './components/service/Service';
import Footer from './components/footer/Footer';
import Contact from './components/contact/Contact';
import Project from './components/project/Project';
import Certifications from './components/certifications/Certifications';

// Set up the scroll fade-ins once for the whole page (it used to run in six files,
// leaving six sets of scroll/resize listeners).
Aos.init();

function App() {
  // Pause the decorative CSS animations of any section, or card inside a tall
  // section, that is off screen (see [data-offscreen] in index.css). They resume,
  // from where they stopped, a little before it scrolls into view, so nothing looks
  // different. An attribute, not a class, so React never removes it on re-render.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute('data-offscreen', !e.isIntersecting)),
      { rootMargin: '300px 0px' }
    );
    document
      .querySelectorAll('section, footer, .about-card, .cert, .project-card')
      .forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    < >
      <Header></Header>
      <main className='main'>
        <Home></Home>
      </main>
      <Record></Record>
      <Service></Service>
      <Certifications></Certifications>
      <Project></Project>
     
      <Contact></Contact>
      <Footer></Footer>
  
    </>
  );
}

export default App;
