import { createFileRoute } from "@tanstack/react-router";
import { Clock, Leaf, Menu, Quote, Star, Wheat, X } from "lucide-react";
import { useState } from "react";

import aboutAsset from "@/assets/about.jpg.asset.json";
import heroAsset from "@/assets/hero.jpg.asset.json";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison Levain — Artisan French Bakery" },
      {
        name: "description",
        content:
          "Slow-fermented sourdough, crisp baguettes and buttery pastries, baked by hand every morning at Maison Levain.",
      },
      { property: "og:title", content: "Maison Levain — Artisan French Bakery" },
      {
        property: "og:description",
        content: "Slow-fermented bread and buttery pastries, baked by hand every morning.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navLinks = [
  { href: "#benefits", label: "Why us" },
  { href: "#about", label: "About" },
  { href: "#testimonials", label: "Reviews" },
];

const features = [
  {
    icon: Wheat,
    title: "Stone-milled flour",
    text: "We work with organic, stone-milled grain from small regional mills for deeper flavour in every loaf.",
  },
  {
    icon: Clock,
    title: "48-hour fermentation",
    text: "Our doughs rest slowly on natural leaven, giving an open crumb, a crackling crust and bread that keeps.",
  },
  {
    icon: Leaf,
    title: "Nothing artificial",
    text: "Flour, water, salt and time. No additives, no improvers, no shortcuts — just honest baking.",
  },
];

