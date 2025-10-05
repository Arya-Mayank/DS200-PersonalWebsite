export interface Skill {
  category: string;
  technologies: string[];
}

export const skills: Skill[] = [
  {
    category: 'Frontend',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'TailwindCSS']
  },
  {
    category: 'Backend',
    technologies: ['Node.js', 'Express.js']
  },
  {
    category: 'Databases',
    technologies: ['MongoDB', 'MySQL', 'SQL']
  },
  {
    category: 'Cloud & IaC',
    technologies: ['Azure', 'AWS', 'Terraform']
  },
  {
    category: 'DevOps Tools',
    technologies: ['Git', 'GitHub', 'Postman', 'Datadog', 'CloudHealth']
  },
  {
    category: 'ML/AI Stack',
    technologies: ['PyTorch', 'TensorRT', 'Hugging Face', 'FFmpeg', 'OpenCV']
  },
  {
    category: 'Systems',
    technologies: ['Linux', 'Windows']
  },
  {
    category: 'Special Focus',
    technologies: ['Edge AI', 'LLM Inference', 'Compound AI Scheduling', 'Performance Benchmarking']
  }
];
