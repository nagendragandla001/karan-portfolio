import Link from "next/link";
import React from "react";
import { blogs, type Blog } from "../../data/blogs";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return blogs.map((blog: Blog) => ({
    id: blog.id,
  }));
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const blog = blogs.find((b: Blog) => b.id === id);

  if (!blog) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <nav className="container mx-auto px-6 py-4">
          <Link
            href="/"
            className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors"
          >
            ← Back to Portfolio
          </Link>
        </nav>
      </header>

      {/* Blog Header */}
      <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white py-20">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="flex items-center gap-4 mb-6">
            <span className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-sm font-medium">
              {blog.category}
            </span>
            <span className="text-sm opacity-90">{blog.date}</span>
            <span className="text-sm opacity-90">{blog.readTime}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">{blog.title}</h1>
          <p className="text-xl opacity-90 max-w-3xl">{blog.excerpt}</p>
        </div>
      </div>

      {/* Blog Content */}
      <article className="container mx-auto px-6 py-16 max-w-4xl">
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
          <div className="blog-content">{renderBlogContent(blog.content)}</div>
        </div>

        {/* Share Section */}
        <div className="mt-12 bg-blue-50 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Share this article
          </h3>
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Share on LinkedIn
            </button>
            <button className="px-6 py-3 bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-900 transition-colors">
              Share on Twitter
            </button>
          </div>
        </div>

        {/* More Blogs */}
        <div className="mt-16">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">
            More Articles
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogs
              .filter((b: Blog) => b.id !== blog.id)
              .slice(0, 2)
              .map((relatedBlog: Blog) => (
                <Link key={relatedBlog.id} href={`/blog/${relatedBlog.id}`}>
                  <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6">
                    <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">
                      {relatedBlog.category}
                    </span>
                    <h4 className="text-xl font-bold text-gray-900 mt-4 mb-2 hover:text-blue-600">
                      {relatedBlog.title}
                    </h4>
                    <p className="text-gray-600 mb-4">{relatedBlog.excerpt}</p>
                    <span className="text-blue-600 font-medium">
                      Read More →
                    </span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </article>
    </div>
  );
}

// Improved markdown to React components converter
function renderBlogContent(markdown: string) {
  const lines = markdown.trim().split("\n");
  const elements: React.ReactElement[] = [];
  let currentParagraph: string[] = [];
  let inCodeBlock = false;
  let codeBlockContent: string[] = [];
  let codeBlockLanguage = "";
  let key = 0;

  const flushParagraph = () => {
    if (currentParagraph.length > 0) {
      const content = currentParagraph.join("\n");
      elements.push(
        <p
          key={`p-${key++}`}
          className="text-gray-700 text-lg leading-relaxed mb-6"
        >
          {parseInlineMarkdown(content)}
        </p>,
      );
      currentParagraph = [];
    }
  };

  lines.forEach((line, index) => {
    // Code blocks
    if (line.startsWith("```")) {
      if (!inCodeBlock) {
        flushParagraph();
        inCodeBlock = true;
        codeBlockLanguage = line.slice(3).trim() || "text";
        codeBlockContent = [];
      } else {
        inCodeBlock = false;
        elements.push(
          <div
            key={`code-${key++}`}
            className="my-8 rounded-lg overflow-hidden shadow-md"
          >
            <div className="bg-gray-800 px-4 py-2 text-gray-300 text-sm font-mono">
              {codeBlockLanguage}
            </div>
            <pre className="bg-gray-900 text-gray-100 p-6 overflow-x-auto">
              <code className="text-sm font-mono leading-relaxed">
                {codeBlockContent.join("\n")}
              </code>
            </pre>
          </div>,
        );
        codeBlockContent = [];
      }
      return;
    }

    if (inCodeBlock) {
      codeBlockContent.push(line);
      return;
    }

    // Headers
    if (line.startsWith("# ")) {
      flushParagraph();
      elements.push(
        <h1
          key={`h1-${key++}`}
          className="text-4xl font-bold text-gray-900 mb-6 mt-12 first:mt-0"
        >
          {parseInlineMarkdown(line.slice(2))}
        </h1>,
      );
    } else if (line.startsWith("## ")) {
      flushParagraph();
      elements.push(
        <h2
          key={`h2-${key++}`}
          className="text-3xl font-bold text-gray-900 mb-4 mt-12 pt-8 border-t border-gray-200 first:border-0 first:pt-0"
        >
          {parseInlineMarkdown(line.slice(3))}
        </h2>,
      );
    } else if (line.startsWith("### ")) {
      flushParagraph();
      elements.push(
        <h3
          key={`h3-${key++}`}
          className="text-2xl font-bold text-gray-900 mb-3 mt-8"
        >
          {parseInlineMarkdown(line.slice(4))}
        </h3>,
      );
    } else if (line.startsWith("#### ")) {
      flushParagraph();
      elements.push(
        <h4
          key={`h4-${key++}`}
          className="text-xl font-bold text-gray-900 mb-3 mt-6"
        >
          {parseInlineMarkdown(line.slice(5))}
        </h4>,
      );
    }
    // Horizontal rule
    else if (line.trim() === "---") {
      flushParagraph();
      elements.push(
        <hr key={`hr-${key++}`} className="my-12 border-gray-300" />,
      );
    }
    // Unordered list
    else if (line.startsWith("- ")) {
      flushParagraph();
      const listItems: string[] = [line.slice(2)];
      let i = index + 1;
      while (i < lines.length && lines[i].startsWith("- ")) {
        listItems.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <ul
          key={`ul-${key++}`}
          className="list-disc list-outside ml-6 mb-6 space-y-2"
        >
          {listItems.map((item, idx) => (
            <li
              key={`li-${idx}`}
              className="text-gray-700 text-lg leading-relaxed pl-2"
            >
              {parseInlineMarkdown(item)}
            </li>
          ))}
        </ul>,
      );
    }
    // Blockquote
    else if (line.startsWith("> ")) {
      flushParagraph();
      elements.push(
        <blockquote
          key={`quote-${key++}`}
          className="border-l-4 border-blue-600 pl-6 py-2 my-6 italic text-gray-700 bg-blue-50 rounded-r-lg"
        >
          {parseInlineMarkdown(line.slice(2))}
        </blockquote>,
      );
    }
    // Empty line
    else if (line.trim() === "") {
      flushParagraph();
    }
    // Regular paragraph
    else {
      currentParagraph.push(line);
    }
  });

  flushParagraph();
  return <div className="space-y-1">{elements}</div>;
}

