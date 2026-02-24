import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, Loader2, RefreshCw, Sparkles, Download } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { enhanceAstrophotography } from '../services/gemini';

export const PhotoEnhancer = () => {
  const [image, setImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Por favor sube un archivo de imagen.');
      return;
    }

    setMimeType(file.type);
    const reader = new FileReader();
    reader.onload = (e) => {
      setImage(e.target?.result as string);
      setResult(null);
      setError('');
    };
    reader.readAsDataURL(file);
  };

  const handleEnhance = async () => {
    if (!image) return;
    setIsLoading(true);
    setError('');

    try {
      const base64Data = image.split(',')[1];
      const res = await enhanceAstrophotography(base64Data, mimeType);
      setResult(res);
    } catch (err: any) {
      setError(err.message || 'Ocurrió un error al mejorar la imagen.');
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
    setError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
          Mejora de Astrofotografías
        </h1>
        <p className="text-slate-400">
          Sube tus astrofotografías y deja que la IA las mejore a resolución 4K, optimizando nitidez, detalles y colores.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-slate-800 bg-slate-900/80">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <ImageIcon className="h-5 w-5 text-emerald-400" />
              Imagen Original
            </CardTitle>
          </CardHeader>
          <CardContent>
            {image ? (
              <div className="space-y-6 w-full">
                <div className="relative rounded-lg overflow-hidden border border-slate-800 bg-black/50 aspect-video flex items-center justify-center">
                  <img src={image} alt="Vista previa" className="max-h-full max-w-full object-contain" />
                </div>
                <div className="flex gap-4 justify-center">
                  <Button onClick={handleEnhance} disabled={isLoading} className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                    {isLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="h-4 w-4 mr-2" />}
                    Mejorar a 4K
                  </Button>
                  <Button variant="outline" onClick={reset} disabled={isLoading}>
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ) : (
              <div 
                className="border-2 border-dashed border-slate-700 rounded-xl p-12 text-center hover:border-emerald-500/50 hover:bg-slate-800/50 transition-all cursor-pointer flex flex-col items-center justify-center gap-4 min-h-[300px]"
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="p-4 bg-slate-800 rounded-full text-emerald-400">
                  <Upload className="h-10 w-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-medium text-slate-200">Subir una Imagen</h3>
                  <p className="text-sm text-slate-500">Arrastra y suelta o haz clic para seleccionar</p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                />
                <Button variant="secondary" className="w-full mt-4">
                  Seleccionar Archivo
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-slate-800 bg-slate-900/50 flex flex-col">
          <CardHeader className="border-b border-slate-800">
            <CardTitle className="text-xl text-cyan-400 flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              Imagen Mejorada
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 flex-1 flex flex-col items-center justify-center relative min-h-[300px]">
            {isLoading ? (
              <div className="text-center space-y-4">
                <Loader2 className="h-12 w-12 animate-spin text-cyan-500 mx-auto" />
                <p className="text-slate-400">Optimizando nitidez y detalles a 4K...</p>
              </div>
            ) : error ? (
              <div className="p-4 bg-red-900/50 border border-red-500 rounded-lg text-red-200 w-full">
                {error}
              </div>
            ) : result ? (
              <div className="w-full h-full flex flex-col items-center justify-center gap-4">
                <img src={result} alt="Mejorada" className="max-w-full max-h-[400px] rounded-lg shadow-2xl border border-slate-800" />
                <a
                  href={result}
                  download={`astro-mejorada-${Date.now()}.png`}
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-slate-800 text-white hover:bg-slate-700 h-10 px-4 py-2 mt-4"
                >
                  <Download className="mr-2 h-4 w-4" /> Descargar 4K
                </a>
              </div>
            ) : (
              <div className="text-center text-slate-500 space-y-4">
                <Sparkles className="h-16 w-16 mx-auto opacity-20" />
                <p>Sube una imagen y haz clic en mejorar para ver el resultado aquí.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
