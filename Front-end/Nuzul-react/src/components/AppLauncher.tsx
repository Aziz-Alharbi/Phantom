import { Card } from './ui/card';
import { Button } from './ui/button';
import { Bed, Monitor, Smartphone, Tablet, Globe } from 'lucide-react';
import { useNavigate } from "react-router-dom";



interface AppLauncherProps {
  onSelectApp: (app: 'desktop' | 'mobile' | 'tablet' 
   // | 'landing'
  ) => void;
}



export function AppLauncher({ onSelectApp }: AppLauncherProps) {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F2A44] via-[#1a3a5a] to-[#2E8B57] flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <button
  onClick={() => navigate(-1)}
  className="text-white/80 hover:text-white mb-6"
>
  ← Back
</button>

        {/* Logo */}
        <div className="text-center mb-12">
          <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <Bed className="w-14 h-14 text-[#0F2A44]" />
          </div>
          <h1 className="text-white text-4xl mb-3 font-semibold">Maskan</h1>
          <p className="text-white/90 text-xl">Hotel Management System</p>
          <p className="text-white/70 mt-2">Choose your application</p>
        </div>


        {/* App Selection Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Landing Page - First position */}
          {/* <Card 
            className="p-8 hover:shadow-2xl transition-all cursor-pointer group border-2 hover:border-[#0F2A44]"
            onClick={() => onSelectApp('landing')}
          >
            <div className="text-center">
              <div className="w-20 h-20 bg-[#0F2A44]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-[#0F2A44]/20 transition-colors">
                <Globe className="w-10 h-10 text-[#0F2A44]" />
              </div>
              <h2 className="text-neutral-900 text-2xl mb-3">Marketing Site</h2>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                Explore features and benefits of Maskan
              </p>
              <Button size="lg" className="w-full bg-[#0F2A44] hover:bg-[#1a3a5a]">
                View Landing Page
              </Button>
            </div>
          </Card> */}

          {/* Desktop App */}
          <Card 
            className="p-8 hover:shadow-2xl transition-all cursor-pointer group border-2 hover:border-blue-500"
            onClick={() => onSelectApp('desktop')}
          >
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                <Monitor className="w-10 h-10 text-blue-600" />
              </div>
              <h2 className="text-neutral-900 text-2xl mb-3">Desktop App</h2>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                Full property management system for hotel owners and receptionists
              </p>
              <ul className="text-left space-y-2 mb-6 text-neutral-700">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  Dashboard & Analytics
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  Room & Booking Management
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  Financial Reports
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  Camera & Maintenance
                </li>
              </ul>
              <Button size="lg" className="w-full">
                Launch Desktop App
              </Button>
            </div>
          </Card>

          {/* Mobile App */}
          <Card 
            className="p-8 hover:shadow-2xl transition-all cursor-pointer group border-2 hover:border-purple-500"
            onClick={() => onSelectApp('mobile')}
          >
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-200 transition-colors">
                <Smartphone className="w-10 h-10 text-purple-600" />
              </div>
              <h2 className="text-neutral-900 text-2xl mb-3">Mobile App</h2>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                Simplified housekeeping app for staff members on the go
              </p>
              <ul className="text-left space-y-2 mb-6 text-neutral-700">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div>
                  Today's Task List
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div>
                  Quick Status Updates
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div>
                  Photo Upload & Notes
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div>
                  Instant Notifications
                </li>
              </ul>
              <Button size="lg" className="w-full bg-purple-600 hover:bg-purple-700">
                Launch Mobile App
              </Button>
            </div>
          </Card>

          {/* Tablet App */}
          <Card 
            className="p-8 hover:shadow-2xl transition-all cursor-pointer group border-2 hover:border-green-500"
            onClick={() => onSelectApp('tablet')}
          >
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-200 transition-colors">
                <Tablet className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-neutral-900 text-2xl mb-3">Tablet App</h2>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                iPad-optimized housekeeping with two-column layout
              </p>
              <ul className="text-left space-y-2 mb-6 text-neutral-700">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
                  Split-Screen View
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
                  Larger Touch Targets
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
                  Photo Upload & Notes
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
                  Landscape Optimized
                </li>
              </ul>
              <Button size="lg" className="w-full bg-green-600 hover:bg-green-700">
                Launch Tablet App
              </Button>
            </div>
          </Card>

        </div>

        {/* Footer */}
        <p className="text-center text-white/80 mt-8">
          Demo System • Choose the interface that suits your role
        </p>
      </div>
    </div>
  );
}