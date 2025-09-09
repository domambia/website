import { Button } from "@/components/ui/button";

interface HeroProps {
  data: {
    name: string;
    title: string;
    subtitle: string;
    description: string;
    location: string;
    contact: string;
    email: string;
  };
}

export const Hero = ({ data }: HeroProps) => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-hero">
      {/* Starry background effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              opacity: Math.random() * 0.8 + 0.2,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center max-w-6xl">
        <div className="animate-slide-up">
          {/* Name with highlight bar */}
          <div className="relative mb-6 sm:mb-8">
            <div className="absolute inset-0 bg-black/20 backdrop-blur-sm rounded-lg -mx-2 sm:-mx-4 -my-2"></div>
            <h1 className="relative text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-cyber-blue mb-0 px-2 sm:px-4 py-2">
              {data.name}
            </h1>
          </div>

          {/* Title */}
          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold mb-3 sm:mb-4 text-professional-orange">
            {data.title}
          </h2>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 text-gray-300 font-medium">
            {data.subtitle}
          </p>

          {/* Description */}
          <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-6 sm:mb-8 max-w-4xl mx-auto text-gray-400 leading-relaxed px-2">
            {data.description}
          </p>

          {/* Contact Information */}
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center items-center mb-8 sm:mb-10 text-gray-400 text-sm sm:text-base">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-gray-500 rounded-full"></span>
              <span>{data.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-gray-500 rounded-full"></span>
              <span>{data.contact}</span>
            </div>
          </div>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
            <Button
              size="lg"
              className="bg-cyber-blue hover:bg-cyber-blue/90 text-white px-6 sm:px-8 py-3 text-base sm:text-lg font-medium rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-glow-primary w-full sm:w-auto"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Get In Touch
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 px-6 sm:px-8 py-3 text-base sm:text-lg font-medium rounded-lg transition-all duration-300 backdrop-blur-sm w-full sm:w-auto"
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              View My Work
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
