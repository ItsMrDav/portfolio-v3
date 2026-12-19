'use client';

import { useEffect, useRef, useMemo, useState, RefObject } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

// ========================================
// TYPE DEFINITIONS
// ========================================

interface Tag {
  id: number;
  text: string;
  x: number;
  y: number;
  z: number;
}

interface CloudRendererProps {
  tags: Tag[];
  containerRef: RefObject<HTMLDivElement | null>;
}

interface CloudState {
  isDragging: boolean;
  hoveredIndex: number;
  lastX: number;
  lastY: number;
  rotY: number;
  rotX: number;
  speedRotY: number;
  speedRotX: number;
}

interface Coordinate {
  x: number;
  y: number;
  z: number;
}

// ========================================
// SKILLS DATA
// ========================================

const allSkills: string[] = [
  'Figma', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind', 'ShadCN', 'TypeScript', 'React', 'Zustand', 'Next.js', 'Node.js', 'Bun', 'Express.js', 'Hono.js', 'RestAPI', 'GraphQL', 'SQL', 'NoSQL', 'Git/GitHub', 'Linux', 'Bash/Shell', 'CI/CD', 'Jest', 'Playwright', 'Python', 'Docker', 'Kubernetes', 'Terraform', 'CloudForm', 'AWS', 'IAM', 'VPC', 'Networking', 'Monitoring', 'EC2', 'RDS', 'DynamoDB', 'Lambda', 'CloudWatch', 'EBS', 'S3', 'Route53'
];

