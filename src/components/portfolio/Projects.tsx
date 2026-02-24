import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Globe, Smartphone, ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import bhumibazarScreenshot from "@/assets/bhumibazar-screenshot.jpeg";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: "Bhumibazar Web Application",
      description: "A comprehensive real estate platform built with Laravel, enabling users to buy, sell, and rent properties. Features include property listings, advanced search filters, user authentication, and an admin dashboard for property management.",
      icon: Globe,
      image: bhumibazarScreenshot,
      techStack: ["Laravel", "PHP", "MySQL", "Bootstrap", "JavaScript"],
      type: "Web Application",
    },
    {
      title: "Bhumibazar Mobile App",
      description: "Android companion app for the Bhumibazar platform, providing users with on-the-go access to property listings, push notifications for new properties, and seamless integration with the web platform.",
      icon: Smartphone,
      image: null,
      techStack: ["Android", "Java/Kotlin", "REST API", "Firebase"],
      type: "Mobile Application",
    },
  ];

  return (
    <section id="projects" className="py-16 md:py-24 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            <span className="text-gradient-purple">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">
            Featured development projects showcasing full-stack web and mobile development expertise
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4 md:gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.2 }}
            >
              <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300 group">
                {project.image && (
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                  </div>
                )}
                {!project.image && (
                  <div className="relative h-48 bg-gradient-to-br from-primary/20 via-violet/20 to-lavender/20 flex items-center justify-center">
                    <project.icon className="w-20 h-20 text-primary/40" />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <project.icon className="w-5 h-5 text-primary" />
                      </div>
                      <Badge variant="secondary">{project.type}</Badge>
                    </div>
                  </div>
                  <CardTitle className="text-xl mt-4">{project.title}</CardTitle>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="bg-primary/5 border-primary/20 text-foreground"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
