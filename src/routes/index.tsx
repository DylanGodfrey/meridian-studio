import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect } from 'react'

export const Route = createFileRoute('/')({
  component: Home,
})


function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      observer.disconnect();
      document.body.removeChild(script);
    };
  }, []);

  return (
    <>
    
    <section>
  <div className="hero">

    {/* Gold semi-circle — blurry, bottom-centred */}
    <div className="hero-semicircle" aria-hidden="true" />

    {/* Hero content — centered, z-index above sun */}
    <div className="hero-content fade-up">
      <h1>We are Meridian <br/><span className="hero-mark">◒</span><br/>a boutique design studio</h1>
      <p className="hero-body">Helping businesses build identities, websites, and campaigns that resonate and convert.</p>
      <a href="#contact" className="btn-gold">Book a free discovery call</a>
    </div>

  </div>
</section>

<div className="logos-strip">
  <div className="logos-inner">
    <span className="logos-label">Trusted by</span>
    <span className="logo-name">Canopy</span>
    <span className="logo-name">Brüen</span>
    <span className="logo-name">Fieldstone</span>
    <span className="logo-name">Arden &amp; Co.</span>
    <span className="logo-name">Luminary</span>
    <span className="logo-name">Waverly</span>
  </div>
</div>

<section id="services">
  <div className="section">
    <p className="section-tag fade-up">What we do</p>
    <h2 className="section-heading fade-up">Design <em>Expertise.</em></h2>
    <p className="section-sub fade-up">We keep our focus tight so every client gets our full attention.</p>

    {/* ── Desktop: circle with triangle-arranged dots ── */}
    <div className="svc-shape-outer fade-up" aria-hidden="false">
      <div className="svc-shape-wrap">

        {/* Circle — SVG preserves aspect ratio so the stroke stays round */}
        <svg className="svc-shape-svg" viewBox="0 0 1000 520"
          preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
          <circle cx="500" cy="240" r="165" fill="none" stroke="var(--cream-dark)" strokeWidth="1.5"/>
        </svg>

        {/* Gold dots on circle at t=150°, 30°, 270° — downward triangle */}
        <span className="svc-dot" style={{ left: '35.7%', top: '30.3%' }} />
        <span className="svc-dot" style={{ left: '64.3%', top: '30.3%' }} />
        <span className="svc-dot" style={{ left: '50%',   top: '77.9%' }} />

        {/* 01 — left of top-left dot */}
        <div className="svc-label svc-label--left">
          <div className="svc-num">01</div>
          <div className="svc-name">Brand Identity</div>
          <div className="svc-desc">Logo systems, visual language, typography, and brand guidelines that give your business a presence people remember and trust.</div>
        </div>

        {/* 02 — right of top-right dot */}
        <div className="svc-label svc-label--right">
          <div className="svc-num">02</div>
          <div className="svc-name">Web Design &amp; Dev</div>
          <div className="svc-desc">Fast, accessible, conversion-focused websites built to look great, rank well, and turn visitors into enquiries from day one.</div>
        </div>

        {/* 03 — below bottom dot */}
        <div className="svc-label svc-label--bottom">
          <div className="svc-num">03</div>
          <div className="svc-name">Social &amp; Content</div>
          <div className="svc-desc">Templates, campaign visuals, and content strategy for Instagram, LinkedIn, and beyond — content that actually stops the scroll.</div>
        </div>

      </div>
    </div>

    {/* ── Mobile: simple stacked list ── */}
    <div className="svc-mobile-list stagger">
      <div className="svc-mobile-item fade-up">
        <span className="svc-num">01</span>
        <div>
          <div className="svc-name">Brand Identity</div>
          <div className="svc-desc">Logo systems, visual language, typography, and brand guidelines that give your business a presence people remember and trust.</div>
        </div>
      </div>
      <div className="svc-mobile-item fade-up">
        <span className="svc-num">02</span>
        <div>
          <div className="svc-name">Web Design &amp; Dev</div>
          <div className="svc-desc">Fast, accessible, conversion-focused websites built to look great, rank well, and turn visitors into enquiries from day one.</div>
        </div>
      </div>
      <div className="svc-mobile-item fade-up">
        <span className="svc-num">03</span>
        <div>
          <div className="svc-name">Social &amp; Content</div>
          <div className="svc-desc">Templates, campaign visuals, and content strategy for Instagram, LinkedIn, and beyond — content that actually stops the scroll.</div>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="process">
  <div className="process-section">
    <div className="process-inner">

      <div className="process-header">
        <svg
          className="process-sun"
          viewBox="0 0 60 60"
          fill="var(--gold)"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle cx="30" cy="30" r="9" stroke="var(--gold)" strokeWidth="1.2"/>
          {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => (
            <line key={deg} x1="30" y1="6" x2="30" y2="15"
              stroke="var(--gold)" strokeWidth="1.2" strokeLinecap="round"
              transform={`rotate(${deg}, 30, 30)`}
            />
          ))}
        </svg>

        <div className="process-header-text">
          <p className="section-tag fade-up">How we work</p>
          <h2 className="process-heading fade-up"><em>Consistent</em> process</h2>
          <p className="process-note fade-up">So you can move with clarity.</p>
        </div>
      </div>

      <div className="process-timeline">
        {/* curved line — path only, vectorEffect keeps stroke width consistent */}
        <div className="process-arc-container" aria-hidden="true">
          <svg viewBox="0 0 1200 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" className="process-arc-svg">
            <path d="M0,85 Q600,15 1200,85" fill="none" stroke="var(--cream-dark)" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/>
          </svg>
          {/* dots positioned at t=1/8, 3/8, 5/8, 7/8 along the bezier — centers at 12.5/37.5/62.5/87.5% */}
          <span className="process-arc-dot" style={{ left: '12.5%', top: '64px' }} />
          <span className="process-arc-dot" style={{ left: '37.5%', top: '45px' }} />
          <span className="process-arc-dot" style={{ left: '62.5%', top: '45px' }} />
          <span className="process-arc-dot" style={{ left: '87.5%', top: '64px' }} />
        </div>

        <div className="process-steps-grid stagger">
          <div className="process-step fade-up">
            <div className="process-step-num">01</div>
            <div className="process-step-name">Discovery</div>
            <div className="process-step-desc">A free 30-minute call to understand your goals, your audience, and where things currently stand.</div>
          </div>
          <div className="process-step fade-up">
            <div className="process-step-num">02</div>
            <div className="process-step-name">Strategy</div>
            <div className="process-step-desc">We build a creative brief together — scope, timeline, deliverables — agreed before any work begins.</div>
          </div>
          <div className="process-step fade-up">
            <div className="process-step-num">03</div>
            <div className="process-step-name">Creation</div>
            <div className="process-step-desc">Two structured revision rounds to shape and refine the work until it's exactly right.</div>
          </div>
          <div className="process-step fade-up">
            <div className="process-step-num">04</div>
            <div className="process-step-name">Launch</div>
            <div className="process-step-desc">Full handoff with source files, brand guides, and 30 days of post-launch support included.</div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>


