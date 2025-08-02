'use client'

import { Phone, TrendingUp, Users, FileText, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Services = () => {
  const services = [
    {
      icon: Phone,
      title: "Tele-Sales & Lead Generation",
      description: "Transform your sales process with proven tele-sales strategies that convert prospects into loyal customers.",
      features: [
        "Consultative selling approaches",
        "Lead qualification systems",
        "Conversion rate optimization",
        "Sales process automation"
      ],
      color: "from-brand-cta to-brand-highlight"
    },
    {
      icon: TrendingUp,
      title: "Digital Marketing Strategy",
      description: "Drive measurable growth through data-driven digital marketing campaigns and strategic initiatives.",
      features: [
        "SEO/SEM optimization",
        "Social media strategy",
        "Content marketing",
        "Analytics & reporting"
      ],
      color: "from-brand-secondary to-brand-highlight"
    },
    {
      icon: Users,
      title: "Business Development",
      description: "Accelerate your business growth through strategic partnerships and market expansion initiatives.",
      features: [
        "Partnership development",
        "Market analysis",
        "Revenue optimization",
        "Strategic planning"
      ],
      color: "from-brand-primary to-brand-secondary"
    },
    {
      icon: FileText,
      title: "Technical Documentation",
      description: "Create clear, comprehensive documentation that enhances user experience and drives adoption.",
      features: [
        "API documentation",
        "User guides & tutorials",
        "Process documentation",
        "Content strategy"
      ],
      color: "from-brand-highlight to-brand-secondary"
    }
  ]

  return (
    <section id="services" className="py-20 bg-white dark:bg-[#0F0419]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-text-primary dark:text-white mb-6 font-[Playfair_Display]">
            Services
          </h2>
          <p className="text-lg text-brand-text-secondary dark:text-[#D1C4DD] max-w-3xl mx-auto">
            Comprehensive solutions designed to accelerate your business growth and drive exceptional results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-brand-card-bg dark:bg-brand-card-bg border border-brand-secondary/10 dark:border-brand-secondary/20 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className={`h-2 bg-gradient-to-r ${service.color}`}></div>
              
              <div className="p-8">
                <div className="flex items-center mb-6">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center mr-4`}>
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-brand-text-primary dark:text-white font-bold text-xl font-[Playfair_Display]">
                    {service.title}
                  </h3>
                </div>
                
                <p className="text-brand-text-secondary dark:text-[#D1C4DD] mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-brand-text-secondary dark:text-[#D1C4DD]">
                      <div className="w-2 h-2 bg-brand-secondary dark:bg-brand-secondary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button 
                  asChild
                  className="w-full bg-brand-secondary dark:bg-brand-secondary hover:bg-brand-secondary/90 dark:hover:bg-brand-secondary/90 text-white font-semibold py-3 rounded-xl transition-all duration-300"
                >
                  <a href="#contact" className="flex items-center justify-center">
                    Get Started
                    <ArrowRight className="ml-2 w-4 h-4" />  
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services