import React from "react";
import { isAdminAuthenticated } from "@/lib/auth";
import { isCloudinaryConfigured } from "@/lib/cloudinary";
import {
  getAllInquiries,
  getAllPortfolioItems,
  getGraduatesWithPortfolio,
  getIndustries,
  getTestimonials,
} from "@/lib/data";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  const [industries, portfolioItems, graduates, testimonials, inquiries] = authenticated
    ? await Promise.all([
        getIndustries(true),
        getAllPortfolioItems(),
        getGraduatesWithPortfolio(),
        getTestimonials(),
        getAllInquiries(),
      ])
    : [[], [], [], [], []];

  const tursoRemote = Boolean(
    process.env.TURSO_DATABASE_URL &&
      !process.env.TURSO_DATABASE_URL.startsWith("file:")
  );

  return (
    <AdminDashboardClient
      authenticated={authenticated}
      initialIndustries={industries}
      initialPortfolio={portfolioItems}
      initialGraduates={graduates}
      initialTestimonials={testimonials}
      initialInquiries={inquiries}
      cloudinaryReady={isCloudinaryConfigured()}
      tursoRemote={tursoRemote}
    />
  );
}
