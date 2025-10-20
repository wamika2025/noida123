import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import axios from 'axios';
import { Shield, CheckCircle, XCircle } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminPanel = () => {
  const [formStatus, setFormStatus] = useState({
    registration_open: true,
    secretariat_open: true
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchStatus();
  }, []);

  const fetchStatus = async () => {
    try {
      const response = await axios.get(`${API}/form-status`);
      setFormStatus(response.data);
    } catch (error) {
      toast.error('Failed to fetch status');
    }
  };

  const handleToggle = async (formType) => {
    setLoading(true);
    try {
      const newStatus = {
        ...formStatus,
        [formType]: !formStatus[formType]
      };
      await axios.post(`${API}/admin/form-status`, newStatus);
      setFormStatus(newStatus);
      toast.success(`${formType === 'registration_open' ? 'Registration' : 'Secretariat'} form ${newStatus[formType] ? 'opened' : 'closed'}`);
    } catch (error) {
      toast.error('Failed to update status');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div data-testid="admin-panel" className="min-h-screen bg-gradient-to-br from-[#7d0d35] to-[#af3d65] p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-full bg-[#7d0d35] flex items-center justify-center">
              <Shield className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-[#7d0d35]">Admin Panel</h1>
              <p className="text-gray-600">ANTRAL MUN Control Center</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Registration Form Control */}
            <div className="bg-[#e8d5d9]/20 rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-2xl font-bold text-[#7d0d35]">Registration Form</h2>
                    {formStatus.registration_open ? (
                      <CheckCircle className="text-green-600" size={24} />
                    ) : (
                      <XCircle className="text-red-600" size={24} />
                    )}
                  </div>
                  <p className="text-gray-600">
                    Status: <span className={`font-semibold ${formStatus.registration_open ? 'text-green-600' : 'text-red-600'}`}>
                      {formStatus.registration_open ? 'Open' : 'Closed'}
                    </span>
                  </p>
                </div>
                <Switch
                  data-testid="registration-toggle"
                  checked={formStatus.registration_open}
                  onCheckedChange={() => handleToggle('registration_open')}
                  disabled={loading}
                  className="data-[state=checked]:bg-green-600"
                />
              </div>
            </div>

            {/* Secretariat Form Control */}
            <div className="bg-[#e8d5d9]/20 rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-2xl font-bold text-[#7d0d35]">Secretariat Form</h2>
                    {formStatus.secretariat_open ? (
                      <CheckCircle className="text-green-600" size={24} />
                    ) : (
                      <XCircle className="text-red-600" size={24} />
                    )}
                  </div>
                  <p className="text-gray-600">
                    Status: <span className={`font-semibold ${formStatus.secretariat_open ? 'text-green-600' : 'text-red-600'}`}>
                      {formStatus.secretariat_open ? 'Open' : 'Closed'}
                    </span>
                  </p>
                </div>
                <Switch
                  data-testid="secretariat-toggle"
                  checked={formStatus.secretariat_open}
                  onCheckedChange={() => handleToggle('secretariat_open')}
                  disabled={loading}
                  className="data-[state=checked]:bg-green-600"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <Button
              onClick={() => window.location.href = '/'}
              variant="outline"
              className="w-full border-[#7d0d35] text-[#7d0d35] hover:bg-[#7d0d35] hover:text-white"
            >
              Back to Website
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;