import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/work/fieldstone-bakery')({
  component: FieldstoneBakery,
})

function FieldstoneBakery() {
  return (
    <article className="case-study">

      <div className="cs-hero">
        <div className="cs-hero-inner">
          <Link to="/" hash="work" className="cs-back">← Back to work</Link>
          <div className="cs-tags">
            <span className="cs-tag">Brand Identity</span>
            <span className="cs-tag">Print &amp; Collateral</span>
          </div>
          <h1 className="cs-title">Fieldstone Bakery</h1>
          <p className="cs-subtitle">A brand launch for a neighbourhood bakery that was ready to stop being a best-kept secret.</p>
        </div>
        <img
          src="https://placehold.co/1400x600/c79a3a/231f20?text=Fieldstone+Bakery"
          alt="Fieldstone Bakery brand identity"
          className="cs-hero-img"
        />
      </div>

      <div className="cs-body">

        <aside className="cs-sidebar">
          <div className="cs-meta-block">
            <div className="cs-meta-label">Client</div>
            <div className="cs-meta-value">Fieldstone Bakery</div>
          </div>
          <div className="cs-meta-block">
            <div className="cs-meta-label">Services</div>
            <div className="cs-meta-value">Brand identity, packaging design, print collateral, signage specs</div>
          </div>
          <div className="cs-meta-block">
            <div className="cs-meta-label">Timeline</div>
            <div className="cs-meta-value">6 weeks</div>
          </div>
        </aside>

        <div className="cs-content">

          <section className="cs-section">
            <h2>The brief</h2>
            <p>Jamie and her brother had been baking out of a shared commercial kitchen for two years before they finally signed a lease on their own space. They were good at what they made — genuinely, quietly good. But they'd never had a brand. The name was on a chalkboard. The bags were plain kraft. The signage was a printed A4 sheet in a window.</p>
            <p>Opening day was twelve weeks out when they got in touch. We had six.</p>
          </section>

          <img
            src="https://placehold.co/900x500/ececec/4a4344?text=Brand+Concepts+%26+Moodboard"
            alt="Brand moodboard and initial concepts"
            className="cs-img"
          />

          <section className="cs-section">
            <h2>Building the identity</h2>
            <p>The name Fieldstone already had something — it felt grounded, a bit rough, honest. We built toward that rather than away from it. The logotype uses a slightly condensed serif with hand-drawn texture applied to the wordmark; it reads as crafted without veering into the "artisan" cliché that every third café has adopted.</p>
            <p>The palette is warm but not saccharine: an aged cream, a deep forest tone, and a single warm gold used sparingly. It photographs well in natural light, which matters when your best marketing is someone posting their morning pastry.</p>
          </section>

          <div className="cs-img-pair">
            <img src="https://placehold.co/600x420/f7f7f7/231f20?text=Logo+%26+Wordmark" alt="Fieldstone logo and wordmark" className="cs-img" />
            <img src="https://placehold.co/600x420/c79a3a/231f20?text=Colour+Palette" alt="Brand colour palette" className="cs-img" />
          </div>

          <section className="cs-section">
            <h2>Print &amp; packaging</h2>
            <p>We designed across the full range of physical touchpoints: bakery bags (two sizes), pastry boxes, a kraft sticker sheet for sealing, menu cards, and a small signage system for inside the shop. Everything was delivered as print-ready files with production notes — they took it straight to their printer.</p>
            <p>The packaging in particular came out well. Customers started photographing their bags before they'd even opened them.</p>
          </section>

          <img
            src="https://placehold.co/900x560/231f20/f7f7f7?text=Packaging+%26+Print+Collateral"
            alt="Fieldstone packaging and print collateral laid out"
            className="cs-img"
          />

          <section className="cs-section cs-results">
            <h2>The result</h2>
            <ul>
              <li>Opened on schedule with a complete, cohesive brand across every touchpoint</li>
              <li>Packaging regularly featured in customer social posts — organic reach the owners didn't have to manufacture</li>
              <li>A second location is now in planning, with the brand system ready to scale</li>
            </ul>
          </section>

        </div>
      </div>

      <div className="cs-footer-nav">
        <Link to="/work/bruen-ceramics" className="btn-ghost">← Previous project</Link>
        <Link to="/work/luminary-spa" className="btn-primary">Next project →</Link>
      </div>

    </article>
  )
}
