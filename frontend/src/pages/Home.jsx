import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ChevronDown, Calendar, Users, Award, IndianRupee } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState({});
  const [currentTeamMember, setCurrentTeamMember] = useState(0);

  const targetDate = new Date('2026-05-07T00:00:00');

  const teamMembers = [
    { name: 'Amanjeet Yadav', role: 'Founder & Secretary General', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amanjeet' },
    { name: 'Team Member 2', role: 'Deputy Secretary General', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Member2' },
    { name: 'Team Member 3', role: 'Director General', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Member3' },
    { name: 'Team Member 4', role: 'Head of Logistics', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Member4' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const memberInterval = setInterval(() => {
      setCurrentTeamMember((prev) => (prev + 1) % teamMembers.length);
    }, 3000);

    return () => clearInterval(memberInterval);
  }, []);

  return (
    <div data-testid="home-page">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            background: 'linear-gradient(135deg, #7d0d35 0%, #af3d65 50%, #e996b4 100%)',
          }}
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full filter blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>

        <div className="relative z-10 text-center px-4 space-y-8">
          <div className="animate-float">
            <img
              src="https://customer-assets.emergentagent.com/job_antral-mun/artifacts/ypjldj7q_0b94ec68-fbf5-486c-89c4-2c5fc2a1aa1c.jpeg"
              alt="ANTRAL MUN Logo"
              className="mx-auto h-32 w-32 object-contain mb-8 drop-shadow-2xl"
            />
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-white tracking-tight">
            ANTRAL MUN
          </h1>
          <p className="text-xl sm:text-2xl text-white/90 max-w-2xl mx-auto">
            Second Edition - May 2026
          </p>

          {/* Countdown Timer */}
          <div data-testid="countdown-timer" className="flex justify-center gap-4 sm:gap-8 mt-12">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="text-center backdrop-blur-md bg-white/10 rounded-xl p-4 sm:p-6 min-w-[80px] sm:min-w-[100px]">
                <div className="text-3xl sm:text-5xl font-bold text-white">{value}</div>
                <div className="text-xs sm:text-sm text-white/80 uppercase mt-2">{unit}</div>
              </div>
            ))}
          </div>

          {/* Animated Register Button */}
          <button
            data-testid="hero-register-button"
            onClick={() => navigate('/registration')}
            className="relative mt-12 px-12 py-5 bg-white text-[#7d0d35] rounded-full font-bold text-lg shadow-2xl hover:shadow-white/50 transition-all duration-500 hover:scale-110 animate-bounce-slow group overflow-hidden"
          >
            <span className="relative z-10">Register Now</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#7d0d35] to-[#af3d65] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full"></div>
            <span className="relative z-10 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">Register Now</span>
          </button>

          <button
            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white animate-bounce"
          >
            <ChevronDown size={40} />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-center text-[#7d0d35] mb-16">
            About ANTRAL MUN
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-[#e8d5d9]/30 hover:bg-[#e8d5d9]/50 transition-all duration-300 hover:scale-105">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#7d0d35] mb-6">
                <Calendar className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#7d0d35] mb-3">1st Edition Success</h3>
              <p className="text-gray-600">Successfully concluded on 29-30 August 2025</p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-[#e8d5d9]/30 hover:bg-[#e8d5d9]/50 transition-all duration-300 hover:scale-105">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#7d0d35] mb-6">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#7d0d35] mb-3">Diverse Committees</h3>
              <p className="text-gray-600">Multiple committees for enriching debate experience</p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-[#e8d5d9]/30 hover:bg-[#e8d5d9]/50 transition-all duration-300 hover:scale-105">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#7d0d35] mb-6">
                <Award className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#7d0d35] mb-3">Excellence Awarded</h3>
              <p className="text-gray-600">Recognition for outstanding delegates</p>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Fee Section */}
      <section className="py-20 px-4 bg-[#e8d5d9]/20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-3 bg-white px-12 py-8 rounded-3xl shadow-xl">
            <IndianRupee className="text-[#7d0d35]" size={48} />
            <div>
              <p className="text-sm text-gray-600 uppercase tracking-wider">Registration Fee</p>
              <p className="text-5xl font-bold text-[#7d0d35]">1,600</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Carousel Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-center text-[#7d0d35] mb-16">
            Meet Our Team
          </h2>
          <div className="relative h-96 flex items-center justify-center">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                data-testid={`team-card-${index}`}
                className={`absolute transition-all duration-700 ${
                  index === currentTeamMember
                    ? 'opacity-100 scale-100 z-10'
                    : 'opacity-0 scale-75'
                }`}
              >
                <div className="bg-[#e8d5d9]/30 rounded-3xl p-8 text-center min-w-[300px] shadow-xl">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-[#7d0d35]"
                  />
                  <h3 className="text-2xl font-bold text-[#7d0d35] mb-2">{member.name}</h3>
                  <p className="text-gray-600">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-2 mt-8">
            {teamMembers.map((_, index) => (
              <button
                key={index}
                data-testid={`team-indicator-${index}`}
                onClick={() => setCurrentTeamMember(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTeamMember ? 'bg-[#7d0d35] w-8' : 'bg-[#e8d5d9]'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-bounce-slow {
          animation: bounce 2s infinite;
        }
        
        @keyframes bounce {
          0%, 100% {
            transform: translateY(-5%);
            animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
          }
          50% {
            transform: translateY(0);
            animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
          }
        }
      `}</style>
    </div>
  );
};

export default Home;