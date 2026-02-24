import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-16 md:py-24 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            <span className="text-gradient-purple">Education</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="relative space-y-8">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-primary/30" />

            {/* BSc Education Card */}
            <div className="relative pl-10 md:pl-20">
              {/* Timeline dot */}
              <div className="absolute left-2 md:left-6 top-6 md:top-8 w-4 h-4 md:w-5 md:h-5 bg-primary rounded-full border-4 border-background shadow-lg" />

              <div className="p-4 md:p-8 rounded-2xl bg-card border border-border/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex flex-col sm:flex-row items-start gap-3 md:gap-4 mb-4 md:mb-6">
                  <div className="p-3 md:p-4 rounded-xl bg-primary/10">
                    <GraduationCap className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base md:text-xl font-bold text-foreground mb-1">
                      Bachelor of Science in Computer Science & Engineering
                    </h3>
                    <p className="text-sm md:text-lg text-primary font-medium">
                      Bangladesh Army University of Science and Technology
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 md:gap-6 text-sm md:text-base text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3 h-3 md:w-4 md:h-4 text-primary" />
                    <span>Saidpur, Bangladesh</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3 h-3 md:w-4 md:h-4 text-primary" />
                    <span>Currently Pursuing</span>
                  </div>
                </div>

                <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t border-border/50">
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    Pursuing a comprehensive degree in Computer Science with a strong focus on artificial intelligence, machine learning, and software development. Actively engaged in research projects related to medical imaging and deep learning applications.
                  </p>
                </div>
              </div>
            </div>

            {/* HSC Education Card */}
            <div className="relative pl-10 md:pl-20">
              {/* Timeline dot */}
              <div className="absolute left-2 md:left-6 top-6 md:top-8 w-4 h-4 md:w-5 md:h-5 bg-violet rounded-full border-4 border-background shadow-lg" />

              <div className="p-4 md:p-8 rounded-2xl bg-card border border-border/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex flex-col sm:flex-row items-start gap-3 md:gap-4 mb-4 md:mb-6">
                  <div className="p-3 md:p-4 rounded-xl bg-violet/10">
                    <GraduationCap className="w-6 h-6 md:w-8 md:h-8 text-violet" />
                  </div>
                  <div>
                    <h3 className="text-base md:text-xl font-bold text-foreground mb-1">
                      Higher Secondary Certificate (HSC)
                    </h3>
                    <p className="text-sm md:text-lg text-violet font-medium">
                      Thakurgaon Govt. College
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 md:gap-6 text-sm md:text-base text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3 h-3 md:w-4 md:h-4 text-violet" />
                    <span>Thakurgaon, Bangladesh</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3 h-3 md:w-4 md:h-4 text-violet" />
                    <span>Completed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
