import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Lightbulb, Target } from "lucide-react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    {
      icon: Target,
      title: "Research Focus",
      description: "Medical imaging and deep learning applications",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Building practical solutions with AI/ML",
    },
    {
      icon: Heart,
      title: "Passion",
      description: "Improving healthcare through technology",
    },
  ];

  return (
    <section id="about" className="py-16 md:py-24 relative" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            About <span className="text-gradient-purple">Me</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              I am <span className="text-foreground font-semibold">Afneen Zaman</span>, a dedicated Computer Science and Engineering student at Bangladesh Army University of Science and Technology (BAUST). My academic journey has fueled my passion for research in artificial intelligence and machine learning.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              My research interests lie at the intersection of deep learning and healthcare, where I focus on developing innovative solutions for medical image analysis. From brain tumor detection to diabetic screening, I strive to create technology that makes a meaningful impact on people's lives.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Beyond research, I am also passionate about software development, with hands-on experience in building web applications using Laravel and Android mobile apps.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid gap-6"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="flex items-start gap-3 md:gap-4 p-4 md:p-6 rounded-xl bg-card border border-border/50 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300"
              >
                <div className="p-2 md:p-3 rounded-lg bg-primary/10">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
