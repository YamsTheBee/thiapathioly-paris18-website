function ImageTransition() {
  return (
    <div
      className="relative h-[70vh] bg-cover bg-center bg-[url('https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?q=80&w=2070')] md:bg-fixed"
      role="img"
      aria-label="Ambiance culinaire africaine élégante"
    >
      <div className="absolute inset-0 bg-black/30" />
    </div>
  );
}

export default ImageTransition;