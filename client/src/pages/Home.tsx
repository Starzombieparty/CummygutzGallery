import ScenecoreBackground from '@/components/ScenecoreBackground';
import GalleryHeader from '@/components/GalleryHeader';
import WelcomeMessage from '@/components/WelcomeMessage';
import ArtGallery from '@/components/ArtGallery';
import GifFrame from '@/components/GifFrame';
import AboutSection from '@/components/AboutSection';
import BottomMessage from '@/components/BottomMessage';

import niniZack from '@assets/Nini and Zack_1762680993417.jpg';
import niniSimple from '@assets/simple Nini_1762680993419.jpg';
import niniWindows from '@assets/Nini windows paint_1762680993419.jpg';
import niniMeat from '@assets/Meat nini_1762680993419.jpg';
import niniTablet from '@assets/Nini on a tablet_1762680993420.jpg';
import niniSemiRealist from '@assets/semi realist Nini_1762681722289.jpg';
import niniChibi from '@assets/Chibi nini_1762681745625.jpg';

import spikeSmile from '@assets/Spike smile_1762680993419.jpg';
import spikeEmoticons from '@assets/Spike emoticons_1762680993419.jpg';
import spikeEmoticonsRed from '@assets/Spike emoticons red ver._1762680993419.jpg';
import spikeBlue from '@assets/spike blue _1762680993419.jpg';
import spikeJuggalo from '@assets/Spike juggalo chibi_1762680993419.jpg';

import solluxTwo from '@assets/Sollux two ver._1762680993419.jpg';
import solluxFef from '@assets/Sollux fef glasses_1762680993419.jpg';
import sollux from '@assets/Sollux_1762680993419.jpg';

import loganZombieHands from '@assets/Logan zombie hands_1762681722289.jpg';
import loganColor from '@assets/Logan color pallette guide_1762681722289.jpg';
import loganFull from '@assets/Logan full body_1762681722289.jpg';

import zubin from '@assets/Zubin_1762680993419.jpg';
import joe from '@assets/Joe_1762681722289.jpg';
import roxWinter from '@assets/winter Rox_1762680993419.jpg';
import roxHawaii from '@assets/me hawaii part ii_1762680993419.jpg';
import andrew from '@assets/andrew bday_1762681745624.jpg';

import susan from '@assets/Susan_1762681287060.jpg';
import susanHead from '@assets/Susan headball_1762680993420.jpg';

import vriskaWout from '@assets/chibi vriska wout backround_1762681745625.jpg';
import vriska from '@assets/chibi vriska_1762681745625.jpg';

import zombChars from '@assets/zomb characters ball heads _1762680993419.jpg';
import madoka from '@assets/Madoka_1762681722289.jpg';
import lolbit from '@assets/lolbit_1762681722289.jpg';
import blueStarry from '@assets/Blue starry hall_1762681745625.jpg';
import blueSemi from '@assets/blue semipixel_1762681745625.jpg';

import relationChart from '@assets/Relationship chart_1762681722289.jpg';
import chaos from '@assets/chaos _1762681745624.jpg';

import roxArt1 from '@assets/223C3D62-CDBC-4EED-9B87-1D9F8D20571D_L0_001-3_6_2025, 1_43_22 p.m._1762682117819.jpg';
import roxArt2 from '@assets/650B6711-6B14-4850-A986-FCE056F57336_L0_001-3_6_2025, 1_41_45 p.m._1762682117819.jpg';
import roxArt3 from '@assets/D09F3D23-E4F9-43C7-AE3D-AB61D59D9CCE_L0_001-3_6_2025, 1_50_06 p.m._1762682117819.png';
import spikeNormal from '@assets/Normal Spike_1762682117819.jpg';
import spikeHigh from '@assets/high Spike_1762682117819.jpg';
import spikePixelated from '@assets/Spike pixelated_1762682117820.jpg';
import sceneChar from '@assets/61DD9DB9-2013-4447-8235-8FC6B731D9FF_L0_001-3_6_2025, 1_50_20 p.m._1762682117819.png';
import ross from '@assets/Ross_1762682117820.jpg';
import randomOcGirl from '@assets/random oc girl_1762682117820.jpg';
import susanHead2 from '@assets/Susan headball 2_1762682117820.jpg';
import susanNew from '@assets/Susan _1762682117820.jpg';
import solluxGlitch from '@assets/B396BBF9-C54A-4AA2-923D-C797F1B16889_L0_001-3_6_2025, 1_43_22 p.m._1762682117820.jpg';
import blueCat from '@assets/CC75D71A-2BC2-4E10-AE8A-4BE15BF57ECB_L0_001-3_6_2025, 1_53_09 p.m._1762682117820.png';
import circle from '@assets/circle_1762682117820.jpg';

export default function Home() {
  const artworkImages = [
    niniZack, niniSimple, 
    niniWindows, niniTablet,
    niniSemiRealist, niniChibi,
    niniMeat, spikeSmile,
    spikeNormal, spikeEmoticons,
    spikeEmoticonsRed, spikeBlue,
    spikeHigh, spikeJuggalo,
    spikePixelated, solluxTwo,
    solluxFef, sollux,
    solluxGlitch, loganZombieHands,
    loganColor, loganFull,
    zubin, joe,
    roxHawaii, roxWinter,
    roxArt1, roxArt2,
    roxArt3, andrew,
    ross, susan,
    susanHead, susanHead2,
    susanNew, sceneChar,
    randomOcGirl, vriskaWout,
    vriska, zombChars,
    madoka, lolbit,
    blueStarry, blueSemi,
    blueCat, circle,
    relationChart, chaos
  ];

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
