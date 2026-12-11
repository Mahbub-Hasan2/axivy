function getEmbedUrl(url) {
  if (!url) return null;

  try {
    const parsed = new URL(url);
    const isYoutube = parsed.hostname.includes('youtube.com') || parsed.hostname === 'youtu.be';
    if (isYoutube) {
      const videoId = parsed.hostname === 'youtu.be' ? parsed.pathname.slice(1) : parsed.searchParams.get('v') || parsed.pathname.split('/').filter(Boolean).pop();
      return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}` : null;
    }
    if (parsed.hostname.includes('loom.com')) {
      const videoId = parsed.pathname.split('/').filter(Boolean).pop();
      return videoId ? `https://www.loom.com/embed/${videoId}` : null;
    }
    return /\.mp4(?:$|\?)/i.test(parsed.pathname) ? url : null;
  } catch {
    return null;
  }
}

export default function DemoVideo({ url }) {
  const embedUrl = getEmbedUrl(url);
  if (!embedUrl) return null;

  const isMp4 = /\.mp4(?:$|\?)/i.test(embedUrl);
  return <section className="band band-white" aria-labelledby="demo-video-title">
    <div className="shell">
      <h2 id="demo-video-title" className="t-h2">See how it works in 60 seconds</h2>
      <div className="video-frame">
        {isMp4 ? <video controls preload="metadata"><source src={embedUrl} type="video/mp4" /></video> : <iframe src={embedUrl} title="Axivy demo video: how an enquiry system works" loading="lazy" allowFullScreen />}
      </div>
    </div>
  </section>;
}
