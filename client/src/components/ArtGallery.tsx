interface ArtGalleryProps {
  images: string[];
}

export default function ArtGallery({ images }: ArtGalleryProps) {
  return (
    <div className="my-10" style={{ animation: 'float 5s ease-in-out infinite' }}>
      <div className="text-center mb-6">
        <h2 
          className="inline-block text-3xl md:text-4xl font-bold px-6 py-3 border-4 border-black rounded-2xl bg-white/90"
          style={{ 
            color: '#ff00ff',
            textShadow: '2px 2px 0px #00ffff, 4px 4px 0px #ffff00',
          }}
          data-testid="text-section-title"
        >
          :33
        </h2>
      </div>

      <div 
        className="bg-white/95 border-8 border-black rounded-3xl p-8"
        style={{
          boxShadow: '10px 10px 0px #ff00ff, 20px 20px 0px #00ffff, 30px 30px 0px #ffff00',
          minHeight: '600px',
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <div
              key={i}
              className="bg-white border-4 border-black rounded-2xl p-4 hover:scale-[1.02] transition-transform cursor-pointer"
              style={{ boxShadow: '5px 5px 0px #ff00ff' }}
              data-testid={`card-artwork-${i}`}
            >
              <img
                src={img}
                alt={`Artwork ${i + 1}`}
                className="w-full h-64 object-cover rounded-xl"
                data-testid={`img-artwork-${i}`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
