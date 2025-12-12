import React from 'react';

export const Testi = () => {
  const testimonials = [
    {
      name: "Budi Santoso",
      role: "Mahasiswa Sistem Informasi",
      text: "Pengalaman luar biasa! Saya telah belajar banyak hal dan berkembang pesat dalam project-project yang ditawarkan."
    },
    {
      name: "Budi Santoso",
      role: "Mahasiswa Sistem Informasi",
      text: "Komunitas yang supportif dan mentor yang sangat membantu dalam pengembangan skill saya di bidang teknologi."
    },
    {
      name: "Budi Santoso",
      role: "Mahasiswa Sistem Informasi",
      text: "Platform ini memberikan kesempatan untuk berkolaborasi dengan mahasiswa lain dan membuat project yang nyata."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-600 italic">{testimonial.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};