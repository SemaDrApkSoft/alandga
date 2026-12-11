import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, FileText, LayoutGrid, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChevronArt } from "@/components/alandga/chevron-art";
import { audiences, capabilities, knowledgeTypes, navigation, pillars, productFeatures } from "@/components/alandga/content";
import logoAsset from "@/assets/alandga-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alandga | Technology, Knowledge, Impact" },
      { name: "description", content: "Alandga uses technology to create, publish and distribute knowledge, turning research, ideas and expertise into lasting real-world impact. Meet PublishPlug." },
      { property: "og:title", content: "Alandga | Technology, Knowledge, Impact" },
      { property: "og:description", content: "Knowledge, built to travel. Discover how Alandga connects technology, knowledge and lasting impact." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Brand() {
  return <a className="brand-link" href="#top" aria-label="Alandga home"><img src={logoAsset.url} alt="Alandga" width="148" height="44" /></a>;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow"><span className="eyebrow-dot" />{children}</p>;
}

function ProductPreview() {
  return <div className="product-stage reveal">
    <div className="product-window" aria-label="Illustrative PublishPlug platform preview">
      <div className="browser-chrome"><i /><i /><i /><span>publishplug.com</span></div>
      <div className="mockup-header"><span className="product-name">Publish<span>Plug</span></span><span className="mockup-avatar">A</span></div>
      <div className="mockup-body">
        <div className="mockup-sidebar" aria-hidden="true">
          <span><LayoutGrid size={10} />Overview</span><span><FileText size={10} />My content</span><span><BookOpen size={10} />Publishing</span><span><ArrowUpRight size={10} />Marketing</span>
        </div>
        <div className="mockup-content"><p>YOUR NEXT CHAPTER STARTS HERE</p><h3>Ideas. Meet possibility.</h3><div className="mockup-divider" />
          <div className="mockup-cards"><div className="mockup-cover"><small>KNOWLEDGE COLLECTION</small><strong>A world<br />of ideas.</strong><ArrowUpRight /></div><div className="mockup-cover"><small>NEW PERSPECTIVES</small><strong>Built for<br />what’s next.</strong><ArrowUpRight /></div></div>
        </div>
      </div>
    </div><span className="product-stage-label">Illustrative platform preview</span>
  </div>;
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let current = "";
      for (const item of navigation) {
        const element = document.getElementById(item.id);
        if (element && element.getBoundingClientRect().top <= 180) current = item.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) current = "contact";
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    document.documentElement.classList.add("motion-ready");
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return <div id="top">
    <a className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-background focus:p-3" href="#main">Skip to content</a>
    <header className={`site-header${scrolled || menuOpen ? " scrolled" : ""}`}>
      <div className="site-container header-inner"><Brand />
        <nav className="desktop-nav" aria-label="Main navigation">{navigation.map((item) => <a key={item.id} href={`#${item.id}`} className={`nav-link${activeSection === item.id ? " active" : ""}`} aria-current={activeSection === item.id ? "location" : undefined}>{item.label}</a>)}</nav>
        <Button variant="brand" asChild className="header-cta text-white"><a href="#contact">Get in touch <ArrowUpRight /></a></Button>
        <Button variant="ghost" size="icon" className="mobile-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
      </div>
      {menuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{navigation.map((item) => <a key={item.id} className={`nav-link${activeSection === item.id ? " active" : ""}`} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>{item.label}</a>)}</nav>}
    </header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="site-container hero-inner">
          <div className="hero-copy">
            {/* <Eyebrow>Technology. Knowledge. Impact.</Eyebrow> */}
            <h1 id="hero-title">Knowledge,<br />built to <span>travel.</span></h1>
            <p className="hero-description">Alandga uses technology to create, publish and distribute knowledge — and to turn it into lasting impact.</p>
            <div className="hero-actions">
              <Button variant="brand" asChild className="text-white"><a href="#pillars">Explore what we do <ArrowRight /></a></Button>
              <Button variant="editorial" asChild><a href="#publishplug">Meet PublishPlug <ArrowUpRight /></a></Button></div>
          </div><ChevronArt />
        </div>
        <div className="site-container hero-bottom"><span>Great ideas deserve to go further.</span><a href="#pillars">DISCOVER ALANDGA <ArrowDown size={13} /></a></div>
      </section>

      <section id="pillars" className="section" aria-labelledby="pillars-title"><div className="site-container">
        <div className="reveal"><Eyebrow>One connected purpose</Eyebrow><div className="section-topline"><h2 id="pillars-title" className="section-heading">From possibility<br />to real-world progress.</h2><p className="section-description">Technology enables it. Knowledge gives it substance.<br />Impact makes it matter.</p></div></div>
        <div className="pillar-grid">{pillars.map(({ id, number, title, Icon, description, link }) => <a id={`${id}-overview`} className="pillar-card reveal" href={`#${id}`} key={id}><div className="pillar-card-top"><span>{number} /</span><Icon /></div><h3>{title}</h3><p>{description}</p><div className="pillar-card-link"><span>{link}</span><ArrowUpRight size={17} /></div></a>)}</div>
      </div></section>

      <section id="technology" className="section bg-secondary" aria-labelledby="technology-title"><div className="site-container technology-layout">
        <div className="technology-intro reveal"><Eyebrow>01 / Technology</Eyebrow><h2 id="technology-title" className="section-heading">The engine<br />behind the ideas.</h2><p className="section-description">Thoughtfully connected tools and platforms. Supporting knowledge at every stage of its journey.</p></div>
        <div className="lifecycle reveal">{capabilities.map(({ title, description, Icon }) => <div className="capability" key={title}><div className="capability-icon"><Icon /></div><h3>{title}</h3><p>{description}</p></div>)}</div>
      </div></section>

      <section id="knowledge" className="section" aria-labelledby="knowledge-title"><div className="site-container knowledge-layout">
        <div className="knowledge-intro reveal"><Eyebrow>02 / Knowledge</Eyebrow><h2 id="knowledge-title" className="section-heading">Ideas with depth.<br />Content with purpose.</h2><p className="section-description">We develop and bring intellectual content to the world. In all the forms that help people understand, discover and grow.</p><blockquote className="pull-quote">“Knowledge only matters when it reaches the people who need it.”</blockquote></div>
        <div className="reveal">{knowledgeTypes.map(({ title, description }, index) => <div className="knowledge-item" key={title}><span className="knowledge-number">0{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div><ArrowUpRight size={16} /></div>)}</div>
      </div></section>

      <section id="impact" className="section impact-section" aria-labelledby="impact-title"><div className="site-container">
        <div className="reveal"><Eyebrow>03 / Impact</Eyebrow><div className="section-topline"><h2 id="impact-title" className="section-heading">Not just what we make.<br />What we make possible.</h2><p className="section-description">Our measure of success is simple: the difference<br />knowledge makes in the real world.</p></div></div>
        <div className="impact-grid">{audiences.map(({ title, description }, index) => <div className="impact-item reveal" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></div>)}</div>
        <div className="counter-strip reveal" aria-label="Impact figures — placeholders, not actual statistics">{[{ value: "00+", label: "Titles published" }, { value: "00", label: "Countries reached" }, { value: "00+", label: "Lives influenced" }].map(({ value, label }) => <div key={label}><span className="counter-value">{value}</span><span className="counter-label">{label}</span><span className="placeholder-label">Placeholder figure</span></div>)}</div>
      </div></section>

      <section id="publishplug" className="section publish-section" aria-labelledby="publishplug-title"><div className="site-container publish-layout">
        <div className="publish-intro reveal"><Eyebrow>Our platform. Your possibilities.</Eyebrow><h2 id="publishplug-title" className="section-heading">PublishPlug <small>by Alandga</small></h2><p className="section-description">A technology platform for content creation, publishing and marketing. One place to take your knowledge further.</p>
          <div className="product-features">{productFeatures.map(({ title, description, Icon }) => <div className="product-feature" key={title}><Icon /><h3>{title}</h3><p>{description}</p></div>)}</div>
          <Button variant="brand" asChild className="publish-button text-white"><a href="https://publishplug.com" target="_blank" rel="noopener noreferrer">Visit PublishPlug <ArrowUpRight /></a></Button>
        </div><ProductPreview />
      </div></section>

      <section id="contact" className="contact-section" aria-labelledby="contact-title"><div className="site-container contact-inner reveal"><div><Eyebrow>Let’s start a conversation</Eyebrow><h2 id="contact-title">Let’s create<br />impact together.</h2></div><a className="contact-link" href="mailto:impact@alandga.com">impact@alandga.com <ArrowUpRight /></a></div></section>
    </main>
    <footer className="site-footer"><div className="site-container"><div className="footer-top"><div><Brand /><p className="footer-description">Creating knowledge.<br />Connecting possibilities. Making impact.</p></div><nav className="footer-links" aria-label="Footer navigation">{navigation.map((item) => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}<a href="https://publishplug.com" target="_blank" rel="noopener noreferrer" aria-label="PublishPlug website (opens in a new tab)"><ArrowUpRight size={14} /></a></nav></div><div className="footer-bottom"><span>© 2026 Alandga. All rights reserved.</span><a href="mailto:impact@alandga.com">impact@alandga.com</a><span>Technology. Knowledge. Impact.</span></div></div></footer>
  </div>;
}
