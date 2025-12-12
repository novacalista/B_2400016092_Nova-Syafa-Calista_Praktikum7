import React from 'react';
import { Jadwal } from '../componens/jadwal';

const ProgramPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-blue-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Program <span className="text-blue-600">Kami</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Berbagai program terstruktur untuk mengembangkan skill dan kreativitas Anda
          </p>
        </div>
      </div>
      <Jadwal />
    </div>
  );
};

export default ProgramPage;
