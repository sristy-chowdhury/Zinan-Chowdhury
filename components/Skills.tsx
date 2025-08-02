'use client'

import { BarChart3, Megaphone, Users, FileText, Target, Zap } from 'lucide-react'

const Skills = () => {
  const skills = [
    {
      icon: Megaphone,
      title: "Tele-Sales Excellence",
      description: "Expert in consultative selling, lead qualification, and conversion optimization",
      proficiency: 95
    },
    {
      icon: BarChart3,
      title: "Digital Marketing",
      description: "Data-driven campaigns, SEO/SEM, social media strategy, and analytics",
      proficiency: 90
    },
    {
      icon: Target,
      title: "Business Development",
      description: "Strategic partnerships, market expansion, and revenue growth initiatives",
      proficiency: 88
    },
    {
      icon: FileText,
      title: "Technical Documentation",
      description: "Clear, comprehensive technical writing and process documentation",
      proficiency: 92
    },
    {
      icon: Users,
      title: "Team Leadership",
      description: "Cross-functional team management and strategic project coordination",
      proficiency: 85
    },
    {
      icon: Zap,
      title: "SaaS Expertise",
      description: "Deep understanding of SaaS metrics, customer success, and product growth",
      proficiency: 93
    }
  ]

  return (
    <section id="skills" className="py-20 gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-text-primary dark:text-white mb-6 font-[Playfair_Display]">
            Core Expertise
          </h2>
          <p className="text-lg text-brand-text-secondary dark:text-[#D1C4DD] max-w-3xl mx-auto">
            A comprehensive skill set designed to drive growth and deliver exceptional results across multiple domains.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div key={index} className="p-6 bg-brand-card-bg/80 dark:bg-white/5 backdrop-blur rounded-2xl border border-brand-secondary/30 dark:border-brand-secondary/30 hover:bg-brand-card-bg dark:hover:bg-white/10 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-brand-secondary/20 dark:bg-brand-secondary/20 rounded-lg flex items-center justify-center mr-4">
                  <skill.icon className="w-6 h-6 text-brand-secondary dark:text-brand-highlight" />
                </div>
                <h3 className="text-brand-text-primary dark:text-white font-semibold text-lg">{skill.title}</h3>
              </div>
              
              <p className="text-brand-text-secondary dark:text-[#D1C4DD] mb-4 text-sm leading-relaxed">
                {skill.description}
              </p>
              
              <div className="mb-2">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-brand-text-secondary dark:text-[#D1C4DD] text-sm">Proficiency</span>
                  <span className="text-brand-secondary dark:text-brand-highlight text-sm font-semibold">{skill.proficiency}%</span>
                </div>
                <div className="w-full bg-brand-secondary/10 dark:bg-white/10 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-brand-secondary to-brand-cta dark:from-brand-secondary dark:to-brand-highlight h-2 rounded-full transition-all duration-1000"
                    style={{width: `${skill.proficiency}%`}}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills