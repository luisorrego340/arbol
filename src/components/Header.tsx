import { motion } from "motion/react";
import { Trees, Search, Leaf, Info } from "lucide-react";
import { useState } from "react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#f5f5f0]/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-emerald-700 rounded-full flex items-center justify-center text-white">
            <Trees size={24} />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight text-emerald-900">Arbolandia</span>
        </motion.div>

        <nav className="hidden md:flex items-center gap-8 font-medium text-gray-600">
          <a href="#" className="hover:text-emerald-700 transition-colors">Inicio</a>
          <a href="#especies" className="hover:text-emerald-700 transition-colors">Especies</a>
          <a href="#ia" className="hover:text-emerald-700 transition-colors">Explora con IA</a>
          <a href="#ecosistema" className="hover:text-emerald-700 transition-colors">Ecosistema</a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="p-2 text-gray-500 hover:text-emerald-700 transition-colors">
            <Search size={20} />
          </button>
          <button className="hidden sm:block px-6 py-2 bg-emerald-800 text-white rounded-full font-medium hover:bg-emerald-900 transition-colors">
            Unirse
          </button>
        </div>
      </div>
    </header>
  );
}
