import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import {
  Bed,
  Calendar,
  PoundSterling,
  Users,
  TrendingUp,
  Settings,
  Wrench,
  Clock,
  Shield,
  BarChart3,
  CheckCircle,
  ArrowRight,
  Building2,
  Zap,
  Target,
  Award,
  Video,
  FileText
} from 'lucide-react';
import hotelImage from "../assets/2f8d3683fb9b80cd68deb62f4cca6b07fdd2765e.png";

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const features = [
    {
      icon: Calendar,
      title: 'Booking Management',
      description: 'Handle reservations, check-ins, and check-outs seamlessly with real-time availability updates.',
      color: 'bg-[#0F2A44]/10',
      iconColor: 'text-[#0F2A44]'
    },
    {
      icon: Bed,
      title: 'Room Management',
      description: 'Track room status, housekeeping schedules, and maintenance with visual floor plans.',
      color: 'bg-[#2E8B57]/10',
      iconColor: 'text-[#2E8B57]'
    },
    {
      icon: PoundSterling,
      title: 'Pricing Control',
      description: 'Dynamic pricing management with seasonal rates, special offers, and revenue optimization.',
      color: 'bg-[#F4A261]/10',
      iconColor: 'text-[#F4A261]'
    },
    {
      icon: TrendingUp,
      title: 'Financial Reports',
      description: 'Comprehensive analytics and reporting for revenue tracking and business insights.',
      color: 'bg-[#0F2A44]/10',
      iconColor: 'text-[#0F2A44]'
    },
    {
      icon: Users,
      title: 'Staff Management',
      description: 'Role-based access control and staff performance tracking across all departments.',
      color: 'bg-[#2E8B57]/10',
      iconColor: 'text-[#2E8B57]'
    },
    {
      icon: Wrench,
      title: 'Maintenance Tracking',
      description: 'Monitor and manage maintenance requests with priority levels and status updates.',
      color: 'bg-[#F4A261]/10',
      iconColor: 'text-[#F4A261]'
    }
  ];

  const benefits = [
    {
      icon: Zap,
      title: '',
      description: 'Automate routine tasks and reduce manual work, freeing your staff to focus on guest experience.',
      stat: '',
      // statLabel: 'Time Saved'
      statLabel: 'Increase Efficiency'
    },
    {
      icon: Target,
      title: '',
      description: 'Eliminate double bookings and human errors with automated synchronization across all departments.',
       stat: '',
      // statLabel: 'Accuracy Rate'
      statLabel: 'Better Accuracy'
    },
    {
      icon: Award,
       title: '',
      description: 'Make data-driven decisions with real-time analytics and comprehensive reporting dashboards.',
      stat: '',
      // statLabel: 'Better Insights'
      statLabel: 'Smarter Decisions'
    }
  ];

    const navigate = useNavigate();

  const whoItsFor = [
    {
      icon: Building2,
      title: 'Small Boutique Hotels',
      description: '10-50 rooms looking to professionalize operations'
    },
    {
      icon: Building2,
      title: 'Mid-Size Hotels',
      description: '50-200 rooms needing centralized management'
    },
    {
      icon: Building2,
      title: 'Hotel Chains',
      description: 'Multiple properties requiring unified oversight'
    }
  ];

  const additionalFeatures = [
    { icon: Video, text: 'Security Camera Monitoring' },
    { icon: FileText, text: 'Vendor Contract Management' },
    { icon: Clock, text: 'Housekeeping Performance Analytics' },
    { icon: Shield, text: 'Role-Based Security & Access Control' },
    { icon: BarChart3, text: 'Revenue & Occupancy Analytics' },
    { icon: Users, text: 'Guest Profile Management' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-neutral-200 bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container-grid">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-2">
              <Bed className="w-8 h-8 text-[#0F2A44]" />
              <span className="text-[#0F2A44] font-semibold text-2xl">Maskan</span>
            </div>
            <div className="flex items-center gap-4">
              {/* <Button
                variant="ghost"
                className="text-[#0F2A44]"
                onClick={() => navigate("/pricing")}
              >
                Pricing
              </Button> */}

              <Button
                variant="ghost"
                onClick={onGetStarted}
                className="text-[#0F2A44] hover:text-[#0F2A44] hover:bg-[#0F2A44]/5"
              >
                Sign In
              </Button>
              <Button
                onClick={onGetStarted}
                className="bg-[#0F2A44] hover:bg-[#1a3a5a] text-white"

              >
                Get Started
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0F2A44] via-[#1a3a5a] to-[#2E8B57] text-white">
        <div className="container-grid py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-[#2E8B57] text-white hover:bg-[#2E8B57] mb-6 inline-flex">
                Hotel Management System
              </Badge>
              <h1 className="text-5xl lg:text-6xl text-white mb-6 leading-tight">
                Manage Your Hotel Operations From One Place
              </h1>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Maskan is a comprehensive hotel management platform that streamlines your daily operations, 
                from bookings and room management to staff coordination and financial reporting.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  onClick={onGetStarted}
                  // className="bg-[#2E8B57] hover:bg-[#247a4a] text-white text-lg px-8 py-6"
                  className="bg-white text-[#0F2A44] hover:bg-[#F4F6F8] text-lg px-8 py-6 flex items-center hover:bg-[#1a3a5a] hover:text-white"
              //  className="justify-start bg-[#0F2A44] text-white hover:bg-[#1a3a5a] hover:text-white border-[#1a3a5a]"

                >
                  Get Started
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                {/* <Button
                  size="lg"
                  variant="outline"
                  // className="border-white text-white hover:bg-white hover:text-[#0F2A44] text-lg px-8 py-6"
                  // className="justify-start bg-[#1a3a5a] text-white border-[#1a3a5a]"
                  className="bg-white text-[#0F2A44] hover:bg-[#F4F6F8] text-lg px-8 py-6 flex items-center hover:bg-[#247a4a]"
                >
                  Watch Demo
                </Button> */}
              </div>
              <div className="mt-8 flex items-center gap-6 text-white/80">
                {/* <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#2E8B57]" />
                  {/* <span>No credit card required</span> 
                  <span>14-day free trial</span>
                </div> */}
                <div className="flex items-center gap-2">
                  {/* <CheckCircle className="w-5 h-5 text-[#2E8B57]" />
                  <span>14-day free trial</span> */}
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <ImageWithFallback
                 // src="https://images.unsplash.com/photo-1748439435495-722cc1728b7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGRhc2hib2FyZCUyMGNvbXB1dGVyfGVufDF8fHx8MTc2NzcwMjU4N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  src={hotelImage} 
                  alt="Maskan Dashboard Preview"
                  className="rounded-2xl shadow-2xl border-4 border-white/20"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-72 h-72 bg-[#2E8B57] rounded-full blur-3xl opacity-20"></div>
              <div className="absolute -top-6 -right-6 w-72 h-72 bg-[#F4A261] rounded-full blur-3xl opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* What It Does Section */}
      <section className="py-24 bg-[#F4F6F8]">
        <div className="container-grid">
          <div className="text-center mb-16">
            <Badge className="bg-[#0F2A44]/10 text-[#0F2A44] hover:bg-[#0F2A44]/10 mb-4">
              What Maskan Does
            </Badge>
            <h2 className="text-4xl text-neutral-900 mb-6">
              Everything You Need to Run Your Hotel
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Maskan centralizes all your hotel operations into one powerful platform, 
              giving you complete visibility and control over every aspect of your business.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="p-8 hover:shadow-lg transition-shadow">
                  <div className={`${feature.color} w-14 h-14 rounded-xl flex items-center justify-center mb-6`}>
                    <Icon className={`w-7 h-7 ${feature.iconColor}`} />
                  </div>
                  <h3 className="text-neutral-900 mb-3">{feature.title}</h3>
                  <p className="text-neutral-600 leading-relaxed">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="py-16 bg-white">
        <div className="container-grid">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {additionalFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.text} className="flex items-center gap-3 p-4 bg-[#F4F6F8] rounded-lg">
                  <CheckCircle className="w-5 h-5 text-[#2E8B57] flex-shrink-0" />
                  <span className="text-neutral-700">{feature.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white">
        <div className="container-grid">
          <div className="text-center mb-16">
            <Badge className="bg-[#2E8B57]/10 text-[#2E8B57] hover:bg-[#2E8B57]/10 mb-4">
              Main Benefits
            </Badge>
            <h2 className="text-4xl text-neutral-900 mb-6">
              Transform How You Manage Your Hotel
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Maskan doesn't just digitize your operations—it revolutionizes them with 
              intelligent automation and real-time insights.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <Card key={benefit.title} className="p-8 text-center hover:shadow-xl transition-shadow border-2">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#0F2A44] to-[#2E8B57] rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="mb-6">
                    <div className="text-5xl text-[#0F2A44] mb-2">{benefit.stat}</div>
                    <div className="text-[#2E8B57] uppercase tracking-wide">{benefit.statLabel}</div>
                  </div>
                  <h3 className="text-neutral-900 mb-4">{benefit.title}</h3>
                  <p className="text-neutral-600 leading-relaxed">{benefit.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who It's For Section */}
      <section className="py-24 bg-[#F4F6F8]">
        <div className="container-grid">
          <div className="text-center mb-16">
            <Badge className="bg-[#F4A261]/10 text-[#F4A261] hover:bg-[#F4A261]/10 mb-4">
              Who It's For
            </Badge>
            <h2 className="text-4xl text-neutral-900 mb-6">
              Built for Hotels of All Sizes
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Whether you're running a boutique hotel or managing a chain, 
              Maskan scales with your business needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {whoItsFor.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="p-8 text-center bg-white hover:shadow-lg transition-shadow">
                  <div className="w-16 h-16 bg-[#0F2A44] rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-neutral-900 mb-3">{item.title}</h3>
                  <p className="text-neutral-600">{item.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Visual Preview Section */}
      {/* <section className="py-24 bg-white">
        <div className="container-grid">
          <div className="text-center mb-16">
            <Badge className="bg-[#0F2A44]/10 text-[#0F2A44] hover:bg-[#0F2A44]/10 mb-4">
              Platform Preview
            </Badge>
            <h2 className="text-4xl text-neutral-900 mb-6">
              Intuitive Interface, Powerful Features
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Experience a clean, professional interface designed specifically for hotel operations.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1759038085950-1234ca8f5fed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJlY2VwdGlvbiUyMGRlc2t8ZW58MXx8fHwxNzY3NjYxMzY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Hotel Reception"
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#2E8B57]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-[#2E8B57]" />
                </div>
                <div>
                  <h3 className="text-neutral-900 mb-2">Real-Time Dashboard</h3>
                  <p className="text-neutral-600">Monitor all key metrics at a glance—occupancy rates, revenue, bookings, and staff performance.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#2E8B57]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-[#2E8B57]" />
                </div>
                <div>
                  <h3 className="text-neutral-900 mb-2">Role-Based Access Control</h3>
                  <p className="text-neutral-600">Different users are given access based on their assigned roles, improving security and operational control.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#2E8B57]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-[#2E8B57]" />
                </div>
                <div>
                  <h3 className="text-neutral-900 mb-2">Automated Reporting</h3>
                  <p className="text-neutral-600">Generate detailed financial and operational reports with just one click.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#2E8B57]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-[#2E8B57]" />
                </div>
                <div>
                  <h3 className="text-neutral-900 mb-2">Integrated Booking and Guest Management</h3>
                  <p className="text-neutral-600">Manage reservations and guest records in one centralised system to improve accuracy and reduce manual work.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Stats Section */}
      {/* <section className="py-16 bg-gradient-to-r from-[#0F2A44] to-[#2E8B57]">
        <div className="container-grid">
          <div className="grid md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-5xl mb-2">500+</div>
              <div className="text-white/80">Hotels Using Maskan</div>
            </div>
            <div>
              <div className="text-5xl mb-2">25K+</div>
              <div className="text-white/80">Rooms Managed</div>
            </div>
            <div>
              <div className="text-5xl mb-2">1M+</div>
              <div className="text-white/80">Bookings Processed</div>
            </div>
            <div>
              <div className="text-5xl mb-2">99.9%</div>
              <div className="text-white/80">Uptime Guarantee</div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Final CTA Section */}
      <section className="py-24 bg-white">
        <div className="container-grid">
          <Card className="p-12 lg:p-16 bg-gradient-to-br from-[#F4F6F8] to-white border-2">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-4xl lg:text-5xl text-neutral-900 mb-6">
                Ready to Transform Your Hotel Operations?
              </h2>
              <p className="text-xl text-neutral-600 mb-8">
                Register your hotel in Maskan to streamline operations, 
                increase revenue, and deliver exceptional guest experiences.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button
                  size="lg"
                  onClick={onGetStarted}
                  className="bg-[#0F2A44] hover:bg-[#1a3a5a] text-white text-lg px-8 py-6"
                >
                  Get Started Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                {/* <Button
                  size="lg"
                  variant="outline"
                  className="border-[#0F2A44] text-[#0F2A44] hover:bg-[#0F2A44] hover:text-white text-lg px-8 py-6"
                >
                  Schedule a Demo
                </Button> */}
              </div>
              <p className="text-neutral-500 mt-6">
                {/* No credit card required • 14-day free trial • Cancel anytime */}
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-[#0F2A44] text-white">
        <div className="container-grid">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Bed className="w-6 h-6" />
                <span className="font-semibold text-lg">Maskan</span>
              </div>
              <p className="text-white/70">
                Complete hotel management platform for modern hospitality businesses.
              </p>
            </div>
            {/* <div>
              <h4 className="mb-4">Product</h4>
              <ul className="space-y-2 text-white/70">
                <li><a href="#" className="hover:text-white">Features</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
                <li><a href="#" className="hover:text-white">Demo</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Company</h4>
              <ul className="space-y-2 text-white/70">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Legal</h4>
              <ul className="space-y-2 text-white/70">
                <li><a href="#" className="hover:text-white">Privacy</a></li>
                <li><a href="#" className="hover:text-white">Terms</a></li>
                <li><a href="#" className="hover:text-white">Security</a></li>
              </ul>
            </div> */}
          </div>
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/70">
            © 2026 Maskan. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
