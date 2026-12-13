import React from "react";
import type { Metadata } from "next";
import { getTestimonials } from "@/lib/data";
import { FeedbackWallClient } from "@/components/FeedbackWallClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Graduates Course Feedback — MAKIDO Academy",
  description:
    "Real course reviews and training experiences from MAKIDO Academy graduates across Marketing, Graphic Design, and Reel Making.",
};

export default async function GraduatesFeedbackPage() {
  const testimonials = await getTestimonials("graduate");

  return <FeedbackWallClient audience="graduate" testimonials={testimonials} />;
}
