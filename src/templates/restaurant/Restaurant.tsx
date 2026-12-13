import { ReactNode } from "react";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import { CheckIcon } from "@heroicons/react/20/solid";
import {
  ClockIcon,
  EnvelopeIcon,
  FireIcon,
  MapPinIcon,
  PhoneIcon,
  ShoppingBagIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import ColorSwitcher from "@/template-kit/ColorSwitcher";
import CategorySwitcher from "@/template-kit/CategorySwitcher";
import SiteHeader from "@/template-kit/SiteHeader";
import Photo from "@/template-kit/Photo";
import MapEmbed from "@/template-kit/MapEmbed";
import Reveal from "@/template-kit/Reveal";
import SocialLinks from "@/template-kit/SocialIcons";
import BackToTop from "@/template-kit/BackToTop";
import CookiesCont from "@/template-kit/CooliesContainer";
import PriceTabs from "@/template-kit/PriceTabs";
import GalleryMasonry from "@/template-kit/GalleryMasonry";
import InquiryForm from "@/template-kit/InquiryForm";
import { restaurantPalettes } from "@/template-kit/palettes";
import TemplateCredit from "@/template-kit/TemplateCredit";

// Font is self-hosted via @fontsource (see globals.css .font-display-cormorant)
const display = { variable: "font-display-cormorant" };

export type RestaurantContent = typeof import("@/content/template.json");

type Props = {
  content: RestaurantContent;
  locale: string;
};

const infoIcons: { [key: string]: typeof ClockIcon } = {
  clock: ClockIcon,
  map: MapPinIcon,
  phone: PhoneIcon,
};

// Gallery bento for 6 images: large tile, two small, then three wide tiles
const tel = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

// Gold "Order online" button that opens the DoorDash store in a new tab (orderOnline in template.json)
function OrderOnlineLink({ c }: { c: RestaurantContent }) {
  return (
    <a
      href={c.orderOnline.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group/order inline-flex items-center gap-3 bg-brand px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-on-brand transition hover:brightness-110"
    >
      <ShoppingBagIcon className="h-4 w-4" aria-hidden="true" />
      {c.orderOnline.title}
      <span
        aria-hidden="true"
        className="transition-transform group-hover/order:translate-x-1"
      >
        →
      </span>
    </a>
  );
}

// Address that opens Google Maps in a new tab (link in footer.mapsUrl in template.json)
function MapsLink({
  c,
  children,
}: {
  c: RestaurantContent;
  children: ReactNode;
}) {
  return (
    <a
      href={c.footer.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      title={c.footer.mapsLabel}
      className="transition hover:text-brand"
    >
      {children}
    </a>
  );
}

function Logo({ c }: { c: RestaurantContent }) {
  // Image logo when general.logo is set in template.json, otherwise the text logo
  if (c.general.logo) {
    return (
      <a href="#" className="flex items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={c.general.logo}
          alt={c.general.logoAlt}
          className="h-12 w-auto sm:h-14"
        />
      </a>
    );
  }
  return (
    <a href="#" className="flex flex-col items-start leading-none">
      <span className="font-display text-3xl font-semibold italic">
        {c.general.companyName}
      </span>
      <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.4em] text-brand">
        {c.general.companyTagline}
      </span>
    </a>
  );
}

// Small decorative divider: line · diamond · line
function Ornament({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex items-center gap-3 text-brand ${className}`}
    >
      <span className="h-px w-10 bg-current opacity-60" />
      <span className="h-2 w-2 rotate-45 border border-current" />
      <span className="h-px w-10 bg-current opacity-60" />
    </span>
  );
}

function SectionTitle({
  eyebrow,
  title,
  center = false,
}: {
  eyebrow: string;
  title: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "flex flex-col items-center text-center" : ""}>
      <p className="font-display text-xl italic text-brand sm:text-2xl">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-balance font-display text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
        {title}
      </h2>
      <Ornament className="mt-6" />
    </div>
  );
}

export default function Restaurant({ content: c, locale }: Props) {
  return (
    <ColorSwitcher palettes={restaurantPalettes} label={c.general.colorPicker}>
      <div className={`${display.variable} bg-[#15110E] text-[#F3EBDD]`}>
        <CategorySwitcher locale={locale} />
        <SiteHeader
          variant="overlayDark"
          logo={<Logo c={c} />}
          nav={c.nav}
          cta={c.cta}
          secondaryCta={c.orderOnline}
          locale={locale}
          openLabel={c.general.open}
          closeLabel={c.general.close}
          fontClassName={display.variable}
          ctaClassName="rounded-none uppercase tracking-[0.2em] text-xs"
        />
        <main>
          <Hero c={c} />
          <About c={c} />
          <Dishes c={c} />
          <Menu c={c} />
          <Events c={c} />
          <Gallery c={c} />
          <Reservation c={c} />
        </main>
        <Footer c={c} />
        <BackToTop label={c.general.backToTop} />
        <CookiesCont locale={locale} />
      </div>
    </ColorSwitcher>
  );
}

function Hero({ c }: { c: RestaurantContent }) {
  const hero = c.hero;
  return (
    <section className="relative -mt-20 flex min-h-[min(100svh,60rem)] flex-col overflow-hidden bg-black">
      <Photo
        src={hero.image}
        label={hero.imageLabel}
        tone="dark"
        priority
        className="absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#15110E]"
      />
      <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 pb-12 pt-36 text-center">
        <div className="flex flex-col items-center motion-safe:animate-fade-up">
          <Ornament />
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.4em] text-white/80">
            {hero.eyebrow}
          </p>
          <h1 className="mt-6 font-display text-7xl font-semibold leading-[0.95] sm:text-8xl lg:text-9xl">
            {hero.titleStart}{" "}
            <em className="font-medium text-brand">{hero.titleHighlight}</em>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-white/75">
            {hero.description}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <OrderOnlineLink c={c} />
            <a
              href={hero.primaryCta.url}
              className="px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] ring-1 ring-inset ring-white/40 transition hover:bg-white hover:text-black"
            >
              {hero.primaryCta.title}
            </a>
            <a
              href={hero.secondaryCta.url}
              className="px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] ring-1 ring-inset ring-white/40 transition hover:bg-white hover:text-black"
            >
              {hero.secondaryCta.title}
            </a>
          </div>
        </div>
      </div>
      <dl className="relative mx-auto mb-10 grid w-full max-w-5xl gap-px border-y border-white/15 px-6 sm:grid-cols-3">
        {hero.info.map((item) => {
          const Icon = infoIcons[item.icon] ?? ClockIcon;
          return (
            <div
              key={item.label}
              className="flex items-center justify-center gap-3 py-5 text-sm"
            >
              <Icon className="h-5 w-5 text-brand" aria-hidden="true" />
              <dt className="text-white/50">{item.label}</dt>
              <dd className="font-semibold">
                {item.icon === "map" ? (
                  <MapsLink c={c}>{item.value}</MapsLink>
                ) : item.icon === "phone" ? (
                  <a
                    href={tel(item.value)}
                    className="transition hover:text-brand"
                  >
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}

function About({ c }: { c: RestaurantContent }) {
  const about = c.about;
  return (
    <section id={about.id} className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1920px] items-center gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-8">
        {/* Photo collage: one wide photo on top, two below, a round badge where they meet */}
        <Reveal className="relative pb-6 pr-6">
          {/* Thin gold frame offset behind the collage */}
          <div
            aria-hidden="true"
            className="absolute inset-0 left-6 top-6 border border-brand/30"
          />
          <div className="relative grid grid-cols-2 gap-3">
            {about.images.map((item, index) => (
              <div
                key={item.caption}
                className={`group relative overflow-hidden ${index === 0 ? "col-span-2 aspect-[16/9]" : "order-last aspect-[4/5] sm:aspect-[6/5]"}`}
              >
                {/* The whole photo links to its tab in the menu (see `anchor` in PriceTabs) */}
                <a
                  href={item.menuLink}
                  className="block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <Photo
                    src={item.image}
                    alt={item.alt}
                    label={item.imageLabel}
                    tone="dark"
                    className="h-full"
                    imageClassName={`transition duration-700 group-hover:scale-105 ${index === 0 ? "" : "object-[center_80%]"}`}
                    sizes={
                      index === 0
                        ? "(min-width: 1024px) 45vw, 100vw"
                        : "(min-width: 1024px) 22vw, 50vw"
                    }
                  />
                  {/* Wide photo: caption top-left (the badge sits at its bottom centre); others: bottom-left */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 h-2/5 from-black/80 to-transparent ${index === 0 ? "top-0 bg-gradient-to-b" : "bottom-0 bg-gradient-to-t"}`}
                  />
                  <span
                    className={`absolute left-4 flex items-baseline gap-3 sm:left-5 ${index === 0 ? "top-4 sm:top-5" : "bottom-4 sm:bottom-5"}`}
                  >
                    <span className="font-display text-lg italic text-brand">
                      {item.number}
                    </span>
                    <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.18em] text-white sm:text-[11px] sm:tracking-[0.3em]">
                      {item.caption}
                    </span>
                  </span>
                </a>
              </div>
            ))}
            {/* Zero-height row between the wide photo and the two below; the badge sits centred on it */}
            <div className="relative z-10 col-span-2 -mt-1.5 -mb-1.5 h-0">
              <div className="absolute left-1/2 top-0 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-brand/60 bg-[#15110E] text-center shadow-2xl ring-[6px] ring-[#15110E] sm:h-32 sm:w-32">
                <span className="font-display text-4xl font-semibold leading-none text-brand sm:text-5xl">
                  {about.stats[0].value}
                </span>
                <span className="mt-1 max-w-[6rem] text-[9px] uppercase leading-4 tracking-[0.2em] text-white/70 sm:text-[10px]">
                  {about.stats[0].label}
                </span>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <SectionTitle eyebrow={about.eyebrow} title={about.title} />
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-6 text-lg leading-8 text-white/70">
              {paragraph}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Dishes({ c }: { c: RestaurantContent }) {
  const dishes = c.dishes;
  return (
    <section className="bg-[#1D1814] py-24 sm:py-32">
      <div className="mx-auto max-w-[1920px] px-6 lg:px-8">
        <Reveal>
          <SectionTitle eyebrow={dishes.eyebrow} title={dishes.title} center />
        </Reveal>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {dishes.items.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.1} className="h-full">
              <article className="group flex h-full flex-col items-center text-center">
                <div className="w-full overflow-hidden">
                  <Photo
                    src={item.image}
                    label={item.imageLabel}
                    tone="dark"
                    className="aspect-[4/5]"
                    imageClassName="object-[center_80%] transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                </div>
                <p className="mt-8 font-display text-2xl italic text-brand">
                  {item.price}
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold sm:text-4xl">
                  {item.name}
                </h3>
                <p className="mx-auto mt-3 max-w-xs leading-7 text-white/60">
                  {item.description}
                </p>
                <div className="h-8 shrink-0" />
                {/* Button sits at the bottom so all three line up. On hover gold fills it from the left
                    and the arrow slides; it opens the matching menu tab (see `anchor` in PriceTabs). */}
                <a
                  href={item.menuLink}
                  className="group/btn relative isolate mt-auto inline-flex translate-y-0 items-center gap-2.5 overflow-hidden whitespace-nowrap px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] sm:px-7 sm:text-xs sm:tracking-[0.25em] md:px-5 md:text-[11px] md:tracking-[0.16em] xl:px-7 xl:text-xs xl:tracking-[0.25em] text-brand ring-1 ring-inset ring-brand/50 transition duration-500 hover:-translate-y-0.5 hover:text-on-brand hover:shadow-[0_10px_30px_-10px] hover:shadow-brand/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand group-hover:ring-brand"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 origin-left scale-x-0 bg-brand transition-transform duration-500 ease-out group-hover/btn:scale-x-100 group-focus-visible/btn:scale-x-100"
                  />
                  {item.button}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-500 group-hover/btn:translate-x-1.5"
                  >
                    →
                  </span>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Menu({ c }: { c: RestaurantContent }) {
  const menu = c.menu;
  return (
    <section id={menu.id} className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-[1920px] px-6 lg:px-8">
        <Reveal>
          <SectionTitle eyebrow={menu.eyebrow} title={menu.title} center />
        </Reveal>
        <Reveal delay={0.1} className="mt-14">
          <PriceTabs
            categories={menu.categories}
            label={menu.label}
            theme="dark"
            anchor={menu.id}
          />
        </Reveal>
        <p className="mx-auto mt-14 max-w-xl text-center text-sm italic text-white/50">
          {menu.note}
        </p>
      </div>
    </section>
  );
}

function Events({ c }: { c: RestaurantContent }) {
  const events = c.events;
  return (
    <section id={events.id} className="scroll-mt-20 px-3 sm:px-6 lg:px-8">
      <div className="relative isolate mx-auto grid max-w-[1920px] overflow-hidden bg-[#1D1814] lg:grid-cols-2">
        <Photo
          src={events.image}
          label={events.imageLabel}
          tone="dark"
          className="min-h-[22rem] lg:min-h-full"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
        <Reveal className="px-6 py-16 sm:px-12 lg:py-24">
          <SectionTitle eyebrow={events.eyebrow} title={events.title} />
          <p className="mt-6 text-lg leading-8 text-white/70">
            {events.description}
          </p>
          <ul className="mt-8 space-y-3">
            {events.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3">
                <CheckIcon
                  className="h-5 w-5 flex-none text-brand"
                  aria-hidden="true"
                />
                {feature}
              </li>
            ))}
          </ul>
          <a
            href={events.cta.url}
            className="mt-10 inline-block bg-brand px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-on-brand transition hover:brightness-110"
          >
            {events.cta.title}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Gallery({ c }: { c: RestaurantContent }) {
  const gallery = c.gallery;
  return (
    <section id={gallery.id} className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-[1920px] px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            eyebrow={gallery.eyebrow}
            title={gallery.title}
            center
          />
        </Reveal>
        <div className="mt-16">
          <GalleryMasonry images={gallery.images} labels={gallery.lightbox} />
        </div>
      </div>
    </section>
  );
}

function Reservation({ c }: { c: RestaurantContent }) {
  const reservation = c.reservation;
  const form = reservation.form;
  const footer = c.footer;
  return (
    <section id={reservation.id} className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1920px] gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-8">
        <Reveal>
          <SectionTitle
            eyebrow={reservation.eyebrow}
            title={reservation.title}
          />
          <p className="mt-6 max-w-lg text-lg leading-8 text-white/70">
            {reservation.description}
          </p>

          <h3 className="mt-12 font-display text-3xl font-semibold">
            {reservation.hoursTitle}
          </h3>
          <dl className="mt-4 max-w-md divide-y divide-white/10 border-y border-white/10">
            {reservation.hours.map((item) => (
              <div key={item.day} className="flex justify-between py-3">
                <dt className="text-white/60">{item.day}</dt>
                <dd className="font-semibold">{item.time}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <p className="flex gap-3">
              <MapPinIcon
                className="h-6 w-6 flex-none text-brand"
                aria-hidden="true"
              />
              <span>
                <span className="block text-xs uppercase tracking-[0.2em] text-white/50">
                  {reservation.addressLabel}
                </span>
                <MapsLink c={c}>{footer.address}</MapsLink>
              </span>
            </p>
            <p className="flex gap-3">
              <PhoneIcon
                className="h-6 w-6 flex-none text-brand"
                aria-hidden="true"
              />
              <span>
                <span className="block text-xs uppercase tracking-[0.2em] text-white/50">
                  {reservation.phoneLabel}
                </span>
                <a
                  href={tel(footer.phone)}
                  className="transition hover:text-brand"
                >
                  {footer.phone}
                </a>
              </span>
            </p>
          </div>
          <MapEmbed
            query={footer.address}
            title={reservation.mapLabel}
            consent={reservation.mapConsent}
            className="mt-10 aspect-[16/9] rounded-2xl"
          />
        </Reveal>
        <Reveal delay={0.1}>
          {footer.email ? (
            <InquiryForm
              email={footer.email}
              subject={form.subject}
              submit={form.submit}
              title={form.title}
              theme="dark"
              className="border border-white/10 bg-[#1D1814] p-6 sm:p-10 [&_h3]:text-4xl"
              inputClassName="rounded-none"
              buttonClassName="rounded-none text-xs uppercase tracking-[0.25em]"
              fields={[
                { name: "name", label: form.name, required: true },
                {
                  name: "phone",
                  label: form.phone,
                  type: "tel",
                  required: true,
                },
                {
                  name: "date",
                  label: form.date,
                  type: "date",
                  required: true,
                },
                {
                  name: "time",
                  label: form.time,
                  type: "select",
                  options: form.times,
                },
                {
                  name: "guests",
                  label: form.guests,
                  type: "number",
                  required: true,
                  wide: true,
                },
                { name: "note", label: form.note, type: "textarea" },
              ]}
            />
          ) : (
            // No e-mail in template.json: show a call-to-order card instead of the booking form.
            // A photo fills the top half of the card (which is as tall as the hours + map column) and fades into the dark.
            <div className="group relative isolate flex h-full flex-col justify-end overflow-hidden lg:min-h-[40rem] border border-white/10 bg-[#1D1814]">
              <Photo
                src={reservation.call.image}
                alt={reservation.call.imageAlt}
                label={reservation.call.imageLabel}
                tone="dark"
                className="relative -z-10 aspect-[4/3] lg:absolute lg:inset-x-0 lg:top-0 lg:aspect-auto lg:h-[55%]"
                imageClassName="transition duration-[1500ms] group-hover:scale-105"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 -z-10 aspect-[4/3] bg-gradient-to-t lg:aspect-auto lg:h-[55%] from-[#1D1814] via-[#1D1814]/40 to-transparent"
              />
              {/* Thin gold frame inside the card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 border border-brand/25 sm:inset-6"
              />

              <div className="relative -mt-10 px-8 pb-10 sm:px-14 sm:pb-14 lg:mt-0 lg:pt-32">
                <p className="font-display text-xl italic text-brand">
                  {reservation.call.eyebrow}
                </p>
                <h3 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">
                  {reservation.call.title}
                </h3>
                <p className="mt-4 max-w-md text-lg leading-8 text-white/70">
                  {reservation.call.text}
                </p>

                {/* The number itself, large and tappable */}
                <a
                  href={tel(footer.phone)}
                  className="mt-8 inline-flex items-center gap-4 font-display text-4xl font-semibold text-white transition hover:text-brand sm:text-5xl"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-brand/60 text-brand sm:h-14 sm:w-14">
                    <PhoneIcon
                      className="h-5 w-5 sm:h-6 sm:w-6"
                      aria-hidden="true"
                    />
                  </span>
                  {footer.phone}
                </a>

                <p className="mt-10 text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                  {reservation.call.servicesTitle}
                </p>
                <ul className="mt-4 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-3">
                  {reservation.call.services.map((item) => {
                    const Icon =
                      item.icon === "fire"
                        ? FireIcon
                        : item.icon === "group"
                          ? UserGroupIcon
                          : ShoppingBagIcon;
                    return (
                      <li
                        key={item.title}
                        className="flex gap-3 bg-[#15110E]/90 p-4 sm:flex-col sm:gap-2 sm:p-5"
                      >
                        <Icon
                          className="h-6 w-6 flex-none text-brand"
                          aria-hidden="true"
                        />
                        <span>
                          <span className="block font-semibold">
                            {item.title}
                          </span>
                          <span className="block text-sm text-white/55">
                            {item.text}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <OrderOnlineLink c={c} />
                  <a
                    href={tel(footer.phone)}
                    className="px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] ring-1 ring-inset ring-white/40 transition hover:bg-white hover:text-black"
                  >
                    {reservation.call.button}
                  </a>
                  <a
                    href={footer.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] ring-1 ring-inset ring-white/40 transition hover:bg-white hover:text-black"
                  >
                    {reservation.call.directions}
                  </a>
                </div>
                <p className="mt-6 text-sm text-white/45">
                  {c.orderOnline.note} · {reservation.call.fax}
                </p>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function Footer({ c }: { c: RestaurantContent }) {
  const footer = c.footer;
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 bg-black/40 text-white/60">
      <div className="mx-auto flex max-w-[1920px] flex-col items-center px-6 py-20 text-center lg:px-8">
        <div className="text-[#F3EBDD]">
          <Logo c={c} />
        </div>
        <p className="mt-6 max-w-md text-sm leading-6">{footer.description}</p>
        <Ornament className="mt-8" />
        <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.2em]">
          {c.nav.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="transition hover:text-brand">
                {item.title}
              </a>
            </li>
          ))}
        </ul>
        <ul className="mt-10 flex flex-col gap-3 text-sm sm:flex-row sm:gap-8">
          <li className="flex items-center justify-center gap-2">
            <MapPinIcon className="h-4 w-4 text-brand" aria-hidden="true" />
            <MapsLink c={c}>{footer.address}</MapsLink>
          </li>
          <li className="flex items-center justify-center gap-2">
            <PhoneIcon className="h-4 w-4 text-brand" aria-hidden="true" />
            <a href={tel(footer.phone)} className="transition hover:text-white">
              {footer.phone}
            </a>
          </li>
          {footer.email && (
            <li className="flex items-center justify-center gap-2">
              <EnvelopeIcon className="h-4 w-4 text-brand" aria-hidden="true" />
              <a
                href={`mailto:${footer.email}`}
                className="transition hover:text-white"
              >
                {footer.email}
              </a>
            </li>
          )}
        </ul>
        <SocialLinks
          items={footer.social}
          className="mt-8 flex gap-3"
          linkClassName="grid h-10 w-10 place-items-center rounded-full ring-1 ring-white/15 transition hover:bg-brand hover:text-on-brand hover:ring-brand"
        />
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-[1920px] px-6 py-8 text-center text-xs lg:px-8">
          &copy; {year} {c.general.copyright}
          <TemplateCredit />
        </p>
      </div>
    </footer>
  );
}
