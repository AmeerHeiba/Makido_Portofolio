import React from "react";
import { getGraduatesWithPortfolio } from "@/lib/data";
import { GraduatesDirectoryClient } from "@/components/GraduatesDirectoryClient";

export const dynamic = "force-dynamic";

export default async function GraduatesPage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string }>;
}) {
  const [graduates, resolvedParams] = await Promise.all([
    getGraduatesWithPortfolio(),
    searchParams,
  ]);

  return (
    <GraduatesDirectoryClient
      graduates={graduates}
      initialTrack={resolvedParams.track}
    />
  );
}
