'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Send, Linkedin, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      info: "sarah.mitchell@email.com",
      link: "mailto:sarah.mitchell@email.com"
    },
    {
      icon: Phone,
      title: "Phone",
      info: "+1 (555) 123-4567",
      link: "tel:+15551234567"
    },
    {
      icon: MapPin,
      title: "Location",
      info: "San Francisco, CA",
      link: "#"
    }
  ]

  return (
    <section id="contact" className="py-20 gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-text-primary dark:text-white mb-6 font-[Playfair_Display]">
            Let's Work Together
          </h2>
          <p className="text-lg text-brand-text-secondary dark:text-[#D1C4DD] max-w-3xl mx-auto">
            Ready to drive growth for your business? I'd love to discuss how we can achieve exceptional results together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-brand-text-primary dark:text-white mb-8 font-[Playfair_Display]">
              Get In Touch
            </h3>
            
            <div className="space-y-6 mb-8">
              {contactInfo.map((item, index) => (
                <Card key={index} className="bg-brand-card-bg/80 dark:bg-white/5 backdrop-blur border border-brand-secondary/20 dark:border-brand-secondary/20 hover:bg-brand-card-bg dark:hover:bg-white/10 transition-all duration-300">
                  <CardContent className="p-6">
                    <a href={item.link} className="flex items-center group">
                      <div className="w-12 h-12 bg-brand-secondary/20 dark:bg-brand-secondary/20 rounded-lg flex items-center justify-center mr-4 group-hover:bg-brand-secondary/30 dark:group-hover:bg-brand-secondary/30 transition-colors duration-300">
                        <item.icon className="w-6 h-6 text-brand-secondary dark:text-brand-highlight" />
                      </div>
                      <div>
                        <p className="text-brand-text-secondary dark:text-[#D1C4DD] text-sm">{item.title}</p>
                        <p className="text-brand-text-primary dark:text-white font-semibold">{item.info}</p>
                      </div>
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex space-x-4">
              <Button 
                size="lg"
                className="bg-brand-cta dark:bg-brand-cta hover:bg-brand-cta/90 dark:hover:bg-brand-cta/90 text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <Linkedin className="w-5 h-5 mr-2" />
                LinkedIn
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border-2 border-brand-secondary dark:border-brand-secondary text-brand-secondary dark:text-brand-secondary hover:bg-brand-secondary dark:hover:bg-brand-secondary hover:text-white dark:hover:text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="bg-brand-card-bg/80 dark:bg-white/5 backdrop-blur border border-brand-secondary/20 dark:border-brand-secondary/20">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-brand-text-secondary dark:text-[#D1C4DD] text-sm font-medium mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white dark:bg-[#1A0826]/40 border border-brand-secondary/30 dark:border-brand-secondary/30 rounded-lg text-brand-text-primary dark:text-white placeholder-brand-text-secondary/50 dark:placeholder-[#D1C4DD]/50 focus:outline-none focus:ring-2 focus:ring-brand-secondary dark:focus:ring-brand-secondary focus:border-transparent transition-all duration-300"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-brand-text-secondary dark:text-[#D1C4DD] text-sm font-medium mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white dark:bg-[#1A0826]/40 border border-brand-secondary/30 dark:border-brand-secondary/30 rounded-lg text-brand-text-primary dark:text-white placeholder-brand-text-secondary/50 dark:placeholder-[#D1C4DD]/50 focus:outline-none focus:ring-2 focus:ring-brand-secondary dark:focus:ring-brand-secondary focus:border-transparent transition-all duration-300"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-brand-text-secondary dark:text-[#D1C4DD] text-sm font-medium mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white dark:bg-[#1A0826]/40 border border-brand-secondary/30 dark:border-brand-secondary/30 rounded-lg text-brand-text-primary dark:text-white placeholder-brand-text-secondary/50 dark:placeholder-[#D1C4DD]/50 focus:outline-none focus:ring-2 focus:ring-brand-secondary dark:focus:ring-brand-secondary focus:border-transparent transition-all duration-300"
                    placeholder="What would you like to discuss?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-brand-text-secondary dark:text-[#D1C4DD] text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-white dark:bg-[#1A0826]/40 border border-brand-secondary/30 dark:border-brand-secondary/30 rounded-lg text-brand-text-primary dark:text-white placeholder-brand-text-secondary/50 dark:placeholder-[#D1C4DD]/50 focus:outline-none focus:ring-2 focus:ring-brand-secondary dark:focus:ring-brand-secondary focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Tell me about your project or how I can help..."
                  />
                </div>

                <Button 
                  type="submit"
                  size="lg"
                  className="w-full bg-brand-cta dark:bg-brand-cta hover:bg-brand-cta/90 dark:hover:bg-brand-cta/90 text-white font-semibold py-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default Contact