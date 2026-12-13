import React from "react";
import type { Metadata } from "next";
import { getGraduatesWithPortfolio, getTestimonials } from "@/lib/data";
import { AcademyClient } from "@/components/AcademyClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "MAKIDO Academy — Marketing, Graphic Design & Reel Making Courses",
  description:
    "Hands-on creative agency training in Marketing, Graphic Design, and Reel Making with certified graduate portfolios and verified graduate reviews.",
};

export default async function AcademyPage() {
  const [graduates, graduateReviews] = await Promise.all([
    getGraduatesWithPortfolio(),
    getTestimonials("graduate"),
  ]);

  return (
    <AcademyClient graduates={graduates} graduateReviews={graduateReviews} />
  );
}
