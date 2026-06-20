import React from 'react';

export default function Medicines() {
  return (
    <div className="max-w-container-max mx-auto px-margin-desktop mb-section-gap">
      {/* Refill CTA Banner */}
      <section className="mb-12 relative overflow-hidden rounded-xl bg-primary-container p-8 md:p-12 text-on-primary-container flex flex-col md:flex-row items-center justify-between gap-gutter">
        <div className="relative z-10 max-w-xl">
          <span className="font-label-sm text-label-sm tracking-widest text-secondary-fixed-dim uppercase">Quick Service</span>
          <h2 className="mt-2 font-headline-md text-headline-md text-surface-bright mb-4">Run out of your medication?</h2>
          <p className="font-body-md text-body-md text-on-primary-container mb-6 opacity-90">Upload your existing prescription or select from your medical history to order a refill in seconds. Secure delivery within 24 hours.</p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-3 bg-secondary text-on-secondary rounded-lg font-label-md text-label-md font-bold flex items-center gap-2 hover:bg-secondary-container transition-all">
              <span className="material-symbols-outlined" data-icon="clinical_notes">clinical_notes</span>
              Refill Prescription
            </button>
            <button className="px-8 py-3 border border-on-primary-container/30 text-surface-bright rounded-lg font-label-md text-label-md hover:bg-white/10 transition-all">
              View History
            </button>
          </div>
        </div>
        <div className="relative w-full md:w-1/3 h-48 md:h-64 mt-8 md:mt-0">
          <div className="absolute inset-0 opacity-20 flex items-center justify-center">
            <span className="material-symbols-outlined text-[12rem]" data-icon="medication">medication</span>
          </div>
          <img className="w-full h-full object-contain rounded-lg relative z-10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGLZN8lnns50zdexzEfPNDwAoFcAfy9Y9BbnYQlmXF2mHF56tehFrokvNzyuYh9TrRYTEE5OVlfQrJlaJEqo2mHLzL0NRPjgX_bdr7_ItJI6p0GHDmBM57KN9RPds8zmIjObkfNN4Gzeg-0TltX8r0VpPyFRi6ddfHgJc4xjdeiBn79QR313mSFvh59fwoKR4OsQNsmX6oig_ycmwVYdr-cmhKnKOf9KUKfYFYFi5YxSo1Bal2uzm2PVY4jEBaRaw1CEs6XCX-S0w" alt="Medication Assortment" />
        </div>
      </section>

      <div className="flex flex-col lg:flex-row gap-gutter">
        {/* Sidebar Filter */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="sticky top-24 space-y-8 bg-white p-6 rounded-xl border border-outline-variant/30 shadow-sm">
            <div>
              <h3 className="font-label-md text-label-md text-on-surface mb-4 flex items-center justify-between">
                Categories
                <span className="material-symbols-outlined text-sm">filter_list</span>
              </h3>
              <div className="space-y-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input defaultChecked className="w-5 h-5 rounded border-outline-variant text-secondary focus:ring-secondary/20" type="checkbox" />
                  <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-secondary transition-colors">All Medicines</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="w-5 h-5 rounded border-outline-variant text-secondary focus:ring-secondary/20" type="checkbox" />
                  <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-secondary transition-colors">Cardiovascular</span>
                </label>
                {/* Add remaining checkboxes here */}
              </div>
            </div>
            <div className="pt-6 border-t border-outline-variant/30">
              <h3 className="font-label-md text-label-md text-on-surface mb-4">Price Range</h3>
              <div className="space-y-4">
                <input className="w-full accent-secondary" max="500" min="0" step="10" type="range" />
                <div className="flex justify-between items-center text-label-sm font-label-sm text-on-surface-variant">
                  <span>$0</span>
                  <span>$500+</span>
                </div>
              </div>
            </div>
            <button className="w-full py-2 bg-surface-container text-secondary rounded-lg font-label-md text-label-md hover:bg-surface-container-high transition-colors">Clear All Filters</button>
          </div>
        </aside>

        {/* Main Content Grid */}
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="font-headline-sm text-headline-sm text-primary">Medicine Catalog</h1>
              <p className="font-body-md text-body-md text-on-surface-variant">Showing 1-12 of 156 products</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative flex-1 md:w-64">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60">search</span>
                <input className="w-full pl-10 pr-4 py-2 bg-white border border-outline-variant/30 rounded-lg focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none text-body-md" placeholder="Search medicines..." type="text" />
              </div>
              <select className="bg-white border border-outline-variant/30 rounded-lg py-2 px-4 font-label-md text-label-md text-on-surface-variant outline-none focus:border-secondary">
                <option>Sort by: Popularity</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest Arrivals</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-gutter">
            {/* Product Card 1 */}
            <div className="group bg-white rounded-xl border border-outline-variant/30 p-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col">
              <div className="relative w-full aspect-square mb-4 bg-surface-container-low rounded-lg overflow-hidden">
                <div className="absolute top-2 left-2 z-10 px-2 py-1 bg-error/10 text-error text-[10px] font-bold rounded flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">description</span>
                  PRESCRIPTION REQ
                </div>
                <img className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcyeQdzt2RZTWbMR5_iCbkq236ZUiobFOi2i0B_js7SEsJi7Z_R_UmRC7_SSJ8Fjn6NAzPzex4rftThh_FaVqk5WyfY7Oegy9ghXLodBSBTdgI9xQH9yagc0iF5nl6-HcQsYqNNC7BxhAbuOrZHQjQDFWwFuWYw_FZbFLU92PNOicNqYms5i9d4PqtNB8LdJFC5l-rZRpnUyPsxc1gXs4TFj0DUTzgpZWZAhFzVMZiP_WJnzt6uo-soFZJhWqiB1smZY46N9GPDLI" alt="Product 1" />
                <button className="absolute bottom-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm shadow-md rounded-full flex items-center justify-center text-on-surface hover:bg-secondary hover:text-on-secondary transition-all">
                  <span className="material-symbols-outlined">favorite</span>
                </button>
              </div>
              <div className="flex-1">
                <span className="text-label-sm font-label-sm text-secondary tracking-wide uppercase">Cardiology</span>
                <h3 className="font-headline-sm text-[18px] text-primary mt-1 mb-2">Metoprolol Succinate ER</h3>
                <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2 mb-4">Extended-release tablets for blood pressure management and chest pain prevention.</p>
              </div>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-outline-variant/30">
                <div className="flex flex-col">
                  <span className="text-label-sm font-label-sm text-on-surface-variant line-through opacity-60">$32.50</span>
                  <span className="text-headline-sm text-primary font-bold">$24.99</span>
                </div>
                <button className="bg-secondary text-on-secondary px-4 py-2 rounded-lg font-label-md text-label-md flex items-center gap-2 hover:bg-secondary-container active:scale-95 transition-all">
                  <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                  Add to Cart
                </button>
              </div>
            </div>
            
            {/* Product Card 2 */}
            <div className="group bg-white rounded-xl border border-outline-variant/30 p-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col">
              <div className="relative w-full aspect-square mb-4 bg-surface-container-low rounded-lg overflow-hidden">
                <img className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjDLgr9AS52i0QT6JVWXjuRT3VbY4N93915T8OnQ3a0VBSsa8VLJjwIRyjJ4NNQB9QTOvsLZVX9nn_ZQg33g9qMJlKjCwBL6Qwas2JsnpJOfAMS95XThfE-WpTH0TKspsfN-9EbVZfr6lj7OWWckruEYVVfkbsQWsYJvAZqCEwiSQT6S8RMU53HMH9UNc_I8BeucQntMc0snGYwss03tfPTFXklZlqGe2RMEoZ3E1y9BzJkRN-HjLNLhNGCI6sM5KXulsLhWZ61T8" alt="Product 2" />
                <button className="absolute bottom-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm shadow-md rounded-full flex items-center justify-center text-on-surface hover:bg-secondary hover:text-on-secondary transition-all">
                  <span className="material-symbols-outlined">favorite</span>
                </button>
              </div>
              <div className="flex-1">
                <span className="text-label-sm font-label-sm text-secondary tracking-wide uppercase">General Wellness</span>
                <h3 className="font-headline-sm text-[18px] text-primary mt-1 mb-2">Immune Support Complex</h3>
                <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2 mb-4">High-potency Vitamin C, Zinc, and Elderberry for daily immune system fortification.</p>
              </div>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-outline-variant/30">
                <div className="flex flex-col">
                  <span className="text-headline-sm text-primary font-bold">$18.50</span>
                </div>
                <button className="bg-secondary text-on-secondary px-4 py-2 rounded-lg font-label-md text-label-md flex items-center gap-2 hover:bg-secondary-container active:scale-95 transition-all">
                  <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                  Add to Cart
                </button>
              </div>
            </div>
            {/* You can add the remaining cards using this same structure */}
          </div>
        </div>
      </div>
    </div>
  );
}