import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-white rounded-full"></div>
              <span className="text-xl font-bold">The Campus</span>
            </div>
            <p className="text-blue-200 text-sm">
              Wadah untuk mengekspresikan kreativitas dan mengembangkan potensi mahasiswa di bidang teknologi.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-blue-200">
              <li><a href="#" className="hover:text-white">Home</a></li>
              <li><a href="#" className="hover:text-white">About</a></li>
              <li><a href="#" className="hover:text-white">Programs</a></li>
              <li><a href="#" className="hover:text-white">Projects</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Programs</h4>
            <ul className="space-y-2 text-blue-200">
              <li><a href="#" className="hover:text-white">Career Talks</a></li>
              <li><a href="#" className="hover:text-white">Workshops</a></li>
              <li><a href="#" className="hover:text-white">Mentoring</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-blue-200">
              <li>Email: info@thecampus.com</li>
              <li>Instagram: @thecampus</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-blue-800 mt-8 pt-8 text-center text-blue-200 text-sm">
          © 2024 The Campus. All rights reserved.
        </div>
      </div>
    </footer>
  );
};