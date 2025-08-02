"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Services", href: "#services" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Works", href: "#works" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10); // Trigger at slight scroll
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed z-50 left-0 right-0 transition-all duration-500 ease-in-out ${
        isScrolled ? "top-4" : "top-0"
      }`}
    >
      <div
        className={`transition-all duration-500 ease-in-out w-[95%] max-w-6xl mx-auto ${
          isScrolled
            ? "rounded-full bg-brand-primary/80 dark:bg-brand-primary/60 backdrop-blur px-6 py-3 shadow-lg border border-brand-secondary/10 dark:border-brand-secondary/20"
            : "bg-transparent px-6 py-4"
        }`}
      >
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-brand-text-primary dark:text-white font-[Playfair_Display]">
              Zinan Rahman
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-brand-text-secondary dark:text-[#D1C4DD] hover:text-brand-text-primary dark:hover:text-white transition-colors duration-300 font-medium"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            <Button
              asChild
              className="bg-brand-cta dark:bg-brand-cta hover:bg-brand-cta/90 dark:hover:bg-brand-cta/90 text-white font-medium px-6 py-2 rounded-full transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
            >
              <a href="#contact">Get In Touch</a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-brand-text-primary dark:text-white hover:bg-brand-secondary/10 dark:hover:bg-white/10"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pt-4 border-t border-brand-secondary/20 dark:border-white/10 mt-4">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-brand-text-secondary dark:text-[#D1C4DD] hover:text-brand-text-primary dark:hover:text-white transition-colors duration-300 font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <Button
                asChild
                className="bg-brand-cta dark:bg-brand-cta hover:bg-brand-cta/90 dark:hover:bg-brand-cta/90 text-white font-medium px-6 py-3 rounded-full mt-4 w-full shadow-md hover:shadow-lg"
              >
                <a href="#contact" onClick={() => setIsMenuOpen(false)}>
                  Get In Touch
                </a>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
