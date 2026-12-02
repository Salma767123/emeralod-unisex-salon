/**
 * Central image registry.
 *
 * Every photograph is imported statically so Next.js knows its intrinsic size
 * (no layout shift) and can generate a blur placeholder and responsive
 * AVIF/WebP variants at build time. Sources and licences: see IMAGE-CREDITS.md.
 */

// ── Transparent cut-outs ────────────────────────────────────────────
// Women's edit: lifted from studio photographs, edges refined by hand.
import brideEmerald from "@/assets/images/cutouts/bride-emerald.webp";
import brideHero from "@/assets/images/cutouts/bride-hero.png";
// Tamil bride in a gold silk saree, cut out from Pexels 11826648 (see IMAGE-CREDITS.md).
import brideGold from "@/assets/images/cutouts/bride-gold.png";
// The owner's chosen hero bride (women/download.png): ML-upscaled 2x, background removed, edges cleaned.
import brideSilkSmile from "@/assets/images/cutouts/bride-silk-smile-hd.webp";
// AI-generated (ChatGPT / gpt-image-1, per the file's own Content Credentials) — the owner asked
// for it to be used anyway after being told; background removed, ML-upscaled 2x, edges cleaned.
import brideFrontal from "@/assets/images/cutouts/bride-frontal-hd.webp";
import jhumka from "@/assets/images/cutouts/jhumka.webp";
import lipstickRed from "@/assets/images/cutouts/lipstick-red.webp";
import brushPowderBlack from "@/assets/images/cutouts/brush-powder-black.webp";
import brushBufferBlack from "@/assets/images/cutouts/brush-buffer-black.webp";
import brushFan from "@/assets/images/cutouts/brush-fan.webp";
import brushSoft from "@/assets/images/cutouts/brush-soft.webp";
import brushBlend from "@/assets/images/cutouts/brush-blend.webp";
import brushFlat from "@/assets/images/cutouts/brush-flat.webp";
import eyeshadowPalette from "@/assets/images/cutouts/eyeshadow-palette.webp";
// Men's edit
import heroMan from "@/assets/images/cutouts/hero-man.png";
import suitMan from "@/assets/images/cutouts/suit-man.png";
import razorSet from "@/assets/images/cutouts/razor-set.png";
import comb from "@/assets/images/cutouts/comb.png";
import shavingBrush from "@/assets/images/cutouts/shaving-brush.png";
import roundBrush from "@/assets/images/cutouts/round-brush.png";
import tintBrush from "@/assets/images/cutouts/tint-brush.png";
import scissorsGold from "@/assets/images/cutouts/scissors-gold.webp";
import shavingBrushWood from "@/assets/images/cutouts/shaving-brush-wood.webp";

// ── Women ───────────────────────────────────────────────────────────
// Studio bridal series (one shoot: red lehenga, emerald and kundan jewellery)
import brideEmeraldSmile from "@/assets/images/women/bride-emerald-smile.jpg";
import brideEmeraldLashes from "@/assets/images/women/bride-emerald-lashes.jpg";
import brideEmeraldGlance from "@/assets/images/women/bride-emerald-glance.jpg";
import brideOliveVeil from "@/assets/images/women/bride-olive-veil.jpg";
// Services
import receptionJewel from "@/assets/images/women/reception-jewel.jpg";
import engagementKundan from "@/assets/images/women/engagement-kundan.jpg";
import engagementLook from "@/assets/images/women/eng.jpg";
import receptionLook from "@/assets/images/women/engg.jpg";
import bridesmaidsSteps from "@/assets/images/women/bridesmaids-steps.jpg";
import bridesmaidsSarees from "@/assets/images/women/maid.jpg";
import linerDetail from "@/assets/images/women/detail.jpg";
import lipTouch from "@/assets/images/women/touch.jpg";
import naturalGlow from "@/assets/images/women/natural.jpg";
import partyBronze from "@/assets/images/women/nit.jpg";
import partyBlackSaree from "@/assets/images/women/party-black-saree.jpg";
import partyModern from "@/assets/images/women/party-modern.jpg";
import photoshootSaree from "@/assets/images/women/photoshoot-saree.jpg";
import photoshootTurn from "@/assets/images/women/photoshoot-turn.jpg";
import neonProfile from "@/assets/images/women/neon-profile.jpg";
// The artist at work
import artistEyeliner from "@/assets/images/women/artist-eyeliner.jpg";
import artistLips from "@/assets/images/women/artist-lips.jpg";
import artistWarmLight from "@/assets/images/women/artist-warm-light.jpg";
import artistRobe from "@/assets/images/women/artist-robe.jpg";
import artistFinish from "@/assets/images/women/artist-finish.jpg";
// Looks
import bridePalms from "@/assets/images/women/bride-palms.jpg";
import naturalBlueSaree from "@/assets/images/women/natural-blue-saree.jpg";
import partyGold from "@/assets/images/women/party-gold.jpg";
import lookCreative from "@/assets/images/women/look-creative.jpg";
// Portraits
import lookBridal from "@/assets/images/women/look-bridal.jpg";
import brideRedVeil from "@/assets/images/women/bride-red-veil.jpg";
import brideMaroon from "@/assets/images/women/bride-maroon.jpg";
import brideSouthSmile from "@/assets/images/women/bride-south-smile.jpg";
import brideRedLips from "@/assets/images/women/bride-red-lips.jpg";
import brideWarmStudio from "@/assets/images/women/bride-warm-studio.jpg";
import brideHeritageSmile from "@/assets/images/women/bride-heritage-smile.jpg";
import brideHeritageEyes from "@/assets/images/women/bride-heritage-eyes.jpg";
import tealBrideFront from "@/assets/images/women/teal-bride-front.jpg";
import tealBrideBack from "@/assets/images/women/teal-bride-back.jpg";
import tealBrideWide from "@/assets/images/women/teal-bride-wide.jpg";
import friendsGarden from "@/assets/images/women/friends-garden.jpg";
import bride from "@/assets/images/women/bride.jpg";
import newLook from "@/assets/images/women/new.jpg";
import party from "@/assets/images/women/party.jpg";
import partyGlam from "@/assets/images/women/party-cropped.webp";
// Hair
import hairJasminePearls from "@/assets/images/women/hair-jasmine-pearls.jpg";
import hairFloralUpdo from "@/assets/images/women/hair-floral-updo.jpg";
import hairJasmineBack from "@/assets/images/women/hair-jasmine-back.jpg";
import hairUpdo from "@/assets/images/women/hair-updo.jpg";
// Gallery additions supplied by the owner
import eyesCloseUp from "@/assets/images/women/7640.jpg";
import flowerPink from "@/assets/images/women/2149461708.jpg";
import hairCurls from "@/assets/images/women/9806.jpg";
import hairGarland from "@/assets/images/women/hair.jpg";
import hairLongBraid from "@/assets/images/women/hair2.jpg";

