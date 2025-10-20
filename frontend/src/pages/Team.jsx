import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Linkedin, Mail } from 'lucide-react';

const Team = () => {
  const teamMembers = [
    {
      name: 'Amanjeet Yadav',
      designation: 'Founder & Secretary General',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amanjeet',
      email: 'yadavamanjeet317@gmail.com'
    },
    {
      name: 'Team Member 2',
      designation: 'Deputy Secretary General',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Member2',
      email: 'member2@antralmun.com'
    },
    {
      name: 'Team Member 3',
      designation: 'Director General',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Member3',
      email: 'member3@antralmun.com'
    },
    {
      name: 'Team Member 4',
      designation: 'Under Secretary General - Logistics',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Member4',
      email: 'member4@antralmun.com'
    },
    {
      name: 'Team Member 5',
      designation: 'Under Secretary General - Finance',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Member5',
      email: 'member5@antralmun.com'
    },
    {
      name: 'Team Member 6',
      designation: 'Head of Marketing',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Member6',
      email: 'member6@antralmun.com'
    },
    {
      name: 'Team Member 7',
      designation: 'Head of Public Relations',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Member7',
      email: 'member7@antralmun.com'
    },
    {
      name: 'Team Member 8',
      designation: 'Head of Design',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Member8',
      email: 'member8@antralmun.com'
    }
  ];

  const secretariat = teamMembers.slice(0, 5);
  const otherMembers = teamMembers.slice(5);

  return (
    <div data-testid="team-page">
      <Navbar />
      
      <div className="pt-24 pb-20 min-h-screen bg-gradient-to-b from-[#e8d5d9]/20 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl font-bold text-[#7d0d35] text-center mb-8">
            Our Team
          </h1>
          <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto mb-16">
            Meet the dedicated individuals working to make ANTRAL MUN a success
          </p>

          {/* Secretariat Section */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-[#7d0d35] text-center mb-12">
              Meet Our Secretariat
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {secretariat.map((member, index) => (
                <div
                  key={index}
                  data-testid={`secretariat-member-${index}`}
                  className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#7d0d35]/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center p-6">
                      <div className="flex gap-4">
                        <a
                          href={`mailto:${member.email}`}
                          className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
                        >
                          <Mail className="text-white" size={20} />
                        </a>
                        <a
                          href="#"
                          className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
                        >
                          <Linkedin className="text-white" size={20} />
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-bold text-[#7d0d35] mb-2">{member.name}</h3>
                    <p className="text-gray-600 text-sm">{member.designation}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Other Team Members */}
          {otherMembers.length > 0 && (
            <div>
              <h2 className="text-4xl font-bold text-[#7d0d35] text-center mb-12">
                Core Team
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {otherMembers.map((member, index) => (
                  <div
                    key={index}
                    data-testid={`team-member-${index}`}
                    className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                  >
                    <div className="relative h-72 overflow-hidden">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#7d0d35]/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center p-6">
                        <div className="flex gap-4">
                          <a
                            href={`mailto:${member.email}`}
                            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
                          >
                            <Mail className="text-white" size={20} />
                          </a>
                          <a
                            href="#"
                            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
                          >
                            <Linkedin className="text-white" size={20} />
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="p-6 text-center">
                      <h3 className="text-xl font-bold text-[#7d0d35] mb-2">{member.name}</h3>
                      <p className="text-gray-600 text-sm">{member.designation}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Join CTA */}
          <div className="mt-16 bg-gradient-to-r from-[#7d0d35] to-[#af3d65] rounded-3xl p-12 text-center text-white">
            <h2 className="text-4xl font-bold mb-4">Want to Join Our Team?</h2>
            <p className="text-lg mb-8 text-white/90">
              We're always looking for passionate individuals to join our secretariat
            </p>
            <a
              href="/secretariat"
              data-testid="join-secretariat-button"
              className="inline-block px-8 py-4 bg-white text-[#7d0d35] rounded-full font-medium hover:bg-[#e8d5d9] transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Apply for Secretariat
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Team;