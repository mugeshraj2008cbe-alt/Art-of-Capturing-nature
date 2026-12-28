export type PhotoCategory =
  | "Nature"
  | "Macro"
  | "Birds"
  | "Wildlife"
  | "Landscape"
  | "Creative";

export interface PhotoItem {
  id: number;
  slug: string;
  title: string;
  category: PhotoCategory;
  src: string;
  width: number;
  height: number;
  orientation: "portrait" | "landscape";
  description: string;
  mood: string;
  featured?: boolean;
  featuredOrder?: number;
  heroSlot?: number;
  exhibitionSlot?: number;
  storySlot?: number;
}

/**
 * Only categories that match the actual uploaded photographs are listed here.
 * To add or replace images, drop files inside /public/images/<category>/ and
 * update this array — every view automatically adapts to the true aspect ratio.
 */
export const PHOTO_CATEGORIES: PhotoCategory[] = [
  "Nature",
  "Macro",
  "Birds",
  "Wildlife",
  "Landscape",
  "Creative",
];

export const PHOTOS: PhotoItem[] = [
  {
    id: 1,
    slug: "white-rain-lilies-twilight",
    title: "Rain Lilies After Dusk",
    category: "Nature",
    src: "/images/nature/white-rain-lilies-twilight.jpg",
    width: 1080,
    height: 1920,
    orientation: "portrait",
    description:
      "Luminous white rain lilies emerging from dark garden blades amidst a delicate veil of drifting evening light.",
    mood: "Quiet & Atmospheric",
    heroSlot: 2,
    exhibitionSlot: 4,
  },
  {
    id: 2,
    slug: "solitary-white-blossom",
    title: "Stillness in White",
    category: "Nature",
    src: "/images/nature/solitary-white-blossom.jpg",
    width: 1600,
    height: 900,
    orientation: "landscape",
    description:
      "A single five-petal blossom suspended in deep emerald shadow, framed by soft painterly bokeh.",
    mood: "Serene Minimalism",
    exhibitionSlot: 8,
  },
  {
    id: 3,
    slug: "misty-forest-crested-bird",
    title: "Quiet Perch in the Mist",
    category: "Birds",
    src: "/images/birds/misty-forest-crested-bird.jpg",
    width: 1672,
    height: 941,
    orientation: "landscape",
    description:
      "A lone crested bird resting along a rain-beaded timber rail as silver fog drifts through tall forest trunks.",
    mood: "Cinematic Solitude",
    featured: true,
    featuredOrder: 1,
    heroSlot: 1,
    exhibitionSlot: 1,
    storySlot: 1,
  },
  {
    id: 4,
    slug: "leaf-droplet-reflection",
    title: "World Inside a Drop",
    category: "Macro",
    src: "/images/macro/leaf-droplet-reflection.jpg",
    width: 1080,
    height: 2392,
    orientation: "portrait",
    description:
      "A crystal raindrop clinging to the edge of a pale curled leaf, cradling a miniature inverted canopy.",
    mood: "Delicate Refraction",
    featured: true,
    featuredOrder: 3,
    exhibitionSlot: 6,
  },
  {
    id: 5,
    slug: "emerald-leaf-raindrop",
    title: "Emerald Glass",
    category: "Macro",
    src: "/images/macro/emerald-leaf-raindrop.jpg",
    width: 1919,
    height: 1080,
    orientation: "landscape",
    description:
      "Morning rain resting across deep veined foliage, turning a single droplet into a living magnifying lens.",
    mood: "Intimate & Fresh",
    exhibitionSlot: 10,
  },
  {
    id: 6,
    slug: "dew-touched-cream-rosebud",
    title: "Gilded Bud & Dew",
    category: "Macro",
    src: "/images/macro/dew-touched-cream-rosebud.jpg",
    width: 1920,
    height: 1080,
    orientation: "landscape",
    description:
      "Warm ivory petals brushed with amber sunlight and crowned in pearls of dawn dew against deep charcoal.",
    mood: "Warm Luxury",
    featured: true,
    featuredOrder: 2,
    heroSlot: 4,
    exhibitionSlot: 3,
  },
  {
    id: 7,
    slug: "sunlit-mauve-rose-canopy",
    title: "Beneath the Sunlit Canopy",
    category: "Nature",
    src: "/images/nature/sunlit-mauve-rose-canopy.jpg",
    width: 1080,
    height: 1920,
    orientation: "portrait",
    description:
      "A rain-kissed mauve rose hanging beneath golden overhead flare and deep shaded leaves.",
    mood: "Ethereal Glow",
  },
  {
    id: 8,
    slug: "golden-blush-rose-haze",
    title: "Amber Veil",
    category: "Nature",
    src: "/images/nature/golden-blush-rose-haze.jpg",
    width: 900,
    height: 1600,
    orientation: "portrait",
    description:
      "Soft gold and blush petals emerging from a dreamy veil of morning haze and dark garden leaves.",
    mood: "Painterly Warmth",
  },
  {
    id: 9,
    slug: "twin-pines-storm-clouds",
    title: "Twin Silhouettes & Storm",
    category: "Landscape",
    src: "/images/landscape/twin-pines-storm-clouds.jpg",
    width: 1080,
    height: 2392,
    orientation: "portrait",
    description:
      "Two soaring pines silhouetted beside quiet water as dramatic monochrome storm clouds gather overhead.",
    mood: "Monochrome Drama",
    featured: true,
    featuredOrder: 4,
    heroSlot: 3,
    exhibitionSlot: 2,
    storySlot: 2,
  },
  {
    id: 10,
    slug: "petal-dew-golden-light",
    title: "Pearls of Morning",
    category: "Macro",
    src: "/images/macro/petal-dew-golden-light.jpg",
    width: 1080,
    height: 2392,
    orientation: "portrait",
    description:
      "Tiny spheres of moisture clinging to a soft rose petal against warm, diffused golden light.",
    mood: "Poetic Macro",
    exhibitionSlot: 11,
  },
  {
    id: 11,
    slug: "sculptural-dried-gold-rose",
    title: "Autumn Memory",
    category: "Creative",
    src: "/images/creative/sculptural-dried-gold-rose.jpg",
    width: 1080,
    height: 1920,
    orientation: "portrait",
    description:
      "Time-sculpted golden petals beaded with moisture, illuminated in low editorial light against deep shadows.",
    mood: "Editorial Chiaroscuro",
    heroSlot: 5,
    exhibitionSlot: 5,
    storySlot: 3,
  },
  {
    id: 12,
    slug: "golden-zinnia-morning-flare",
    title: "First Light on Zinnia",
    category: "Nature",
    src: "/images/nature/golden-zinnia-morning-flare.jpg",
    width: 1920,
    height: 1080,
    orientation: "landscape",
    description:
      "A warm amber zinnia centered within a soft veil of golden sunrise flare and dark foliage.",
    mood: "Sunlit Reverie",
  },
  {
    id: 13,
    slug: "fern-fronds-violet-bokeh",
    title: "Canopy Bokeh",
    category: "Creative",
    src: "/images/creative/fern-fronds-violet-bokeh.jpg",
    width: 1920,
    height: 1080,
    orientation: "landscape",
    description:
      "Crisp sunlit green fronds framing soft violet blossoms and a luminous cascade of circular bokeh.",
    mood: "Light & Airy",
  },
  {
    id: 14,
    slug: "crimson-rose-indigo-shadow",
    title: "Velvet in Indigo",
    category: "Nature",
    src: "/images/nature/crimson-rose-indigo-shadow.jpg",
    width: 1920,
    height: 1080,
    orientation: "landscape",
    description:
      "A vivid crimson rose glowing softly from deep violet-toned twilight foliage.",
    mood: "Nocturnal Contrast",
    exhibitionSlot: 9,
  },
  {
    id: 15,
    slug: "magenta-rose-sunlight-wash",
    title: "Warmth Through Shadow",
    category: "Nature",
    src: "/images/nature/magenta-rose-sunlight-wash.jpg",
    width: 1920,
    height: 1080,
    orientation: "landscape",
    description:
      "Rich magenta petals catching direct sunbeams as a hazy amber wash softens the right edge of the frame.",
    mood: "Golden Contrast",
  },
  {
    id: 16,
    slug: "pink-roses-misty-drift",
    title: "Drifting Petals",
    category: "Creative",
    src: "/images/creative/pink-roses-misty-drift.jpg",
    width: 1920,
    height: 1080,
    orientation: "landscape",
    description:
      "Two rose blooms rising from shadow into a dreamy atmospheric drift of muted light and blurred foliage.",
    mood: "Dreamlike Stillness",
    exhibitionSlot: 12,
  },
  {
    id: 17,
    slug: "maidenhair-fern-morning-glow",
    title: "Whispering Fronds",
    category: "Nature",
    src: "/images/nature/maidenhair-fern-morning-glow.jpg",
    width: 1920,
    height: 1080,
    orientation: "landscape",
    description:
      "Delicate fan-shaped maidenhair fern leaves layered in translucent greens beneath gentle diffused mist.",
    mood: "Botanical Calm",
  },
  {
    id: 18,
    slug: "white-wildflower-soft-meadow",
    title: "Wildflower Haze",
    category: "Nature",
    src: "/images/nature/white-wildflower-soft-meadow.jpg",
    width: 1920,
    height: 1080,
    orientation: "landscape",
    description:
      "Small white wild blooms emerging cleanly through a veil of cool morning fog and soft green stems.",
    mood: "Gentle Serenity",
  },
  {
    id: 19,
    slug: "white-ageratum-golden-mist",
    title: "Dawn Mist Wildflowers",
    category: "Nature",
    src: "/images/nature/white-ageratum-golden-mist.jpg",
    width: 1080,
    height: 1920,
    orientation: "portrait",
    description:
      "Clusters of delicate white blossoms framed by glowing peach-gold morning haze and deep woodland shadow.",
    mood: "Soft Horizon",
  },
  {
    id: 20,
    slug: "lavender-ageratum-sunrise-haze",
    title: "Violet in First Light",
    category: "Nature",
    src: "/images/nature/lavender-ageratum-sunrise-haze.jpg",
    width: 1080,
    height: 1920,
    orientation: "portrait",
    description:
      "Soft lavender-violet wildflower tufts emerging gently against an expansive cream sunrise sky.",
    mood: "Pastel Quietude",
  },
  {
    id: 21,
    slug: "crimson-rose-viewfinder-study",
    title: "Through the Viewfinder",
    category: "Creative",
    src: "/images/creative/crimson-rose-viewfinder-study.jpg",
    width: 1080,
    height: 1923,
    orientation: "portrait",
    description:
      "An editorial framing study pairing a deep crimson rose with weathered teal stone and camera viewfinder marks.",
    mood: "Cinema Frame",
  },
  {
    id: 22,
    slug: "scarlet-rosebud-noir-halo",
    title: "Crimson Emergence",
    category: "Creative",
    src: "/images/creative/scarlet-rosebud-noir-halo.jpg",
    width: 1080,
    height: 1920,
    orientation: "portrait",
    description:
      "A tightly furled scarlet rosebud edged in crisp dark green sepals against a luminous halo transitioning to noir.",
    mood: "High-Drama Portrait",
    heroSlot: 6,
  },
  {
    id: 23,
    slug: "rocky-coastline-breaking-surf",
    title: "Where Sea Meets Stone",
    category: "Landscape",
    src: "/images/landscape/rocky-coastline-breaking-surf.jpg",
    width: 1920,
    height: 1080,
    orientation: "landscape",
    description:
      "White foam curling into a weathered rocky shoreline under a pale expansive coastal sky.",
    mood: "Open Coastal Air",
  },
  {
    id: 24,
    slug: "wet-pebbles-ocean-horizon",
    title: "Shoreline Textures",
    category: "Landscape",
    src: "/images/landscape/wet-pebbles-ocean-horizon.jpg",
    width: 1080,
    height: 1920,
    orientation: "portrait",
    description:
      "Low-angle focus across glistening pebbles and warm coastal sand receding toward a serene blue horizon.",
    mood: "Tactile Depth",
  },
  {
    id: 25,
    slug: "turquoise-waves-granite-shore",
    title: "Granite & Sea Foam",
    category: "Landscape",
    src: "/images/landscape/turquoise-waves-granite-shore.jpg",
    width: 1920,
    height: 1080,
    orientation: "landscape",
    description:
      "Rolling turquoise ocean swells breaking energetically along angular granite coastal boulders.",
    mood: "Elemental Motion",
  },
  {
    id: 26,
    slug: "morning-dew-meadow-grass",
    title: "Dewfall at Sunrise",
    category: "Macro",
    src: "/images/macro/morning-dew-meadow-grass.jpg",
    width: 1080,
    height: 1920,
    orientation: "portrait",
    description:
      "Hundreds of luminous dewdrops beaded across wild meadow blades backlit by a muted golden sun.",
    mood: "Quiet Awakening",
    featured: true,
    featuredOrder: 5,
    exhibitionSlot: 7,
  },
  {
    id: 27,
    slug: "weaver-ants-mossy-bark",
    title: "Tiny Architects",
    category: "Wildlife",
    src: "/images/wildlife/weaver-ants-mossy-bark.jpg",
    width: 1920,
    height: 1080,
    orientation: "landscape",
    description:
      "Two amber weaver ants meeting mid-stride across textured mossy bark, frozen in natural daylight.",
    mood: "Wild Intimacy",
    featured: true,
    featuredOrder: 6,
    exhibitionSlot: 13,
  },
];

export const HERO_FLOATING_PHOTOS = PHOTOS.filter(
  (p) => typeof p.heroSlot === "number"
).sort((a, b) => (a.heroSlot ?? 99) - (b.heroSlot ?? 99));

export const EXHIBITION_PHOTOS = PHOTOS.filter(
  (p) => typeof p.exhibitionSlot === "number"
).sort((a, b) => (a.exhibitionSlot ?? 99) - (b.exhibitionSlot ?? 99));

export const FEATURED_PHOTOS = PHOTOS.filter((p) => p.featured).sort(
  (a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99)
);

export const STORY_PHOTOS = PHOTOS.filter(
  (p) => typeof p.storySlot === "number"
).sort((a, b) => (a.storySlot ?? 99) - (b.storySlot ?? 99));
