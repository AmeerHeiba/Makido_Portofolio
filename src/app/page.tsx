import React from "react";
import { getGraduatesWithPortfolio } from "@/lib/data";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const graduates = await getGraduatesWithPortfolio();
  const totalWorks = graduates.reduce((sum, g) => sum + g.portfolio.length, 0);

  return <HomeClient graduates={graduates} totalWorks={totalWorks} />;
}
