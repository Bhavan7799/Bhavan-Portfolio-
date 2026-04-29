import { motion, useInView } from "motion/react";
import { useRef } from "react";

interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
}

export default function WordsPullUp({ text, className, showAsterisk }: WordsPullUpProps) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const words = text.split(" ");

  const containerVars = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const wordVars = {
    initial: { y: 40, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  return (
    <motion.h1
      ref={containerRef}
      variants={containerVars}
      initial="initial"
      animate={isInView ? "animate" : "initial"}
      className={className}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={wordVars}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block mr-[0.2em] relative"
        >
          {word}
          {showAsterisk && i === words.length - 1 && (
            <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em] font-normal">*</span>
          )}
        </motion.span>
      ))}
    </motion.h1>
  );
}
