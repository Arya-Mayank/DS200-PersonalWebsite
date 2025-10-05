export interface Achievement {
  id: string;
  title: string;
  description: string;
  year: number;
  rank?: string;
  participants?: string;
}

export const achievements: Achievement[] = [
  {
    id: 'gate-2023',
    title: 'GATE 2023 (CS)',
    description: 'All India Rank 253 among 150k+ participants',
    year: 2023,
    rank: 'AIR 253',
    participants: '150k+'
  },
  {
    id: 'ggsipu-2020',
    title: 'GGSIPU Lateral Entry Entrance Test',
    description: 'All India Rank 9',
    year: 2020,
    rank: 'AIR 9'
  },
  {
    id: 'internal-demos',
    title: 'Internal Technical Demos',
    description: 'Delivered internal demos on distributed inference and edge scheduling pipelines',
    year: 2025
  }
];
