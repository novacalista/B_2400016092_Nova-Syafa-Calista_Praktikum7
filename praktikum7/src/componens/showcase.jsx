import React from 'react';

export const Showcase = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Showcase <span className="text-blue-600">Student Projects</span>
          </h2>
          <p className="text-gray-600">
            Karya-karya terbaik dari mahasiswa di berbagai bidang teknologi
          </p>
        </div>
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8 hover:shadow-xl transition-shadow duration-300">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-4">
                UI/UX Design
              </span>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Creative Portfolio Platform</h3>
              <p className="text-gray-600 mb-6">
                Platform showcase karya mahasiswa dengan desain modern dan user friendly untuk berbagai karya kreatif.
              </p>
              <div className="space-y-3 mb-6">
                {['Budi Santoso', 'Budi Santoso', 'Budi Santoso'].map((name, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                    <div>
                      <p className="font-semibold text-gray-900">{name}</p>
                      <p className="text-sm text-gray-500">Mahasiswa Sistem Informasi</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                Learn More
              </button>
            </div>
            <div className="rounded-lg overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=400&fit=crop"
                alt="Project showcase"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
