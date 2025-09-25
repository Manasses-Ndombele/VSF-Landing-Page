import React from 'react';
import { 
  PlayCircle, 
  Target, 
  Globe, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Lightbulb,
  BookOpen,
  Zap,
  Award
} from 'lucide-react';

const Modules: React.FC = () => {
  const modules = [
    {
      number: "01",
      icon: <BookOpen className="text-yellow-400" size={32} />,
      title: "Fundamentos das Vendas Digitais",
      description: "Base sólida sobre vendas online, mindset correto e primeiros passos para o sucesso digital.",
      duration: "2h 30min"
    },
    {
      number: "02",
      icon: <Target className="text-yellow-400" size={32} />,
      title: "Posicionamento e Autoridade",
      description: "Como se posicionar como referência no seu nicho e construir uma marca pessoal forte.",
      duration: "3h 15min"
    },
    {
      number: "03",
      icon: <Users className="text-yellow-400" size={32} />,
      title: "Construção de Audiência",
      description: "Estratégias para atrair e engajar seu público-alvo nas principais plataformas digitais.",
      duration: "2h 45min"
    },
    {
      number: "04",
      icon: <TrendingUp className="text-yellow-400" size={32} />,
      title: "Funis de Vendas Avançados",
      description: "Criação e otimização de funis que convertem visitantes em clientes de alto valor.",
      duration: "4h 20min"
    },
    {
      number: "05",
      icon: <Globe className="text-yellow-400" size={32} />,
      title: "Expansão Internacional",
      description: "Como adaptar suas vendas para mercados globais e superar barreiras culturais.",
      duration: "3h 10min"
    },
    {
      number: "06",
      icon: <DollarSign className="text-yellow-400" size={32} />,
      title: "Precificação Estratégica",
      description: "Técnicas para precificar seus produtos de forma lucrativa em diferentes mercados.",
      duration: "2h 20min"
    },
    {
      number: "07",
      icon: <Lightbulb className="text-yellow-400" size={32} />,
      title: "Inovação e Diferenciação",
      description: "Como se destacar da concorrência usando inovação e propostas de valor únicas.",
      duration: "2h 55min"
    },
    {
      number: "08",
      icon: <Zap className="text-yellow-400" size={32} />,
      title: "Automação e Escala",
      description: "Ferramentas e processos para automatizar vendas e escalar seus resultados.",
      duration: "3h 40min"
    },
    {
      number: "09",
      icon: <Award className="text-yellow-400" size={32} />,
      title: "Casos de Sucesso e Práticas",
      description: "Análise detalhada de casos reais e exercícios práticos para aplicar o aprendizado.",
      duration: "2h 30min"
    }
  ];

  const totalDuration = modules.reduce((acc, module) => {
    const [hours, minutes] = module.duration.split('h ');
    const totalMinutes = parseInt(hours) * 60 + parseInt(minutes.replace('min', ''));
    return acc + totalMinutes;
  }, 0);

  const totalHours = Math.floor(totalDuration / 60);
  const remainingMinutes = totalDuration % 60;

  return (
    <section id="modulos" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Módulos do <span className="text-yellow-400">Curso</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Passo a passo completo para dominar vendas sem fronteiras e construir um império digital global.
          </p>
          
          <div className="inline-flex items-center space-x-6 bg-gray-900/50 backdrop-blur-sm p-4 rounded-2xl border border-yellow-400/30">
            <div className="flex items-center space-x-2">
              <PlayCircle className="text-yellow-400" size={24} />
              <span className="text-white font-medium">{modules.length} Módulos</span>
            </div>
            <div className="w-px h-6 bg-gray-600" />
            <div className="text-white font-medium">
              {totalHours}h {remainingMinutes}min de conteúdo
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, index) => (
            <div 
              key={index}
              className="group bg-gray-900/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-800 hover:border-yellow-400/30 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 bg-yellow-400/10 rounded-2xl flex items-center justify-center group-hover:bg-yellow-400/20 transition-colors">
                  {module.icon}
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-yellow-400 mb-1">
                    {module.number}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {module.duration}
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors">
                {module.title}
              </h3>
              
              <p className="text-gray-300 leading-relaxed text-sm">
                {module.description}
              </p>

              <div className="mt-4 pt-4 border-t border-gray-700">
                <div className="flex items-center justify-between">
                  <span className="text-green-400 text-sm font-medium flex items-center">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2" />
                    Acesso vitalício
                  </span>
                  <PlayCircle className="text-gray-600 group-hover:text-yellow-400 transition-colors" size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-block bg-gradient-to-r from-yellow-400/10 to-yellow-400/5 backdrop-blur-sm p-8 rounded-2xl border border-yellow-400/30">
            <h3 className="text-2xl font-bold text-white mb-4">
              Bônus Exclusivos Inclusos
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">✓</span>
                </div>
                <span className="text-gray-300">E-book: 101 Gatilhos Mentais</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">✓</span>
                </div>
                <span className="text-gray-300">Templates de Landing Pages</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">✓</span>
                </div>
                <span className="text-gray-300">Planilha de Controle de Vendas</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Modules;