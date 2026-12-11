/** Convert common YouTube/Vimeo URLs into embeddable URLs. */
export function toEmbedUrl(url: string): string {
  if (!url) return "";
  try {
    const u = new URL(url);
    // youtu.be/<id>
    if (u.hostname.includes("youtu.be")) {
      return `https://www.youtube.com/embed/${u.pathname.slice(1)}`;
    }
    // youtube.com/watch?v=<id>
    if (u.hostname.includes("youtube.com")) {
      if (u.pathname.startsWith("/embed/")) return url;
      const id = u.searchParams.get("v");
      if (id) return `https://www.youtube.com/embed/${id}`;
    }
    // vimeo.com/<id>
    if (u.hostname.includes("vimeo.com") && !u.hostname.includes("player")) {
      return `https://player.vimeo.com/video/${u.pathname.slice(1)}`;
    }
    return url;
  } catch {
    return url;
  }
}
