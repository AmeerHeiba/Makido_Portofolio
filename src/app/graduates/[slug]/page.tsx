import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGraduateBySlug } from "@/lib/data";
import { GraduateProfileClient } from "@/components/GraduateProfileClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const graduate = await getGraduateBySlug(slug);
  if (!graduate) {
    return { title: "Graduate Not Found — MAKIDO" };
  }

  return {
    title: `${graduate.nameEn} (${graduate.nameAr}) — MAKIDO Certified Portfolio`,
    description: graduate.bioEn,
    openGraph: {
      title: `${graduate.nameEn} — MAKIDO Certified Graduate`,
      description: graduate.bioEn,
      images: graduate.avatarUrl ? [{ url: graduate.avatarUrl }] : [],
    },
  };
}

export default async function GraduateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const graduate = await getGraduateBySlug(slug);
  if (!graduate) {
    notFound();
  }

  return <GraduateProfileClient graduate={graduate} />;
}
