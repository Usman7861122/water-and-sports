/**
 * Video library. Files live in the S3 bucket `water-and-sports-videos` (served through CloudFront).
 * Base URL comes from PUBLIC_VIDEO_BASE or the CloudFront default below. If it is empty, video sections hide themselves.
 * Thumbnails are small and live in the repo: /images/videos/<id>.webp
 */
// CloudFront distribution `water-and-sports-videos` (Free plan) -> private S3 bucket. Override with PUBLIC_VIDEO_BASE
// (for example a custom domain such as https://videos.example.com) without touching code.
const DEFAULT_VIDEO_BASE = 'https://d2vbhkxuvw93do.cloudfront.net';
export const VIDEO_BASE: string = (import.meta.env.PUBLIC_VIDEO_BASE ?? DEFAULT_VIDEO_BASE).replace(/\/$/, '');

export type VideoCategory = { id: string; label: string };
export type VideoItem = {
  id: string;
  title: string;
  sub?: string;
  category: string;
  /** path inside the bucket, e.g. athletes/barry-zito.mp4 */
  path: string;
  /** length in seconds */
  seconds: number;
  /** show in the homepage playlist */
  playlist?: boolean;
  /** clinic id for patient stories */
  place?: string;
  /** also show in the All tab (patients are otherwise hidden there) */
  featured?: boolean;
};

export const PLACES: { id: string; label: string }[] = [
  { id: 'carmel-valley', label: 'Carmel Valley' },
  { id: 'coronado', label: 'Coronado' },
  { id: 'utc', label: 'UTC' },
  { id: 'scripps-ranch', label: 'Scripps Ranch' },
  { id: 'mission-beach', label: 'Mission Beach' },
];

export const VIDEO_CATEGORIES: VideoCategory[] = [
  { id: 'patients', label: 'Patient Stories' },
  { id: 'athletes', label: 'Athlete Stories' },
  { id: 'performance', label: 'Sports Performance' },
  { id: 'clinics', label: 'Our Clinics' },
];

