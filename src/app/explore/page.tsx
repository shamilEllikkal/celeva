import type { Metadata } from "next";
import { ExploreControls } from "@/components/explore-controls";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Explore Talent",
  description:
    "Search and compare verified celebrities, athletes, creators, actors, and musicians for premium events.",
};

export default function ExplorePage() {
  return (
    <>
      <SiteHeader active="categories" />
      <main className="bg-[color:var(--background)] pb-20">
        <ExploreControls />
      </main>
      <SiteFooter />
    </>
  );
}
