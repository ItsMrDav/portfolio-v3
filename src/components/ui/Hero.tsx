'use client';

import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';

// Dynamic import for Three.js scene to avoid SSR issues
const Scene = dynamic(() => import('@/components/three/Scene'), { 
  ssr: false,
  loading: () => (
    <div className="hero__canvas-skeleton">
      <div className="loading-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  )
});

import { SelectToolIcon, CursorIcon } from '@/components/ui/Icons';

const SECTIONS = [
  {
    id: 'design',
    label: 'Design',
    title: 'I craft beautiful interfaces that users love to explore',
  },
  {
    id: 'frontend',
    label: 'Frontend',
    title: 'I build responsive experiences that work everywhere',
  },
  {
    id: 'backend',
    label: 'Backend',
    title: 'I architect robust systems that scale with confidence',
  },
  {
    id: 'cloud',
    label: 'Cloud',
    title: 'I deploy infrastructure that runs reliably around the clock',
  }
];

export default function Hero() {
  const [showScene, setShowScene] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  
  // Lazy load 3D scene
  useEffect(() => {
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(() => setShowScene(true), { timeout: 1000 });
      return () => cancelIdleCallback(id);
    } else {
      const id = setTimeout(() => setShowScene(true), 100);
      return () => clearTimeout(id);
    }
  }, []);

  // Auto-pagination
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SECTIONS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleDotClick = (index: number) => {
    setActiveSlide(index);
  };

  const currentSection = SECTIONS[activeSlide];

  return (
    <section id="home" className="hero">
      {/* 3D Canvas Background */}
      <div className="hero__canvas">
        {showScene && <Scene />}
      </div>
      
      {/* Gradient Overlay */}
      <div className="hero__gradient"></div>

      <div className="hero__content">
        {/* Main Header */}
        <div className="hero__header-wrapper">
          <h1 className="hero__main-headline">Full Stack - Cloud Engineer</h1>
        </div>

        {/* Pagination */}
        <div className="hero__pagination">
          {SECTIONS.map((section, index) => (
            <button
              key={index}
              className={`hero__pagination-btn ${index === activeSlide ? 'active' : ''}`}
              onClick={() => handleDotClick(index)}
              aria-label={`Switch to ${section.label}`}
            >
              <div className="hero__pagination-label">{section.label}</div>
              <div className="hero__pagination-track">
                <div className="hero__pagination-fill"></div>
              </div>
            </button>
          ))}
        </div>

        {/* Dynamic Visual Section */}
        <div className="hero__visual-container">
          <div className="hero__visual-stage">
            {/* Design Visual: Figma-like Interface */}
            {/* Design Visual: Complex UI Interface */}
            <div className={`hero__visual-item ${currentSection.id === 'design' ? 'active' : ''}`}>
               <div className="viz-design">
                  {/* Left: Tools */}
                  <div className="viz-design-tools">
                     <div className="v-tool select active">
                        <SelectToolIcon size={15} />
                     </div>
                     <div className="v-tool frame">#</div>
                     <div className="v-tool shape">□</div>
                     <div className="v-tool type">T</div>
                     <div className="v-tool pen">✎</div>
                  </div>
                  
                  {/* Center: Canvas */}
                  <div className="viz-design-stage">
                     <div className="viz-mobile-artboard">
                        <div className="v-notch"></div>
                        <div className="v-screen-content">
                           <div className="v-hero-header">
                              <div className="v-avatar"></div>
                              <div className="v-lines">
                                 <div className="vl w-60"></div>
                                 <div className="vl w-40"></div>
                              </div>
                           </div>
                           
                           {/* Active Element */}
                           <div className="v-card-element active-sel">
                              <div className="v-card-img"></div>
                              <div className="v-card-row"></div>
                              
                              {/* Selection Handles */}
                              <div className="v-sel-handles">
                                 <div className="vh tl"></div><div className="vh tr"></div>
                                 <div className="vh bl"></div><div className="vh br"></div>
                                 <div className="v-measure-label">24px</div>
                              </div>
                           </div>
                           
                           <div className="v-list-row"></div>
                           <div className="v-list-row"></div>
                        </div>
                     </div>
                     
                     {/* Floating Cursor */}
                     <div className="v-cursor-pointer">
                        <CursorIcon size={24} />
                     </div>
                  </div>

                  {/* Right: Properties */}
                  <div className="viz-design-props">
                     <div className="v-prop-group">
                        <div className="v-label">Align</div>
                        <div className="v-align-row">
                           <span>|←</span><span>→|</span><span>—</span>
                        </div>
                     </div>
                     <div className="v-prop-group">
                        <div className="v-label">Fill</div>
                        <div className="v-input-row">
                           <div className="v-color-box"></div>
                           <span>6366F1</span>
                        </div>
                     </div>
                     <div className="v-prop-group">
                        <div className="v-label">Effect</div>
                        <div className="v-input-row">
                           <span>Drop Shadow</span>
                           <div className="v-toggle on"></div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            {/* Frontend Visual: Complex IDE + Live Preview */}
            <div className={`hero__visual-item ${currentSection.id === 'frontend' ? 'active' : ''}`}>
               <div className="viz-frontend-complex">
                  {/* Left Sidebar (Activity Bar) */}
                  <div className="v-ide-left-bar">
                     <div className="v-ide-icon active"></div>
                     <div className="v-ide-icon"></div>
                     <div className="v-ide-icon"></div>
                     <div className="v-ide-icon bottom"></div>
                  </div>

                  {/* Main IDE Area */}
                  <div className="v-ide-workspace">
                     {/* Tabs */}
                     <div className="v-ide-header">
                        <div className="v-ide-tab active">
                           <span className="file-icon ts">TS</span> Hero.tsx
                        </div>
                        <div className="v-ide-tab">
                           <span className="file-icon css">#</span> styles.css
                        </div>
                     </div>

                     {/* Split Content: Code & Preview */}
                     <div className="v-ide-split">
                        {/* Editor */}
                        <div className="v-code-editor">
                           <div className="v-line-numbers">
                              <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span>
                           </div>
                           <div className="v-code-lines">
                              <div className="cline"><span className="kwd">export</span> <span className="kwd">const</span> <span className="comp">Card</span> = () <span className="op">=&gt;</span> (</div>
                              <div className="cline indent">&lt;<span className="tag">motion.div</span></div>
                              <div className="cline indent-2"><span className="prop">whileHover</span>{'={{'} <span className="key">scale</span>: <span className="num">1.05</span> {'}}'}</div>
                              <div className="cline indent-2"><span className="prop">className</span>=<span className="str">&quot;card-ui&quot;</span></div>
                              <div className="cline indent">&gt;</div>
                              <div className="cline indent-2">&lt;<span className="tag">Content</span> /&gt;</div>
                              <div className="cline indent">&lt;/<span className="tag">motion.div</span>&gt;</div>
                              <div className="cline">);</div>
                           </div>
                        </div>

                        {/* Live Preview */}
                        <div className="v-live-preview">
                           <div className="v-browser-bar">
                              <div className="v-url">localhost:3000</div>
                           </div>
                           <div className="v-preview-stage">
                              {/* Animated Result Card */}
                              <div className="v-ui-card">
                                 <div className="v-ui-avatar"></div>
                                 <div className="v-ui-row w-70"></div>
                                 <div className="v-ui-row w-40"></div>
                                 <div className="v-ui-btn">Button</div>
                                 {/* Cursor Interaction */}
                                 <div className="v-ui-cursor"></div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            {/* Backend Visual: SQL Query */}
            {/* Backend Visual: API Pipeline */}
            <div className={`hero__visual-item ${currentSection.id === 'backend' ? 'active' : ''}`}>
               <div className="viz-backend">
                 <div className="viz-pipeline">
                    <div className="viz-pipeline-header">
                       <span className="method">POST</span>
                       <span className="route">/api/users/sync</span>
                    </div>
                    <div className="viz-pipeline-flow">
                       {/* Request Node */}
                       <div className="pipe-node request">
                          <span className="node-icon">REQ</span>
                       </div>
                       
                       {/* Path 1 */}
                       <div className="pipe-path p1">
                          <div className="pipe-particle"></div>
                       </div>
                       
                       {/* Logic Node */}
                       <div className="pipe-node logic">
                          <span className="node-icon">FN</span>
                          <div className="node-status successful"></div>
                       </div>
                       
                       {/* Path 2 */}
                       <div className="pipe-path p2">
                          <div className="pipe-particle delayed"></div>
                       </div>
                       
                       {/* DB Node */}
                       <div className="pipe-node db">
                          <span className="node-icon">DB</span>
                       </div>
                    </div>
                    <div className="viz-pipeline-logs">
                       <div className="log-line">
                          <span className="log-success">✔</span> 
                          <span className="log-time">[20ms]</span> 
                          Payload Validated
                       </div>
                       <div className="log-line">
                           <span className="log-info">ℹ</span> 
                           <span className="log-time">[45ms]</span> 
                           Processing Logic...
                       </div>
                       <div className="log-line">
                           <span className="log-warn">➜</span> 
                           <span className="log-time">[12ms]</span> 
                           Written to Primary DB
                       </div>
                    </div>
                 </div>
               </div>
            </div>

            {/* Cloud Visual: Deployment Dashboard */}
            <div className={`hero__visual-item ${currentSection.id === 'cloud' ? 'active' : ''}`}>
               <div className="viz-cloud">
                  {/* Sidebar Nav */}
                  <div className="v-cloud-nav">
                     <div className="v-nav-icon active"></div>
                     <div className="v-nav-icon"></div>
                     <div className="v-nav-icon"></div>
                  </div>
                  
                  {/* Main Dashboard */}
                  <div className="v-cloud-dash">
                     <div className="v-dash-header">
                        <span className="v-dash-title">Production / US-East</span>
                        <span className="v-status-badge">Running</span>
                     </div>
                     
                     <div className="v-metrics-row">
                        <div className="v-metric-card">
                           <div className="v-metric-label">CPU Usage</div>
                           <div className="v-metric-val">42%</div>
                           <div className="v-mini-chart cpu"></div>
                        </div>
                        <div className="v-metric-card">
                           <div className="v-metric-label">Memory</div>
                           <div className="v-metric-val">1.2GB</div>
                           <div className="v-metric-bar"><div className="v-bar-fill" style={{width: '60%'}}></div></div>
                        </div>
                     </div>
                     
                     <div className="v-deploy-map">
                        <div className="v-map-grid"></div>
                        <div className="v-server-node s1 active"></div>
                        <div className="v-server-node s2 active"></div>
                        <div className="v-server-node s3 active"></div>
                        {/* Traffic Lines */}
                        <svg className="v-traffic-svg">
                           <path d="M20 50 Q60 10 100 50 T180 50" stroke="var(--primary)" fill="none" className="v-traffic-path" />
                        </svg>
                     </div>
                     
                     <div className="v-bottom-logs">
                        <span className="v-log-dot"></span> Auto-scaled to 3 instances
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="hero__text-content">
           <h2 key={currentSection.id} className="hero__section-title fade-in-up">
             {currentSection.title}
           </h2>
        </div>


      </div>
    </section>
  );
}


