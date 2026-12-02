// Home 2 content (client changes, Dec 2026). The main home keeps the original data in content.ts.
import { WHY_STEPS } from './content';

export const WHY_STEPS_2 = WHY_STEPS.map((s, i) =>
  i === 0 ? { ...s, fine: '*We must check your insurance before confirming your appointment.' } : s,
);

export const TECH_TOOLS_2 = [
  { name: '3D infrared analysis', text: 'Instantly analyzes range of motion and athletic movement at every joint, with real-time feedback on deficits so progress is tracked right away.' },
  { name: 'Force plates', text: 'Measure force production, balance and weight distribution for objective strength and return-to-sport testing.' },
  { name: 'Strength dynamometer', text: 'Bluetooth handheld dynamometry measures muscle strength precisely, so you can see your progress in numbers.' },
  { name: 'Blood flow restriction', text: 'Bluetooth blood flow restriction training builds strength with lighter loads, ideal after surgery or injury.' },
];
