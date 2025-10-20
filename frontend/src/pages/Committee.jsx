import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const Committee = () => {
  const [flipped, setFlipped] = useState(null);

  const committees = [
    {
      name: 'UNSC',
      fullName: 'United Nations Security Council',
      description: 'The premier forum for addressing international peace and security issues with the power to make binding decisions.',
      agenda: 'Discussing threats to international peace and security',
      chair: 'To Be Announced',
      image: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&q=80'
    },
    {
      name: 'UNHRC',
      fullName: 'United Nations Human Rights Council',
      description: 'Responsible for promoting and protecting human rights around the globe and addressing situations of human rights violations.',
      agenda: 'Addressing human rights violations worldwide',
      chair: 'To Be Announced',
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80'
    },
    {
      name: 'IPC',
      fullName: 'International Press Corps',
      description: 'Covering conference events, conducting interviews, and producing news articles about the proceedings.',
      agenda: 'Reporting on MUN proceedings',
      chair: 'To Be Announced',
      image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      name: 'Lok Sabha',
      fullName: 'Lok Sabha',
      description: 'The lower house of India\'s Parliament, where elected representatives debate and decide on national legislation.',
      agenda: 'Debating and legislating on national issues',
      chair: 'To Be Announced',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=800&q=80'
    },
    {
      name: 'AIPPM',
      fullName: 'All India Political Parties Meet',
      description: 'A platform for political parties to discuss and find consensus on issues of national importance.',
      agenda: 'Building consensus on national priorities',
      chair: 'To Be Announced',
      image: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&q=80'
    }
  ];

  const handleFlip = (index) => {
    setFlipped(flipped === index ? null : index);
  };

  return (
    <div data-testid="committee-page">
      <Navbar />
      
      <div className="pt-24 pb-20 min-h-screen bg-gradient-to-b from-[#e8d5d9]/20 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl font-bold text-[#7d0d35] text-center mb-8">
            Our Committees
          </h1>
          <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto mb-16">
            Explore our diverse range of committees, each offering unique challenges and learning opportunities
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {committees.map((committee, index) => (
              <div
                key={index}
                data-testid={`committee-card-${index}`}
                className="relative h-96 perspective-1000"
                onClick={() => handleFlip(index)}
                onMouseEnter={() => window.innerWidth >= 768 && handleFlip(index)}
                onMouseLeave={() => window.innerWidth >= 768 && handleFlip(null)}
              >
                <div
                  className={`relative w-full h-full transition-transform duration-700 transform-style-3d cursor-pointer ${
                    flipped === index ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front */}
                  <div className="absolute w-full h-full backface-hidden rounded-3xl overflow-hidden shadow-xl">
                    <div
                      className="w-full h-full bg-cover bg-center relative"
                      style={{
                        backgroundImage: `url(${committee.image})`,
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-[#7d0d35]/90 via-[#7d0d35]/50 to-transparent"></div>
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <h3 className="text-3xl font-bold text-white mb-2">{committee.name}</h3>
                        <p className="text-white/90 text-sm">{committee.fullName}</p>
                      </div>
                    </div>
                  </div>

                  {/* Back */}
                  <div className="absolute w-full h-full backface-hidden rotate-y-180 rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br from-[#7d0d35] to-[#af3d65] p-6 flex flex-col justify-center">
                    <h3 className="text-2xl font-bold text-white mb-4">{committee.name}</h3>
                    <p className="text-white/90 text-sm mb-4 leading-relaxed">{committee.description}</p>
                    <div className="space-y-2">
                      <div className="bg-white/10 rounded-lg p-3">
                        <p className="text-xs text-white/70 uppercase tracking-wider mb-1">Agenda</p>
                        <p className="text-white text-sm">{committee.agenda}</p>
                      </div>
                      <div className="bg-white/10 rounded-lg p-3">
                        <p className="text-xs text-white/70 uppercase tracking-wider mb-1">Chairperson</p>
                        <p className="text-white text-sm">{committee.chair}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-[#e8d5d9]/30 rounded-3xl p-8 text-center">
            <h2 className="text-3xl font-bold text-[#7d0d35] mb-4">Ready to Join?</h2>
            <p className="text-gray-600 mb-6">Register now and select your preferred committees</p>
            <a
              href="/registration"
              data-testid="committee-register-button"
              className="inline-block px-8 py-4 bg-[#7d0d35] text-white rounded-full font-medium hover:bg-[#af3d65] transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Register Now
            </a>
          </div>
        </div>
      </div>

      <Footer />

      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
};

export default Committee;