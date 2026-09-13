"use client";
import { ArrowUpRightIcon } from "@phosphor-icons/react"
import { useState, useEffect, useRef } from "react";

const MENU = [
  { name: "Espresso Noir", desc: "Double shot, dark roast, served black", price: "$4.50", tag: "Signature" },
  { name: "Honey Oat Latte", desc: "Oat milk, espresso, raw honey, cinnamon dust", price: "$6.00", tag: "Popular" },
  { name: "Cold Brew Float", desc: "18-hour cold brew, vanilla cream, served tall", price: "$6.50", tag: "Cold" },
  { name: "Cardamom Cappuccino", desc: "House blend, steamed milk, ground cardamom", price: "$5.50", tag: "Hot" },
  { name: "Matcha Cloud", desc: "Ceremonial matcha, coconut milk, light foam", price: "$6.00", tag: "Cold" },
  { name: "Almond Croissant", desc: "Twice-baked, frangipane filled, powdered sugar", price: "$5.00", tag: "Food" },
];

const PHOTOS = {
  hero: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=80",
  bento1: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
  bento2: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80",
  bento3: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&q=80",
  blob1: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=700&q=80",
  blob2: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=700&q=80",
  gallery1: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=80",
  gallery2: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  gallery3: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80",
  gallery4: "https://images.unsplash.com/photo-1513267048331-5611cad62e41?w=600&q=80",
};

