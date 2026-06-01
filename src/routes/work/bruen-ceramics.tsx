import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/work/bruen-ceramics')({
  component: BruenCeramics,
})

function BruenCeramics() {
  return (
    <article className="case-study">

      <div className="cs-hero">
        <div className="cs-hero-inner">
          <Link to="/" hash="work" className="cs-back">← Back to work</Link>
          <div className="cs-tags">
            <span className="cs-tag">E-commerce</span>
            <span className="cs-tag">Content</span>
          </div>
          <h1 className="cs-title">Brüen Ceramics</h1>
          <p className="cs-subtitle">From Instagram DMs and market stalls to a shop that works while she sleeps.</p>
        </div>
        <img
          src="https://placehold.co/1400x600/3d5a45/f7f7f7?text=Brüen+Ceramics"
          alt="Brüen Ceramics online store"
          className="cs-hero-img"
        />
      </div>

      <div className="cs-body">

        <aside className="cs-sidebar">
          <div className="cs-meta-block">
            <div className="cs-meta-label">Client</div>
            <div className="cs-meta-value">Brüen Ceramics</div>
          </div>
          <div className="cs-meta-block">
            <div className="cs-meta-label">Services</div>
            <div className="cs-meta-value">E-commerce build, content direction, social templates</div>
          </div>
          <div className="cs-meta-block">
            <div className="cs-meta-label">Timeline</div>
            <div className="cs-meta-value">7 weeks</div>
          </div>
        </aside>

        <div className="cs-content">

          <section className="cs-section">
            <h2>The brief</h2>
            <p>Kira has been throwing pots in a converted barn outside the city for six years. Her work sells out at every market. Her Instagram followers had been asking where they could buy online for almost as long. The answer was always "DM me" — which worked, until it really didn't.</p>
            <p>She came to us with a clear goal: stop managing sales through her phone and start running a proper shop.</p>
          </section>

          <img
            src="https://placehold.co/900x500/ececec/4a4344?text=Studio+%26+Product+Direction"
            alt="Ceramics studio and product layout"
            className="cs-img"
          />

          <section className="cs-section">
            <h2>Letting the work lead</h2>
            <p>The temptation with a handmade product brand is to over-design — to surround the work with so much visual noise that the actual product gets lost. We went the other way. The store is spare, editorial, and fast. Large images, minimal text, nothing competing with the ceramics themselves.</p>
            <p>We worked with Kira on product photography direction — she did the shooting herself, with a brief from us covering light, surface, and composition. The results look nothing like a home studio shoot.</p>
          </section>

          <div className="cs-img-pair">
            <img src="https://placehold.co/600x420/d0d0d0/231f20?text=Product+Grid" alt="Online store product grid" className="cs-img" />
            <img src="https://placehold.co/600x420/231f20/f7f7f7?text=Product+Detail+Page" alt="Product detail page" className="cs-img" />
          </div>

          <section className="cs-section">
            <h2>Content that doesn't look like content</h2>
            <p>We designed a suite of Instagram templates — feed posts, stories, close-up product frames — that give her a consistent visual language without locking her into something that feels corporate. They're built in a way she can update herself, without touching the underlying design.</p>
            <p>The content strategy is simple: show the work, show the process, show the person behind it. That's what people are actually buying when they buy a handmade piece.</p>
          </section>

          <div className="cs-img-pair">
            <img src="https://placehold.co/600x420/d0d0d0/231f20?text=Social+Content+Suite+1" alt="Instagram social content" className="cs-img" />
            <img src="https://placehold.co/600x420/231f20/f7f7f7?text=Social+Content+Suite+2" alt="Reddit social content" className="cs-img" />    
          </div>

          <section className="cs-section cs-results">
            <h2>The result</h2>
            <ul>
              <li>Online revenue now accounts for 60% of total sales</li>
              <li>First product drop sold out within 48 hours of launch</li>
              <li>Instagram engagement up 3× with the new content templates</li>
            </ul>
          </section>

        </div>
      </div>

      <div className="cs-footer-nav">
        <Link to="/work/canopy-financial" className="btn-ghost">← Previous project</Link>
        <Link to="/work/fieldstone-bakery" className="btn-primary">Next project →</Link>
      </div>

    </article>
  )
}
