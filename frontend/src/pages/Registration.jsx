import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';
import axios from 'axios';
import { ChevronRight, ChevronLeft, CheckCircle } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Registration = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    whatsapp: '',
    committee1: '',
    portfolio1_1: '',
    portfolio1_2: '',
    committee2: '',
    portfolio2_1: '',
    portfolio2_2: '',
  });

  const committees = [
    'United Nations Security Council (UNSC)',
    'United Nations Human Rights Council (UNHRC)',
    'International Press Corps (IPC)',
    'Lok Sabha',
    'All India Political Parties Meet (AIPPM)'
  ];

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const response = await axios.get(`${API}/form-status`);
        setIsOpen(response.data.registration_open);
      } catch (error) {
        console.error('Failed to check form status');
      }
    };
    checkStatus();
  }, []);

  if (!isOpen) {
    navigate('/form-closed');
    return null;
  }

  const handleChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleNext = () => {
    if (step === 1) {
      if (!formData.email || !formData.whatsapp) {
        toast.error('Please fill all required fields');
        return;
      }
    } else if (step === 2) {
      if (!formData.committee1 || !formData.portfolio1_1 || !formData.portfolio1_2) {
        toast.error('Please fill all committee 1 preferences');
        return;
      }
    } else if (step === 3) {
      if (!formData.committee2 || !formData.portfolio2_1 || !formData.portfolio2_2) {
        toast.error('Please fill all committee 2 preferences');
        return;
      }
    }
    setStep(step + 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await axios.post(`${API}/registration`, formData);
      toast.success('Registration submitted successfully!');
      setTimeout(() => navigate('/'), 2000);
    } catch (error) {
      toast.error('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const progress = (step / 4) * 100;

  return (
    <div data-testid="registration-page">
      <Navbar />
      
      <div className="pt-24 pb-20 min-h-screen bg-gradient-to-b from-[#e8d5d9]/20 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl font-bold text-[#7d0d35] text-center mb-8">
            Registration
          </h1>
          <p className="text-xl text-gray-600 text-center mb-12">
            Join ANTRAL MUN 2026
          </p>

          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex justify-between mb-4">
              {['Details', 'Committee 1', 'Committee 2', 'Payment'].map((label, idx) => (
                <div key={idx} className="text-center flex-1">
                  <div className={`text-sm font-medium ${
                    step > idx + 1 ? 'text-[#7d0d35]' : step === idx + 1 ? 'text-[#af3d65]' : 'text-gray-400'
                  }`}>
                    {label}
                  </div>
                </div>
              ))}
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Form */}
          <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-12">
            {step === 1 && (
              <div data-testid="step-1" className="space-y-6">
                <h2 className="text-3xl font-bold text-[#7d0d35] mb-6">Personal Details</h2>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <Input
                    data-testid="registration-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    WhatsApp Phone Number *
                  </label>
                  <Input
                    data-testid="registration-whatsapp"
                    value={formData.whatsapp}
                    onChange={(e) => handleChange('whatsapp', e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div data-testid="step-2" className="space-y-6">
                <h2 className="text-3xl font-bold text-[#7d0d35] mb-2">Committee Preference 1</h2>
                <p className="text-sm text-gray-600 mb-6">
                  <a href="https://instagram.com/y_amanjeet__" target="_blank" rel="noopener noreferrer" className="text-[#7d0d35] font-semibold underline hover:text-[#af3d65]">
                    Check Matrix
                  </a> before registration
                </p>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Committee *
                  </label>
                  <Select value={formData.committee1} onValueChange={(value) => handleChange('committee1', value)}>
                    <SelectTrigger data-testid="committee1-select">
                      <SelectValue placeholder="Select Committee" />
                    </SelectTrigger>
                    <SelectContent>
                      {committees.map((committee) => (
                        <SelectItem key={committee} value={committee}>{committee}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Portfolio Preference 1 *
                  </label>
                  <Input
                    data-testid="portfolio1-1"
                    value={formData.portfolio1_1}
                    onChange={(e) => handleChange('portfolio1_1', e.target.value)}
                    placeholder="e.g., United States of America"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Portfolio Preference 2 *
                  </label>
                  <Input
                    data-testid="portfolio1-2"
                    value={formData.portfolio1_2}
                    onChange={(e) => handleChange('portfolio1_2', e.target.value)}
                    placeholder="e.g., United Kingdom"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div data-testid="step-3" className="space-y-6">
                <h2 className="text-3xl font-bold text-[#7d0d35] mb-2">Committee Preference 2</h2>
                <p className="text-sm text-gray-600 mb-6">
                  <a href="https://instagram.com/y_amanjeet__" target="_blank" rel="noopener noreferrer" className="text-[#7d0d35] font-semibold underline hover:text-[#af3d65]">
                    Check Matrix
                  </a> before registration
                </p>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Committee *
                  </label>
                  <Select value={formData.committee2} onValueChange={(value) => handleChange('committee2', value)}>
                    <SelectTrigger data-testid="committee2-select">
                      <SelectValue placeholder="Select Committee" />
                    </SelectTrigger>
                    <SelectContent>
                      {committees.map((committee) => (
                        <SelectItem key={committee} value={committee}>{committee}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Portfolio Preference 1 *
                  </label>
                  <Input
                    data-testid="portfolio2-1"
                    value={formData.portfolio2_1}
                    onChange={(e) => handleChange('portfolio2_1', e.target.value)}
                    placeholder="e.g., Russian Federation"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Portfolio Preference 2 *
                  </label>
                  <Input
                    data-testid="portfolio2-2"
                    value={formData.portfolio2_2}
                    onChange={(e) => handleChange('portfolio2_2', e.target.value)}
                    placeholder="e.g., People's Republic of China"
                  />
                </div>
              </div>
            )}

            {step === 4 && (
              <div data-testid="step-4" className="space-y-6 text-center">
                <h2 className="text-3xl font-bold text-[#7d0d35] mb-6">Payment</h2>
                
                <div className="bg-[#e8d5d9]/30 rounded-2xl p-6 mb-6">
                  <p className="text-lg font-semibold text-gray-700 mb-4">Registration Fee: ₹1,600</p>
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=yadavamanjeet317@oksbi&pn=ANTRALMUN&am=1600&cu=INR"
                    alt="Payment QR Code"
                    className="mx-auto mb-4 rounded-lg shadow-lg"
                  />
                  <p className="text-sm text-gray-600">Scan to pay via UPI</p>
                </div>

                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 text-left">
                  <p className="text-sm text-yellow-800">
                    <strong>Important:</strong> After payment, please take a screenshot and keep it safe. 
                    You may be asked to show proof of payment.
                  </p>
                </div>

                <Button
                  data-testid="final-submit-button"
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full bg-[#7d0d35] hover:bg-[#af3d65] text-white py-6 text-lg"
                >
                  {loading ? 'Submitting...' : (
                    <span className="flex items-center justify-center gap-2">
                      <CheckCircle size={20} />
                      Complete Registration
                    </span>
                  )}
                </Button>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              {step > 1 && (
                <Button
                  data-testid="back-button"
                  onClick={() => setStep(step - 1)}
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <ChevronLeft size={20} />
                  Back
                </Button>
              )}
              {step < 4 && (
                <Button
                  data-testid="next-button"
                  onClick={handleNext}
                  className="ml-auto bg-[#7d0d35] hover:bg-[#af3d65] flex items-center gap-2"
                >
                  Next
                  <ChevronRight size={20} />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Registration;