export const VIDEOS: VideoItem[] = [
  { id: 'barry-zito', title: 'Barry Zito', sub: 'In his own words', category: 'athletes', path: 'athletes/barry-zito.mp4', seconds: 113, playlist: true },
  { id: 'tyson-ross', title: 'Tyson Ross', sub: 'In his own words', category: 'athletes', path: 'athletes/tyson-ross.mp4', seconds: 37, playlist: true },
  { id: 'joe-musgrove', title: 'Joe Musgrove', sub: 'In his own words', category: 'athletes', path: 'athletes/joe-musgrove-captioned.mp4', seconds: 81, playlist: true },
  { id: 'athlete-landing-page', title: 'Athlete Rehabilitation', sub: 'Elite athletes train and recover here', category: 'performance', path: 'misc/athlete-landing-page.mp4', seconds: 70, playlist: true },
  { id: 'athlete-physioscience-2021', title: 'Performance Science', sub: 'Measured movement, personal programs', category: 'performance', path: 'misc/athlete-physioscience-2021.mp4', seconds: 141, playlist: true },
  { id: 'sports-performance-lab', title: 'The Sports Performance Lab', sub: 'Measure. Track. Prevent. Recover.', category: 'performance', path: 'misc/sports-performance-lab.mp4', seconds: 51, playlist: true },
  { id: 'plunge-1', title: 'The Plunge at Mission Beach', sub: 'Our newest pool', category: 'clinics', path: 'misc/plunge-1.mp4', seconds: 21, playlist: true },

  // Patient stories (consent to be confirmed with the clinic before these go on the live home page).
  { id: 'p-adriana-tremoulet', title: 'Adriana T.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/adriana-tremoulet.mp4', seconds: 45, playlist: true },
  { id: 'p-barbara-camarillo', title: 'Barbara C.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/barbara-camarillo.mp4', seconds: 49, playlist: true },
  { id: 'p-barbara-trohimovich', title: 'Barbara T.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/barbara-trohimovich.mp4', seconds: 47, playlist: true },
  { id: 'p-chuck-thomas', title: 'Chuck T.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/chuck-thomas.mp4', seconds: 69, playlist: true, featured: true },
  { id: 'p-colleen-attl', title: 'Colleen A.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/colleen-attl.mp4', seconds: 52, playlist: true },
  { id: 'p-deanna-monte', title: 'Deanna M.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/deanna-monte.mp4', seconds: 66, playlist: true },
  { id: 'p-drew-brieder', title: 'Drew B.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/drew-brieder.mp4', seconds: 52, playlist: true },
  { id: 'p-german-brito', title: 'German B.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/german-brito.mp4', seconds: 54, playlist: true },
  { id: 'p-greta-morchel', title: 'Greta M.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/greta-morchel.mp4', seconds: 55, playlist: true },
  { id: 'p-jenna-dequesada', title: 'Jenna D.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/jenna-dequesada.mp4', seconds: 51, playlist: true },
  { id: 'p-kendall-marvin', title: 'Kendall M.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/kendall-marvin.mp4', seconds: 56, playlist: true },
  { id: 'p-kristina-corraburia1', title: 'Kristina C.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/kristina-corraburia1.mp4', seconds: 52, playlist: true },
  { id: 'p-kyle', title: 'Kyle', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/kyle.mp4', seconds: 54, playlist: true },
  { id: 'p-linda-benson', title: 'Linda B.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/linda-benson.mp4', seconds: 65, playlist: true },
  { id: 'p-lorinda-malonson', title: 'Lorinda M.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/lorinda-malonson.mp4', seconds: 53, playlist: true },
  { id: 'p-marc-assaraf', title: 'Marc A.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/marc-assaraf.mp4', seconds: 49, playlist: true },
  { id: 'p-maria-saenz', title: 'Maria S.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/maria-saenz.mp4', seconds: 47, playlist: true },
  { id: 'p-mary-maturo', title: 'Mary M.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/mary-maturo.mp4', seconds: 58, playlist: true },
  { id: 'p-meg-farinsky', title: 'Meg F.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/meg-farinsky.mp4', seconds: 56, playlist: true },
  { id: 'p-nancy-mcclintock', title: 'Nancy M.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/nancy-mcclintock.mp4', seconds: 68, playlist: true },
  { id: 'p-neil-lundell', title: 'Neil L.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/neil-lundell.mp4', seconds: 66, playlist: true },
  { id: 'p-rick-stein', title: 'Rick S.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/rick-stein.mp4', seconds: 54, playlist: true },
  { id: 'p-robert-joo', title: 'Robert J.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/robert-joo.mp4', seconds: 54, playlist: true },
  { id: 'p-shawn-hethcock', title: 'Shawn H.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/shawn-hethcock.mp4', seconds: 55, playlist: true },
  { id: 'p-shay-badiee', title: 'Shay B.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/shay-badiee.mp4', seconds: 76, playlist: true },
  { id: 'p-stacey-cai', title: 'Stacey C.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/stacey-cai.mp4', seconds: 60, playlist: true },
  { id: 'p-susana-kemmerrer', title: 'Susana K.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/susana-kemmerrer.mp4', seconds: 46, playlist: true },
  { id: 'p-suzanne-crettol', title: 'Suzanne C.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/suzanne-crettol.mp4', seconds: 47, playlist: true },
  { id: 'p-tracy-rogers-1', title: 'Tracy R.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/tracy-rogers-1.mp4', seconds: 74, playlist: true },
  { id: 'p-verna-rose-spires', title: 'Verna S.', sub: 'Carmel Valley', category: 'patients', place: 'carmel-valley', path: 'patients/carmel-valley/verna-rose-spires.mp4', seconds: 47, playlist: true },
  { id: 'p-bill-russ', title: 'Bill R.', sub: 'Coronado', category: 'patients', place: 'coronado', path: 'patients/coronado/bill-russ.mp4', seconds: 52, playlist: true },
  { id: 'p-cheri-stramecky', title: 'Cheri S.', sub: 'Coronado', category: 'patients', place: 'coronado', path: 'patients/coronado/cheri-stramecky.mp4', seconds: 37, playlist: true },
  { id: 'p-coronado-patient1', title: 'Coronado patient', sub: 'Coronado', category: 'patients', place: 'coronado', path: 'patients/coronado/coronado-patient1.mp4', seconds: 34, playlist: true },
  { id: 'p-cyndi-mcclelland', title: 'Cyndi M.', sub: 'Coronado', category: 'patients', place: 'coronado', path: 'patients/coronado/cyndi-mcclelland.mp4', seconds: 49, playlist: true },
  { id: 'p-diana-meskimen', title: 'Diana M.', sub: 'Coronado', category: 'patients', place: 'coronado', path: 'patients/coronado/diana-meskimen.mp4', seconds: 63, playlist: true },
  { id: 'p-joe-warren', title: 'Joe W.', sub: 'Coronado', category: 'patients', place: 'coronado', path: 'patients/coronado/joe-warren.mp4', seconds: 68, playlist: true },
  { id: 'p-leigh-weesner', title: 'Leigh W.', sub: 'Coronado', category: 'patients', place: 'coronado', path: 'patients/coronado/leigh-weesner.mp4', seconds: 97, playlist: true, featured: true },
  { id: 'p-melissa-czapla-brown', title: 'Melissa B.', sub: 'Coronado', category: 'patients', place: 'coronado', path: 'patients/coronado/melissa-czapla-brown.mp4', seconds: 67, playlist: true },
  { id: 'p-mission-beach-olderpatient', title: 'Mission Beach patient', sub: 'Mission Beach', category: 'patients', place: 'mission-beach', path: 'patients/mission-beach/mission-beach-olderpatient.mp4', seconds: 34, playlist: true },
  { id: 'p-debhrid-gupta', title: 'Debhrid G.', sub: 'Scripps Ranch', category: 'patients', place: 'scripps-ranch', path: 'patients/scripps-ranch/debhrid-gupta.mp4', seconds: 52, playlist: true },
  { id: 'p-peter-stafford', title: 'Peter S.', sub: 'Scripps Ranch', category: 'patients', place: 'scripps-ranch', path: 'patients/scripps-ranch/peter-stafford.mp4', seconds: 50, playlist: true },
  { id: 'p-tj-fiske1', title: 'TJ F.', sub: 'Scripps Ranch', category: 'patients', place: 'scripps-ranch', path: 'patients/scripps-ranch/tj-fiske1.mp4', seconds: 53, playlist: true },
  { id: 'p-tricia-murray', title: 'Tricia M.', sub: 'Scripps Ranch', category: 'patients', place: 'scripps-ranch', path: 'patients/scripps-ranch/tricia-murray.mp4', seconds: 53, playlist: true, featured: true },
  { id: 'p-charles-gunderson', title: 'Charles G.', sub: 'UTC', category: 'patients', place: 'utc', path: 'patients/utc/charles-gunderson.mp4', seconds: 56, playlist: true },
  { id: 'p-christine-gerencser', title: 'Christine G.', sub: 'UTC', category: 'patients', place: 'utc', path: 'patients/utc/christine-gerencser.mp4', seconds: 52, playlist: true },
  { id: 'p-hudson-rivera', title: 'Hudson R.', sub: 'UTC', category: 'patients', place: 'utc', path: 'patients/utc/hudson-rivera.mp4', seconds: 46, playlist: true },
  { id: 'p-jackson-rivera', title: 'Jackson R.', sub: 'UTC', category: 'patients', place: 'utc', path: 'patients/utc/jackson-rivera.mp4', seconds: 45, playlist: true },
  { id: 'p-noah-lazuka', title: 'Noah L.', sub: 'UTC', category: 'patients', place: 'utc', path: 'patients/utc/noah-lazuka.mp4', seconds: 44, playlist: true, featured: true },
  { id: 'p-steven-carter', title: 'Steven C.', sub: 'UTC', category: 'patients', place: 'utc', path: 'patients/utc/steven-carter.mp4', seconds: 72, playlist: true },
  { id: 'p-tory-sampson1', title: 'Tory S.', sub: 'UTC', category: 'patients', place: 'utc', path: 'patients/utc/tory-sampson1.mp4', seconds: 80, playlist: true },
  // Held back: the ending shows production notes. Add playlist: true once the final cut is confirmed.
  { id: 'wspt-main', title: 'Water & Sports Physical Therapy', sub: 'Brand film', category: 'clinics', path: 'misc/wspt-main.mp4', seconds: 285 },
];

export const videoUrl = (path: string) => (VIDEO_BASE && path ? `${VIDEO_BASE}/${path}` : '');
export const posterUrl = (id: string) => `/images/videos/${id}.webp`;
export const fmtTime = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;

/** Extra videos for /home-2 (supplied later). Leave empty to use the fallback. */
export const HOME2 = {
  /** replaces the base image in the 3D technology section */
  technology: { path: 'misc/athlete-physioscience-2021.mp4', poster: '/images/videos/athlete-physioscience-2021.webp' },
  /** a new section with its own video */
  feature: {
    path: 'misc/athlete-landing-page.mp4',
    poster: '/images/videos/athlete-landing-page.webp',
    eyebrow: 'Athlete Rehabilitation',
    title: 'Built for athletes, back to the game.',
    text: 'From weekend runners to professional ballplayers, athletes come to Water & Sports to recover faster and return stronger. Watch how our clinicians combine hands-on care, water-based training and sport-specific testing to get you back to the field with confidence.',
    points: [
      { title: 'Hands-on care', text: 'One-on-one treatment from a doctor of physical therapy, with no aides or techs handling your care.' },
      { title: 'Water-based training', text: 'Deep-water and pool programs that load the body gently, so you can keep moving while you heal.' },
      { title: 'Return-to-sport testing', text: 'Clear, measured goals using 3D movement analysis, so you know when you are truly ready.' },
    ],
  },
};