// ── Salon ───────────────────────────────────────────────────────────
import goldMirror from "@/assets/images/salon/gold-mirror.jpg";
import stationMirror from "@/assets/images/salon/station-mirror.jpg";
import salonBright from "@/assets/images/salon/salon-bright.jpg";
import chairsDark from "@/assets/images/salon/chairs-dark.jpg";
import tanChairs from "@/assets/images/salon/tan-chairs.jpg";
import brushesMarble from "@/assets/images/salon/brushes-marble.jpg";
import paletteDark from "@/assets/images/salon/palette-dark.jpg";

// ── Men ─────────────────────────────────────────────────────────────
import heroPortrait from "@/assets/images/men/hero-portrait.jpg";
import suitPortrait from "@/assets/images/men/suit-portrait.jpg";
import haircutScissors from "@/assets/images/men/haircut-scissors.jpg";
import haircutComb from "@/assets/images/men/haircut-comb.jpg";
import beardTrim from "@/assets/images/men/beard-trim.jpg";
import beardProfile from "@/assets/images/men/beard-profile.jpg";
import beardFront from "@/assets/images/men/beard-front.jpg";
import barbershopWide from "@/assets/images/men/barbershop-wide.jpg";
import approachStylist from "@/assets/images/men/approach-stylist.jpg";
import approachBackdrop from "@/assets/images/men/approach-backdrop.jpg";
import approachConversation from "@/assets/images/men/Modern barbershop conversation.png";
import wall1 from "@/assets/images/men/wall-1.jpg";
import wall2 from "@/assets/images/men/wall-2.jpg";
import wall3 from "@/assets/images/men/wall-3.jpg";
import wall4 from "@/assets/images/men/wall-4.jpg";
import wall5 from "@/assets/images/men/wall-5.jpg";
import wall6 from "@/assets/images/men/wall-6.jpg";
import wallChairs from "@/assets/images/men/wall-chairs.jpg";
import wallKit from "@/assets/images/men/wall-kit.jpg";
// Men's edit, second set: Indian / South Asian men (see IMAGE-CREDITS.md).
import styleProfile from "@/assets/images/men/style-profile.jpg";
import beardScissors from "@/assets/images/men/beard-scissors.jpg";
import washFoam from "@/assets/images/men/wash-foam.jpg";
import spaMassage from "@/assets/images/men/spa-massage.jpg";
import colourPlatinum from "@/assets/images/men/colour-platinum.jpg";
import treatmentWaves from "@/assets/images/men/treatment-waves.jpg";
import groomedSuit from "@/assets/images/men/groomed-suit.jpg";
import modernQuiff from "@/assets/images/men/modern-quiff.jpg";
import beardPortrait from "@/assets/images/men/beard-portrait.jpg";
import fadeDetail from "@/assets/images/men/fade-detail.jpg";
import mirrorCheck from "@/assets/images/men/mirror-check.jpg";
import scissorDetail from "@/assets/images/men/scissor-detail.jpg";
import clipperComb from "@/assets/images/men/clipper-comb.jpg";
import finishPortrait from "@/assets/images/men/finish-portrait.jpg";
import chairRecline from "@/assets/images/men/chair-recline.jpg";
import suitCouch from "@/assets/images/men/suit-couch.jpg";
import basinFoam from "@/assets/images/men/basin-foam.jpg";
import freshPolo from "@/assets/images/men/fresh-polo.jpg";
import salonFloor from "@/assets/images/men/salon-floor.jpg";
import salonWide from "@/assets/images/men/salon-wide.jpg";
import finishGroom from "@/assets/images/men/finish-groom.jpg";
import finishMirror from "@/assets/images/men/finish-mirror.jpg";
import freshChair from "@/assets/images/men/fresh-chair.jpg";
import freshSmart from "@/assets/images/men/fresh-smart.jpg";
import modernStyle from "@/assets/images/men/modern-style.jpg";
import greyShirt from "@/assets/images/men/grey-shirt.png";
import watchCheck from "@/assets/images/men/men.jpg";
import plaidProfile from "@/assets/images/men/menn.jpg";
import classicQuiff from "@/assets/images/men/cut.jpg";
import beardMaroonShirt from "@/assets/images/men/test.jpg";
import stripedShirt from "@/assets/images/men/cutt.jpg";
import transformationProfile from "@/assets/images/men/transformation-profile.jpg";
import barbershopTall from "@/assets/images/men/barbershop-tall.jpg";
import barbershopChair from "@/assets/images/men/barbershop-chair.jpg";
import stylingComb from "@/assets/images/men/styling-comb.jpg";
import stylingDuo from "@/assets/images/men/styling-duo.jpg";
import blowdry from "@/assets/images/men/blowdry.jpg";
import scissorClose from "@/assets/images/men/product-apply.jpg";
import towelWrap from "@/assets/images/men/towel-wrap.jpg";
import washBasin from "@/assets/images/men/wash-basin.jpg";
import washTop from "@/assets/images/men/wash-top.jpg";
import fadeClipper from "@/assets/images/men/fade-clipper.jpg";
import freshSmile from "@/assets/images/men/fresh-smile.jpg";
import colourMix from "@/assets/images/men/colour-mix.jpg";
import colourBowl from "@/assets/images/men/colour-bowl.jpg";
import steam from "@/assets/images/men/steam.jpg";
import barberDark from "@/assets/images/men/barber-dark.jpg";
import razorDetail from "@/assets/images/men/razor-detail.jpg";
import combScissors from "@/assets/images/men/comb-scissors.jpg";
import beardRed from "@/assets/images/men/beard-red.jpg";
import curlyStudio from "@/assets/images/men/curly-studio.jpg";
import studioDark from "@/assets/images/men/studio-dark.jpg";
import shavingKit from "@/assets/images/men/shaving-kit.jpg";
import clippersDrawer from "@/assets/images/men/clippers-drawer.jpg";
import toolsFlat from "@/assets/images/men/tools-flat.jpg";
import hotTowel from "@/assets/images/men/hot-towel.jpg";
import interiorGreen from "@/assets/images/men/interior-green.jpg";

