
import React, { useState, useMemo } from 'react';
import Card from '../components/ui/Card';
import { type CaseStudy } from '../types';

const ALL_CASES: CaseStudy[] = [
  { id: 1, title: "Redução de Custo Logístico para Rede de Restaurantes", kpi: "−18% no custo logístico", sector: "Restaurantes Japoneses", solution: "Importação", testimonial: "A ABN8 otimizou toda nossa cadeia de importação, o que foi crucial para mantermos a competitividade.", client: "CEO, Grupo Suki" },
  { id: 2, title: "Lançamento de Marca Própria de Azeites", kpi: "+40% de margem bruta", sector: "Empórios e Supermercados", solution: "Private Label", testimonial: "O processo de ponta a ponta foi transparente e ágil. O produto é um sucesso de vendas.", client: "Diretor, Emporium Delicatessen" },
  { id: 3, title: "Expansão para o Mercado Europeu", kpi: "Acesso a 3 novos países", sector: "Distribuidores de Vestuário", solution: "Exportação", testimonial: "Sem a ABN8, a complexidade da exportação seria uma barreira intransponível para nós.", client: "Fundadora, Moda Brasil" },
  { id: 4, title: "Curadoria de Vinhos para Hotelaria de Luxo", kpi: "+25% em vendas de vinhos", sector: "Hotéis 5★", solution: "Bebidas B2B", testimonial: "A seleção de vinhos da ABN8 elevou o padrão da nossa adega e a satisfação dos hóspedes.", client: "Gerente A&B, Palace Hotel" },
  { id: 5, title: "Otimização Fiscal na Importação de Saquês", kpi: "−12% em impostos", sector: "Restaurantes Japoneses", solution: "Importação", testimonial: "O planejamento tributário da ABN8 fez toda a diferença no nosso resultado final.", client: "Sócio, Izakaya Nobu" },
  { id: 6, title: "Sourcing de Tecidos na Ásia", kpi: "Redução de 32 dias no lead time", sector: "Distribuidores de Vestuário", solution: "Importação", testimonial: "Encontrar os fornecedores certos na Ásia parecia impossível até conhecermos a ABN8.", client: "Head de Produto, UrbanWear" },
];

const CasesPage: React.FC = () => {
  const [filterSector, setFilterSector] = useState('Todos');
  const [filterSolution, setFilterSolution] = useState('Todas');

  const sectors = ['Todos', ...new Set(ALL_CASES.map(c => c.sector))];
  const solutions = ['Todas', ...new Set(ALL_CASES.map(c => c.solution))];

  const filteredCases = useMemo(() => {
    return ALL_CASES.filter(c => 
      (filterSector === 'Todos' || c.sector === filterSector) &&
      (filterSolution === 'Todas' || c.solution === filterSolution)
    );
  }, [filterSector, filterSolution]);

  const selectClasses = "bg-card border border-stroke rounded-md px-4 py-2 text-text focus:ring-accent focus:border-accent";

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-text">Cases de Impacto</h1>
        <p className="mt-4 text-lg text-muted">
          Resultados reais que demonstram como nossas soluções transformam negócios.
        </p>
      </div>

      <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
        <div>
          <label htmlFor="sector-filter" className="sr-only">Filtrar por setor</label>
          <select id="sector-filter" value={filterSector} onChange={e => setFilterSector(e.target.value)} className={selectClasses}>
            {sectors.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="solution-filter" className="sr-only">Filtrar por solução</label>
          <select id="solution-filter" value={filterSolution} onChange={e => setFilterSolution(e.target.value)} className={selectClasses}>
            {solutions.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCases.map(c => (
          <Card key={c.id} className="flex flex-col">
            <div className="flex-grow">
              <span className="inline-block bg-accent/20 text-accent text-xs font-semibold px-2 py-1 rounded-full">{c.kpi}</span>
              <h3 className="mt-4 text-xl font-semibold">{c.title}</h3>
              <blockquote className="mt-4 border-l-4 border-stroke pl-4 text-muted italic">
                <p>"{c.testimonial}"</p>
              </blockquote>
            </div>
            <footer className="mt-4 pt-4 border-t border-stroke text-sm font-semibold text-text">
              {c.client}
            </footer>
          </Card>
        ))}
        {filteredCases.length === 0 && (
          <p className="md:col-span-2 lg:col-span-3 text-center text-muted">Nenhum case encontrado com os filtros selecionados.</p>
        )}
      </div>
    </div>
  );
};

export default CasesPage;
