import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Send, Loader2, RefreshCw } from "lucide-react";
import { GoogleGenAI } from "@google/genai";

export default function TreeFacts() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const askGemini = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResponse(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `Actúa como un experto botánico. Responde de forma clara y fascinante en español sobre la siguiente consulta de árboles: ${query}. Mantén la respuesta concisa (máximo 150 palabras) y educativa.`;
      
      const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });

      setResponse(result.text || "No pude encontrar información en este momento.");
    } catch (error) {
      console.error("Error calling Gemini:", error);
      setResponse("Hubo un error al conectar con la sabiduría de los árboles. Por favor, intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ia" className="py-24 bg-emerald-950 text-white overflow-hidden relative">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-800/20 rounded-full blur-3xl -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-800/20 rounded-full blur-3xl -ml-48 -mb-48" />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-emerald-800/50 border border-emerald-700 text-emerald-200 text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Sparkles size={14} />
            Sabiduría Impulsada por IA
          </motion.div>
          <h2 className="font-serif text-5xl mb-4">Pregunta a la Naturaleza</h2>
          <p className="text-emerald-200/70 max-w-xl mx-auto">
            ¿Tienes curiosidad sobre una especie específica o cómo cuidar un árbol? 
            Nuestra IA botánica está aquí para resolver tus dudas.
          </p>
        </div>

        <div className="relative max-w-2xl mx-auto">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && askGemini()}
            placeholder="Ej: ¿Qué árbol vive más años? o ¿Cómo cuidar un Bonsái?"
            className="w-full bg-white/10 border border-white/20 rounded-2xl py-6 px-8 pr-20 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all placeholder:text-white/40 text-xl"
          />
          <button
            onClick={askGemini}
            disabled={loading}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-emerald-600 hover:bg-emerald-500 rounded-xl flex items-center justify-center transition-colors disabled:opacity-50"
          >
            {loading ? <Loader2 size={24} className="animate-spin" /> : <Send size={24} />}
          </button>
        </div>

        <AnimatePresence mode="wait">
          {response && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-12 p-8 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-emerald-600 rounded-full flex-shrink-0 flex items-center justify-center">
                  <Leaf size={20} />
                </div>
                <div>
                  <h4 className="text-emerald-400 font-bold uppercase text-xs tracking-widest mb-2">Respuesta botánica</h4>
                  <div className="prose prose-invert prose-emerald max-w-none text-emerald-50/90 leading-relaxed">
                    {response}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-12 flex justify-center gap-6 text-sm text-emerald-400/60 font-medium">
          <span className="cursor-pointer hover:text-emerald-300 transition-colors" onClick={() => setQuery("¿Por qué las hojas cambian de color?")}>#HojasOtoñales</span>
          <span className="cursor-pointer hover:text-emerald-300 transition-colors" onClick={() => setQuery("Árboles más antiguos del mundo")}>#HistoriaNatural</span>
          <span className="cursor-pointer hover:text-emerald-300 transition-colors" onClick={() => setQuery("Beneficios de plantar árboles")}>#Ecología</span>
        </div>
      </div>
    </section>
  );
}