const testimonials = [
  {
    quote:
      "The closest thing to a Paris boulangerie I have found. The baguette tradition is gone before I get home.",
    name: "Sophie Laurent",
    role: "Regular since 2019",
  },
  {
    quote:
      "Their sourdough has become our Saturday ritual. Warm, tangy and still perfect three days later.",
    name: "Daan Visser",
    role: "Neighbour",
  },
  {
    quote:
      "We serve their croissants in our café every morning. Our guests ask where they come from daily.",
    name: "Amira Haddad",
    role: "Café owner",
  },
];

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-gold">
        <Wheat className="size-5" aria-hidden="true" />
      </span>
      <span className="font-display text-xl font-semibold tracking-tight text-foreground">
        Maison Levain
      </span>
    </a>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <Button asChild className="rounded-full px-6">
              <a href="#visit">Order fresh bread</a>
            </Button>
          </nav>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-lg text-foreground md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
        {menuOpen ? (
          <nav
            aria-label="Mobile"
            className="flex flex-col gap-1 border-t border-border px-5 py-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-foreground hover:bg-secondary"
              >
                {link.label}
              </a>
            ))}
            <Button asChild className="mt-2 h-12 rounded-full">
              <a href="#visit" onClick={() => setMenuOpen(false)}>
                Order fresh bread
              </a>
            </Button>
          </nav>
        ) : null}
      </header>

      <main>
        <section className="relative isolate overflow-hidden">
          <img
            src={heroAsset.url}
            alt="Shelves of freshly baked baguettes, sourdough loaves and croissants"
            width={1792}
            height={1008}
            fetchPriority="high"
            className="absolute inset-0 -z-20 size-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-deep/90 via-deep/65 to-deep/20" />
          <div className="mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-center px-5 py-24 sm:px-8">
            <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              <span className="h-px w-10 bg-gold" />
              Artisan French bakery
            </p>
            <h1 className="max-w-2xl text-4xl font-medium leading-[1.08] text-deep-foreground sm:text-6xl lg:text-7xl">
              Bread worth waking up early for.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-deep-foreground/85 sm:text-lg">
              Slow-fermented sourdough, crisp baguettes and buttery pastries — shaped by hand and
              baked fresh in our stone oven every morning.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-13 rounded-full bg-gold px-8 text-base font-semibold text-gold-foreground hover:bg-gold/90"
              >
                <a href="#visit">Order fresh bread</a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-13 rounded-full border-deep-foreground/50 bg-transparent px-8 text-base text-deep-foreground hover:bg-deep-foreground/10 hover:text-deep-foreground"
              >
                <a href="#about">Our story</a>
              </Button>
            </div>
          </div>
        </section>

        <section id="benefits" className="scroll-mt-16 px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                Why Maison Levain
              </p>
              <h2 className="mt-4 text-3xl font-medium leading-tight sm:text-5xl">
                Three things we never compromise on.
              </h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {features.map((feature) => (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-border bg-card p-8 shadow-(--shadow-soft) transition-transform duration-300 hover:-translate-y-1"
                >
                  <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-primary">
                    <feature.icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-2xl font-medium">{feature.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{feature.text}</p>
                  <span className="mt-6 block h-0.5 w-10 bg-gold" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-16 bg-secondary px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
            <div className="relative mx-auto w-full max-w-md md:max-w-none">
              <img
                src={aboutAsset.url}
                alt="A baker shaping a round sourdough loaf on a floured wooden table"
                width={1152}
                height={1440}
                loading="lazy"
                className="aspect-4/5 w-full rounded-2xl object-cover shadow-(--shadow-soft)"
              />
              <div className="absolute -bottom-5 right-4 rounded-xl bg-primary px-6 py-4 text-primary-foreground sm:-right-5">
                <p className="font-display text-3xl font-medium text-gold">Since 2008</p>
                <p className="text-sm">Baking by hand, every day</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                About us
              </p>
              <h2 className="mt-4 text-3xl font-medium leading-tight sm:text-5xl">
                A small bakery with an old-fashioned idea.
              </h2>
              <p className="mt-6 leading-relaxed text-muted-foreground">
                Maison Levain began with one oven, one starter and a simple belief: good bread
                takes time. Our bakers start at three in the morning, shaping each loaf by hand the
                way it has been done in French villages for generations.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Today we bake more than forty breads and pastries, but the recipe has not changed —
                quality ingredients, patience and a lot of care.
              </p>
              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-8">
                {[
                  { value: "40+", label: "Breads & pastries" },
                  { value: "3 am", label: "Daily start" },
                  { value: "100%", label: "Baked in-house" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <dd className="font-display text-3xl font-medium text-primary sm:text-4xl">
                      {stat.value}
                    </dd>
                    <dt className="mt-1 text-sm text-muted-foreground">{stat.label}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="testimonials" className="scroll-mt-16 px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                Kind words
              </p>
              <h2 className="mt-4 text-3xl font-medium leading-tight sm:text-5xl">
                Loved by the neighbourhood.
              </h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {testimonials.map((item) => (
                <figure
                  key={item.name}
                  className="flex flex-col rounded-2xl border border-border bg-card p-8"
                >
                  <Quote className="size-8 text-gold" aria-hidden="true" />
                  <div className="mt-4 flex gap-1 text-gold" aria-label="5 out of 5 stars" role="img">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="size-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="mt-5 grow font-display text-lg leading-relaxed">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">
                      {item.name.charAt(0)}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold">{item.name}</span>
                      <span className="block text-sm text-muted-foreground">{item.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="visit" className="scroll-mt-16 px-5 pb-20 sm:px-8 sm:pb-28">
          <div className="mx-auto max-w-6xl rounded-3xl bg-deep px-6 py-16 text-center text-deep-foreground sm:px-12 sm:py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Fresh every morning
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-medium leading-tight sm:text-5xl">
              Reserve your loaf before it sells out.
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-deep-foreground/80">
              Order by 6 pm and pick up warm bread the next morning from 7 am. Sample text — replace
              with your own offer.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-13 w-full rounded-full bg-gold px-8 text-base font-semibold text-gold-foreground hover:bg-gold/90 sm:w-auto"
              >
                <a href="mailto:hello@maisonlevain.example">Order fresh bread</a>
              </Button>
              <a
                href="tel:+31200000000"
                className="text-base font-medium underline decoration-gold underline-offset-4"
              >
                or call 020 000 0000
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-secondary px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
          <Logo />
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <p className="text-sm text-muted-foreground">© 2026 Maison Levain. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
