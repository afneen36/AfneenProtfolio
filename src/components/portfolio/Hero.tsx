import { motion } from "framer-motion";
import { ArrowDown, BookOpen, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import afneenProfile from "@/assets/afneen-profile.jpeg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-16 pt-24 md:py-20">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-purple opacity-50" />
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-4 md:top-20 md:left-20 w-32 h-32 md:w-72 md:h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 right-4 md:bottom-20 md:right-20 w-40 h-40 md:w-96 md:h-96 bg-violet/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 w-32 h-32 md:w-64 md:h-64 bg-lavender/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center gap-6 md:gap-8 lg:flex-row lg:gap-16">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative flex-shrink-0"
          >
            <div className="w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl shadow-primary/20">
              <img
                src={afneenProfile}
                alt="Afneen Zaman"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -inset-2 md:-inset-3 rounded-full border-2 border-primary/20 animate-pulse-soft" />
          </motion.div>

          {/* Text Content */}
          <div className="text-center lg:text-left max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-lg text-muted-foreground mb-4"
            >
              Welcome to my portfolio
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 md:mb-6"
            >
              <span className="text-foreground">I'm </span>
              <span className="text-gradient-purple">Afneen Zaman</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg sm:text-xl md:text-2xl text-primary font-medium mb-4 md:mb-6"
            >
              CSE Researcher & Developer
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-base md:text-lg text-muted-foreground mb-6 md:mb-8 leading-relaxed px-2 md:px-0"
            >
              Passionate about AI/ML research in medical imaging and building innovative web & mobile applications.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start w-full sm:w-auto"
            >
              <Button
                size="default"
                onClick={() => scrollToSection("research")}
                className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25 w-full sm:w-auto"
              >
                <BookOpen className="w-4 h-4 md:w-5 md:h-5" />
                View Research
              </Button>
              <Button
                size="default"
                variant="outline"
                onClick={() => scrollToSection("projects")}
                className="gap-2 border-primary/50 hover:bg-primary/10 w-full sm:w-auto"
              >
                <Code2 className="w-4 h-4 md:w-5 md:h-5" />
                View Projects
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <button
            onClick={() => scrollToSection("about")}
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <span className="text-sm">Scroll Down</span>
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
