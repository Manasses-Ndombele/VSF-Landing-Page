import React from 'react';
import { CheckCircle } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/2068664/pexels-photo-2068664.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
        }}
      />
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
          VENDAS SEM
          <span className="block text-yellow-400">FRONTEIRAS</span>
        </h1>

        <h2 className="text-xl md:text-2xl text-gray-200 font-medium">
          De onde você está para onde quer chegar no mercado digital
        </h2>

        <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          Descubra as estratégias mais poderosas para vender online e expandir seus negócios 
          para qualquer lugar do mundo. Uma oportunidade única de transformar sua carreira digital.
        </p>

        <div className="flex flex-col items-center space-y-6">
          <button 
            onClick={() => scrollToSection('oferta')}
            className="group bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black font-bold text-xl px-12 py-4 rounded-full transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-400/25"
          >
            Quero começar agora
            <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </button>

          <div className="flex items-center space-x-2 text-gray-300">
            <CheckCircle className="text-green-400" size={20} />
            <span className="font-medium">7 dias de garantia incondicional</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;