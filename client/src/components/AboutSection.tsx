export default function AboutSection() {
  return (
    <div className="my-10" style={{ animation: 'float 4s ease-in-out infinite 2s' }}>
      <div 
        className="bg-white/90 border-8 border-black rounded-3xl p-8 relative"
        style={{
          boxShadow: '8px 8px 0px #ff00ff, 16px 16px 0px #00ffff',
        }}
      >
        <div
          className="absolute text-4xl"
          style={{
            top: '-15px',
            left: '30px',
            color: '#ff00ff',
            animation: 'sparkle 2s ease-in-out infinite',
          }}
        >
          ♥
        </div>
        <div
          className="absolute text-4xl"
          style={{
            bottom: '-15px',
            right: '30px',
            color: '#00ffff',
            animation: 'sparkle 2s ease-in-out infinite 0.7s',
          }}
        >
          ★
        </div>

        <div 
          className="text-center text-3xl md:text-4xl font-bold mb-6"
          style={{
            color: '#ff00ff',
            textShadow: '2px 2px 0px #00ffff, 4px 4px 0px #ffff00',
          }}
          data-testid="text-about-title"
        >
          more about me
        </div>
        
        <p 
          className="text-center text-base md:text-lg leading-relaxed"
          style={{ color: '#000000' }}
          data-testid="text-about-description"
        >
          Hi!! I'm Canni/Rox/Cummy!! I am a somewhat creative person who draws, my art is inspired on some 2000s art and some aesthetics, subcultures and fandoms, the art that u r looking at its a little old, I'm trying to improve and make it more nostalgic, my goal is to draw in a moe artstyle or in a scene artstyle, I promise I'll download something again very soon, just wait :3
        </p>
      </div>
    </div>
  );
}