export const cut = {
  brideEmerald,
  brideHero,
  brideGold,
  brideSilkSmile,
  brideFrontal,
  jhumka,
  lipstickRed,
  brushPowderBlack,
  brushBufferBlack,
  brushFan,
  brushSoft,
  brushBlend,
  brushFlat,
  eyeshadowPalette,
  heroMan,
  suitMan,
  razorSet,
  comb,
  shavingBrush,
  roundBrush,
  tintBrush,
  scissorsGold,
  shavingBrushWood,
};

export const women = {
  bride,
  newLook,
  party,
  partyGlam,
  engagementLook,
  receptionLook,
  eyesCloseUp,
  flowerPink,
  hairCurls,
  hairGarland,
  hairLongBraid,
  brideEmeraldSmile,
  brideEmeraldLashes,
  brideEmeraldGlance,
  brideOliveVeil,
  receptionJewel,
  engagementKundan,
  bridesmaidsSteps,
  bridesmaidsSarees,
  linerDetail,
  lipTouch,
  naturalGlow,
  partyBronze,
  partyBlackSaree,
  partyModern,
  photoshootSaree,
  photoshootTurn,
  neonProfile,
  artistEyeliner,
  artistLips,
  artistWarmLight,
  artistRobe,
  artistFinish,
  bridePalms,
  naturalBlueSaree,
  partyGold,
  lookCreative,
  lookBridal,
  brideRedVeil,
  brideMaroon,
  brideSouthSmile,
  brideRedLips,
  brideWarmStudio,
  brideHeritageSmile,
  brideHeritageEyes,
  tealBrideFront,
  tealBrideBack,
  tealBrideWide,
  friendsGarden,
  hairJasminePearls,
  hairFloralUpdo,
  hairJasmineBack,
  hairUpdo,
};

