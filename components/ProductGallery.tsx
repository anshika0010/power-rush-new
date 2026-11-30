/**
 * Instagram posts shown on the flavour detail page.
 * To change the gallery, edit the links below — paste any post or reel URL
 * (tracking params like ?utm_source=... are stripped automatically).
 */
const INSTAGRAM_POSTS = [
  "https://www.instagram.com/reel/DgNNiMNtaaj/",
  "https://www.instagram.com/p/DgKlbBFvv4O/",
  "https://www.instagram.com/reel/DgIGgrItqlY/",
];

/** Turns a post/reel link into its embeddable URL, e.g. /reel/ABC/ -> /reel/ABC/embed */
function toEmbedUrl(link: string) {
  const { pathname } = new URL(link);
  const [type, code] = pathname.split("/").filter(Boolean);
  return `https://www.instagram.com/${type}/${code}/embed`;
}

export default function ProductGallery() {
  return (
    <section
      aria-label="Power Rush on Instagram"
      className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3"
    >
      {INSTAGRAM_POSTS.map((link, i) => (
        <div
          key={link}
          className="overflow-hidden rounded-xl border border-black/10 bg-white"
        >
          <iframe
            src={toEmbedUrl(link)}
            title={`Power Rush Instagram post ${i + 1}`}
            loading="lazy"
            allowFullScreen
            scrolling="no"
            className="block h-[500px] w-full border-0"
          />
        </div>
      ))}
    </section>
  );
}
