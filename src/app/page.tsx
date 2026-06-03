import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";
import { ArrowRight, CalendarCheck, Search, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { TalentCard } from "@/components/talent-card";
import type { Talent } from "@/lib/talents";

const steps = [
  {
    title: "Discover Talent",
    text: "Explore verified profiles by event type, category, audience, and budget.",
    icon: Search,
  },
  {
    title: "Choose Experience",
    text: "Compare availability, packages, and concierge recommendations.",
    icon: Sparkles,
  },
  {
    title: "Request Booking",
    text: "Send event details and let Celeva coordinate the next step.",
    icon: CalendarCheck,
  },
];

export default async function Home() {
  const headerList = await headers();
  const host = headerList.get("host");
  const protocol = headerList.get("x-forwarded-proto") ?? "http";
  const baseUrl = host ? `${protocol}://${host}` : "";

  const [categoriesResponse, talentsResponse] = await Promise.all([
    fetch(`${baseUrl}/api/categories`, { cache: "no-store" }),
    fetch(`${baseUrl}/api/celebrities?limit=4`, { cache: "no-store" }),
  ]);

  const categoriesPayload = categoriesResponse.ok ? await categoriesResponse.json() : null;
  const talentsPayload = talentsResponse.ok ? await talentsResponse.json() : null;
  const categories = (categoriesPayload?.data ?? []) as string[];
  const trendingTalents = (talentsPayload?.data ?? []) as Talent[];

  return (
    <>
      <SiteHeader active="home" />
      <main>
        <section className="relative min-h-[calc(100vh-64px)] overflow-hidden bg-slate-950 text-white">
          <Image
            src="/images/hero-stage.png"
            alt="Premium stage lights in a private event venue"
            fill
            priority
            loading="eager"
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/28" />
          <div className="relative z-10 mx-auto flex min-h-[calc(100vh-64px)] max-w-7xl items-center px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[560px] text-center">
              <h1 className="text-[34px] font-bold leading-[1.12] sm:text-[36px]">
                Connect with the{" "}
                <span className="font-semibold text-[color:var(--primary-bright)]">
                  Extraordinary
                </span>
              </h1>
              <p className="mx-auto mt-5 max-w-[465px] text-[14px] font-normal leading-6 text-white">
                Experience bespoke video messages, exclusive interactions, and
                premium bookings with the world&apos;s most influential personalities.
              </p>
              <form className="mx-auto mt-7 flex max-w-[415px] flex-col gap-3 sm:flex-row">
                <label className="hidden h-14 flex-1 items-center gap-3 rounded-[8px] bg-white px-4 text-[14px] text-[#b7c4bd] sm:flex">
                  <Search
                    aria-hidden="true"
                    size={18}
                    className="text-[color:var(--primary)]"
                  />
                  <input
                    type="search"
                    name="talent-search"
                    placeholder="Who are you looking for?"
                    className="min-w-0 flex-1 bg-transparent text-[14px] text-[color:var(--ink)] outline-none placeholder:text-[#b7c4bd]"
                  />
                </label>
                <Link
                  href="/explore"
                  className="inline-flex h-14 items-center justify-center rounded-[8px] bg-[color:var(--primary-bright)] px-8 text-[12px] font-medium text-[#06251d] transition hover:bg-emerald-300"
                >
                  Explore Talent
                </Link>
              </form>
            </div>
          </div>
        </section>

        <section className="bg-[color:var(--background)] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[color:var(--primary)]">
                  Explore categories
                </p>
                <h2 className="mt-3 text-[32px] font-semibold leading-tight">
                  Find the right presence for every occasion.
                </h2>
              </div>
              <Link
                href="/explore"
                className="inline-flex h-11 items-center gap-2 rounded-[8px] border border-[color:var(--border)] bg-white px-5 text-[13px] font-medium text-[color:var(--primary)] transition hover:border-[color:var(--primary)]"
              >
                View All Categories
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {categories.length === 0 ? (
                <div className="rounded-[8px] border border-[color:var(--border)] bg-white p-5 text-[13px] text-[color:var(--muted)]">
                  Categories are not available yet.
                </div>
              ) : (
                categories.map((category) => (
                  <Link
                    key={category}
                    href="/explore"
                    className="group rounded-[8px] border border-[color:var(--border)] bg-white p-5 transition hover:-translate-y-1 hover:border-[color:var(--primary)] hover:shadow-[0_18px_36px_rgba(15,23,42,0.07)]"
                  >
                    <Sparkles
                      aria-hidden="true"
                      size={24}
                      className="text-[color:var(--primary)]"
                    />
                    <h3 className="mt-6 text-[19px] font-semibold">
                      {category}
                    </h3>
                    <p className="mt-2 text-[13px] leading-6 text-[color:var(--muted)]">
                      Explore curated talent and booking options.
                    </p>
                  </Link>
                ))
              )}
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[color:var(--primary)]">
                  Popular now
                </p>
                <h2 className="mt-3 text-[32px] font-semibold leading-tight">
                  Trending Talent
                </h2>
              </div>
              <Link
                href="/explore"
                className="inline-flex items-center gap-2 text-[13px] font-medium text-[color:var(--primary)]"
              >
                Explore more talent
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {trendingTalents.length === 0 ? (
                <div className="rounded-[8px] border border-[color:var(--border)] bg-white p-5 text-[13px] text-[color:var(--muted)]">
                  No talent profiles available yet.
                </div>
              ) : (
                trendingTalents.map((talent) => (
                  <TalentCard key={talent.slug} talent={talent} />
                ))
              )}
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          className="bg-[color:var(--background)] pb-24 pt-16"
        >
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[color:var(--primary)]">
              How it works
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-[32px] font-semibold leading-tight">
              A simple path from discovery to confirmed request.
            </h2>

            <div className="relative mt-12 grid gap-8 md:grid-cols-3">
              <div className="pointer-events-none absolute left-[18%] right-[18%] top-8 hidden h-px bg-[color:var(--border)] md:block" />
              {steps.map((step) => (
                <div key={step.title} className="relative">
                  <div className="mx-auto grid size-16 place-items-center rounded-full border border-[color:var(--border)] bg-white shadow-[0_14px_32px_rgba(15,23,42,0.06)]">
                    <step.icon
                      aria-hidden="true"
                      size={24}
                      className="text-[color:var(--primary)]"
                    />
                  </div>
                  <h3 className="mt-5 text-[19px] font-semibold">
                    {step.title}
                  </h3>
                  <p className="mx-auto mt-2 max-w-[280px] text-[13px] leading-6 text-[color:var(--muted)]">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
