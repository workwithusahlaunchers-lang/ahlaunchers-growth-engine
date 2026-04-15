import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

const StickyCTA = () => {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [300, 500], [0, 1]);
  const translateY = useTransform(scrollY, [300, 500], [20, 0]);

  return (
    <motion.div
      style={{ opacity, y: translateY }}
      className="fixed bottom-6 right-6 z-50 md:hidden"
    >
      <Button variant="default" size="lg" className="rounded-full shadow-lg" asChild>
        <Link to="/contact">Get Started <ArrowRight size={16} /></Link>
      </Button>
    </motion.div>
  );
};

export default StickyCTA;
