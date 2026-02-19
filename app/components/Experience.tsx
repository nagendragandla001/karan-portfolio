"use client";

import { useState, useEffect, useRef } from "react";

interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  period: string;
  description: string;
  achievements: string[];
}

const experiences: ExperienceItem[] = [
  {
    company: "STASH FIN",
    role: "Principal Product Manager",
    location: "Gurugram",
    period: "Sep 2024 - Present",
    description:
      "Leading product strategy for lending, partnering with Risk/Credit on underwriting, eligibility frameworks, funnel conversion, and credit accessibility",
    achievements: [
      "Scaled Disbursals (₹200Cr to ₹500Cr): Redesigned credit, KYC, and underwriting flows using data-driven credit policies and risk guardrails",
      "Optimized Funnel Uplift 120%: Achieved 120% Lead-to-Disbursal uplift via ML-driven segmentation, eligibility tuning, and lifecycle targeting",
      "Design overhaul to increase Engagement by 25%: Used behavioral design to lift engagement 25% and improve payback conversions by 12%",
      "Expanded Eligible Users 24% & STP Up 19%: Achieved through SMS-based alt-data underwriting that cut manual reviews and reduced team load 70%",
      "Raised Approvals 22% While Cutting NPAs 31%: Enabled by integrating AA real-time income signals into risk models and tightening credit policy guardrails",
      "Unlocked ₹100Cr+ Monthly Through Partner APIs: Built and scaled platform integrations that opened new acquisition and repayment channels",
    ],
  },
  {
    company: "BEEPKART",
    role: "Head of Product",
    location: "Bangaluru",
    period: "Jan 2022 - Jul 2024",
    description:
      "Built the Product & Tech org from scratch, scaling to 5 PMs and 23 engineers and taking the company from early stage to a top used 2-wheeler platform",
    achievements: [
      "Scaled Sales 35x: Scaled sales from 40 to 1,400 monthly units via product and pricing innovations that improved inventory turns",
      "Cut Costs 60% with AI Grading: Designed AI vehicle-inspection and risk grading engine that reduced refurbishment errors 60% and improved trust",
      "Conversion Up 32% via Data UX: Rebuilt onboarding using data-driven flow optimisation, lifting browse-to-book conversion by 32%",
      "Sales Conversion Up 27% via ML: Built ML-powered smart-calling B2B acquisition engine for dealers that scored high-intent leads",
    ],
  },
  {
    company: "TIMES INTERNET",
    role: "Senior Product Manager",
    location: "Gurugram, San Francisco",
    period: "Apr 2019 - Jan 2022",
    description:
      'Led the 0-to-1 build and launch of "Longwalks," a mental-health focused social platform',
    achievements: [
      "User Acquisition Up 4.5x: Built Longwalks 0→1 using AI-driven content loops, driving 4.5x organic user acquisition growth",
      "Retention Up 32% with AI Conversations: Created an AI-guided reflective conversation engine that lifted Week-1 retention by 32%",
      "Network Growth Up 56% via UGC: Launched UGC and public-sharing systems that boosted active social network creation by 56%",
      "Engagement Up 48% Through Categories: Expanded into new categories using data-led insights, increasing session depth 48% and daily interactions 29%",
    ],
  },
  {
    company: "HIKE",
    role: "Product Manager",
    location: "New Delhi",
    period: "Dec 2015 - Apr 2019",
    description:
      "Key member of the product team for India's first homegrown unicorn messenger",
    achievements: [
      "Time Spent Up 30% via Content: Launched Hike Games and News, using data-led content loops to lift platform time spent 30% and DAU engagement 27%",
      "UGC Up 35% with Hike Exclusives: Built Hike Exclusives to drive creator output and spark a 35% surge in high-quality UGC (User Generated Content)",
      "Retention Up 22% via Gamification: Designed gamified progression systems that improved Day-30 retention 22% and weekly stickiness 31%",
    ],
  },
];

export default function Experience() {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = itemRefs.current.indexOf(
              entry.target as HTMLDivElement,
            );
            if (index !== -1 && !visibleItems.includes(index)) {
              setVisibleItems((prev) => [...prev, index]);
            }
          }
        });
      },
      { threshold: 0.1 },
    );

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [visibleItems]);

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">
          Professional Experience
        </h2>
        <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
          10+ years of building and scaling high-growth B2C platforms
        </p>

        <div className="max-w-5xl mx-auto">
          {experiences.map((exp, index) => (
            <div
              key={index}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className={`mb-12 transition-all duration-700 ${
                visibleItems.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <div className="relative pl-8 border-l-4 border-blue-600 pb-8">
                {/* Timeline Dot */}
                <div className="absolute -left-3 top-0 w-6 h-6 bg-blue-600 rounded-full border-4 border-white shadow-lg"></div>

                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        {exp.company}
                      </h3>
                      <h4 className="text-xl text-blue-600 font-semibold">
                        {exp.role}
                      </h4>
                    </div>
                    <div className="text-gray-600 mt-2 md:mt-0 md:text-right">
                      <p className="font-medium">{exp.period}</p>
                      <p className="text-sm">{exp.location}</p>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4 italic">{exp.description}</p>

                  <div className="space-y-3">
                    <h5 className="font-semibold text-gray-900">
                      Key Achievements:
                    </h5>
                    {exp.achievements.map((achievement, achIndex) => (
                      <div
                        key={achIndex}
                        className={`flex items-start gap-3 transition-all duration-500 delay-${achIndex * 100}`}
                        style={{ transitionDelay: `${achIndex * 100}ms` }}
                      >
                        <svg
                          className="w-5 h-5 text-green-500 flex-shrink-0 mt-1"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <p className="text-gray-700 text-sm leading-relaxed">
                          {achievement}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
