import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
  featured: boolean;
  link?: string;
}

interface ProjectsProps {
  projects: Project[];
}

export const Projects = ({ projects }: ProjectsProps) => {
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "blockchain":
        return "bg-cyber-blue";
      case "fintech":
        return "bg-gradient-to-r from-cyber-cyan to-professional-orange";
      case "defi":
        return "bg-gradient-to-r from-cyber-purple to-cyber-blue";
      case "trading":
        return "bg-professional-orange";
      default:
        return "bg-gray-600";
    }
  };

  const ProjectCard = ({
    project,
    featured = false,
  }: {
    project: Project;
    featured?: boolean;
  }) => (
    <Card
      className={`p-4 sm:p-6 bg-black/20 backdrop-blur-sm border-white/10 hover:shadow-elegant transition-all duration-500 group ${
        featured ? "md:col-span-2 lg:col-span-1" : ""
      }`}
    >
      {/* Project Image */}
      <div className="mb-3 sm:mb-4 rounded-lg overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-32 sm:h-40 md:h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            // Fallback to placeholder if image fails to load
            e.currentTarget.src = "/placeholder.svg";
          }}
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-4 mb-3 sm:mb-4">
        <h3 className="text-lg sm:text-xl font-bold text-cyber-blue group-hover:text-professional-orange transition-colors">
          {project.title}
        </h3>
        <Badge
          className={`text-xs sm:text-sm ${getCategoryColor(
            project.category
          )} text-white border-0 self-start sm:self-auto`}
        >
          {project.category.toUpperCase()}
        </Badge>
      </div>

      <p className="text-sm sm:text-base text-gray-400 mb-4 sm:mb-6 leading-relaxed">
        {project.description}
      </p>

      <div className="space-y-3 sm:space-y-4">
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {project.technologies.map((tech, index) => (
            <Badge
              key={index}
              variant="outline"
              className="text-xs border-professional-orange/50 hover:bg-professional-orange/10 transition-colors text-gray-300"
            >
              {tech}
            </Badge>
          ))}
        </div>

        {project.link && (
          <Button
            variant="outline"
            size="sm"
            className="w-full border-cyber-blue hover:bg-cyber-blue/10 hover:shadow-glow-primary transition-all duration-300 text-gray-300 text-sm"
            onClick={() => window.open(project.link, "_blank")}
          >
            View Project
          </Button>
        )}
      </div>

      {featured && (
        <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-white/20">
          <div className="flex items-center gap-2 text-professional-orange">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-professional-orange rounded-full animate-pulse"></span>
            <span className="text-xs sm:text-sm font-medium">
              Featured Project
            </span>
          </div>
        </div>
      )}
    </Card>
  );

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 px-4 sm:px-6 bg-gradient-hero"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-cyber-blue">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-professional-orange mx-auto mb-4 sm:mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto px-2">
            Showcasing innovative solutions in Web3, FinTech, and blockchain
            technology
          </p>
        </div>

        {/* Featured Projects */}
        <div className="mb-12 sm:mb-16">
          <h3 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8 text-center text-professional-orange">
            🌟 Featured Work
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={index} project={project} featured />
            ))}
          </div>
        </div>

        {/* Other Projects */}
        {otherProjects.length > 0 && (
          <div>
            <h3 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8 text-center text-gray-300">
              Other Projects
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {otherProjects.map((project, index) => (
                <ProjectCard key={index} project={project} />
              ))}
            </div>
          </div>
        )}

        {/* Project Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-12 sm:mt-16 pt-12 sm:pt-16 border-t border-white/20">
          {[
            {
              number: featuredProjects.length + otherProjects.length,
              label: "Total Projects",
              color: "text-cyber-blue",
            },
            {
              number: new Set(projects.flatMap((p) => p.technologies)).size,
              label: "Technologies Used",
              color: "text-professional-orange",
            },
            {
              number: new Set(projects.map((p) => p.category)).size,
              label: "Industry Domains",
              color: "text-cyber-cyan",
            },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center group hover:scale-105 transition-transform duration-300"
            >
              <div
                className={`text-3xl sm:text-4xl md:text-5xl font-bold ${stat.color} mb-1 sm:mb-2 group-hover:animate-pulse`}
              >
                {stat.number}+
              </div>
              <div className="text-gray-400 text-sm sm:text-base md:text-lg">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
