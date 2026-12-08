export interface SocialEmbedInfo {
  platform: "instagram" | "facebook" | "cloudinary" | "external";
  embedUrl: string | null;
  isDirectVideo: boolean;
}

export function resolveMediaEmbed(rawUrl: string): SocialEmbedInfo {
  const url = (rawUrl || "").trim();
  if (!url) {
    return { platform: "external", embedUrl: null, isDirectVideo: false };
  }

  // Direct video files (Cloudinary / mp4 / webm / mov)
  if (
    /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url) ||
    (url.includes("res.cloudinary.com") && url.includes("/video/upload/"))
  ) {
    return {
      platform: url.includes("res.cloudinary.com") ? "cloudinary" : "external",
      embedUrl: null,
      isDirectVideo: true,
    };
  }

  // Instagram Reel or Post: https://www.instagram.com/reel/CODE/ or /p/CODE/
  const igMatch = url.match(/instagram\.com\/(?:reel|reels|p|tv)\/([A-Za-z0-9_-]+)/i);
  if (igMatch) {
    return {
      platform: "instagram",
      embedUrl: `https://www.instagram.com/reel/${igMatch[1]}/embed/captioned/`,
      isDirectVideo: false,
    };
  }

  // Facebook Reel / Video / Post
  if (/facebook\.com|fb\.watch/i.test(url)) {
    const isVideoOrReel = /\/(reel|reels|videos|watch)\b|fb\.watch/i.test(url);
    const embedUrl = isVideoOrReel
      ? `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&width=360`
      : `https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(url)}&show_text=true&width=500`;
    return {
      platform: "facebook",
      embedUrl,
      isDirectVideo: false,
    };
  }

  if (url.includes("res.cloudinary.com")) {
    return { platform: "cloudinary", embedUrl: null, isDirectVideo: false };
  }

  return { platform: "external", embedUrl: null, isDirectVideo: false };
}
