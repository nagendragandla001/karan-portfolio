"use client";

import { useState, useEffect, useRef } from "react";

interface SkillCategory {
  category: string;
  skills: string[];
  icon: string;
}

const skillsData: SkillCategory[] = [
  {
    category: "Product Strategy",
    icon: "🎯",
    skills: [
      "Product Vision & Strategy",
      "OKRs & Roadmapping",
      "0-to-1 Product Launches",
      "Platform Thinking",
      "GTM Execution",
    ],
  },
  {
    category: "Lending & Fintech",
    icon: "💰",
    skills: [
      "Credit Risk Management",
      "Underwriting Frameworks",
      "Funnel Optimization",
      "Payback & Loss Analysis",
      "Regulatory Compliance",
    ],
  },
  {
    category: "Growth & Analytics",
    icon: "📈",
    skills: [
      "A/B Testing & Experimentation",
      "Data-Driven Decision Making",
      "Viral Loops & CLM",
      "User Acquisition",
      "Retention Optimization",
    ],
  },
  {
    category: "Technical PM",
    icon: "⚙️",
    skills: [
      "API Orchestration",
      "Platform Architecture",
      "ML/AI Integration",
      "Data Analytics",
      "System Design",
    ],
  },
  {
    category: "UX & Design",
    icon: "🎨",
    skills: [
      "User Experience Design",
      "Behavioral Psychology",
      "Gamification",
      "Design Thinking",
      "User Research",
    ],
  },
  {
    category: "Leadership",
    icon: "👥",
    skills: [
      "Cross-Functional Leadership",
      "Team Building",
      "Stakeholder Management",
      "Mentorship",
      "P&L Management",
    ],
  },
];

export default function Skills() {
  const [visibleCategories, setVisibleCategories] = useState<number[]>([]);
  const categoryRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = categoryRefs.current.indexOf(
              entry.target as HTMLDivElement,
            );
            if (index !== -1 && !visibleCategories.includes(index)) {
              setVisibleCategories((prev) => [...prev, index]);
            }
          }
        });
      },
      { threshold: 0.1 },
    );

    categoryRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [visibleCategories]);

  return (
    <section
      id="skills"
      className="py-20 bg-gradient-to-br from-gray-50 to-blue-50"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">
          Skills & Expertise
        </h2>
        <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
          Comprehensive skill set spanning product management, fintech, and
          technical leadership
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {skillsData.map((category, index) => (
            <div
              key={index}
              ref={(el) => {
                categoryRefs.current[index] = el;
              }}
              className={`transition-all duration-700 ${
                visibleCategories.includes(index)
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-95"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full">
                <div className="text-5xl mb-4">{category.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {category.category}
                </h3>
                <ul className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <li
                      key={skillIndex}
                      className="flex items-start gap-2 text-gray-700"
                    >
                      <span className="text-blue-600 mt-1">▹</span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Interests Section */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-6 text-gray-900">
            Interests
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {["Personal Finance", "Trekking", "Photography"].map(
              (interest, index) => (
                <span
                  key={index}
                  className="px-6 py-3 bg-blue-600 text-white rounded-full font-medium shadow-lg hover:bg-blue-700 transition-colors duration-300"
                >
                  {interest}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
