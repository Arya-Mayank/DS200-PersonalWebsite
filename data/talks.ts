export interface Talk {
  id: string;
  title: string;
  description: string;
  venue: string;
  date: string;
  type: 'talk' | 'workshop' | 'demo';
  duration?: string;
}

export const talks: Talk[] = [
  {
    id: 'ml-workloads-talk',
    title: 'Accelerating ML Workloads on Commodity Hardware',
    description: '60 min invited talk (40 min lecture + 20 min live demo). Covered PyTorch training optimizations on GTX 1650.',
    venue: 'Technical Conference/University',
    date: '2023',
    type: 'talk',
    duration: '60 minutes'
  }
];
