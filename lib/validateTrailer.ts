export function extractYouTubeVideoId(url: string): string | null {
  try {
    // Must be a valid URL
    const parsed = new URL(url);
    // Only allow youtube.com and youtu.be
    if (!['www.youtube.com', 'youtube.com', 'youtu.be'].includes(parsed.hostname)) {
      return null;
    }
    if (parsed.hostname === 'youtu.be') {
      const id = parsed.pathname.slice(1);
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    const id = parsed.searchParams.get('v');
    return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}
