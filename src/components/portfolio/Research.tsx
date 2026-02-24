import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Stethoscope, Flower2, TreeDeciduous, Activity, FileText, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Research = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const researchAreas = [
    {
      icon: Brain,
      title: "Brain Tumor Detection",
      description: "Deep learning approaches for accurate brain tumor classification and segmentation from MRI scans.",
      status: "Ongoing",
    },
    {
      icon: Stethoscope,
      title: "Lung Cancer Detection",
      description: "AI-powered early detection systems for lung cancer using CT scan image analysis.",
      status: "Ongoing",
    },
    {
      icon: TreeDeciduous,
      title: "Medicine Tree Detection",
      description: "Automated identification and classification of medicinal plants using computer vision.",
      status: "Ongoing",
    },
    {
      icon: Flower2,
      title: "Flower Detection & Recognition",
      description: "Comprehensive deep learning review for flower species identification and classification.",
      status: "Published",
    },
    {
      icon: Activity,
      title: "Diabetic Detection",
      description: "Machine learning models for early diabetes prediction and risk assessment.",
      status: "Ongoing",
    },
  ];

  const publication = {
    title: "Advances in Flower Detection and Recognition Using Deep Learning: A Comprehensive Review",
    journal: "BAUST Journal of Science and Technology",
    volume: "V. 04, No. 02",
    year: "2025",
    authors: "Afneen Zaman et al.",
    abstract: "A comprehensive review covering CNN architectures, transfer learning techniques, and state-of-the-art methods for flower detection and recognition systems.",
  };

  return (
    <section id="research" className="py-16 md:py-24" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Research & <span className="text-gradient-purple">Publications</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        {/* Featured Publication */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <div className="max-w-4xl mx-auto p-4 md:p-8 rounded-2xl bg-gradient-to-br from-primary/10 via-card to-violet/10 border border-primary/20 shadow-xl">
            <div className="flex flex-col sm:flex-row items-start gap-3 md:gap-4 mb-4 md:mb-6">
              <div className="p-2 md:p-3 rounded-lg bg-primary/20 flex-shrink-0">
                <FileText className="w-6 h-6 md:w-8 md:h-8 text-primary" />
              </div>
              <div className="flex-1">
                <Badge className="mb-2 md:mb-3 bg-primary/20 text-primary hover:bg-primary/30 text-xs md:text-sm">
                  Featured Publication
                </Badge>
                <h3 className="text-lg md:text-2xl font-bold text-foreground mb-2">
                  {publication.title}
                </h3>
                <p className="text-sm md:text-base text-primary font-medium mb-3 md:mb-4">
                  {publication.journal} • {publication.volume}, {publication.year}
                </p>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-3 md:mb-4">
                  {publication.abstract}
                </p>
                <p className="text-xs md:text-sm text-muted-foreground">
                  <span className="font-medium">Authors:</span> {publication.authors}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Research Areas */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-8"
        >
          <h3 className="text-xl font-semibold text-center mb-8 text-muted-foreground">
            Research Areas
          </h3>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {researchAreas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg hover:border-primary/30 transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <area.icon className="w-6 h-6 text-primary" />
                    </div>
                    <Badge 
                      variant={area.status === "Published" ? "default" : "secondary"}
                      className={area.status === "Published" ? "bg-green-500/20 text-green-700 hover:bg-green-500/30" : ""}
                    >
                      {area.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg mt-4">{area.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {area.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Research;
