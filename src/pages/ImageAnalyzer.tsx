import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, Loader2, RefreshCw, BrainCircuit } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { MarkdownRenderer } from '../components/ui/MarkdownRenderer';
import { analyzeImage } from '../services/gemini';

export const ImageAnalyzer = () => {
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
    reader.onloadend = () => {
      setImage(reader.result as string);
      setResult(null);
      setError('');
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!image) return;

    setIsLoading(true);
    setError('');
    setResult(null);

    try {
      const base64Data = image.split(',')[1];
      const res = await analyzeImage(base64Data, mimeType, "Analyze this astronomical image in detail. Identify any visible objects, phenomena, or artifacts. Explain what is happening in the image from an astrophysical perspective.");
      setResult(res);
    } catch (err: any) {
      setError(err.message || 'Ocurrió un error al analizar la imagen.');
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
        <h1 className="text-4xl font-bold">Analizador de Imágenes</h1>
        <p className="text-slate-400">
          Sube una imagen de telescopio o astrofotografía para obtener un análisis científico detallado.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-dashed border-2 border-slate-700 bg-slate-900/50">
          <CardContent className="p-8 flex flex-col items-center justify-center min-h-[400px] text-center">
            {image ? (
              <div className="space-y-6 w-full">
                <div className="relative rounded-lg overflow-hidden border border-slate-800 bg-black/50 aspect-video flex items-center justify-center">
                  <img src={image} alt="Vista previa" className="max-h-full max-w-full object-contain" />
                </div>
                <div className="flex gap-4 justify-center">
                  <Button onClick={handleAnalyze} disabled={isLoading} className="flex-1">
                    {isLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <ImageIcon className="h-4 w-4 mr-2" />}
                    Analizar Imagen
                  </Button>
                  <Button variant="outline" onClick={reset} disabled={isLoading}>
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-6 w-full max-w-sm mx-auto">
                <div className="mx-auto w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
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
                <Button onClick={() => fileInputRef.current?.click()} variant="secondary" className="w-full">
                  Seleccionar Archivo
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-slate-900/80 border-slate-800 flex flex-col h-full">
          <CardHeader className="border-b border-slate-800">
            <CardTitle className="text-xl text-purple-400 flex items-center gap-2">
              <BrainCircuit className="h-5 w-5" />
              Resultados del Análisis
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 flex-1 overflow-y-auto min-h-[400px]">
            {isLoading ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-4">
                <Loader2 className="h-10 w-10 animate-spin text-purple-500" />
                <p>Analizando estructuras cósmicas...</p>
              </div>
            ) : error ? (
              <div className="p-4 bg-red-900/50 border border-red-500 rounded-lg text-red-200">
                {error}
              </div>
            ) : result ? (
              <MarkdownRenderer content={result} />
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-500">
                <p>Sube una imagen y haz clic en analizar para ver los resultados aquí.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