// Parse inline markdown (bold, italic, links, code)
function parseInlineMarkdown(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  let currentText = text;
  let keyCounter = 0;

  // Process bold, italic, code, and links
  const patterns = [
    { regex: /\*\*\*(.+?)\*\*\*/g, Component: "strong-em" },
    { regex: /\*\*(.+?)\*\*/g, Component: "strong" },
    { regex: /\*(.+?)\*/g, Component: "em" },
    { regex: /`(.+?)`/g, Component: "code" },
    { regex: /\[(.+?)\]\((.+?)\)/g, Component: "link" },
  ];

  const processText = (str: string): React.ReactNode[] => {
    const result: React.ReactNode[] = [];
    let lastIndex = 0;
    let match;

    // Find all matches for all patterns
    const matches: Array<{
      index: number;
      length: number;
      type: string;
      content: string;
      url?: string;
    }> = [];

    patterns.forEach((pattern) => {
      const regex = new RegExp(pattern.regex);
      let m;
      while ((m = regex.exec(str)) !== null) {
        if (pattern.Component === "link") {
          matches.push({
            index: m.index,
            length: m[0].length,
            type: pattern.Component,
            content: m[1],
            url: m[2],
          });
        } else {
          matches.push({
            index: m.index,
            length: m[0].length,
            type: pattern.Component,
            content: m[1],
          });
        }
      }
    });

    // Sort matches by index
    matches.sort((a, b) => a.index - b.index);

    // Process matches
    matches.forEach((match, idx) => {
      if (match.index >= lastIndex) {
        // Add text before match
        if (match.index > lastIndex) {
          result.push(str.substring(lastIndex, match.index));
        }

        // Add formatted match
        const key = `inline-${keyCounter++}`;
        switch (match.type) {
          case "strong-em":
            result.push(
              <strong key={key}>
                <em>{match.content}</em>
              </strong>,
            );
            break;
          case "strong":
            result.push(
              <strong key={key} className="font-bold text-gray-900">
                {match.content}
              </strong>,
            );
            break;
          case "em":
            result.push(
              <em key={key} className="italic">
                {match.content}
              </em>,
            );
            break;
          case "code":
            result.push(
              <code
                key={key}
                className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-sm font-mono"
              >
                {match.content}
              </code>,
            );
            break;
          case "link":
            result.push(
              <a
                key={key}
                href={match.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline font-medium"
              >
                {match.content}
              </a>,
            );
            break;
        }

        lastIndex = match.index + match.length;
      }
    });

    // Add remaining text
    if (lastIndex < str.length) {
      result.push(str.substring(lastIndex));
    }

    return result.length > 0 ? result : [str];
  };

  return processText(currentText);
}
