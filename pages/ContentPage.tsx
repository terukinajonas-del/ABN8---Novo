
import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Accordion from '../components/ui/Accordion';

const articles = [
    { title: "5 Erros Comuns na Importação de Bebidas e Como Evitá-los", category: "Importação", date: "15 de Julho, 2024" },
    { title: "Como o Planejamento Tributário Pode Salvar Sua Margem", category: "Finanças", date: "02 de Julho, 2024" },
    { title: "Tendências do Mercado de Vinhos para 2025", category: "Bebidas B2B", date: "21 de Junho, 2024" },
    { title: "Private Label: O Guia Definitivo Para Criar Sua Marca", category: "Private Label", date: "10 de Junho, 2024" }
];

const faqs = [
    { title: "Qual o tempo médio de um processo de importação?", content: "O tempo varia muito dependendo do produto e país de origem, mas em média, um processo completo leva de 60 a 90 dias, desde o pedido até a entrega no seu CD." },
    { title: "Quais são os custos envolvidos na importação?", content: "Os custos incluem o valor do produto, frete internacional, seguro, impostos (II, IPI, PIS, COFINS, ICMS), taxas portuárias e honorários do despachante. Nós fornecemos uma planilha detalhada com todos os custos." },
    { title: "Eu preciso ter RADAR para importar com a ABN8?", content: "Não necessariamente. Oferecemos a modalidade de 'Importação por Conta e Ordem', onde utilizamos nosso próprio RADAR para realizar a operação para você, simplificando o processo." }
];

const ContentPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredArticles = articles.filter(article =>
    article.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-24">
      <section>
        <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-text">Insights & Conteúdos</h1>
            <p className="mt-4 text-lg text-muted">
                Conhecimento prático para otimizar suas operações de comércio exterior.
            </p>
        </div>
        <div className="mt-8 max-w-lg mx-auto">
          <input
            type="search"
            placeholder="Buscar artigos..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-card border border-stroke rounded-md px-4 py-3 text-text focus:ring-accent focus:border-accent"
          />
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredArticles.map((article, index) => (
            <Card key={index}>
              <p className="text-sm text-accent font-semibold">{article.category}</p>
              <h2 className="mt-2 text-xl font-bold text-text">{article.title}</h2>
              <p className="mt-4 text-sm text-muted">{article.date}</p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text">Perguntas Frequentes (FAQ)</h2>
            <p className="mt-4 text-lg text-muted">
                Respostas rápidas para as suas dúvidas mais comuns.
            </p>
        </div>
        <div className="mt-12">
            <Accordion items={faqs} />
        </div>
      </section>
    </div>
  );
};

export default ContentPage;
