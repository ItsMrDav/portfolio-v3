'use client';

import { 
  ArrowRightIcon, 
  EmailIcon, 
  LinkedInIcon, 
  GitHubIcon, 
  DownloadIcon 
} from '@/components/ui/Icons';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Contact() {
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal<HTMLDivElement>({
    threshold: 0.15,
  });
  const { ref: actionsRef, isVisible: actionsVisible } = useScrollReveal<HTMLDivElement>({
    threshold: 0.1,
  });

  return (
    <section id="contact" className="contact">
      <div className="contact__background">
        <div className="contact__grid-mask"></div>
        <div className="contact__glow contact__glow--1"></div>
        <div className="contact__glow contact__glow--2"></div>
      </div>

      <div className="contact__container">
        <div className="contact__panel">
          <div 
            ref={contentRef}
            className={`contact__content scroll-reveal scroll-reveal--fade-up ${contentVisible ? 'visible' : ''}`}
          >
            <span className="contact__label">Get In Touch</span>
            <h2 className="contact__title">
              Building Scalable Web <br className="hidden md:block" />
              Applications That <span className="contact__title-highlight">Users Love</span>
            </h2>
            <p className="contact__subtitle">
              I&apos;m currently seeking a full-time role. Feel free to reach out to discuss opportunities.
            </p>
            
            <div 
              ref={actionsRef}
              className={`contact__actions scroll-reveal-stagger ${actionsVisible ? 'visible' : ''}`}
            >
              <a href="mailto:hello@example.com" className="contact__link-card">
                <div className="contact__link-icon">
                  <EmailIcon size={24} />
                </div>
                <div className="contact__link-info">
                  <span className="contact__link-label">Drop me a line</span>
                  <span className="contact__link-value">Send Email</span>
                </div>
                <div className="contact__link-arrow">
                  <ArrowRightIcon size={20} />
                </div>
              </a>

              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="contact__link-card"
              >
                <div className="contact__link-icon">
                  <LinkedInIcon size={24} />
                </div>
                <div className="contact__link-info">
                  <span className="contact__link-label">Let&apos;s connect</span>
                  <span className="contact__link-value">LinkedIn</span>
                </div>
                <div className="contact__link-arrow">
                  <ArrowRightIcon size={20} />
                </div>
              </a>

              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="contact__link-card"
              >
                <div className="contact__link-icon">
                  <GitHubIcon size={24} />
                </div>
                 <div className="contact__link-info">
                  <span className="contact__link-label">Check my code</span>
                  <span className="contact__link-value">GitHub</span>
                </div>
                <div className="contact__link-arrow">
                  <ArrowRightIcon size={20} />
                </div>
              </a>

              <a 
                href="/cv.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="contact__link-card"
              >
                <div className="contact__link-icon">
                  <DownloadIcon size={24} />
                </div>
                 <div className="contact__link-info">
                  <span className="contact__link-label">More about me</span>
                  <span className="contact__link-value">Download CV</span>
                </div>
                <div className="contact__link-arrow">
                  <ArrowRightIcon size={20} />
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
