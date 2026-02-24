import React from 'react';
import { Link } from 'react-router-dom';
import { Search, BrainCircuit, ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Observatories } from './Observatories';

export const Home = () => {
  const features = [
    {
      title: 'Catálogo Interactivo',
      description: 'Explora planetas, estrellas y galaxias con datos en tiempo real de la NASA y SkyServer.',
      icon: Search,
      path: '/catalog',
      color: 'text-blue-400',
    },
    {
      title: 'Herramientas de IA',
      description: 'Analiza imágenes, genera contenido y haz consultas profundas sobre astrofísica.',
      icon: BrainCircuit,
      path: '/ai',
      color: 'text-purple-400',
    },
  ];

  return (
    <div className="space-y-24 py-8">
      <section className="text-center space-y-6 max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Explora el Cosmos
        </h1>
        <p className="text-xl text-slate-400 leading-relaxed">
          AstroData Hub es tu puerta de entrada al universo. Ya seas un principiante curioso o un astrofísico experimentado, descubre las maravillas del espacio a través de datos interactivos y herramientas avanzadas de IA.
        </p>
        <div className="flex justify-center gap-4 pt-4">
          <Link to="/catalog">
            <Button size="lg" className="rounded-full px-8">
              Comenzar a Explorar <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link to="/ai">
            <Button size="lg" variant="outline" className="rounded-full px-8">
              Herramientas de IA
            </Button>
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Link key={feature.title} to={feature.path} className="group">
              <Card className="h-full transition-all duration-300 hover:border-indigo-500/50 hover:shadow-[0_0_30px_-5px_rgba(99,102,241,0.2)]">
                <CardHeader>
                  <div className={`mb-4 inline-flex p-3 rounded-lg bg-slate-800/50 ${feature.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="group-hover:text-indigo-400 transition-colors">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </section>

      <section className="max-w-5xl mx-auto border-t border-slate-800 pt-16">
        <Observatories />
      </section>
    </div>
  );
};

