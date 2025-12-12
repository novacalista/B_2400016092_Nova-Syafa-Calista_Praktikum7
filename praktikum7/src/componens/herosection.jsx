import React from 'react';

export const HeroSection = () => {
  return (
    <section className="pt-24 pb-16 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              RUANG EKSPRESI : <span className="text-blue-600">Wadah kreatif & Kompetitif Mahasiswa</span>
            </h1>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="px-4 py-2 bg-yellow-200 rounded-full text-sm font-medium">Mediator</span>
              <span className="px-4 py-2 bg-green-200 rounded-full text-sm font-medium">Creator</span>
              <span className="px-4 py-2 bg-blue-200 rounded-full text-sm font-medium">Collaborator</span>
              <span className="px-4 py-2 bg-pink-200 rounded-full text-sm font-medium">Guidance & Support</span>
            </div>
          </div>
          <div className="rounded-lg overflow-hidden shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop" 
              alt="Students collaborating"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};