export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  status: 'published' | 'working-paper' | 'submitted';
  doi?: string;
  arxiv?: string;
}

export const publications: Publication[] = [
  {
    id: 'llm-performance-edge',
    title: 'Understanding the Performance and Power of LLM Inferencing on Edge Accelerators',
    authors: ['Mayank Arya'],
    venue: 'arXiv',
    year: 2025,
    status: 'published',
    arxiv: 'https://arxiv.org/pdf/2506.09554'
  },
  {
    id: 'llm-inference-analysis',
    title: 'A Preliminary Performance Analysis of LLM Inference on Edge Accelerators',
    authors: ['Mayank Arya'],
    venue: 'IEEE',
    year: 2024,
    status: 'published',
    doi: 'https://ieeexplore.ieee.org/stamp/stamp.jsp?arnumber=10898329'
  }
];
