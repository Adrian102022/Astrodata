import React from 'react';
import { Link } from 'react-router-dom';
import { ImageIcon, Video, BrainCircuit, Sparkles } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';

export const AIHub = () => {
  const tools = [
    {
      title: 'Analizador de Imágenes',
      description: 'Sube imágenes de telescopios y obtén un análisis científico detallado de fenómenos cósmicos.',
      icon: ImageIcon,
      path: '/analyze',
      color: 'text-purple-400',
    },
    {
      title: 'Estudio Generativo',
      description: 'Crea impresionantes imágenes y videos astronómicos utilizando inteligencia artificial de última generación.',
      icon: Video,
      path: '/studio',
      color: 'text-pink-400',
    },
    {
      title: 'Mejora de Astrofotografías',
      description: 'Aumenta la resolución y mejora la calidad de tus astrofotografías a 4K con IA.',
      icon: Sparkles,
      path: '/enhance',
      color: 'text-emerald-400',
    },
    {
      title: 'Consulta Profunda',
      description: 'Haz preguntas complejas de astrofísica y obtén respuestas detalladas y razonadas.',
      icon: BrainCircuit,
      path: '/query',
      color: 'text-amber-400',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-12 py-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Herramientas de Inteligencia Artificial
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          Potencia tu exploración del universo con nuestras herramientas avanzadas de IA. Analiza, genera y descubre.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link key={tool.title} to={tool.path} className="group">
              <Card className="h-full transition-all duration-300 hover:border-indigo-500/50 hover:shadow-[0_0_30px_-5px_rgba(99,102,241,0.2)]">
                <CardHeader>
                  <div className={`mb-4 inline-flex p-3 rounded-lg bg-slate-800/50 ${tool.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="group-hover:text-indigo-400 transition-colors">{tool.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{tool.description}</CardDescription>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
