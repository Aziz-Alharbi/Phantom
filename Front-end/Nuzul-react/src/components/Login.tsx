import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Bed, Mail, Lock, AlertCircle, User } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import authService from '../services/authService';
import type { UserRole } from '../types/user';

type LoginMode = "OWNER" | "STAFF";

interface LoginProps {
  onLogin: (auth: { role: string; hotelId: number | null }) => void;

  onPricing: () => void;
  onSignupClick?: () => void;
}


export function Login({ onLogin, onSignupClick, onPricing }: LoginProps) {
  const [mode, setMode] = useState<LoginMode>("OWNER");
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [employeeId, setEmployeeId] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await authService.login(email, password);

      const apiRole = response.role; // String مثل: OWNER, MANAGER, RECEPTIONIST

      onLogin({ role: "OWNER", hotelId: response.hotelId });


      // If user has no hotel yet, go to hotel creation; otherwise dashboard
      // if (response.hotelId == null) {
      //   navigate('/hotel/create');
      // } else {
      //   navigate('/app/dashboard');
      // }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };


  // Quick login demo removed to avoid unused-variable TypeScript error.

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
                Maskan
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
            <h1 className="text-neutral-900 text-3xl mb-2 font-semibold">Welcome to Maskan</h1>
            <p className="text-neutral-600">Sign in to your account</p>
          </div>

          <div className="flex gap-2 mb-4">
            <Button
              type="button"
              variant={mode === "OWNER" ? "default" : "outline"}
              onClick={() => setMode("OWNER")}
              className="flex-1"
            >
              {/* مدير/مالك */}
              Owner / Manager
            </Button>

            <Button
              type="button"
              variant={mode === "STAFF" ? "default" : "outline"}
              onClick={() => setMode("STAFF")}
              className="flex-1"
            >
              {/* موظف */}
              Employee
            </Button>
          </div>




          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <p>{error}</p>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-neutral-700">
                {mode === "OWNER" ? "Email Address" : "Employee ID"}
              </label>

              <div className="relative">
                {mode === "OWNER" ? (
                  <>
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </>
                ) : (
                  <>
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                    <Input
                      placeholder="Enter employee ID"
                      value={employeeId}
                      onChange={(e) => setEmployeeId(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </>
                )}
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