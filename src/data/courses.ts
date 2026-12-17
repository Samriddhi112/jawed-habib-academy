import type { ImageMetadata } from 'astro';
import heroEditorial from '../assets/hero-editorial.jpg';
import aboutHairCraft from '../assets/placeholders/about-hair-craft.jpg';
import academyStudio from '../assets/placeholders/academy-studio.jpg';
import courseMakeup from '../assets/placeholders/course-makeup.jpg';
import courseSkin from '../assets/placeholders/course-skin.jpg';
import courseNails from '../assets/placeholders/course-nails.jpg';
import editorialBridal from '../assets/placeholders/editorial-bridal.jpg';
import editorialTools from '../assets/placeholders/editorial-tools.jpg';
import trackBridalCrimson from '../assets/gallery/track-bridal-crimson.jpg';
import trackBridalSilver from '../assets/gallery/track-bridal-silver.jpg';
import trackBridalPink from '../assets/gallery/track-bridal-pink.jpg';

export { heroEditorial, aboutHairCraft, academyStudio, courseMakeup, courseSkin, courseNails, editorialBridal, editorialTools };

export type CourseCategory = 'Hair' | 'Makeup' | 'Beauty & Skin' | 'Nail Art';

export interface CourseTrack {
  slug: string;
  code: string;
  category: CourseCategory;
  title: string;
  subtitle: string;
  summary: string;
  availabilityNote: string;
  durationNote: string;
  feeNote: string;
  certificationNote: string;
  image: ImageMetadata;
  imageAlt: string;
  visualCaption?: string;
  galleryImages?: { image: ImageMetadata; alt: string; label: string }[];
  idealFor: string[];
  curriculumHighlights: string[];
  practicalFocus: string[];
}

export const courseCategories: CourseCategory[] = [
  'Hair',
  'Makeup',
  'Beauty & Skin',
  'Nail Art',
];