<section id="work">
  <div className="section">
    <p className="section-tag fade-up">Portfolio</p>
    <h2 className="section-heading fade-up">Recent <em>work.</em></h2>
    <p className="section-sub fade-up">A selection of projects across branding, web, and campaign design.</p>

    {/* ── Desktop: square with corner dots directing to each work ── */}
    <div className="work-shape-outer fade-up">
      <div className="work-shape-wrap">

        {/* Square outline */}
        <svg className="work-shape-svg" viewBox="0 0 1000 620"
          preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
          <rect x="370" y="180" width="260" height="260"
            fill="none" stroke="var(--cream-dark)" strokeWidth="1.5"/>
        </svg>

        {/* Gold dots — one at each corner of the square */}
        <span className="work-dot" style={{ left: '37%', top: '29%' }} />
        <span className="work-dot" style={{ left: '63%', top: '29%' }} />
        <span className="work-dot" style={{ left: '37%', top: '71%' }} />
        <span className="work-dot" style={{ left: '63%', top: '71%' }} />

        {/* Top-left: Canopy Financial */}
        <Link to="/work/canopy-financial" className="work-label work-label--tl">
          <div className="work-label-cat">Brand Identity · Web</div>
          <div className="work-label-title">Canopy Financial</div>
          <div className="work-label-sub">Full Rebrand</div>
          <div className="work-label-link">View case study →</div>
        </Link>

        {/* Top-right: Brüen Ceramics */}
        <Link to="/work/bruen-ceramics" className="work-label work-label--tr">
          <div className="work-label-cat">E-commerce · Content</div>
          <div className="work-label-title">Brüen Ceramics</div>
          <div className="work-label-sub">Online Store</div>
          <div className="work-label-link">View case study →</div>
        </Link>

        {/* Bottom-left: Fieldstone Bakery */}
        <Link to="/work/fieldstone-bakery" className="work-label work-label--bl">
          <div className="work-label-cat">Brand Identity · Print</div>
          <div className="work-label-title">Fieldstone Bakery</div>
          <div className="work-label-sub">Brand Launch</div>
          <div className="work-label-link">View case study →</div>
        </Link>

        {/* Bottom-right: Luminary Spa */}
        <Link to="/work/luminary-spa" className="work-label work-label--br">
          <div className="work-label-cat">Campaign · Social</div>
          <div className="work-label-title">Luminary Spa</div>
          <div className="work-label-sub">Seasonal Campaign</div>
          <div className="work-label-link">View case study →</div>
        </Link>

      </div>
    </div>

    {/* ── Mobile: stacked list ── */}
    <div className="work-mobile-list stagger">
      <Link to="/work/canopy-financial" className="work-mobile-item fade-up">
        <div className="work-label-cat">Brand Identity · Web</div>
        <div className="work-label-title">Canopy Financial — Full Rebrand</div>
        <div className="work-label-link">View case study →</div>
      </Link>
      <Link to="/work/bruen-ceramics" className="work-mobile-item fade-up">
        <div className="work-label-cat">E-commerce · Content</div>
        <div className="work-label-title">Brüen Ceramics — Online Store</div>
        <div className="work-label-link">View case study →</div>
      </Link>
      <Link to="/work/fieldstone-bakery" className="work-mobile-item fade-up">
        <div className="work-label-cat">Brand Identity · Print</div>
        <div className="work-label-title">Fieldstone Bakery — Brand Launch</div>
        <div className="work-label-link">View case study →</div>
      </Link>
      <Link to="/work/luminary-spa" className="work-mobile-item fade-up">
        <div className="work-label-cat">Campaign · Social</div>
        <div className="work-label-title">Luminary Spa — Seasonal Campaign</div>
        <div className="work-label-link">View case study →</div>
      </Link>
    </div>
  </div>
