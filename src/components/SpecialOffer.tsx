import React from 'react';
import { CheckCircle, Gift, Clock, Zap } from 'lucide-react';

const SpecialOffer: React.FC = () => {
  const bonuses = [
    {
      icon: <Gift className="text-yellow-400" size={24} />,
      title: "E-book: 101 Gatilhos Mentais",
      value: "AOA 297",
      description: "Técnicas psicológicas comprovadas para aumentar suas conversões."
    },
    {
      icon: <Zap className="text-yellow-400" size={24} />,
      title: "Templates de Landing Pages",
      value: "AOA 497",
      description: "5 templates profissionais prontos para usar em suas campanhas."
    },
    {
      icon: <CheckCircle className="text-yellow-400" size={24} />,
      title: "Planilha de Controle de Vendas",
      value: "AOA 197",
      description: "Organize e acompanhe todas suas métricas de vendas."
    },
    {
      icon: <Clock className="text-yellow-400" size={24} />,
      title: "Mentoria em Grupo (3 sessões)",
      value: "AOA 897",
      description: "Sessions exclusivas com especialistas para tirar dúvidas."
    }
  ];

  const totalBonusValue = bonuses.reduce((acc, bonus) => {
    return acc + parseInt(bonus.value.replace('AOA ', ''));
  }, 0);

  return (
    <section id="oferta" className="py-20 bg-blue-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23F2BB13' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-yellow-400 text-black px-6 py-2 rounded-full font-bold text-lg mb-6">
            <Gift className="mr-2" size={20} />
            OFERTA ESPECIAL
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Além do curso, você recebe
            <span className="block text-yellow-400">AOA {totalBonusValue.toLocaleString()} em bônus exclusivos</span>
          </h2>
          
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Por tempo limitado, estamos incluindo materiais premium que normalmente vendemos separadamente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {bonuses.map((bonus, index) => (
            <div 
              key={index}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 hover:border-yellow-400/50 transition-all duration-300 hover:transform hover:scale-105 cursor-default"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-16 h-16 bg-yellow-400/20 rounded-2xl flex items-center justify-center">
                  {bonus.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-white">
                      {bonus.title}
                    </h3>
                    <span className="bg-yellow-400 text-black font-bold px-3 py-1 rounded-full text-sm">
                      {bonus.value}
                    </span>
                  </div>
                  <p className="text-blue-100 leading-relaxed">
                    {bonus.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing Section */}
        <div className="text-center">
          <div className="inline-block bg-black/50 backdrop-blur-sm p-12 rounded-3xl border border-yellow-400/30">
            <div className="mb-8">
              <div className="text-gray-400 text-lg mb-2">Valor individual dos produtos:</div>
              <div className="text-3xl font-bold text-gray-400 line-through mb-4">
                AOA {(totalBonusValue + 997).toLocaleString()}
              </div>
              
              <div className="text-yellow-400 text-lg mb-2">Oferta especial hoje:</div>
              <div className="text-6xl md:text-7xl font-bold text-white mb-4">
                AOA 497
                <span className="text-2xl text-gray-400 font-normal">/à vista</span>
              </div>
              
              <div className="text-blue-300 text-lg">
                ou 12x de AOA 49,90 no cartão
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-center space-x-3">
                <CheckCircle className="text-green-400" size={24} />
                <span className="text-white font-medium">Acesso vitalício ao curso completo</span>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <CheckCircle className="text-green-400" size={24} />
                <span className="text-white font-medium">AOA {totalBonusValue.toLocaleString()} em bônus inclusos</span>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <CheckCircle className="text-green-400" size={24} />
                <span className="text-white font-medium">Comunidade exclusiva vitalícia</span>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <CheckCircle className="text-green-400" size={24} />
                <span className="text-white font-medium">7 dias de garantia total</span>
              </div>
            </div>

            <button 
              onClick={() => document.getElementById('garantia')?.scrollIntoView({ behavior: 'smooth' })}
              className="group bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black font-bold text-xl p-4 rounded-full transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-400/25 mb-4"
            >
              Quero aproveitar os bônus agora
            </button>

            <div className="flex items-center justify-center space-x-2 text-red-400 animate-pulse">
              <Clock size={16} />
              <span className="text-sm font-medium">Oferta por tempo limitado!</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffer;