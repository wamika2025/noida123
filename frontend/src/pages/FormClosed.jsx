import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { XCircle } from 'lucide-react';

const FormClosed = () => {
  return (
    <div data-testid="form-closed-page">
      <Navbar />
      
      <div className="pt-24 pb-20 min-h-screen bg-gradient-to-b from-[#e8d5d9]/20 to-white flex items-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-3xl shadow-xl p-12">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-[#e8d5d9] mb-8">
              <XCircle className="text-[#7d0d35]" size={48} />
            </div>
            
            <h1 className="text-4xl sm:text-5xl font-bold text-[#7d0d35] mb-6">
              Forms Currently Closed
            </h1>
            
            <p className="text-xl text-gray-600 mb-8">
              We're sorry, but registrations are currently closed. Please check back later or contact us for more information.
            </p>

            <div className="space-y-4">
              <a
                href="/"
                className="inline-block px-8 py-4 bg-[#7d0d35] text-white rounded-full font-medium hover:bg-[#af3d65] transition-all duration-300 hover:scale-105 shadow-lg mr-4"
              >
                Go to Home
              </a>
              
              <a
                href="/contact"
                className="inline-block px-8 py-4 bg-white text-[#7d0d35] border-2 border-[#7d0d35] rounded-full font-medium hover:bg-[#7d0d35] hover:text-white transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Contact Us
              </a>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                Follow us on social media for updates on when registrations reopen
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default FormClosed;