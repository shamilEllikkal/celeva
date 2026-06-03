import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { BadgeCheck, Star, Briefcase, Sparkles } from "lucide-react";
import { BookingSelector } from "@/components/booking-selector";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Talent } from "@/lib/talents";

async function fetchTalent(slug: string): Promise<Talent | null> {
  const headerList = await headers();
  const host = headerList.get("host");
  const protocol = headerList.get("x-forwarded-proto") ?? "http";
  const baseUrl = host ? `${protocol}://${host}` : "";

  const response = await fetch(`${baseUrl}/api/talents/${slug}`, { cache: "no-store" });
  if (!response.ok) {
    return null;
  }

  const result = await response.json();
  return (result?.data ?? null) as Talent | null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const talent = await fetchTalent(slug);

  if (!talent) {
    return {
      title: "Talent not found",
      description: "The requested talent profile could not be found.",
    };
  }

  return {
    title: talent.name,
    description: `${talent.name} is available for premium events through Celeva. Review profile details, pricing, availability, and booking options.`,
  };
}

export default async function TalentProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const talent = await fetchTalent(slug);
  if (!talent) {
    notFound();
  }

  const eventHighlights = talent.eventHighlights ?? [];
  const exclusiveServices = talent.exclusiveServices ?? [];

  return (
    <>
      <SiteHeader active="categories" />
      <main className="bg-[color:var(--background)]">
        <section className="relative min-h-[calc(100vh-64px)] overflow-hidden border-b border-[color:var(--border)]">
          <Image
            src={talent.image}
            alt={`${talent.name} portrait`}
            fill
            priority
            loading="eager"
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[rgba(248,249,250,0.97)] via-[rgba(248,249,250,0.74)] to-[rgba(248,249,250,0.32)]" />
          <div className="relative z-10 mx-auto flex min-h-[calc(100vh-64px)] max-w-none items-end px-[22px] pb-[58px]">
            <div className="max-w-[555px]">
              <p className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-[9px] font-extrabold uppercase tracking-[0.18em] text-[color:var(--primary)]">
                <BadgeCheck aria-hidden="true" size={11} />
                Verified artist
              </p>
              <h1 className="mt-4 text-[36px] font-extrabold leading-tight">
                {talent.name}
              </h1>
              <p className="mt-5 max-w-[555px] text-[14px] leading-[1.55] text-[color:var(--muted)]">
                Award-winning cinematic lead known for transformative
                performances in psychological thrillers and high-fashion
                editorial. {talent.name.split(" ")[0]} offers exclusive
                curated experiences ranging from personal milestones to global
                brand collaborations.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <BookingSelector
                  talentSlug={talent.slug}
                  talentPrice={talent.price}
                  label="Book Experience"
                  className="inline-flex h-[40px] items-center gap-2 rounded-[5px] bg-[color:var(--primary)] px-6 text-[12px] font-semibold text-white shadow-[0_16px_34px_rgba(0,122,82,0.24)] transition hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-[0_20px_38px_rgba(0,122,82,0.28)]"
                />
                <Link
                  href="/explore"
                  className="inline-flex h-[40px] items-center rounded-[5px] bg-white/70 px-6 text-[12px] font-semibold text-[color:var(--ink)] backdrop-blur transition hover:-translate-y-0.5 hover:bg-white"
                >
                  View Portfolio
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-none gap-8 px-[22px] py-16">
          <div className="space-y-8">
            {eventHighlights.length > 0 ? (
              <article className="rounded-[8px] border border-[color:var(--border)] bg-white p-8">
                <h2 className="text-[28px] font-semibold">Event Highlights</h2>
                <p className="mt-2 text-[13px] leading-6 text-[color:var(--muted)]">
                  Experience unparalleled access with tailored engagement models designed for both individuals and enterprises.
                </p>
                <div className="-mx-8 mt-6 grid w-[calc(100%+64px)] gap-4 lg:grid-cols-4">
                  {eventHighlights.map((image, idx) => (
                    <div
                      key={idx}
                      className={`relative overflow-hidden ${
                        idx === 0 ? "lg:col-span-2 lg:row-span-2" : ""
                      }`}
                      style={{
                        aspectRatio: idx === 0 ? "1" : "1",
                        minHeight: idx === 0 ? "400px" : "190px",
                      }}
                    >
                      <Image
                        src={image}
                        alt={`Event highlight ${idx + 1}`}
                        fill
                        loading="eager"
                        sizes={
                          idx === 0
                            ? "(min-width: 1024px) 50vw, 100vw"
                            : "(min-width: 1024px) 25vw, 50vw"
                        }
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </article>
            ) : null}
            {exclusiveServices.length > 0 ? (
              <article className="rounded-[8px] border border-[color:var(--border)] bg-white p-8">
                <h2 className="text-[28px] font-semibold">Exclusive Services</h2>
                <p className="mt-2 text-[13px] leading-6 text-[color:var(--muted)]">
                  Experience unparalleled access with tailored engagement models designed for both individuals and enterprises.
                </p>
                <div className="mt-6 grid gap-6 sm:grid-cols-3">
                  {exclusiveServices.map((service, idx) => {
                    const iconMap: Record<string, React.ReactNode> = {
                      Sparkles: <Sparkles size={24} className="text-[color:var(--primary)]" />,
                      Briefcase: <Briefcase size={24} className="text-[color:var(--primary)]" />,
                      Star: <Star size={24} className="text-[color:var(--primary)]" />,
                    };

                    return (
                      <div
                        key={idx}
                        className={`rounded-lg border p-6 ${
                          service.price === "Contact Sales"
                            ? "border-[color:var(--primary)] bg-emerald-50/50"
                            : "border-[color:var(--border)] bg-white"
                        }`}
                      >
                        <div className="mb-4">
                          {service.icon && iconMap[service.icon]}
                        </div>
                        <h3 className="text-[16px] font-semibold">{service.title}</h3>
                        <p className="mt-2 text-[13px] leading-6 text-[color:var(--muted)]">
                          {service.description}
                        </p>

                        <div className="mt-4 space-y-3">
                          {service.features.map((feature, fidx) => (
                            <div key={fidx} className="flex items-center gap-2 text-[12px]">
                              <div className="h-1 w-1 rounded-full bg-[color:var(--primary)]" />
                              {feature}
                            </div>
                          ))}
                        </div>

                        <div className="mt-6 border-t border-[color:var(--border)] pt-4">
                          {service.price === "Contact Sales" ? (
                            <button className="w-full rounded-[5px] border border-[color:var(--border)] bg-white px-4 py-2 text-[12px] font-semibold text-[color:var(--ink)] transition hover:bg-[color:var(--surface)]">
                              Contact Sales
                            </button>
                          ) : (
                            <div className="text-[18px] font-bold text-[color:var(--ink)]">
                              {service.price}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </article>
            ) : null}
            <article className="rounded-[8px] border border-[color:var(--border)] bg-white p-8">
              <h2 className="text-[28px] font-semibold">Client Experience</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {[
                  [
                    "The booking felt effortless and deeply personal. Every detail arrived exactly on time.",
                    "Aarav M.",
                    "/images/marcus-sterling.png",
                  ],
                  [
                    "Celeva helped us turn a brand launch into a real cultural moment.",
                    "Nisha R.",
                    "/images/sarah-jenkins.png",
                  ],
                ].map(([quote, name, image]) => (
                  <blockquote
                    key={name}
                    className="rounded-[8px] border border-[color:var(--border)] bg-[color:var(--surface)] p-5"
                  >
                    <div className="flex gap-1 text-[color:var(--primary)]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className="fill-current" />
                      ))}
                    </div>
                    <p className="mt-4 text-[14px] leading-7 text-[color:var(--muted)]">
                      &quot;{quote}&quot;
                    </p>
                    <div className="mt-4 flex items-center gap-3">
                      <div className="relative h-8 w-8 overflow-hidden rounded-full">
                        <Image
                          src={image}
                          alt={name as string}
                          fill
                          loading="eager"
                          sizes="32px"
                          className="object-cover"
                        />
                      </div>
                      <cite className="text-[13px] font-semibold not-italic">
                        {name}
                      </cite>
                    </div>
                  </blockquote>
                ))}
              </div>
            </article>
          </div>

        
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
