import React from 'react';
import { Lightbulb, Palette, Users, Heart } from 'lucide-react';

export const Content = () => {
  const pillars = [
    {
      icon: <Lightbulb className="w-12 h-12" />,
      title: "Ekspresi",
      description: "Mengekspresikan ide dan gagasan melalui berbagai saluran yang sesuai dengan kebutuhan mereka.",
      bgColor: "bg-yellow-100"
    },
    {
      icon: <Palette className="w-12 h-12" />,
      title: "Creativitas",
      description: "Wadah untuk ide, mengajar siswa untuk berinovasi dan menciptakan karya nyata.",
      bgColor: "bg-green-100"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Collaboration",
      description: "Bekerja dengan orang lain untuk mencapai tujuan bersama dan memperluas jaringan.",
      bgColor: "bg-blue-100"
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Guidance & Support",
      description: "Memberikan bimbingan dan dukungan untuk membantu siswa mencapai tujuan mereka.",
      bgColor: "bg-pink-100"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Empat Pilar <span className="text-blue-600">Ruang Ekspresi</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Mengembangkan potensi diri mahasiswa melalui empat pilar utama untuk menciptakan lingkungan yang produktif dan inovatif.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => (
            <div 
              key={index}
              className={`${pillar.bgColor} p-8 rounded-lg hover:shadow-lg transition-shadow duration-300`}
            >
              <div className="text-gray-700 mb-4">{pillar.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{pillar.title}</h3>
              <p className="text-gray-700 text-sm">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};