export const courseTracks: CourseTrack[] = [
  {
    slug: 'hair-design-and-styling',
    code: '01',
    category: 'Hair',
    title: 'Hair Design & Styling',
    subtitle: 'Cut · Sectioning · Texture · Finishing',
    summary:
      'A foundational and creative hair design track focused on clean sectioning, classic and contemporary cuts, blow-dry shaping, and salon-floor tool discipline.',
    availabilityNote: 'Active batch availability confirmed upon academy enquiry.',
    durationNote: 'Schedule & batch duration confirmed by Gomti Nagar campus',
    feeNote: 'Fee structure shared directly upon admission counselling',
    certificationNote: 'Certification details provided during course counselling',
    image: heroEditorial,
    imageAlt:
      'Temporary editorial placeholder portrait featuring sculpted hair styling for Hair Design & Styling',
    idealFor: [
      'Aspiring hairstylists building structured technical fundamentals',
      'Learners seeking hands-on clarity in cutting and styling workflows',
      'Practitioners refining salon finishing and consultation habits',
    ],
    curriculumHighlights: [
      'Hair structure basics, scalp awareness & sectioning geometry',
      'Core cutting angles, layering & graduation principles',
      'Thermal styling, blow-drying & texture control',
      'Tool hygiene, comb discipline & client consultation flow',
    ],
    practicalFocus: [
      'Guided mannequin and live studio demonstrations',
      'Step-by-step posture and shear-handling drills',
      'Finishing checks for balanced shape and movement',
    ],
  },
  {
    slug: 'hair-colour-and-texture',
    code: '02',
    category: 'Hair',
    title: 'Hair Colour & Texture Craft',
    subtitle: 'Colour Theory · Application · Care',
    summary:
      'Focused study in hair colour harmony, clean section-by-section application, and hair-health-first chemical service preparation.',
    availabilityNote: 'Subject to active batch schedule at Lucknow campus.',
    durationNote: 'Schedule & batch duration confirmed by Gomti Nagar campus',
    feeNote: 'Fee structure shared directly upon admission counselling',
    certificationNote: 'Certification details provided during course counselling',
    image: aboutHairCraft,
    imageAlt:
      'Temporary editorial placeholder showing hands sculpting glossy waves in studio daylight',
    idealFor: [
      'Hair learners expanding into colour and texture services',
      'Students aiming for clean application and tone understanding',
    ],
    curriculumHighlights: [
      'Colour wheel fundamentals, natural levels & undertones',
      'Diagnostic hair assessment prior to colour work',
      'Controlled placement, blending & post-service care habits',
      'Texture styling coordination and protective finishing',
    ],
    practicalFocus: [
      'Clean foil/sectioning routines under instructor observation',
      'Strand-assessment awareness and product mixing discipline',
    ],
  },
  {
    slug: 'makeup-artistry',
    code: '03',
    category: 'Makeup',
    title: 'Makeup Artistry',
    subtitle: 'Complexion · Editorial · Occasion',
    summary:
      'Comprehensive beauty makeup fundamentals covering skin prep, undertone matching, sculpting, eye artistry, and balanced look design.',
    availabilityNote: 'Active batch availability confirmed upon academy enquiry.',
    durationNote: 'Schedule & batch duration confirmed by Gomti Nagar campus',
    feeNote: 'Fee structure shared directly upon admission counselling',
    certificationNote: 'Certification details provided during course counselling',
    image: courseMakeup,
    imageAlt:
      'Temporary editorial placeholder portrait highlighting luminous couture makeup artistry',
    idealFor: [
      'Beginners entering professional makeup artistry',
      'Creative learners building versatility across skin tones',
    ],
    curriculumHighlights: [
      'Skin preparation, barrier care & complexion matching',
      'Corrective blending, soft sculpting & tonal balance',
      'Eye definition, liner precision & lip architecture',
      'Brush sanitation, kit hygiene & client comfort',
    ],
    practicalFocus: [
      'Live look breakdowns from bare skin to editorial finish',
      'Controlled blending practice across diverse lighting',
    ],
  },
  {
    slug: 'bridal-and-occasion-makeup',
    code: '04',
    category: 'Makeup',
    title: 'Bridal & Editorial Looks',
    subtitle: 'Bridal · Long-Wear · Studio Finish',
    summary:
      'Refined look-building for Indian bridal, festive, and studio photography settings with emphasis on longevity, poise, and cohesive styling.',
    availabilityNote: 'Subject to active batch schedule at Lucknow campus.',
    durationNote: 'Schedule & batch duration confirmed by Gomti Nagar campus',
    feeNote: 'Fee structure shared directly upon admission counselling',
    certificationNote: 'Certification details provided during course counselling',
    image: trackBridalCrimson,
    imageAlt:
      'Jawed Habib Academy Lucknow classic red bridal makeup look with maang tikka, kundan necklace, and embroidered lehenga',
    visualCaption: 'Makeup · Academy Bridal Portfolio',
    galleryImages: [
      {
        image: trackBridalCrimson,
        label: 'Crimson Bridal',
        alt: 'Jawed Habib Academy Lucknow classic red bridal makeup look with maang tikka, kundan necklace, and embroidered lehenga',
      },
      {
        image: trackBridalSilver,
        label: 'Reception Glam',
        alt: 'Jawed Habib Academy Lucknow reception beauty look in silver embellished lehenga with soft smoky eyes and diamond necklace',
      },
      {
        image: trackBridalPink,
        label: 'Rose Bridal',
        alt: 'Jawed Habib Academy Lucknow pink bridal makeup look with floral hair gajra, ruby-pearl maang tikka, and gold nath',
      },
    ],
    idealFor: [
      'Learners focusing on bridal and event styling workflows',
      'Makeup students developing portfolio-ready editorial cohesion',
    ],
    curriculumHighlights: [
      'Long-wear base layering without heaviness',
      'Coordinating eye & lip tones with traditional and modern attire',
      'Flash-friendly finishing & setting techniques',
      'Consultation etiquette and timeline planning',
    ],
    practicalFocus: [
      'Complete look execution under timed studio practice',
      'Visual critique for symmetry and photographic clarity',
    ],
  },
  {
    slug: 'beauty-and-skin-aesthetics',
    code: '05',
    category: 'Beauty & Skin',
    title: 'Beauty & Skin Aesthetics',
    subtitle: 'Skin Care · Rituals · Consultation',
    summary:
      'Structured aesthetic education centered on skin assessment, clean facial care practices, and thoughtful client consultation.',
    availabilityNote: 'Active batch availability confirmed upon academy enquiry.',
    durationNote: 'Schedule & batch duration confirmed by Gomti Nagar campus',
    feeNote: 'Fee structure shared directly upon admission counselling',
    certificationNote: 'Certification details provided during course counselling',
    image: courseSkin,
    imageAlt:
      'Temporary editorial placeholder portrait showing serene skin care and beauty aesthetics',
    idealFor: [
      'Aspiring aestheticians and holistic beauty professionals',
      'Salon learners strengthening skin-care and consultation fluency',
    ],
    curriculumHighlights: [
      'Skin type recognition & observation habits',
      'Core cleansing, exfoliation & soothing care steps',
      'Treatment-room hygiene, linen care & sterilization',
      'Calm client communication and aftercare guidance',
    ],
    practicalFocus: [
      'Hands-on practice in clean workstation setup',
      'Structured consultation walkthroughs with instructor feedback',
    ],
  },
  {
    slug: 'nail-art-and-extensions',
    code: '06',
    category: 'Nail Art',
    title: 'Nail Art & Extensions',
    subtitle: 'Prep · Sculpting · Editorial Design',
    summary:
      'Precision training in nail preparation, safe cuticle care, extensions, and contemporary minimalist to statement nail artistry.',
    availabilityNote: 'Subject to active batch schedule at Lucknow campus.',
    durationNote: 'Schedule & batch duration confirmed by Gomti Nagar campus',
    feeNote: 'Fee structure shared directly upon admission counselling',
    certificationNote: 'Certification details provided during course counselling',
    image: courseNails,
    imageAlt:
      'Temporary editorial placeholder close-up of manicured almond nails in deep burgundy and ivory',
    idealFor: [
      'Beginners interested in specialized nail studio services',
      'Beauty professionals adding nail design to their skillset',
    ],
    curriculumHighlights: [
      'Natural nail anatomy, hygiene & careful prep',
      'Filing geometry, overlays & extension structure',
      'Even gel polish application & clean cuticle margins',
      'Minimalist French, negative-space & editorial accents',
    ],
    practicalFocus: [
      'Precision brush control and product-ratio practice',
      'Safe removal and workstation sanitation habits',
    ],
  },
];

export const getCourseBySlug = (slug: string) =>
  courseTracks.find((course) => course.slug === slug);
