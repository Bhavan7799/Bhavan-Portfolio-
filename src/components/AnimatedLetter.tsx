import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

interface AnimatedLetterProps {
  text: string;
  className?: string;
}

export default function AnimatedLetter({ text, className }: AnimatedLetterProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  const characters = text.split("");

  return (
    <p ref={containerRef} className={className}>
      {characters.map((char, index) => {
        const start = index / characters.length;
        const end = start + (1 / characters.length) * 2; // slight overlap for smoothness
        const opacity = useTransform(scrollYProgress, [Math.max(0, start - 0.1), Math.min(1, end + 0.05)], [0.2, 1]);

        return (
          <motion.span key={index} style={{ opacity }}>
            {char}
          </motion.span>
        );
      })}
    </p>
  );
}
