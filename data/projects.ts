export interface Project {
  id: string;
  title: string;
  description: string;
  focus: string;
  technologies: string[];
  category: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'tensorrt-distributed',
    title: 'TensorRT-LLM Distributed Inference',
    description: 'Built distributed GPT-2 inference across two Jetson Orin devices using PyTorch Distributed, implementing custom send/recv of hidden states and KV cache tensors.',
    focus: 'Multi-device LLM partitioning and tensor communication.',
    technologies: ['Python', 'PyTorch', 'TensorRT-LLM', 'Distributed Computing', 'CUDA'],
    category: 'Edge AI and Compound Model Scheduling',
    featured: true
  },
  {
    id: 'vit-evaluation',
    title: 'Vision Transformer and DETR Evaluation',
    description: 'Systematic study of batch-size scaling, throughput collapse, and GPU saturation effects on RTX 3090 and Jetson Orin.',
    focus: 'Performance benchmarking and optimization.',
    technologies: ['Python', 'PyTorch', 'Vision Transformers', 'DETR', 'CUDA'],
    category: 'ML Performance and Benchmarking',
    featured: false
  },
  {
    id: 'streaming-pipeline',
    title: 'Streaming Video Inference Pipeline',
    description: 'Built FFmpeg-based ingestion pipeline supporting both NVDEC and CPU decoding, concurrent TensorRT inference, and real-time vitals logging (CPU/GPU utilization, memory, FPS).',
    focus: 'Real-time video processing and monitoring.',
    technologies: ['Python', 'FFmpeg', 'TensorRT', 'OpenCV', 'System Monitoring'],
    category: 'ML Performance and Benchmarking',
    featured: false
  },
  {
    id: 'azure-automation',
    title: 'Azure VM Backup and Monitoring Automation',
    description: 'Automated Azure VM backup and monitoring using PowerShell + Terraform.',
    focus: 'Infrastructure automation and DevOps.',
    technologies: ['PowerShell', 'Terraform', 'Azure', 'DevOps', 'Infrastructure as Code'],
    category: 'Cloud & Infrastructure Automation',
    featured: false
  },
  {
    id: 'github-actions-oidc',
    title: 'GitHub Actions OIDC Migration',
    description: 'Migrated GitHub Actions to OIDC with Federated Credentials on Azure.',
    focus: 'Secure CI/CD pipeline implementation.',
    technologies: ['GitHub Actions', 'Azure', 'OIDC', 'Federated Credentials', 'Security'],
    category: 'Cloud & Infrastructure Automation',
    featured: false
  },
  {
    id: 'parking-management',
    title: 'Vehicle Parking Management System',
    description: 'Built using HTML/CSS/Bootstrap + PHP/MySQL.',
    focus: 'Full-stack web application development.',
    technologies: ['HTML', 'CSS', 'Bootstrap', 'PHP', 'MySQL'],
    category: 'Full Stack Web Systems',
    featured: false
  },
  {
    id: 'ngo-website',
    title: 'NGO Static Website',
    description: 'Developed prototype using TailwindCSS and Node.js.',
    focus: 'Modern web design and development.',
    technologies: ['HTML', 'TailwindCSS', 'Node.js', 'JavaScript'],
    category: 'Full Stack Web Systems',
    featured: false
  }
];

export const projectCategories = [
  'Edge AI and Compound Model Scheduling',
  'ML Performance and Benchmarking',
  'Cloud & Infrastructure Automation',
  'Full Stack Web Systems'
];
