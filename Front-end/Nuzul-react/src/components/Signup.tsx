import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useNavigate } from "react-router-dom";
import authService from '../services/authService';
import otpService from '../services/otpService';
import api from "../api/client";
import { 
  Bed,
  Mail,
  Lock,
  Shield,
  Building2,
  MapPin,
  Globe,
  Clock,
  Home,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  PersonStanding
} from 'lucide-react';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Badge } from './ui/badge';

type SignupStep = 'registration' | 'otp' | 'hotel-info' | 'complete';
type ContactMethod = 'email' | 'phone';

interface SignupProps {
  onComplete: () => void;
  onPricing: () => void;
  onBackToLogin: () => void;
}

export function Signup({ onComplete, onBackToLogin, onPricing }: SignupProps) {
  const [currentStep, setCurrentStep] = useState<SignupStep>('registration');
  const [contactMethod, setContactMethod] = useState<ContactMethod>('email');
      const navigate = useNavigate();

  // Step 1: User Registration
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // OTP
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [otpSent, setOtpSent] = useState(false);
  
  // Step 2: Hotel Information
  const [hotelName, setHotelName] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [post, setPost] = useState('');
  const [country, setCountry] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [timezone, setTimezone] = useState('America/New_York');
  const [estimatedRooms, setEstimatedRooms] = useState('');

  const handleRegistrationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!email) {
      toast.error('Please enter your email address');
      return;
    }
    
    if (!password || password.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }
    
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    try {
      // Call OTP send endpoint after collecting registration info
      await otpService.send(email);
      toast.success('Verification code sent! Please check your email/phone.');
      setCurrentStep('otp');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to send verification code');
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length !== 6) {
      toast.error('Please enter the 6-digit code');
      return;
    }
    try {
      await otpService.verify(email, code);
      // Call register API after successful OTP verification
      const response = await authService.register({
        firstName,
        lastName,
        email,
        password,
        phone,
      });
      localStorage.setItem('pendingUser', JSON.stringify({ userId: (response as any).userId, email }));
      toast.success('Account created successfully! Continue to set up your hotel');
      setCurrentStep('hotel-info');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'OTP verification or registration failed');
    }
  };

  const handleResendOtp = async () => {
    // OTP resend disabled - using direct register endpoint
    toast.info('Direct registration enabled');
  };

  const handleHotelInfoSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      toast.error("No userId found. Please login again.");
      return;
    }

    const payload = {
      name: hotelName,
      country,
      city,
      timeZone: timezone,
      currency,
      totalRooms: estimatedRooms ? Number(estimatedRooms) : 0
    };

    await api.post(`/hotel/register/${userId}`, payload); // ✅ يستدعي الباك

    setCurrentStep("complete");
    toast.success("Hotel created successfully.");
  } catch (err: any) {
    toast.error(err.response?.data?.message || "Failed to save hotel information");
  }
};


  const handleComplete = () => {
    onComplete();
  };

  const getStepNumber = (step: SignupStep): number => {
    switch (step) {
      case 'registration': return 1;
      case 'otp': return 1;
      case 'hotel-info': return 2;
      case 'complete': return 3;
    }
  };

  const renderProgressBar = () => {
    const currentStepNumber = getStepNumber(currentStep);
    const totalSteps = 3;
    
    return (
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-neutral-600">Step {currentStepNumber} of {totalSteps}</span>
          <span className="text-sm text-neutral-600">{Math.round((currentStepNumber / totalSteps) * 100)}% Complete</span>
        </div>
        <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-600 transition-all duration-300 rounded-full"
            style={{ width: `${(currentStepNumber / totalSteps) * 100}%` }}
          />
        </div>
      </div>
    );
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

    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          {/* <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
              <Bed className="w-7 h-7 text-white" />
            </div>
            <span className="text-neutral-900 text-2xl">Hotel Manager</span>
          </div> */}
          <h1 className="text-neutral-900 mb-2">Create Your Account</h1>
          <p className="text-neutral-600">Join thousands of hotels managing their properties efficiently</p>
        </div>

        <Card className="p-8">
          {currentStep !== 'complete' && renderProgressBar()}

          {/* Step 1: User Registration */}
          {currentStep === 'registration' && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-neutral-900">User Registration</h2>
                  <p className="text-neutral-600 text-sm">Create your owner account</p>
                </div>
              </div>

              <form onSubmit={handleRegistrationSubmit} className="space-y-6">
                {/* Contact Method Selection */}

                <div className="space-y-2 grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="hotel-name">First Name *</Label>
                  <div className="relative">
                    {/* <PersonStanding className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" /> */}
                    <Input
                      id="first-name"
                      type="text"
                      placeholder="e.g. John"
                    //  className="pl-10"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">

                <Label htmlFor="hotel-name">Last Name *</Label>
                  <div className="relative">
                    {/* <PersonStanding className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" /> */}
                    <Input
                      id="last-name"
                      type="text"
                      placeholder="e.g. Doe"
                    //  className="pl-10"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                    />
                  </div>
                  </div>
                </div>




                {/* <div className="space-y-2">
                  <Label>Contact Method</Label>
                </div> */}

                {/* Email & Phone Input */}
                {/* contactMethod === 'email' ? */}
                <div className="space-y-2 grid grid-cols-2 gap-4">

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        className="pl-10"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>


                    <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <div className="relative">
                      <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        className="pl-10"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  </div>
                
                  
                

                {/* Password */}
                <div className="space-y-2">
                  <Label htmlFor="password">Password *</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Minimum 8 characters"
                      className="pl-10"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  <p className="text-sm text-neutral-500">Must be at least 8 characters long</p>
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm Password *</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                    <Input
                      id="confirm-password"
                      type="password"
                      placeholder="Re-enter your password"
                      className="pl-10"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* User Role Badge */}
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-blue-600 hover:bg-blue-600">Hotel Owner</Badge>
                    <span className="text-sm text-neutral-600">You'll have full access to all management features</span>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={onBackToLogin}
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Login
                  </Button>
                  <Button type="submit" className="flex-1">
                    Continue
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* OTP Verification */}
          {currentStep === 'otp' && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h2 className="text-neutral-900">Verify Your {contactMethod === 'email' ? 'Email' : 'Phone'}</h2>
                  <p className="text-neutral-600 text-sm">
                    We sent a 6-digit code to {contactMethod === 'email' ? email : phone}
                  </p>
                </div>
              </div>

              <form onSubmit={handleOtpSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label>Verification Code</Label>
                  <div className="flex gap-2 justify-center">
                    {otp.map((digit, index) => (
                      <Input
                        key={index}
                        id={`otp-${index}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        className="w-12 h-12 text-center text-lg"
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      />
                    ))}
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-sm text-neutral-600 mb-2">Didn't receive the code?</p>
                  <Button
                    type="button"
                    variant="link"
                    onClick={handleResendOtp}
                    className="text-blue-600"
                  >
                    Resend Code
                  </Button>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => setCurrentStep('registration')}
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                  <Button type="submit" className="flex-1">
                    Verify & Continue
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* Step 2: Hotel Information */}
          {currentStep === 'hotel-info' && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-neutral-900">Hotel Information</h2>
                  <p className="text-neutral-600 text-sm">Tell us about your property</p>
                </div>
              </div>

              <form onSubmit={handleHotelInfoSubmit} className="space-y-6">
                {/* Hotel Name */}
                <div className="space-y-2">
                  <Label htmlFor="hotel-name">Hotel Name *</Label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                    <Input
                      id="hotel-name"
                      type="text"
                      placeholder="e.g. Grand Plaza Hotel"
                      className="pl-10"
                      value={hotelName}
                      onChange={(e) => setHotelName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Street & Post Code */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="street">Street *</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                      <Input
                        id="street"
                        type="text"
                        placeholder="e.g. Bond St."
                        className="pl-10"
                        value={street}
                        onChange={(e) => setStreet(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="post">Post Code *</Label>
                    <div className="relative">
                      {/* <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" /> */}
                      <Input
                        id="post-code"
                        type="text"
                        placeholder="e.g. Ub8 1AA"
                        className="pl-3"
                        value={post}
                        onChange={(e) => setPost(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* City & Country */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City *</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                      <Input
                        id="city"
                        type="text"
                        placeholder="e.g. New York"
                        className="pl-10"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">Country *</Label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                      <Input
                        id="country"
                        type="text"
                        placeholder="e.g. United States"
                        className="pl-10"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Currency & Timezone */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="currency">Currency</Label>
                    <Select value={currency} onValueChange={setCurrency}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD - US Dollar</SelectItem>
                        <SelectItem value="EUR">EUR - Euro</SelectItem>
                        <SelectItem value="GBP">GBP - British Pound</SelectItem>
                        <SelectItem value="JPY">JPY - Japanese Yen</SelectItem>
                        <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                        <SelectItem value="AUD">AUD - Australian Dollar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timezone">Timezone</Label>
                    <Select value={timezone} onValueChange={setTimezone}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
                        <SelectItem value="America/Chicago">Central Time (CT)</SelectItem>
                        <SelectItem value="America/Denver">Mountain Time (MT)</SelectItem>
                        <SelectItem value="America/Los_Angeles">Pacific Time (PT)</SelectItem>
                        <SelectItem value="Europe/London">London (GMT)</SelectItem>
                        <SelectItem value="Europe/Paris">Paris (CET)</SelectItem>
                        <SelectItem value="Asia/Tokyo">Tokyo (JST)</SelectItem>
                        <SelectItem value="Asia/Dubai">Dubai (GST)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Estimated Rooms */}
                <div className="space-y-2">
                  <Label htmlFor="rooms">Estimated Number of Rooms (Optional)</Label>
                  <div className="relative">
                    <Home className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                    <Input
                      id="rooms"
                      type="number"
                      placeholder="e.g. 50"
                      className="pl-10"
                      value={estimatedRooms}
                      onChange={(e) => setEstimatedRooms(e.target.value)}
                    />
                  </div>
                  <p className="text-sm text-neutral-500">You can add rooms later in the system</p>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => setCurrentStep('otp')}
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                  <Button type="submit" className="flex-1">
                    Complete Setup
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* Complete */}
          {currentStep === 'complete' && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              
              <h2 className="text-neutral-900 mb-2">Welcome to Hotel Manager!</h2>
              <p className="text-neutral-600 mb-8">
                Your account has been created successfully. You're all set to start managing your hotel.
              </p>

              <div className="bg-neutral-50 rounded-lg p-6 mb-8 text-left">
                <h3 className="text-neutral-900 mb-4">Account Summary</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-600">Email</span>
                    <span className="text-neutral-900">{email || phone}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-600">Hotel Name</span>
                    <span className="text-neutral-900">{hotelName}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-600">Location</span>
                    <span className="text-neutral-900">{city}, {country}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-600">Currency</span>
                    <span className="text-neutral-900">{currency}</span>
                  </div>
                  {estimatedRooms && (
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-600">Rooms</span>
                      <span className="text-neutral-900">{estimatedRooms}</span>
                    </div>
                  )}
                </div>
              </div>

              <Button onClick={onBackToLogin} className="w-full" size="lg">
                Start
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          )}
        </Card>

        {/* Footer */}
        {currentStep === 'registration' && (
          <div className="text-center mt-6">
            <p className="text-neutral-600 text-sm">
              Already have an account?{' '}
              <button
                onClick={onBackToLogin}
                className="text-blue-600 hover:underline"
              >
                Sign in
              </button>
            </p>
          </div>
        )}
      </div>
    </div>
    </div>
  );
}
