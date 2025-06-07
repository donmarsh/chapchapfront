/**
 * Utility functions for handling BunnyNet images in the ChapChap frontend
 */

// BunnyNet configuration from environment variables
const API_KEY = process.env.NEXT_PUBLIC_BUNNY_API_KEY || '';
const STORAGE_ZONE = process.env.NEXT_PUBLIC_BUNNY_STORAGE_ZONE || '';
const UPLOAD_URL = process.env.NEXT_PUBLIC_BUNNY_STORAGE_ENDPOINT || '';
const CDN_URL = process.env.NEXT_PUBLIC_BUNNY_CDN_URL || '';

// Check if a URL is a BunnyNet CDN URL
export function isBunnyNetUrl(url: string): boolean {
  if (typeof url !== 'string' || !url) return false;
  return url.includes('b-cdn.net') ||
         url.startsWith('https://chapchap.b-cdn.net') ||
         (typeof UPLOAD_URL === 'string' && !!UPLOAD_URL && url.includes(UPLOAD_URL));
}

// Get the proper image URL for display with optional resizing parameters
export function getImageUrl(imageUrl: string, width?: number, height?: number): string {
  if (!imageUrl) return '';
  
  // If it's already a BunnyNet URL, handle resizing if needed
  if (isBunnyNetUrl(imageUrl)) {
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
  
  // Otherwise return as is
  return imageUrl;
}

/**
 * Uploads a file directly to BunnyCDN from the browser and returns the public URL.
 * @param file File to upload
 * @param folder Folder path in Bunny storage zone
 * @returns Public URL of the uploaded file
 */
export async function uploadToBunnyFrontend(file: File, folder: string = ''): Promise<string> {
  const apiKey = API_KEY;
  const storageZone = STORAGE_ZONE;
  const storageUrl = `${UPLOAD_URL}/${storageZone}`;
  if (!apiKey || !storageZone || !storageUrl) throw new Error('BunnyCDN config missing');

  const ext = file.name.split('.').pop() || 'jpg';
  const uniqueName = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}.${ext}`;
  const path = folder ? `${folder}/${uniqueName}` : uniqueName;
  const url = `${storageUrl}/${path}`;
  const finalUrl = `${CDN_URL}/${path}`; 
  
  const res = await fetch(url, {
    method: 'PUT',
    headers: {
      'AccessKey': apiKey,
      'Content-Type': file.type || 'application/octet-stream',
    },
    body: file,
  });
  
  if (!res.ok) {
    console.error('Failed to upload to BunnyCDN:', res.status, res.statusText);
    throw new Error('Failed to upload to BunnyCDN network'+res.status+res.statusText);
  }
  
  return finalUrl;
}
