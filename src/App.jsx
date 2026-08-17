import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Clock3,
  MapPin,
  Menu as MenuIcon,
  Phone,
  Star,
  Utensils,
  X,
} from "lucide-react";
import {
  BUSINESS,
  FAVORITES,
  FEATURED_MENU,
  GALLERY,
  HOURS,
  MENU_CATEGORIES,
  PHOTO,
} from "./data";
import "./App.css";

const navLinks = [
  ["Home", "home"],
  ["Menu", "menu"],
  ["Specials", "specials"],
  ["Gallery", "gallery"],
  ["About Us", "about"],
  ["Reviews", "reviews"],
  ["Contact", "contact"],
];

function categoryId(name) {
  return `menu-${name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-")}`;
}

function getTodayHours() {
  const day = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "America/Chicago",
  }).format(new Date());
  return HOURS.find((item) => item.day === day) ?? HOURS[0];
}

function Brand({ light = false }) {
  return (
    <a className={`brand ${light ? "brand--light" : ""}`} href="#home">
      <span className="brand-mark" aria-hidden="true">
        P
      </span>
      <span>
        <strong>Papitos</strong>
        <small>Mexican Grill</small>
      </span>
    </a>
  );
}

function Button({ href, children, variant = "primary", icon, ...props }) {
  return (
    <a className={`button button--${variant}`} href={href} {...props}>
      {children}
      {icon}
    </a>
  );
}

