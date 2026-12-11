import type { Category, Group } from './types';

type Cat = Pick<Category, 'group' | 'section'>;

/** The five category headings used by the sidebar, the mobile drop-down and the products index. */
export const HEADINGS: { key: string; label: string; group: Group; match: (c: Cat) => boolean }[] = [
  { key: 'indoor', label: 'Indoor Lights', group: 'indoor', match: (c) => c.group === 'indoor' },
  { key: 'outdoor', label: 'Outdoor Lights', group: 'outdoor', match: (c) => c.group === 'outdoor' },
  {
    key: 'general-lighting',
    label: 'General Lighting',
    group: 'general-lighting',
    match: (c) => c.group === 'general-lighting' && c.section !== 'Electrical',
  },
  {
    key: 'electrical',
    label: 'Electrical',
    group: 'general-lighting',
    match: (c) => c.group === 'general-lighting' && c.section === 'Electrical',
  },
  { key: 'wires-and-cables', label: 'Wires & Cables', group: 'wires-and-cables', match: (c) => c.group === 'wires-and-cables' },
];

/** Copy for the group landing pages and the menu tabs. */
export const GROUP_COPY: Record<Group, { lede: string; tab?: string }> = {
  indoor: { lede: 'Luminaires for offices, retail, hospitality, healthcare, homes and industry.' },
  outdoor: { lede: 'Luminaires for facades, landscapes, streets, water features and public spaces.' },
  'general-lighting': {
    lede: 'Clair’s everyday lighting range: bulbs, battens, panels, downlights, flood, street and solar lights, plus drivers and insulation tape. Order by item code.',
    tab: 'Everyday range, ordered by item code',
  },
  'wires-and-cables': {
    lede: 'Tortek by Clair: building wires and flexible cables to IS 694, LT and MV power cables, control and instrumentation, specialty and communication cables, made at the Tortek plant in Bhiwadi, Rajasthan.',
    tab: 'Tortek by Clair, made in Bhiwadi',
  },
};

export const TORTEK_ABOUT =
  'House wires and industrial cables from Tortek, a J. G. Group company with over 20 years in wires and cables, made at its plant in Bhiwadi, Rajasthan, with an in-house testing laboratory.';
export const TORTEK_BADGES = ['BIS, IS 694', 'ISO 9001', 'ISO 14001', 'ISO 45001', 'RoHS', 'CE'];
