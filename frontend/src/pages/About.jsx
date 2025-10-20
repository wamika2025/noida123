import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Calendar, MapPin, Users, Trophy } from 'lucide-react';

const About = () => {
  const timeline = [
    {
      year: '2024',
      title: 'Conception',
      description: 'The vision of ANTRAL MUN was born with a mission to create a platform for diplomatic excellence.'
    },
    {
      year: 'Aug 2025',
      title: 'First Edition',
      description: 'Successfully conducted on 29-30 August 2025 with enthusiastic participation from delegates across regions.'
    },
    {
      year: 'May 2026',
      title: 'Second Edition',
      description: 'Upcoming edition with enhanced committees and improved delegate experience.'
    }
  ];

  return (
    <div data-testid="about-page">
      <Navbar />
      
      <div className="pt-24 pb-20 min-h-screen bg-gradient-to-b from-[#e8d5d9]/20 to-white">
        {/* Hero */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl font-bold text-[#7d0d35] text-center mb-8">
            About ANTRAL MUN
          </h1>
          <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto mb-16">
            Fostering diplomatic excellence and global awareness through Model United Nations
          </p>

          {/* Founder's Message */}
          <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-12 mb-20">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-shrink-0">
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Founder"
                  alt="Founder"
                  className="w-48 h-48 rounded-full border-4 border-[#7d0d35] shadow-lg"
                />
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-[#7d0d35] mb-4">Founder's Message</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Welcome to ANTRAL MUN! It gives me immense pleasure to invite you to our second edition. 
                  Our journey began with a simple vision - to create a platform where young minds could 
                  engage in meaningful dialogue on global issues.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The success of our first edition in August 2025 was beyond our expectations. The enthusiasm, 
                  intellectual rigor, and diplomatic skills displayed by our delegates inspired us to make 
                  this an annual tradition.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  As we prepare for May 2026, we promise an even more enriching experience with diverse 
                  committees, expert chair panels, and opportunities for networking with like-minded individuals 
                  passionate about international relations and diplomacy.
                </p>
                <div className="mt-6">
                  <p className="font-bold text-[#7d0d35]">Amanjeet Yadav</p>
                  <p className="text-sm text-gray-600">Founder & Secretary General</p>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-[#7d0d35] text-center mb-12">Our Journey</h2>
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-[#e8d5d9]"></div>
              <div className="space-y-12">
                {timeline.map((event, index) => (
                  <div
                    key={index}
                    data-testid={`timeline-item-${index}`}
                    className={`flex items-center ${
                      index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                    }`}
                  >
                    <div className={`w-1/2 ${
                      index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'
                    }`}>
                      <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <div className="text-2xl font-bold text-[#7d0d35] mb-2">{event.year}</div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">{event.title}</h3>
                        <p className="text-gray-600">{event.description}</p>
                      </div>
                    </div>
                    <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-[#7d0d35] border-4 border-white shadow-lg">
                      <Calendar className="text-white" size={24} />
                    </div>
                    <div className="w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* First Edition Highlights */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-[#7d0d35] text-center mb-12">
              First Edition Highlights
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#7d0d35] mb-4">
                  <Calendar className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-[#7d0d35] mb-2">2 Days</h3>
                <p className="text-gray-600">August 29-30, 2025</p>
              </div>

              <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#7d0d35] mb-4">
                  <Users className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-[#7d0d35] mb-2">100+</h3>
                <p className="text-gray-600">Delegates</p>
              </div>

              <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#7d0d35] mb-4">
                  <Trophy className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-[#7d0d35] mb-2">5</h3>
                <p className="text-gray-600">Committees</p>
              </div>

              <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#7d0d35] mb-4">
                  <MapPin className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-[#7d0d35] mb-2">Success</h3>
                <p className="text-gray-600">Memorable Experience</p>
              </div>
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#7d0d35] text-white rounded-3xl p-8 shadow-xl">
              <h3 className="text-3xl font-bold mb-4">Our Vision</h3>
              <p className="leading-relaxed">
                To become a premier platform for youth engagement in international affairs, 
                fostering critical thinking, diplomatic skills, and global citizenship among 
                young leaders who will shape tomorrow's world.
              </p>
            </div>

            <div className="bg-[#af3d65] text-white rounded-3xl p-8 shadow-xl">
              <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
              <p className="leading-relaxed">
                To provide an immersive Model United Nations experience that develops public 
                speaking, research, negotiation, and leadership skills while promoting understanding 
                of global issues and diplomatic processes.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;