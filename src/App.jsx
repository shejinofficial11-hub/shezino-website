import React, { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  NavLink,
  Link,
  useLocation,
} from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Analytics } from "@vercel/analytics/react";

import Home from "./Home.jsx";
import About from "./About.jsx";
import Services from "./Services.jsx";
import Labs from "./Labs.jsx";
import Team from "./Team.jsx";
import Opportunities from "./Opportunities.jsx";
import Contact from "./Contact.jsx";
import PrivacyPolicy from "./PrivacyPolicy.jsx";
import Terms from "./Terms.jsx";
import Footer from "./Footer.jsx";
import {
  BrandPreloader,
  RouteProgressBar,
} from "./components/BrandPreloader.jsx";

import "./App.css";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Team", path: "/team" },
  { label: "Labs", path: "/labs" },
  { label: "Opportunities", path: "/opportunities" },
];

const COOKIE_NOTICE_KEY = "shezino_cookie_notice_ack_v1";

const ROUTE_SEO = {
  "/": {
    title: "SHEZINO — Build. Connect. Deliver.",
    description:
      "Engineering custom software, web and mobile platforms, and intelligent AI & IoT products for businesses and institutions in India.",
  },
  "/about": {
    title: "About SHEZINO — Vision, Craft & Chennai Engineering Roots",
    description:
      "Discover SHEZINO's story, engineering values, and MSME & StartupTN recognized product-first mission from Chennai, Tamil Nadu.",
  },
  "/services": {
    title: "Engineering Services — Web, Mobile, AI & Custom Software | SHEZINO",
    description:
      "Partner with SHEZINO for custom web and mobile applications, enterprise automation, scalable architectures, and applied AI & IoT delivery.",
  },
  "/team": {
    title: "Our Team — Builders, Engineers & Creators at SHEZINO",
    description:
      "Meet the product engineers, designers, and technology leaders driving innovation across SHEZINO Services and SHEZINO Labs.",
  },
  "/labs": {
    title: "SHEZINO Labs — Connect, Acadex, Vitalis & Learnix",
    description:
      "Explore in-house digital platforms engineered inside SHEZINO Labs, including Connect, Acadex, Vitalis, and Learnix.",
  },
  "/opportunities": {
    title: "Careers, Campus Workshops & Partnerships | SHEZINO",
    description:
      "Explore open engineering roles, internships, campus workshops, and institutional MoUs with SHEZINO in Chennai.",
  },
  "/contact": {
    title: "Contact SHEZINO — Start a Project or Collaboration",
    description:
      "Connect with SHEZINO via team@shezino.in or +91 81220 70765 for technology services, Labs pilots, institutional partnerships, or careers.",
  },
  "/privacy": {
    title: "Privacy & Cookie Policy | SHEZINO",
    description:
      "Read how SHEZINO collects, protects, and responsibly handles enquiries and personal contact information.",
  },
  "/terms": {
    title: "Terms of Use | SHEZINO",
    description:
      "General terms governing the SHEZINO website, capability outlines, engineering engagements, and SHEZINO Labs pilot platforms.",
  },
};

function RouteSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const meta = ROUTE_SEO[cleanPath] || ROUTE_SEO["/"];
    const origin =
      typeof window !== "undefined" &&
      window.location.hostname.endsWith("shezino.in")
        ? "https://www.shezino.in"
        : typeof window !== "undefined"
          ? window.location.origin
          : "https://www.shezino.in";
    const canonicalUrl = `${origin}${cleanPath === "/" ? "/" : cleanPath}`;

    document.title = meta.title;

    const updateMeta = (selector, attrName, attrValue, content) => {
      let tag = document.head.querySelector(selector);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attrName, attrValue);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    updateMeta('meta[name="description"]', "name", "description", meta.description);
    updateMeta('meta[property="og:title"]', "property", "og:title", meta.title);
    updateMeta(
      'meta[property="og:description"]',
      "property",
      "og:description",
      meta.description
    );
    updateMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    updateMeta('meta[name="twitter:title"]', "name", "twitter:title", meta.title);
    updateMeta(
      'meta[name="twitter:description"]',
      "name",
      "twitter:description",
      meta.description
    );

    let canonicalTag = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement("link");
      canonicalTag.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute("href", canonicalUrl);
  }, [pathname]);

  return null;
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function CookieNotice() {
  const [visible, setVisible] = useState(() => {
    try {
      return window.localStorage.getItem(COOKIE_NOTICE_KEY) !== "1";
    } catch {
      return false;
    }
  });

  if (!visible) return null;

  const handleAcknowledge = () => {
    try {
      window.localStorage.setItem(COOKIE_NOTICE_KEY, "1");
    } catch {
      // Ignore storage failures gracefully
    }
    setVisible(false);
  };

  return (
    <aside
      className="sz-cookie-notice"
      role="region"
      aria-label="Essential cookies notice"
    >
      <p>
        We use essential browser storage to ensure reliable navigation with zero
        ad-tracking cookies. Read our{" "}
        <Link to="/privacy#cookies">Privacy &amp; Cookie Notice</Link>.
      </p>
      <button
        type="button"
        className="sz-cookie-btn"
        onClick={handleAcknowledge}
      >
        Okay
      </button>
    </aside>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredPath, setHoveredPath] = useState(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 12;
      setScrolled((prev) => (prev === next ? prev : next));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sz-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="sz-header-inner">
        <nav className="sz-navbar" aria-label="Main navigation">
          <Link to="/" className="sz-brand-logo" aria-label="SHEZINO Home">
            <img src="/shezino-logo.png" alt="SHEZINO" />
          </Link>

          <div
            className="sz-nav-dock"
            onMouseLeave={() => setHoveredPath(null)}
          >
            {navItems.map((item) => {
              const isActive =
                item.path === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.path);
              const isHighlighted = hoveredPath
                ? hoveredPath === item.path
                : isActive;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onMouseEnter={() => setHoveredPath(item.path)}
                  className={`sz-nav-link${isActive ? " is-active" : ""}${
                    isHighlighted ? " is-highlighted" : ""
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="sz-nav-gloss-pill"
                      className={`sz-nav-gloss-pill${isActive ? " is-current" : ""}`}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="sz-nav-link-text">{item.label}</span>
                </NavLink>
              );
            })}
          </div>

          <div className="sz-nav-actions">
            <Link to="/contact" className="sz-contact-btn">
              <span>Get In Touch</span>
              <ArrowUpRight size={15} className="sz-contact-arrow" aria-hidden="true" />
            </Link>

            <button
              type="button"
              className="sz-mobile-toggle"
              aria-expanded={menuOpen}
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="sz-mobile-drawer"
              initial={{ opacity: 0, y: -10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.985 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="sz-mobile-links">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    className={({ isActive }) =>
                      `sz-mobile-link${isActive ? " active" : ""}`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </NavLink>
                ))}
              </div>

              <Link to="/contact" className="sz-mobile-cta">
                <span>Get In Touch</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <BrandPreloader />
      <RouteProgressBar />
      <RouteSeo />
      <ScrollToTop />
      <Navbar />

      <main className="sz-page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/labs" element={<Labs />} />
          <Route path="/team" element={<Team />} />
          <Route path="/opportunities" element={<Opportunities />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
      <CookieNotice />
      <Analytics />
    </BrowserRouter>
  );
}
