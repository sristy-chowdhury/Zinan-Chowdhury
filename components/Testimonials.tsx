"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      quote:
        "Zinan's strategic approach to tele-sales transformed our conversion rates by 180%. Her expertise in SaaS environments is unmatched, and she delivered results that exceeded our expectations.",
      name: "Michael Chen",
      position: "VP of Sales",
      company: "TechFlow Solutions",
      image:
        "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
    {
      quote:
        "Working with Zinan on our digital marketing strategy was a game-changer. She increased our lead generation by 300% and helped us build a sustainable growth framework.",
      name: "Emily Rodriguez",
      position: "Marketing Director",
      company: "GrowthLab Inc",
      image:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
    {
      quote:
        "Zinan's technical documentation skills are exceptional. She created comprehensive guides that improved our user adoption by 80% and significantly reduced support tickets.",
      name: "David Thompson",
      position: "Product Manager",
      company: "CloudSync Technologies",
      image:
        "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
    {
      quote:
        "The business development strategies Zinan implemented helped us secure 50+ high-value partnerships. Her approach is methodical, data-driven, and incredibly effective.",
      name: "Lisa Park",
      position: "CEO",
      company: "InnovateCorp",
      image:
        "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
    {
      quote:
        "Zinan's expertise in SaaS growth strategies is remarkable. She helped us increase our revenue by 150% through strategic tele-sales initiatives and customer success programs.",
      name: "James Wilson",
      position: "Founder",
      company: "ScaleUp Ventures",
      image:
        "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
    {
      quote:
        "The digital marketing campaigns Zinan designed delivered a 300% ROI. Her understanding of customer psychology and conversion optimization is truly impressive.",
      name: "Amanda Foster",
      position: "CMO",
      company: "DigitalEdge Solutions",
      image:
        "https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
  ];

  // Auto-scroll functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 3000); // 3 seconds

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section id="testimonials" className="py-20 bg-brand-primary-light dark:bg-[#0F0419]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-text-primary dark:text-white mb-6 font-[Playfair_Display]">
            Client Testimonials
          </h2>
          <p className="text-lg text-brand-text-secondary dark:text-[#D1C4DD] max-w-3xl mx-auto">
            Hear from the clients who have experienced transformational growth
            through strategic excellence.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Main Testimonial Card */}
          <div className="bg-brand-card-bg/80 dark:bg-white/5 backdrop-blur rounded-3xl p-8 md:p-12 border border-brand-secondary/20 dark:border-brand-secondary/20 relative overflow-hidden shadow-lg">
            {/* Background Quote Icon */}
            <div className="absolute top-8 right-8 opacity-10">
              <Quote className="w-24 h-24 text-brand-secondary dark:text-brand-secondary" />
            </div>

            {/* Navigation Arrows */}
            <Button
              onClick={prevTestimonial}
              variant="ghost"
              size="sm"
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full bg-brand-secondary/20 dark:bg-brand-secondary/20 hover:bg-brand-secondary/40 dark:hover:bg-brand-secondary/40 text-brand-secondary dark:text-brand-highlight border border-brand-secondary/30 dark:border-brand-secondary/30 transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>

            <Button
              onClick={nextTestimonial}
              variant="ghost"
              size="sm"
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full bg-brand-secondary/20 dark:bg-brand-secondary/20 hover:bg-brand-secondary/40 dark:hover:bg-brand-secondary/40 text-brand-secondary dark:text-brand-highlight border border-brand-secondary/30 dark:border-brand-secondary/30 transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>

            {/* Testimonial Content */}
            <div className="text-center relative z-10">
              <Quote className="w-12 h-12 text-brand-secondary dark:text-brand-secondary mx-auto mb-6" />

              <blockquote className="text-xl md:text-2xl lg:text-3xl text-brand-text-primary dark:text-white font-medium leading-relaxed mb-8 font-[Playfair_Display] max-w-4xl mx-auto">
                "{testimonials[currentIndex].quote}"
              </blockquote>

              <div className="flex items-center justify-center space-x-4">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-brand-secondary/30 dark:border-brand-secondary/30"
                />
                <div className="text-left">
                  <h4 className="text-brand-secondary dark:text-brand-highlight font-semibold text-lg">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-brand-text-secondary dark:text-[#D1C4DD] text-sm">
                    {testimonials[currentIndex].position}
                  </p>
                  <p className="text-brand-text-secondary dark:text-[#C4B5D0] text-sm">
                    {testimonials[currentIndex].company}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center space-x-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-brand-secondary dark:bg-brand-secondary scale-125"
                    : "bg-brand-secondary/30 dark:bg-brand-secondary/30 hover:bg-brand-secondary/50 dark:hover:bg-brand-secondary/50"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Thumbnail Navigation */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`p-4 rounded-xl transition-all duration-300 text-center ${
                index === currentIndex
                  ? "bg-brand-card-bg dark:bg-brand-card-bg border border-brand-secondary dark:border-brand-secondary scale-105"
                  : "bg-brand-card-bg/60 dark:bg-white/5 backdrop-blur border border-brand-secondary/20 dark:border-brand-secondary/20 hover:bg-brand-card-bg/80 dark:hover:bg-white/10"
              }`}
            >
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-12 h-12 rounded-full object-cover mx-auto mb-2 border border-brand-secondary/30 dark:border-brand-secondary/30"
              />
              <p className="text-brand-text-primary dark:text-white text-xs font-medium truncate">
                {testimonial.name}
              </p>
              <p className="text-brand-text-secondary dark:text-[#D1C4DD] text-xs truncate">
                {testimonial.company}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
