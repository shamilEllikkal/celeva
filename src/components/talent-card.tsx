import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Star } from "lucide-react";
import type { Talent } from "@/lib/talents";

export function TalentCard({ talent }: { talent: Talent }) {
  return (
    <article className="overflow-hidden rounded-[8px] border border-[color:var(--border)] bg-white">
      <div className="relative aspect-[1/1.12] overflow-hidden bg-[color:var(--surface-container)]">
        <Image
          src={talent.image}
          alt={`${talent.name}, ${talent.specialty}`}
          fill
          loading="eager"
          sizes="(min-width: 1024px) 31vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover"
        />
        <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[color:var(--primary)] px-2.5 py-1 text-[9px] font-extrabold uppercase text-white">
          <BadgeCheck aria-hidden="true" size={11} />
          Verified
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/88 via-black/50 to-transparent p-3 pt-20 text-white">
          <h3 className="text-[14px] font-extrabold leading-tight drop-shadow">{talent.name}</h3>
          <p className="text-[11px] leading-tight text-white">{talent.specialty}</p>
        </div>
      </div>
      <div className="flex items-end justify-between gap-3 p-3">
        <div>
          <p className="flex items-center gap-1 text-[10px] text-[color:var(--muted)]">
            <Star
              aria-hidden="true"
              size={11}
              className="fill-[color:var(--primary)] text-[color:var(--primary)]"
            />
            <span className="font-bold text-[color:var(--ink)]">
              {talent.rating}
            </span>
            <span>({talent.reviews} reviews)</span>
          </p>
          <p className="mt-2 text-[11px] text-[color:var(--muted)]">
            From{" "}
            <span className="text-[15px] font-extrabold text-[color:var(--ink)]">
              {talent.price}
            </span>
          </p>
        </div>
        <Link
          href={`/talent/${talent.slug}`}
          aria-label={`View ${talent.name}`}
          className="grid size-9 shrink-0 place-items-center rounded-[8px] bg-[#dce7fb] text-[color:var(--primary)] transition hover:bg-[color:var(--primary)] hover:text-white"
        >
          <ArrowRight aria-hidden="true" size={15} />
        </Link>
      </div>
    </article>
  );
}
