import React from 'react';
import { Showcase } from '../componens/showcase';

const Projects = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-blue-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Galeri <span className="text-blue-600">Proyek</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Karya-karya luar biasa dari mahasiswa Ruang Ekspresi
          </p>
        </div>
      </div>
      <Showcase />
    </div>
  );
};

export default Projects;
