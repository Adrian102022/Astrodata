import React, { useState, useEffect } from 'react';
import { MapPin, Loader2, Navigation } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { MarkdownRenderer } from '../components/ui/MarkdownRenderer';
import { findObservatories } from '../services/gemini';

export const Observatories = () => {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [result, setResult] = useState<{ text: string; grounding?: any[] } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLocate = () => {
    setIsLoading(true);
    setError('');
    
    if (!navigator.geolocation) {
      setError('Tu navegador no soporta geolocalización.');
      setIsLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        setLocation({ lat, lng });
        
        try {
          const res = await findObservatories(lat, lng);
          setResult(res);
        } catch (err: any) {
          setError(err.message || 'Error al buscar observatorios.');
        } finally {
          setIsLoading(false);
        }
      },
      (err) => {
        setError('No se pudo obtener tu ubicación. Por favor, permite el acceso a la ubicación.');
        setIsLoading(false);
      }
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-emerald-400">Buscador de Observatorios</h1>
        <p className="text-slate-400">
          Encuentra observatorios profesionales, planetarios y parques de cielo oscuro cerca de ti.
        </p>
      </div>

      <div className="flex justify-center">
        <Button onClick={handleLocate} disabled={isLoading} size="lg" className="bg-emerald-600 hover:bg-emerald-700 rounded-full px-8">
          {isLoading ? (
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          ) : (
            <Navigation className="mr-2 h-5 w-5" />
          )}
          Buscar Cerca de Mí
        </Button>
      </div>

      {error && (
        <div className="p-4 bg-red-900/50 border border-red-500 rounded-lg text-red-200 text-center">
          {error}
        </div>
      )}

      {result && (
        <Card className="border-emerald-500/30">
          <CardHeader className="bg-slate-900/80 border-b border-slate-800">
            <CardTitle className="text-2xl text-emerald-400 flex items-center gap-2">
              <MapPin className="h-6 w-6" /> Lugares Cercanos
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 md:p-8">
            <MarkdownRenderer content={result.text} />
            
            {result.grounding && result.grounding.length > 0 && (
              <div className="mt-8 pt-6 border-t border-slate-800">
                <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Enlaces al Mapa</h4>
                <ul className="space-y-3">
                  {result.grounding.map((chunk: any, i: number) => {
                    if (chunk.maps?.uri) {
                      return (
                        <li key={i}>
                          <a href={chunk.maps.uri} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline text-sm flex items-start gap-3 p-3 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 transition-colors">
                            <MapPin className="h-5 w-5 shrink-0 mt-0.5" />
                            <div>
                              <div className="font-medium">{chunk.maps.title || 'Ver en Google Maps'}</div>
                              {chunk.maps.placeAnswerSources?.reviewSnippets?.[0] && (
                                <div className="text-slate-400 text-xs mt-1 italic">"{chunk.maps.placeAnswerSources.reviewSnippets[0]}"</div>
                              )}
                            </div>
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
  );
};
