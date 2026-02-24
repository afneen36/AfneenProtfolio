import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, MapPin, Copy, Check, Linkedin, Github, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [copied, setCopied] = useState(false);

  const email = "0802320105101036@baust.edu.bd";
  const phone = "01787981401";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    toast({
      title: "Email copied!",
      description: "Email address has been copied to clipboard.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const socialLinks = [
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Github, label: "GitHub", href: "#" },
  ];

  return (
    <section id="contact" className="py-16 md:py-24 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Get In <span className="text-gradient-purple">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">
            Feel free to reach out for research collaborations, project discussions, or just to say hello!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <div className="p-4 md:p-8 rounded-2xl bg-card border border-border/50 shadow-lg">
            <div className="space-y-4 md:space-y-6">
              {/* Email */}
              <div className="flex items-center justify-between p-3 md:p-4 rounded-xl bg-secondary/50 group">
                <div className="flex items-center gap-3 md:gap-4 min-w-0">
                  <div className="p-2 md:p-3 rounded-lg bg-primary/10 flex-shrink-0">
                    <Mail className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs md:text-sm text-muted-foreground">Email</p>
                    <p className="font-medium text-foreground text-sm md:text-base truncate">{email}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={copyEmail}
                  className="hover:bg-primary/10"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-muted-foreground" />
                  )}
                </Button>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-xl bg-secondary/50">
                <div className="p-2 md:p-3 rounded-lg bg-primary/10 flex-shrink-0">
                  <Phone className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs md:text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium text-foreground text-sm md:text-base">{phone}</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-xl bg-secondary/50">
                <div className="p-2 md:p-3 rounded-lg bg-primary/10 flex-shrink-0">
                  <MapPin className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs md:text-sm text-muted-foreground">Location</p>
                  <p className="font-medium text-foreground text-sm md:text-base">Saidpur, Bangladesh</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-4 border-t border-border/50">
                <p className="text-sm text-muted-foreground mb-4 text-center">Connect with me</p>
                <div className="flex justify-center gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="p-3 rounded-lg bg-secondary/50 hover:bg-primary/10 transition-colors group"
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
