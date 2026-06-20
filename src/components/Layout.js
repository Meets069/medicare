import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen flex flex-col selection:bg-secondary-container selection:text-white">
      <Navbar />
      {/* The pt-20 ensures the content isn't hidden behind the fixed Navbar */}
      <main className="flex-grow pt-20">
        {/* Outlet acts as a placeholder for the current page component */}
        <Outlet /> 
      </main>
      <Footer />
    </div>
  );
}