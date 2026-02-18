"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Book, Home, Lightbulb, User } from "lucide-react";
import { Avatar } from "./ui/avatar";
import AboutSection from "./about";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/", icon: <Home size={18} /> },
    {
      label: "About",
      href: "/AboutSection",
      icon: <User size={18} />,
    },
    { label: "Projects", href: "#projects", icon: <Lightbulb size={18} /> },
    { label: "Blog", href: "#blog", icon: <Book size={18} /> },
  ];

  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <nav className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        {/* Logo / The single letter of My name*/}
        <Link href="/" className="flex items-center gap-2">
          <motion.div
            className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center font-bold text-accent-foreground"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            U
          </motion.div>
          <span className="font-semibold text-foreground hidden sm:inline">
            Urah Developer
          </span>
        </Link>

        {/* Desktop Navigation */}
        {/* styles for all navigation  */}
        <div className="hidden md:flex items-center">
          <Badge variant={"outline"}>
            {navItems.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                className="text-muted-foreground pr-4 hover:text-foreground transition-colors gap-2 font-medium p-2"
                whileHover={{ x: 2 }}
              >
                <Badge
                  variant={"outline"}
                  className="hover:bg-background px-5 py-1 font-bold text-sm flex justify-between w-full "
                >
                  <div>{item.icon}</div>
                  <div>{item.label}</div>
                </Badge>
              </motion.a>
            ))}
          </Badge>
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col gap-1.5 w-6 h-6"
          whileTap={{ scale: 0.95 }}
        >
          <motion.span
            className="w-full h-0.5 bg-foreground rounded"
            animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="w-full h-0.5 bg-foreground rounded"
            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="w-full h-0.5 bg-foreground rounded"
            animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
        </motion.button>

        {/* Contact Button */}
        <motion.div
          className="hidden md:block"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <a
            href="#contact"
            className="px-6 py-2 bg-accent text-foreground rounded-lg font-bold text-sm hover:opacity-90 transition-opacity"
          >
            Get in touch kncekw
          </a>
        </motion.div>
      </nav>

      {/* Mobile phones Menu */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={
          isOpen ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }
        }
        transition={{ duration: 0.3 }}
        className="md:hidden border-t border-border"
      >
        <div className="px-6 py-4 flex flex-col gap-4">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="px-6 py-2 bg-accent text-accent-foreground rounded-lg font-medium text-sm text-center hover:opacity-90 transition-opacity"
            onClick={() => setIsOpen(false)}
          >
            Get in touch
          </a>
        </div>
      </motion.div>
    </motion.header>
  );
}
