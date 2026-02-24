import React, { useState, useEffect, useRef } from 'react';
import { Search, Loader2, Download } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { MarkdownRenderer } from '../components/ui/MarkdownRenderer';
import { useAppContext } from '../context/AppContext';
import { searchAstronomicalObject } from '../services/gemini';

const SUGGESTIONS = [
  {
    name: 'Sistema Solar',
    image: 'https://picsum.photos/seed/solar/400/300?blur=2',
    description: 'Nuestro vecindario cósmico.'
  },
  {
    name: 'Galaxia de Andrómeda',
    image: 'https://picsum.photos/seed/andromeda/400/300?blur=2',
    description: 'La galaxia espiral más cercana.'
  },
  {
    name: 'Agujero Negro M87',
    image: 'https://picsum.photos/seed/m87/400/300?blur=2',
    description: 'El primer agujero negro fotografiado.'
  },
  {
    name: 'Nebulosa de Orión',
    image: 'https://picsum.photos/seed/orion/400/300?blur=2',
    description: 'Una guardería estelar masiva.'
  }
];

export const Catalog = () => {
  const { isExpertMode } = useAppContext();
  const [result, setResult] = useState<{ text: string; grounding?: any[] } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const predictiveSuggestions = [
    'Marte', 'Júpiter', 'Saturno', 'Andrómeda', 'Supernova', 'Agujero Negro', 
    'Vía Láctea', 'Nebulosa de Orión', 'TRAPPIST-1', 'Betelgeuse', 'Sirio',
    'Planetas', 'Estrellas', 'Galaxias', 'Nebulosas', 'Cúmulos Estelares'
  ].filter(s => s.toLowerCase().includes(query.toLowerCase()) && query.length > 0);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    setQuery(searchQuery);
    setShowSuggestions(false);
    setIsLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await searchAstronomicalObject(searchQuery, isExpertMode);
      setResult(res);
    } catch (err: any) {
      setError(err.message || 'Ocurrió un error al obtener los datos.');
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(query);
  };

  const extractCSV = (text: string) => {
    const match = text.match(/```csv\n([\s\S]*?)```/);
    return match ? match[1] : null;
  };

  const handleDownloadCSV = () => {
    if (!result) return;
    const csvData = extractCSV(result.text);
    if (!csvData) return;

    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `datos_${query.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const csvContent = result ? extractCSV(result.text) : null;

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Catálogo Astronómico</h1>
        <p className="text-slate-400">
          Busca planetas, estrellas, galaxias o cualquier objeto celeste.
          {isExpertMode ? ' (Modo Experto: Datos Técnicos y CSV)' : ' (Modo Básico: Para Principiantes)'}
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Main Content */}
        <div className="flex-1 space-y-8 w-full max-w-3xl mx-auto">
          <form onSubmit={onSubmit} className="flex gap-4 w-full">
            <div className="relative flex-1" ref={searchRef}>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
              <Input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="ej., Galaxia de Andrómeda, TRAPPIST-1, Júpiter..."
                className="pl-10 h-14 text-lg rounded-full"
              />
              
              {/* Predictive Suggestions */}
              {showSuggestions && predictiveSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl overflow-hidden z-50">
                  {predictiveSuggestions.map((suggestion, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-3 hover:bg-slate-700 cursor-pointer text-slate-200 flex items-center gap-3 transition-colors"
                      onClick={() => handleSearch(suggestion)}
                    >
                      <Search className="h-4 w-4 text-slate-400" />
                      {suggestion}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <Button type="submit" size="lg" className="h-14 px-8 rounded-full shrink-0" disabled={isLoading}>
              {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Buscar'}
            </Button>
          </form>

          {!result && !isLoading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
              {SUGGESTIONS.map((item) => (
                <Card 
                  key={item.name} 
                  className="cursor-pointer overflow-hidden group hover:border-indigo-500/50 transition-all p-0"
                  onClick={() => handleSearch(item.name)}
                >
                  <div className="h-32 relative overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg text-slate-200 group-hover:text-indigo-400 transition-colors">{item.name}</h3>
                    <p className="text-sm text-slate-400 mt-1">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {error && (
            <div className="p-4 bg-red-900/50 border border-red-500 rounded-lg text-red-200 text-center">
              {error}
            </div>
          )}

          {isLoading && (
            <div className="flex flex-col items-center justify-center py-12 space-y-4 text-slate-400">
              <Loader2 className="h-12 w-12 animate-spin text-indigo-500" />
              <p>Buscando en los confines del universo...</p>
            </div>
          )}

          {result && (
            <Card className="overflow-hidden border-indigo-500/30">
              <CardHeader className="bg-slate-900/80 border-b border-slate-800 flex flex-row items-center justify-between">
                <CardTitle className="text-2xl text-indigo-400">Resultados del Análisis</CardTitle>
                {isExpertMode && csvContent && (
                  <Button onClick={handleDownloadCSV} variant="outline" className="gap-2">
                    <Download className="h-4 w-4" />
                    Descargar CSV
                  </Button>
                )}
              </CardHeader>
              <CardContent className="p-6 md:p-8">
                <MarkdownRenderer content={result.text} />
                
                {result.grounding && result.grounding.length > 0 && (
                  <div className="mt-8 pt-6 border-t border-slate-800">
                    <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Fuentes y Referencias</h4>
                    <ul className="space-y-2">
                      {result.grounding.map((chunk: any, i: number) => {
                        if (chunk.web?.uri) {
                          return (
                            <li key={i}>
                              <a href={chunk.web.uri} target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline text-sm flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                                {chunk.web.title || chunk.web.uri}
                              </a>
                            </li>
                          );
                        }
                        return null;
                      })}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
