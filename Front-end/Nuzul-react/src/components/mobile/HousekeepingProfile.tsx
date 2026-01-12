import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  User,
  Clock,
  LogOut,
  Globe,
  Bell,
  Shield,
  CheckCircle,
  Award
} from 'lucide-react';

interface HousekeepingProfileProps {
  employeeName: string;
  language: string;
  onLogout: () => void;
}

export function HousekeepingProfile({ 
  employeeName, 
  language,
  onLogout 
}: HousekeepingProfileProps) {
  const getLanguageName = (code: string) => {
    const languages: { [key: string]: string } = {
      'en': 'English',
      'es': 'Español',
      'fr': 'Français',
      'ar': 'العربية'
    };
    return languages[code] || 'English';
  };

  const stats = [
    { label: 'Rooms Today', value: '8', icon: CheckCircle, color: 'bg-green-100 text-green-700' },
    { label: 'This Week', value: '45', icon: Award, color: 'bg-blue-100 text-blue-700' },
  ];

  return (
    <div className="p-4 space-y-4">
      {/* Profile Header */}
      <Card className="p-6 text-center">
        <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <User className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-2xl text-neutral-900 mb-1">{employeeName}</h1>
        <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 text-sm px-4 py-1">
          Housekeeping Staff
        </Badge>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6 text-center">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3 ${stat.color}`}>
                <Icon className="w-7 h-7" />
              </div>
              <p className="text-3xl text-neutral-900 font-semibold mb-1">{stat.value}</p>
              <p className="text-sm text-neutral-600">{stat.label}</p>
            </Card>
          );
        })}
      </div>

      {/* Settings */}
      <div className="space-y-3">
        <h2 className="text-neutral-900">Settings</h2>
        
        <Card className="divide-y divide-neutral-200">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-neutral-900 font-medium">Language</p>
                <p className="text-sm text-neutral-600">{getLanguageName(language)}</p>
              </div>
            </div>
            <Badge variant="outline">Active</Badge>
          </div>

          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-neutral-900 font-medium">Current Shift</p>
                <p className="text-sm text-neutral-600">Morning (8:00 AM - 4:00 PM)</p>
              </div>
            </div>
          </div>

          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Bell className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-neutral-900 font-medium">Notifications</p>
                <p className="text-sm text-neutral-600">Enabled</p>
              </div>
            </div>
            <Badge className="bg-green-100 text-green-700 hover:bg-green-100">On</Badge>
          </div>
        </Card>
      </div>

      {/* Employee Info */}
      <Card className="p-6">
        <h3 className="text-neutral-900 mb-4">Employee Information</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2">
            <span className="text-neutral-600">Employee ID</span>
            <span className="text-neutral-900 font-medium">EMP-1234</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-neutral-600">Department</span>
            <span className="text-neutral-900 font-medium">Housekeeping</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-neutral-600">Join Date</span>
            <span className="text-neutral-900 font-medium">Jan 15, 2024</span>
          </div>
        </div>
      </Card>

      {/* Performance Badge */}
      <Card className="p-6 bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center flex-shrink-0">
            <Award className="w-8 h-8 text-yellow-600" />
          </div>
          <div>
            <p className="text-neutral-900 font-semibold mb-1">Great Work!</p>
            <p className="text-sm text-neutral-600">You've completed 95% of tasks on time this week</p>
          </div>
        </div>
      </Card>

      {/* Logout Button */}
      <Button
        variant="outline"
        size="lg"
        className="w-full h-16 text-red-600 border-red-200 hover:bg-red-50"
        onClick={onLogout}
      >
        <LogOut className="w-5 h-5 mr-2" />
        Sign Out
      </Button>

      {/* Version */}
      <p className="text-center text-sm text-neutral-400 pb-4">
        Housekeeping App v1.0.0
      </p>
    </div>
  );
}
