import React, { useState } from 'react';
import { Image as ImageIcon, Loader2, Download, Wand2 } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { generateAstroImage } from '../services/gemini';

export const GenerativeStudio = () => {
  const [prompt, setPrompt] = useState('');
  const [imageSize, setImageSize] = useState('1K');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await generateAstroImage(prompt, imageSize, aspectRatio);
      setResult(res);
    } catch (err: any) {
      setError(err.message || 'Ocurrió un error durante la generación.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent">
          Estudio Generativo
        </h1>
        <p className="text-slate-400">
          Crea impresionantes visualizaciones de eventos cósmicos, exoplanetas y galaxias usando IA.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <Card className="lg:col-span-4 border-slate-800 bg-slate-900/80">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Wand2 className="h-5 w-5 text-pink-400" />
              Configuración
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleGenerate} className="space-y-6">
              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-300">Descripción (Prompt)</label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Un holograma de neón de un gato conduciendo a toda velocidad a través de una nebulosa..."
                  className="w-full h-32 rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none"
                />
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-300">Tamaño de Imagen</label>
                <select
                  value={imageSize}
                  onChange={(e) => setImageSize(e.target.value)}
                  className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-pink-500"
                >
                  <option value="1K">1K</option>
                  <option value="2K">2K</option>
                  <option value="4K">4K</option>
                </select>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-300">Relación de Aspecto</label>
                <select
                  value={aspectRatio}
                  onChange={(e) => setAspectRatio(e.target.value)}
                  className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-pink-500"
                >
                  <option value="1:1">1:1</option>
                  <option value="3:4">3:4</option>
                  <option value="4:3">4:3</option>
                  <option value="9:16">9:16</option>
                  <option value="16:9">16:9</option>
                </select>
              </div>

              <Button type="submit" className="w-full bg-pink-600 hover:bg-pink-700" disabled={isLoading || !prompt.trim()}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generando...
                  </>
                ) : (
                  'Generar'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-8 border-slate-800 bg-slate-900/50 flex flex-col min-h-[500px]">
          <CardContent className="p-6 flex-1 flex flex-col items-center justify-center relative">
            {isLoading ? (
              <div className="text-center space-y-4">
                <Loader2 className="h-12 w-12 animate-spin text-pink-500 mx-auto" />
                <p className="text-slate-400">
                  Sintetizando imagen...
                </p>
              </div>
            ) : error ? (
              <div className="p-4 bg-red-900/50 border border-red-500 rounded-lg text-red-200 w-full">
                {error}
              </div>
            ) : result ? (
              <div className="w-full h-full flex flex-col items-center justify-center gap-4">
                <img src={result} alt="Generated" className="max-w-full max-h-[600px] rounded-lg shadow-2xl border border-slate-800" />
                <a
                  href={result}
                  download={`astro-image-${Date.now()}.png`}
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-slate-800 text-white hover:bg-slate-700 h-10 px-4 py-2 mt-4"
                >
                  <Download className="mr-2 h-4 w-4" /> Descargar
                </a>
              </div>
            ) : (
              <div className="text-center text-slate-500 space-y-4">
                <Wand2 className="h-16 w-16 mx-auto opacity-20" />
                <p>Tu imagen generada aparecerá aquí.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
