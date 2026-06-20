import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-surface-container-low px-margin-mobile md:px-margin-desktop py-16 md:py-24">
        <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="z-10">
            <span className="inline-block px-4 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm mb-6 uppercase tracking-wider">Trusted Clinical Care</span>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6 leading-tight">
              Your Trusted Partner for <span className="text-secondary">Health & Wellness</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-lg">
              Access professional medical advice, genuine medicines, and wellness products with the click of a button. Experience clinical excellence delivered to your door.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-grow max-w-md">
                <input className="w-full pl-12 pr-6 py-4 rounded-xl border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary-fixed transition-all text-body-md shadow-sm" placeholder="Search for vitamins, prescriptions..." type="text" />
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
              </div>
              <button className="bg-primary text-on-primary px-8 py-4 rounded-xl font-label-md text-label-md shadow-lg hover:shadow-xl transition-all">
                Find Medicines
              </button>
            </div>
            <div className="mt-8 flex items-center gap-4 text-on-surface-variant">
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                  <img className="w-full h-full object-cover" data-alt="Close-up portrait of a friendly female medical professional" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQz1hOUGgZX93wDlSloiayT5-c-Z6BEIFZIZ8cqNNtVDFZ_4ERLo6XLqPjhZvJfDzBxYBibUTC9_hXQlKhwUgB2Yd5AguLZXxiMlnlNF9BsYNRr_1tYsG1FPwOIYxj9Tk9eW9patcbLvEoGbyEB15cOKIa-lMwhdhv9hL5FOtYTkS8p2_Wxoc2pkGnxSQeNpzUaDs-6nzmZ8aDHinR_dNufxc7Zq5pG6PTVcPOSR0CyuNwfilx06Nb7zNMlM-YdjFZ-KW9UGWPxzg" alt="Doctor 1" />
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                  <img className="w-full h-full object-cover" data-alt="Portrait of a diverse male doctor" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKjfTmMMtB30QZU8iK3w0flkC42-eQj-ZNck4TEV9zALGcZpC8ZxwQVQLbblYO0FuYahw_k5PCPay72TI-_lIn4a2NO-IlQ3Wb2_BK5BiL68QUjdiXY5pf2_jOBA9A0FOglaeRPDYbOsQ_O6tQdWZzeWGVVSBZtvt7b7HyT0b1OmDtccFHugHZy53lHOBZ6X3OvxYYi3dyxrDqroPD3_TOUCM_xhPWkRR2G0HPcDWy4aqwNfdhSEZBPkRI8FrQWqu7Qnfd7ifXxIM" alt="Doctor 2" />
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                  <img className="w-full h-full object-cover" data-alt="Senior male pharmacist" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKDnTjBpjtVOq9JVbX_lTSBElg31ajxo2ZQq-FwzTKOmTAzQjby8FAaMgCbeON9-GSsIh7LIJX4W5f2mpo1pcmfDm_UJLQOCoRTJyCCIkV21h7eDHA2UCQWfiGJri8TzpiDpY9CeiqP_jEaS3wHHkruuYkVE8M1HZIJyDzqxuRYWSnmhFoqqfNpLDpJbe3BjoiSJdPy5RXwfXQ7of9EyMEVD_8hbyF12iIN0ru03nQejwSYAdYJw6ai2O0G2bsS4neH-iXi94UIcI" alt="Doctor 3" />
                </div>
              </div>
              <p className="font-label-md text-label-md">Joined by <span className="text-primary font-bold">10k+</span> active patients</p>
            </div>
          </div>
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg aspect-square">
              <div className="absolute inset-0 bg-surface-variant rounded-full blur-3xl opacity-40 scale-110"></div>
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <img className="w-full h-full object-cover" data-alt="Pharmacist assisting patient" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtqf2yCcGleyYy37FSVexMVl9nS1qLk42aq9h1R2IJUyygAEkJYQhe-RRP64nWRuEs5K4RvfWWEWAaAMtgYDx-XiED8e6DlbBtffDqg-SV-dvJrSBDAKc9tkx-K5y23fJPixRiMP4qWbMOu6oueZwxilM62bMYu8EKazXSrJ-rXfgW96g6RZO5xSUmEANmGfLpIDzmUHjvvaMZihixMKHL2ClXFaRIT1owrmHJOpS0IG4IOAwUEJ_DPMuCuWMP4OPrj1jX-sS68tQ" alt="Pharmacy Hero" />
              </div>
              <div className="absolute -bottom-6 -left-6 glass-card p-6 rounded-2xl shadow-xl flex items-center gap-4 max-w-xs border border-white">
                <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-white">verified_user</span>
                </div>
                <div>
                  <p className="font-headline-sm text-[18px] text-primary">Certified Quality</p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">FDA Approved Medicines</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category Section */}
      <section className="px-margin-mobile md:px-margin-desktop py-section-gap max-w-container-max mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="font-headline-md text-headline-md text-primary mb-2">Shop by Category</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Find exactly what you need with our specialized medical departments.</p>
          </div>
          <Link to="/medicines" className="flex items-center gap-2 font-label-md text-label-md text-secondary hover:underline group">
            View all departments
            <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          <div className="group relative overflow-hidden rounded-2xl aspect-[4/5] shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAiv8o8qhPnYmgbeEPZSRz_qziMLKzGGgPoR3XM131ZpdTyDKrWjU1VY7R2cNwGswG0xmlh12ZpQe0YbByJSAaLeNHk7ysgUMujdPCgPb6QRi6CypQ-XxbS1ISb_BGNuW4q0z7Sc7jWdlwoHkwXaEIHUarPRRhXE5s3YufaTHSmWrPDhOBS6cxk2SwdjHGnFkZdSVlum8rIRWBMsoAnhU-hrE8jJp0UGbDVK9csMxaNOpxUzv3-iKlGSCIuwvweBolfg6rg-mHi3Xk')" }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
            <div className="absolute bottom-0 p-6 w-full text-white">
              <span className="material-symbols-outlined mb-2 opacity-80">vital_signs</span>
              <h3 className="font-headline-sm text-headline-sm">Vitamins</h3>
              <p className="font-label-sm text-label-sm opacity-90 mt-1">Daily supplements & health boosts</p>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-2xl aspect-[4/5] shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC_wL0uYiOn3izOrM2LJptGWrKAotv1MYYXg0gMGaoUxKnTuSxgYf57hEi-wUxVrFN0jN0pc1d6mldKR8SbSLNK8-RQYTusLZnsSDYRPrRTpPhiW9Q0gtmwJEH0L01PFmH3KbMa2pM3rcu2SDq-rD7e5lqZ5WwGz1iekFeJ_rE7A59YUPV13MKiAveNzgPB4MCbX3XHufstMTnUk7Tk7AqFH47V0Eprzb21zJU5swmVPMIbHS_dgRoceq0PypYqvJQpCSiKfFSs92Q')" }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
            <div className="absolute bottom-0 p-6 w-full text-white">
              <span className="material-symbols-outlined mb-2 opacity-80">healing</span>
              <h3 className="font-headline-sm text-headline-sm">Pain Relief</h3>
              <p className="font-label-sm text-label-sm opacity-90 mt-1">Effective relief for every ache</p>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-2xl aspect-[4/5] shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA4TBHoMjuexTn8UGVpTCu_QHRRRRL0BAV7hAyyLG4WgBcmH1ld1YLdho9R1qOfGuRd0aDVQ5RvHUo9nLSNyC8_k2-itvxrQQqXU_M90xK2XwTDcnrswADSI1waCsKbtz-0fsXKSXmbonxUB_BdC8wd2p0EjnXUjR4dmJu6yOgxz-XJ2iRc5a_KrXAMAzGxLcbQx0zP87PN8CQl399N5bwjRaUnJFR6xqf3LnhIjdbMvHbS8nIRi3RjnLMou96QQTQRWjn91cPV6kc')" }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
            <div className="absolute bottom-0 p-6 w-full text-white">
              <span className="material-symbols-outlined mb-2 opacity-80">face</span>
              <h3 className="font-headline-sm text-headline-sm">Skin Care</h3>
              <p className="font-label-sm text-label-sm opacity-90 mt-1">Dermatologist approved care</p>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-2xl aspect-[4/5] shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD13CliOtmU7tDQcJSFCyw9j6vQzFW3hleE9bcZ5JhwNdhyntyJcHVZ70F68L1gZnyYzwZv8VhV_GbTTZsnMXoIHIlFuGGHz5UNVeUoDUV1AbC_AmGqqjp1Cci7szujFmqjsn6e4BeMfj0F5TRPv3DLlWRmNgGaWCouJJN2aXqcGfOhlVBThjtBLqPZ-bPgFM2HHQ0dBRj-ifnF1k8fkIezzXAuCAVVt7yWpuNw_w-O-Rp-le8KdElPqmpSw-KqPo1CwHRVMM2Ac-w')" }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
            <div className="absolute bottom-0 p-6 w-full text-white">
              <span className="material-symbols-outlined mb-2 opacity-80">medical_services</span>
              <h3 className="font-headline-sm text-headline-sm">First Aid</h3>
              <p className="font-label-sm text-label-sm opacity-90 mt-1">Emergency essentials for home</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-primary text-on-primary py-section-gap px-margin-mobile md:px-margin-desktop overflow-hidden">
        <div className="max-w-container-max mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-headline-md text-headline-md mb-4">The MedClinical Difference</h2>
            <p className="font-body-md text-body-md opacity-70 max-w-2xl mx-auto">We combine modern technology with human-centric clinical care to ensure you get the best pharmaceutical experience possible.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            <div className="p-8 rounded-2xl bg-primary-container border border-on-primary-container/20 hover:border-secondary transition-colors group">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-white text-[32px]">local_shipping</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm mb-4">Fast Delivery</h3>
              <p className="font-body-md text-body-md opacity-70">Get your essential medicines delivered to your doorstep within 24 hours. We prioritize your health and urgency.</p>
            </div>
            <div className="p-8 rounded-2xl bg-primary-container border border-on-primary-container/20 hover:border-secondary transition-colors group">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-white text-[32px]">verified</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm mb-4">Verified Pharmacy</h3>
              <p className="font-body-md text-body-md opacity-70">100% genuine products sourced directly from manufacturers and verified by our clinical experts.</p>
            </div>
            <div className="p-8 rounded-2xl bg-primary-container border border-on-primary-container/20 hover:border-secondary transition-colors group">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-white text-[32px]">psychiatry</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm mb-4">Expert Advice</h3>
              <p className="font-body-md text-body-md opacity-70">Chat with licensed pharmacists and doctors for consultations, refills, and professional clinical guidance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="px-margin-mobile md:px-margin-desktop py-section-gap max-w-container-max mx-auto">
        <div className="bg-surface-container shadow-sm rounded-3xl p-10 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary-fixed-dim/30 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-headline-md text-headline-md text-primary mb-4">Stay Informed on Health</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-0">Get exclusive medical advice, refill reminders, and special offers delivered to your inbox from our experts.</p>
            </div>
            <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => { e.preventDefault(); alert('Subscribed!'); }}>
              <input className="flex-grow px-6 py-4 rounded-xl border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary-fixed transition-all text-body-md" placeholder="Enter your email address" type="email" />
              <button type="submit" className="bg-primary text-on-primary px-8 py-4 rounded-xl font-label-md text-label-md whitespace-nowrap hover:bg-on-primary-fixed-variant transition-colors">Subscribe Now</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}