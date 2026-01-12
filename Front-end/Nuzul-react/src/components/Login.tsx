import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Bed, Mail, Lock, AlertCircle, User, ArrowRight } from 'lucide-react';
import { useNavigate } from "react-router-dom";


interface LoginProps {
  onLogin: (userRole: 'owner' | 'receptionist' | 'housekeeping') => void;
  onPricing: () => void;
  onSignupClick?: () => void;
}

export function Login({ onLogin, onSignupClick, onPricing }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();


  // Predefined users
  const users = [
    {
      email: 'owner@hotel.com',
      password: 'owner123',
      role: 'owner' as const,
      name: 'Hotel Owner'
    },
    {
      email: 'receptionist@hotel.com',
      password: 'reception123',
      role: 'receptionist' as const,
      name: 'Receptionist'
    },
    {
      email: 'housekeeping@hotel.com',
      password: 'house123',
      role: 'housekeeping' as const,
      name: 'Housekeeping Staff'
    }

  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      const user = users.find(u => u.email === email && u.password === password);
      
      if (user) {
        onLogin(user.role);
      } else {
        setError('Invalid email or password');
      }
      setIsLoading(false);
    }, 800);
  };

  const handleQuickLogin = (
  userEmail: string,
  userPassword: string,
  role: 'owner' | 'receptionist' | 'housekeeping'
) => {
  setEmail(userEmail);
  setPassword(userPassword);
  setError('');
  setIsLoading(true);

  setTimeout(() => {
    onLogin(role);
    setIsLoading(false);
  }, 500);
};

  return (
    <div className="min-h-screen bg-[#F4F6F8]">
    
        <nav className="border-b border-neutral-200 bg-white/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="container-grid">
        <div className="grid grid-cols-3 items-center py-6">
          
          {/* Left */}
          <div className="justify-self-start">
            <button
              onClick={() => navigate(-1)}
              className="text-[#0F2A44] hover:underline"
            >
              ← Back
            </button>
          </div>

          {/* Center */}
          <div className="justify-self-center flex items-center gap-2">
            <Bed className="w-8 h-8 text-[#0F2A44]" />
            <span className="text-[#0F2A44] font-semibold text-2xl">
              Nuzul
            </span>
          </div>

          {/* Right */}
          <div className="justify-self-end">
            <Button
              onClick={onPricing}
              className="bg-[#0F2A44] hover:bg-[#1a3a5a] text-white"
            >
              Home Page
            </Button>
          </div>

        </div>
      </div>
    </nav>


    <div className="min-h-screen bg-gradient-to-br from-[#0F2A44] via-[#1a3a5a] to-[#2E8B57] flex items-center justify-center p-4">
      
       

      <Card className="w-full max-w-md p-8">
       
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#0F2A44] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Bed className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-neutral-900 text-3xl mb-2 font-semibold">Welcome to Nuzul</h1>
          <p className="text-neutral-600">Sign in to your account</p>
        </div>


        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <p>{error}</p>
            </div>
          )}

          <div className="space-y-2">
            
            <label htmlFor="email" className="text-neutral-700">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-neutral-700">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10"
                required
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-neutral-600">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded border-neutral-300" />
              <span>Remember me</span>
            </label>
            <button type="button" className="hover:text-blue-600 transition-colors">
              Forgot password?
            </button>
          </div>

          <Button 
            type="submit" 
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>
        


        <div className="mt-6 pt-6 border-t border-neutral-200">
          <p className="text-neutral-700 mb-3">Demo Accounts:</p>
          <div className="space-y-2">
            <button
              onClick={() => handleQuickLogin('owner@hotel.com', 'owner123', 'owner')}
              disabled={isLoading}
              className="w-full p-3 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors text-left disabled:opacity-50"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-600 rounded-lg">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-neutral-900">Hotel Owner</p>
                  <p className="text-neutral-600">owner@hotel.com / owner123</p>
                </div>
              </div>
            </button>

            <button
              onClick={() => handleQuickLogin('receptionist@hotel.com', 'reception123', 'receptionist')}
              disabled={isLoading}
              className="w-full p-3 bg-green-50 hover:bg-green-100 border border-green-200 rounded-lg transition-colors text-left disabled:opacity-50"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-600 rounded-lg">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-neutral-900">Receptionist</p>
                  <p className="text-neutral-600">receptionist@hotel.com / reception123</p>
                </div>
              </div>
            </button>

            <button
        onClick={() =>
          handleQuickLogin(
            'housekeeping@hotel.com',
            'house123',
            'housekeeping'
          )
        }
        disabled={isLoading}
        className="w-full p-3 bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-lg transition-colors text-left disabled:opacity-50"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-600 rounded-lg">
            <User className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-neutral-900">Housekeeping</p>
            <p className="text-neutral-600">
              housekeeping@hotel.com / house123
            </p>
          </div>
        </div>
      </button>

          </div>
        </div>

        {onSignupClick && (
          <div className="text-center mt-6">
            <p className="text-neutral-600">
              Don't have an account?{' '}
              <button
                onClick={onSignupClick}
                className="text-blue-600 hover:underline font-medium"
              >
                Create one now
              </button>
            </p>
          </div>
        )}
      </Card>
    </div>
   </div>

  );
}