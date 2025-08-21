
import React from 'react';
import Button from '../components/ui/Button';

const NotFoundPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center py-24">
      <div className="text-center">
        <h1 className="text-9xl font-extrabold text-accent tracking-tighter">404</h1>
        <p className="mt-4 text-2xl font-semibold text-text">Página não encontrada</p>
        <p className="mt-2 text-muted">
          Desculpe, não conseguimos encontrar a página que você está procurando.
        </p>
        <div className="mt-8">
          <Button href="/" variant="primary">
            Voltar para a Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
