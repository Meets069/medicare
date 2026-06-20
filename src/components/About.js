import React from 'react';

export default function About() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[716px] flex items-center pt-section-gap">
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
        <div className="relative z-10 max-w-container-max mx-auto px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
          <div className="scroll-reveal active">
            <span className="inline-block bg-surface-container px-4 py-1.5 rounded-full text-secondary font-label-sm text-label-sm mb-6 uppercase tracking-wider">Our Legacy of Care</span>
            <h1 className="font-display-lg text-display-lg text-primary mb-6">Pioneering Patient-First Clinical Excellence</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 max-w-xl">Founded on the pillars of scientific integrity and human empathy, MedClinical has evolved from a local pharmacy into a leading health destination.</p>
            <div className="flex gap-4">
              <button className="bg-primary text-on-primary px-8 py-4 rounded-lg font-label-md text-label-md shadow-lg hover:shadow-xl transition-all">Meet Our Team</button>
              <button className="border-2 border-outline text-primary px-8 py-4 rounded-lg font-label-md text-label-md hover:bg-surface-variant transition-all">View Certifications</button>
            </div>
          </div>
          <div className="hidden md:block scroll-reveal active">
            <div className="relative">
              <div className="absolute -inset-4 bg-secondary/10 rounded-2xl -rotate-2"></div>
              <img className="relative w-full aspect-square object-cover rounded-xl shadow-2xl border-4 border-surface" data-alt="Portrait of smiling female healthcare executive" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBk2kEi_Fc_v5VyKeT8CS40ksw39bDHgrk2CPrUJDSxSJOdf8kbBnrgxbz9FhwzA2kgVkdvGaW450ex6z9m7UKRKXYyDNyx5XaVYi4-n3mF4lSfhTP_QmIqxPp8nOkOp_CTQovkeZkAr8VETXj0Vva9IA5ARUeh5-iIjI9xtWNSRQFUHU70DcafHeeeMuw2s-tqAfPp3UpUQbIjjBkPMsR42UsMmGWoeJ3FZEUbMx-TeKLT0jQnaE5E4Ru6npVKx7EgMYlk0KG24pA" alt="Executive" />
            </div>
          </div>
        </div>
      </section>

      {/* Company History (Bento) */}
      <section className="py-section-gap max-w-container-max mx-auto px-margin-desktop">
        <div className="text-center mb-16 scroll-reveal active">
          <h2 className="font-headline-md text-headline-md text-primary mb-4">Decades of Trust</h2>
          <div className="w-20 h-1.5 bg-secondary mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-12 gap-[24px]">
          <div className="col-span-12 md:col-span-8 bg-surface-container-low p-10 rounded-2xl flex flex-col justify-between scroll-reveal active">
            <div>
              <span className="text-secondary font-bold text-headline-sm">1994</span>
              <h3 className="font-headline-sm text-headline-sm text-primary mt-2 mb-4">The Foundation</h3>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-lg">Dr. Elena Vance founded MedClinical with a single goal: to provide evidence-based pharmaceutical care with a personal touch.</p>
            </div>
            <div className="mt-8 flex gap-4 overflow-hidden">
              <img className="h-32 w-48 object-cover rounded-lg" data-alt="Vintage pharmacy" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfK6puC3NYyRQ-Kq4j3TjY8rNG4eIuFyyaOi7ffhP7qnoFUXZIesfTGZjIsXBYHSStaUcgk2LBguFNi6JgYoVu9bcfW9uIIB2FW7Z8-diCFKrKb-DpHe5zUTJDYzol7rQlJpZzHAeDJ9twgXg1QwoC6oq8oHnAMz8xGYpn2WiKx90YifIhh3BqIWuY28Mjl-IyDQ5HMVkzyl9MDh_sAHJPpKfiQqrEcn20tlZLDhw3zIM8q3Nmpl9UH9eb3_htqP9lA-wCM_bzlkc" alt="History 1" />
              <img className="h-32 w-48 object-cover rounded-lg" data-alt="Vintage counter" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5QjHxPN3WzlwwS6JTgPIxYkPAT5D_NNCJoRkZEEWG5x1zec8JcCct7QbX1WtN2UHtjfhxo3IPVHMCgaY0u73tqhPdwb18kOdI8fPe5jj6Ff4y8gUJC3Ma5k_33qyLywB6vwcxDyPRKSnwsBAe1cihmE5C4hlReZWheZpbCw_H6NGzQ-pnly7K3vVGXSalTRpQZsaAW7rUGqM91ACTgdZtcSEbQBD9HGjWcGzpKOj5X6ca2RMbXJfB-pRvwrs4P5zivWwl3Rt1JAo" alt="History 2" />
            </div>
          </div>
          <div className="col-span-12 md:col-span-4 bg-primary p-10 rounded-2xl text-on-primary flex flex-col justify-center scroll-reveal active">
            <span className="material-symbols-outlined text-secondary-fixed text-5xl mb-6">public</span>
            <h3 className="font-headline-sm text-headline-sm mb-4">Global Network</h3>
            <p className="font-body-md text-body-md opacity-80">By 2010, we expanded across 12 states, integrating digital refill systems to ensure patient safety never stops at our front door.</p>
          </div>
          <div className="col-span-12 md:col-span-4 bg-surface-container-highest p-10 rounded-2xl scroll-reveal active">
            <h3 className="font-headline-sm text-headline-sm text-primary mb-4">Our Vision</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">To bridge the gap between complex pharmaceutical science and daily patient wellness through transparent, accessible healthcare.</p>
            <div className="mt-6 p-4 bg-white/70 backdrop-blur-md border border-slate-200/50 rounded-xl">
              <div className="flex items-center gap-3 text-secondary">
                <span className="material-symbols-outlined">verified</span>
                <span className="font-label-md text-label-md font-bold">100% FDA Compliance</span>
              </div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-8 bg-surface-variant p-10 rounded-2xl relative overflow-hidden scroll-reveal active">
            <div className="relative z-10">
              <h3 className="font-headline-sm text-headline-sm text-primary mb-4">A Future in Precision Medicine</h3>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-md">Today, we leverage AI-driven diagnostic assistance and genomic testing to personalize every prescription, ensuring therapy is as unique as the patient.</p>
            </div>
            <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-cover bg-center hidden lg:block" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuALfeyfkQU7Eb1OitNNrvJnxul88SLsbOf-8KoD5uUHxmwuKC4_SLznPiJOHIhqKqHDg7sZJLpqRf5eb7HMfdyhVijwAVbo5JBR5AjU8N3_kUywtvl6F_wirvVGQgSGDPmAXxhuTW2OY6XAog4cm-zJ48e5QKHBga-vjtWwm7HZsLk_b_nFE-5uaa20sDljsvhffDyrLpY5Z9HQ0yGGiMsu3zunHupdaa40hl0q1A92VDvO9aGRMOuzqZ5FdyEYSxeebZxM0dG8TBs')" }}></div>
          </div>
        </div>
      </section>

      {/* Meet the Pharmacists */}
      <section className="py-section-gap max-w-container-max mx-auto px-margin-desktop">
        <div className="flex justify-between items-end mb-16 scroll-reveal active">
          <div className="max-w-xl">
            <h2 className="font-headline-md text-headline-md text-primary mb-4">The Hearts Behind the Science</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Our team of doctoral-level pharmacists brings together centuries of combined experience in clinical research and patient advocacy.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          <div className="group scroll-reveal active">
            <div className="relative overflow-hidden rounded-xl mb-4 aspect-[3/4]">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzlwT8yGZ0TWyXnWjkQwlF1-unsD8xbFIeHkO-FhT77W4pqOmDUVIsxRsmIELzXMVNpre6LAEz5efvFoSfsUs9GmQuqpBG9tCzTNSHYFdJ8rM9UwCz1UUK5Boc3XqaTfA0NPAvEbGX8qfcwBE0KDPf_P6w3EvbWKchUhB3q5tW3qfYOwqLgPx0GSP8awvDjAI_3_xBkNL-cChjnUsYLRQBucEL2Ot9BgyLYyKCoLiOweVxSsMNaDcuz2DjQkIeEO68DHJo2-RmOGw" alt="Dr. Marcus Chen" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                <p className="text-on-primary font-body-md text-sm italic">"Patient safety isn't just a protocol, it's our promise."</p>
              </div>
            </div>
            <h4 className="font-headline-sm text-[20px] text-primary">Dr. Marcus Chen</h4>
            <p className="font-label-md text-label-md text-secondary">Chief Clinical Officer</p>
          </div>
          <div className="group scroll-reveal active" style={{ transitionDelay: '100ms' }}>
            <div className="relative overflow-hidden rounded-xl mb-4 aspect-[3/4]">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp5fq0RPNM2nlHl9zknI8fOvvxLYmL_TV3XZYvOUgb52CCMPT1OlTHoG28ZRTF-KmUiZofDcdapHPSPC6ZUp7s2Y1-QUUNgxqMBLaUuoUZzt6TeGP3ThiLKWyG7TvOvm8VusFTvpgwWq8rRPAEwbh_RBDDKi76CrXf40s4IJHiW6d7ckxOTF50yf9mJj89IkghCpOl3U-VsHYqlE-IOYGWyPsF_vXzMt4V_iXNnSpqQ_cJ3cY0gDtgeDsRsMoKNknel1b3JeIe5A8" alt="Dr. Sarah Thompson" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                <p className="text-on-primary font-body-md text-sm italic">"Empowering patients through clear, clinical communication."</p>
              </div>
            </div>
            <h4 className="font-headline-sm text-[20px] text-primary">Dr. Sarah Thompson</h4>
            <p className="font-label-md text-label-md text-secondary">Senior Pediatric Specialist</p>
          </div>
          <div className="group scroll-reveal active" style={{ transitionDelay: '200ms' }}>
            <div className="relative overflow-hidden rounded-xl mb-4 aspect-[3/4]">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEQhUkJBOHhe0guvG9CgHAIGgDrWmq-DaLdtcKXEY-klU3hez0kfD0RsyO4kakyqiLJU2lh360RvNqTDKZCc94V-2utARH3fnEBJaBPWijM_Iz9hYinLgelC89rWBJiRSHFNGMk3k49NyU4dB3kpewy4stcPqMUK-Es4oqaZoiRhx9aAP9RDOTeUr2ZZ3FPaaYHwnjfaWqoWQLW_ep-FwTVjf9YyoY4O0NWJTuXCnDSR7lKQza3uJFmN2hG3xWVr8M_qU33tv3GyY" alt="Dr. Robert Miller" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                <p className="text-on-primary font-body-md text-sm italic">"Integrating traditional care with modern digital health solutions."</p>
              </div>
            </div>
            <h4 className="font-headline-sm text-[20px] text-primary">Dr. Robert Miller</h4>
            <p className="font-label-md text-label-md text-secondary">Geriatric Pharmacotherapy</p>
          </div>
          <div className="group scroll-reveal active" style={{ transitionDelay: '300ms' }}>
            <div className="relative overflow-hidden rounded-xl mb-4 aspect-[3/4]">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBi-1PlqRJJlk5cVH-v_byxxf9jn9wYZ4tzLcE6wXJgwgKJ0Sjtqx00FXoraiaWiB6L-l13Coxy3MiEfbQwcDZ-wagWyu2yHB-E4EGcO36JS-qFc9PYTCqG17Kw5QjyPMGGwERK5DvoLwqho7dBW0bsNLDevbOywy8lgy8IBmKxUgWDjdC4oTOc2bWe_yZY0Yyp5vW3RafjVrM4tQBFndFy6qlwx5MMvBjsQHqIa2xwmi2ReO0KpeYeoVwy4E3zdFB18QL4YlL4FqM" alt="Dr. Aisha Khan" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                <p className="text-on-primary font-body-md text-sm italic">"Every prescription is a step toward a healthier community."</p>
              </div>
            </div>
            <h4 className="font-headline-sm text-[20px] text-primary">Dr. Aisha Khan</h4>
            <p className="font-label-md text-label-md text-secondary">Pharmacy Operations Lead</p>
          </div>
        </div>
      </section>
    </div>
  );
}