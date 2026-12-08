import { v2 as cloudinary } from "cloudinary";
import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
}

function configureCloudinary() {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

export interface UploadResult {
  url: string;
  thumbnailUrl: string;
  resourceType: "image" | "video";
  provider: "cloudinary" | "local";
  publicId?: string;
}

export async function uploadMediaBuffer(
  buffer: Buffer,
  originalName: string,
  mimeType: string
): Promise<UploadResult> {
  const isVideo = mimeType.startsWith("video/");
  const resourceType: "image" | "video" = isVideo ? "video" : "image";

  if (isCloudinaryConfigured()) {
    configureCloudinary();
    const folder = process.env.CLOUDINARY_UPLOAD_FOLDER || "makido";

    const result = await new Promise<{
      secure_url: string;
      public_id: string;
      resource_type: string;
    }>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: resourceType,
          overwrite: false,
          unique_filename: true,
        },
        (error, res) => {
          if (error || !res) {
            reject(error || new Error("Cloudinary upload failed"));
            return;
          }
          resolve({
            secure_url: res.secure_url,
            public_id: res.public_id,
            resource_type: res.resource_type,
          });
        }
      );
      stream.end(buffer);
    });

    const thumbnailUrl = isVideo
      ? cloudinary.url(result.public_id, {
          resource_type: "video",
          format: "jpg",
          transformation: [{ width: 720, crop: "limit", quality: "auto" }],
          secure: true,
        })
      : result.secure_url;

    return {
      url: result.secure_url,
      thumbnailUrl,
      resourceType,
      provider: "cloudinary",
      publicId: result.public_id,
    };
  }

  if (process.env.VERCEL) {
    throw new Error(
      "Cloudinary is not configured yet. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in Vercel Environment Variables to upload files directly (or paste an image/Instagram/Facebook URL)."
    );
  }

  // Graceful local storage fallback during development before Cloudinary keys are added
  const ext = path.extname(originalName).toLowerCase() || (isVideo ? ".mp4" : ".jpg");
  const safeName = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadsDir, { recursive: true });
  await fs.writeFile(path.join(uploadsDir, safeName), buffer);

  const localUrl = `/uploads/${safeName}`;
  return {
    url: localUrl,
    thumbnailUrl: localUrl,
    resourceType,
    provider: "local",
  };
}

export { resolveMediaEmbed, type SocialEmbedInfo } from "./media-embed";
