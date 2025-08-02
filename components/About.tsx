"use client";

import { Award, Users, TrendingUp, FileText } from "lucide-react";

const About = () => {
  const achievements = [
    {
      icon: TrendingUp,
      title: "Revenue Growth",
      description:
        "Increased SaaS product revenue by 150% through strategic tele-sales initiatives",
    },
    {
      icon: Users,
      title: "Team Leadership",
      description:
        "Led cross-functional teams in digital marketing campaigns with 300% ROI",
    },
    {
      icon: Award,
      title: "Business Development",
      description:
        "Secured 50+ high-value partnerships driving sustainable business growth",
    },
    {
      icon: FileText,
      title: "Technical Writing",
      description:
        "Created comprehensive documentation improving user adoption by 80%",
    },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-[#0F0419]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-text-primary dark:text-white mb-6 font-[Playfair_Display]">
            About Me
          </h2>
          <p className="text-lg text-brand-text-secondary dark:text-[#D1C4DD] max-w-3xl mx-auto">
            A results-driven professional with extensive experience in driving
            growth and success across SaaS and tech environments.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-brand-text-primary dark:text-white mb-6 font-[Playfair_Display]">
              Transforming Businesses Through Strategic Excellence
            </h3>
            <p className="text-brand-text-secondary dark:text-[#D1C4DD] mb-6 leading-relaxed">
              With a proven track record in tele-sales, digital marketing, and
              business development, I specialize in creating strategies that
              drive measurable growth. My experience spans from high-performing
              SaaS environments to comprehensive technical documentation
              projects.
            </p>
            <p className="text-brand-text-secondary dark:text-[#D1C4DD] mb-6 leading-relaxed">
              I believe in the power of data-driven decisions and
              customer-centric approaches. My expertise lies in building
              sustainable growth frameworks that align with business objectives
              while delivering exceptional customer experiences.
            </p>
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-brand-secondary/20 dark:bg-brand-secondary/20 border border-brand-secondary/30 dark:border-brand-secondary/30">
              <span className="text-brand-secondary dark:text-brand-highlight font-semibold">
                5+ Years of Experience
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="w-full h-96 rounded-2xl bg-gradient-to-br from-brand-secondary to-brand-cta dark:from-brand-secondary dark:to-brand-highlight p-1">
              <div className="w-full h-full rounded-2xl bg-brand-card-bg dark:bg-brand-card-bg flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-brand-secondary dark:bg-brand-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">SM</span>
                  </div>
                  <h4 className="text-brand-text-primary dark:text-white font-semibold text-lg">
                    Zinan Rahman
                  </h4>
                  <p className="text-brand-text-secondary dark:text-[#D1C4DD]">Strategic Growth Expert</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-2xl bg-brand-card-bg dark:bg-brand-card-bg border border-brand-secondary/10 dark:border-brand-secondary/20 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="w-16 h-16 bg-brand-secondary/20 dark:bg-brand-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <achievement.icon className="w-8 h-8 text-brand-secondary dark:text-brand-highlight" />
              </div>
              <h4 className="text-brand-text-primary dark:text-white font-semibold text-lg mb-2">
                {achievement.title}
              </h4>
              <p className="text-brand-text-secondary dark:text-[#D1C4DD] text-sm leading-relaxed">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
