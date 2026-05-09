import { motion } from "motion/react";
import Header from "./components/Header";
import TreeCard from "./components/TreeCard";
import TreeFacts from "./components/TreeFacts";
import { TREES_DATA } from "./types";
import { ArrowDown, Instagram, Twitter, Facebook, Globe } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2000&auto=format&fit=crop" 
            alt="Majestic Forest" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-serif text-7xl md:text-9xl text-white mb-6 leading-tight">
              Respira <br />
              <span className="italic">Vida</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto mb-12 font-light">
              Descubre los secretos mejor guardados de los gigantes que sostienen nuestro mundo. Una exploración profunda sobre la naturaleza.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href="#especies"
                className="px-10 py-5 bg-emerald-800 text-white rounded-full text-lg font-bold hover:bg-emerald-900 transition-all hover:scale-105 shadow-xl shadow-emerald-950/20"
              >
                Explorar Especies
              </a>
              <a 
                href="#ia"
                className="px-10 py-5 bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-full text-lg font-bold hover:bg-white/30 transition-all"
              >
                Preguntar a la IA
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest font-bold opacity-60">Sigue bajando</span>
          <ArrowDown size={20} />
        </motion.div>
      </section>

      {/* Grid Section */}
      <section id="especies" className="py-32 px-4 bg-[#f5f5f0]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-emerald-800 font-bold uppercase tracking-widest text-xs mb-4 block">Catálogo Botánico</span>
              <h2 className="font-serif text-5xl md:text-7xl text-gray-900 mb-6">Gigantes de la Tierra</h2>
              <p className="text-gray-600 text-lg">
                Cada árbol cuenta una historia de miles de años. Desde la resistencia del roble hasta la majestuosidad de la secuoya.
              </p>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-2 border border-emerald-900/10 rounded-full text-sm font-medium hover:bg-emerald-900/5 transition-colors">Todos</button>
              <button className="px-6 py-2 border border-emerald-900/10 rounded-full text-sm font-medium hover:bg-emerald-900/5 transition-colors">Bosque Templado</button>
              <button className="px-6 py-2 border border-emerald-900/10 rounded-full text-sm font-medium hover:bg-emerald-900/5 transition-colors">Selva</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {TREES_DATA.map((tree) => (
              <TreeCard key={tree.id} tree={tree} />
            ))}
          </div>
        </div>
      </section>

      {/* IA Section */}
      <TreeFacts />

      {/* Quote / Atmosphere Section */}
      <section className="py-40 bg-[#f5f5f0] text-center px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            <h3 className="font-serif text-4xl md:text-6xl text-emerald-900 italic mb-8 leading-tight">
              "El que planta un árbol, planta una esperanza."
            </h3>
            <p className="text-emerald-800/60 uppercase tracking-widest font-bold text-sm">— Lucy Larcom</p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h4 className="font-serif text-3xl font-bold text-emerald-900 mb-6">Arbolandia</h4>
            <p className="text-gray-500 max-w-sm mb-8">
              Dedicados a difundir el conocimiento sobre los árboles y promover la reforestación global para un futuro más verde.
            </p>
            <div className="flex gap-6">
              <Instagram className="text-gray-400 hover:text-emerald-800 cursor-pointer transition-colors" />
              <Twitter className="text-gray-400 hover:text-emerald-800 cursor-pointer transition-colors" />
              <Facebook className="text-gray-400 hover:text-emerald-800 cursor-pointer transition-colors" />
              <Globe className="text-gray-400 hover:text-emerald-800 cursor-pointer transition-colors" />
            </div>
          </div>
          <div>
            <h5 className="font-bold text-gray-900 mb-6">Explora</h5>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-emerald-800 transition-colors">Especies</a></li>
              <li><a href="#" className="hover:text-emerald-800 transition-colors">Mapa de Bosques</a></li>
              <li><a href="#" className="hover:text-emerald-800 transition-colors">Guía de Plantación</a></li>
              <li><a href="#" className="hover:text-emerald-800 transition-colors">Blog Natural</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-gray-900 mb-6">Proyecto</h5>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-emerald-800 transition-colors">Nuestra Visión</a></li>
              <li><a href="#" className="hover:text-emerald-800 transition-colors">Contribuir</a></li>
              <li><a href="#" className="hover:text-emerald-800 transition-colors">Contacto</a></li>
              <li><a href="#" className="hover:text-emerald-800 transition-colors">Privacidad</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold uppercase tracking-widest text-gray-400">
          <p>© 2026 Arbolandia. Todos los derechos reservados.</p>
          <p>Creado en el nombre de la naturaleza.</p>
        </div>
      </footer>
    </div>
  );
}

