import { useRef, useEffect } from "react";

interface VideoIconProps {
  src: string;
  size?: number;
}

export default function VideoIcon({ src, size = 110 }: VideoIconProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <span 
      className="inline-block rounded-full overflow-hidden align-middle mx-2"
      style={{ 
        width: `clamp(48px, 10vw, ${size}px)`, 
        height: `clamp(48px, 10vw, ${size}px)` 
      }}
    >
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
      />
    </span>
  );
}
