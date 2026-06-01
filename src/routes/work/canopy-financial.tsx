import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/work/canopy-financial')({
  component: CanopyFinancial,
})

function CanopyFinancial() {
  return (
    <article className="case-study">

      <div className="cs-hero">
        <div className="cs-hero-inner">
          <Link to="/" hash="work" className="cs-back">← Back to work</Link>
          <div className="cs-tags">
            <span className="cs-tag">Brand Identity</span>
            <span className="cs-tag">Web Design &amp; Dev</span>
          </div>
          <h1 className="cs-title">Canopy Financial</h1>
          <p className="cs-subtitle">A twelve-year-old identity, finally brought up to the standard of the firm behind it.</p>
        </div>
        <img
          src="https://placehold.co/1400x600/231f20/f7f7f7?text=Canopy+Financial"
          alt="Canopy Financial brand overview"
          className="cs-hero-img"
        />
      </div>

      <div className="cs-body">

        <aside className="cs-sidebar">
          <div className="cs-meta-block">
            <div className="cs-meta-label">Client</div>
            <div className="cs-meta-value">Canopy Financial Advisory</div>
          </div>
          <div className="cs-meta-block">
            <div className="cs-meta-label">Services</div>
            <div className="cs-meta-value">Brand identity, brand guidelines, 8-page website</div>
          </div>
          <div className="cs-meta-block">
            <div className="cs-meta-label">Timeline</div>
            <div className="cs-meta-value">10 weeks</div>
          </div>
        </aside>

        <div className="cs-content">

          <section className="cs-section">
            <h2>The brief</h2>
            <p>Canopy had been operating on the same visual identity for over a decade. The logo was dated, the website broke on mobile, and their printed materials didn't reflect the quality of the advice they were actually delivering. Their clients trusted them deeply — but a first-time visitor would never know it.</p>
            <p>What they needed wasn't a trend-chasing redesign. They needed something that felt like them, done properly.</p>
          </section>

          <img
            src="https://placehold.co/900x500/ececec/4a4344?text=Brand+Discovery+Workshop"
            alt="Brand discovery workshop notes"
            className="cs-img"
          />

          <section className="cs-section">
            <h2>Finding the thread</h2>
            <p>We started with a brand audit — a series of conversations with the Canopy team and a handful of their longest-standing clients. The word that came up again and again was <em>clarity</em>. Not performance, not growth, not wealth. Clarity. The feeling that someone finally made sense of things for them.</p>
            <p>That became the foundation everything else was built on.</p>
          </section>

          <section className="cs-section">
            <h2>Brand identity</h2>
            <p>The old logo leaned on the usual financial clichés — navy, gold, a vaguely upward-pointing shape. We moved away from all of that. The new mark is a clean wordmark with a custom-drawn letterform; the palette shifted to a warm near-black with a single restrained accent. It reads as considered rather than corporate.</p>
            <p>Alongside the logo we delivered a full type system, a colour palette with accessible contrast ratios throughout, and a brand guidelines document the team actually uses day-to-day.</p>
          </section>

          <div className="cs-img-pair">
            <img src="https://placehold.co/600x420/231f20/f7f7f7?text=New+Wordmark" alt="New Canopy wordmark" className="cs-img" />
            <img src="https://placehold.co/600x420/f7f7f7/231f20?text=Colour+%26+Type+System" alt="Colour and type system" className="cs-img" />
          </div>

          <section className="cs-section">
            <h2>Website</h2>
            <p>The new site is eight pages built around one goal: getting a prospective client from landing to enquiry without friction. Every page has a clear job to do. The services page answers the questions people arrive with. The about page earns the trust that makes them reach out.</p>
            <p>It's mobile-first, passes Core Web Vitals, and doesn't rely on a single stock photo.</p>
          </section>

          <img
            src="https://placehold.co/900x560/d0d0d0/231f20?text=Website+Screens"
            alt="Canopy Financial website across devices"
            className="cs-img"
          />

          <section className="cs-section cs-results">
            <h2>The result</h2>
            <ul>
              <li>Enquiry volume doubled in the first quarter after launch</li>
              <li>Avg. time on site increased by 2.4 minutes</li>
              <li>The team now has brand materials they're genuinely proud to hand over</li>
            </ul>
          </section>

        </div>
      </div>

      <div className="cs-footer-nav">
        <Link to="/" hash="work" className="btn-ghost">← All projects</Link>
        <Link to="/work/bruen-ceramics" className="btn-primary">Next project →</Link>
      </div>

    </article>
  )
}