</section>


<div className="testimonials-section">
  <div className="testimonials-inner">
    <p className="section-tag fade-up">Client stories</p>
    <h2 className="section-heading fade-up">What our clients <em>say.</em></h2>
    {/* Sine wave — peaks align with col 1 & 3 centres, trough with col 2 */}
    <div className="testi-wave-wrap" aria-hidden="true">
      <svg className="testi-wave-svg" viewBox="0 0 1200 80"
        preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M0,40 C146,12 254,12 400,40 C546,68 654,68 800,40 C946,12 1054,12 1200,40"
          fill="none" stroke="var(--cream-dark)" strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className="testi-wave-dot" style={{ left: '16.67%', top: '19px' }} />
      <span className="testi-wave-dot" style={{ left: '50%',    top: '61px' }} />
      <span className="testi-wave-dot" style={{ left: '83.33%', top: '19px' }} />
    </div>

    <div className="testi-grid stagger">
      <div className="testi-card fade-up">
        <div className="testi-stars">★★★★★</div>
        <p className="testi-quote">"Meridian didn't just redesign our logo — they transformed how we talk about ourselves. Enquiries have doubled since the new brand launched."</p>
        <div className="testi-author">
          <div className="testi-avatar av-1">SL</div>
          <div>
            <div className="testi-name">Sara Lim</div>
            <div className="testi-role">Founder, Canopy Financial</div>
          </div>
        </div>
      </div>
      <div className="testi-card fade-up">
        <div className="testi-stars">★★★★★</div>
        <p className="testi-quote">"The process was so clear and collaborative. We always knew where things stood. And the final website — it's genuinely better than anything I imagined."</p>
        <div className="testi-author">
          <div className="testi-avatar av-2">TM</div>
          <div>
            <div className="testi-name">Tom Mercer</div>
            <div className="testi-role">Owner, Brüen Ceramics</div>
          </div>
        </div>
      </div>
      <div className="testi-card fade-up">
        <div className="testi-stars">★★★★★</div>
        <p className="testi-quote">"Worth every penny. We went from looking like a hobby to looking like a proper brand. Customers literally comment on our packaging now."</p>
        <div className="testi-author">
          <div className="testi-avatar av-3">JK</div>
          <div>
            <div className="testi-name">Jamie Kim</div>
            <div className="testi-role">Co-founder, Fieldstone Bakery</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>


