
import React from 'react';
import Accordion from '../components/ui/Accordion';
import Button from '../components/ui/Button';
import { trackCTA } from '../services/analyticsService';

const solutions = [
  {
    title: "Importação sob medida",
    content: "Nossa solução de importação é desenhada para reduzir custos e complexidade. Cuidamos de tudo: busca de fornecedores, negociação, logística internacional, desembaraço aduaneiro e entrega. Tenha visibilidade total do processo e foque no seu core business."
  },
  {
    title: "Exportação",
    content: "Expandir para novos mercados pode ser um desafio. Com nossa expertise, seu produto chega ao comprador internacional com segurança e competitividade. Realizamos prospecção de mercados, adequação de embalagens e toda a documentação necessária."
  },
  {
    title: "Bebidas B2B (on-trade/off-trade)",
    content: "Oferecemos um portfólio exclusivo de vinhos, destilados e cervejas para restaurantes, hotéis, empórios e supermercados. Nossa curadoria foca em produtos com ótima relação qualidade-preço, garantindo margens atrativas para o seu negócio."
  },
  {
    title: "Desenvolvimento de produtos/Private Label",
    content: "Transforme sua ideia em um produto de sucesso. Gerenciamos todo o processo de desenvolvimento de marcas próprias, desde a concepção e busca por fabricantes globais até o design de embalagem e a logística de importação."
  },
  {
    title: "Logística + Planejamento tributário",
    content: "Nossa inteligência logística e tributária é o motor para a eficiência das suas operações. Otimizamos rotas, consolidamos cargas e utilizamos os regimes fiscais mais vantajosos para garantir o menor custo e o menor tempo de trânsito."
  }
];

const SolutionsPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-text">Nossas Soluções</h1>
        <p className="mt-4 text-lg text-muted">
          Serviços integrados para simplificar o comércio exterior e impulsionar o seu negócio.
        </p>
      </div>
      
      <div className="mt-16">
        <Accordion items={solutions} />
      </div>
      
      <div className="mt-20 text-center bg-card p-10 rounded-lg">
        <h2 className="text-2xl md:text-3xl font-bold">Pronto para otimizar suas operações?</h2>
        <p className="mt-4 text-muted max-w-2xl mx-auto">Agende uma consultoria gratuita de 20 minutos com um de nossos especialistas e descubra como podemos ajudar sua empresa a crescer.</p>
        <div className="mt-8">
            <Button href="/contato" variant="primary" onClick={() => trackCTA('solutions_consulting_cta', {})}>
                Agendar Consultoria
            </Button>
        </div>
      </div>
    </div>
  );
};

export default SolutionsPage;
