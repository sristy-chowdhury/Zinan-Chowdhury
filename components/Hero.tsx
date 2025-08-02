'use client'

import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center gradient-bg relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-brand-secondary/20 dark:bg-brand-secondary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-cta/10 dark:bg-brand-highlight/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-secondary/5 dark:bg-brand-secondary/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <div className="inline-flex items-center px-6 py-3 rounded-full bg-brand-card-bg/80 dark:bg-brand-primary/60 backdrop-blur-md border border-brand-secondary/30 dark:border-brand-secondary/30 mb-12 mt-8">
            <Sparkles className="w-4 h-4 text-brand-cta dark:text-brand-highlight mr-2" />
            <span className="text-brand-text-secondary dark:text-[#D1C4DD] text-sm font-medium">Available for new opportunities</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-brand-text-primary dark:text-white mb-6 font-[Playfair_Display] leading-tight">
            Driving Growth Through
            <span className="text-gradient block">Strategic Excellence</span>
          </h1>
          
          <p className="text-lg md:text-xl text-brand-text-secondary dark:text-[#D1C4DD] mb-8 max-w-3xl mx-auto leading-relaxed">
            Expert in tele-sales, digital marketing, and business development with proven success in SaaS environments. 
            Specializing in technical documentation and strategic growth initiatives that deliver measurable results.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              asChild
              size="lg"
              className="bg-brand-cta dark:bg-brand-cta hover:bg-brand-cta/90 dark:hover:bg-brand-cta/90 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <a href="#services" className="flex items-center">
                Explore My Services
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
            
            <Button 
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-brand-secondary dark:border-brand-secondary text-brand-secondary dark:text-brand-secondary hover:bg-brand-secondary dark:hover:bg-brand-secondary hover:text-white dark:hover:text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105"
            >
              <a href="#about">Learn More About Me</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero