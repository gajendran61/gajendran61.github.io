import React, { useEffect, useRef, useState } from 'react';

interface Tag {
  text: string;
  x: number;
  y: number;
  z: number;
}

const TAGS = [
  'Python', 'TensorFlow', 'PyTorch', 'OpenCV', 'LangChain', 
  'LangGraph', 'LLMs', 'React', 'FastAPI', 'GitHub', 
  'Docker', 'Tailwind', 'AWS', 'Node.js', 'Machine Learning', 
  'Deep Learning', 'RAG', 'Agentic AI', 'HuggingFace', 'SQL'
];

export const TechCloud: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tags, setTags] = useState<Tag[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const radius = 180; // sphere radius

  // Map tags to sphere surface initially using golden spiral distribution
  useEffect(() => {
    const N = TAGS.length;
    const initialTags: Tag[] = TAGS.map((text, i) => {
      const phi = Math.acos(-1 + (2 * (i + 0.5)) / N);
      const theta = Math.sqrt(N * Math.PI) * phi;
      
      return {
        text,
        x: radius * Math.cos(theta) * Math.sin(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(phi),
      };
    });
    setTags(initialTags);
  }, []);

  // Update loop for coordinate rotations
  useEffect(() => {
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      // Calculate normal offset relative to center
      mouseRef.current.x = (e.clientX - cx) / 200;
      mouseRef.current.y = (e.clientY - cy) / 200;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const rotateSphere = () => {
      setTags((prevTags) => {
        // Drag speed factors based on mouse positions
        const speedX = mouseRef.current.x * 0.04 + 0.005;
        const speedY = mouseRef.current.y * 0.04 + 0.005;

        const cosX = Math.cos(speedY);
        const sinX = Math.sin(speedY);
        const cosY = Math.cos(speedX);
        const sinY = Math.sin(speedX);

        return prevTags.map((tag) => {
          // Rotate around X-axis
          const y1 = tag.y * cosX - tag.z * sinX;
          const z1 = tag.z * cosX + tag.y * sinX;

          // Rotate around Y-axis
          const x2 = tag.x * cosY - z1 * sinY;
          const z2 = z1 * cosY + tag.x * sinY;

          return { ...tag, x: x2, y: y1, z: z2 };
        });
      });

      animationFrameId = requestAnimationFrame(rotateSphere);
    };

    rotateSphere();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="tech-cloud" className="py-20 w-full relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="mb-12 md:mb-16 text-center">
          <p className="text-primary-accent font-medium text-xs md:text-sm tracking-widest uppercase">
            Interactive Visualisation
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight font-display mt-1">
            Technology Cloud
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-accent to-highlight mt-3 rounded-full mx-auto" />
        </div>

        {/* Sphere cloud canvas wrapper */}
        <div 
          ref={containerRef} 
          className="relative w-full h-[400px] flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
        >
          {tags.map((tag, idx) => {
            // Project 3D coordinates onto 2D viewport
            // z coordinate goes from -radius to +radius
            // Depth factor scale: 0.5 to 1.5
            const depthFactor = (tag.z + radius) / (2 * radius);
            const scale = 0.6 + depthFactor * 0.7; // size scaling
            const opacity = 0.15 + depthFactor * 0.85; // opacity scaling
            const zIndex = Math.round(depthFactor * 100);

            return (
              <span
                key={tag.text + idx}
                className="absolute text-xs md:text-sm font-bold font-display px-3 py-1.5 rounded-xl transition-all pointer-events-none"
                style={{
                  transform: `translate3d(${tag.x}px, ${tag.y}px, 0px) scale(${scale})`,
                  opacity,
                  zIndex,
                  color: zIndex > 70 ? 'var(--highlight)' : zIndex > 45 ? 'var(--primary-accent)' : 'var(--text-secondary)',
                  background: zIndex > 70 ? 'rgba(34, 211, 238, 0.05)' : 'transparent',
                  border: zIndex > 70 ? '1px solid rgba(34, 211, 238, 0.15)' : '1px solid transparent',
                  backdropFilter: zIndex > 70 ? 'blur(4px)' : 'none',
                }}
              >
                {tag.text}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default TechCloud;
