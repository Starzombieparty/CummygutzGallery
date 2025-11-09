export default function ScenecoreBackground() {
  const stars = [
    { symbol: '★', top: '8%', left: '5%', color: '#ff00ff', delay: '0s' },
    { symbol: '♥', top: '15%', right: '8%', color: '#00ffff', delay: '0.5s' },
    { symbol: '★', top: '45%', left: '3%', color: '#ffff00', delay: '1s' },
    { symbol: '♦', bottom: '20%', right: '5%', color: '#ff0080', delay: '1.5s' },
    { symbol: '★', top: '35%', right: '3%', color: '#8000ff', delay: '0.3s' },
    { symbol: '♥', bottom: '35%', left: '8%', color: '#00ff80', delay: '0.8s' },
    { symbol: '✧', top: '60%', left: '12%', color: '#ff00ff', delay: '1.2s' },
    { symbol: '♠', bottom: '10%', right: '15%', color: '#00ffff', delay: '0.7s' },
  ];

  const corners = [
    { symbol: '✧', position: 'top-5 left-5', color: '#ff00ff' },
    { symbol: '♥', position: 'top-5 right-5', color: '#00ffff', delay: '0.5s' },
    { symbol: '★', position: 'bottom-5 left-5', color: '#ffff00', delay: '1s' },
    { symbol: '♦', position: 'bottom-5 right-5', color: '#ff0080', delay: '1.5s' },
  ];

  return (
    <>
      <div 
        className="fixed inset-0 -z-10"
        style={{
          background: 'linear-gradient(45deg, #ff00ff, #00ffff, #ffff00, #ff0080, #8000ff)',
          backgroundSize: '400% 400%',
          animation: 'gradientShift 6s ease infinite',
        }}
      />
      
      <div className="fixed inset-0 pointer-events-none z-0">
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute text-4xl"
            style={{
              top: star.top,
              left: star.left,
              right: star.right,
              bottom: star.bottom,
              color: star.color,
              animation: `sparkle 2.5s ease-in-out infinite`,
              animationDelay: star.delay,
            }}
          >
            {star.symbol}
          </div>
        ))}
      </div>

      <div className="fixed z-[5] pointer-events-none">
        {corners.map((corner, i) => (
          <div
            key={i}
            className={`absolute ${corner.position} text-4xl`}
            style={{
              color: corner.color,
              animation: 'sparkle 3s ease-in-out infinite',
              animationDelay: corner.delay || '0s',
            }}
          >
            {corner.symbol}
          </div>
        ))}
      </div>
    </>
  );
}
