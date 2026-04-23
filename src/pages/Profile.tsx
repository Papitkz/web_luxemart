import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Camera, Mail, Phone, User } from 'lucide-react';
import { toast } from 'sonner';

const Profile: React.FC = () => {
  const { userData } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    displayName: userData?.displayName || '',
    email: userData?.email || '',
    phone: userData?.phone || '',
  });

  const handleSave = () => {
    toast.success('Profile updated successfully!');
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-[#f7f7f8] pt-24 pb-12">
      <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-[#2b2b2b] mb-8">My Profile</h1>

        <div className="bg-white rounded-2xl p-8">
          <div className="flex flex-col items-center mb-8">
            <div className="relative mb-4">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#f53e32] to-[#ff6b5b] flex items-center justify-center">
                <span className="text-white text-4xl font-bold">
                  {userData?.displayName?.charAt(0).toUpperCase() || 'U'}
                </span>
              </div>
              <button className="absolute bottom-0 right-0 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#f53e32] hover:text-white transition-colors">
                <Camera className="w-5 h-5" />
              </button>
            </div>
            <h2 className="text-xl font-bold text-[#2b2b2b]">{userData?.displayName}</h2>
            <p className="text-[#777]">{userData?.email}</p>
            <span className="mt-2 px-3 py-1 bg-[#f53e32]/10 text-[#f53e32] text-sm font-semibold rounded-full capitalize">
              {userData?.role}
            </span>
          </div>

          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <Label className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Full Name
                </Label>
                <Input
                  value={formData.displayName}
                  onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                  disabled={!isEditing}
                  className="mt-2"
                />
              </div>
              <div>
                <Label className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email Address
                </Label>
                <Input
                  value={formData.email}
                  disabled
                  className="mt-2 bg-gray-50"
                />
              </div>
              <div>
                <Label className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Phone Number
                </Label>
                <Input
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  disabled={!isEditing}
                  className="mt-2"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              {isEditing ? (
                <>
                  <Button
                    onClick={handleSave}
                    className="bg-[#f53e32] hover:bg-[#e0352a] text-white rounded-full"
                  >
                    Save Changes
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setIsEditing(false)}
                    className="border-[#2b2b2b] rounded-full"
                  >
                    Cancel
                  </Button>
                </>
              ) : (
                <Button
                  onClick={() => setIsEditing(true)}
                  className="bg-[#f53e32] hover:bg-[#e0352a] text-white rounded-full"
                >
                  Edit Profile
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 mt-6">
          <h3 className="text-xl font-bold text-[#2b2b2b] mb-6">Account Security</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-4 border-b border-[#e9e9e9]">
              <div>
                <p className="font-medium">Password</p>
                <p className="text-[#777] text-sm">Last changed 3 months ago</p>
              </div>
              <Button variant="outline" className="border-[#2b2b2b] rounded-full">
                Change Password
              </Button>
            </div>
            <div className="flex items-center justify-between py-4 border-b border-[#e9e9e9]">
              <div>
                <p className="font-medium">Two-Factor Authentication</p>
                <p className="text-[#777] text-sm">Add an extra layer of security</p>
              </div>
              <Button variant="outline" className="border-[#2b2b2b] rounded-full">
                Enable
              </Button>
            </div>
            <div className="flex items-center justify-between py-4">
              <div>
                <p className="font-medium">Email Notifications</p>
                <p className="text-[#777] text-sm">Manage your email preferences</p>
              </div>
              <Button variant="outline" className="border-[#2b2b2b] rounded-full">
                Manage
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
