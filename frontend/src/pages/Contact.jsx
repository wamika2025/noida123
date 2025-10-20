import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Mail, Phone, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    query: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(`${API}/contact`, formData);
      toast.success('Message sent successfully!');
      setFormData({ name: '', email: '', phone: '', query: '' });
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div data-testid="contact-page">
      <Navbar />
      
      <div className="pt-24 pb-20 min-h-screen bg-gradient-to-b from-[#e8d5d9]/20 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl font-bold text-[#7d0d35] text-center mb-8">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto mb-16">
            Have questions? We'd love to hear from you.
          </p>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-[#7d0d35] mb-8">Get in Touch</h2>
                
                {/* Founder Contact */}
                <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
                  <h3 className="text-xl font-bold text-[#7d0d35] mb-4">Founder & Secretary General</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-gray-700">
                      <div className="w-10 h-10 rounded-full bg-[#e8d5d9] flex items-center justify-center flex-shrink-0">
                        <Phone size={20} className="text-[#7d0d35]" />
                      </div>
                      <div>
                        <p className="font-semibold">Amanjeet Yadav</p>
                        <p className="text-sm">+91 XXXXX XXXXX</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Secretariat General Contact */}
                <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
                  <h3 className="text-xl font-bold text-[#7d0d35] mb-4">Deputy Secretary General</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-gray-700">
                      <div className="w-10 h-10 rounded-full bg-[#e8d5d9] flex items-center justify-center flex-shrink-0">
                        <Phone size={20} className="text-[#7d0d35]" />
                      </div>
                      <div>
                        <p className="font-semibold">Secretariat Team</p>
                        <p className="text-sm">+91 XXXXX XXXXX</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* General Contact */}
                <div className="space-y-4">
                  <a
                    href="mailto:yadavamanjeet317@gmail.com"
                    className="flex items-center gap-3 p-4 bg-[#7d0d35] text-white rounded-xl hover:bg-[#af3d65] transition-colors duration-300"
                  >
                    <Mail size={24} />
                    <span>yadavamanjeet317@gmail.com</span>
                  </a>

                  <a
                    href="https://instagram.com/y_amanjeet__"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300"
                  >
                    <Instagram size={24} />
                    <span>@y_amanjeet__</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-[#7d0d35] mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Name *
                  </label>
                  <Input
                    data-testid="contact-name-input"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <Input
                    data-testid="contact-email-input"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <Input
                    data-testid="contact-phone-input"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Query *
                  </label>
                  <Textarea
                    data-testid="contact-query-input"
                    name="query"
                    value={formData.query}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full"
                  />
                </div>

                <Button
                  data-testid="contact-submit-button"
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#7d0d35] hover:bg-[#af3d65] text-white py-6 text-lg"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;