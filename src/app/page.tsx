import React from "react";
import {
  getAllPortfolioItems,
  getGraduatesWithPortfolio,
  getIndustries,
  getTestimonials,
} from "@/lib/data";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [industries, clientTestimonials, allWorks, graduates] = await Promise.all([
    getIndustries(false),
    getTestimonials("client"),
    getAllPortfolioItems(),
    getGraduatesWithPortfolio(),
  ]);

  return (
    <HomeClient
      industries={industries}
      clientTestimonials={clientTestimonials}
      totalWorks={allWorks.length}
      graduatesCount={graduates.length}
    />
  );
}
