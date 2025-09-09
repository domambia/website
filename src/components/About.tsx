import { Card } from "@/components/ui/card";

interface AboutProps {
  data: {
    summary: string;
    highlights: string[];
  };
}

export const About = ({ data }: AboutProps) => {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 px-4 sm:px-6 bg-gradient-hero"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-cyber-blue">
            About Me
          </h2>
          <div className="w-24 h-1 bg-professional-orange mx-auto mb-4 sm:mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto px-2">
            Passionate about emerging technologies and creating innovative
            solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div className="space-y-4 sm:space-y-6">
            <p className="text-base sm:text-lg leading-relaxed text-gray-300">
              {data.summary}
            </p>

            <div className="space-y-3 sm:space-y-4">
              {data.highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 group hover:translate-x-2 transition-transform duration-300"
                >
                  <div className="w-2 h-2 bg-professional-orange rounded-full group-hover:shadow-glow-accent transition-all duration-300 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-300">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <Card className="p-6 sm:p-8 bg-black/20 backdrop-blur-sm border-white/10 hover:shadow-elegant transition-all duration-500 group">
            <div className="text-center space-y-4 sm:space-y-6">
              <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto bg-cyber-blue rounded-full flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <span className="text-2xl sm:text-4xl font-bold text-white">
                  OM
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-cyber-blue mb-2">
                  Passionate Developer
                </h3>
                <p className="text-sm sm:text-base text-gray-400">
                  Dedicated to creating innovative Web3 and FinTech solutions
                  that make a real impact.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-4 sm:pt-6 border-t border-white/20">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-professional-orange">
                    8+
                  </div>
                  <div className="text-xs sm:text-sm text-gray-400">
                    Years Experience
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-professional-orange">
                    50+
                  </div>
                  <div className="text-xs sm:text-sm text-gray-400">
                    Projects Completed
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
