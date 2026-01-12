import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Bed, Phone, Globe } from 'lucide-react';
import { toast } from 'sonner';

import { useNavigate } from "react-router-dom";


interface HousekeepingLoginProps {
  onLogin: (employeeName: string, language: string) => void;
}

type Language = 'en' | 'es' | 'fr' | 'ar';

export function HousekeepingLogin({ onLogin }: HousekeepingLoginProps) {
  // const [step, setStep] = useState<'input' | 'otp'>('input');
  const [employeeId, setEmployeeId] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('en');
  // const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const languages = [
    { code: 'en' as Language, name: 'English', flag: '🇺🇸' },
    { code: 'es' as Language, name: 'Español', flag: '🇪🇸' },
    { code: 'fr' as Language, name: 'Français', flag: '🇫🇷' },
    { code: 'ar' as Language, name: 'العربية', flag: '🇸🇦' },
  ];

    const handleLoginDirect = (e: React.FormEvent) => {
      e.preventDefault();

      if (!employeeId) {
        toast.error('Please enter your Employee ID');
        return;
      }

      const employeeName = employeeId === '1234' ? 'Maria Garcia' : 'Employee';
      toast.success('Login successful!');
      onLogin(employeeName, selectedLanguage);
    };

    
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex flex-col items-center justify-center p-4">
      <button
  onClick={() => navigate(0)}
  className="text-white/80 hover:text-white mb-6"
>
  ← Back
</button>
      
      <div className="w-full max-w-md">
        {/* Logo */}

        
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-xl">
            <Bed className="w-12 h-12 text-blue-600" />
          </div>
          <h1 className="text-white mb-2">Housekeeping</h1>
          <p className="text-white/90 text-lg">Staff App</p>
        </div>

        <Card className="p-6 shadow-2xl">
          
            {/* <form onSubmit={handleSendOtp} className="space-y-6"> */}
            <form onSubmit={handleLoginDirect} className="space-y-6">
              
              <div className="space-y-3">
                <Label htmlFor="employee-id" className="text-lg">
                  Employee ID / Phone
                </Label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-neutral-400" />
                  <Input
                    id="employee-id"
                    type="text"
                    placeholder="Enter ID or Phone"
                    className="pl-14 h-16 text-xl"
                    value={employeeId}
                    onChange={(e) => setEmployeeId(e.target.value)}
                    required
                  />
                </div>
                <p className="text-sm text-neutral-500">Demo: Use ID "1234"</p>
              </div>

              <Button type="submit" size="lg" className="w-full h-16 text-xl">
                {/* Send Code */}
                Sign In
              </Button>
            </form>
         
          
        </Card>
      </div>
    </div>
  );
}
