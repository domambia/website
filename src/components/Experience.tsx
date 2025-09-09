import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  period: string;
  type: "current" | "past";
  responsibilities: string[];
}

interface ExperienceProps {
  experience: ExperienceItem[];
}

export const Experience = ({ experience }: ExperienceProps) => {
  return (
    <section
      id="experience"
      className="py-16 sm:py-20 px-4 sm:px-6 bg-gradient-hero"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-cyber-blue">
            Experience
          </h2>
          <div className="w-24 h-1 bg-professional-orange mx-auto mb-4 sm:mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto px-2">
            A journey through innovation in Web3, FinTech, and software
            engineering
          </p>
        </div>

        <div className="relative">
          {/* Timeline line - hidden on mobile */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-cyber-blue transform -translate-x-px"></div>

          <div className="space-y-8 sm:space-y-12">
            {experience.map((job, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-4 sm:gap-6 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline marker - hidden on mobile */}
                <div className="hidden md:block absolute left-1/2 w-4 h-4 bg-cyber-blue rounded-full transform -translate-x-1/2 border-4 border-background shadow-glow-primary"></div>

                {/* Spacer for centered timeline */}
                <div className="hidden md:block md:w-1/2"></div>

                {/* Experience card */}
                <Card className="w-full md:w-1/2 p-5 sm:p-6 md:ml-0 bg-black/20 backdrop-blur-sm border-white/10 hover:shadow-elegant transition-all duration-500 group">
                  <div className="flex flex-col sm:flex-row justify-between items-start mb-4 sm:mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl sm:text-xl font-bold text-cyber-blue group-hover:text-professional-orange transition-colors">
                        {job.title}
                      </h3>
                      <h4 className="text-lg sm:text-lg font-semibold text-gray-300 mb-1">
                        {job.company}
                      </h4>
                      <p className="text-base sm:text-base text-gray-400 mb-2">
                        {job.location}
                      </p>
                    </div>

                    <div className="flex flex-col items-start sm:items-end gap-2 mt-2 sm:mt-0">
                      <Badge
                        variant={
                          job.type === "current" ? "default" : "secondary"
                        }
                        className={`text-xs sm:text-sm ${
                          job.type === "current"
                            ? "bg-professional-orange animate-pulse"
                            : "bg-gray-600"
                        }`}
                      >
                        {job.type === "current" ? "Current" : "Previous"}
                      </Badge>
                      <span className="text-xs sm:text-sm text-gray-400">
                        {job.period}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {job.responsibilities.map((responsibility, respIndex) => (
                      <li
                        key={respIndex}
                        className="flex items-start gap-2 sm:gap-3 text-gray-400 hover:text-gray-300 transition-colors group/item"
                      >
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-professional-orange rounded-full mt-1.5 sm:mt-2 flex-shrink-0 group-hover/item:shadow-glow-accent transition-all duration-300"></span>
                        <span className="text-base sm:text-base leading-relaxed">
                          {responsibility}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center mt-12 sm:mt-16">
          <Card className="inline-block p-4 sm:p-6 bg-cyber-blue text-white">
            <h3 className="text-xl sm:text-2xl font-bold mb-2">
              Ready for New Challenges
            </h3>
            <p className="text-sm sm:text-base text-white/90">
              Always open to discussing innovative Web3 and FinTech
              opportunities
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};
