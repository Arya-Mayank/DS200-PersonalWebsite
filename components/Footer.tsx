import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Mayank Arya</h3>
            <p className="text-gray-300 text-sm">
              Systems and AI Researcher focused on Edge & Cloud ML, Compound AI Scheduling, and Distributed Deep Learning.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="text-gray-300 hover:text-primary transition-colors duration-200">
                  About
                </a>
              </li>
              <li>
                <a href="#projects" className="text-gray-300 hover:text-primary transition-colors duration-200">
                  Projects
                </a>
              </li>
              <li>
                <a href="#publications" className="text-gray-300 hover:text-primary transition-colors duration-200">
                  Publications
                </a>
              </li>
              <li>
                <a href="#data-visualization" className="text-gray-300 hover:text-primary transition-colors duration-200">
                  Data Visualization
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-primary transition-colors duration-200">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a
                href="https://github.com/Arya-Mayank"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-primary transition-colors duration-200"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/mayank-arya-9292701a1/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-primary transition-colors duration-200"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:mayankarya2626@gmail.com"
                className="text-gray-300 hover:text-primary transition-colors duration-200"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300 text-sm">
            © 2025 Mayank Arya. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
