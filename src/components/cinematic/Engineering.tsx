const engineeringVideo = "/videos/engineering-layers.mp4";

/** Chapter 03 — Engineering Every Layer (full video) */
export function Engineering() {
  return (
    <section id="engineering" className="relative h-screen overflow-hidden bg-black">
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
        aria-label="Engineering Every Layer — exploded CP Ply layers with technology callouts"
      >
        <source src={engineeringVideo} type="video/mp4" />
      </video>
    </section>
  );
}
