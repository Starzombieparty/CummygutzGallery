export default function WelcomeMessage() {
  return (
    <div className="text-center my-8" style={{ animation: 'pulse 4s ease-in-out infinite' }}>
      <div 
        className="inline-block text-xl md:text-2xl text-black font-bold px-6 py-4 border-4 border-black rounded-3xl"
        style={{
          background: 'linear-gradient(135deg, #ff00ff, #00ffff, #ffff00)',
          boxShadow: '5px 5px 0px #000000',
          animation: 'rainbow 5s linear infinite',
        }}
        data-testid="text-welcome-message"
      >
        welcome, just scroll down! ✨💖
      </div>
    </div>
  );
}
