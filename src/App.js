import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Import the Layout component (which contains Navbar and Footer)
import Layout from './components/Layout';

import Home from './components/Home';
import Medicines from './components/Medicines';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* The Layout component wraps all the routes inside it */}
        <Route path="/" element={<Layout />}>
          {/* Default route (loads Home page at "/") */}
          <Route index element={<Home />} />
          
          {/* Nested routes for the other pages */}
          <Route path="medicines" element={<Medicines />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;