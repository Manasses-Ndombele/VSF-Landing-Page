import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Maria Silva",
      role: "Empreendedora Digital",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "Em 3 meses aumentei meu faturamento em 400%. As técnicas são realmente eficazes e aplicáveis.",
      rating: 5
    },
    {
      name: "João Santos",
      role: "Consultor de Vendas",
      image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "Consegui expandir para o mercado americano usando as estratégias do curso. Resultado incrível!",
      rating: 5
    },
    {
      name: "Ana Costa",
      role: "Coach Online",
      image: "https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "A comunidade é fantástica! Aprendo constantemente com outros membros e o suporte é excepcional.",
      rating: 5
    },
    {
      name: "Carlos Oliveira",
      role: "Afiliado Digital",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "Nunca imaginei que poderia vender tanto online. O curso mudou completamente minha perspectiva.",
      rating: 5
    },
    {
      name: "Fernanda Lima",
      role: "Infoprodutora",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "As técnicas de posicionamento me ajudaram a me tornar referência no meu nicho. Recomendo!",
      rating: 5
    },
    {
      name: "Pedro Rocha",
      role: "E-commerce Owner",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "Vendas internacionais eram um sonho. Hoje, 60% do meu faturamento vem do exterior!",
      rating: 5
    }
  ];

  return (
    <section id="depoimentos" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Veja o que nossos alunos <span className="text-yellow-400">estão dizendo</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Histórias reais de transformação e sucesso de quem aplicou as estratégias do curso.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="group bg-black/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-800 hover:border-yellow-400/30 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="flex items-center mb-4">
                <Quote className="text-yellow-400 mr-2" size={24} />
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={16} />
                  ))}
                </div>
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              <div className="flex items-center">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-yellow-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-4 bg-black/50 backdrop-blur-sm p-6 rounded-2xl border border-yellow-400/30">
            <div className="flex -space-x-2">
              {testimonials.slice(0, 4).map((testimonial, index) => (
                <img 
                  key={index}
                  src={testimonial.image} 
                  alt=""
                  className="w-10 h-10 rounded-full object-cover border-2 border-yellow-400"
                />
              ))}
            </div>
            <div className="text-left">
              <p className="text-white font-bold">+2.847 alunos satisfeitos</p>
              <div className="flex items-center">
                <div className="flex space-x-1 mr-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={16} />
                  ))}
                </div>
                <span className="text-gray-300 text-sm">4.9/5.0 avaliação média</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;