export interface Tree {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  origin: string;
  characteristics: string[];
  imageUrl: string;
  color: string;
}

export const TREES_DATA: Tree[] = [
  {
    id: 'oak',
    name: 'Roble',
    scientificName: 'Quercus robur',
    description: 'Símbolo de fuerza y resistencia, el roble es conocido por su madera dura y su capacidad para vivir cientos de años.',
    origin: 'Europa y Asia Occidental',
    characteristics: ['Madera densa', 'Hojas lobuladas', 'Produce bellotas'],
    imageUrl: 'https://images.unsplash.com/photo-1544130335-1df4de52b591?q=80&w=1000&auto=format&fit=crop',
    color: 'bg-amber-800'
  },
  {
    id: 'pine',
    name: 'Pino',
    scientificName: 'Pinus sylvestris',
    description: 'Árboles de hoja perenne que dominan muchos paisajes del hemisferio norte, esenciales para la industria maderera y el ecosistema.',
    origin: 'Hemisferio Norte',
    characteristics: ['Hojas aciculares', 'Produce piñas', 'Resistente al frío'],
    imageUrl: 'https://images.unsplash.com/photo-1513415277900-a62401e19be4?q=80&w=1000&auto=format&fit=crop',
    color: 'bg-emerald-800'
  },
  {
    id: 'baobab',
    name: 'Baobab',
    scientificName: 'Adansonia',
    description: 'El "árbol de la vida", capaz de almacenar miles de litros de agua en su tronco para sobrevivir a las sequías africanas.',
    origin: 'África, Madagascar y Australia',
    characteristics: ['Tronco masivo', 'Longevidad extrema', 'Almacena agua'],
    imageUrl: 'https://images.unsplash.com/photo-1507034589631-9433c77045df?q=80&w=1000&auto=format&fit=crop',
    color: 'bg-orange-900'
  },
  {
    id: 'cherry',
    name: 'Cerezo',
    scientificName: 'Prunus avium',
    description: 'Famoso por su espectacular floración primaveral, especialmente valorado en la cultura japonesa como símbolo de renovación.',
    origin: 'Europa, Asia y África del Norte',
    characteristics: ['Flores rosadas', 'Fruto comestible', 'Madera rojiza'],
    imageUrl: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?q=80&w=1000&auto=format&fit=crop',
    color: 'bg-pink-400'
  },
  {
    id: 'sequoia',
    name: 'Secuoya',
    scientificName: 'Sequoiadendron giganteum',
    description: 'Los seres vivos más grandes del planeta por volumen, alcanzando alturas asombrosas y viviendo más de 3,000 años.',
    origin: 'California, Estados Unidos',
    characteristics: ['Altura gigante', 'Corteza gruesa', 'Resistente al fuego'],
    imageUrl: 'https://images.unsplash.com/photo-1444333509404-8399c8a4b620?q=80&w=1000&auto=format&fit=crop',
    color: 'bg-rose-950'
  },
  {
    id: 'willow',
    name: 'Sauce Llorón',
    scientificName: 'Salix babylonica',
    description: 'Distinguido por sus ramas largas y flexibles que caen hasta el suelo, creando un ambiente melancólico y sereno cerca del agua.',
    origin: 'Este de Asia',
    characteristics: ['Ramas colgantes', 'Crecimiento rápido', 'Amante del agua'],
    imageUrl: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=1000&auto=format&fit=crop',
    color: 'bg-green-600'
  }
];
