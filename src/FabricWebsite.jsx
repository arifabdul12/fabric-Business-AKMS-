import { useState, useEffect, useRef } from "react";

export default function FabricWebsite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const revealRefs = useRef([]);

  // Load the Google Fonts used by the design (Fraunces, Inter, IBM Plex Mono)
  useEffect(() => {
    if (document.getElementById("fabric-site-fonts")) return;
    const link = document.createElement("link");
    link.id = "fabric-site-fonts";
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500&display=swap";
    document.head.appendChild(link);
  }, []);

  // Fade-up reveal animation as sections scroll into view
  useEffect(() => {
    const els = revealRefs.current.filter(Boolean);
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      els.forEach((el) => io.observe(el));
      return () => io.disconnect();
    }
    els.forEach((el) => el.classList.add("is-visible"));
  }, []);

  const addReveal = (el) => {
    if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el);
  };

  const closeMenu = () => setMenuOpen(false);

  const directionsUrl =
    "https://www.google.com/maps/dir/?api=1&destination=M%2FS.+Abdul+Kayum+Mohammed+Salar%2C+Mahatma+Gandhi+Rd%2C+Tobacco+Bazar%2C+Kalasiguda%2C+Secunderabad%2C+Telangana+500003";
  const mapEmbedUrl =
    "https://www.google.com/maps?q=M%2FS.+Abdul+Kayum+Mohammed+Salar%2C+Mahatma+Gandhi+Rd%2C+Tobacco+Bazar%2C+Kalasiguda%2C+Secunderabad%2C+Telangana+500003&output=embed";

  return (
    <>
      <style>{`
        :root{
          --ink:#1B2430;
          --ink-deep:#11161D;
          --chalk:#F3EEE3;
          --chalk-soft:#E9E1CF;
          --brass:#B08D57;
          --brass-light:#D8BD8A;
          --rust:#8A3A28;
          --slate:#5B6472;
          --text-dark:#181C22;
          --radius:2px;
          --maxw:1120px;
        }
        .fabric-site *{box-sizing:border-box;}
        .fabric-site{
          background:var(--chalk);
          color:var(--text-dark);
          font-family:'Inter',sans-serif;
          line-height:1.6;
          -webkit-font-smoothing:antialiased;
          scroll-behavior:smooth;
        }
        .fabric-site h1,.fabric-site h2,.fabric-site h3{
          font-family:'Fraunces',serif;
          margin:0;
          color:var(--ink);
          letter-spacing:-0.01em;
        }
        .fabric-site a{color:inherit;}
        .fabric-site .mono{font-family:'IBM Plex Mono',monospace;}
        .fabric-site .wrap{max-width:var(--maxw);margin:0 auto;padding:0 28px;}
        .fabric-site img,.fabric-site svg{display:block;max-width:100%;}
        .fabric-site button{font-family:inherit;}

        .fabric-site a:focus-visible, .fabric-site button:focus-visible{
          outline:2px solid var(--brass);
          outline-offset:3px;
        }

        @media (prefers-reduced-motion: reduce){
          .fabric-site *{animation:none !important; transition:none !important;}
          .fabric-site{scroll-behavior:auto;}
        }

        /* ---------- Header ---------- */
        .fabric-site header{
          position:sticky;top:0;z-index:50;
          background:var(--chalk);
          border-bottom:1px solid var(--chalk-soft);
        }
        .fabric-site .nav-row{
          display:flex;align-items:center;justify-content:space-between;
          padding:16px 0;
        }
        .fabric-site .brand{
          display:flex;flex-direction:column;line-height:1.15;
        }
        .fabric-site .brand-name{
          font-family:'Fraunces',serif;
          font-weight:600;
          font-size:1.05rem;
          color:var(--ink);
        }
        .fabric-site .brand-tag{
          font-size:0.68rem;
          letter-spacing:0.14em;
          text-transform:uppercase;
          color:var(--slate);
          margin-top:2px;
        }
        .fabric-site nav.links{
          display:flex;gap:32px;
          font-size:0.9rem;
          font-weight:500;
        }
        .fabric-site nav.links a{
          text-decoration:none;
          color:var(--ink);
          position:relative;
          padding-bottom:4px;
        }
        .fabric-site nav.links a::after{
          content:'';position:absolute;left:0;bottom:0;width:0;height:1.5px;
          background:var(--brass);transition:width .25s ease;
        }
        .fabric-site nav.links a:hover::after{width:100%;}
        .fabric-site .call-btn{
          display:inline-flex;align-items:center;gap:8px;
          background:var(--ink);color:var(--chalk);
          padding:10px 18px;
          text-decoration:none;
          font-size:0.85rem;font-weight:600;
          border-radius:var(--radius);
          white-space:nowrap;
        }
        .fabric-site .call-btn:hover{background:var(--ink-deep);}
        .fabric-site .menu-toggle{
          display:none;background:none;border:1px solid var(--ink);
          padding:8px 10px;border-radius:var(--radius);cursor:pointer;
        }
        .fabric-site .menu-toggle span, .fabric-site .menu-toggle span::before, .fabric-site .menu-toggle span::after{
          content:'';display:block;width:18px;height:2px;background:var(--ink);
          position:relative;
        }
        .fabric-site .menu-toggle span::before{position:absolute;top:-6px;}
        .fabric-site .menu-toggle span::after{position:absolute;top:6px;}

        @media (max-width:820px){
          .fabric-site nav.links{
            display:none;position:absolute;top:100%;left:0;right:0;
            background:var(--chalk);flex-direction:column;gap:0;
            border-bottom:1px solid var(--chalk-soft);
          }
          .fabric-site nav.links.open{display:flex;}
          .fabric-site nav.links a{padding:14px 28px;border-top:1px solid var(--chalk-soft);}
          .fabric-site nav.links a::after{display:none;}
          .fabric-site .menu-toggle{display:block;}
          .fabric-site .call-btn.desktop-only{display:none;}
        }

        /* ---------- Tape divider (signature motif) ---------- */
        .fabric-site .tape{
          height:22px;
          background:repeating-linear-gradient(
            90deg,
            var(--brass) 0 1.5px,
            transparent 1.5px 20px
          );
          background-color:transparent;
          position:relative;
          opacity:0.55;
        }

        /* ---------- Hero ---------- */
        .fabric-site .hero{
          background:var(--ink);
          color:var(--chalk);
          position:relative;
          overflow:hidden;
          padding:96px 0 76px;
        }
        .fabric-site .hero::before{
          content:'';position:absolute;inset:0;
          background:repeating-linear-gradient(
            100deg,
            transparent 0 38px,
            rgba(216,189,138,0.12) 38px 39px,
            transparent 39px 78px
          );
          pointer-events:none;
        }
        .fabric-site .hero-inner{position:relative;max-width:720px;}
        .fabric-site .eyebrow{
          font-family:'IBM Plex Mono',monospace;
          font-size:0.72rem;
          letter-spacing:0.18em;
          text-transform:uppercase;
          color:var(--brass-light);
          margin-bottom:22px;
          display:block;
        }
        .fabric-site .hero h1{
          color:var(--chalk);
          font-size:clamp(2.1rem, 5vw, 3.4rem);
          font-weight:600;
          line-height:1.08;
          margin-bottom:22px;
        }
        .fabric-site .hero p.lede{
          font-size:1.05rem;
          color:#D9D3C4;
          max-width:540px;
          margin-bottom:36px;
        }
        .fabric-site .hero-ctas{display:flex;gap:14px;flex-wrap:wrap;}
        .fabric-site .btn-primary{
          background:var(--brass);
          color:var(--ink-deep);
          padding:13px 26px;
          text-decoration:none;
          font-weight:700;
          font-size:0.9rem;
          border-radius:var(--radius);
          transition:transform .2s ease, background .2s ease;
          border:none;
          cursor:pointer;
        }
        .fabric-site .btn-primary:hover{background:var(--brass-light);transform:translateY(-1px);}
        .fabric-site .btn-ghost{
          border:1px solid rgba(243,238,227,0.4);
          color:var(--chalk);
          padding:13px 26px;
          text-decoration:none;
          font-weight:600;
          font-size:0.9rem;
          border-radius:var(--radius);
          transition:border-color .2s ease, background .2s ease;
        }
        .fabric-site .btn-ghost:hover{border-color:var(--chalk);background:rgba(243,238,227,0.06);}

        /* ---------- Trust strip ---------- */
        .fabric-site .trust{
          background:var(--ink-deep);
          padding:18px 0;
        }
        .fabric-site .trust-row{
          display:flex;flex-wrap:wrap;gap:12px 28px;
          justify-content:space-between;
        }
        .fabric-site .trust-item{
          display:flex;align-items:center;gap:8px;
          font-size:0.78rem;
          color:var(--chalk-soft);
          font-family:'IBM Plex Mono',monospace;
          letter-spacing:0.02em;
        }
        .fabric-site .trust-item .dot{width:5px;height:5px;background:var(--brass);border-radius:50%;flex:none;}

        /* ---------- Reveal on scroll ---------- */
        .fabric-site .reveal{opacity:0;transform:translateY(18px);transition:opacity .6s ease, transform .6s ease;}
        .fabric-site .reveal.is-visible{opacity:1;transform:translateY(0);}

        /* ---------- Section shell ---------- */
        .fabric-site section{padding:84px 0;}
        .fabric-site .section-head{max-width:560px;margin-bottom:48px;}
        .fabric-site .section-head .eyebrow{color:var(--rust);}
        .fabric-site .section-head h2{font-size:clamp(1.6rem,3.4vw,2.2rem);font-weight:600;}

        /* ---------- About ---------- */
        .fabric-site .about{display:grid;grid-template-columns:1.1fr 0.9fr;gap:64px;align-items:center;}
        .fabric-site .about p{color:var(--text-dark);font-size:1rem;margin-bottom:16px;max-width:52ch;}
        .fabric-site .about p.small{color:var(--slate);font-size:0.88rem;}
        .fabric-site .bolt-illustration{width:100%;max-width:340px;justify-self:center;}
        @media (max-width:880px){
          .fabric-site .about{grid-template-columns:1fr;gap:36px;}
          .fabric-site .bolt-illustration{order:-1;max-width:220px;}
        }

        /* ---------- Products / swatch cards ---------- */
        .fabric-site .swatch-grid{
          display:grid;grid-template-columns:1fr 1fr;gap:32px;
        }
        @media (max-width:760px){.fabric-site .swatch-grid{grid-template-columns:1fr;}}
        .fabric-site .swatch-card{
          position:relative;
          border:1.5px dashed rgba(27,36,48,0.35);
          border-radius:6px;
          padding:30px 26px 26px;
          background:#fff;
        }
        .fabric-site .swatch-card .pin{
          position:absolute;top:-8px;left:24px;
          width:16px;height:16px;border-radius:50%;
          background:var(--brass);
          box-shadow:0 2px 4px rgba(0,0,0,0.25);
        }
        .fabric-site .swatch-sample{
          height:96px;border-radius:2px;margin-bottom:20px;
        }
        .fabric-site .swatch-sample.suiting{
          background:
            repeating-linear-gradient(100deg, var(--ink) 0 7px, #2B384A 7px 8px, var(--ink) 8px 42px);
        }
        .fabric-site .swatch-sample.shirting{
          background-color:#EDE9DD;
          background-image:
            repeating-linear-gradient(0deg, rgba(27,36,48,0.14) 0 1px, transparent 1px 9px),
            repeating-linear-gradient(90deg, rgba(27,36,48,0.14) 0 1px, transparent 1px 9px);
        }
        .fabric-site .swatch-card h3{font-size:1.25rem;margin-bottom:10px;}
        .fabric-site .swatch-card p{color:var(--slate);font-size:0.92rem;margin-bottom:18px;}
        .fabric-site .swatch-tags{
          display:flex;flex-wrap:wrap;gap:8px;
        }
        .fabric-site .swatch-tag{
          display:inline-block;
          font-family:'IBM Plex Mono',monospace;
          font-size:0.72rem;
          letter-spacing:0.05em;
          color:var(--rust);
          border:1px solid rgba(138,58,40,0.35);
          padding:5px 10px;
          border-radius:20px;
          white-space:nowrap;
        }

        /* ---------- Why us ---------- */
        .fabric-site .why-grid{
          display:grid;grid-template-columns:repeat(4,1fr);gap:28px;
        }
        @media (max-width:900px){.fabric-site .why-grid{grid-template-columns:repeat(2,1fr);}}
        @media (max-width:520px){.fabric-site .why-grid{grid-template-columns:1fr;}}
        .fabric-site .why-item{padding-top:18px;border-top:2px solid var(--ink);}
        .fabric-site .why-item svg{margin-bottom:16px;}
        .fabric-site .why-item h3{font-size:1rem;font-weight:600;margin-bottom:8px;}
        .fabric-site .why-item p{color:var(--slate);font-size:0.88rem;margin:0;}

        /* ---------- Contact ---------- */
        .fabric-site .contact{background:var(--ink);color:var(--chalk);}
        .fabric-site .contact .section-head h2{color:var(--chalk);}
        .fabric-site .contact .section-head .eyebrow{color:var(--brass-light);}
        .fabric-site .contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:48px;}
        @media (max-width:880px){.fabric-site .contact-grid{grid-template-columns:1fr;}}
        .fabric-site .info-block{margin-bottom:26px;}
        .fabric-site .info-label{
          font-family:'IBM Plex Mono',monospace;
          font-size:0.7rem;letter-spacing:0.12em;text-transform:uppercase;
          color:var(--brass-light);margin-bottom:8px;display:block;
        }
        .fabric-site .info-value{font-size:1rem;color:var(--chalk);max-width:38ch;}
        .fabric-site .info-value a{text-decoration:none;border-bottom:1px solid rgba(243,238,227,0.35);}
        .fabric-site .info-value a:hover{border-color:var(--chalk);}
        .fabric-site .contact-ctas{display:flex;gap:12px;flex-wrap:wrap;margin-top:8px;}
        .fabric-site .map-frame{
          width:100%;height:100%;min-height:320px;border:0;border-radius:4px;
          filter:grayscale(0.15) contrast(1.05);
        }

        /* ---------- Footer ---------- */
        .fabric-site footer{
          background:var(--ink-deep);color:var(--chalk-soft);
          padding:32px 0;font-size:0.82rem;
        }
        .fabric-site .footer-row{display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;}
        .fabric-site footer a{color:var(--brass-light);text-decoration:none;}
      `}</style>

      <div className="fabric-site">
        <header>
          <div className="wrap nav-row">
            <div className="brand">
              <span className="brand-name">Abdul Kayum Mohammed Salar</span>
              <span className="brand-tag">Wholesale Suiting &amp; Shirting</span>
            </div>
            <nav className={`links${menuOpen ? " open" : ""}`}>
              <a href="#about" onClick={closeMenu}>About</a>
              <a href="#products" onClick={closeMenu}>Products</a>
              <a href="#why" onClick={closeMenu}>Why Us</a>
              <a href="#contact" onClick={closeMenu}>Contact</a>
            </nav>
            <a className="call-btn desktop-only" href="tel:+919949430639">📞 099494 30639</a>
            <button
              className="menu-toggle"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span></span>
            </button>
          </div>
        </header>

        <div className="tape" aria-hidden="true"></div>

        <section className="hero">
          <div className="wrap hero-inner reveal" ref={addReveal}>
            <span className="eyebrow">Single Outlet · Tobacco Bazar, Secunderabad</span>
            <h1>Suiting &amp; shirting, sold by the bolt.</h1>
            <p className="lede">
              A family-run wholesale cloth house trading suiting and shirting fabric to
              retailers, tailors and garment traders across Hyderabad — GST-billed,
              mill-sourced, ready off the shelf.
            </p>
            <div className="hero-ctas">
              <a className="btn-primary" href="tel:+919949430639">Call the Counter</a>
              <a className="btn-ghost" href={directionsUrl} target="_blank" rel="noopener noreferrer">
                Get Directions
              </a>
            </div>
          </div>
        </section>

        <div className="trust">
          <div className="wrap trust-row">
            <span className="trust-item"><span className="dot"></span>GST Registered Firm</span>
            <span className="trust-item"><span className="dot"></span>Direct Mill Sourcing</span>
            <span className="trust-item"><span className="dot"></span>5.0 ★ Google Rated</span>
            <span className="trust-item"><span className="dot"></span>Trade House, Tobacco Bazar</span>
          </div>
        </div>

        <section id="about" className="wrap">
          <div className="about reveal" ref={addReveal}>
            <div>
              <span className="eyebrow mono">About the Firm</span>
              <h2 style={{ margin: "14px 0 20px" }}>A trusted counter in Hyderabad's cloth market</h2>
              <p>
                Set inside the city's historic textile trading pocket at Tobacco Bazar, this
                firm supplies wholesale suiting and shirting fabric to shopkeepers, tailors and
                garment traders across Hyderabad and Secunderabad.
              </p>
              <p>
                Every bolt that leaves the counter is GST-billed and sourced from established
                mills — stock you can sell on with confidence, at rates built for volume, not
                for a single suit length.
              </p>
              <p className="small">
                Family-owned and independently GST-registered, run on the same trust the market
                has known it by for years.
              </p>
            </div>
            <svg className="bolt-illustration" viewBox="0 0 220 220" fill="none" aria-hidden="true">
              <circle cx="110" cy="110" r="95" stroke="#1B2430" strokeWidth="1.5" opacity="0.15" />
              <circle cx="110" cy="110" r="75" stroke="#1B2430" strokeWidth="1.5" opacity="0.22" />
              <circle cx="110" cy="110" r="55" stroke="#B08D57" strokeWidth="2" opacity="0.5" />
              <circle cx="110" cy="110" r="34" stroke="#1B2430" strokeWidth="1.5" opacity="0.3" />
              <circle cx="110" cy="110" r="14" fill="#8A3A28" opacity="0.85" />
              <line x1="110" y1="15" x2="110" y2="205" stroke="#1B2430" strokeWidth="1" strokeDasharray="2 6" opacity="0.25" />
            </svg>
          </div>
        </section>

        <div className="tape" aria-hidden="true"></div>

        <section id="products" className="wrap">
          <div className="section-head reveal" ref={addReveal}>
            <span className="eyebrow mono">On the Shelf</span>
            <h2>What's stocked at the counter</h2>
          </div>
          <div className="swatch-grid reveal" ref={addReveal}>
            <div className="swatch-card">
              <div className="pin" aria-hidden="true"></div>
              <div className="swatch-sample suiting" aria-hidden="true"></div>
              <h3>Suiting Fabrics</h3>
              <p>
                Wool-blend and poly-viscose suiting in pinstripe, herringbone and solid weaves —
                cut and billed by the metre or the full bolt.
              </p>
              <div className="swatch-tags">
                <span className="swatch-tag">RED-SUN FABRICS</span>
                <span className="swatch-tag">PREMIER</span>
              </div>
            </div>
            <div className="swatch-card">
              <div className="pin" aria-hidden="true"></div>
              <div className="swatch-sample shirting" aria-hidden="true"></div>
              <h3>Shirting Fabrics</h3>
              <p>
                Cotton and cotton-blend shirting — poplin, oxford and checks — held in
                wholesale quantity for retail and tailoring trade.
              </p>
              <div className="swatch-tags">
                <span className="swatch-tag">MAFATLAL MILL</span>
                <span className="swatch-tag">RUBY MILLS LTD</span>
                <span className="swatch-tag">IMPORTED JAPAN FABRICS</span>
              </div>
            </div>
          </div>
        </section>

        <div className="tape" aria-hidden="true"></div>

        <section id="why" className="wrap">
          <div className="section-head reveal" ref={addReveal}>
            <span className="eyebrow mono">Why Shops Buy Here</span>
            <h2>Built for the trade, not for one customer at a time</h2>
          </div>
          <div className="why-grid reveal" ref={addReveal}>
            <div className="why-item">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path d="M4 7h16M4 12h16M4 17h10" stroke="#B08D57" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <h3>Wholesale Pricing</h3>
              <p>Bulk rates built for shopkeepers and tailors, not retail-length buyers.</p>
            </div>
            <div className="why-item">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <rect x="5" y="3" width="14" height="18" rx="1" stroke="#B08D57" strokeWidth="1.8" />
                <path d="M8 8h8M8 12h8M8 16h5" stroke="#B08D57" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <h3>GST Billing</h3>
              <p>Every sale invoiced properly — the firm is fully GST-registered.</p>
            </div>
            <div className="why-item">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="8" stroke="#B08D57" strokeWidth="1.8" />
                <path d="M12 8v4l3 2" stroke="#B08D57" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <h3>Trusted Mills</h3>
              <p>Suiting from Red-Sun Fabrics and Premier; shirting from Mafatlal Mill, Ruby Mills Ltd and imported Japan fabrics.</p>
            </div>
            <div className="why-item">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path d="M12 21s7-6.5 7-11.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21Z" stroke="#B08D57" strokeWidth="1.8" />
                <circle cx="12" cy="9.5" r="2.2" stroke="#B08D57" strokeWidth="1.8" />
              </svg>
              <h3>Prime Location</h3>
              <p>One outlet, right inside Tobacco Bazar — Secunderabad's cloth trading hub.</p>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <div className="section-head reveal" ref={addReveal}>
              <span className="eyebrow mono">Visit the Counter</span>
              <h2>Find us in the market</h2>
            </div>
            <div className="contact-grid reveal" ref={addReveal}>
              <div>
                <div className="info-block">
                  <span className="info-label">Address</span>
                  <p className="info-value mono">
                    Opp. James Street, beside Shreya Fabrics, Mahatma Gandhi Rd, Tobacco Bazar,
                    Kalasiguda, Secunderabad, Telangana 500003
                  </p>
                </div>
                <div className="info-block">
                  <span className="info-label">Phone</span>
                  <p className="info-value"><a href="tel:+919949430639">099494 30639</a></p>
                </div>
                <div className="info-block">
                  <span className="info-label">Hours</span>
                  <p className="info-value">
                    Open daily · Closes 9:00 PM{" "}
                    <span style={{ opacity: 0.6 }}>(confirm opening time at the counter)</span>
                  </p>
                </div>
                <div className="contact-ctas">
                  <a className="btn-primary" href="tel:+919949430639">Call Now</a>
                  <a className="btn-ghost" href="https://wa.me/919949430639" target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                  <a className="btn-ghost" href={directionsUrl} target="_blank" rel="noopener noreferrer">
                    Directions
                  </a>
                </div>
              </div>
              <iframe
                className="map-frame"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={mapEmbedUrl}
                title="Map to M/S. Abdul Kayum Mohammed Salar"
              ></iframe>
            </div>
          </div>
        </section>

        <footer>
          <div className="wrap footer-row">
            <span>M/S. Abdul Kayum Mohammed Salar — Wholesale Suiting &amp; Shirting Merchants, Kalasiguda, Secunderabad.</span>
            <span>Call <a href="tel:+919949430639">099494 30639</a></span>
          </div>
        </footer>
      </div>
    </>
  );
}
