"use client";

import { motion } from "framer-motion";
import { Calendar, ArrowRight, User } from "lucide-react";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  slug: string;
  readTime: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Building Scalable Web Applications with Next.js",
    excerpt:
      "Learn how to architect and build web applications that can grow with your user base. We'll explore best practices for performance optimization and deployment strategies.",
    date: "March 15, 2024",
    author: "Urah Developer",
    category: "Development",
    slug: "building-scalable-apps",
    readTime: "8 min read",
  },
  {
    id: 2,
    title: "Modern CSS: Mastering Grid and Flexbox",
    excerpt:
      "A deep dive into modern CSS layout techniques. Discover when to use Grid vs Flexbox, and how to create responsive designs that look great on all devices.",
    date: "March 8, 2024",
    author: "Urah Developer",
    category: "CSS",
    slug: "modern-css-guide",
    readTime: "12 min read",
  },
  {
    id: 3,
    title: "The Future of Web Development: Trends to Watch",
    excerpt:
      "Exploring emerging technologies and trends shaping the future of web development. From AI integration to edge computing, see what's on the horizon.",
    date: "February 28, 2024",
    author: "Urah Developer",
    category: "Trends",
    slug: "future-of-web-dev",
    readTime: "10 min read",
  },
];

export function Blog() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="blog" className="py-20 px-6 bg-secondary/30">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            Latest Articles
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Insights, tutorials, and thoughts on web development, Cyber
            security, and technology.
          </p>
        </motion.div>

        {/* Blog Posts Grid */}
        <motion.div
          className="grid md:grid-cols-1 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {blogPosts.map((post) => (
            <motion.article
              key={post.id}
              variants={itemVariants}
              className="group cursor-pointer"
              whileHover={{ y: -4 }}
            >
              <div className="h-full flex flex-col p-6 rounded-xl border border-border bg-background hover:border-accent hover:shadow-lg transition-all duration-300">
                {/* Category Badge */}
                <div className="flex items-center gap-2 mb-4">
                  <motion.span
                    className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-accent/20 text-accent"
                    whileHover={{ scale: 1.05 }}
                  >
                    {post.category}
                  </motion.span>
                  <span className="text-xs text-muted-foreground">
                    {post.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-foreground mb-3 leading-snug group-hover:text-accent transition-colors">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-grow">
                  {post.excerpt}
                </p>

                {/* Meta Info */}
                <div className="space-y-3 pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar size={16} />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User size={16} />
                    {post.author}
                  </div>
                </div>

                {/* Read More Link */}
                <motion.a
                  href={`/blog/${post.slug}`}
                  className="mt-6 inline-flex items-center gap-2 font-medium text-accent hover:gap-3 transition-all"
                  whileHover={{ x: 4 }}
                >
                  Read article
                  <ArrowRight size={18} />
                </motion.a>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.a
            href="/blog"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View all articles
            <ArrowRight size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
