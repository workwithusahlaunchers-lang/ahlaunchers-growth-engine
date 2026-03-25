import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";

const StickyCTA = () => {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [200, 400], [0, 1]);
  const translateY = useTransform(scrollY, [200, 400], [20, 0]);

  return (
    <motion.div
      style={{ opacity, y: translateY }}
      className="fixed bottom-6 right-6 z-50 md:hidden"
    >
      <Button variant="hero" size="lg" className="rounded-full shadow-glow" asChild>
        <Link to="/contact">Free Review</Link>
      </Button>
    </motion.div>
  );
};

export default StickyCTA;
