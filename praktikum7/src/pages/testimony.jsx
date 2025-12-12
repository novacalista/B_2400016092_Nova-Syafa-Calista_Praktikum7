import React from 'react';
import { Testi } from '../componens/testi';

const TestimonyPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-blue-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Testimoni <span className="text-blue-600">Mahasiswa</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Cerita sukses dari mahasiswa yang telah berkembang bersama kami
          </p>
        </div>
      </div>
      <Testi />
    </div>
  );
};

export default TestimonyPage;