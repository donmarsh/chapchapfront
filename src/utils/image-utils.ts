/**
 * Utility functions for handling image URLs in the ChapChap storefront.
 */

// Legacy BunnyCDN hostname, kept only to recognize and resize images uploaded before
// the move to Cloudflare R2.
const LEGACY_BUNNY_CDN_HOST = 'b-cdn.net';

export function isLegacyBunnyUrl(url: string): boolean {
  return typeof url === 'string' && !!url && url.includes(LEGACY_BUNNY_CDN_HOST);
}

// Get the proper image URL for display with optional resizing parameters
export function getImageUrl(imageUrl: string, width?: number, height?: number): string {
  if (!imageUrl) return '';

  // Legacy BunnyCDN URLs support on-the-fly resizing via query params
  if (isLegacyBunnyUrl(imageUrl)) {
    if (width || height) {
      const separator = imageUrl.includes('?') ? '&' : '?';
      let resizeParams = '';
      if (width) resizeParams += `width=${width}`;
      if (width && height) resizeParams += '&';
      if (height) resizeParams += `height=${height}`;
      return `${imageUrl}${separator}${resizeParams}`;
    }
    return imageUrl;
  }
  // If it's a local URL (starts with /uploads/), prepend the API URL
  if (imageUrl.startsWith('/uploads/')) {
    return `${process.env.NEXT_PUBLIC_API_URL}${imageUrl}`;
  }

  // Otherwise (e.g. an R2 URL) return as is
  return imageUrl;
}
