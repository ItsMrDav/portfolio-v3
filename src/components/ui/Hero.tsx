'use client';

import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';
import {
   CloudArchIcon,
   IacLayersIcon,
   FinOpsIcon,
   CloudOpsIcon,
} from '@/components/ui/Icons';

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
   ),
});

const SECTIONS = [
   {
      id: 'architecture',
      index: '01',
      label: 'Architecture',
      title: 'I architect resilient cloud foundations built for scale',
      Icon: CloudArchIcon,
   },
   {
      id: 'iac',
      index: '02',
      label: 'IaC & DevOps',
      title: 'I automate cloud infrastructure with built-in cost guardrails',
      Icon: IacLayersIcon,
   },
   {
      id: 'finops',
      index: '03',
      label: 'FinOps',
      title: 'I turn cloud spend into measurable business value',
      Icon: FinOpsIcon,
   },
   {
      id: 'cloudops',
      index: '04',
      label: 'Cloud Ops',
      title: 'I operate cloud workloads for peak efficiency and uptime',
      Icon: CloudOpsIcon,
   },
] as const;

const FINOPS_BARS = [
   { month: 'AUG', height: '92%', optimized: false },
   { month: 'SEP', height: '78%', optimized: false },
   { month: 'OCT', height: '64%', optimized: false },
   { month: 'NOV', height: '52%', optimized: true },
   { month: 'DEC', height: '44%', optimized: true },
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

   // Auto-pagination (resets cleanly on manual tab click to match 5s progress bar)
   useEffect(() => {
      const timer = setTimeout(() => {
         setActiveSlide((prev) => (prev + 1) % SECTIONS.length);
      }, 5000);
      return () => clearTimeout(timer);
   }, [activeSlide]);

   const handleTabClick = (index: number) => {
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
               <h1 className="hero__main-headline">Business Driven - Cloud Engineer</h1>
            </div>

            {/* Cloud Engineering & FinOps Telemetry Pagination */}
            <div className="hero__pagination" role="tablist" aria-label="Cloud engineering and FinOps focus areas">
               {SECTIONS.map((section, index) => {
                  const Icon = section.Icon;
                  const isActive = index === activeSlide;
                  return (
                     <button
                        key={section.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`hero__pagination-btn ${isActive ? 'active' : ''}`}
                        onClick={() => handleTabClick(index)}
                        aria-label={`Switch to ${section.label}`}
                     >
                        <div className="hero__pagination-top">
                           <span className="hero__pagination-title-group">
                              <span className="hero__pagination-icon">
                                 <Icon size={13} />
                              </span>
                              <span className="hero__pagination-label">{section.label}</span>
                           </span>
                           <span className="hero__pagination-index">{section.index}</span>
                        </div>
                        <div className="hero__pagination-track">
                           <div className="hero__pagination-fill"></div>
                        </div>
                     </button>
                  );
               })}
            </div>

            {/* Dynamic Visual Section */}
            <div className="hero__visual-container">
               <div className="hero__visual-stage">
                  {/* 01 — Cloud Architecture: Multi-AZ Topology */}
                  <div className={`hero__visual-item ${currentSection.id === 'architecture' ? 'active' : ''}`}>
                     <div className="viz-architecture">
                        <div className="v-arch-header">
                           <div className="v-arch-title-group">
                              <span className="v-arch-dot"></span>
                              <span className="v-arch-title">VPC · PROD-EU-WEST</span>
                           </div>
                           <div className="v-arch-badges">
                              <span className="v-arch-pill">3 AZs</span>
                              <span className="v-arch-pill v-arch-pill--ha">99.99% HA</span>
                           </div>
                        </div>

                        <div className="v-arch-canvas">
                           <svg className="v-arch-svg" viewBox="0 0 580 200" preserveAspectRatio="none" aria-hidden="true">
                              {/* Static topology tracks */}
                              <path className="v-arch-line-bg" d="M 134 100 C 158 100, 158 70, 183 70" />
                              <path className="v-arch-line-bg" d="M 134 100 C 158 100, 158 130, 183 130" />
                              <path className="v-arch-line-bg" d="M 379 70 L 428 70" />
                              <path className="v-arch-line-bg" d="M 379 130 L 428 130" />
                              <path className="v-arch-line-bg" d="M 379 70 C 403 70, 403 130, 428 130" />

                              {/* Animated traffic packets */}
                              <path className="v-arch-line-flow" d="M 134 100 C 158 100, 158 70, 183 70" />
                              <path className="v-arch-line-flow v-arch-line-flow--cyan" d="M 134 100 C 158 100, 158 130, 183 130" />
                              <path className="v-arch-line-flow" d="M 379 70 L 428 70" />
                              <path className="v-arch-line-flow v-arch-line-flow--cyan" d="M 379 130 L 428 130" />
                           </svg>

                           {/* Ingress Tier */}
                           <div className="v-arch-tier">
                              <div className="v-arch-node v-arch-node--edge">
                                 <span className="v-arch-node-tag">Ingress</span>
                                 <span className="v-arch-node-name">EDGE / ALB</span>
                                 <span className="v-arch-node-sub">TLS 1.3 · WAF</span>
                              </div>
                           </div>

                           {/* Compute VPC Zone */}
                           <div className="v-arch-vpc-zone">
                              <span className="v-arch-zone-label">EKS Auto-Scale</span>
                              <div className="v-arch-az-card">
                                 <div className="v-arch-az-left">
                                    <span className="v-arch-pulse"></span>
                                    <div className="v-arch-az-meta">
                                       <span className="v-arch-az-name">AZ-A</span>
                                       <span className="v-arch-az-type">m7g · Graviton</span>
                                    </div>
                                 </div>
                                 <span className="v-arch-pods">3 pods</span>
                              </div>
                              <div className="v-arch-az-card">
                                 <div className="v-arch-az-left">
                                    <span className="v-arch-pulse v-arch-pulse--delay"></span>
                                    <div className="v-arch-az-meta">
                                       <span className="v-arch-az-name">AZ-B</span>
                                       <span className="v-arch-az-type">m7g · Spot</span>
                                    </div>
                                 </div>
                                 <span className="v-arch-pods">3 pods</span>
                              </div>
                           </div>

                           {/* Data Tier */}
                           <div className="v-arch-tier">
                              <div className="v-arch-node v-arch-node--data v-arch-node--rds">
                                 <span className="v-arch-node-tag">Database</span>
                                 <span className="v-arch-node-name">RDS Multi-AZ</span>
                                 <span className="v-arch-node-sub">Sync Standby</span>
                              </div>
                              <div className="v-arch-node v-arch-node--data v-arch-node--s3">
                                 <span className="v-arch-node-tag">Storage</span>
                                 <span className="v-arch-node-name">S3 · Cache</span>
                                 <span className="v-arch-node-sub">Tiered Lifecycle</span>
                              </div>
                           </div>
                        </div>

                        <div className="v-arch-footer">
                           <span className="v-arch-footer-left">
                              <span className="v-arch-live-dot"></span>
                              Zero-downtime failover · Multi-AZ active
                           </span>
                           <span className="v-arch-latency">14ms p95</span>
                        </div>
                     </div>
                  </div>

                  {/* 02 — IaC & DevOps: Terraform HCL + Infracost Gate */}
                  <div className={`hero__visual-item ${currentSection.id === 'iac' ? 'active' : ''}`}>
                     <div className="viz-iac">
                        <div className="v-iac-header">
                           <div className="v-iac-tabs">
                              <div className="v-iac-tab active">
                                 <span className="v-iac-badge-tf">TF</span> main.tf
                              </div>
                              <div className="v-iac-tab">
                                 <span className="v-iac-badge-hcl">{'{}'}</span> finops.hcl
                              </div>
                           </div>
                           <span className="v-iac-policy-pill">✓ OPA + Cost Gate</span>
                        </div>

                        <div className="v-iac-split">
                           {/* Terraform HCL Editor */}
                           <div className="v-iac-editor">
                              <div className="v-iac-lines-num">
                                 <span>1</span>
                                 <span>2</span>
                                 <span>3</span>
                                 <span>4</span>
                                 <span>5</span>
                                 <span>6</span>
                                 <span>7</span>
                                 <span>8</span>
                                 <span>9</span>
                              </div>
                              <div className="v-iac-code">
                                 <div className="v-hcl-line">
                                    <span className="hcl-kwd">resource</span> <span className="hcl-res">&quot;aws_eks_node_group&quot;</span> <span className="hcl-str">&quot;app&quot;</span> <span className="hcl-punc">{'{'}</span>
                                 </div>
                                 <div className="v-hcl-line v-hcl-indent v-hcl-line--highlight">
                                    <span className="hcl-attr">instance_types</span> = [<span className="hcl-str">&quot;m7g.large&quot;</span>]
                                 </div>
                                 <div className="v-hcl-line v-hcl-indent v-hcl-line--highlight">
                                    <span className="hcl-attr">capacity_type</span>  = <span className="hcl-str">&quot;SPOT&quot;</span>
                                 </div>
                                 <div className="v-hcl-line v-hcl-indent">
                                    <span className="hcl-attr">scaling_config</span> <span className="hcl-punc">{'{'}</span>
                                 </div>
                                 <div className="v-hcl-line v-hcl-indent-2">
                                    <span className="hcl-attr">min_size</span> = <span className="hcl-num">2</span>
                                 </div>
                                 <div className="v-hcl-line v-hcl-indent-2">
                                    <span className="hcl-attr">max_size</span> = <span className="hcl-num">8</span>
                                 </div>
                                 <div className="v-hcl-line v-hcl-indent">
                                    <span className="hcl-punc">{'}'}</span>
                                 </div>
                                 <div className="v-hcl-line v-hcl-indent">
                                    <span className="hcl-attr">tags</span> = <span className="hcl-punc">{'{'}</span> <span className="hcl-attr">CostCenter</span> = <span className="hcl-str">&quot;core&quot;</span> <span className="hcl-punc">{'}'}</span>
                                 </div>
                                 <div className="v-hcl-line">
                                    <span className="hcl-punc">{'}'}</span>
                                 </div>
                              </div>
                           </div>

                           {/* CI/CD Pipeline + Infracost Estimate */}
                           <div className="v-iac-panel">
                              <div className="v-iac-stages">
                                 <div className="v-iac-stage">
                                    <span className="v-iac-stage-dot"></span>Plan
                                 </div>
                                 <span className="v-iac-connector"></span>
                                 <div className="v-iac-stage v-iac-stage--active">
                                    <span className="v-iac-stage-dot v-iac-stage-dot--pulse"></span>Cost
                                 </div>
                                 <span className="v-iac-connector"></span>
                                 <div className="v-iac-stage">
                                    <span className="v-iac-stage-dot"></span>Apply
                                 </div>
                              </div>

                              <div className="v-iac-diff">
                                 <div className="v-iac-diff-row">
                                    <span>Resources</span>
                                    <span className="v-diff-add">+3 add</span>
                                 </div>
                                 <div className="v-iac-diff-row">
                                    <span>Rightsized</span>
                                    <span className="v-diff-mod">~1 m7g</span>
                                 </div>
                                 <div className="v-iac-diff-row">
                                    <span>State Drift</span>
                                    <span className="v-diff-ok">0 drift</span>
                                 </div>
                              </div>

                              <div className="v-iac-cost-box">
                                 <span className="v-iac-cost-label">INFRACOST DIFF</span>
                                 <div className="v-iac-cost-value">
                                    -$1,240<span>/mo</span>
                                 </div>
                                 <span className="v-iac-cost-sub">-34% vs on-demand</span>
                              </div>
                           </div>
                        </div>

                        <div className="v-iac-footer">
                           <span className="v-iac-cmd">
                              <span className="v-iac-cmd-prompt">$</span>terraform apply --auto-approve
                           </span>
                           <span className="v-iac-status-ok">0 violations</span>
                        </div>
                     </div>
                  </div>

                  {/* 03 — FinOps: Cloud Cost Intelligence & Optimization */}
                  <div className={`hero__visual-item ${currentSection.id === 'finops' ? 'active' : ''}`}>
                     <div className="viz-finops">
                        <div className="v-fin-header">
                           <span className="v-fin-title">FINOPS INTELLIGENCE · AWS</span>
                           <span className="v-fin-savings-pill">▼ -38% SPEND</span>
                        </div>

                        <div className="v-fin-body">
                           {/* KPI Strip */}
                           <div className="v-fin-kpis">
                              <div className="v-fin-kpi">
                                 <span className="v-fin-kpi-label">Monthly Saved</span>
                                 <div className="v-fin-kpi-val v-fin-kpi-val--emerald">$14.8k</div>
                              </div>
                              <div className="v-fin-kpi">
                                 <span className="v-fin-kpi-label">RI / SP Coverage</span>
                                 <div className="v-fin-kpi-val">88%</div>
                                 <div className="v-fin-cov-track">
                                    <div className="v-fin-cov-fill"></div>
                                 </div>
                              </div>
                              <div className="v-fin-kpi">
                                 <span className="v-fin-kpi-label">Unit Cost</span>
                                 <div className="v-fin-kpi-val">
                                    $0.004<span className="v-fin-kpi-unit">/1k</span>
                                 </div>
                              </div>
                           </div>

                           {/* Spend Optimization Chart + Actions */}
                           <div className="v-fin-grid">
                              <div className="v-fin-chart-card">
                                 <div className="v-fin-chart-head">
                                    <span>Spend Trend</span>
                                    <span className="v-fin-legend">
                                       <span className="v-fin-legend-dot"></span>Optimized
                                    </span>
                                 </div>
                                 <div className="v-fin-bars">
                                    <div className="v-fin-target-line"></div>
                                    {FINOPS_BARS.map((bar, idx) => (
                                       <div key={bar.month} className="v-fin-bar-col">
                                          <div className="v-fin-bar-track">
                                             <div
                                                className={`v-fin-bar-fill ${bar.optimized ? 'v-fin-bar-fill--opt' : ''}`}
                                                style={{ height: bar.height, animationDelay: `${idx * 0.05}s` }}
                                             ></div>
                                          </div>
                                          <span className="v-fin-bar-lbl">{bar.month}</span>
                                       </div>
                                    ))}
                                 </div>
                              </div>

                              <div className="v-fin-actions">
                                 <div className="v-fin-action-row">
                                    <span className="v-fin-action-left">
                                       <span className="v-fin-check">✓</span>Graviton3 Fleet
                                    </span>
                                    <span className="v-fin-delta">-$6.2k</span>
                                 </div>
                                 <div className="v-fin-action-row">
                                    <span className="v-fin-action-left">
                                       <span className="v-fin-check">✓</span>Savings Plans
                                    </span>
                                    <span className="v-fin-delta">-$5.4k</span>
                                 </div>
                                 <div className="v-fin-action-row">
                                    <span className="v-fin-action-left">
                                       <span className="v-fin-check">✓</span>Idle EBS Cleanup
                                    </span>
                                    <span className="v-fin-delta">-$3.2k</span>
                                 </div>
                              </div>
                           </div>
                        </div>

                        <div className="v-fin-footer">
                           <span className="v-fin-footer-left">
                              <span className="v-fin-dot"></span>
                              0 budget anomalies detected
                           </span>
                           <span className="v-fin-tag-score">96% tag compliance</span>
                        </div>
                     </div>
                  </div>

                  {/* 04 — Cloud Ops: Live Fleet & Efficiency Telemetry */}
                  <div className={`hero__visual-item ${currentSection.id === 'cloudops' ? 'active' : ''}`}>
                     <div className="viz-cloudops">
                        <div className="v-ops-rail" aria-hidden="true">
                           <div className="v-ops-rail-item active">
                              <CloudOpsIcon size={12} />
                           </div>
                           <div className="v-ops-rail-item">
                              <CloudArchIcon size={12} />
                           </div>
                           <div className="v-ops-rail-item">
                              <FinOpsIcon size={12} />
                           </div>
                        </div>

                        <div className="v-ops-main">
                           <div className="v-ops-header">
                              <span className="v-ops-title">Production · Global Fleet</span>
                              <span className="v-ops-badge">Healthy</span>
                           </div>

                           <div className="v-ops-metrics">
                              <div className="v-ops-card">
                                 <div className="v-ops-label">Utilization</div>
                                 <div className="v-ops-val">74%</div>
                                 <div className="v-ops-spark">
                                    <span style={{ height: '55%' }}></span>
                                    <span style={{ height: '72%' }}></span>
                                    <span style={{ height: '66%' }}></span>
                                    <span style={{ height: '84%' }}></span>
                                    <span style={{ height: '78%' }}></span>
                                    <span style={{ height: '74%' }}></span>
                                 </div>
                              </div>
                              <div className="v-ops-card">
                                 <div className="v-ops-label">P99 Latency</div>
                                 <div className="v-ops-val">28ms</div>
                                 <div className="v-ops-bar">
                                    <div className="v-ops-bar-fill"></div>
                                 </div>
                              </div>
                              <div className="v-ops-card">
                                 <div className="v-ops-label">Cost / Req</div>
                                 <div className="v-ops-val v-ops-val--emerald">-24%</div>
                                 <div className="v-ops-sub">Rightsized</div>
                              </div>
                           </div>

                           <div className="v-ops-map">
                              <div className="v-ops-grid"></div>
                              <span className="v-ops-autoscaler-pill">KARPENTER · AUTO</span>

                              <div className="v-ops-region v-ops-region--eu">
                                 <span className="v-ops-node-dot"></span>
                                 <span className="v-ops-region-tag">EU-W1</span>
                              </div>
                              <div className="v-ops-region v-ops-region--us">
                                 <span className="v-ops-node-dot"></span>
                                 <span className="v-ops-region-tag">US-E1</span>
                              </div>
                              <div className="v-ops-region v-ops-region--ap">
                                 <span className="v-ops-node-dot"></span>
                                 <span className="v-ops-region-tag">AP-S1</span>
                              </div>

                              <svg className="v-ops-traffic-svg" viewBox="0 0 506 96" preserveAspectRatio="none" aria-hidden="true">
                                 <path className="v-ops-traffic-path" d="M 70 30 Q 150 76 220 62 T 374 36" />
                              </svg>
                           </div>

                           <div className="v-ops-log">
                              <span className="v-ops-log-left">
                                 <span className="v-ops-log-dot"></span>
                                 Consolidated 4 idle nodes
                              </span>
                              <span className="v-ops-log-saved">-$18/hr</span>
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
