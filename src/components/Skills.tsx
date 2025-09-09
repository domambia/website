import { Card } from "@/components/ui/card";

interface Skill {
  name: string;
  years: number;
  level: number;
}

interface SkillsProps {
  skills: Skill[];
}

export const Skills = ({ skills }: SkillsProps) => {
  const getSkillCategory = (skill: string) => {
    const web3Skills = ["Solidity", "Web3", "Ethereum", "Rust"];
    const frontendSkills = ["React", "Vue.js", "TypeScript"];
    const backendSkills = ["Node.js", "Python", "Django"];
    const devopsSkills = ["Cloud Infrastructure", "Automation"];

    if (web3Skills.includes(skill)) return "Web3 & Blockchain";
    if (frontendSkills.includes(skill)) return "Frontend";
    if (backendSkills.includes(skill)) return "Backend";
    if (devopsSkills.includes(skill)) return "DevOps";
    return "Other";
  };

  const skillCategories = skills.reduce((acc, skill) => {
    const category = getSkillCategory(skill.name);
    if (!acc[category]) acc[category] = [];
    acc[category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  const getCategoryGradient = (category: string) => {
    switch (category) {
      case "Web3 & Blockchain":
        return "bg-cyber-blue";
      case "Frontend":
        return "bg-professional-orange";
      case "Backend":
        return "bg-cyber-blue";
      case "DevOps":
        return "bg-cyber-blue";
      default:
        return "bg-gray-600";
    }
  };

  return (
    <section
      id="skills"
      className="py-16 sm:py-20 px-4 sm:px-6 bg-gradient-hero"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-cyber-blue">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-professional-orange mx-auto mb-4 sm:mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto px-2">
            Expertise across the full spectrum of modern development
            technologies
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-8">
          {Object.entries(skillCategories).map(([category, categorySkills]) => (
            <Card
              key={category}
              className="p-4 sm:p-6 bg-black/20 backdrop-blur-sm border-white/10 hover:shadow-elegant transition-all duration-500 group"
            >
              <div className="mb-4 sm:mb-6">
                <h3
                  className={`text-xl sm:text-2xl font-bold mb-2 text-gray-300 group-hover:text-cyber-blue transition-colors ${
                    category === "Frontend" ? "text-professional-orange" : ""
                  }`}
                >
                  {category}
                </h3>
                <div
                  className={`w-full h-1 rounded-full ${
                    category === "Frontend"
                      ? "bg-professional-orange"
                      : getCategoryGradient(category)
                  }`}
                ></div>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {categorySkills.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-sm sm:text-base text-gray-300">
                        {skill.name}
                      </span>
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-400">
                        <span>
                          {skill.years} year{skill.years > 1 ? "s" : ""}
                        </span>
                        <span className="text-professional-orange font-bold">
                          {skill.level}%
                        </span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-700/50 rounded-full h-1.5 sm:h-2">
                      <div
                        className="bg-cyber-blue h-1.5 sm:h-2 rounded-full transition-all duration-300"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-16">
          {[
            { label: "Languages", value: "12+", color: "text-cyber-blue" },
            {
              label: "Frameworks",
              value: "15+",
              color: "text-professional-orange",
            },
            { label: "Blockchains", value: "5+", color: "text-cyber-cyan" },
            {
              label: "Years Exp.",
              value: "8+",
              color: "text-professional-orange",
            },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center group hover:scale-105 transition-transform duration-300"
            >
              <div
                className={`text-2xl sm:text-3xl md:text-4xl font-bold ${stat.color} mb-1 sm:mb-2 group-hover:animate-pulse`}
              >
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-gray-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
