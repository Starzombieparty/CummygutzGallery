import ScenecoreBackground from '@/components/ScenecoreBackground';
import GalleryHeader from '@/components/GalleryHeader';
import WelcomeMessage from '@/components/WelcomeMessage';
import ArtGallery from '@/components/ArtGallery';
import GifFrame from '@/components/GifFrame';
import AboutSection from '@/components/AboutSection';
import BottomMessage from '@/components/BottomMessage';

import art1 from '@assets/generated_images/Scene_aesthetic_anime_art_fa210400.png';
import art2 from '@assets/generated_images/Scenecore_character_artwork_3513c277.png';
import art3 from '@assets/generated_images/Chibi_scene_art_6b8da294.png';
import art4 from '@assets/generated_images/Colorful_scene_illustration_9ea9c2df.png';
import art5 from '@assets/generated_images/Emo_scene_character_249f7eb4.png';
import art6 from '@assets/generated_images/Kawaii_scenecore_art_b5990477.png';

export default function Home() {
  const artworkImages = [art1, art2, art3, art4, art5, art6];

  return (
    <>
      <ScenecoreBackground />
      
      <div className="relative z-10 max-w-6xl mx-auto px-5 py-12 md:px-8 md:py-16">
        <GalleryHeader />
        <WelcomeMessage />
        <ArtGallery images={artworkImages} />
        <GifFrame />
        <AboutSection />
        <BottomMessage />
      </div>
    </>
  );
}
