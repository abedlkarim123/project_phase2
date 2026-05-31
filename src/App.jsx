import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Programs from './pages/Programs.jsx';
import Nutrition from './pages/Nutrition.jsx';
import Gallery from './pages/Gallery.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';

const pages = {
  home: <Home />,
  programs: <Programs />,
  nutrition: <Nutrition />,
  gallery: <Gallery />,
  about: <About />,
  contact: <Contact />,
};

function App() {
  const [activePage, setActivePage] = useState('home');

  return (
    <>
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main>{pages[activePage]}</main>
      <Footer />
    </>
  );
}

export default App;
