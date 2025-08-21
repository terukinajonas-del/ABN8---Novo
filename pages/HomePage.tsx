
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { trackCTA } from '../services/analyticsService';
import { BriefcaseIcon, GlobeIcon, PackageIcon, TagIcon, CheckCircleIcon } from '../components/ui/Icons';
import { type Sector } from '../types';

const SECTORS: Sector[] = [
  { name: 'Restaurantes Japoneses', description: 'Portfólio especializado em saquês, pisco e cervejas asiáticas.', image: 'https://picsum.photos/seed/japan/600/400' },
  { name: 'Hotéis 5★', description: 'Seleção premium de bebidas para atender os hóspedes mais exigentes.', image: 'https://picsum.photos/seed/hotel/600/400' },
  { name: 'Empórios e Supermercados', description: 'Soluções para off-trade com produtos de alto giro e margem.', image: 'https://picsum.photos/seed/market/600/400' },
  { name: 'Distribuidores de Vestuário', description: 'Logística e sourcing global para o setor da moda.', image: 'https://picsum.photos/seed/fashion/600/400' },
];

const HomePage: React.FC = () => {
  return (
    <div className="space-y-24 md:space-y-32">
      {/* Hero Section */}
      <section className="bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider">+10 anos de mercado • CD próprio em Guarulhos</p>
          <h1 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight text-text">
            Importação e exportação sob medida para empresas que querem crescer sem burocracia.
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted">
            Rede global de fornecedores, logística integrada e transparência de ponta a ponta.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/contato" variant="primary" onClick={() => trackCTA('hero_primary_cta', {})}>Solicitar proposta</Button>
            <Button href="/solucoes" variant="secondary" onClick={() => trackCTA('hero_secondary_cta', {})}>Ver soluções</Button>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card>
            <GlobeIcon className="w-10 h-10 text-accent mb-4" />
            <h3 className="text-xl font-semibold">Importação</h3>
            <p className="mt-2 text-muted">Acesso a fornecedores globais com segurança e custos otimizados.</p>
          </Card>
          <Card>
            <BriefcaseIcon className="w-10 h-10 text-accent mb-4" />
            <h3 className="text-xl font-semibold">Exportação</h3>
            <p className="mt-2 text-muted">Levamos seu produto ao mercado internacional com inteligência.</p>
          </Card>
          <Card>
            <PackageIcon className="w-10 h-10 text-accent mb-4" />
            <h3 className="text-xl font-semibold">Bebidas B2B</h3>
            <p className="mt-2 text-muted">Portfólio selecionado para on-trade e off-trade.</p>
          </Card>
          <Card>
            <TagIcon className="w-10 h-10 text-accent mb-4" />
            <h3 className="text-xl font-semibold">Private Label</h3>
            <p className="mt-2 text-muted">Desenvolvemos sua marca própria do zero.</p>
          </Card>
        </div>
      </section>
      
      {/* Differentiators Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold">Nossos Diferenciais</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted">
                Expertise e tecnologia para simplificar o comércio exterior.
            </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start space-x-4">
                <CheckCircleIcon className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div>
                    <h3 className="text-xl font-semibold">Rede Global Confiável</h3>
                    <p className="mt-1 text-muted">Fornecedores homologados e relacionamentos de longo prazo na Ásia, Europa e Américas.</p>
                </div>
            </div>
            <div className="flex items-start space-x-4">
                <CheckCircleIcon className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div>
                    <h3 className="text-xl font-semibold">Otimização Tributária</h3>
                    <p className="mt-1 text-muted">Planejamento fiscal e aduaneiro para maximizar sua margem de lucro.</p>
                </div>
            </div>
            <div className="flex items-start space-x-4">
                <CheckCircleIcon className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div>
                    <h3 className="text-xl font-semibold">Transparência e Rastreio</h3>
                    <p className="mt-1 text-muted">Visibilidade total da sua carga, do embarque à entrega, com relatórios em tempo real.</p>
                </div>
            </div>
            <div className="flex items-start space-x-4">
                <CheckCircleIcon className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div>
                    <h3 className="text-xl font-semibold">Suporte Consultivo</h3>
                    <p className="mt-1 text-muted">Nossa equipe atua como uma extensão do seu negócio, guiando cada etapa.</p>
                </div>
            </div>
        </div>
      </section>

      {/* Sectors Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold">Setores Atendidos</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted">Soluções personalizadas para as necessidades de cada mercado.</p>
        </div>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SECTORS.map((sector) => (
                <Link to="/setores" key={sector.name} className="block group">
                    <Card className="h-full flex flex-col">
                        <div className="aspect-w-3 aspect-h-2 mb-4 overflow-hidden rounded-md">
                            <img src={sector.image} alt={`Atendimento para ${sector.name}`} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                        </div>
                        <h3 className="text-xl font-semibold text-text">{sector.name}</h3>
                        <p className="mt-2 text-muted flex-grow">{sector.description}</p>
                        <span className="mt-4 text-sm font-semibold text-accent group-hover:underline">Saiba Mais &rarr;</span>
                    </Card>
                </Link>
            ))}
        </div>
      </section>
      
      {/* Final CTA Section */}
      <section className="bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-text">
            Baixe o Guia Prático: Como importar bebidas com segurança e margem
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted">
            Um material completo para gestores que buscam otimizar suas operações de importação de bebidas.
          </p>
          <div className="mt-8">
            <Button href="/contato" variant="primary" onClick={() => trackCTA('lead_magnet_cta', {})}>
              Quero o guia gratuito
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
