import React, { useState } from "react";
import { Check, ArrowRight, HelpCircle, Bed } from "lucide-react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";

interface PricingTier {
  name: string;
  roomRange: string;
  price: string;
  priceDetail: string;
  isCustom: boolean;
  highlighted?: boolean;

}

interface FAQ {
  question: string;
  answer: string;
}
interface PricingPageProps {
  onPricing: () => void;
}

export function PricingPage({ onPricing }: PricingPageProps) {
  const currency = localStorage.getItem('currency') || 'SAR';
  const navigate = useNavigate();

  const [openFaqIndex, setOpenFaqIndex] = useState<
    number | null
  >(null);

  //   const features = [];

  const pricingTiers: PricingTier[] = [
    {
      name: "Starter",
      roomRange: "Up to 20 Rooms",
      price: "199–299",
      priceDetail: `${currency} / month`,
      isCustom: false,
    },
    {
      name: "Professional",
      roomRange: "21–50 Rooms",
      price: "399–599",
      priceDetail: `${currency} / month`,
      isCustom: false,
      highlighted: true,
    },
    {
      name: "Enterprise",
      roomRange: "50+ Rooms",
      price: "Custom",
      priceDetail: "Pricing",
      isCustom: true,
    },
  ];


  const faqs: FAQ[] = [
    {
      question: "What is included in the free trial?",
      answer:
        "All plans include a 14-day free trial with full access to every feature. You can test the complete system with unlimited users and features.",
    },
    {
      question: "Can I switch plans later?",
      answer:
        "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and pricing is prorated based on your billing cycle.",
    },
    {
      question: "Are there any setup fees or hidden costs?",
      answer:
        "No hidden fees. The monthly price includes everything: unlimited staff accounts, all features, updates, and customer support. You only pay the base monthly fee for your hotel size.",
    },
    {
      question: "What happens after the free trial?",
      answer:
        "After your 14-day trial ends, you can choose a plan that fits your hotel size. Your data is preserved, and you can continue seamlessly without any interruption.",
    },
  ];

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
                className=" bg-[#0F2A44] hover:bg-[#1a3a5a] text-white"
              >
                Get Started
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

          </div>
        </div>
      </nav>



      {/* Hero Section */}
      <section className="mt-8 pt-24 pb-16 px-6">

        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0F2A44] mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            All features included. Pricing scales only by hotel
            size.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      {/* <section className="pb-16 px-6"> */}
      <section className="py-16 px-6 mb-8">

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl p-8 transition-all ${tier.highlighted
                    ? "ring-2 ring-[#2E8B57] shadow-xl scale-105"
                    : "shadow-lg hover:shadow-xl"
                  }`}
              >
                {tier.highlighted && (
                  <div className="inline-block bg-[#2E8B57] text-white text-sm font-medium px-4 py-1.5 rounded-full mb-4">
                    Most Popular
                  </div>
                )}

                <h3 className="text-2xl font-bold text-[#0F2A44] mb-2">
                  {tier.name}
                </h3>
                <p className="text-gray-600 mb-6">
                  {tier.roomRange}
                </p>

                <div className="mb-8">
                  {tier.isCustom ? (
                    <div>
                      <div className="text-4xl font-bold text-[#0F2A44] mb-2">
                        {tier.price}
                      </div>
                      <div className="text-gray-600">
                        {tier.priceDetail}
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="text-4xl font-bold text-[#0F2A44] mb-2">
                        {tier.price}
                      </div>
                      <div className="text-gray-600">
                        {tier.priceDetail}
                      </div>
                    </div>
                  )}
                </div>

                {/* <div className="bg-[#F4F6F8] rounded-lg px-4 py-3 mb-6">
                  <p className="text-sm font-medium text-[#2E8B57] text-center">
                    ✓ All features included
                  </p>
                </div> */}

                {/* <ul className="space-y-3 mb-8">
                  {features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3"
                    >
                      <Check className="w-5 h-5 text-[#2E8B57] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul> */}

                <button
                  className={`w-full py-3.5 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${tier.isCustom
                      ? "bg-white border-2 border-[#0F2A44] text-[#0F2A44] hover:bg-[#0F2A44] hover:text-white"
                      : tier.highlighted
                        ? "bg-[#2E8B57] text-white hover:bg-[#247047]"
                        : "bg-[#0F2A44] text-white hover:bg-[#1a3d5f]"
                    }`}
                >
                  {tier.isCustom
                    ? "Contact Sales"
                    : "Start Free Trial"}
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>

          {/* Trial Notice */}
          <div className="text-center mt-12 ">
            <p className="text-gray-600">
              <span className="font-medium">
                14-day free trial.
              </span>{" "}
              {/* No credit card required. */}
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      {/* <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F2A44] mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600">
              Everything you need to know about Maskan pricing
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-[#F4F6F8] rounded-xl overflow-hidden"
              >
                <button
                  onClick={() =>
                    setOpenFaqIndex(
                      openFaqIndex === index ? null : index,
                    )
                  }
                  className="w-full px-6 py-5 flex items-start justify-between gap-4 text-left hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-start gap-3 flex-1">
                    <HelpCircle className="w-5 h-5 text-[#2E8B57] flex-shrink-0 mt-0.5" />
                    <span className="font-medium text-[#0F2A44]">
                      {faq.question}
                    </span>
                  </div>
                  <div
                    className={`transform transition-transform ${openFaqIndex === index ? "rotate-180" : ""}`}
                  >
                    <svg
                      className="w-5 h-5 text-gray-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </button>
                {openFaqIndex === index && (
                  <div className="px-6 pb-5 pl-14">
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Final CTA Section */}
      {/* <section className="py-20 px-6 bg-gradient-to-br from-[#0F2A44] to-[#1a3d5f]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to manage your hotel from one place?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Join hotel owners who trust Maskan to streamline
            their operations, manage staff, and deliver
            exceptional guest experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-[#2E8B57] text-white rounded-lg font-medium hover:bg-[#247047] transition-all flex items-center justify-center gap-2">
              Start Free Trial
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 bg-white text-[#0F2A44] rounded-lg font-medium hover:bg-gray-100 transition-all">
              Schedule a Demo
            </button>
          </div>
          <p className="text-gray-300 mt-6 text-sm">
            No credit card required • Full access to all
            features
          </p>
        </div>
      </section> */}

      {/* Footer */}
      {/* <footer className="bg-[#0F2A44] text-white py-12 px-6"> */}
      <footer className="mt-44 bg-[#0F2A44] text-white py-12 px-6">

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-4">Maskan</h3>
              <p className="text-gray-400 text-sm">
                Complete hotel management system for modern
                hospitality.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    Security
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    Support
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    Privacy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
            <p>© 2026 Maskan. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}