import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Code2, Palette, Users, CheckCircle, ChevronRight, Mail, Send ,   FileText,    // AJOUTÉ
  Download,    // AJOUTÉ
  Eye   } from 'lucide-react';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import SectionTitle from '../components/UI/SectionTitle';
import { projects, skills } from '../data/projects';

const HomePage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Utilise Formspree - REMPLACE par ton ID réel
    const formspreeId = 'xlgrqnpa'; // À obtenir sur formspree.io
    
    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      {/* Hero Section SANS PHOTO */}
      <section className="py-12 md:py-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <span className="tag tag-primary mb-6">UX/UI Designer & Full-Stack Developer</span>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Bonjour, je suis <span className="gradient-text">Farah</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Je conçois et développe des expériences digitales intuitives et esthétiques. 
              Mon approche combine réflexion UX, design UI moderne et expertise technique.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="#projects">
                <Button icon="arrow-right">
                  Voir mes projets
                </Button>
              </a>
              
              <a href="#contact">
                <Button variant="outline">
                  Me contacter
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-12 md:py-20 bg-gray-50">
        <div className="container-custom">
          <SectionTitle 
            title="Mes Projets" 
            subtitle="Des études de cas détaillées montrant mon processus de design et développement"
            centered
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card key={project.id} className="flex flex-col h-full">
                <div className="p-6 flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="tag tag-secondary text-xs">{project.category}</span>
                      <h3 className="text-xl font-bold mt-2">{project.title}</h3>
                    </div>
                    <span className="text-gray-400 text-sm">{project.year}</span>
                  </div>
                  
                  <p className="text-gray-600 mb-6">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag tag-primary text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="border-t border-gray-100 p-6">
                  <Link 
                    to={`/project/${project.id}`}
                    className="flex items-center justify-between text-primary hover:text-primary/80 font-medium"
                  >
                    Voir l'étude de cas
                    <ChevronRight size={18} />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-12 md:py-20">
        <div className="container-custom">
          <SectionTitle 
            title="Mes Compétences" 
            subtitle="Une combinaison unique de design UX/UI et de développement full-stack"
            centered
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((skillCategory) => (
              <Card key={skillCategory.category} className="p-6">
                <div className="mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    {skillCategory.category === 'Design' && <Palette className="text-primary" size={24} />}
                    {skillCategory.category === 'Développement Frontend' && <Code2 className="text-primary" size={24} />}
                    {skillCategory.category === 'Développement Backend' && <Code2 className="text-primary" size={24} />}
                  </div>
                  <h3 className="text-xl font-bold mb-4">{skillCategory.category}</h3>
                </div>
                
                <div className="space-y-4">
                  {skillCategory.items.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-700">{skill.name}</span>
                        <span className="text-gray-500 text-sm">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full transition-all duration-500"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 md:py-20 bg-gray-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle 
                title="À propos de moi" 
                subtitle="Mon parcours et ma passion pour le design digital"
              />
              
              <div className="space-y-4 text-gray-600 mb-8">
                <p>
                  Diplômée en Développement Digital de l'OFPPT Salé, je me spécialise dans 
                  la création d'interfaces utilisateur modernes et intuitives.
                </p>
                <p>
                  Ma double compétence en développement et design me permet de comprendre 
                  les contraintes techniques tout en créant des expériences utilisateur exceptionnelles.
                </p>
                <p>
                  Je recherche actuellement un stage en UX/UI Design où je pourrai contribuer 
                  à des projets innovants et continuer à développer mes compétences.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <a href="#contact">
                  <Button icon="arrow-right">
                    Discutons de votre projet
                  </Button>
                </a>
                
                <a href="https://github.com/farah20HII" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" icon="external-link">
                    GitHub
                  </Button>
                </a>
              </div>
            </div>
            
            <div className="space-y-6">
              <Card className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                    <Users className="text-primary" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold">Approche User-Centered</h4>
                    <p className="text-sm text-gray-500">Je commence toujours par comprendre les besoins utilisateurs</p>
                  </div>
                </div>
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-600">
                    <CheckCircle className="text-green-500 mr-2" size={16} />
                    Recherche utilisateur approfondie
                  </li>
                  <li className="flex items-center text-gray-600">
                    <CheckCircle className="text-green-500 mr-2" size={16} />
                    Tests d'utilisabilité réguliers
                  </li>
                  <li className="flex items-center text-gray-600">
                    <CheckCircle className="text-green-500 mr-2" size={16} />
                    Itérations basées sur les feedbacks
                  </li>
                </ul>
              </Card>
              
              <Card className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                    <Palette className="text-primary" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold">Design Moderne</h4>
                    <p className="text-sm text-gray-500">Interfaces esthétiques et accessibles</p>
                  </div>
                </div>
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-600">
                    <CheckCircle className="text-green-500 mr-2" size={16} />
                    Design systems cohérents
                  </li>
                  <li className="flex items-center text-gray-600">
                    <CheckCircle className="text-green-500 mr-2" size={16} />
                    Accessibilité WCAG
                  </li>
                  <li className="flex items-center text-gray-600">
                    <CheckCircle className="text-green-500 mr-2" size={16} />
                    Design responsive mobile-first
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </section>

            {/* CV/Resume Section */}
      <section id="resume" className="py-12 md:py-20">
        <div className="container-custom">
          <SectionTitle 
            title="Mon CV" 
            subtitle="Téléchargez mon CV complet ou explorez mes expériences et formations"
            centered
          />
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left - Download CV */}
            <Card className="p-8 text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="text-primary" size={32} />
              </div>
              
              <h3 className="text-2xl font-bold mb-4">CV Complet</h3>
              <p className="text-gray-600 mb-6">
                Téléchargez mon CV au format PDF contenant toutes mes informations détaillées, 
                expériences, compétences et formations.
              </p>
              
              <div className="space-y-4">
                <a 
                  href="/document/Resume Farah Ait Ouhlal.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center justify-center w-full"
                >
                  <Download className="mr-2" size={20} />
                  Télécharger le CV (PDF)
                </a>
                
                <a 
                  href="/document/Resume Farah Ait Ouhlal.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-outline inline-flex items-center justify-center w-full"
                >
                  <Eye className="mr-2" size={20} />
                  Visualiser le CV
                </a>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-100">
                <p className="text-sm text-gray-500">
                  Dernière mise à jour: Décembre 2024
                </p>
              </div>
            </Card>
            
            {/* Right - Resume Highlights */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6">Expériences Professionnelles</h3>
                <div className="space-y-6">
                  <Card className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-bold">Stagiaire en Développement Full-Stack</h4>
                        <p className="text-primary font-medium">Perfosoft S.A.R.L • Salé, Maroc</p>
                      </div>
                      <span className="tag tag-secondary text-sm">2025</span>
                    </div>
                    <ul className="text-gray-600 space-y-2">
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                        <span>Développement front-end/back-end de l'application médicale MedConnect</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                        <span>Gestion et optimisation de la base de données MySQL</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                        <span>Collaboration en équipe suivant les méthodologies Agile</span>
                      </li>
                    </ul>
                  </Card>
                  
                  <Card className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-bold">Projets Académiques</h4>
                        <p className="text-primary font-medium">OFPPT - Sale</p>
                      </div>
                      <span className="tag tag-secondary text-sm">2023-2025</span>
                    </div>
                    <ul className="text-gray-600 space-y-2">
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                        <span>Skolyx: Plateforme de gestion scolaire complète (Laravel, React, MySQL)</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                        <span>MedConnect: Application de rendez-vous médicaux (React, Laravel)</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                        <span>E-Shop: Site e-commerce responsive (HTML, CSS, Bootstrap)</span>
                      </li>
                    </ul>
                  </Card>
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-6">Formation</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-bold">Diplôme de Technicienne Spécialisée en Développement Digital</h4>
                      <p className="text-gray-600">OFPPT – Sale</p>
                    </div>
                    <span className="tag tag-primary">2023-2025</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-bold">Baccalauréat Scientifique</h4>
                      <p className="text-gray-600">Lycée Jaber Ibn Hayan, Salé</p>
                    </div>
                    <span className="tag tag-primary">2023</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FORMULAIRE DE CONTACT */}
      <section id="contact" className="py-12 md:py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left - Contact Info */}
            <div>
              <SectionTitle 
                title="Travaillons ensemble" 
                subtitle="Envoyez-moi un message et discutons de votre projet"
              />
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Pourquoi me choisir ?</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center">
                      <CheckCircle className="text-green-500 mr-3" size={20} />
                      <span className="text-gray-600">Approche centrée utilisateur</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="text-green-500 mr-3" size={20} />
                      <span className="text-gray-600">Design moderne et accessible</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="text-green-500 mr-3" size={20} />
                      <span className="text-gray-600">Expertise technique full-stack</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="text-green-500 mr-3" size={20} />
                      <span className="text-gray-600">Disponible pour stage UX/UI</span>
                    </li>
                  </ul>
                </div>
                
                <Card className="p-6">
                  <div className="flex items-center mb-4">
                    <Mail className="text-primary mr-3" size={20} />
                    <div>
                      <h4 className="font-bold">Email</h4>
                      <p className="text-gray-600">aitouhlalfarah20@gmail.com</p>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm mt-4">
                    Réponse garantie sous 24 heures
                  </p>
                </Card>
              </div>
            </div>
            
            {/* Right - Contact Form */}
            <Card className="p-8">
              <h3 className="text-2xl font-bold mb-6">Envoyez-moi un message</h3>
              
              {submitStatus === 'success' ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                  <CheckCircle className="text-green-500 mx-auto mb-4" size={48} />
                  <h4 className="text-xl font-bold mb-2">Message envoyé !</h4>
                  <p className="text-gray-600">Je vous répondrai dans les plus brefs délais.</p>
                  <button 
                    onClick={() => setSubmitStatus('')}
                    className="btn-primary mt-4"
                  >
                    Envoyer un nouveau message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nom complet
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                      placeholder="Votre nom"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                      placeholder="votre@email.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                      placeholder="Parlez-moi de votre projet..."
                    />
                  </div>
                  
                  {submitStatus === 'error' && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <p className="text-red-600 text-sm">
                        Une erreur est survenue. Veuillez réessayer ou m'envoyer un email directement.
                      </p>
                    </div>
                  )}
                  
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full"
                    icon={Send}
                  >
                    {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
                  </Button>
                  
                  <p className="text-gray-500 text-sm text-center">
                    En soumettant ce formulaire, vous acceptez que je vous contacte en réponse à votre message.
                  </p>
                </form>
              )}
            </Card>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;