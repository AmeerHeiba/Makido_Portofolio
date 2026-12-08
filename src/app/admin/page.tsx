import React from "react";
import { isAdminAuthenticated } from "@/lib/auth";
import { isCloudinaryConfigured } from "@/lib/cloudinary";
import { getAllInquiries, getGraduatesWithPortfolio } from "@/lib/data";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  const [graduates, inquiries] = authenticated
    ? await Promise.all([getGraduatesWithPortfolio(), getAllInquiries()])
    : [[], []];

  const tursoRemote = Boolean(
    process.env.TURSO_DATABASE_URL &&
      !process.env.TURSO_DATABASE_URL.startsWith("file:")
  );

  return (
    <AdminDashboardClient
      authenticated={authenticated}
      initialGraduates={graduates}
      initialInquiries={inquiries}
      cloudinaryReady={isCloudinaryConfigured()}
      tursoRemote={tursoRemote}
    />
  );
}