// Get responsive radius based on screen width
const getRadius = (width: number): number => {
  if (width <= 360) return 100;
  if (width <= 480) return 120;
  if (width <= 768) return 150;
  if (width <= 1024) return 180;
  return 220;
};

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [radius, setRadius] = useState<number>(220);
  
  // Scroll reveal animations
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: cloudRef, isVisible: cloudVisible } = useScrollReveal<HTMLDivElement>({
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px',
  });
  
  useEffect(() => {
    const updateRadius = (): void => {
      setRadius(getRadius(window.innerWidth));
    };
    
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, []);
  
  const tags = useMemo((): Tag[] => {
    const tempTags: Tag[] = [];
    
    for (let i = 0; i < allSkills.length; i++) {
      const phi = Math.acos(-1 + (2 * i + 1) / allSkills.length);
      const theta = Math.sqrt(allSkills.length * Math.PI) * phi;
      
      tempTags.push({
        id: i,
        text: allSkills[i],
        x: radius * Math.cos(theta) * Math.sin(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(phi),
      });
    }
    return tempTags;
  }, [radius]);

  return (
    <section id="skills" className="skills">
      <div className="skills__container">
        <div 
          ref={headerRef}
          className={`skills__header scroll-reveal scroll-reveal--fade-up ${headerVisible ? 'visible' : ''}`}
        >
          <span className="skills__label">Expertise</span>
          <p className="skills__hint">Drag to rotate</p>
        </div>
        
        <div 
          ref={cloudRef}
          className={`skills__cloud-wrapper scroll-reveal scroll-reveal--blur ${cloudVisible ? 'visible' : ''}`}
        >
          {/* Central Glow */}
          <div className="skills__central-glow" />
          <CloudRenderer tags={tags} containerRef={containerRef} />
        </div>
      </div>
    </section>
  );
}

function CloudRenderer({ tags }: CloudRendererProps) {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
    // Track visibility to pause animation when not in view
    const isVisible = useRef<boolean>(true);
    const stateRef = useRef<CloudState>({
        isDragging: false,
        hoveredIndex: -1,
        lastX: 0,
        lastY: 0,
        // Rotation velocities (rad/frame)
        rotY: 0.002,    // Y-axis rotation (horizontal spin) - idle value
        rotX: -0.001,   // X-axis rotation (vertical tilt) - idle value
        // Current smoothed speeds
        speedRotY: 0.002,
        speedRotX: -0.001,
    });

    // IntersectionObserver to pause animation when not visible
    useEffect(() => {
        const wrapper = wrapperRef.current;
        if (!wrapper) return;

        const observer = new IntersectionObserver(
            (entries) => {
                isVisible.current = entries[0].isIntersecting;
            },
            { threshold: 0.1, rootMargin: '50px' }
        );

        observer.observe(wrapper);

        return () => {
            observer.disconnect();
        };
    }, []);

    useEffect(() => {
        const wrapper = wrapperRef.current;
        if (!wrapper) return;

        // Drag start
        const handleMouseDown = (e: MouseEvent) => {
            stateRef.current.isDragging = true;
            stateRef.current.lastX = e.clientX;
            stateRef.current.lastY = e.clientY;
            wrapper.style.cursor = 'grabbing';
        };

        // Drag move - intuitive mapping
        const handleMouseMove = (e: MouseEvent) => {
            if (!stateRef.current.isDragging) return;
            
            const deltaX = e.clientX - stateRef.current.lastX;
            const deltaY = e.clientY - stateRef.current.lastY;
            
            // Inverted: drag right → cloud turns right (like pushing)
            // Inverted: drag down → cloud tilts down
            stateRef.current.rotY = -deltaX * 0.003;
            stateRef.current.rotX = -deltaY * 0.003;
            
            stateRef.current.lastX = e.clientX;
            stateRef.current.lastY = e.clientY;
        };

        // Drag end
        const handleMouseUp = () => {
            stateRef.current.isDragging = false;
            wrapper.style.cursor = 'grab';
        };

        const handleMouseLeave = () => {
            stateRef.current.isDragging = false;
            stateRef.current.hoveredIndex = -1;
            wrapper.style.cursor = 'grab';
        };

        // Touch support
        const handleTouchStart = (e: TouchEvent) => {
            if (e.touches.length === 1) {
                stateRef.current.isDragging = true;
                stateRef.current.lastX = e.touches[0].clientX;
                stateRef.current.lastY = e.touches[0].clientY;
            }
        };

        const handleTouchMove = (e: TouchEvent) => {
            if (!stateRef.current.isDragging || e.touches.length !== 1) return;
            
            const deltaX = e.touches[0].clientX - stateRef.current.lastX;
            const deltaY = e.touches[0].clientY - stateRef.current.lastY;
            
            stateRef.current.rotY = -deltaX * 0.003;
            stateRef.current.rotX = -deltaY * 0.003;
            
            stateRef.current.lastX = e.touches[0].clientX;
            stateRef.current.lastY = e.touches[0].clientY;
        };

        const handleTouchEnd = () => {
            stateRef.current.isDragging = false;
        };

        wrapper.addEventListener('mousedown', handleMouseDown);
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
        wrapper.addEventListener('mouseleave', handleMouseLeave);
        wrapper.addEventListener('touchstart', handleTouchStart, { passive: true });
        wrapper.addEventListener('touchmove', handleTouchMove, { passive: true });
        wrapper.addEventListener('touchend', handleTouchEnd);
        
        let frameId: number;
        const currentCoords: Coordinate[] = tags.map((t: Tag) => ({ x: t.x, y: t.y, z: t.z }));

        // Idle rotation target
        const IDLE_ROT_Y = 0.002;
        const IDLE_ROT_X = -0.001;

        const animate = () => {
            // Skip heavy calculations if not visible - just schedule next check
            if (!isVisible.current) {
                frameId = requestAnimationFrame(animate);
                return;
            }
            
            const state = stateRef.current;
            
            if (state.isDragging) {
                // While dragging: use rotation directly
                state.speedRotY = state.rotY;
                state.speedRotX = state.rotX;
            } else {
                // Not dragging: apply friction
                state.rotY *= 0.96;
                state.rotX *= 0.96;
                
                // If rotation is very low, ease back to idle
                if (Math.abs(state.rotY) < 0.0003 && Math.abs(state.rotX) < 0.0003) {
                    state.speedRotY += (IDLE_ROT_Y - state.speedRotY) * 0.015;
                    state.speedRotX += (IDLE_ROT_X - state.speedRotX) * 0.015;
                } else {
                    state.speedRotY = state.rotY;
                    state.speedRotX = state.rotX;
                }
            }

            // Slow down when hovering a tag
            const hoverDamp = state.hoveredIndex >= 0 ? 0.1 : 1;
            const finalRotY = state.speedRotY * hoverDamp;
            const finalRotX = state.speedRotX * hoverDamp;

            // Rotation matrices
            // Y-axis rotation (horizontal spin from left/right drag)
            const cosY = Math.cos(finalRotY);
            const sinY = Math.sin(finalRotY);
            // X-axis rotation (vertical tilt from up/down drag)
            const cosX = Math.cos(finalRotX);
            const sinX = Math.sin(finalRotX);

            for (let i = 0; i < currentCoords.length; i++) {
                const { x, y, z } = currentCoords[i];

                // First: rotate around Y-axis (left/right)
                const x1 = x * cosY - z * sinY;
                const z1 = x * sinY + z * cosY;
                
                // Then: rotate around X-axis (up/down)
                const y1 = y * cosX - z1 * sinX;
                const z2 = y * sinX + z1 * cosX;

                currentCoords[i].x = x1;
                currentCoords[i].y = y1;
                currentCoords[i].z = z2;

                // Perspective
                const fov = 400;
                const scale = fov / (fov + z2);
                const depthNorm = (z2 + 220) / 440;
                
                const el = itemRefs.current[i];
                if (el) {
                    const baseOpacity = Math.max(0.25, depthNorm);
                    const baseBlur = Math.max(0, (1 - depthNorm) * 2.5);

                    el.style.transform = `translate(-50%, -50%) translate3d(${x1}px, ${y1}px, 0) scale(${scale})`;
                    el.style.opacity = `${baseOpacity}`;
                    el.style.filter = baseBlur > 0.4 ? `blur(${baseBlur}px)` : 'none';
                    el.style.zIndex = `${Math.floor(z2 + 500)}`;
                }
            }
            
            frameId = requestAnimationFrame(animate);
        };
        
        frameId = requestAnimationFrame(animate);

        return () => {
            wrapper.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
            wrapper.removeEventListener('mouseleave', handleMouseLeave);
            wrapper.removeEventListener('touchstart', handleTouchStart);
            wrapper.removeEventListener('touchmove', handleTouchMove);
            wrapper.removeEventListener('touchend', handleTouchEnd);
            cancelAnimationFrame(frameId);
        };
    }, [tags]);

    const handleTagEnter = (index: number) => {
        stateRef.current.hoveredIndex = index;
    };
    
    const handleTagLeave = () => {
        stateRef.current.hoveredIndex = -1;
    };

    return (
        <div 
            ref={wrapperRef}
            className="skills__cloud-interactive"
        >
            {tags.map((tag, i) => (
                <div 
                    key={tag.id}
                    ref={(el) => { itemRefs.current[i] = el; }}
                    className="skill-tag"
                    onMouseEnter={() => handleTagEnter(i)}
                    onMouseLeave={handleTagLeave}
                >
                    {tag.text}
                </div>
            ))}
        </div>
    );
}
