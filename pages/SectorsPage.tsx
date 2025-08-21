
import React from 'react';
import Card from '../components/ui/Card';
import { type Sector } from '../types';

const SECTORS: Sector[] = [
  { name: 'Restaurantes Japoneses', description: 'Soluções completas, desde a importação de insumos e bebidas exclusivas até o fornecimento de materiais de PDV, ajudando a criar uma experiência autêntica e rentável.', image: 'https://picsum.photos/seed/japan/800/600' },
  { name: 'Hotéis 5★', description: 'Curadoria de amenities, enxovais e um portfólio de bebidas premium que elevam a experiência do hóspede e reforçam o posicionamento de luxo do seu hotel.', image: 'https://picsum.photos/seed/hotel/800/600' },
  { name: 'Empórios e Supermercados', description: 'Estratégias de importação para produtos de marca própria e curadoria de itens de alto valor agregado que diferenciam suas gôndolas e aumentam a margem.', image: 'https://picsum.photos/seed/market/800/600' },
  { name: 'Distribuidores de Vestuário', description: 'Sourcing global de tecidos, aviamentos e produtos acabados, com logística integrada que garante agilidade e competitividade para suas coleções.', image: 'https://picsum.photos/seed/fashion/800/600' },
];

const SectorsPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-text">Setores Atendidos</h1>
        <p className="mt-4 text-lg text-muted">
          Entendemos as dores e oportunidades de cada mercado, entregando soluções que geram impacto real.
        </p>
      </div>

      <div className="mt-16 space-y-16">
        {SECTORS.map((sector, index) => (
          <div key={sector.name} className={`grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center ${index % 2 !== 0 ? 'lg:grid-flow-row-dense lg:grid-cols-2' : ''}`}>
            <div className={`aspect-w-4 aspect-h-3 rounded-lg overflow-hidden ${index % 2 !== 0 ? 'lg:col-start-2' : ''}`}>
              <img src={sector.image} alt={sector.name} className="w-full h-full object-cover" />
            </div>
            <div className={`${index % 2 !== 0 ? 'lg:col-start-1' : ''}`}>
              <h2 className="text-3xl font-bold text-accent">{sector.name}</h2>
              <p className="mt-4 text-lg text-muted">{sector.description}</p>
              <ul className="mt-6 space-y-2">
                <li className="flex items-center"><span className="text-accent mr-2">&#10003;</span> Dor Comum do Setor</li>
                <li className="flex items-center"><span className="text-accent mr-2">&#10003;</span> Nossa Solução Específica</li>
                <li className="flex items-center"><span className="text-accent mr-2">&#10003;</span> Portfólio Sugerido</li>
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SectorsPage;
