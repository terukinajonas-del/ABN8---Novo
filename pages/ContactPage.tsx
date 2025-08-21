
import React, { useState, useCallback } from 'react';
import Button from '../components/ui/Button';
import { trackFormSubmit } from '../services/analyticsService';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    company: '',
    cnpj: '',
    name: '',
    email: '',
    phone: '',
    city: '',
    state: '',
    service: '',
    ticket: '',
    message: '',
    lgpd: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const validate = useCallback(() => {
    const newErrors: Record<string, string> = {};
    if (!formData.company) newErrors.company = 'Empresa é obrigatório';
    if (!formData.name) newErrors.name = 'Nome é obrigatório';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'E-mail inválido';
    if (!formData.phone) newErrors.phone = 'Telefone é obrigatório';
    if (!formData.service) newErrors.service = 'Selecione um serviço de interesse';
    if (!formData.lgpd) newErrors.lgpd = 'Você precisa aceitar os termos';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setStatus('sending');
      trackFormSubmit('contact_form_submit', formData);
      // Fake submission
      setTimeout(() => {
        setStatus('success');
      }, 2000);
    }
  };

  const inputClass = "w-full bg-card border border-stroke rounded-md px-4 py-3 text-text focus:ring-accent focus:border-accent";
  const errorClass = "text-red-400 text-sm mt-1";

  if (status === 'success') {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
        <h2 className="text-3xl font-bold text-accent">Obrigado!</h2>
        <p className="mt-4 text-lg text-muted">Sua mensagem foi enviada com sucesso. Nossa equipe entrará em contato em breve.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-text">Solicite uma Proposta</h1>
        <p className="mt-4 text-lg text-muted">
          Preencha o formulário abaixo e um de nossos especialistas entrará em contato para entender suas necessidades.
        </p>
      </div>

      <div className="mt-16 max-w-4xl mx-auto">
        <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="company" className="block text-sm font-medium text-muted">Empresa*</label>
            <input type="text" name="company" id="company" value={formData.company} onChange={handleChange} className={inputClass} required />
            {errors.company && <p className={errorClass}>{errors.company}</p>}
          </div>
          <div>
            <label htmlFor="cnpj" className="block text-sm font-medium text-muted">CNPJ</label>
            <input type="text" name="cnpj" id="cnpj" value={formData.cnpj} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-muted">Seu Nome*</label>
            <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className={inputClass} required />
            {errors.name && <p className={errorClass}>{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-muted">E-mail*</label>
            <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} className={inputClass} required />
            {errors.email && <p className={errorClass}>{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-muted">Telefone*</label>
            <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} className={inputClass} required />
            {errors.phone && <p className={errorClass}>{errors.phone}</p>}
          </div>
          <div>
            <label htmlFor="service" className="block text-sm font-medium text-muted">Serviço de Interesse*</label>
            <select name="service" id="service" value={formData.service} onChange={handleChange} className={inputClass} required>
                <option value="">Selecione...</option>
                <option>Importação</option>
                <option>Exportação</option>
                <option>Bebidas B2B</option>
                <option>Private Label</option>
            </select>
            {errors.service && <p className={errorClass}>{errors.service}</p>}
          </div>
          <div className="md:col-span-2">
            <label htmlFor="message" className="block text-sm font-medium text-muted">Mensagem</label>
            <textarea name="message" id="message" rows={4} value={formData.message} onChange={handleChange} className={inputClass}></textarea>
          </div>
          <div className="md:col-span-2">
            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input id="lgpd" name="lgpd" type="checkbox" checked={formData.lgpd} onChange={handleChange} className="focus:ring-accent h-4 w-4 text-accent border-gray-300 rounded" />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="lgpd" className="font-medium text-muted">Aceito ser contatado e concordo com a política de privacidade.*</label>
                {errors.lgpd && <p className={errorClass}>{errors.lgpd}</p>}
              </div>
            </div>
          </div>
          <div className="md:col-span-2">
            <Button type="submit" variant="primary" fullWidth disabled={status === 'sending'}>
              {status === 'sending' ? 'Enviando...' : 'Enviar Solicitação'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