export default function CafeLandingV2() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const observerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.dataset.animate]));
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll("[data-animate]").forEach((el) => observerRef.current.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const isVisible = (id) => visibleSections.has(id);
  const year = new Date().getFullYear();

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#F5F0E8", color: "#2C1810", overflowX: "hidden" }}>

      {/* Mobile Nav */}
      <div className={`mobile-nav ${mobileOpen ? "open" : ""}`}>
        <button className="mobile-close" onClick={() => setMobileOpen(false)}>✕</button>
        {["menu", "about", "gallery", "contact"].map(id => (
          <a key={id} onClick={() => scrollTo(id)} style={{ textTransform: "capitalize" }}>{id}</a>
        ))}
        <button className="btn-cream" style={{ marginTop: 8 }} onClick={() => scrollTo("contact")}>Reserve a Table</button>
      </div>

      {/* Nav */}
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          Kaf<span>é</span>
        </div>
        <ul className="nav-links">
          {[["menu", "Menu"], ["about", "About"], ["gallery", "Gallery"], ["contact", "Contact"]].map(([id, label]) => (
            <li key={id}><a onClick={() => scrollTo(id)}>{label}</a></li>
          ))}
        </ul>
        <button className="nav-btn" onClick={() => scrollTo("contact")}>Reserve a Table</button>
        <button className="hamburger" onClick={() => setMobileOpen(true)}>
          <span /><span /><span />
        </button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-img">
          <img src={PHOTOS.hero} alt="Café interior with warm lighting" />
        </div>
        <div className="hero-content">
          <p className="hero-eyebrow">Specialty Coffee · Est. 2018</p>
          <h1 className="hero-title">
            Every cup<br />tells a <em>story</em>
          </h1>
          <p className="hero-sub">
            Slow coffee, honest food, and a corner of the world that asks nothing of you but your presence.
          </p>
          <div className="hero-actions">
            <button className="btn-cream flex gap-2 items-center" onClick={() => scrollTo("menu")}>View Our Menu <ArrowUpRightIcon size={16} /></button>
            <button className="btn-outline flex gap-2 items-center" onClick={() => scrollTo("contact")}>Reserve a Table <ArrowUpRightIcon size={16} /></button>
          </div>
        </div>
        <div className="hero-scroll">
          <div className="scroll-dot" />
          <span>Scroll</span>
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="trust-bar">
        {["Single Origin Beans", "Baked Fresh Daily", "Est. 2018", "123 Main St, Anytown", "Open 7 Days"].map(t => (
          <div className="trust-item" key={t}>
            <div className="trust-dot" />
            <span>{t}</span>
          </div>
        ))}
      </div>

      {/* BENTO SECTION */}
      <section className="bento-section" id="about">
        <div className="bento-header" data-animate="bento-header">
          <p className="section-eyebrow">Why Kafé</p>
          <h2 className={`section-title fade-up ${isVisible("bento-header") ? "visible" : ""}`}>
            More than coffee.<br /><em>A ritual.</em>
          </h2>
        </div>
        <div className="bento-grid" data-animate="bento-grid">
          <div className="bento-card">
            <div className="bento-card-img"><img src={PHOTOS.bento1} alt="Barista crafting coffee" /></div>
            <div className="bento-card-overlay" />
            <div className="bento-card-content">
              <p className="bento-card-tag">Our Craft</p>
              <h3 className="bento-card-title">Hand-crafted with intention</h3>
              <button className="bento-card-cta" onClick={() => scrollTo("menu")}>See Menu</button>
            </div>
          </div>
          <div className="bento-card">
            <div className="bento-card-img"><img src={PHOTOS.bento2} alt="Coffee close up" /></div>
            <div className="bento-card-overlay" />
            <div className="bento-card-content">
              <p className="bento-card-tag">Order Online</p>
              <h3 className="bento-card-title">Pick up or dine in</h3>
            </div>
          </div>
          <div className="bento-info-card">
            <div className="bento-info-num">50%</div>
            <div className="bento-info-label">Off your first online order</div>
            <div style={{ fontSize: 11, color: "#C17F3E", letterSpacing: "0.15em", marginTop: 4 }}>CODE: KAFÉ</div>
          </div>
          <div className="bento-info-card" style={{ background: "#C17F3E" }}>
            <div className="bento-info-num" style={{ color: "#FAF7F2" }}>12+</div>
            <div className="bento-info-label" style={{ color: "rgba(250,247,242,0.7)" }}>Single origin farms</div>
          </div>
          <div className="bento-card">
            <div className="bento-card-img"><img src={PHOTOS.bento3} alt="Café interior" /></div>
            <div className="bento-card-overlay" />
            <div className="bento-card-content">
              <p className="bento-card-tag">Our Space</p>
              <h3 className="bento-card-title">A corner made for you</h3>
            </div>
          </div>
        </div>
      </section>

      {/* BLOB / ABOUT SECTION */}
      <section className="blob-section">
        <div className="blob-bg-circle" />
        <div className="blob-grid">
          <div className="blob-images">
            <div className="blob-img-main">
              <img src={PHOTOS.blob1} alt="Coffee being poured" />
            </div>
            <div className="blob-img-secondary">
              <img src={PHOTOS.blob2} alt="Latte art" />
            </div>
            <div className="blob-badge">
              <div className="blob-badge-text">Best<br />In<br />Town</div>
            </div>
          </div>
          <div className="blob-content" data-animate="blob-content">
            <p className="section-eyebrow">Our Story</p>
            <h2 className={`section-title fade-up ${isVisible("blob-content") ? "visible" : ""}`}>
              Fueling your day,<br /><em>one cup at a time</em>
            </h2>
            <p className={`blob-body fade-up-delay ${isVisible("blob-content") ? "visible" : ""}`}>
              Kafé started with a simple idea: what if your local coffee shop actually knew your name? We source directly from farms, roast in small batches, and bake everything fresh each morning. No shortcuts, no compromise.
            </p>
            <div className="blob-features">
              {["Direct trade with 12 farm partners", "Roasted in-house every Tuesday", "Seasonal menu, always evolving", "Pastries baked on-site from 6am"].map(f => (
                <div className="blob-feature" key={f}>
                  <div className="blob-feature-dot" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
            <button className="btn-cream" style={{ background: "#2C1810", color: "#FAF7F2", marginTop: 8, alignSelf: "flex-start", padding: "13px 32px" }}
              onClick={() => scrollTo("contact")}>
              Get in Touch
            </button>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section className="menu-section" id="menu">
        <p className="section-eyebrow">What We Serve</p>
        <h2 className="section-title">Simple things,<br /><em>done right</em></h2>
        <div className="menu-grid">
          {MENU.map((item) => (
            <div className="menu-item" key={item.name}>
              <div className="menu-item-left">
                <p className="menu-tag">{item.tag}</p>
                <h3 className="menu-name">{item.name}</h3>
                <p className="menu-desc">{item.desc}</p>
              </div>
              <div className="menu-price">{item.price}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 40, textAlign: "center" }}>
          <button className="btn-cream" style={{ background: "#2C1810", color: "#FAF7F2", padding: "14px 40px" }}>
            View Full Menu
          </button>
        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery-section" id="gallery">
        <p className="section-eyebrow">Our Gallery</p>
        <h2 className="section-title">Moments at <em>Kafé</em></h2>
        <div className="gallery-grid">
          {[PHOTOS.gallery1, PHOTOS.gallery2, PHOTOS.gallery3, PHOTOS.gallery4, PHOTOS.bento2].map((src, i) => (
            <div className="gallery-cell" key={i}>
              <img src={src} alt={`Gallery image ${i + 1}`} />
            </div>
          ))}
        </div>
      </section>

      {/* DARK CONTACT SECTION */}
      <section className="dark-section" id="contact">
        <div className="dark-grid">
          <div className="dark-content">
            <p className="section-eyebrow" style={{ color: "#C17F3E" }}>Get in Touch</p>
            <h2 className="dark-title">Come find us.<br /><em>We saved you a seat.</em></h2>
            <p className="dark-body">
              Whether you're booking a table, asking about our beans, or just want to say hello — we'd love to hear from you.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 32, marginTop: 8 }}>
              <div className="contact-info-block">
                <span className="contact-label">Address</span>
                <span className="contact-val">14 Stillwater Lane, East Quarter<br />Tripoli, Libya</span>
              </div>
              <div className="contact-info-block">
                <span className="contact-label">Hours</span>
                <div className="hours-list">
                  {[["Mon – Fri", "7:00 – 18:00"], ["Saturday", "8:00 – 17:00"], ["Sunday", "9:00 – 15:00"]].map(([d, t]) => (
                    <div className="hours-row" key={d}>
                      <span className="hours-day">{d}</span>
                      <span className="hours-time">{t}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="contact-info-block">
                <span className="contact-label">Contact</span>
                <span className="contact-val">hello@kafecoffee.com<br />+218 91 000 0000</span>
              </div>
            </div>
          </div>
          <form className="contact-form-dark" onSubmit={e => e.preventDefault()}>
            <p style={{ color: "rgba(232,220,200,0.5)", fontSize: 13, letterSpacing: "0.05em" }}>
              Send us a message or reservation request
            </p>
            <div className="form-row">
              <input className="input-dark" placeholder="Your name" />
              <input className="input-dark" type="email" placeholder="Email address" />
            </div>
            <input className="input-dark" placeholder="Subject" />
            <textarea className="input-dark" placeholder="Your message or reservation details..." />
            <button className="btn-caramel" type="submit">Send Message</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-logo">Kaf<span>é</span></div>
        <p className="footer-copy">© {year} Kafé. All rights reserved.</p>
        <div className="footer-links">
          {["Instagram", "Facebook", "Privacy Policy"].map(l => <a key={l}>{l}</a>)}
        </div>
      </footer>
    </div>
  );
}
