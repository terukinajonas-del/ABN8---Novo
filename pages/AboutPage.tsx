
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-24">
      <section className="text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-text">Descomplicando o comércio global</h1>
        <p className="mt-6 text-xl text-muted">
          Nosso manifesto é simples: acreditamos que o comércio exterior deve ser um acelerador de crescimento, não uma barreira. Nascemos da inconformidade com a burocracia e a falta de transparência, e hoje usamos tecnologia e expertise para criar pontes entre o seu negócio e o mundo.
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-center mb-12">Nossa História</h2>
        <div className="relative border-l-2 border-stroke ml-6">
          <div className="mb-10 ml-6">
            <span className="absolute flex items-center justify-center w-4 h-4 bg-accent rounded-full -left-2 ring-4 ring-bg"></span>
            <h3 className="text-xl font-semibold text-accent">2012 - Fundação</h3>
            <p className="mt-1 text-muted">A ABN8 nasce com o objetivo de facilitar a importação para pequenos e médios varejistas.</p>
          </div>
          <div className="mb-10 ml-6">
            <span className="absolute flex items-center justify-center w-4 h-4 bg-accent rounded-full -left-2 ring-4 ring-bg"></span>
            <h3 className="text-xl font-semibold text-accent">2016 - Expansão de Serviços</h3>
            <p className="mt-1 text-muted">Iniciamos as operações de exportação e adicionamos o serviço de desenvolvimento de Private Label.</p>
          </div>
          <div className="mb-10 ml-6">
            <span className="absolute flex items-center justify-center w-4 h-4 bg-accent rounded-full -left-2 ring-4 ring-bg"></span>
            <h3 className="text-xl font-semibold text-accent">2020 - CD Próprio</h3>
            <p className="mt-1 text-muted">Inauguramos nosso centro de distribuição em Guarulhos, otimizando a logística nacional.</p>
          </div>
          <div className="ml-6">
            <span className="absolute flex items-center justify-center w-4 h-4 bg-accent rounded-full -left-2 ring-4 ring-bg"></span>
            <h3 className="text-xl font-semibold text-accent">Hoje - Parceiro Estratégico</h3>
            <p className="mt-1 text-muted">Consolidados como um parceiro estratégico para empresas que buscam eficiência e crescimento global.</p>
          </div>
        </div>
      </section>

      <section className="text-center">
        <h2 className="text-3xl font-bold mb-12">Nosso Time</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[1, 2, 3, 4].map(i => (
            <div key={i}>
              <img className="rounded-full w-32 h-32 mx-auto object-cover" src={`https://picsum.photos/seed/team${i}/200`} alt={`Membro do time ${i}`} />
              <h3 className="mt-4 text-lg font-medium">Nome Sobrenome</h3>
              <p className="text-accent">Cargo</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
