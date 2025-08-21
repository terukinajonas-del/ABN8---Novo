
import React from 'react';
import { Link } from 'react-router-dom';
import { FacebookIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from '../ui/Icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-card border-t border-stroke">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold text-accent">ABN8</h2>
            <p className="mt-4 text-muted text-sm">Importação e exportação sob medida para empresas que querem crescer sem burocracia.</p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-muted hover:text-accent"><span className="sr-only">Facebook</span><FacebookIcon /></a>
              <a href="#" className="text-muted hover:text-accent"><span className="sr-only">Instagram</span><InstagramIcon /></a>
              <a href="#" className="text-muted hover:text-accent"><span className="sr-only">LinkedIn</span><LinkedinIcon /></a>
              <a href="#" className="text-muted hover:text-accent"><span className="sr-only">Twitter</span><TwitterIcon /></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-text tracking-wider uppercase">Soluções</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/solucoes" className="text-muted hover:text-accent text-sm">Importação</Link></li>
              <li><Link to="/solucoes" className="text-muted hover:text-accent text-sm">Exportação</Link></li>
              <li><Link to="/solucoes" className="text-muted hover:text-accent text-sm">Bebidas B2B</Link></li>
              <li><Link to="/solucoes" className="text-muted hover:text-accent text-sm">Private Label</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-text tracking-wider uppercase">Empresa</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/sobre" className="text-muted hover:text-accent text-sm">Sobre Nós</Link></li>
              <li><Link to="/cases" className="text-muted hover:text-accent text-sm">Cases de Sucesso</Link></li>
              <li><Link to="/conteudos" className="text-muted hover:text-accent text-sm">Blog</Link></li>
              <li><Link to="/contato" className="text-muted hover:text-accent text-sm">Contato</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-text tracking-wider uppercase">Outros Ativos</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent text-sm">E-commerce</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 border-t border-stroke pt-8 text-center text-sm text-muted">
          <p>&copy; {new Date().getFullYear()} ABN8 Trading. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
