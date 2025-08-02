'use client'

import { Play, FileText, Video, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'

const RecentWorks = () => {
  const works = [
    {
      type: "Video Content",
      title: "SaaS Growth Strategies: From 0 to 150% Revenue",
      description: "A comprehensive video series breaking down the exact strategies I used to increase SaaS product revenue by 150%.",
      thumbnail: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: Video,
      category: "Digital Marketing",
      duration: "12 min",
      views: "2.3K"
    },
    {
      type: "Blog Post",
      title: "The Ultimate Guide to B2B Tele-Sales in 2024",
      description: "Deep dive into modern tele-sales techniques that convert, including scripts, objection handling, and follow-up strategies.",
      thumbnail: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: FileText,
      category: "Sales Strategy",
      readTime: "8 min read",
      shares: "450"
    },
    {
      type: "Documentation",
      title: "API Integration Guide for SaaS Platforms",
      description: "Technical documentation that improved user adoption by 80% - a complete guide for developers and technical teams.",
      thumbnail: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: FileText,
      category: "Technical Writing",
      pages: "24 pages",
      downloads: "1.2K"
    },
    {
      type: "Video Content",
      title: "Building High-Converting Landing Pages",
      description: "Step-by-step tutorial on creating landing pages that convert visitors into customers using proven design principles.",
      thumbnail: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: Video,
      category: "Digital Marketing",
      duration: "18 min",
      views: "3.7K"
    },
    {
      type: "Blog Post",
      title: "Partnership Development: Scaling Through Strategic Alliances",
      description: "How I secured 50+ high-value partnerships and the framework you can use to replicate these results.",
      thumbnail: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: FileText,
      category: "Business Development",
      readTime: "12 min read",
      shares: "680"
    },
    {
      type: "Documentation",
      title: "Customer Success Playbook for SaaS Teams",
      description: "Comprehensive playbook covering onboarding, retention strategies, and customer lifecycle management.",
      thumbnail: "https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: FileText,
      category: "Customer Success",
      pages: "36 pages",
      downloads: "890"
    }
  ]

  return (
    <section id="works" className="py-20 gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-text-primary dark:text-white mb-6 font-[Playfair_Display]">
            Recent Works
          </h2>
          <p className="text-lg text-brand-text-secondary dark:text-[#D1C4DD] max-w-3xl mx-auto">
            Explore my latest content, documentation, and strategic insights that have helped businesses achieve remarkable growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {works.map((work, index) => (
            <div key={index} className="bg-brand-card-bg/80 dark:bg-white/5 backdrop-blur rounded-2xl overflow-hidden border-2 border-brand-secondary/20 dark:border-brand-secondary/20 hover:border-brand-secondary hover:dark:border-brand-highlight/50 hover:bg-brand-card-bg dark:hover:bg-white/10 transition-all duration-300 transform hover:scale-105 group shadow-lg hover:shadow-xl">
              <div className="relative">
                <img 
                  src={work.thumbnail} 
                  alt={work.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 dark:from-brand-primary/80 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-brand-secondary dark:bg-brand-secondary backdrop-blur-md text-white text-xs font-medium rounded-full">
                    {work.category}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4">
                  <div className="w-10 h-10 bg-brand-cta/80 dark:bg-brand-cta/80 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-brand-cta dark:group-hover:bg-brand-cta transition-colors duration-300">
                    <work.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-brand-secondary dark:text-brand-highlight text-sm font-medium">{work.type}</span>
                  <div className="flex items-center text-brand-text-secondary dark:text-[#D1C4DD] text-xs">
                    {work.duration && <span>{work.duration}</span>}
                    {work.readTime && <span>{work.readTime}</span>}
                    {work.pages && <span>{work.pages}</span>}
                  </div>
                </div>
                
                <h3 className="text-brand-text-primary dark:text-white font-bold text-lg mb-3 font-[Playfair_Display] line-clamp-2">
                  {work.title}
                </h3>
                
                <p className="text-brand-text-secondary dark:text-[#D1C4DD] text-sm mb-4 leading-relaxed line-clamp-3">
                  {work.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-brand-text-secondary dark:text-[#D1C4DD] text-xs space-x-4">
                    {work.views && <span>{work.views} views</span>}
                    {work.shares && <span>{work.shares} shares</span>}
                    {work.downloads && <span>{work.downloads} downloads</span>}
                  </div>
                  
                  <Button 
                    size="sm"
                    className="bg-transparent hover:bg-brand-secondary/20 dark:hover:bg-brand-secondary/20 text-brand-secondary dark:text-brand-highlight border border-brand-secondary/30 dark:border-brand-secondary/30 hover:border-brand-secondary dark:hover:border-brand-secondary transition-all duration-300"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            asChild
            size="lg"
            className="bg-brand-cta dark:bg-brand-cta hover:bg-brand-cta/90 dark:hover:bg-brand-cta/90 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <a href="#contact" className="flex items-center">
              View All Works
              <ExternalLink className="ml-2 w-5 h-5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}

export default RecentWorks