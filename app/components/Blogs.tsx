"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { blogs } from "../data/blogs";

export default function Blogs() {
  const [visibleBlogs, setVisibleBlogs] = useState<number[]>([]);
  const blogRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = blogRefs.current.indexOf(
              entry.target as HTMLDivElement,
            );
            if (index !== -1 && !visibleBlogs.includes(index)) {
              setVisibleBlogs((prev) => [...prev, index]);
            }
          }
        });
      },
      { threshold: 0.1 },
    );

    blogRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [visibleBlogs]);

  return (
    <section id="blogs" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">
          Blog & Insights
        </h2>
        <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
          Sharing learnings on product management, fintech, growth, and
          technology
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {blogs.map((blog, index) => (
            <div
              key={blog.id}
              ref={(el) => {
                blogRefs.current[index] = el;
              }}
              className={`transition-all duration-700 ${
                visibleBlogs.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <Link href={`/blog/${blog.id}`}>
                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full flex flex-col">
                  <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-white text-6xl opacity-20">
                        {index === 0
                          ? "💰"
                          : index === 1
                            ? "🚀"
                            : index === 2
                              ? "🤖"
                              : index === 3
                                ? "🧠"
                                : "⚙️"}
                      </div>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">
                        {blog.category}
                      </span>
                      <span className="text-sm text-gray-500">
                        {blog.readTime}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors">
                      {blog.title}
                    </h3>
                    <p className="text-gray-600 mb-4 flex-1">{blog.excerpt}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{blog.date}</span>
                      <span className="text-blue-600 font-medium hover:underline">
                        Read More →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
