/**
 * Places on the simplified map. Latitude and longitude.
 * Waranga comes from the client's Google Maps link. The other areas use the village or suburb location;
 * Dongargaon is approximate. Correct any pin here.
 */
export type Area = { name: string; lat: number; lon: number };
export const areas: Area[] = [
  { name: 'Shankarpur', lat: 21.055, lon: 79.0769 },
  { name: 'Gotal Panjari', lat: 21.0725, lon: 79.0925 },
  { name: 'Dongargaon', lat: 20.972, lon: 79.047 },
  { name: 'Waranga', lat: 20.9413, lon: 79.0364 },
  { name: 'Isasani', lat: 21.0748, lon: 79.0023 },
  { name: 'Dabha', lat: 21.1668, lon: 79.0145 },
  { name: 'Sonurli', lat: 20.8968, lon: 79.0069 },
];
/** `side`: where the name stands next to its dot, so that names do not cover each other. */
export const landmarks: { name: string; lat: number; lon: number; side?: 'left' | 'right' }[] = [
  { name: 'Airport', lat: 21.0994, lon: 79.0478 },
  { name: 'MIHAN', lat: 21.057, lon: 79.044, side: 'left' },
  { name: 'AIIMS Nagpur', lat: 21.036, lon: 79.0267 },
  { name: 'IIIT Nagpur', lat: 20.9525, lon: 79.0109, side: 'left' },
];
type Line = [lat: number, lon: number][];
export const routes: { name: string; color: string; label: [number, number]; path: Line }[] = [
  { name: 'Wardha Road', color: '#ffd35c', label: [21.166, 79.092], path: [[21.146, 79.081], [21.125, 79.073], [21.1, 79.064], [21.07, 79.055], [21.04, 79.043], [21.012, 79.032], [20.985, 79.026], [20.955, 79.019], [20.92, 79.004], [20.88, 78.99], [20.86, 78.978]] },
  { name: 'Outer Ring Road', color: '#5fd0ff', label: [21.137, 78.957], path: [[21.205, 79.005], [21.185, 78.978], [21.15, 78.966], [21.11, 78.964], [21.07, 78.972], [21.035, 78.992], [21.013, 79.028], [21.02, 79.065], [21.042, 79.11], [21.075, 79.145], [21.115, 79.165], [21.16, 79.165]] },
  { name: 'Samruddhi Mahamarg', color: '#ff8f5a', label: [21.008, 78.93], path: [[21.0311, 78.9925], [21.02, 78.968], [21.004, 78.944], [20.98, 78.915], [20.955, 78.888]] },
];
