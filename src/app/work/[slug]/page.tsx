import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getIndustries, getIndustryBySlug } from "@/lib/data";
import { IndustryWorkClient } from "@/components/IndustryWorkClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = await getIndustryBySlug(slug);
  if (!industry) {
    return { title: "Sector Not Found — MAKIDO" };
  }

  return {
    title: `${industry.nameEn} (${industry.nameAr}) — MAKIDO Agency Work`,
    description: industry.subtitleEn || `Verified MAKIDO agency campaigns, reels, and designs in ${industry.nameEn}.`,
    openGraph: {
      title: `${industry.nameEn} — MAKIDO Portfolio`,
      description: industry.subtitleEn,
      images: industry.coverImageUrl ? [{ url: industry.coverImageUrl }] : [],
    },
  };
}

export default async function IndustryWorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [industry, allIndustries] = await Promise.all([
    getIndustryBySlug(slug),
    getIndustries(false),
  ]);

  if (!industry) {
    notFound();
  }

  return (
    <IndustryWorkClient
      industry={industry}
      allIndustries={allIndustries.map((i) => ({
        slug: i.slug,
        nameEn: i.nameEn,
        nameAr: i.nameAr,
      }))}
    />
  );
}
