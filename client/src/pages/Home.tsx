import ScenecoreBackground from '@/components/ScenecoreBackground';
import GalleryHeader from '@/components/GalleryHeader';
import WelcomeMessage from '@/components/WelcomeMessage';
import ArtGallery from '@/components/ArtGallery';
import GifFrame from '@/components/GifFrame';
import AboutSection from '@/components/AboutSection';
import BottomMessage from '@/components/BottomMessage';

import art1 from '@assets/Nini and Zack_1762680993417.jpg';
import art2 from '@assets/me hawaii part ii_1762680993419.jpg';
import art3 from '@assets/zomb characters ball heads _1762680993419.jpg';
import art4 from '@assets/Spike smile_1762680993419.jpg';
import art5 from '@assets/simple Nini_1762680993419.jpg';
import art6 from '@assets/Sollux two ver._1762680993419.jpg';
import art7 from '@assets/Zubin_1762680993419.jpg';
import art8 from '@assets/Spike emoticons_1762680993419.jpg';
import art9 from '@assets/Spike emoticons red ver._1762680993419.jpg';
import art10 from '@assets/Sollux fef glasses_1762680993419.jpg';
import art11 from '@assets/Nini windows paint_1762680993419.jpg';
import art12 from '@assets/Sollux_1762680993419.jpg';
import art13 from '@assets/spike blue _1762680993419.jpg';
import art14 from '@assets/Spike juggalo chibi_1762680993419.jpg';
import art15 from '@assets/Meat nini_1762680993419.jpg';
import art16 from '@assets/winter Rox_1762680993419.jpg';
import art17 from '@assets/Nini on a tablet_1762680993420.jpg';
import art18 from '@assets/Susan headball_1762680993420.jpg';

export default function Home() {
  const artworkImages = [art1, art2, art3, art4, art5, art6, art7, art8, art9, art10, art11, art12, art13, art14, art15, art16, art17, art18];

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
