// Dolly's latest uploads from the channel's public RSS feed (no API key),
// read once per build. Shorts are told apart by /shorts/{id}: YouTube answers
// 200 for a Short and redirects for a regular video. If the feed fails, the
// snapshot in src/data/youtube-snapshot.json keeps the page populated.
import snapshot from '@/data/youtube-snapshot.json';
import { site } from '@/data/site';

export type ChannelVideo = {
  id: string;
  title: string;
  // ISO date; curated videos without one sort last.
  published?: string;
  kind: 'video' | 'short';
};

const TIMEOUT_MS = 8000;

const decode = (text: string) =>
  text
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

async function isShort(id: string): Promise<boolean> {
  const response = await fetch(`https://www.youtube.com/shorts/${id}`, {
    method: 'HEAD',
    redirect: 'manual',
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  return response.status === 200;
}

async function fetchFeed(): Promise<ChannelVideo[] | null> {
  try {
    const response = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${site.youtubeChannelId}`,
      { signal: AbortSignal.timeout(TIMEOUT_MS) },
    );
    if (!response.ok) return null;
    const xml = await response.text();
    const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(
      ([, entry]) => ({
        id: /<yt:videoId>([^<]+)</.exec(entry)?.[1] ?? '',
        title: decode(/<title>([^<]*)</.exec(entry)?.[1] ?? ''),
        published: /<published>([^<]+)</.exec(entry)?.[1],
      }),
    );
    const videos = entries.filter((entry) => entry.id && entry.title);
    if (videos.length === 0) return null;
    const kinds = await Promise.all(videos.map((video) => isShort(video.id)));
    return videos.map((video, i) => ({
      ...video,
      kind: kinds[i] ? 'short' : 'video',
    }));
  } catch {
    return null;
  }
}

let cached: Promise<ChannelVideo[]> | undefined;

/** Latest uploads, newest first; falls back to the committed snapshot. */
export function getLatestVideos(): Promise<ChannelVideo[]> {
  cached ??= fetchFeed().then(
    (videos) => videos ?? (snapshot as ChannelVideo[]),
  );
  return cached;
}

// Thumbnail candidates, best first. hq720 (1280×720) holds a Short's vertical
// frame centered on a blurred backdrop, so a 9:16 center crop shows the Short;
// oardefault is the vertical one. A missing size comes back as a ~1 KB 120×90
// placeholder, so anything that small is skipped.
const THUMBNAILS = ['hq720', 'oardefault', 'hqdefault'];
const PLACEHOLDER_MAX_BYTES = 2000;

const thumbnailCache = new Map<string, Promise<string>>();

async function resolveThumbnail(id: string): Promise<string> {
  for (const size of THUMBNAILS) {
    const url = `https://i.ytimg.com/vi/${id}/${size}.jpg`;
    try {
      const response = await fetch(url, {
        method: 'HEAD',
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      const bytes = Number(response.headers.get('content-length') ?? 0);
      if (response.ok && bytes > PLACEHOLDER_MAX_BYTES) return url;
    } catch {
      // Try the next size.
    }
  }
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

/** Best available thumbnail URL for a video, checked once per build. */
export function videoThumbnail(id: string): Promise<string> {
  let url = thumbnailCache.get(id);
  if (!url) {
    url = resolveThumbnail(id);
    thumbnailCache.set(id, url);
  }
  return url;
}
