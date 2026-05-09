import { motion } from "motion/react";
import { Tree } from "../types";
import { Leaf, Info } from "lucide-react";

interface TreeCardProps {
  tree: Tree;
}

export default function TreeCard({ tree }: TreeCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={tree.imageUrl} 
          alt={tree.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-4 py-1 rounded-full text-xs font-semibold text-white uppercase tracking-wider ${tree.color} shadow-lg`}>
            {tree.origin}
          </span>
        </div>
      </div>
      <div className="p-8">
        <h3 className="font-serif text-3xl mb-1 text-gray-900 leading-tight">{tree.name}</h3>
        <p className="font-sans italic text-emerald-700 text-sm mb-4">{tree.scientificName}</p>
        <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
          {tree.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {tree.characteristics.map(char => (
            <span key={char} className="px-3 py-1 bg-gray-50 text-gray-500 text-[10px] uppercase font-bold tracking-widest rounded-md border border-gray-100">
              {char}
            </span>
          ))}
        </div>

        <button className="w-full flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-2xl text-gray-700 font-semibold hover:bg-emerald-800 hover:text-white hover:border-emerald-800 transition-all group-hover:bg-emerald-800 group-hover:text-white group-hover:border-emerald-800">
          <Info size={18} />
          Saber más
        </button>
      </div>
    </motion.div>
  );
}
