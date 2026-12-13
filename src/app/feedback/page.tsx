import React from "react";
import type { Metadata } from "next";
import { getIndustries, getTestimonials } from "@/lib/data";
import { FeedbackWallClient } from "@/components/FeedbackWallClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Client Feedback — MAKIDO Marketing & Advertising Agency",
  description:
    "Verified reviews, results, and client feedback from Egyptian brands partnering with MAKIDO across restaurants, gyms, fashion, clinics, and more.",
};

export default async function ClientFeedbackPage() {
  const [testimonials, industries] = await Promise.all([
    getTestimonials("client"),
    getIndustries(false),
  ]);

  return (
    <FeedbackWallClient
      audience="client"
      testimonials={testimonials}
      industries={industries}
    />
  );
}