function SectionHeading({ eyebrow, title, copy, light = false }) {
  return (
    <div className={`section-heading ${light ? "section-heading--light" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const today = getTodayHours();

  useEffect(() => {
    document.body.style.overflow = lightbox ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="nav-shell">
          <Brand />
          <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
            {navLinks.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a className="mobile-call" href={BUSINESS.phoneHref}>
              <Phone size={17} /> Call Now
            </a>
          </nav>
          <div className="nav-actions">
            <a className="nav-phone" href={BUSINESS.phoneHref} aria-label="Call Papitos">
              <Phone size={18} />
            </a>
            <Button href={BUSINESS.phoneHref}>
              Call Now
            </Button>
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero-section" id="home">
          <img
            className="hero-bg"
            src={PHOTO.enchiladas}
            alt="Cheesy enchiladas, a Papitos house favorite"
            fetchPriority="high"
          />
          <div className="hero-overlay" />
          <div className="hero-shell">
            <div className="hero-copy">
              <div className="hero-kicker">
                <span className="live-dot" /> Open today until {today.close}
              </div>
              <h1>
                Authentic Mexican Flavor <em>in Jacksonville</em>
              </h1>
              <p className="hero-lead">
                Fresh ingredients, bold flavors, generous portions, and the
                Mexican dishes you love—all served right here in Jacksonville,
                Arkansas.
              </p>
              <div className="hero-buttons">
                <Button href="#menu" icon={<ArrowRight size={18} />}>
                  View Our Menu
                </Button>
                <Button href={BUSINESS.directions} variant="outline-light" target="_blank" rel="noreferrer">
                  Get Directions
                </Button>
              </div>
              <div className="hero-details">
                <span><Star size={17} fill="currentColor" /> 4.0 Google · 1,700+ reviews</span>
                <a href={BUSINESS.directions} target="_blank" rel="noreferrer">
                  <MapPin size={17} /> 1700 John Harden Dr
                </a>
                <a href={BUSINESS.phoneHref}><Phone size={17} /> {BUSINESS.phone}</a>
              </div>
            </div>

            <div className="hero-floaters" aria-hidden="true">
              <div className="hero-rating">
                <div className="review-faces">
                  <span>🌶️</span><span>🌮</span><span>🥑</span>
                </div>
                <div><strong>Local favorite</strong><small>Jacksonville, Arkansas</small></div>
              </div>
              <div className="hero-badge">
                <span>Fresh & bold</span>
                <strong>Made to share</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="quick-info" aria-label="Restaurant information">
          <div className="quick-grid">
            <article>
              <Clock3 />
              <div><small>Hours today</small><strong>11 AM – {today.close.replace(":00", "")}</strong></div>
            </article>
            <a href={BUSINESS.directions} target="_blank" rel="noreferrer">
              <MapPin />
              <div><small>Find us</small><strong>1700 John Harden Dr</strong></div>
            </a>
            <a href={BUSINESS.phoneHref}>
              <Phone />
              <div><small>Call us</small><strong>{BUSINESS.phone}</strong></div>
            </a>
            <article>
              <Utensils />
              <div><small>Ways to enjoy</small><strong>Dine-in · Takeout · Delivery</strong></div>
            </article>
          </div>
        </section>

        <section className="section favorites" id="menu">
          <div className="section-shell">
            <div className="heading-row">
              <SectionHeading
                eyebrow="Most loved"
                title="Customer Favorites"
                copy="The plates Jacksonville comes back for—fresh, generous, and full of flavor."
              />
              <Button href="#full-menu" variant="text" icon={<ArrowRight size={18} />}>
                View menu
              </Button>
            </div>
            <div className="dish-grid">
              {FAVORITES.map((dish, index) => (
                <article className={`dish-card ${index === 0 ? "dish-card--featured" : ""}`} key={dish.name}>
                  <div className="dish-image">
                    <img src={dish.image} alt={dish.name} loading="lazy" />
                    {index === 0 && <span className="popular-pill">House favorite</span>}
                  </div>
                  <div className="dish-body">
                    <div>
                      <h3>{dish.name}</h3>
                      <p>{dish.description}</p>
                      {dish.price && <strong className="dish-price">{dish.price}</strong>}
                    </div>
                    <a href="#full-menu" aria-label={`See ${dish.name} on the menu`}>
                      <ArrowRight size={19} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="specials-band" id="specials">
          <div className="specials-image" role="img" aria-label="Fresh Mexican tacos">
            <span className="round-stamp">Taco<br />Tuesday</span>
          </div>
          <div className="specials-copy">
            <span className="eyebrow">Every week tastes better</span>
            <h2>Make Tuesday your favorite day.</h2>
            <p>
              Ask about today’s Taco Tuesday offers, lunch specials, and
              seasonal drinks. Call us for current pricing and availability.
            </p>
            <div className="specials-actions">
              <Button href={BUSINESS.phoneHref} variant="cream">Call for today’s specials</Button>
              <Button href="#contact" variant="text-light" icon={<ArrowRight size={18} />}>
                Plan a visit
              </Button>
            </div>
          </div>
        </section>

        <section className="section full-menu" id="full-menu">
          <div className="section-shell menu-shell">
            <div className="menu-restaurant-bar">
              <div>
                <small>John Harden Drive</small>
                <strong>Papitos Mexican Restaurant</strong>
                <span>1700 John Harden Dr, Jacksonville, AR 72076, USA</span>
              </div>
              <div className="menu-account" aria-label="Account options">
                <button type="button">Sign In</button>
                <span>/</span>
                <button type="button">Sign Up</button>
              </div>
            </div>
            <div className="menu-hero">
              <div>
                <span className="eyebrow">Full menu</span>
                <h2>Made fresh. Served with flavor.</h2>
                <div className="pickup-details">
                  <span><Clock3 size={17} /> 11:00 AM – 9:10 PM</span>
                  <strong>12 min <small>estimated pickup time</small></strong>
                </div>
              </div>
              <img
                src={PHOTO.tacos}
                alt="Street tacos with cilantro, onion, and lime"
                loading="lazy"
              />
            </div>

            <div className="category-scroll" aria-label="Menu categories">
              <a className="active" href="#featured-items">Featured</a>
              {MENU_CATEGORIES.map((item) => (
                <a href={`#${categoryId(item.name)}`} key={item.name}>{item.name}</a>
              ))}
            </div>

            <div className="menu-section-block" id="featured-items">
              <div className="menu-section-title">
                <div><span className="eyebrow">Most ordered</span><h3>Featured Items</h3></div>
                <p>The most commonly ordered dishes from Papitos.</p>
              </div>
              <div className="featured-menu-grid">
                {FEATURED_MENU.map((item) => (
                  <article key={item.name}>
                    <div className="menu-item-picture">
                      <img src={item.image} alt="" loading="lazy" />
                    </div>
                    <div>
                      {item.badge && <small className="liked-badge">{item.badge}</small>}
                      <h4>{item.name}</h4>
                      <strong>{item.price}</strong>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="menu-courses">
              {MENU_CATEGORIES.map((category) => (
                <section className="menu-course" id={categoryId(category.name)} key={category.name}>
                  <header>
                    <div>
                      <span className="eyebrow">{category.items.length} {category.items.length === 1 ? "item" : "items"}</span>
                      <h3>{category.name}</h3>
                    </div>
                    <p>{category.description}</p>
                  </header>
                  {category.items.length > 0 ? (
                    <div className="course-items">
                      {category.items.map((item) => (
                        <article key={item.name}>
                          <div>
                            <h4>{item.name}</h4>
                            {item.description && <p>{item.description}</p>}
                            {(item.badge || item.rating) && (
                              <small>{item.badge ?? `♥ ${item.rating}`}</small>
                            )}
                          </div>
                          <strong>{item.price}</strong>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <p className="course-empty">
                      Ask our team about today’s {category.name.toLowerCase()} selections —
                      <a href={BUSINESS.phoneHref}> call {BUSINESS.phone}</a>
                    </p>
                  )}
                </section>
              ))}
            </div>

            <p className="food-notice">Menu pricing and availability may change. Please call the restaurant with questions about ingredients or dietary needs.</p>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="section-shell about-grid">
            <div className="about-images">
              <img
                className="about-main"
                src={PHOTO.interior}
                alt="Warm restaurant dining room ready for guests"
                loading="lazy"
              />
              <img
                className="about-small"
                src={PHOTO.dining}
                alt="Guests gathering around a restaurant table"
                loading="lazy"
              />
            </div>
            <div className="about-copy">
              <SectionHeading eyebrow="Our table is yours" title="Welcome to Papitos" />
              <p className="about-lead">
                A Jacksonville gathering place for fresh ingredients, authentic
                flavors, generous portions, and the kind of friendly
                hospitality that makes dinner feel easy.
              </p>
              <p>
                Whether it’s a quick lunch, family dinner, or a table full of
                friends, our large menu has something for everyone.
              </p>
              <div className="values-grid">
                <div><span>01</span><strong>Fresh ingredients</strong></div>
                <div><span>02</span><strong>Generous portions</strong></div>
                <div><span>03</span><strong>Friendly service</strong></div>
                <div><span>04</span><strong>Made for families</strong></div>
              </div>
              <Button href={BUSINESS.directions} target="_blank" rel="noreferrer" variant="dark" icon={<ArrowRight size={18} />}>
                Come see us
              </Button>
            </div>
          </div>
        </section>

        <section className="section gallery" id="gallery">
          <div className="section-shell">
            <div className="heading-row">
              <SectionHeading eyebrow="A feast for the eyes" title="Taste Papitos" copy="Fresh color, sizzling plates, and good times around every table." />
              <span className="gallery-note">Food · Margaritas</span>
            </div>
            <div className="gallery-grid">
              {GALLERY.map((image) => (
                <button type="button" key={image.src} onClick={() => setLightbox(image)}>
                  <img src={image.src} alt={image.alt} loading="lazy" />
                  <span>{image.label}<ChevronRight size={18} /></span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="reviews-section" id="reviews">
          <div className="section-shell reviews-grid">
            <div>
              <SectionHeading light eyebrow="From our guests" title="What Jacksonville is saying" />
              <div className="big-rating"><strong>4.0</strong><div><span>★★★★★</span><small>1,700+ Google reviews</small></div></div>
              <p className="review-themes">Guests regularly mention flavorful food, generous portions, friendly staff, quick service, and reasonable prices.</p>
              <Button href={BUSINESS.reviews} target="_blank" rel="noreferrer" variant="cream">Read Google Reviews</Button>
            </div>
            <blockquote>
              <div className="quote-mark">“</div>
              <p>Food hot, service fast, prices comparable to other similar restaurants.</p>
              <footer>
                <span>★★★★★</span>
                <cite>Google review</cite>
              </footer>
            </blockquote>
          </div>
        </section>

        <section className="order-banner">
          <div className="section-shell order-inner">
            <div>
              <span className="eyebrow">Your table is waiting</span>
              <h2>Hungry yet?</h2>
              <p>Call ahead or come enjoy your Papitos favorites with us.</p>
            </div>
            <div>
              <Button href={BUSINESS.phoneHref} variant="cream">Call Restaurant</Button>
              <Button href={BUSINESS.directions} target="_blank" rel="noreferrer" variant="outline-light">Get Directions</Button>
            </div>
          </div>
        </section>

        <section className="section visit" id="contact">
          <div className="section-shell">
            <SectionHeading eyebrow="Come hungry" title="Visit Papitos Mexican Grill" copy="Right here in Jacksonville, just minutes from Little Rock Air Force Base." />
            <div className="visit-grid">
              <div className="map-wrap">
                <iframe title="Map showing Papitos Mexican Grill in Jacksonville, Arkansas" src={BUSINESS.map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
              <div className="visit-card">
                <Brand />
                <div className="contact-line"><MapPin /><p>{BUSINESS.address}</p></div>
                <div className="contact-line"><Phone /><a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a></div>
                <div className="contact-line"><Clock3 /><div><strong>Today: {today.open} – {today.close}</strong><button type="button" onClick={() => document.getElementById("hours-dialog").showModal()}>View all hours</button></div></div>
                <div className="visit-buttons">
                  <Button href={BUSINESS.directions} target="_blank" rel="noreferrer">Get Directions</Button>
                  <Button href={BUSINESS.phoneHref} variant="outline-dark">Call Restaurant</Button>
                </div>
              </div>
            </div>

            <div className="contact-grid">
              <div className="catering-card">
                <CalendarDays size={30} />
                <span className="eyebrow">Feeding a crowd?</span>
                <h3>Bring everyone to the table.</h3>
                <p>From family gatherings and office lunches to celebrations and community events, let Papitos bring the flavor.</p>
                <a href={BUSINESS.phoneHref}>Ask about catering <ArrowRight size={18} /></a>
              </div>
              <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
                <div className="form-title"><h3>Send us a message</h3><p>For time-sensitive requests, please call the restaurant.</p></div>
                <div className="form-row"><label>Name<input name="name" autoComplete="name" required /></label><label>Email<input type="email" name="email" autoComplete="email" required /></label></div>
                <div className="form-row"><label>Phone<input type="tel" name="phone" autoComplete="tel" /></label><label>Reason<select name="reason" defaultValue="General Question"><option>General Question</option><option>Catering</option><option>Large Party</option><option>Event</option><option>Feedback</option><option>Other</option></select></label></div>
                <label>Message<textarea name="message" rows="4" required /></label>
                <button className="button button--primary" type="submit">Send Message <ArrowRight size={18} /></button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell footer-top">
          <Brand light />
          <div className="footer-address"><strong>{BUSINESS.address}</strong><a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a></div>
          <div className="social-links">
            <a href={BUSINESS.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">ig</a>
          </div>
        </div>
        <div className="section-shell footer-bottom">
          <p>© {new Date().getFullYear()} Papitos Mexican Grill. All rights reserved.</p>
          <nav aria-label="Footer navigation">{navLinks.slice(0, 6).map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        </div>
      </footer>

      <nav className="mobile-action-bar" aria-label="Quick actions">
        <a href={BUSINESS.phoneHref}><Phone /><span>Call</span></a>
        <a href={BUSINESS.directions} target="_blank" rel="noreferrer"><MapPin /><span>Directions</span></a>
        <a href="#menu"><Utensils /><span>Menu</span></a>
        <a href="#contact"><Clock3 /><span>Hours</span></a>
      </nav>

      <dialog id="hours-dialog" className="hours-dialog">
        <button className="dialog-close" type="button" onClick={() => document.getElementById("hours-dialog").close()} aria-label="Close hours"><X /></button>
        <span className="eyebrow">Plan your visit</span>
        <h2>Restaurant hours</h2>
        <div>{HOURS.map((item) => <p className={item.day === today.day ? "today" : ""} key={item.day}><span>{item.day}</span><strong>{item.open} – {item.close}</strong></p>)}</div>
      </dialog>

      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={lightbox.alt} onClick={() => setLightbox(null)}>
          <button type="button" aria-label="Close image" onClick={() => setLightbox(null)}><X /></button>
          <img src={lightbox.src} alt={lightbox.alt} />
        </div>
      )}
    </>
  );
}

export default App;
