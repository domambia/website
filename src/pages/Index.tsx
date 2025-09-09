import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import portfolioData from "@/data/portfolio.json";

const Index = () => {
  // Type assertion to ensure experience data matches the expected interface
  const experienceData = portfolioData.experience.map((exp) => ({
    ...exp,
    type: exp.type as "current" | "past",
  }));

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navigation />
      <main>
        <Hero data={portfolioData.hero} />
        <About data={portfolioData.about} />
        <Skills skills={portfolioData.skills} />
        <Experience experience={experienceData} />
        <Projects projects={portfolioData.projects} />
        <Contact data={portfolioData.hero} social={portfolioData.social} />
      </main>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border/50 bg-surface/50">
        <div className="container mx-auto text-center">
          <p className="text-muted-foreground">
            © 2025 Omambia Dauglous. Built with passion for Web3 innovation.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
