import React, { useState } from 'react';
import { 
  CreditCard, 
  Check, 
  X, 
  AlertTriangle, 
  FileText, 
  Calendar,
  ChevronDown,
  Lock,
  ArrowRight
} from 'lucide-react';
import { Button } from './ui/button';

type SubscriptionStatus = 'trial' | 'active' | 'expired';
type PaymentMethod = 'credit-card' | 'apple-pay' | 'stc-pay';

interface PricingPlan {
  id: string;
  name: string;
  roomRange: string;
  price: number;
  currency: string;
  features: string[];
}

export function SubscriptionPage() {
  const [subscriptionStatus, setSubscriptionStatus] = useState<SubscriptionStatus>('trial');
  const [trialDaysRemaining, setTrialDaysRemaining] = useState(3);
  const [selectedPlan, setSelectedPlan] = useState<string>('professional');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod>('credit-card');
  const [showCancelDialog, setShowCancelDialog] = useState(false);

  const plans: PricingPlan[] = [
    {
      id: 'starter',
      name: 'Starter',
      roomRange: 'Up to 20 Rooms',
      price: 249,
      currency: 'SAR',
      features: [
        'Booking Management',
        'Room Management',
        'Staff & Access Control',
        'Reports & Analytics',
        'Pricing Management',
        'Maintenance Tracking',
        'Guest Management',
        'Contract Management',
        'Camera Monitoring',
        'Housekeeping App'
      ]
    },
    {
      id: 'professional',
      name: 'Professional',
      roomRange: '21–50 Rooms',
      price: 499,
      currency: 'SAR',
      features: [
        'Everything in Starter',
        'Priority Support',
        'Advanced Analytics',
        'Custom Reports',
        'API Access',
        'Multi-property Support'
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      roomRange: '50+ Rooms',
      price: 0,
      currency: 'SAR',
      features: [
        'Everything in Professional',
        'Dedicated Account Manager',
        'Custom Integrations',
        'SLA Guarantee',
        'On-premise Option',
        'White Label Available'
      ]
    }
  ];

  const selectedPlanData = plans.find(p => p.id === selectedPlan);
  const isExpired = subscriptionStatus === 'expired';
  const isActive = subscriptionStatus === 'active';

  // Calculate trial progress percentage
const trialProgress = ((14 - trialDaysRemaining) / 14) * 100;

  return (
    <div className="min-h-screen bg-[#F4F6F8]">
      <div className="max-w-7xl mx-auto px-6 py-8">{/* Trial Progress Bar - Only show during trial */}
        {subscriptionStatus === 'trial' && (
          <div className="bg-white rounded-xl p-6 mb-6 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-semibold text-[#0F2A44] mb-1">Free Trial</h3>
                <p className="text-sm text-gray-600">
                  {trialDaysRemaining === 0 ? (
                    <span className="text-[#C94C4C] font-medium">Trial expires today</span>
                  ) : trialDaysRemaining === 1 ? (
                    <span className="text-[#F4A261] font-medium">1 day remaining</span>
                  ) : (
                    <span className="text-gray-600">{trialDaysRemaining} days remaining</span>
                  )}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Day {14 - trialDaysRemaining} of 14</p>
              </div>
            </div>
            {/* <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden"> */}
            <div className="w-full bg-gray-300 rounded-full h-4 overflow-hidden border border-gray-400">

              <div 
                // className="h-full w-full bg-red-600"
                className={`h-full rounded-full ${
                trialDaysRemaining <= 3 ? "bg-red-600" :
                trialDaysRemaining <= 7 ? "bg-orange-500" :
                "bg-green-600"
                }`}


                
                
                style={{ width: `${trialProgress}%` }}



              />
            </div>


          </div>
        )}

        {/* Expired Warning Banner */}
        {isExpired && (
          <div className="bg-[#C94C4C] text-white rounded-xl p-6 mb-6 flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-semibold mb-2">Your trial has expired</h3>
              <p className="text-white/90 mb-4">
                Your account has been locked. Please select a plan and complete payment to restore access to all features.
              </p>
              <div className="flex items-center gap-3">
                <Lock className="w-4 h-4" />
                <span className="text-sm">All features are currently locked</span>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left Column - Plan Selection & Payment */}
          <div className="lg:col-span-2 space-y-6">
            {/* Select Your Plan */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-[#0F2A44] mb-6">Select Your Plan</h2>
              
              <div className="space-y-4">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    onClick={() => plan.id !== 'enterprise' && setSelectedPlan(plan.id)}
                    className={`border-2 rounded-xl p-6 cursor-pointer transition-all ${
                      selectedPlan === plan.id
                        ? 'border-[#2E8B57] bg-[#2E8B57]/5'
                        : 'border-gray-200 hover:border-gray-300'
                    } ${plan.id === 'enterprise' ? 'opacity-75' : ''}`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-semibold text-[#0F2A44]">{plan.name}</h3>
                          {selectedPlan === plan.id && (
                            <div className="w-6 h-6 bg-[#2E8B57] rounded-full flex items-center justify-center">
                              <Check className="w-4 h-4 text-white" />
                            </div>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{plan.roomRange}</p>
                      </div>
                      <div className="text-right">
                        {plan.id === 'enterprise' ? (
                          <div>
                            <p className="font-semibold text-[#0F2A44]">Custom</p>
                            <p className="text-xs text-gray-500">Contact Sales</p>
                          </div>
                        ) : (
                          <div>
                            <p className="text-2xl font-bold text-[#0F2A44]">{plan.price}</p>
                            <p className="text-sm text-gray-500">{plan.currency}/month</p>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {plan.features.slice(0, 3).map((feature, idx) => (
                        <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                          {feature}
                        </span>
                      ))}
                      {plan.features.length > 3 && (
                        <span className="text-xs text-gray-500 px-2 py-1">
                          +{plan.features.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Method */}
            {selectedPlan !== 'enterprise' && (
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h2 className="text-xl font-semibold text-[#0F2A44] mb-6">Payment Method</h2>
                
                {/* Payment Method Selection */}
                <div className="space-y-3 mb-6">
                  <div
                    onClick={() => setSelectedPaymentMethod('credit-card')}
                    className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                      selectedPaymentMethod === 'credit-card'
                        ? 'border-[#2E8B57] bg-[#2E8B57]/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <CreditCard className="w-5 h-5 text-gray-600" />
                        <span className="font-medium text-[#0F2A44]">Credit / Debit Card</span>
                      </div>
                      {selectedPaymentMethod === 'credit-card' && (
                        <Check className="w-5 h-5 text-[#2E8B57]" />
                      )}
                    </div>
                  </div>

                  <div
                    onClick={() => setSelectedPaymentMethod('apple-pay')}
                    className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                      selectedPaymentMethod === 'apple-pay'
                        ? 'border-[#2E8B57] bg-[#2E8B57]/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 bg-black rounded flex items-center justify-center text-white text-xs font-bold">
                          
                        </div>
                        <span className="font-medium text-[#0F2A44]">Apple Pay</span>
                      </div>
                      {selectedPaymentMethod === 'apple-pay' && (
                        <Check className="w-5 h-5 text-[#2E8B57]" />
                      )}
                    </div>
                  </div>

                  <div
                    onClick={() => setSelectedPaymentMethod('stc-pay')}
                    className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                      selectedPaymentMethod === 'stc-pay'
                        ? 'border-[#2E8B57] bg-[#2E8B57]/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 bg-purple-600 rounded flex items-center justify-center text-white text-xs font-bold">
                          S
                        </div>
                        <span className="font-medium text-[#0F2A44]">STC Pay</span>
                      </div>
                      {selectedPaymentMethod === 'stc-pay' && (
                        <Check className="w-5 h-5 text-[#2E8B57]" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Details Form - Show when credit card selected */}
                {selectedPaymentMethod === 'credit-card' && (
                  <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Card Number
                      </label>
                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2E8B57] focus:border-transparent"
                        disabled={isExpired}
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2E8B57] focus:border-transparent"
                          disabled={isExpired}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          CVV
                        </label>
                        <input
                          type="text"
                          placeholder="123"
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2E8B57] focus:border-transparent"
                          disabled={isExpired}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Cardholder Name
                      </label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2E8B57] focus:border-transparent"
                        disabled={isExpired}
                      />
                    </div>
                  </div>
                )}

                {/* Pay Button */}
                <div className="mt-6">
                  <Button 
                    className="w-full py-6 text-lg bg-[#2E8B57] hover:bg-[#247047] flex items-center justify-center gap-2"
                    onClick={() => setSubscriptionStatus('active')}
                  >
                    Pay {selectedPlanData?.price} {selectedPlanData?.currency} & Activate
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                  <p className="text-center text-sm text-gray-500 mt-3">
                    Secure payment • Cancel anytime • Auto-renews monthly
                  </p>
                </div>
              </div>
            )}

            {/* Enterprise Contact */}
            {selectedPlan === 'enterprise' && (
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="text-center py-8">
                  <h3 className="font-semibold text-[#0F2A44] mb-2">Contact Our Sales Team</h3>
                  <p className="text-gray-600 mb-6">
                    Get a custom quote tailored to your hotel's needs
                  </p>
                  <Button className="bg-[#0F2A44] hover:bg-[#1a3d5f]">
                    Schedule a Call
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Subscription Management */}
          <div className="space-y-6">
            {/* Current Subscription Summary */}
            {selectedPlanData && selectedPlan !== 'enterprise' && (
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="font-semibold text-[#0F2A44] mb-4">Order Summary</h3>
                
                <div className="space-y-3 pb-4 border-b border-gray-200">
                  <div className="flex justify-between">
                    <span className="text-gray-600">{selectedPlanData.name} Plan</span>
                    <span className="font-medium text-[#0F2A44]">
                      {selectedPlanData.price} {selectedPlanData.currency}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Billing Cycle</span>
                    <span className="text-gray-700">Monthly</span>
                  </div>
                </div>

                <div className="pt-4 flex justify-between">
                  <span className="font-semibold text-[#0F2A44]">Total Due Today</span>
                  <span className="font-bold text-[#0F2A44]">
                    {selectedPlanData.price} {selectedPlanData.currency}
                  </span>
                </div>

                <div className="mt-4 p-3 bg-[#F4F6F8] rounded-lg">
                  <p className="text-xs text-gray-600">
                    Next billing date: {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
              </div>
            )}

            {/* Subscription Management - Only show if active */}
            {isActive && (
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="font-semibold text-[#0F2A44] mb-4">Manage Subscription</h3>
                
                <div className="space-y-3">
                  <button className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-gray-600" />
                      <span className="text-[#0F2A44]">Change Plan</span>
                    </div>
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  </button>

                  <button className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-gray-600" />
                      <span className="text-[#0F2A44]">View Invoices</span>
                    </div>
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  </button>

                  <button 
                    onClick={() => setShowCancelDialog(true)}
                    className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-red-50 rounded-lg transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <X className="w-5 h-5 text-gray-600 group-hover:text-[#C94C4C]" />
                      <span className="text-[#0F2A44] group-hover:text-[#C94C4C]">Cancel Subscription</span>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* Features Included */}
            {selectedPlanData && (
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="font-semibold text-[#0F2A44] mb-4">What's Included</h3>
                <ul className="space-y-2.5">
                  {selectedPlanData.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="w-5 h-5 text-[#2E8B57] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Support */}
            <div className="bg-gradient-to-br from-[#0F2A44] to-[#1a3d5f] rounded-xl p-6 text-white">
              <h3 className="font-semibold mb-2">Need Help?</h3>
              <p className="text-white/80 text-sm mb-4">
                Our support team is here to help you get the most out of Nuzul.
              </p>
              <Button variant="outline" className="w-full border-white text-white hover:bg-white hover:text-[#0F2A44]">
                Contact Support
              </Button>
            </div>
          </div>
        </div>

        {/* Testing Controls */}
        <div className="mt-8 p-6 bg-gray-100 rounded-xl border-2 border-dashed border-gray-300">
          <h3 className="font-semibold text-gray-700 mb-4">Testing Controls (Dev Only)</h3>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              onClick={() => {
                setSubscriptionStatus('trial');
                setTrialDaysRemaining(3);
              }}
            >
              Set Trial (3 days)
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setSubscriptionStatus('trial');
                setTrialDaysRemaining(0);
              }}
            >
              Set Trial (Expires Today)
            </Button>
            <Button
              variant="outline"
              onClick={() => setSubscriptionStatus('expired')}
            >
              Set Expired
            </Button>
            <Button
              variant="outline"
              onClick={() => setSubscriptionStatus('active')}
            >
              Set Active
            </Button>
          </div>
        </div>
      </div>

      {/* Cancel Subscription Dialog */}
      {showCancelDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-6 h-6 text-[#C94C4C]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#0F2A44] mb-2">Cancel Subscription?</h3>
                <p className="text-gray-600 text-sm">
                  You'll lose access to all features at the end of your current billing period. Your data will be retained for 30 days.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowCancelDialog(false)}
              >
                Keep Subscription
              </Button>
              <Button
                className="flex-1 bg-[#C94C4C] hover:bg-[#a33e3e]"
                onClick={() => {
                  setShowCancelDialog(false);
                  setSubscriptionStatus('expired');
                }}
              >
                Cancel Anyway
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}