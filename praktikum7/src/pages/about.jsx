import React from 'react';
import { Content } from '../componens/content';

const AboutPage = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Tentang <span className="text-blue-600">Ruang Ekspresi</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Platform kreatif yang menghubungkan mahasiswa dengan mentor profesional dan komunitas inovatif
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=400&fit=crop" 
              alt="About us" 
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Visi Kami</h2>
            <p className="text-gray-700 mb-6">
              Menjadi wadah terdepan bagi mahasiswa Indonesia untuk mengekspresikan kreativitas, 
              mengembangkan kompetensi, dan membangun portofolio profesional yang membuka peluang karir di industri kreatif.
            </p>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Misi Kami</h2>
            <ul className="space-y-3 text-gray-700">
              <li>✓ Menyediakan platform kolaborasi antar mahasiswa</li>
              <li>✓ Menghubungkan mahasiswa dengan mentor berpengalaman</li>
              <li>✓ Mengadakan workshop dan pelatihan berkualitas</li>
              <li>✓ Memfasilitasi showcase karya mahasiswa</li>
            </ul>
          </div>
        </div>

        <Content />
      </div>
    </section>
  );
};

export default AboutPage;

