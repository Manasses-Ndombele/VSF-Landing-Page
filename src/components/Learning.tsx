import React from 'react';
import { Target, Globe, TrendingUp, DollarSign, Users, Lightbulb } from 'lucide-react';

const Learning: React.FC = () => {
  const learningItems = [
    {
      icon: <Target className="text-yellow-400" size={40} />,
      title: "Técnicas Avançadas de Vendas",
      description: "Domine as estratégias mais eficazes para converter prospects em clientes fiéis e aumentar seu ticket médio."
    },
    {
      icon: <Globe className="text-yellow-400" size={40} />,
      title: "Posicionamento Digital Global",
      description: "Aprenda a se posicionar como autoridade no mercado digital e alcançar audiências internacionais."
    },
    {
      icon: <TrendingUp className="text-yellow-400" size={40} />,
      title: "Estratégias de Marketing Global",
      description: "Descubra como criar campanhas que funcionam em diferentes culturas e mercados ao redor do mundo."
    },
    {
      icon: <DollarSign className="text-yellow-400" size={40} />,
      title: "Vendas Brasil e Exterior",
      description: "Técnicas específicas para vender tanto no mercado brasileiro quanto em mercados internacionais."
    },
    {
      icon: <Users className="text-yellow-400" size={40} />,
      title: "Construção de Audiência",
      description: "Métodos comprovados para construir uma base sólida de seguidores engajados e potenciais compradores."
    },
    {
      icon: <Lightbulb className="text-yellow-400" size={40} />,
      title: "Inovação em Vendas Digitais",
      description: "Tendências e ferramentas inovadoras que estão revolucionando o mundo das vendas online."
    }
  ];

  return (
    <section id="aprender" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            O que você vai <span className="text-yellow-400">aprender?</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Um programa completo que vai transformar sua forma de vender online e expandir seus horizontes digitais.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {learningItems.map((item, index) => (
            <div 
              key={index}
              className="group bg-black/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-800 hover:border-yellow-400/30 transition-all duration-300 hover:transform hover:scale-105 cursor-default"
            >
              <div className="flex items-center justify-center w-20 h-20 bg-yellow-400/10 rounded-2xl mb-6 group-hover:bg-yellow-400/20 transition-colors">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-yellow-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Learning;