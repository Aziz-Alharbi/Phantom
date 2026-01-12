import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  User,
  Clock,
  LogOut,
  Globe,
  Bell,
  CheckCircle,
  Award,
  TrendingUp,
  Calendar
} from 'lucide-react';

interface HousekeepingTabletProfileProps {
  employeeName: string;
  language: string;
  onLogout: () => void;
}

export function HousekeepingTabletProfile({ 
  employeeName, 
  language,
  onLogout 
}: HousekeepingTabletProfileProps) {
  const getLanguageName = (code: string) => {
    const languages: { [key: string]: string } = {
      'en': 'English',
      'es': 'Español',
      'fr': 'Français',
      'ar': 'العربية'
    };
    return languages[code] || 'English';
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Profile Header */}
      <Card className="p-10 text-center mb-8">
        <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <User className="w-16 h-16 text-white" />
        </div>
        <h1 className="text-4xl text-neutral-900 mb-3">{employeeName}</h1>
        <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 text-lg px-6 py-2">
          Housekeeping Staff
        </Badge>
      </Card>

      {/* Two Column Layout */}
      <div className="grid grid-cols-2 gap-6">
        {/* Left Column - Stats */}
        <div className="space-y-6">
          <h2 className="text-2xl text-neutral-900">Performance</h2>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-8 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-green-700" />
              </div>
              <p className="text-5xl text-neutral-900 font-bold mb-2">8</p>
              <p className="text-neutral-600 text-lg">Rooms Today</p>
            </Card>
            
            <Card className="p-8 text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-10 h-10 text-blue-700" />
              </div>
              <p className="text-5xl text-neutral-900 font-bold mb-2">45</p>
              <p className="text-neutral-600 text-lg">This Week</p>
            </Card>
            
            <Card className="p-8 text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-10 h-10 text-purple-700" />
              </div>
              <p className="text-5xl text-neutral-900 font-bold mb-2">95%</p>
              <p className="text-neutral-600 text-lg">On-Time Rate</p>
            </Card>
            
            <Card className="p-8 text-center">
              <div className="w-20 h-20 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award className="w-10 h-10 text-yellow-700" />
              </div>
              <p className="text-5xl text-neutral-900 font-bold mb-2">12</p>
              <p className="text-neutral-600 text-lg">This Month</p>
            </Card>
          </div>

          {/* Performance Badge */}
          <Card className="p-8 bg-gradient-to-br from-yellow-50 to-orange-50 border-3 border-yellow-200">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 bg-yellow-100 rounded-3xl flex items-center justify-center flex-shrink-0">
                <Award className="w-12 h-12 text-yellow-600" />
              </div>
              <div>
                <p className="text-neutral-900 font-bold text-2xl mb-2">Excellent Work!</p>
                <p className="text-neutral-600 text-lg">You've completed 95% of tasks on time this week. Keep it up!</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column - Settings & Info */}
        <div className="space-y-6">
          <h2 className="text-2xl text-neutral-900">Settings</h2>
          
          {/* Settings Cards */}
          <Card className="divide-y divide-neutral-200">
            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <Globe className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <p className="text-neutral-900 font-semibold text-xl">Language</p>
                  <p className="text-neutral-600 text-lg">{getLanguageName(language)}</p>
                </div>
              </div>
              <Badge variant="outline" className="text-base px-4 py-2">Active</Badge>
            </div>

            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center">
                  <Clock className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <p className="text-neutral-900 font-semibold text-xl">Current Shift</p>
                  <p className="text-neutral-600 text-lg">Morning (8:00 AM - 4:00 PM)</p>
                </div>
              </div>
            </div>

            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center">
                  <Bell className="w-8 h-8 text-purple-600" />
                </div>
                <div>
                  <p className="text-neutral-900 font-semibold text-xl">Notifications</p>
                  <p className="text-neutral-600 text-lg">Push alerts enabled</p>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-base px-4 py-2">On</Badge>
            </div>
          </Card>

          {/* Employee Information */}
          <Card className="p-8">
            <h3 className="text-neutral-900 text-2xl mb-6">Employee Information</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-4 border-b border-neutral-200">
                <span className="text-neutral-600 text-lg">Employee ID</span>
                <span className="text-neutral-900 font-semibold text-lg">EMP-1234</span>
              </div>
              <div className="flex items-center justify-between py-4 border-b border-neutral-200">
                <span className="text-neutral-600 text-lg">Department</span>
                <span className="text-neutral-900 font-semibold text-lg">Housekeeping</span>
              </div>
              <div className="flex items-center justify-between py-4 border-b border-neutral-200">
                <span className="text-neutral-600 text-lg">Join Date</span>
                <span className="text-neutral-900 font-semibold text-lg">Jan 15, 2024</span>
              </div>
              <div className="flex items-center justify-between py-4">
                <span className="text-neutral-600 text-lg">Status</span>
                <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-base px-4 py-2">
                  Active
                </Badge>
              </div>
            </div>
          </Card>

          {/* Logout Button */}
          <Button
            variant="outline"
            size="lg"
            className="w-full h-20 text-xl text-red-600 border-red-300 border-2 hover:bg-red-50"
            onClick={onLogout}
          >
            <LogOut className="w-7 h-7 mr-3" />
            Sign Out
          </Button>

          {/* Version */}
          <p className="text-center text-neutral-400 text-lg">
            Housekeeping App v1.0.0 (Tablet)
          </p>
        </div>
      </div>
    </div>
  );
}