<section id="pricing">
  <div className="section">
    <p className="section-tag fade-up">Investment</p>
    <h2 className="section-heading fade-up">Transparent<em> pricing.</em></h2>
    <p className="section-sub fade-up">Flat project fees. No hourly surprises. Scope is agreed before any work begins.</p>

    <div className="pricing-grid stagger">
      <div className="pricing-card fade-up">
        <div className="pricing-tier">Starter</div>
        <div className="pricing-price">$1,800</div>
        <div className="pricing-period">one-time project fee</div>
        <div className="pricing-divider"></div>
        <ul className="pricing-features">
          <li>Logo design (3 concepts)</li>
          <li>Brand colour palette</li>
          <li>2 typeface recommendations</li>
          <li>Brand usage guidelines (PDF)</li>
          <li>All source files (AI, SVG, PNG)</li>
          <li>2 rounds of revisions</li>
        </ul>
        <a href="#contact" className="pricing-btn pricing-btn-outline">Get started</a>
      </div>

      <div className="pricing-card featured fade-up">
        <div className="featured-badge">Most popular</div>
        <div className="pricing-tier">Studio</div>
        <div className="pricing-price">$4,500</div>
        <div className="pricing-period">one-time project fee</div>
        <div className="pricing-divider"></div>
        <ul className="pricing-features">
          <li>Everything in Starter</li>
          <li>5-page website design &amp; build</li>
          <li>Mobile-optimised &amp; SEO-ready</li>
          <li>Contact / booking form</li>
          <li>Brand voice &amp; key copy</li>
          <li>3 rounds of revisions</li>
          <li>30-day post-launch support</li>
        </ul>
        <a href="#contact" className="pricing-btn pricing-btn-fill">Get started</a>
      </div>

      <div className="pricing-card fade-up">
        <div className="pricing-tier">Growth</div>
        <div className="pricing-price">Custom</div>
        <div className="pricing-period">tailored to your needs</div>
        <div className="pricing-divider"></div>
        <ul className="pricing-features">
          <li>Everything in Studio</li>
          <li>Ongoing monthly retainer</li>
          <li>Social content creation</li>
          <li>Email campaign design</li>
          <li>Quarterly brand refresh</li>
          <li>Dedicated Slack channel</li>
          <li>Priority turnaround</li>
        </ul>
        <a href="#contact" className="pricing-btn pricing-btn-outline">Let's talk</a>
      </div>
    </div>
  </div>
</section>

<section id="contact">
  <div className="cta-section">
    <div className="cta-box">
      <div className="cta-bg-shape"></div>
      <div>
        <p>Let's work together</p>
        <h2 className="cta-heading">Get a website design that <br/><em>drives results</em></h2>
        <p className="cta-sub">Schedule your free discovery call to learn how we can help get your designs over the horizon line.</p>
      </div>
      <div
        className="calendly-inline-widget"
        data-url="https://calendly.com/dylan-godfrey962/1-on-1-meeting-clone-clone"
        style={{ minWidth: '300px', height: '500px' }}
      />
    </div>
  </div>
</section>


<footer>
  <div className="footer-inner">
    <a href="#" className="footer-logo">Meridian<span>.</span></a>
    <p className="footer-copy">© 2025 Meridian Studio. All rights reserved.</p>
    <ul className="footer-links">
      <li><a href="#">Instagram</a></li>
      <li><a href="#">LinkedIn</a></li>
      <li><a href="#">Privacy</a></li>
    </ul>
  </div>
</footer>

</>
  )
}
