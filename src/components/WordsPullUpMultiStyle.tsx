import { motion, useInView } from "motion/react";
import { useRef } from "react";

interface Segment {
  text: string;
  className: string;
}

interface WordsPullUpMultiStyleProps {
  segments: Segment[];
  className?: string;
}

export default function WordsPullUpMultiStyle({ segments, className }: WordsPullUpMultiStyleProps) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const allWords = segments.flatMap((segment) =>
    segment.text.split(" ").map((word) => ({
      word,
      className: segment.className,
    }))
  );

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
    <motion.div
      ref={containerRef}
      variants={containerVars}
      initial="initial"
      animate={isInView ? "animate" : "initial"}
      className={`${className} inline-flex flex-wrap justify-center items-center`}
    >
      {allWords.map((item, i) => (
        <motion.span
          key={i}
          variants={wordVars}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`${item.className} inline-block mr-[0.25em]`}
        >
          {item.word}
        </motion.span>
      ))}
    </motion.div>
  );
}
