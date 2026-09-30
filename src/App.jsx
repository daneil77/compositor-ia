import React, { useState } from 'react';
import { Music, Sparkles, Search, FileText } from 'lucide-react';

export default function CompositorIA() {
  const [compositor, setCompositor] = useState('');
  const [tema, setTema] = useState('');
  const [loading, setLoading] = useState(false);
  const [analizando, setAnalizando] = useState(false);
  const [letra, setLetra] = useState('');
  const [analisis, setAnalisis] = useState('');

  const compositores = [
    { id: 'manuel_alejandro', nombre: 'Manuel Alejandro' },
    { id: 'rafael_perez_botija', nombre: 'Rafael Pérez Botija' },
    { id: 'jose_luis_perales', nombre: 'José Luis Perales' },
    { id: 'juan_carlos_calderon', nombre: 'Juan Carlos Calderón' },
    { id: 'luis_gomez_escolar', nombre: 'Luis Gómez Escolar' }
  ];

  const analizarEstilo = async () => {
    if (!compositor) {
      alert('Por favor selecciona un compositor');
      return;
    }

    setAnalizando(true);
    setAnalisis('');

    try {
      const compositorNombre = compositores.find(c => c.id === compositor)?.nombre;
      
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY || "",
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          tools: [{
            type: "web_search_20250305",
            name: "web_search"
          }],
          messages: [
            {
              role: "user",
              content: `Busca información sobre el estilo compositivo de ${compositorNombre}, compositor español. Necesito conocer:
- Sus características líricas principales
- Temas recurrentes en sus composiciones
- Estructura típica de sus canciones
- Recursos poéticos que utiliza
- Tipo de vocabulario y registro lingüístico

NO reproduzcas letras completas ni fragmentos exactos de canciones. Solo analiza su ESTILO compositivo.`
            }
          ]
        })
      });

      const data = await response.json();
      let textoCompleto = '';
      
      if (data.content) {
        for (const item of data.content) {
          if (item.type === 'text') {
            textoCompleto += item.text + '\n';
          }
        }
      }

      setAnalisis(textoCompleto || 'No se pudo obtener información del compositor.');
    } catch (error) {
      console.error('Error:', error);
      setAnalisis('Error al analizar el estilo del compositor.');
    } finally {
      setAnalizando(false);
    }
  };

  const componerCancion = async () => {
    if (!compositor || !tema) {
      alert('Por favor selecciona un compositor y escribe un tema');
      return;
    }

    if (!analisis) {
      alert('Primero analiza el estilo del compositor');
      return;
    }

    setLoading(true);
    setLetra('');

    try {
      const compositorNombre = compositores.find(c => c.id === compositor)?.nombre;
      
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY || "",
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [
            {
              role: "user",
              content: `Basándote en este análisis del estilo de ${compositorNombre}:

${analisis}

Compón una letra ORIGINAL sobre el tema: "${tema}"

IMPORTANTE:
- Crea una composición 100% ORIGINAL, no reproduzcas ni adaptes canciones existentes
- Emula el ESTILO característico del compositor según el análisis
- Usa la estructura, recursos líricos y temáticas típicas de su estilo
- Incluye estrofas, estribillo y puente si es apropiado
- Marca claramente las secciones (Estrofa 1, Estribillo, etc.)

La letra debe ser completamente nueva pero capturar la esencia del estilo compositivo.`
            }
          ]
        })
      });

      const data = await response.json();
      let textoCompleto = '';
      
      if (data.content) {
        for (const item of data.content) {
          if (item.type === 'text') {
            textoCompleto += item.text;
          }
        }
      }

      setLetra(textoCompleto || 'No se pudo generar la composición.');
    } catch (error) {
      console.error('Error:', error);
      setLetra('Error al componer la canción.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Music className="w-12 h-12 text-yellow-300" />
            <h1 className="text-4xl font-bold text-white">Compositor IA</h1>
            <Sparkles className="w-12 h-12 text-yellow-300" />
          </div>
          <p className="text-purple-200 text-lg">
            Crea letras originales al estilo de los grandes compositores españoles
          </p>
        </div>

        {/* Controles */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 mb-6 border border-white/20">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white font-semibold mb-2">
                Compositor
              </label>
              <select
                value={compositor}
                onChange={(e) => setCompositor(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              >
                <option value="">Selecciona un compositor...</option>
                {compositores.map(c => (
                  <option key={c.id} value={c.id} className="bg-purple-900">
                    {c.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">
                Tema de la canción
              </label>
              <input
                type="text"
                value={tema}
                onChange={(e) => setTema(e.target.value)}
                placeholder="Ej: amor perdido, nostalgia, esperanza..."
                className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-purple-200 border border-white/30 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <button
              onClick={analizarEstilo}
              disabled={analizando || !compositor}
              className="flex-1 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-500 text-white font-semibold py-3 px-6 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Search className="w-5 h-5" />
              {analizando ? 'Analizando estilo...' : 'Analizar Estilo'}
            </button>

            <button
              onClick={componerCancion}
              disabled={loading || !compositor || !tema || !analisis}
              className="flex-1 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 disabled:from-gray-500 disabled:to-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              {loading ? 'Componiendo...' : 'Componer Canción'}
            </button>
          </div>
        </div>

        {/* Resultados */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Análisis del estilo */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-6 h-6 text-blue-300" />
              <h2 className="text-2xl font-bold text-white">Análisis del Estilo</h2>
            </div>
            {analisis ? (
              <div className="bg-white/5 rounded-lg p-4 max-h-96 overflow-y-auto">
                <p className="text-purple-100 whitespace-pre-wrap leading-relaxed">
                  {analisis}
                </p>
              </div>
            ) : (
              <div className="text-center py-12 text-purple-300">
                <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Selecciona un compositor y analiza su estilo</p>
              </div>
            )}
          </div>

          {/* Letra compuesta */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center gap-2 mb-4">
              <Music className="w-6 h-6 text-yellow-300" />
              <h2 className="text-2xl font-bold text-white">Letra Original</h2>
            </div>
            {letra ? (
              <div className="bg-white/5 rounded-lg p-4 max-h-96 overflow-y-auto">
                <p className="text-white whitespace-pre-wrap leading-relaxed font-serif text-lg">
                  {letra}
                </p>
              </div>
            ) : (
              <div className="text-center py-12 text-purple-300">
                <Music className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>La letra compuesta aparecerá aquí</p>
              </div>
            )}
          </div>
        </div>

        {/* Nota informativa */}
        <div className="mt-6 bg-yellow-500/20 border border-yellow-400/50 rounded-lg p-4">
          <p className="text-yellow-100 text-sm">
            <strong>Nota:</strong> Esta aplicación crea composiciones 100% originales inspiradas en el estilo 
            de los compositores seleccionados. No reproduce ni adapta canciones existentes, sino que emula 
            las características líricas y compositivas de cada autor.
          </p>
        </div>
      </div>
    </div>
  );
}
