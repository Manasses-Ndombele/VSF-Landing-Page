import React from 'react';
import { TrendingUp, Users, Globe, DollarSign } from 'lucide-react';

const Results: React.FC = () => {
  const stats = [
    {
      icon: <Users className="text-yellow-400" size={40} />,
      number: "2.847+",
      label: "Alunos Formados",
      description: "Empreendedores transformados"
    },
    {
      icon: <Globe className="text-yellow-400" size={40} />,
      number: "50+",
      label: "Países Alcançados",
      description: "Presença global consolidada"
    },
    {
      icon: <DollarSign className="text-yellow-400" size={40} />,
      number: "AOA 127M+",
      label: "Em Vendas Geradas",
      description: "Pelos nossos alunos"
    },
    {
      icon: <TrendingUp className="text-yellow-400" size={40} />,
      number: "347%",
      label: "Aumento Médio",
      description: "No faturamento dos alunos"
    }
  ];

  const proofs = [
    {
      title: "Print de Vendas - Manuel S.",
      description: "AOA 47.890 em 30 dias",
      image: "https://images.pexels.com/photos/2068664/pexels-photo-2068664.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      title: "Gráfico de Crescimento - João P.",
      description: "400% de aumento em 3 meses",
      image: "https://images.pexels.com/photos/6801874/pexels-photo-6801874.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      title: "Conquista Internacional - Ana L.",
      description: "Primeiro cliente nos EUA",
      image: "https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
  ];

  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Resultados que <span className="text-yellow-400">falam por si</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Números reais de transformação e crescimento dos nossos alunos ao redor do mundo.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center group cursor-default"
            >
              <div className="bg-black/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-800 hover:border-yellow-400/30 transition-all duration-300 hover:transform hover:scale-105 cursor-default">
                <div className="flex items-center justify-center w-20 h-20 bg-yellow-400/10 rounded-2xl mx-auto mb-6 group-hover:bg-yellow-400/20 transition-colors">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">
                  {stat.number}
                </div>
                <div className="text-xl font-semibold text-yellow-400 mb-2">
                  {stat.label}
                </div>
                <p className="text-gray-300 text-sm">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Social Proofs */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Provas Reais de <span className="text-yellow-400">Resultados</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {proofs.map((proof, index) => (
              <div 
                key={index}
                className="group bg-black/50 backdrop-blur-sm rounded-2xl border border-gray-800 hover:border-yellow-400/30 transition-all duration-300 overflow-hidden cursor-default"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={proof.image} 
                    alt={proof.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-lg font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">
                    {proof.title}
                  </h4>
                  <p className="text-gray-300">
                    {proof.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-medium">
                      Verificado ✓
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="inline-block bg-gradient-to-r from-yellow-400/20 to-yellow-400/10 backdrop-blur-sm p-8 rounded-2xl border border-yellow-400/30">
            <h3 className="text-2xl font-bold text-white mb-4">
              Quer ser o próximo caso de sucesso?
            </h3>
            <p className="text-gray-300 mb-6 max-w-lg">
              Junte-se aos milhares de empreendedores que já transformaram suas vidas com o Vendas Sem Fronteiras.
            </p>
            <button 
              onClick={() => document.getElementById('oferta')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black font-bold px-8 py-4 rounded-full transform transition-all duration-300 hover:scale-105"
            >
              Quero meus resultados agora
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Results;