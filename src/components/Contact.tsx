import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ContactProps {
  data: {
    email: string;
    contact: string;
    location: string;
  };
  social: {
    linkedin: string;
    github: string;
    twitter: string;
    email: string;
  };
}

export const Contact = ({ data, social }: ContactProps) => {
  const contactMethods = [
    {
      icon: "📧",
      label: "Email",
      value: data.email,
      action: () => window.open(`mailto:${data.email}`, "_self"),
      gradient: "bg-cyber-blue",
    },
    {
      icon: "📱",
      label: "Phone",
      value: data.contact,
      action: () => window.open(`tel:${data.contact}`, "_self"),
      gradient: "bg-professional-orange",
    },
    {
      icon: "📍",
      label: "Location",
      value: data.location,
      action: () => {},
      gradient: "bg-gradient-to-r from-cyber-purple to-cyber-cyan",
    },
  ];

  const socialLinks = [
    {
      icon: "💼",
      label: "LinkedIn",
      url: social.linkedin,
      color: "hover:text-blue-400",
    },
    {
      icon: "🐙",
      label: "GitHub",
      url: social.github,
      color: "hover:text-gray-300",
    },
    {
      icon: "🐦",
      label: "Twitter",
      url: social.twitter,
      color: "hover:text-blue-400",
    },
  ];

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 px-4 sm:px-6 bg-gradient-hero"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-cyber-blue">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-professional-orange mx-auto mb-4 sm:mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto px-2">
            Ready to collaborate on your next Web3 or FinTech project? Let's
            build something amazing together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-6 sm:space-y-8">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-gray-300">
                Let's Connect
              </h3>
              <p className="text-sm sm:text-base text-gray-400 mb-6 sm:mb-8 leading-relaxed">
                I'm always interested in discussing new opportunities,
                innovative projects, or just having a conversation about the
                latest in Web3 and blockchain technology.
              </p>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {contactMethods.map((method, index) => (
                <Card
                  key={index}
                  className="p-3 sm:p-4 bg-black/20 backdrop-blur-sm border-white/10 hover:shadow-elegant transition-all duration-300 group cursor-pointer"
                  onClick={method.action}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div
                      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg ${method.gradient} flex items-center justify-center text-white text-lg sm:text-xl group-hover:scale-110 transition-transform duration-300`}
                    >
                      {method.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm sm:text-base text-gray-300">
                        {method.label}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-400 group-hover:text-professional-orange transition-colors truncate">
                        {method.value}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-gray-300">
                Follow Me
              </h4>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                {socialLinks.map((social, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className={`border-white/30 hover:border-professional-orange ${social.color} transition-all duration-300 hover:shadow-glow-accent text-gray-300 text-sm`}
                    onClick={() => window.open(social.url, "_blank")}
                  >
                    <span className="mr-2 text-base sm:text-lg">
                      {social.icon}
                    </span>
                    {social.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Call to Action Card */}
          <Card className="p-6 sm:p-8 bg-cyber-blue text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
                Ready to Start a Project?
              </h3>
              <p className="text-sm sm:text-base text-white/90 mb-6 sm:mb-8 leading-relaxed">
                Whether you need a Web3 application, FinTech solution, or
                blockchain integration, I'm here to help bring your vision to
                life.
              </p>

              <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full flex-shrink-0"></span>
                  <span className="text-sm sm:text-base">
                    Web3 & Blockchain Development
                  </span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full flex-shrink-0"></span>
                  <span className="text-sm sm:text-base">
                    FinTech & Payment Solutions
                  </span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full flex-shrink-0"></span>
                  <span className="text-sm sm:text-base">
                    Full-Stack Development
                  </span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full flex-shrink-0"></span>
                  <span className="text-sm sm:text-base">
                    Technical Leadership
                  </span>
                </div>
              </div>

              <Button
                size="lg"
                variant="outline"
                className="w-full bg-transparent border-white text-white hover:bg-white hover:text-cyber-blue transition-all duration-300 text-sm sm:text-base"
                onClick={() =>
                  window.open(
                    `mailto:${data.email}?subject=Project Discussion`,
                    "_self"
                  )
                }
              >
                Start a Conversation
              </Button>
            </div>

            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
          </Card>
        </div>

        {/* Availability Status */}
        <div className="text-center mt-12 sm:mt-16">
          <Badge className="bg-professional-orange text-white px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-lg animate-pulse">
            🟢 Available for New Projects
          </Badge>
        </div>
      </div>
    </section>
  );
};
