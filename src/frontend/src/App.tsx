import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { SubscriptionPlan } from "./backend";
import { useActor } from "./hooks/useActor";

/* ─── Constants ─────────────────────────────────────────────── */
const WA_LINK =
  "https://wa.me/971557998925?text=Hi%20Chef%20Mom%2C%20I%20would%20like%20to%20place%20an%20order";
const CALL_LINK = "tel:+971557998925";
const PHONE_DISPLAY = "+971 55 799 8925";

/* ─── Reveal on scroll hook ──────────────────────────────────── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );
    // Observe all reveal elements inside this container
    const revealEls = el.querySelectorAll(".reveal");
    for (const r of revealEls) observer.observe(r);
    // Also observe the container itself if it has reveal class
    if (el.classList.contains("reveal")) observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

/* ─── WhatsApp SVG Icon ──────────────────────────────────────── */
function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/* ─── Star Rating ────────────────────────────────────────────── */
function Stars({ count = 5 }: { count?: number }) {
  return (
    <span className="flex gap-0.5">
      {Array.from({ length: count }, (_, i) => i).map((i) => (
        <svg
          key={`star-${i}`}
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-4 h-4 text-gold-DEFAULT"
          aria-hidden="true"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </span>
  );
}

/* ─── Section Wrapper ────────────────────────────────────────── */
function Section({
  id,
  className = "",
  style,
  children,
}: {
  id?: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const ref = useReveal();
  return (
    <section
      id={id}
      ref={ref}
      style={style}
      className={`py-20 md:py-28 ${className}`}
    >
      {children}
    </section>
  );
}

/* ─── WhatsApp Button ────────────────────────────────────────── */
function WAButton({
  className = "",
  size = "default",
  "data-ocid": ocid,
}: {
  className?: string;
  size?: "default" | "lg" | "sm";
  "data-ocid"?: string;
}) {
  const sizeClasses =
    size === "lg"
      ? "px-8 py-4 text-base"
      : size === "sm"
        ? "px-4 py-2 text-sm"
        : "px-6 py-3 text-sm";

  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      data-ocid={ocid}
      className={`inline-flex items-center gap-2 rounded-full font-heading font-semibold bg-charcoal-DEFAULT text-ivory-DEFAULT border border-charcoal-DEFAULT/20 shadow-gold-glow hover:shadow-gold-glow-hover hover:bg-charcoal-light transition-all duration-300 ${sizeClasses} ${className}`}
    >
      <WhatsAppIcon className="w-4 h-4 flex-shrink-0" />
      Order on WhatsApp
    </a>
  );
}

/* ─── SectionTitle ───────────────────────────────────────────── */
function SectionTitle({
  title,
  subtitle,
  align = "center",
}: {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <div
      className={`mb-12 reveal ${align === "center" ? "text-center" : "text-left"}`}
    >
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-charcoal-DEFAULT leading-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-charcoal-soft text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      <div
        className={`mt-5 h-px ${align === "center" ? "mx-auto" : ""}`}
        style={{
          width: "80px",
          background:
            "linear-gradient(90deg, transparent, oklch(0.75 0.08 75), transparent)",
        }}
      />
    </div>
  );
}

/* ─── HEADER ─────────────────────────────────────────────────── */
function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "Menu", href: "#menu" },
    { label: "About", href: "#about" },
    { label: "Subscribe", href: "#subscription" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      data-ocid="header.panel"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-card-strong shadow-glass" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <img
              src="/assets/generated/logo-transparent.dim_400x200.png"
              alt="The Chef Mom Dubai"
              className="h-10 md:h-12 w-auto object-contain"
            />
            <div className="hidden sm:block">
              <div className="font-display text-charcoal-DEFAULT text-lg leading-tight font-bold">
                The Chef Mom
              </div>
              <div className="font-body text-charcoal-soft text-xs tracking-widest uppercase">
                Dubai
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid={`header.link.${i + 1}`}
                className="px-4 py-2 rounded-full text-sm font-heading font-medium text-charcoal-soft hover:text-charcoal-DEFAULT hover:bg-ivory-dark/60 transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <a
              href={CALL_LINK}
              data-ocid="header.call_button"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card text-charcoal-DEFAULT font-heading font-semibold text-sm hover:shadow-gold-glow transition-all duration-300 border border-gold-muted/40"
            >
              <span>📞</span>
              <span>{PHONE_DISPLAY}</span>
            </a>
            {/* Mobile menu toggle */}
            <button
              type="button"
              className="lg:hidden p-2 rounded-full glass-card"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <span
                  className={`block h-0.5 bg-charcoal-DEFAULT rounded-full transition-all duration-300 ${isOpen ? "rotate-45 translate-y-1.5" : ""}`}
                />
                <span
                  className={`block h-0.5 bg-charcoal-DEFAULT rounded-full transition-all duration-300 ${isOpen ? "opacity-0" : ""}`}
                />
                <span
                  className={`block h-0.5 bg-charcoal-DEFAULT rounded-full transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="glass-card-strong px-4 py-4 mx-4 mb-4 rounded-2xl">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              data-ocid={`header.link.${i + 1}`}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 rounded-xl text-sm font-heading font-medium text-charcoal-DEFAULT hover:bg-ivory-dark/60 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={CALL_LINK}
            data-ocid="header.call_button"
            className="mt-2 flex items-center gap-2 px-4 py-3 rounded-xl bg-charcoal-DEFAULT/5 text-charcoal-DEFAULT font-heading font-semibold text-sm"
          >
            <span>📞</span>
            <span>{PHONE_DISPLAY}</span>
          </a>
        </div>
      </div>
    </header>
  );
}

/* ─── HERO ───────────────────────────────────────────────────── */
function HeroSection() {
  const ref = useReveal();

  const badges = [
    { icon: "⭐", text: "4.9 Google Rated" },
    { icon: "🍳", text: "Freshly Cooked Daily" },
    { icon: "✨", text: "Hygienic Kitchen" },
    { icon: "🚚", text: "Timely Delivery" },
  ];

  return (
    <section
      id="hero"
      ref={ref}
      data-ocid="hero.section"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.975 0.008 75) 0%, oklch(0.95 0.018 78) 50%, oklch(0.965 0.012 80) 100%)",
      }}
    >
      {/* Background decorative elements */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top right, oklch(0.75 0.08 75) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-1/3 h-1/2 opacity-8 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom left, oklch(0.65 0.09 45) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Rating pill */}
            <div className="reveal inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-8 border border-gold-muted/30">
              <Stars />
              <span className="font-heading font-semibold text-charcoal-DEFAULT text-sm">
                4.9 · 30+ Happy Customers
              </span>
            </div>

            <h1 className="reveal reveal-delay-1 font-display text-4xl md:text-5xl lg:text-6xl text-charcoal-DEFAULT leading-tight mb-6">
              Homemade Indian Tiffin in Dubai —{" "}
              <span className="relative">
                <span
                  style={{
                    background:
                      "linear-gradient(105deg, oklch(0.75 0.08 75) 0%, oklch(0.62 0.09 55) 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Fresh, Hygienic
                </span>
              </span>{" "}
              & Full of Love
            </h1>

            <p className="reveal reveal-delay-2 text-charcoal-soft text-lg md:text-xl leading-relaxed mb-8">
              Healthy North Indian Meals Delivered Daily in Al Quoz &amp; Nearby
              Areas
            </p>

            {/* Trust badges */}
            <div className="reveal reveal-delay-3 flex flex-wrap gap-2 mb-10">
              {badges.map((b) => (
                <span
                  key={b.text}
                  className="inline-flex items-center gap-1.5 glass-card px-4 py-2 rounded-full text-sm font-heading font-medium text-charcoal-DEFAULT border border-gold-muted/25"
                >
                  <span>{b.icon}</span>
                  {b.text}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="reveal reveal-delay-4 flex flex-col sm:flex-row gap-4">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="hero.primary_button"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-charcoal-DEFAULT text-ivory-DEFAULT font-heading font-bold text-base shadow-luxury hover:shadow-gold-glow-hover hover:bg-charcoal-light transition-all duration-300 group"
              >
                <WhatsAppIcon className="w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                Order on WhatsApp
              </a>
              <a
                href={CALL_LINK}
                data-ocid="hero.secondary_button"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full glass-card text-charcoal-DEFAULT font-heading font-bold text-base border border-charcoal-DEFAULT/20 hover:shadow-gold-glow transition-all duration-300"
              >
                <span>📞</span>
                Call Now
              </a>
            </div>
          </div>

          {/* Right: Hero Image */}
          <div className="reveal reveal-delay-2 relative">
            <div
              className="relative rounded-3xl overflow-hidden shadow-luxury"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.92 0.04 75 / 0.3), oklch(0.90 0.03 60 / 0.2))",
              }}
            >
              {/* Decorative glow behind image */}
              <div
                className="absolute inset-0 rounded-3xl"
                style={{
                  background:
                    "radial-gradient(ellipse at center, oklch(0.75 0.08 75 / 0.15), transparent 70%)",
                }}
              />
              <img
                src="/assets/generated/hero-thali.dim_1200x800.jpg"
                alt="Authentic North Indian Thali – The Chef Mom Dubai"
                className="w-full h-72 md:h-96 lg:h-[28rem] object-cover rounded-3xl"
                loading="eager"
              />
              {/* Overlay pill */}
              <div className="absolute bottom-5 left-5 right-5 glass-card-strong rounded-2xl p-4 border border-white/60">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-heading font-bold text-charcoal-DEFAULT text-sm">
                      Limited Daily Slots
                    </div>
                    <div className="text-charcoal-soft text-xs">
                      Book your tiffin before 10 AM
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-charcoal-DEFAULT/8 rounded-full px-3 py-1">
                    <span className="text-xs font-heading font-bold text-gold-dark">
                      AED 15–50
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 glass-card rounded-2xl p-3 border border-gold-muted/40 shadow-gold-glow animate-float-up hidden md:block">
              <div className="flex items-center gap-2">
                <Stars />
                <span className="font-heading font-bold text-charcoal-DEFAULT text-sm">
                  4.9
                </span>
              </div>
              <div className="text-xs text-charcoal-soft mt-0.5">
                Google Rating
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── ABOUT ──────────────────────────────────────────────────── */
function AboutSection() {
  const ref = useReveal();

  const highlights = [
    "Authentic North Indian Flavors",
    "Fresh Ingredients Daily",
    "Hygienic Kitchen Practices",
    "Balanced Spices — Never Overpowering",
    "Timely Delivery, Every Single Day",
  ];

  return (
    <Section id="about" data-ocid="about.section">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="reveal relative">
            <div
              className="absolute -inset-4 rounded-3xl opacity-30"
              style={{
                background:
                  "radial-gradient(ellipse, oklch(0.75 0.08 75 / 0.4), transparent 70%)",
              }}
            />
            <div className="relative rounded-3xl overflow-hidden shadow-luxury">
              <img
                src="/assets/generated/chef-cooking.dim_800x600.jpg"
                alt="Chef Mom cooking authentic North Indian food"
                className="w-full h-80 md:h-96 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-DEFAULT/20 to-transparent" />
            </div>
            {/* Decorative quote */}
            <div className="absolute -bottom-6 -right-4 md:right-4 glass-card rounded-2xl p-4 max-w-[220px] border border-gold-muted/40 shadow-glass hidden sm:block">
              <p className="font-serif text-charcoal-DEFAULT text-sm italic leading-relaxed">
                "Made with love, served with warmth."
              </p>
            </div>
          </div>

          {/* Content */}
          <div>
            <SectionTitle title="Food Just Like Home" align="left" />
            <p className="reveal text-charcoal-soft text-lg leading-relaxed mb-8">
              At The Chef Mom Dubai, we believe every meal should feel like a
              warm hug from home. Our North Indian recipes are crafted with
              fresh, locally sourced ingredients, balanced spices, and above all
              —&nbsp;love. No preservatives, no shortcuts. Just honest,
              wholesome food delivered fresh to your door every day.
            </p>
            <p className="reveal reveal-delay-1 text-charcoal-soft text-base leading-relaxed mb-8">
              Bringing the taste of home to your busy Dubai life. Whether
              you&apos;re a working professional, a student, or a family missing
              the comfort of home-cooked meals — Chef Mom is here.
            </p>

            <ul className="reveal reveal-delay-2 space-y-3 mb-10">
              {highlights.map((h, i) => (
                <li
                  key={h}
                  className={`flex items-center gap-3 reveal reveal-delay-${i + 1}`}
                >
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.75 0.08 75), oklch(0.65 0.09 55))",
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="3"
                      className="w-3 h-3"
                      aria-hidden="true"
                    >
                      <polyline points="20,6 9,17 4,12" />
                    </svg>
                  </span>
                  <span className="font-heading font-medium text-charcoal-DEFAULT text-sm">
                    {h}
                  </span>
                </li>
              ))}
            </ul>

            <WAButton
              data-ocid="about.primary_button"
              className="reveal reveal-delay-3"
              size="lg"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ─── MENU ───────────────────────────────────────────────────── */
function MenuSection() {
  const ref = useReveal();

  const menuItems = [
    {
      id: 1,
      name: "Veg Tiffin",
      desc: "A wholesome daily veg tiffin with dal, sabzi, roti, rice & salad. Nourishing and balanced.",
      price: "AED 15–25",
      img: "/assets/generated/tiffin-box.dim_800x800.jpg",
      tag: "Popular",
    },
    {
      id: 2,
      name: "Special Thali",
      desc: "Indulge in our signature thali with extra curries, fresh roti, dessert & papad.",
      price: "AED 25–40",
      img: "/assets/generated/hero-thali.dim_1200x800.jpg",
      tag: "Chef's Pick",
    },
    {
      id: 3,
      name: "Daily Lunch Box",
      desc: "Fresh-cooked office-ready lunch box. Delivered hot by noon. Perfect for busy professionals.",
      price: "AED 20–35",
      img: "/assets/generated/delivery-boxes.dim_800x600.jpg",
      tag: "Office Favourite",
    },
    {
      id: 4,
      name: "Corporate Meal Orders",
      desc: "Bulk meal orders for offices & teams. Custom menus, flexible quantities, same-day delivery.",
      price: "AED 15–30/person",
      img: "/assets/generated/food-spread.dim_800x600.jpg",
      tag: "Bulk Orders",
    },
    {
      id: 5,
      name: "Weekly Subscription Plan",
      desc: "7-day tiffin plan. Save more, eat better every day. No daily ordering hassle.",
      price: "From AED 350/week",
      img: "/assets/generated/dal-naan.dim_800x600.jpg",
      tag: "Best Value",
    },
    {
      id: 6,
      name: "Monthly Subscription Plan",
      desc: "30-day home-food plan. Maximum savings, guaranteed daily freshness, zero stress.",
      price: "From AED 1200/month",
      img: "/assets/generated/tiffin-box.dim_800x800.jpg",
      tag: "Max Savings",
    },
  ];

  return (
    <Section
      id="menu"
      className="relative"
      style={
        {
          background:
            "linear-gradient(180deg, oklch(0.975 0.008 75) 0%, oklch(0.96 0.014 76) 100%)",
        } as React.CSSProperties
      }
    >
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-ocid="menu.section">
          <SectionTitle
            title="Our Menu"
            subtitle="Freshly cooked every morning. Choose your plan or order à la carte."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems.map((item, idx) => (
              <div
                key={item.id}
                data-ocid={`menu.item.${item.id}`}
                className={`glass-card rounded-3xl overflow-hidden reveal reveal-delay-${Math.min(idx + 1, 6)}`}
              >
                {/* Image */}
                <div className="relative overflow-hidden h-48">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-DEFAULT/30 to-transparent" />
                  <span className="absolute top-3 right-3 glass-card-strong text-xs font-heading font-semibold px-3 py-1 rounded-full text-charcoal-DEFAULT border border-gold-muted/30">
                    {item.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-display text-charcoal-DEFAULT text-lg font-semibold leading-tight">
                      {item.name}
                    </h3>
                    <span
                      className="text-sm font-heading font-bold whitespace-nowrap flex-shrink-0 px-2.5 py-1 rounded-full"
                      style={{
                        background: "oklch(0.75 0.08 75 / 0.15)",
                        color: "oklch(0.45 0.09 60)",
                      }}
                    >
                      {item.price}
                    </span>
                  </div>
                  <p className="text-charcoal-soft text-sm leading-relaxed mb-4">
                    {item.desc}
                  </p>
                  <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid={`menu.order_button.${item.id}`}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full border border-charcoal-DEFAULT/20 text-charcoal-DEFAULT font-heading font-semibold text-sm hover:bg-charcoal-DEFAULT hover:text-ivory-DEFAULT transition-all duration-300 hover:shadow-gold-glow"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    Order on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 reveal">
            <WAButton size="lg" data-ocid="menu.primary_button" />
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ─── WHY CHOOSE US ──────────────────────────────────────────── */
function FeaturesSection() {
  const ref = useReveal();

  const features = [
    {
      icon: "⭐",
      title: "4.9 Google Rated",
      desc: "30+ happy customers trust us every day",
    },
    {
      icon: "🏠",
      title: "Homemade Taste",
      desc: "Recipes passed down with love and tradition",
    },
    {
      icon: "✨",
      title: "Hygienic Kitchen",
      desc: "Food-safe preparation, every single day",
    },
    {
      icon: "🌿",
      title: "Fresh Ingredients",
      desc: "Sourced fresh, cooked same morning",
    },
    {
      icon: "🌶",
      title: "Balanced Spices",
      desc: "Flavourful but never overpowering",
    },
    {
      icon: "💰",
      title: "Affordable",
      desc: "Full wholesome meals from just AED 15",
    },
    {
      icon: "🚚",
      title: "Timely Delivery",
      desc: "On-time, every time — guaranteed",
    },
    {
      icon: "🥗",
      title: "Vegetarian Options",
      desc: "100% vegetarian tiffins available",
    },
  ];

  return (
    <Section id="features">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-ocid="features.section">
          <SectionTitle
            title="Why The Chef Mom?"
            subtitle="8 reasons Dubai families choose us for their daily meals."
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {features.map((f, i) => (
              <div
                key={f.title}
                data-ocid={`features.item.${i + 1}`}
                className={`glass-card rounded-2xl p-5 text-center reveal reveal-delay-${Math.min(i + 1, 6)} group`}
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {f.icon}
                </div>
                <h3 className="font-heading font-bold text-charcoal-DEFAULT text-sm mb-1.5">
                  {f.title}
                </h3>
                <p className="text-charcoal-soft text-xs leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ─── REVIEWS ────────────────────────────────────────────────── */
function ReviewsSection() {
  const ref = useReveal();

  const reviews = [
    {
      id: 1,
      quote:
        "Tastes just like homemade. I haven't missed a single day in 3 months! The dal makhani is absolutely divine.",
      name: "Priya S.",
      location: "Al Quoz",
    },
    {
      id: 2,
      quote:
        "Fresh, healthy, and prepared with complete hygiene. Best tiffin in Dubai — nothing comes close!",
      name: "Rajesh M.",
      location: "Dubai",
    },
    {
      id: 3,
      quote:
        "Authentic North Indian food. The dal makhani is absolutely heavenly. Feels like mom's cooking!",
      name: "Anjali K.",
      location: "Business Bay",
    },
    {
      id: 4,
      quote:
        "Timely deliveries and clean, professional service. Highly recommended for anyone missing home food.",
      name: "Suresh T.",
      location: "Al Quoz",
    },
  ];

  return (
    <Section id="reviews">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-ocid="reviews.section">
          <SectionTitle
            title="What Our Customers Say"
            subtitle="Real reviews from real customers who love our food."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {reviews.map((r, i) => (
              <div
                key={r.id}
                data-ocid={`reviews.item.${r.id}`}
                className={`glass-card rounded-3xl p-6 reveal reveal-delay-${i + 1}`}
              >
                <Stars />
                <p className="mt-4 text-charcoal-DEFAULT text-sm leading-relaxed italic font-serif">
                  &ldquo;{r.quote}&rdquo;
                </p>
                <div className="mt-4 pt-4 border-t border-gold-muted/20">
                  <div className="font-heading font-bold text-charcoal-DEFAULT text-sm">
                    {r.name}
                  </div>
                  <div className="text-charcoal-soft text-xs mt-0.5">
                    {r.location}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary bar */}
          <div className="reveal mt-10 glass-card rounded-2xl p-6 text-center border border-gold-muted/30">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-6">
              <div className="text-center">
                <div className="font-display text-4xl text-charcoal-DEFAULT font-bold">
                  4.9
                </div>
                <Stars />
                <div className="text-xs text-charcoal-soft mt-1">
                  Average Rating
                </div>
              </div>
              <div
                className="hidden sm:block w-px h-12 opacity-20"
                style={{ background: "oklch(0.18 0.012 55)" }}
              />
              <div className="text-center">
                <div className="font-display text-4xl text-charcoal-DEFAULT font-bold">
                  30+
                </div>
                <div className="text-xs text-charcoal-soft mt-1">
                  Happy Customers
                </div>
              </div>
              <div
                className="hidden sm:block w-px h-12 opacity-20"
                style={{ background: "oklch(0.18 0.012 55)" }}
              />
              <div className="text-center">
                <div className="font-display text-2xl text-charcoal-DEFAULT font-bold">
                  Google
                </div>
                <div className="text-xs text-charcoal-soft mt-1">
                  Verified Reviews
                </div>
              </div>
            </div>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="reviews.primary_button"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-charcoal-DEFAULT text-ivory-DEFAULT font-heading font-bold text-sm shadow-luxury hover:shadow-gold-glow-hover hover:bg-charcoal-light transition-all duration-300"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Join Our Happy Customers → Order on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ─── SUBSCRIPTION ───────────────────────────────────────────── */
function SubscriptionSection() {
  const ref = useReveal();
  const { actor } = useActor();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [plan, setPlan] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const planMap: Record<string, SubscriptionPlan> = {
    weekly: SubscriptionPlan.weekly,
    monthly: SubscriptionPlan.monthly,
    custom: SubscriptionPlan.custom,
    corporate: SubscriptionPlan.corporate,
  };

  const plans = [
    {
      id: "weekly",
      title: "Weekly Plan",
      price: "AED 350/week",
      desc: "7-day tiffin subscription. Fresh meals delivered daily, Monday to Sunday.",
      icon: "📅",
    },
    {
      id: "monthly",
      title: "Monthly Plan",
      price: "AED 1200/month",
      desc: "30-day plan for maximum savings. Best value for daily home-food.",
      icon: "🗓",
    },
    {
      id: "custom",
      title: "Custom Plan",
      price: "Flexible pricing",
      desc: "Tailored to your schedule and preferences. Tell us what you need.",
      icon: "✏️",
    },
    {
      id: "corporate",
      title: "Corporate Order",
      price: "AED 15–30/person",
      desc: "Bulk meals for offices and teams. Custom menus and flexible quantities.",
      icon: "🏢",
    },
  ];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !phone || !location || !plan) {
      toast.error("Please fill in all fields.");
      return;
    }
    setIsSubmitting(true);
    setError(false);
    try {
      if (actor) {
        await actor.submitEnquiry(name, phone, location, planMap[plan]);
      }
      setSubmitted(true);
      toast.success("Enquiry submitted! We'll WhatsApp you shortly. 🎉");
    } catch (err) {
      console.error(err);
      setError(true);
      toast.error("Something went wrong. Please try WhatsApp directly.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Section id="subscription">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-ocid="subscription.section">
          <SectionTitle
            title="Daily Meals Without the Daily Stress"
            subtitle="Choose a subscription plan that fits your life. We handle the rest."
          />

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Plans */}
            <div className="reveal space-y-4">
              {plans.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  className={`glass-card rounded-2xl p-5 flex gap-4 items-start reveal reveal-delay-${i + 1} cursor-pointer hover:shadow-gold-glow transition-all duration-300 w-full text-left`}
                  onClick={() => setPlan(p.id)}
                  style={
                    plan === p.id
                      ? {
                          borderColor: "oklch(0.75 0.08 75 / 0.6)",
                          boxShadow:
                            "0 0 0 1px oklch(0.75 0.08 75 / 0.4), 0 8px 32px rgba(28,26,24,0.08)",
                        }
                      : {}
                  }
                >
                  <div className="text-2xl">{p.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-heading font-bold text-charcoal-DEFAULT text-base">
                        {p.title}
                      </h3>
                      <span
                        className="text-xs font-heading font-semibold px-2.5 py-1 rounded-full"
                        style={{
                          background: "oklch(0.75 0.08 75 / 0.15)",
                          color: "oklch(0.45 0.09 60)",
                        }}
                      >
                        {p.price}
                      </span>
                    </div>
                    <p className="text-charcoal-soft text-sm leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* Form */}
            <div className="reveal reveal-delay-2">
              <div className="glass-card-strong rounded-3xl p-8 border border-gold-muted/30">
                {submitted ? (
                  <div
                    data-ocid="subscription.success_state"
                    className="text-center py-8"
                  >
                    <div className="text-5xl mb-4">🎉</div>
                    <h3 className="font-display text-2xl text-charcoal-DEFAULT font-bold mb-2">
                      Enquiry Received!
                    </h3>
                    <p className="text-charcoal-soft mb-6 leading-relaxed">
                      Thank you {name}! We&apos;ll WhatsApp you at{" "}
                      <strong>{phone}</strong> to confirm your tiffin plan.
                    </p>
                    <a
                      href={WA_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-charcoal-DEFAULT text-ivory-DEFAULT font-heading font-bold text-sm hover:bg-charcoal-light transition-all duration-300"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      Also Chat on WhatsApp
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <h3 className="font-display text-xl text-charcoal-DEFAULT font-semibold mb-1">
                        Start Your Tiffin Plan
                      </h3>
                      <p className="text-charcoal-soft text-sm">
                        Fill in your details and we&apos;ll get back to you on
                        WhatsApp.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <Label
                        htmlFor="sub-name"
                        className="font-heading text-charcoal-DEFAULT font-medium text-sm"
                      >
                        Full Name *
                      </Label>
                      <Input
                        id="sub-name"
                        data-ocid="subscription.name_input"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        required
                        className="rounded-xl border-gold-muted/30 bg-white/60 focus:ring-gold-DEFAULT/30 text-charcoal-DEFAULT placeholder:text-charcoal-soft/50"
                      />
                    </div>

                    <div className="space-y-1">
                      <Label
                        htmlFor="sub-phone"
                        className="font-heading text-charcoal-DEFAULT font-medium text-sm"
                      >
                        Phone Number *
                      </Label>
                      <Input
                        id="sub-phone"
                        data-ocid="subscription.phone_input"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+971 50 123 4567"
                        type="tel"
                        required
                        className="rounded-xl border-gold-muted/30 bg-white/60 focus:ring-gold-DEFAULT/30 text-charcoal-DEFAULT placeholder:text-charcoal-soft/50"
                      />
                    </div>

                    <div className="space-y-1">
                      <Label
                        htmlFor="sub-location"
                        className="font-heading text-charcoal-DEFAULT font-medium text-sm"
                      >
                        Your Location *
                      </Label>
                      <Input
                        id="sub-location"
                        data-ocid="subscription.location_input"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Al Quoz, Business Bay..."
                        required
                        className="rounded-xl border-gold-muted/30 bg-white/60 focus:ring-gold-DEFAULT/30 text-charcoal-DEFAULT placeholder:text-charcoal-soft/50"
                      />
                    </div>

                    <div className="space-y-1">
                      <Label
                        htmlFor="sub-plan"
                        className="font-heading text-charcoal-DEFAULT font-medium text-sm"
                      >
                        Plan Interested In *
                      </Label>
                      <Select value={plan} onValueChange={setPlan}>
                        <SelectTrigger
                          id="sub-plan"
                          data-ocid="subscription.plan_select"
                          className="rounded-xl border-gold-muted/30 bg-white/60 text-charcoal-DEFAULT"
                        >
                          <SelectValue placeholder="Choose a plan..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="weekly">
                            Weekly Plan — AED 350/week
                          </SelectItem>
                          <SelectItem value="monthly">
                            Monthly Plan — AED 1200/month
                          </SelectItem>
                          <SelectItem value="custom">
                            Custom Plan — Flexible
                          </SelectItem>
                          <SelectItem value="corporate">
                            Corporate Order — Bulk Pricing
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {error && (
                      <p
                        data-ocid="subscription.error_state"
                        className="text-sm text-destructive bg-destructive/8 rounded-xl p-3"
                      >
                        Something went wrong. Please try WhatsApp directly.
                      </p>
                    )}

                    <Button
                      type="submit"
                      data-ocid="subscription.submit_button"
                      disabled={isSubmitting}
                      className="w-full rounded-full py-3 h-auto bg-charcoal-DEFAULT text-ivory-DEFAULT font-heading font-bold text-base hover:bg-charcoal-light shadow-luxury hover:shadow-gold-glow-hover transition-all duration-300"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <svg
                            className="animate-spin w-4 h-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden="true"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                            />
                          </svg>
                          Submitting...
                        </span>
                      ) : (
                        "Start My Tiffin Plan →"
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ─── DELIVERY AREAS ─────────────────────────────────────────── */
function DeliverySection() {
  const ref = useReveal();

  const areas = [
    "Al Quoz Industrial Area",
    "Al Quoz Residential",
    "Business Bay",
    "Downtown Dubai",
    "DIFC",
    "Jumeirah",
    "Dubai Marina",
    "Nearby Areas",
  ];

  return (
    <Section id="delivery">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-ocid="delivery.section">
          <SectionTitle
            title="We Deliver To You"
            subtitle="Covering Al Quoz and surrounding areas — daily, on time."
          />

          <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <div className="reveal grid grid-cols-2 gap-3 mb-8">
                {areas.map((area, i) => (
                  <div
                    key={area}
                    className={`glass-card rounded-2xl px-4 py-3 flex items-center gap-2.5 reveal reveal-delay-${Math.min(i + 1, 6)}`}
                  >
                    <span className="text-base">📍</span>
                    <span className="font-heading font-medium text-charcoal-DEFAULT text-sm">
                      {area}
                    </span>
                  </div>
                ))}
              </div>

              <div className="reveal glass-card rounded-2xl p-5 mb-6 border border-gold-muted/30">
                <h3 className="font-heading font-bold text-charcoal-DEFAULT mb-3 text-sm uppercase tracking-wider">
                  Delivery Timings
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">🌞</span>
                    <div>
                      <div className="font-heading font-semibold text-charcoal-DEFAULT text-sm">
                        Lunch Delivery
                      </div>
                      <div className="text-charcoal-soft text-xs">
                        By 12:30 PM daily
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-lg">🌙</span>
                    <div>
                      <div className="font-heading font-semibold text-charcoal-DEFAULT text-sm">
                        Dinner Delivery
                      </div>
                      <div className="text-charcoal-soft text-xs">
                        By 7:30 PM daily
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <p className="reveal text-charcoal-soft text-sm mb-6">
                Not sure if we deliver to your area? Message us on WhatsApp to
                confirm.
              </p>

              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="delivery.primary_button"
                className="reveal inline-flex items-center gap-2 px-8 py-4 rounded-full bg-charcoal-DEFAULT text-ivory-DEFAULT font-heading font-bold text-sm shadow-luxury hover:shadow-gold-glow-hover hover:bg-charcoal-light transition-all duration-300"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Check My Area on WhatsApp
              </a>
            </div>

            <div className="reveal reveal-delay-2 relative">
              <div className="rounded-3xl overflow-hidden shadow-luxury">
                <img
                  src="/assets/generated/delivery-boxes.dim_800x600.jpg"
                  alt="Tiffin delivery service in Dubai"
                  className="w-full h-64 md:h-80 object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 glass-card rounded-2xl p-4 border border-gold-muted/40 shadow-glass hidden sm:block">
                <div className="font-heading font-bold text-charcoal-DEFAULT text-sm">
                  On-Time Guarantee
                </div>
                <div className="text-charcoal-soft text-xs mt-0.5">
                  Every delivery, every day
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ─── GALLERY ────────────────────────────────────────────────── */
function GallerySection() {
  const ref = useReveal();

  const images = [
    {
      id: 1,
      src: "/assets/generated/food-spread.dim_800x600.jpg",
      alt: "North Indian food spread",
    },
    {
      id: 2,
      src: "/assets/generated/tiffin-box.dim_800x800.jpg",
      alt: "Premium tiffin box",
    },
    {
      id: 3,
      src: "/assets/generated/kitchen-clean.dim_800x600.jpg",
      alt: "Hygienic kitchen",
    },
    {
      id: 4,
      src: "/assets/generated/dal-naan.dim_800x600.jpg",
      alt: "Dal and fresh naan",
    },
    {
      id: 5,
      src: "/assets/generated/chef-cooking.dim_800x600.jpg",
      alt: "Chef preparing meals",
    },
    {
      id: 6,
      src: "/assets/generated/delivery-boxes.dim_800x600.jpg",
      alt: "Ready for delivery",
    },
  ];

  return (
    <Section id="gallery">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-ocid="gallery.section">
          <SectionTitle
            title="Fresh From Our Kitchen"
            subtitle="A glimpse into our daily cooking, packaging, and delivery."
          />

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {images.map((img, i) => (
              <div
                key={img.id}
                data-ocid={`gallery.item.${img.id}`}
                className={`reveal reveal-delay-${Math.min(i + 1, 6)} group overflow-hidden rounded-2xl shadow-glass`}
              >
                <div className="relative overflow-hidden aspect-square">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-charcoal-DEFAULT/0 group-hover:bg-charcoal-DEFAULT/10 transition-all duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ─── ORDER PROCESS ──────────────────────────────────────────── */
function ProcessSection() {
  const ref = useReveal();

  const steps = [
    {
      id: 1,
      num: "01",
      title: "Choose Your Plan",
      desc: "Browse our menu and pick the tiffin plan that suits your appetite and schedule.",
      icon: "🍽",
    },
    {
      id: 2,
      num: "02",
      title: "Confirm on WhatsApp",
      desc: "Message us your details — name, address, and preferred start date. We'll confirm in minutes.",
      icon: "💬",
    },
    {
      id: 3,
      num: "03",
      title: "Get Fresh Meals Delivered",
      desc: "Enjoy hot, home-cooked food delivered to your door — every single day.",
      icon: "🚚",
    },
  ];

  return (
    <Section id="process">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-ocid="process.section">
          <SectionTitle
            title="How It Works"
            subtitle="Start enjoying homemade tiffin in just 3 simple steps."
          />

          {/* Urgency badge */}
          <div className="reveal flex justify-center mb-10">
            <div
              className="glass-card inline-flex items-center gap-2 px-5 py-2.5 rounded-full border"
              style={{ borderColor: "oklch(0.65 0.09 45 / 0.4)" }}
            >
              <span className="text-sm">⚠️</span>
              <span className="font-heading font-semibold text-charcoal-DEFAULT text-sm">
                Limited Daily Slots Available — Book Yours Today
              </span>
            </div>
          </div>

          {/* Steps */}
          <div className="relative">
            {/* Connector line */}
            <div
              className="hidden md:block absolute top-16 left-1/6 right-1/6 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, oklch(0.75 0.08 75 / 0.4), oklch(0.75 0.08 75 / 0.4), transparent)",
              }}
            />

            <div className="grid md:grid-cols-3 gap-8">
              {steps.map((step, i) => (
                <div
                  key={step.id}
                  data-ocid={`process.item.${step.id}`}
                  className={`reveal reveal-delay-${i + 1} text-center`}
                >
                  <div className="relative inline-flex mb-6">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-gold-glow"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.975 0.008 75), oklch(0.95 0.015 76))",
                        border: "1px solid oklch(0.75 0.08 75 / 0.4)",
                      }}
                    >
                      {step.icon}
                    </div>
                    <div
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-heading font-bold text-ivory-DEFAULT"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.75 0.08 75), oklch(0.60 0.09 65))",
                      }}
                    >
                      {i + 1}
                    </div>
                  </div>
                  <h3 className="font-heading font-bold text-charcoal-DEFAULT text-lg mb-3">
                    {step.title}
                  </h3>
                  <p className="text-charcoal-soft text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-12 reveal">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="process.primary_button"
              className="inline-flex items-center gap-2.5 px-10 py-4 rounded-full bg-charcoal-DEFAULT text-ivory-DEFAULT font-heading font-bold text-base shadow-luxury hover:shadow-gold-glow-hover hover:bg-charcoal-light transition-all duration-300"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Order on WhatsApp Now
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ─── CONTACT ────────────────────────────────────────────────── */
function ContactSection() {
  const ref = useReveal();

  return (
    <Section id="contact">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-ocid="contact.section">
          <SectionTitle
            title="Get In Touch"
            subtitle="We're here to answer any questions and help you get started."
          />

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* Contact Info */}
            <div className="reveal space-y-4">
              <a
                href={CALL_LINK}
                data-ocid="contact.call_button"
                className="glass-card flex items-center gap-4 p-5 rounded-2xl hover:shadow-gold-glow transition-all duration-300 group"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{
                    background: "oklch(0.75 0.08 75 / 0.15)",
                  }}
                >
                  📞
                </div>
                <div>
                  <div className="font-heading font-bold text-charcoal-DEFAULT text-base group-hover:text-gold-dark transition-colors">
                    {PHONE_DISPLAY}
                  </div>
                  <div className="text-charcoal-soft text-xs mt-0.5">
                    Click to call directly
                  </div>
                </div>
              </a>

              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.whatsapp_button"
                className="glass-card flex items-center gap-4 p-5 rounded-2xl hover:shadow-gold-glow transition-all duration-300 group"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: "oklch(0.75 0.08 75 / 0.15)" }}
                >
                  <WhatsAppIcon className="w-6 h-6 text-charcoal-DEFAULT" />
                </div>
                <div>
                  <div className="font-heading font-bold text-charcoal-DEFAULT text-base group-hover:text-gold-dark transition-colors">
                    WhatsApp Us
                  </div>
                  <div className="text-charcoal-soft text-xs mt-0.5">
                    Fastest way to order &amp; enquire
                  </div>
                </div>
              </a>

              <div className="glass-card flex items-start gap-4 p-5 rounded-2xl">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0 mt-0.5"
                  style={{ background: "oklch(0.75 0.08 75 / 0.15)" }}
                >
                  📍
                </div>
                <div>
                  <div className="font-heading font-bold text-charcoal-DEFAULT text-base mb-0.5">
                    Our Kitchen
                  </div>
                  <div className="text-charcoal-soft text-sm leading-relaxed">
                    Kitchen Works, Al Quoz Industrial Area 4,
                    <br />
                    Al Quoz, Dubai, UAE
                  </div>
                </div>
              </div>

              <div className="glass-card flex items-center gap-4 p-5 rounded-2xl">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: "oklch(0.75 0.08 75 / 0.15)" }}
                >
                  🕗
                </div>
                <div>
                  <div className="font-heading font-bold text-charcoal-DEFAULT text-base mb-0.5">
                    Opening Hours
                  </div>
                  <div className="text-charcoal-soft text-sm">
                    Open Daily · Closes 8:00 PM
                  </div>
                </div>
              </div>

              {/* Quick order */}
              <div
                className="glass-card-strong rounded-2xl p-5 border"
                style={{ borderColor: "oklch(0.75 0.08 75 / 0.4)" }}
              >
                <p className="font-heading font-semibold text-charcoal-DEFAULT text-sm mb-3">
                  Ready to order?
                </p>
                <div className="flex gap-3">
                  <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full bg-charcoal-DEFAULT text-ivory-DEFAULT font-heading font-bold text-sm hover:bg-charcoal-light transition-all duration-300"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    WhatsApp
                  </a>
                  <a
                    href={CALL_LINK}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full glass-card text-charcoal-DEFAULT font-heading font-bold text-sm border border-charcoal-DEFAULT/20 hover:shadow-gold-glow transition-all duration-300"
                  >
                    <span>📞</span>
                    Call Now
                  </a>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="reveal reveal-delay-2">
              <div
                className="rounded-3xl overflow-hidden shadow-luxury border border-gold-muted/20"
                data-ocid="contact.map_marker"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3611.1!2d55.2!3d25.15!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f69a6e4a1c5c5%3A0x1!2sAl+Quoz+Industrial+Area+4%2C+Dubai!5e0!3m2!1sen!2sae!4v1"
                  width="100%"
                  height="380"
                  style={{
                    border: 0,
                    filter: "saturate(0.7) brightness(1.05)",
                  }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="The Chef Mom Dubai Location"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ─── FOOTER ─────────────────────────────────────────────────── */
function Footer() {
  const year = new Date().getFullYear();

  const links = [
    { label: "Menu", href: "#menu" },
    { label: "About", href: "#about" },
    { label: "Subscribe", href: "#subscription" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer
      data-ocid="footer.panel"
      className="relative"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.975 0.008 75) 0%, oklch(0.955 0.018 72) 100%)",
      }}
    >
      <div className="gold-line" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {/* Brand */}
          <div>
            <img
              src="/assets/generated/logo-transparent.dim_400x200.png"
              alt="The Chef Mom Dubai"
              className="h-12 w-auto object-contain mb-3"
            />
            <p className="text-charcoal-soft text-sm leading-relaxed mb-4">
              Homemade Indian Tiffin in Dubai
            </p>
            <p className="text-charcoal-soft text-xs">
              Kitchen Works, Al Quoz Industrial Area 4,
              <br />
              Al Quoz, Dubai, UAE
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-charcoal-DEFAULT text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-charcoal-soft text-sm hover:text-charcoal-DEFAULT transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-charcoal-DEFAULT text-sm uppercase tracking-wider mb-4">
              Order Now
            </h4>
            <div className="space-y-3">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-charcoal-soft text-sm hover:text-charcoal-DEFAULT transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp: {PHONE_DISPLAY}
              </a>
              <a
                href={CALL_LINK}
                className="flex items-center gap-2 text-charcoal-soft text-sm hover:text-charcoal-DEFAULT transition-colors"
              >
                📞 {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>

        <div className="gold-line my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-charcoal-soft">
          <p>© {year} The Chef Mom Dubai · All rights reserved.</p>
          <p>
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "thechefmomdubai.com")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-charcoal-DEFAULT transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ─── FLOATING WHATSAPP ──────────────────────────────────────── */
function FloatingWhatsApp() {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      data-ocid="floating.whatsapp_button"
      className="fixed bottom-24 md:bottom-8 right-5 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-luxury transition-all duration-300 hover:scale-110 whatsapp-pulse relative"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.52 0.14 145), oklch(0.45 0.14 145))",
        boxShadow:
          "0 8px 24px rgba(37, 211, 102, 0.3), 0 4px 8px rgba(0,0,0,0.15)",
      }}
      aria-label="Order on WhatsApp"
    >
      <WhatsAppIcon className="w-7 h-7 text-white" />
    </a>
  );
}

/* ─── MOBILE STICKY BAR ──────────────────────────────────────── */
function MobileStickyBar() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden glass-card-strong border-t border-gold-muted/20 px-4 py-3 pb-safe"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="flex gap-3">
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="mobile_bar.whatsapp_button"
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full bg-charcoal-DEFAULT text-ivory-DEFAULT font-heading font-bold text-sm hover:bg-charcoal-light transition-all duration-300 shadow-glass"
        >
          <WhatsAppIcon className="w-4 h-4" />
          Order on WhatsApp
        </a>
        <a
          href={CALL_LINK}
          data-ocid="mobile_bar.call_button"
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full glass-card text-charcoal-DEFAULT font-heading font-bold text-sm border border-charcoal-DEFAULT/20 hover:shadow-gold-glow transition-all duration-300"
        >
          <span>📞</span>
          Call Now
        </a>
      </div>
    </div>
  );
}

/* ─── APP ────────────────────────────────────────────────────── */
export default function App() {
  return (
    <div className="relative min-h-screen">
      <Toaster position="top-right" richColors />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <FeaturesSection />
        <ReviewsSection />
        <SubscriptionSection />
        <DeliverySection />
        <GallerySection />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileStickyBar />
    </div>
  );
}
