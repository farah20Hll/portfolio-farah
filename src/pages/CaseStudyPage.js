import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Figma, Github, ExternalLink, ChevronRight, CheckCircle, Clock, Users, Target } from 'lucide-react';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import SectionTitle from '../components/UI/SectionTitle';
import { projects } from '../data/projects';

const CaseStudyPage = () => {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Projet non trouvé</h1>
          <Link to="/">
            <Button>Retour à l'accueil</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="container-custom py-12 md:py-20">
          <Link to="/" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-8 group">
            <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" size={20} />
            Retour au portfolio
          </Link>
          
          <div className="max-w-4xl">
            <span className="tag tag-primary mb-4">Étude de cas</span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{project.title}</h1>
            <p className="text-xl text-gray-600 mb-8">{project.description}</p>
            
            <div className="flex flex-wrap gap-4">
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Button icon="external-link">Code Source</Button>
              </a>
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" icon="external-link">Démo Live</Button>
                </a>
              )}
              <Button variant="ghost" icon={Figma}>Prototype Figma</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container-custom py-12">
        <div className="max-w-4xl mx-auto">
          {/* Project Info */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <Card className="p-6">
              <div className="flex items-center mb-3">
                <Clock className="text-primary mr-2" size={18} />
                <h3 className="font-medium">Année</h3>
              </div>
              <p className="text-gray-600">{project.year}</p>
            </Card>
            
            <Card className="p-6">
              <div className="flex items-center mb-3">
                <Users className="text-primary mr-2" size={18} />
                <h3 className="font-medium">Rôle</h3>
              </div>
              <p className="text-gray-600">{project.role}</p>
            </Card>
            
            <Card className="p-6">
              <div className="flex items-center mb-3">
                <Target className="text-primary mr-2" size={18} />
                <h3 className="font-medium">Catégorie</h3>
              </div>
              <p className="text-gray-600">{project.category}</p>
            </Card>
            
            <Card className="p-6">
              <h3 className="font-medium mb-3">Outils</h3>
              <div className="flex flex-wrap gap-1">
                {project.tools.slice(0, 3).map(tool => (
                  <span key={tool} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                    {tool}
                  </span>
                ))}
              </div>
            </Card>
          </div>

          {/* Problem & Solution */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="p-8">
              <h3 className="text-2xl font-bold mb-4 flex items-center">
                <span className="text-red-500 mr-3">●</span>
                Le Problème
              </h3>
              <p className="text-gray-600">{project.problem}</p>
            </Card>
            
            <Card className="p-8">
              <h3 className="text-2xl font-bold mb-4 flex items-center">
                <span className="text-green-500 mr-3">●</span>
                La Solution
              </h3>
              <p className="text-gray-600">{project.solution}</p>
            </Card>
          </div>

          {/* Process */}
          <SectionTitle title="Processus de Design" />
          
          <div className="grid md:grid-cols-5 gap-4 mb-12">
            {project.process.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-bold text-primary">{index + 1}</span>
                </div>
                <p className="text-sm text-gray-600">{step}</p>
              </div>
            ))}
          </div>

          {/* Features */}
          <SectionTitle title="Fonctionnalités Clés" />
          
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {project.features.map((feature, index) => (
              <div key={index} className="flex items-start">
                <CheckCircle className="text-green-500 mr-3 mt-1" size={20} />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>

          {/* Tools & Tags */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">Technologies Utilisées</h3>
              <div className="flex flex-wrap gap-2">
                {project.tools.map(tool => (
                  <span key={tool} className="tag tag-primary">{tool}</span>
                ))}
              </div>
            </Card>
            
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">Compétences Appliquées</h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="tag tag-secondary">{tag}</span>
                ))}
              </div>
            </Card>
          </div>

          {/* CTA */}
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Intéressé par ce projet ?</h3>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Je serais ravie de discuter de comment je pourrais appliquer cette approche à votre projet.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="mailto:aitouhlalfarah20@gmail.com">
                <Button icon="arrow-right">Discuter d'un projet</Button>
              </a>
              <Link to="/">
                <Button variant="outline">Voir d'autres projets</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyPage;