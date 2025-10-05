# Mayank Arya - Personal Portfolio

A modern, responsive portfolio website showcasing my work in Systems and AI Research, specifically focused on Edge & Cloud ML, Compound AI Scheduling, and Distributed Deep Learning.

## 🚀 Features

- **Modern Design**: Clean, professional layout with dark/light theme toggle
- **Responsive**: Optimized for desktop, tablet, and mobile devices
- **Performance**: Built with Next.js 14 and optimized for speed
- **SEO Optimized**: Meta tags, OpenGraph, and structured data
- **Accessibility**: WCAG compliant with keyboard navigation support
- **Animations**: Smooth transitions and scroll animations using Framer Motion

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with TypeScript
- **Styling**: TailwindCSS with custom design system
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Theme**: Next Themes for dark/light mode
- **Deployment**: GitHub Pages with GitHub Actions

## 📁 Project Structure

```
├── app/                    # Next.js 13+ app directory
│   ├── globals.css        # Global styles and Tailwind imports
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── Home.tsx           # Hero section
│   ├── About.tsx          # About section
│   ├── Projects.tsx       # Projects showcase
│   ├── Publications.tsx   # Research publications
│   ├── Talks.tsx          # Talks and presentations
│   ├── Achievements.tsx   # Academic achievements
│   ├── Skills.tsx         # Technical skills
│   ├── Contact.tsx        # Contact form and info
│   ├── Navbar.tsx         # Navigation component
│   ├── Footer.tsx         # Footer component
│   └── ThemeProvider.tsx  # Theme context provider
├── data/                  # Data files
│   ├── projects.ts        # Project data
│   ├── skills.ts          # Skills data
│   ├── publications.ts    # Publications data
│   ├── talks.ts           # Talks data
│   └── achievements.ts    # Achievements data
├── public/                # Static assets
│   ├── favicon.ico        # Site favicon
│   ├── site.webmanifest   # PWA manifest
│   └── robots.txt         # SEO robots file
└── .github/workflows/     # GitHub Actions
    └── deploy.yml         # Deployment workflow
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Arya-Mayank/PersonalWebsite.git
cd PersonalWebsite
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Customization

### Adding New Projects

Edit `data/projects.ts` to add new projects:

```typescript
{
  id: 'unique-id',
  title: 'Project Title',
  description: 'Project description...',
  focus: 'Key focus area',
  technologies: ['Tech1', 'Tech2'],
  category: 'Category Name',
  featured: true/false
}
```

### Updating Skills

Modify `data/skills.ts` to update your technical skills:

```typescript
{
  category: 'Category Name',
  technologies: ['Technology1', 'Technology2']
}
```

### Adding Publications

Update `data/publications.ts` with new research publications:

```typescript
{
  id: 'unique-id',
  title: 'Publication Title',
  authors: ['Author1', 'Author2'],
  venue: 'Venue Name',
  year: 2024,
  status: 'published' | 'working-paper' | 'submitted',
  doi: 'optional-doi',
  arxiv: 'optional-arxiv'
}
```

## 🎨 Design System

### Colors

- **Primary**: `#007acc` (Blue)
- **Secondary**: `#1a1a1a` (Dark Gray)
- **Accent**: `#007acc` (Same as Primary)

### Typography

- **Headings**: Inter (Google Fonts)
- **Code**: JetBrains Mono (Google Fonts)
- **Body**: Inter (Google Fonts)

### Components

- **Cards**: Rounded corners with subtle shadows
- **Buttons**: Primary and secondary variants
- **Animations**: Smooth transitions and hover effects

## 🚀 Deployment

This portfolio is automatically deployed to GitHub Pages using GitHub Actions. The deployment workflow:

1. Builds the Next.js application
2. Exports static files
3. Deploys to GitHub Pages

### Manual Deployment

To deploy manually:

```bash
npm run build
npm run export
```

The static files will be generated in the `out` directory.

## 📱 Features

### Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Optimized layouts for all screen sizes

### Performance

- Next.js Image Optimization
- Automatic code splitting
- Static generation for better performance
- Optimized bundle size

### SEO

- Meta tags and OpenGraph support
- Structured data markup
- Sitemap generation
- Robots.txt configuration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

- **Email**: mayankarya2626@gmail.com
- **LinkedIn**: [linkedin.com/in/mayank-arya-9292701a1](https://linkedin.com/in/mayank-arya-9292701a1)
- **GitHub**: [github.com/Arya-Mayank](https://github.com/Arya-Mayank)

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [TailwindCSS](https://tailwindcss.com/)
- Icons by [Lucide](https://lucide.dev/)
- Animations by [Framer Motion](https://www.framer.com/motion/)

---

**Mayank Arya** - Systems and AI Researcher | Edge & Cloud ML | Compound AI Scheduling | Distributed Deep Learning
