import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const industries = sqliteTable("industries", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  nameEn: text("name_en").notNull(),
  nameAr: text("name_ar").notNull(),
  subtitleEn: text("subtitle_en").notNull().default(""),
  subtitleAr: text("subtitle_ar").notNull().default(""),
  coverImageUrl: text("cover_image_url").notNull(),
  statValue: text("stat_value").notNull().default("+240%"),
  statLabelEn: text("stat_label_en").notNull().default("Avg Growth"),
  statLabelAr: text("stat_label_ar").notNull().default("متوسط النمو"),
  displayOrder: integer("display_order").notNull().default(0),
  isVisible: integer("is_visible", { mode: "boolean" }).notNull().default(true),
  createdAt: text("created_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});

export const graduates = sqliteTable("graduates", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  nameEn: text("name_en").notNull(),
  nameAr: text("name_ar").notNull(),
  roleEn: text("role_en").notNull().default("Creative Specialist"),
  roleAr: text("role_ar").notNull().default("متخصص إبداعي"),
  bioEn: text("bio_en").notNull(),
  bioAr: text("bio_ar").notNull(),
  avatarUrl: text("avatar_url").notNull(),
  tracks: text("tracks").notNull(), // JSON array of TrackKey: ["marketing","reel_making"]
  cohort: text("cohort").notNull().default("2026"),
  instagramUrl: text("instagram_url").default(""),
  facebookUrl: text("facebook_url").default(""),
  behanceUrl: text("behance_url").default(""),
  whatsapp: text("whatsapp").default(""),
  isCertified: integer("is_certified", { mode: "boolean" }).notNull().default(true),
  isFeatured: integer("is_featured", { mode: "boolean" }).notNull().default(false),
  displayOrder: integer("display_order").notNull().default(0),
  createdAt: text("created_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});

export const portfolioItems = sqliteTable("portfolio_items", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  graduateId: integer("graduate_id").references(() => graduates.id, {
    onDelete: "set null",
  }),
  industryId: integer("industry_id").references(() => industries.id, {
    onDelete: "set null",
  }),
  ownerType: text("owner_type").notNull().default("agency"), // "agency" | "graduate" | "both"
  clientName: text("client_name").default(""),
  type: text("type").notNull(), // "campaign" | "reel" | "design"
  titleEn: text("title_en").notNull(),
  titleAr: text("title_ar").notNull(),
  descriptionEn: text("description_en").default(""),
  descriptionAr: text("description_ar").default(""),
  thumbnailUrl: text("thumbnail_url").notNull(),
  mediaUrl: text("media_url").notNull(),
  mediaResourceType: text("media_resource_type").notNull().default("image"), // "image" | "video" | "embed"
  platform: text("platform").notNull().default("cloudinary"), // "cloudinary" | "instagram" | "facebook" | "external"
  metricsJson: text("metrics_json").default("[]"), // JSON array of { label: string, value: string }
  viewsLabel: text("views_label").default(""),
  displayOrder: integer("display_order").notNull().default(0),
  createdAt: text("created_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});

export const testimonials = sqliteTable("testimonials", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  audience: text("audience").notNull().default("client"), // "client" | "graduate"
  format: text("format").notNull().default("quote"), // "quote" | "screenshot" | "video"
  authorNameEn: text("author_name_en").notNull(),
  authorNameAr: text("author_name_ar").notNull(),
  roleOrBrandEn: text("role_or_brand_en").notNull().default(""),
  roleOrBrandAr: text("role_or_brand_ar").notNull().default(""),
  quoteEn: text("quote_en").default(""),
  quoteAr: text("quote_ar").default(""),
  mediaUrl: text("media_url").default(""),
  thumbnailUrl: text("thumbnail_url").default(""),
  metricBadge: text("metric_badge").default(""),
  rating: integer("rating").notNull().default(5),
  industryId: integer("industry_id").references(() => industries.id, {
    onDelete: "set null",
  }),
  trackKey: text("track_key").default(""), // "marketing" | "graphic_design" | "reel_making" | ""
  graduateId: integer("graduate_id").references(() => graduates.id, {
    onDelete: "set null",
  }),
  isFeatured: integer("is_featured", { mode: "boolean" }).notNull().default(true),
  displayOrder: integer("display_order").notNull().default(0),
  createdAt: text("created_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});

export const inquiries = sqliteTable("inquiries", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  kind: text("kind").notNull(), // "course_booking" | "agency_service" | "hire_graduate"
  fullName: text("full_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").default(""),
  trackOrService: text("track_or_service").notNull(),
  businessIndustry: text("business_industry").default(""),
  graduateId: integer("graduate_id"),
  graduateName: text("graduate_name").default(""),
  notes: text("notes").default(""),
  status: text("status").notNull().default("new"), // "new" | "contacted" | "enrolled" | "closed"
  createdAt: text("created_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});

export type IndustryRow = typeof industries.$inferSelect;
export type NewIndustryRow = typeof industries.$inferInsert;
export type GraduateRow = typeof graduates.$inferSelect;
export type NewGraduateRow = typeof graduates.$inferInsert;
export type PortfolioItemRow = typeof portfolioItems.$inferSelect;
export type NewPortfolioItemRow = typeof portfolioItems.$inferInsert;
export type TestimonialRow = typeof testimonials.$inferSelect;
export type NewTestimonialRow = typeof testimonials.$inferInsert;
export type InquiryRow = typeof inquiries.$inferSelect;
export type NewInquiryRow = typeof inquiries.$inferInsert;
