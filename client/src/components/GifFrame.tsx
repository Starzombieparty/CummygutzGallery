interface GifFrameProps {
  gifUrl?: string;
}

export default function GifFrame({ gifUrl }: GifFrameProps) {
  return (
    <div className="my-10" style={{ animation: 'float 4s ease-in-out infinite 1s' }}>
      <div className="text-center mb-6">
        <h2 
          className="inline-block text-3xl md:text-4xl font-bold px-6 py-3 border-4 border-black rounded-2xl bg-white/90"
          style={{ 
            color: '#ff00ff',
            textShadow: '2px 2px 0px #00ffff, 4px 4px 0px #ffff00',
          }}
          data-testid="text-gif-title"
        >
          XD
        </h2>
      </div>

      <div 
        className="bg-white/95 border-8 border-black rounded-3xl p-8"
        style={{
          boxShadow: '10px 10px 0px #ff00ff, 20px 20px 0px #00ffff',
        }}
      >
        <div className="flex flex-col gap-6">
          <a 
            href="https://zombielover.straw.page/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block text-center text-lg font-bold px-8 py-4 border-4 border-black rounded-3xl transition-transform hover:-translate-y-1"
            style={{
              background: 'linear-gradient(90deg, #ff00ff, #00ffff)',
              color: '#000000',
              boxShadow: '5px 5px 0px #000000',
            }}
            data-testid="link-strawpage"
          >
            ✨ My Strawpage ✨
          </a>

          <div 
            className="border-4 border-black rounded-2xl p-5 bg-white/90"
            style={{ boxShadow: '5px 5px 0px #ff00ff', minHeight: '300px' }}
          >
            <div className="text-center mb-4">
              <h3 className="text-2xl font-bold" style={{ color: '#ff00ff' }}>
                ★ Marco para tu GIF ★
              </h3>
            </div>
            <div 
              className="border-4 border-dashed rounded-xl w-full h-64 flex items-center justify-center"
              style={{
                borderColor: '#ff00ff',
                background: 'linear-gradient(135deg, rgba(255, 0, 255, 0.1), rgba(0, 255, 255, 0.1))',
              }}
              data-testid="container-gif-frame"
            >
              {gifUrl ? (
                <img src={gifUrl} alt="Custom GIF" className="max-w-full max-h-full rounded-lg" />
              ) : (
                <div className="text-center font-bold" style={{ color: '#ff00ff' }}>
                  <div className="text-xl">✨ Inserta tu GIF aquí ✨</div>
                  <div className="text-sm mt-2" style={{ color: '#000000' }}>
                    Usa una URL completa (https://...)
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
