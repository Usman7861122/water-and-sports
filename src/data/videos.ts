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
};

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
