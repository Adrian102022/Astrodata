import React, { useState } from 'react';
import { BrainCircuit, Loader2, Send } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { MarkdownRenderer } from '../components/ui/MarkdownRenderer';
import { complexAnalysis } from '../services/gemini';

export const DeepQuery = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleQuery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await complexAnalysis(query);
      setResult(res);
    } catch (err: any) {
      setError(err.message || 'Ocurrió un error al procesar tu consulta.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-amber-400 flex items-center justify-center gap-3">
          <BrainCircuit className="h-10 w-10" /> Consulta Profunda
        </h1>
        <p className="text-slate-400">
          Haz preguntas complejas de astrofísica. La IA utilizará razonamiento avanzado para proporcionar respuestas detalladas y científicas.
        </p>
      </div>

      <form onSubmit={handleQuery} className="flex flex-col gap-4">
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ej., Explica las implicaciones de los descubrimientos del Telescopio Espacial James Webb sobre la formación temprana de galaxias..."
          className="w-full h-40 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-base text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none shadow-inner"
        />
        <div className="flex justify-end">
          <Button type="submit" size="lg" className="bg-amber-600 hover:bg-amber-700 rounded-full px-8" disabled={isLoading || !query.trim()}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Pensando...
              </>
            ) : (
              <>
                <Send className="mr-2 h-5 w-5" />
                Analizar
              </>
            )}
          </Button>
        </div>
      </form>

      {error && (
        <div className="p-4 bg-red-900/50 border border-red-500 rounded-lg text-red-200">
          {error}
        </div>
      )}

      {result && (
        <Card className="border-amber-500/30 shadow-[0_0_40px_-10px_rgba(245,158,11,0.15)]">
          <CardHeader className="bg-slate-900/80 border-b border-slate-800">
            <CardTitle className="text-2xl text-amber-400 flex items-center gap-2">
              <BrainCircuit className="h-6 w-6" /> Análisis Completo
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 md:p-8">
            <MarkdownRenderer content={result} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
