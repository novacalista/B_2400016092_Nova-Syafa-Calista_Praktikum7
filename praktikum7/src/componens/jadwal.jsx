import React from 'react';
import { Clock, Lightbulb, BookOpen, Code, TrendingUp } from 'lucide-react';

export const Jadwal = () => {
  const schedule = [
    {
      icon: <Clock className="w-8 h-8" />,
      day: "Setiap Sabtu",
      time: "13:00 - 15:00 WIB",
      description: "Sesi workshop dan kolaborasi proyek",
      bgColor: "bg-yellow-50 border-yellow-200"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      day: "Setiap Senin",
      time: "19:00 - 21:00 WIB",
      description: "Mentoring dan diskusi teknis",
      bgColor: "bg-green-50 border-green-200"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Jadwal & <span className="text-blue-600">Program Kegiatan</span>
          </h2>
          <p className="text-gray-600">
            Ikuti jadwal kegiatan kami untuk mengembangkan skill dan networking
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          {schedule.map((item, index) => (
            <div 
              key={index}
              className={`${item.bgColor} border-2 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300`}
            >
              <div className="flex items-start gap-4">
                <div className="text-blue-600">{item.icon}</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{item.day}</h3>
                  <p className="text-blue-600 font-semibold mb-2">{item.time}</p>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <Lightbulb />, title: "Career Talks", desc: "Belajar dari praktisi industri tentang karir dan peluang", bgColor: "bg-yellow-100" },
            { icon: <BookOpen />, title: "Build Course", desc: "Kelas intensif untuk membangun project dari awal hingga akhir", bgColor: "bg-green-100" },
            { icon: <Code />, title: "Project Tech", desc: "Bekerja dalam project nyata dengan teknologi terkini", bgColor: "bg-blue-100" },
            { icon: <TrendingUp />, title: "Mentoring", desc: "Bimbingan personal untuk pengembangan skill dan karir", bgColor: "bg-pink-100" }
          ].map((activity, index) => (
            <div key={index} className={`${activity.bgColor} p-6 rounded-lg hover:shadow-lg transition-shadow duration-300`}>
              <div className="text-gray-700 mb-3">{activity.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{activity.title}</h3>
              <p className="text-gray-700 text-sm">{activity.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};