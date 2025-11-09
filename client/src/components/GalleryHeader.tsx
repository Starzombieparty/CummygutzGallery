export default function GalleryHeader() {
  return (
    <header className="text-center mb-8" style={{ animation: 'float 4s ease-in-out infinite' }}>
      <h1 
        className="text-5xl md:text-6xl font-bold text-white uppercase mb-5"
        style={{
          textShadow: '4px 4px 0px #ff00ff, 8px 8px 0px #00ffff, 12px 12px 0px #ffff00, 16px 16px 0px #ff0080',
          letterSpacing: '4px',
          animation: 'rainbow 4s linear infinite',
        }}
        data-testid="text-gallery-title"
      >
        CUMMYGUTZ GALLERY
      </h1>
      <div 
        className="inline-block text-lg md:text-2xl text-black font-bold px-6 py-3 border-4 border-black rounded-2xl"
        style={{
          background: 'linear-gradient(90deg, #ff00ff, #00ffff, #ffff00, #ff0080)',
          boxShadow: '6px 6px 0px #000000',
          animation: 'pulse 3s ease-in-out infinite',
        }}
        data-testid="text-gallery-subtitle"
      >
        ✧･ﾟ: *✧･ﾟ:* Some of my art without a specific order *:･ﾟ✧*:･ﾟ✧
      </div>
    </header>
  );
}
