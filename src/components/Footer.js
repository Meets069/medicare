import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full py-section-gap px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-gutter bg-primary text-on-primary">
      <div className="col-span-1 md:col-span-1">
        <Link to="/" className="flex items-center gap-base mb-6">
          <span className="material-symbols-outlined text-secondary-fixed text-3xl">medical_services</span>
          <span className="text-headline-sm font-headline-sm text-on-primary font-bold">MedClinical</span>
        </Link>
        <p className="mt-6 font-body-md text-body-md opacity-80 leading-relaxed text-on-primary-container">
          Empowering patients through clinical excellence and modern pharmaceutical logistics. Your health is our priority.
        </p>
      </div>
      <div>
        <h4 className="font-label-md text-label-md text-secondary-fixed mb-6 uppercase tracking-wider">Services</h4>
        <ul className="space-y-4">
          <li><Link to="/medicines" className="font-body-md text-body-md opacity-80 hover:opacity-100 transition-opacity text-on-primary-container">Online Pharmacy</Link></li>
          <li><Link to="/about" className="font-body-md text-body-md opacity-80 hover:opacity-100 transition-opacity text-on-primary-container">Doctor Consultation</Link></li>
          <li><Link to="/medicines" className="font-body-md text-body-md opacity-80 hover:opacity-100 transition-opacity text-on-primary-container">Prescription Refill</Link></li>
          <li><Link to="/contact" className="font-body-md text-body-md opacity-80 hover:opacity-100 transition-opacity text-on-primary-container">Health Checkup</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-label-md text-label-md text-secondary-fixed mb-6 uppercase tracking-wider">Company</h4>
        <ul className="space-y-4">
          <li><Link to="/about" className="font-body-md text-body-md opacity-80 hover:opacity-100 transition-opacity text-on-primary-container">About Us</Link></li>
          <li><Link to="/about" className="font-body-md text-body-md opacity-80 hover:opacity-100 transition-opacity text-on-primary-container">Our Experts</Link></li>
          <li><Link to="/about" className="font-body-md text-body-md opacity-80 hover:opacity-100 transition-opacity text-on-primary-container">Careers</Link></li>
          <li><Link to="/about" className="font-body-md text-body-md opacity-80 hover:opacity-100 transition-opacity text-on-primary-container">Press</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-label-md text-label-md text-secondary-fixed mb-6 uppercase tracking-wider">Legal</h4>
        <ul className="space-y-4">
          <li><Link to="/" className="font-body-md text-body-md opacity-80 hover:opacity-100 transition-opacity text-on-primary-container">Privacy Policy</Link></li>
          <li><Link to="/" className="font-body-md text-body-md opacity-80 hover:opacity-100 transition-opacity text-on-primary-container">Terms of Service</Link></li>
          <li><Link to="/" className="font-body-md text-body-md opacity-80 hover:opacity-100 transition-opacity text-on-primary-container">FDA Compliance</Link></li>
          <li><Link to="/contact" className="font-body-md text-body-md opacity-80 hover:opacity-100 transition-opacity text-on-primary-container">Emergency Care</Link></li>
        </ul>
      </div>
      <div className="col-span-1 md:col-span-4 pt-12 mt-12 border-t border-on-primary/10">
        <p className="font-body-md text-body-md opacity-60 text-center">
          © 2026 MedClinical Healthcare. All rights reserved. Health Disclaimer: Information provided is for educational purposes only.
        </p>
      </div>
    </footer>
  );
}