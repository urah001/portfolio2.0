"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Github, Linkedin, Mail, Calendar, Shield, Code2 } from "lucide-react";
import { Header } from "@/components/header";

export default function AboutSection() {
  return (
    <>
      <Header />
      <section
        id="about"
        className="relative w-full py-24 px-6 md:px-16 bg-gradient-to-b from-[#0a0a0a] to-[#150e2b] text-white"
      >
        <div className="max-w-7xl mx-auto">
          {/* TOP PROFILE SECTION */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <Image
                  src="/profile.jpg"
                  alt="Urah Profile"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-indigo-500 bg-clip-text text-transparent">
                About Me
              </h2>

              <h3 className="mt-4 text-2xl font-semibold">
                Urah — Developer & Cyber Security Specialist
              </h3>

              <p className="mt-6 text-gray-300 leading-relaxed">
                I am a Web Developer and Cyber Security Specialist passionate
                about building secure, scalable and intelligent digital systems.
                I craft intuitive user experiences while implementing strong
                security architectures that protect applications from modern
                threats. My work spans full-stack development, machine learning
                systems, network security, and secure API architectures.
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-medium hover:scale-105 transition"
                >
                  <Calendar size={18} />
                  Schedule a Call
                </a>

                <div className="flex gap-4 items-center">
                  <a
                    href="https://github.com/urah001"
                    target="_blank"
                    className="p-3 rounded-full border border-white/20 hover:bg-white/10 transition"
                  >
                    <Github size={20} />
                  </a>

                  <a
                    href="https://linkedin.com/"
                    target="_blank"
                    className="p-3 rounded-full border border-white/20 hover:bg-white/10 transition"
                  >
                    <Linkedin size={20} />
                  </a>

                  <a
                    href="mailto:your@email.com"
                    className="p-3 rounded-full border border-white/20 hover:bg-white/10 transition"
                  >
                    <Mail size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* EXPERIENCE SECTION */}
          <div className="mt-24">
            <h3 className="text-3xl font-bold mb-12 text-center">
              Work Experience
            </h3>

            <div className="space-y-12">
              {/* Experience 1 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-md"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="text-purple-400" />
                  <h4 className="text-xl font-semibold">
                    Cyber Security Research & Development
                  </h4>
                </div>

                <p className="text-gray-300">
                  Designed and implemented a Network Intrusion Detection System
                  using machine learning. Collected real network traffic data,
                  analyzed abnormal packets, and built predictive models to
                  detect zero-day threats.
                </p>
              </motion.div>

              {/* Experience 2 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-md"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Code2 className="text-indigo-400" />
                  <h4 className="text-xl font-semibold">
                    Full Stack Web Development
                  </h4>
                </div>

                <p className="text-gray-300">
                  Built scalable applications using Next.js, Supabase,
                  PostgreSQL and Flask ML backends. Developed systems including
                  a crop recommendation platform, medical image disease
                  detection app, and secure web-based platforms with
                  authentication and API security.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
