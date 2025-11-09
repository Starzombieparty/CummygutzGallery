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
import loganPan from '@assets/Logan pan_1762681722289.jpg';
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

export default function Home() {
  const artworkImages = [
    niniZack, niniSimple, 
    niniWindows, niniTablet,
    niniSemiRealist, niniChibi,
    niniMeat, spikeSmile,
    spikeEmoticons, spikeEmoticonsRed,
    spikeBlue, spikeJuggalo,
    solluxTwo, solluxFef,
    sollux, loganZombieHands,
    loganPan, loganColor,
    loganFull, zubin,
    joe, roxHawaii,
    roxWinter, andrew,
    susan, susanHead,
    vriskaWout, vriska,
    zombChars, madoka,
    lolbit, blueStarry,
    blueSemi, relationChart,
    chaos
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
