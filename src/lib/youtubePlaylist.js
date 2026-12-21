// lib/youtubePlaylist.js
// Fetches and parses a public YouTube / YT Music playlist via its free RSS/Atom feed.
// No API key required. Designed for Next.js Server Components with ISR (revalidate = 3600).

const DEFAULT_PLAYLIST_ID = "PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI"; // Public YouTube Music Top Tracks fallback

function decodeXmlEntities(str = "") {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .trim();
}

function extractTag(block, tagName) {
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = block.match(new RegExp(`<${escaped}[^>]*>([\\s\\S]*?)<\\/${escaped}>`, "i"));
  return match ? decodeXmlEntities(match[1]) : "";
}

function extractAttr(block, tagName, attrName) {
  const escapedTag = tagName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const escapedAttr = attrName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = block.match(
    new RegExp(`<${escapedTag}[^>]*\\s${escapedAttr}=["']([^"']+)["'][^>]*\\/?>`, "i")
  );
  return match ? decodeXmlEntities(match[1]) : "";
}

/**
 * Parses YouTube Atom XML into structured playlist metadata + track items.
 */
export function parseYouTubePlaylistXml(xml, playlistId) {
  if (!xml || typeof xml !== "string") {
    return { playlistTitle: "My Playlist", playlistId, tracks: [] };
  }

  // Feed-level title appears before the first <entry>
  const firstEntryIndex = xml.indexOf("<entry>");
  const headerXml = firstEntryIndex !== -1 ? xml.slice(0, firstEntryIndex) : xml;
  const playlistTitle = extractTag(headerXml, "title") || "My YouTube Music Playlist";

  const entryMatches = xml.match(/<entry>[\s\S]*?<\/entry>/gi) || [];
  const tracks = entryMatches
    .map((entry) => {
      const videoId = extractTag(entry, "yt:videoId");
      const title = extractTag(entry, "title");
      const authorBlock = entry.match(/<author>[\s\S]*?<\/author>/i)?.[0] || "";
      const artist = extractTag(authorBlock, "name") || "Unknown Artist";
      const published = extractTag(entry, "published");
      const updated = extractTag(entry, "updated");
      const link =
        extractAttr(entry, "link", "href") ||
        (videoId ? `https://www.youtube.com/watch?v=${videoId}` : "");
      const thumbnail =
        extractAttr(entry, "media:thumbnail", "url") ||
        (videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : "");

      if (!videoId || !title) return null;

      return {
        id: videoId,
        videoId,
        title,
        artist,
        published,
        updated,
        link,
        ytMusicLink: `https://music.youtube.com/watch?v=${videoId}&list=${playlistId}`,
        thumbnail,
      };
    })
    .filter(Boolean);

  return {
    playlistTitle,
    playlistId,
    tracks,
  };
}

function normalizePlaylistId(input) {
  const raw = (input || "").trim();
  if (!raw) return DEFAULT_PLAYLIST_ID;
  const listMatch = raw.match(/[?&]list=([a-zA-Z0-9_-]+)/);
  if (listMatch) return listMatch[1];
  return raw;
}

/**
 * Fetches the public YouTube / YT Music playlist RSS feed with 1-hour ISR caching.
 */
export async function getYouTubePlaylist(
  rawPlaylistId = process.env.YOUTUBE_PLAYLIST_ID ||
    process.env.NEXT_PUBLIC_YOUTUBE_PLAYLIST_ID ||
    DEFAULT_PLAYLIST_ID
) {
  const playlistId = normalizePlaylistId(rawPlaylistId);
  const feedUrl = `https://www.youtube.com/feeds/videos.xml?playlist_id=${encodeURIComponent(
    playlistId
  )}`;

  try {
    const res = await fetch(feedUrl, {
      next: { revalidate: 3600 },
      headers: {
        Accept: "application/atom+xml, application/xml, text/xml",
      },
    });

    if (!res.ok) {
      throw new Error(`YouTube RSS returned ${res.status}`);
    }

    const xml = await res.text();
    const parsed = parseYouTubePlaylistXml(xml, playlistId);

    return {
      ...parsed,
      playlistUrl: `https://www.youtube.com/playlist?list=${playlistId}`,
      ytMusicPlaylistUrl: `https://music.youtube.com/playlist?list=${playlistId}`,
      syncedAt: new Date().toISOString(),
      error: null,
    };
  } catch (error) {
    console.error("Failed to fetch YouTube playlist RSS:", error);
    return {
      playlistTitle: "Coding & Focus Mix",
      playlistId,
      playlistUrl: `https://www.youtube.com/playlist?list=${playlistId}`,
      ytMusicPlaylistUrl: `https://music.youtube.com/playlist?list=${playlistId}`,
      tracks: [],
      syncedAt: new Date().toISOString(),
      error: error.message || "Unable to load playlist right now.",
    };
  }
}
