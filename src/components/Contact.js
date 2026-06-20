import React from 'react';

export default function Contact() {
  return (
    <>
      {/* Hero Section & Locator Search */}
      <section className="relative min-h-[500px] flex items-center overflow-hidden bg-surface-container-low">
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-cover bg-center opacity-20" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAl-MdUo5WioOe1Eeyb5BzkStnQ_gWFr_MuWUDbBmb0VLPetyRg3FmU2A8-tPdNeUI9oTVlKby46RNp4ydMMfwaqzFrqC-qWKlAtyyTskOofzimj8fH1LIEq4jLlJdgKWjPmlEwilvC2jX2OVNXvSvlx2cu6dMucgGNW7r-j5vLMgCxtBjJqZ3wXTK6o30BJLTSWRyhHrJi1HdOi0W43QR2NEDPu4LoCjSoi6K1H5QEpSDa2wkcrsg5N2-k9vzdB-e8vblL260P2HY')" }}></div>
        </div>
        <div className="relative z-10 w-full max-w-container-max mx-auto px-margin-desktop py-section-gap grid grid-cols-1 lg:grid-cols-2 gap-section-gap items-center">
          <div className="space-y-6">
            <span className="inline-block px-3 py-1 rounded-full bg-secondary-container/10 text-secondary font-label-sm text-label-sm uppercase tracking-wider">Find Us Near You</span>
            <h1 className="font-display-lg text-display-lg text-primary max-w-lg">Locate Your Nearest <span className="text-secondary">MedClinical</span> Pharmacy</h1>
            <p className="text-body-lg font-body-lg text-on-surface-variant max-w-md">Our pharmacies are staffed by clinical experts ready to support your health journey with professional advice and precision care.</p>
            
            {/* Store Locator Search */}
            <div className="relative max-w-md group">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-outline">location_on</span>
              </div>
              <input className="w-full pl-12 pr-32 py-4 rounded-xl border-outline-variant bg-white focus:ring-2 focus:ring-secondary focus:border-transparent shadow-sm transition-all text-body-md font-body-md" placeholder="Enter Zip Code or City" type="text" />
              <button className="absolute right-2 top-2 bottom-2 px-6 bg-secondary text-white rounded-lg font-label-md text-label-md hover:bg-secondary-container transition-all flex items-center gap-2">
                <span>Search</span>
                <span className="material-symbols-outlined text-sm">search</span>
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-gutter">
            <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 p-6 rounded-xl space-y-4 hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 rounded-lg bg-error-container/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-error">emergency</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-primary">24/7 Care</h3>
                <p className="text-body-md font-body-md text-on-surface-variant">Select locations offer around-the-clock emergency prescription refills.</p>
              </div>
            </div>
            <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 p-6 rounded-xl space-y-4 hover:shadow-xl transition-shadow duration-300 mt-8">
              <div className="w-12 h-12 rounded-lg bg-secondary-container/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary">local_pharmacy</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-primary">500+ Labs</h3>
                <p className="text-body-md font-body-md text-on-surface-variant">Across the nation, integrated with our clinical health records system.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locator & Contact Bento Grid */}
      <section className="py-section-gap max-w-container-max mx-auto px-margin-desktop">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
          
          {/* Map & Directions Column */}
          <div className="lg:col-span-2 space-y-gutter">
            <div className="bg-white rounded-2xl overflow-hidden border border-outline-variant shadow-sm h-[500px] relative">
              <div className="absolute inset-0 bg-slate-100 flex items-center justify-center">
                <img className="w-full h-full object-cover grayscale-[20%] opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNbQTHpwarf44Bn3tslFyYcaxtYkSBb5O7f6Kbpv1mM8aUBBLglRGwlwFVacsIXkYEUdwwbPuuxGxpzO9s7ktPn4X2keaktJE-xEtwCYoyhBqr6h8U2LEWkta5hjye8wFD1RbqKq7TvNE19YHtQrp6ndEHWP2unFT43X5QB992HNASvLzpphTNlesVM5AIjr6vNH-XXoq5l4RxSlf1tAXo1a7U7UjKgA7SVH9PLIuvKF0oCD5Vd9TZFRQza3I2KbjnGGKpTDI6wVY" alt="Map View" />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-primary/5 pointer-events-none">
                  <span className="material-symbols-outlined text-secondary text-5xl mb-2">map</span>
                  <p className="text-label-md font-label-md text-primary bg-white px-4 py-2 rounded-full shadow-lg">Interactive Map Loading...</p>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6 lg:left-auto lg:right-6 lg:w-80 bg-white/80 backdrop-blur-md border border-slate-200/80 p-6 rounded-xl shadow-xl z-20">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-headline-sm text-headline-sm text-primary">Main Campus Pharmacy</h4>
                    <p className="text-label-sm font-label-sm text-on-surface-variant">0.8 miles away</p>
                  </div>
                  <span className="inline-flex px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded uppercase">Open Now</span>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-body-md">
                    <span className="material-symbols-outlined text-secondary text-sm">location_on</span>
                    <span className="text-on-surface">1221 Clinical Way, New York, NY</span>
                  </div>
                  <div className="flex items-center gap-3 text-body-md">
                    <span className="material-symbols-outlined text-secondary text-sm">schedule</span>
                    <span className="text-on-surface">Closes at 10:00 PM</span>
                  </div>
                </div>
                <button className="w-full bg-secondary text-white py-3 rounded-lg font-label-md text-label-md hover:bg-secondary-container transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined">directions</span>
                  Get Directions
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
              <div className="bg-white p-6 rounded-2xl border border-outline-variant hover:border-secondary transition-colors group cursor-pointer">
                <div className="flex justify-between items-center mb-4">
                  <h5 className="font-headline-sm text-headline-sm text-primary group-hover:text-secondary transition-colors">Downtown Wellness</h5>
                  <span className="material-symbols-outlined text-outline group-hover:text-secondary">arrow_forward_ios</span>
                </div>
                <p className="text-body-md text-on-surface-variant mb-4">55 Health Plaza, Suite 201</p>
                <div className="flex gap-4">
                  <span className="text-label-sm font-label-sm px-2 py-1 rounded bg-surface-container">Drive-Thru</span>
                  <span className="text-label-sm font-label-sm px-2 py-1 rounded bg-surface-container">Vaccinations</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Info & Form Column */}
          <div className="space-y-gutter">
            <div className="bg-primary text-on-primary p-8 rounded-2xl space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-error rounded-full flex items-center justify-center animate-pulse">
                  <span className="material-symbols-outlined text-white">call</span>
                </div>
                <div>
                  <h4 className="font-headline-sm text-headline-sm font-bold">Need Urgent Help?</h4>
                  <p className="text-on-primary-container text-body-md">24/7 Clinical Emergency Line</p>
                </div>
              </div>
              <div className="text-3xl font-extrabold tracking-tight">
                1-800-MED-URGENT
              </div>
              <div className="pt-4 border-t border-on-primary-container/20">
                <p className="text-label-sm font-label-sm opacity-80 uppercase mb-2">Standard Inquiries</p>
                <p className="text-body-lg font-headline-sm">info@medclinical.com</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-outline-variant shadow-sm space-y-6">
              <div className="space-y-1">
                <h4 className="font-headline-sm text-headline-sm text-primary">Contact Our Team</h4>
                <p className="text-body-md text-on-surface-variant">Typical response time: &lt; 2 hours</p>
              </div>
              <form className="space-y-4">
                <div className="space-y-2">
                  <label className="font-label-md text-label-md text-on-surface">Full Name</label>
                  <input className="w-full px-4 py-3 rounded-lg border-outline-variant focus:ring-secondary focus:border-secondary text-body-md" placeholder="John Doe" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="font-label-md text-label-md text-on-surface">Email Address</label>
                  <input className="w-full px-4 py-3 rounded-lg border-outline-variant focus:ring-secondary focus:border-secondary text-body-md" placeholder="john@example.com" type="email" />
                </div>
                <div className="space-y-2">
                  <label className="font-label-md text-label-md text-on-surface">Message</label>
                  <textarea className="w-full px-4 py-3 rounded-lg border-outline-variant focus:ring-secondary focus:border-secondary text-body-md" placeholder="How can we help you today?" rows="4"></textarea>
                </div>
                <button className="w-full bg-secondary text-white py-4 rounded-xl font-headline-sm text-headline-sm hover:bg-secondary-container transition-all shadow-md active:scale-[0.98]" type="button">
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}