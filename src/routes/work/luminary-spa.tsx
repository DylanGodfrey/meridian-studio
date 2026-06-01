import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/work/luminary-spa')({
  component: LuminarySpa,
})

function LuminarySpa() {
  return (
    <article className="case-study">

      <div className="cs-hero">
        <div className="cs-hero-inner">
          <Link to="/" hash="work" className="cs-back">← Back to work</Link>
          <div className="cs-tags">
            <span className="cs-tag">Campaign</span>
            <span className="cs-tag">Social &amp; Content</span>
          </div>
          <h1 className="cs-title">Luminary Spa</h1>
          <p className="cs-subtitle">A seasonal campaign that turned their quietest month into their best one.</p>
        </div>
        <img
          src="https://placehold.co/1400x600/9a9596/f7f7f7?text=Luminary+Spa"
          alt="Luminary Spa campaign visuals"
          className="cs-hero-img"
        />
      </div>

      <div className="cs-body">

        <aside className="cs-sidebar">
          <div className="cs-meta-block">
            <div className="cs-meta-label">Client</div>
            <div className="cs-meta-value">Luminary Spa</div>
          </div>
          <div className="cs-meta-block">
            <div className="cs-meta-label">Services</div>
            <div className="cs-meta-value">Campaign concept, art direction, social content suite, email design</div>
          </div>
          <div className="cs-meta-block">
            <div className="cs-meta-label">Timeline</div>
            <div className="cs-meta-value">4 weeks</div>
          </div>
        </aside>

        <div className="cs-content">

          <section className="cs-section">
            <h2>The brief</h2>
            <p>Luminary had the same problem most wellness businesses face in January: everyone makes resolutions, but nobody actually books anything until February or March. They'd watched three years of slow Januarys come and go. This time they wanted to do something about it.</p>
            <p>They came to us in late November with a four-week window and a clear ask — build a campaign that actually moves bookings, not just impressions.</p>
          </section>

          <img
            src="https://placehold.co/900x500/ececec/4a4344?text=Campaign+Direction+%26+Moodboard"
            alt="Campaign creative direction and moodboard"
            className="cs-img"
          />

          <section className="cs-section">
            <h2>The concept</h2>
            <p>Most spa campaigns in January lean hard on "new year, new you" — which is exactly the kind of messaging people have learned to scroll past. We went sideways. The campaign, which we called <em>Still Season</em>, leaned into the idea that January is actually the right time to slow down, not speed up.</p>
            <p>The art direction followed: long shadows, muted tones, candle-warmth. Nothing shouty. Copy that felt like something a person wrote, not something a brief produced.</p>
          </section>

          <div className="cs-img-pair">
            <img src="https://placehold.co/600x420/231f20/f7f7f7?text=Feed+Post+Suite" alt="Instagram feed post designs" className="cs-img" />
            <img src="https://placehold.co/600x420/f7f7f7/231f20?text=Stories+%26+Reels+Covers" alt="Instagram stories and reels covers" className="cs-img" />
          </div>

          <section className="cs-section">
            <h2>Execution</h2>
            <p>We delivered a full social content suite: nine feed posts, a set of story templates, reel cover frames, and a caption guide so their team could write in-campaign content without it feeling off-brand. The email campaign ran across three sends — a soft open, the main push, and a final week reminder.</p>
            <p>Everything was handed over in editable format. They ran the campaign themselves, with a short briefing call from us before launch.</p>
          </section>

          <img
            src="https://placehold.co/900x500/d0d0d0/231f20?text=Email+Campaign+Design"
            alt="Email campaign layouts"
            className="cs-img"
          />

          <section className="cs-section cs-results">
            <h2>The result</h2>
            <ul>
              <li>January bookings up 74% year-on-year</li>
              <li>Email open rate of 41% — well above their previous average of 22%</li>
              <li>The <em>Still Season</em> concept is now an annual campaign they run in-house</li>
            </ul>
          </section>

        </div>
      </div>

      <div className="cs-footer-nav">
        <Link to="/work/fieldstone-bakery" className="btn-ghost">← Previous project</Link>
        <Link to="/" hash="work" className="btn-primary">All projects →</Link>
      </div>

    </article>
  )
}