export const salon = {
  goldMirror,
  stationMirror,
  salonBright,
  chairsDark,
  tanChairs,
  brushesMarble,
  paletteDark,
};

export const men = {
  plaidProfile,
  classicQuiff,
  beardMaroonShirt,
  stripedShirt,
  heroPortrait,
  suitPortrait,
  haircutScissors,
  haircutComb,
  beardTrim,
  beardProfile,
  beardFront,
  barbershopWide,
  approachStylist,
  approachBackdrop,
  approachConversation,
  wall1,
  wall2,
  wall3,
  wall4,
  wall5,
  wall6,
  wallChairs,
  wallKit,
  styleProfile,
  beardScissors,
  washFoam,
  spaMassage,
  colourPlatinum,
  treatmentWaves,
  groomedSuit,
  modernQuiff,
  beardPortrait,
  fadeDetail,
  mirrorCheck,
  scissorDetail,
  clipperComb,
  finishPortrait,
  chairRecline,
  suitCouch,
  basinFoam,
  freshPolo,
  salonFloor,
  salonWide,
  finishGroom,
  finishMirror,
  freshChair,
  freshSmart,
  modernStyle,
  greyShirt,
  watchCheck,
  transformationProfile,
  barbershopTall,
  barbershopChair,
  stylingComb,
  stylingDuo,
  blowdry,
  scissorClose,
  towelWrap,
  washBasin,
  washTop,
  fadeClipper,
  freshSmile,
  colourMix,
  colourBowl,
  steam,
  barberDark,
  razorDetail,
  combScissors,
  beardRed,
  curlyStudio,
  studioDark,
  shavingKit,
  clippersDrawer,
  toolsFlat,
  hotTowel,
  interiorGreen,
};

// ── Tamil / South Indian portraits (as labelled by their source) ─────
import wStudioSaree from "@/assets/images/tamil/w-studio-saree.jpg";
import wSilkSmile from "@/assets/images/tamil/w-silk-smile.jpg";
import wPurpleSmile from "@/assets/images/tamil/w-purple-smile.jpg";
import wPartyPink from "@/assets/images/tamil/w-party-pink.jpg";
import wColourEyes from "@/assets/images/tamil/w-colour-eyes.jpg";
import wBoldEyes from "@/assets/images/tamil/w-bold-eyes.jpg";
import wReceptionGold from "@/assets/images/tamil/w-reception-gold.jpg";
import wStudioMaroon from "@/assets/images/tamil/w-studio-maroon.jpg";
import wYellowSunset from "@/assets/images/tamil/w-yellow-sunset.jpg";
import wBrideGarland from "@/assets/images/tamil/w-bride-garland.jpg";
import wGoldDetail from "@/assets/images/tamil/w-gold-detail.jpg";
import wGreenSaree from "@/assets/images/tamil/w-green-saree.jpg";
import wBridePink from "@/assets/images/tamil/w-bride-pink.jpg";
import wBlackStudio from "@/assets/images/tamil/w-black-studio.jpg";
import mStudioSmile from "@/assets/images/tamil/m-studio-smile.jpg";
import mShadesProfile from "@/assets/images/tamil/m-shades-profile.jpg";
import mBeardShades from "@/assets/images/tamil/m-beard-shades.jpg";
import mBeardBlack from "@/assets/images/tamil/m-beard-black.jpg";
import mBeardBw from "@/assets/images/tamil/m-beard-bw.jpg";
import mCasualSit from "@/assets/images/tamil/m-casual-sit.jpg";
import mSalonFade from "@/assets/images/tamil/m-salon-fade.jpg";
import mYoungStudio from "@/assets/images/tamil/m-young-studio.jpg";
import mYoungSuit from "@/assets/images/tamil/m-young-suit.jpg";
import mYoungDenim from "@/assets/images/tamil/m-young-denim.jpg";

export const tamil = {
  mSalonFade,
  mYoungStudio,
  mYoungSuit,
  mYoungDenim,
  wSilkSmile,
  wPurpleSmile,
  wPartyPink,
  wColourEyes,
  wBoldEyes,
  wReceptionGold,
  wStudioSaree,
  wStudioMaroon,
  wYellowSunset,
  wBrideGarland,
  wGoldDetail,
  wGreenSaree,
  wBridePink,
  wBlackStudio,
  mStudioSmile,
  mShadesProfile,
  mBeardShades,
  mBeardBlack,
  mBeardBw,
  mCasualSit,
};
