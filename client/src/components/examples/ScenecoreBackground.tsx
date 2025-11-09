import ScenecoreBackground from '../ScenecoreBackground';

export default function ScenecoreBackgroundExample() {
  return (
    <>
      <ScenecoreBackground />
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="bg-white/95 border-8 border-black rounded-3xl p-8 text-center"
             style={{ boxShadow: '10px 10px 0px #ff00ff, 20px 20px 0px #00ffff' }}>
          <h2 className="text-4xl font-bold">Scenecore Background</h2>
          <p className="mt-4">Animated gradient with floating stars and decorations</p>
        </div>
      </div>
    </>
  );
}
