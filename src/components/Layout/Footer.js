import React from 'react';
import { Mail, Phone, MapPin, Heart, Github, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="container-custom py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-600">
                <Mail size={18} />
                <span>aitouhlalfarah20@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600">
                <Phone size={18} />
                <span>+212 687-552252</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600">
                <MapPin size={18} />
                <span>Salé, Maroc</span>
              </div>
            </div>
            
            <div className="flex space-x-4 mt-6">
              <a href="https://github.com/farah20HII" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-600">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-600">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-600 hover:text-gray-900">Accueil</a></li>
              <li><a href="/#projects" className="text-gray-600 hover:text-gray-900">Projets</a></li>
              <li><a href="/#skills" className="text-gray-600 hover:text-gray-900">Compétences</a></li>
              <li><a href="/#about" className="text-gray-600 hover:text-gray-900">À propos</a></li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h3 className="text-xl font-bold mb-4">Disponible pour un stage</h3>
            <p className="text-gray-600 mb-4">
              Je recherche activement un stage en UX/UI Design pour appliquer mes compétences et contribuer à des projets innovants.
            </p>
            <a href="mailto:aitouhlalfarah20@gmail.com" className="btn-primary inline-block">
              Me contacter
            </a>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-500">
          <p className="flex items-center justify-center text-sm">
            © {currentYear} Farah Ait Ouhlal. Made with <Heart className="mx-1" size={14} /> in Morocco
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;