/* Reviews and awards. Ratings are shown only when a verified value is filled in (see RATINGS). */
export const RATINGS: { name: string; href: string; rating?: number; count?: number }[] = [
  { name: 'Google', href: 'https://www.google.com/search?q=Water+%26+Sports+Physical+Therapy+San+Diego+reviews' },
  { name: 'Yelp', href: 'https://www.yelp.com/search?find_desc=Water+%26+Sports+Physical+Therapy&find_loc=San+Diego%2C+CA' },
];

/* From the current WSPT website. */
export const AWARDS: { title: string; by: string; year?: string; href?: string }[] = [
  { title: '1st Place, Best Rehabilitation Center', by: 'Coronado News', year: '2026' },
  { title: 'Patients’ Choice Award', by: 'Opencare, Physical Therapy in San Diego', year: '2015', href: 'https://www.opencare.com/physical-therapists/san-diego-ca/' },
  { title: 'Best Physical Therapists in San Diego', by: 'Expertise.com', year: '2020', href: 'https://www.expertise.com/ca/san-diego/physical-therapists' },
  { title: 'San Diego’s Best and Brightest in Wellness', by: 'Best and Brightest', year: '2022' },
  { title: 'Official Physical Therapy group for the San Diego Padres', by: '2015 and 2016 seasons' },
];
