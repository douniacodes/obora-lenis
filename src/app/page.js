'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import gsap from 'gsap';

// Ambiance marine subtile et élégante
const MarineAmbiance = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Effet de caustics subtil */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1200 800">
          <defs>
            <filter id="subtle-caustics">
              <feTurbulence baseFrequency="0.01" numOctaves="2" seed="1">
                <animate attributeName="baseFrequency" values="0.01;0.02;0.01" dur="30s" repeatCount="indefinite"/>
              </feTurbulence>
              <feColorMatrix values="0 0 0 0 0.1 0 0 0 0 0.2 0 0 0 0 0.3 0 0 0 0.1 0"/>
            </filter>
          </defs>
          <rect width="100%" height="100%" filter="url(#subtle-caustics)" opacity="0.3"/>
        </svg>
      </div>
      
      {/* Particules flottantes discrètes */}
      <div className="absolute inset-0">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-slate-300/20 rounded-full"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + Math.random() * 40}%`,
              animation: `float ${8 + i * 2}s ease-in-out infinite`,
              animationDelay: `${i * 1.5}s`
            }}
          />
        ))}
      </div>
      
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.2; }
          50% { transform: translateY(-20px) rotate(180deg); opacity: 0.4; }
        }
      `}</style>
    </div>
  );
};

// Header élégant
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useLenis(({ scroll }) => {
    setIsScrolled(scroll > 100);
    
    if (scroll > lastScrollY && scroll > 200) {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
    setLastScrollY(scroll);
  });

  return (
    <header className="fixed top-0 w-full z-[100] bg-slate-900/90 backdrop-blur-sm border-b border-slate-700/50">
      {/* Menu mobile overlay */}
      <div className={`fixed inset-0 bg-slate-900/98 backdrop-blur-xl z-[90] transition-all duration-300 ${
        isMenuOpen ? 'opacity-100 visible pointer-events-auto' : 'opacity-0 invisible pointer-events-none'
      }`}>
        <nav className="flex flex-col items-center justify-center h-full">
          {['Accueil', 'Expérience', 'Menu', 'Réservation', 'Contact'].map((item, index) => (
            <a
              key={index}
              href={`#${item.toLowerCase().replace('é', 'e')}`}
              onClick={() => setIsMenuOpen(false)}
              className="text-2xl text-slate-200 py-4 hover:text-slate-100 transition-colors duration-300 font-light"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>

      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="logo">
            <h1 className="text-3xl font-light tracking-wider">
              <span className="text-slate-100 font-serif">
                OBORA
              </span>
            </h1>
            <div className="text-xs text-slate-400 tracking-widest uppercase mt-1 font-light">
              Restaurant Sous-Marin
            </div>
          </div>

          {/* Bouton hamburger/fermeture */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden fixed top-6 right-6 z-[101] p-4 bg-slate-900/90 backdrop-blur-sm rounded-full border border-slate-700/50"
            aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            <div className="w-6 h-6 flex flex-col justify-center space-y-1.5">
              <span className={`block w-full h-0.5 bg-slate-300 transition-transform duration-300 ${
                isMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`} />
              <span className={`block w-full h-0.5 bg-slate-300 transition-opacity duration-300 ${
                isMenuOpen ? 'opacity-0' : ''
              }`} />
              <span className={`block w-full h-0.5 bg-slate-300 transition-transform duration-300 ${
                isMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`} />
            </div>
          </button>

          {/* Menu desktop */}
          <nav className="hidden md:flex space-x-10">
            {['Accueil', 'Expérience', 'Menu', 'Réservation', 'Contact'].map((item, index) => (
              <a
                key={index}
                href={`#${item.toLowerCase().replace('é', 'e')}`}
                className="nav-item group relative text-slate-200/80 hover:text-slate-100 transition-all duration-300 text-sm tracking-wide font-light py-2"
              >
                <span className="relative z-10">{item}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-slate-300 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

// Hero Section élégant et raffiné
const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    // Animation d'entrée subtile
    const tl = gsap.timeline();
    
    tl.fromTo(titleRef.current, 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, ease: "power2.out" }
      )
      .fromTo(subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power2.out" },
        "-=0.8"
      )
      .fromTo('.hero-btn',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power2.out" },
        "-=0.6"
      );
  }, []);

  return (
    <section 
      ref={heroRef} 
      className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden flex items-center"
    >
      <MarineAmbiance />

      {/* Overlay subtil */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-slate-800/20" />

      <div className="container mx-auto px-6 relative z-20">
        <div className="max-w-5xl mx-auto text-center text-white">
          <h1 ref={titleRef} className="text-6xl md:text-8xl font-light mb-8 leading-tight">
            <span className="text-slate-100 font-serif block">
              OBORA
            </span>
            <span className="text-slate-300 text-2xl md:text-3xl font-light tracking-wider block mt-4">
              Gastronomie Sous-Marine
            </span>
          </h1>
          <p ref={subtitleRef} className="text-xl md:text-2xl mb-16 text-slate-300/80 max-w-3xl mx-auto leading-relaxed font-light">
            Une expérience culinaire d'exception dans les profondeurs de l'océan Atlantique.
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <button className="hero-btn group relative px-10 py-4 bg-slate-800 text-slate-100 font-light text-lg border border-slate-600 hover:bg-slate-700 transition-all duration-300">
              <span className="relative z-10">Réserver une Table</span>
            </button>
            
            <button className="hero-btn group relative px-10 py-4 border border-slate-400 text-slate-300 font-light text-lg hover:bg-slate-800/50 transition-all duration-300">
              <span>Découvrir la Carte</span>
            </button>
          </div>

          {/* Informations élégantes */}
          <div className="grid grid-cols-3 gap-8 mt-20 mb-8 max-w-2xl mx-auto">
            {[
              { value: "20m", label: "Profondeur" },
              { value: "360°", label: "Vue Panoramique" },
              { value: "Michelin", label: "Recommandé" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl font-light text-slate-200 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-400 tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Section Expérience gastronomique raffinée
const Experience = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          gsap.fromTo(cardsRef.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power2.out" }
          );
        }
      });
    }, { threshold: 0.2 });

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      title: "Salle Panoramique",
      description: "Une vue imprenable à 360° sur les fonds marins, dans un cadre intimiste et raffiné."
    },
    {
      title: "Cuisine Gastronomique",
      description: "Notre chef étoilé sublime les produits de la mer avec une approche contemporaine et créative."
    },
    {
      title: "Service d'Exception",
      description: "Un service personnalisé et attentionné pour une expérience culinaire inoubliable."
    },
    {
      title: "Cave à Vins",
      description: "Une sélection de grands crus soigneusement choisis pour accompagner nos créations."
    }
  ];

  return (
    <section 
      id="experience" 
      ref={sectionRef} 
      className="py-32 bg-gradient-to-b from-slate-900 to-slate-800 relative"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-light mb-8 text-slate-100 font-serif">
            L'Expérience OBORA
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light">
            Une expérience gastronomique unique au cœur des profondeurs océaniques
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <div
              key={index}
              ref={el => cardsRef.current[index] = el}
              className="group p-8 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 hover:border-slate-600 transition-all duration-300"
            >
              <h3 className="text-2xl font-light text-slate-100 mb-4 font-serif">
                {exp.title}
              </h3>
              
              <p className="text-slate-300 leading-relaxed font-light">
                {exp.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="px-10 py-4 bg-slate-700 text-slate-100 font-light border border-slate-600 hover:bg-slate-600 transition-all duration-300">
            En Savoir Plus
          </button>
        </div>
      </div>
    </section>
  );
};

// Section Menu gastronomique élégante
const Menu = () => {
  const sectionRef = useRef(null);
  const menuRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState('Entrées');

  const dishes = [
    {
      name: "Caviar Ossetra",
      description: "Caviar d'esturgeon, crème fraîche, blinis tiédés",
      price: "85€",
      category: "Entrées"
    },
    {
      name: "Huîtres de Belon",
      description: "Huîtres plates n°3, échalote, vinaigre de Champagne",
      price: "45€",
      category: "Entrées"
    },
    {
      name: "Tartare de Saint-Jacques",
      description: "Noix de Saint-Jacques, avocat, citron vert, huile d'olive",
      price: "38€",
      category: "Entrées"
    },
    {
      name: "Homard Bleu",
      description: "Homard breton, beurre blanc, légumes de saison",
      price: "95€",
      category: "Plats"
    },
    {
      name: "Turbot de Ligne",
      description: "Turbot sauvage, purée de topinambour, jus de volaille",
      price: "68€",
      category: "Plats"
    },
    {
      name: "Bar de Ligne",
      description: "Bar sauvage, fenouil confit, sauce vierge",
      price: "52€",
      category: "Plats"
    },
    {
      name: "Soufflé au Grand Marnier",
      description: "Soufflé chaud, glace vanille, tuile aux amandes",
      price: "28€",
      category: "Desserts"
    },
    {
      name: "Tarte au Citron",
      description: "Pâte sablée, crème citron, meringue italienne",
      price: "22€",
      category: "Desserts"
    },
    {
      name: "Mille-feuille Vanille",
      description: "Pâte feuilletée, crème pâtissière vanille, fondant",
      price: "24€",
      category: "Desserts"
    }
  ];

  const categories = ['Entrées', 'Plats', 'Desserts'];

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          gsap.fromTo('.menu-item',
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out" }
          );
        }
      });
    }, { threshold: 0.1 });

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [selectedCategory]);

  return (
    <section 
      id="menu" 
      ref={sectionRef} 
      className="py-32 bg-slate-800 relative"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-light mb-8 text-slate-100 font-serif">
            Notre Carte
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light">
            Une cuisine raffinée mettant à l'honneur les trésors de l'océan
          </p>
        </div>

        {/* Sélecteur de catégories */}
        <div className="flex justify-center mb-16">
          <div className="flex space-x-1 bg-slate-700/50 p-1 border border-slate-600">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 font-light transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-slate-600 text-slate-100'
                    : 'text-slate-300 hover:bg-slate-600/50 hover:text-slate-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div ref={menuRef} className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {dishes.filter(dish => dish.category === selectedCategory).map((dish, index) => (
              <div
                key={index}
                className="menu-item group p-6 bg-slate-700/30 backdrop-blur-sm border border-slate-600/50 hover:border-slate-500 transition-all duration-300"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h4 className="text-xl font-light text-slate-100 mb-2 font-serif">
                      {dish.name}
                    </h4>
                    <p className="text-slate-300 leading-relaxed font-light text-sm">
                      {dish.description}
                    </p>
                  </div>
                  <span className="text-xl font-light text-slate-200 ml-6">
                    {dish.price}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <button className="px-10 py-4 bg-slate-700 text-slate-100 font-light border border-slate-600 hover:bg-slate-600 transition-all duration-300">
            Réserver une Table
          </button>
          
          <p className="text-slate-400 text-sm mt-4 font-light">
            Réservation recommandée
          </p>
        </div>
      </div>
    </section>
  );
};

// Composant principal avec Lenis
export default function Home() {
  return (
    <ReactLenis root>
      <main className="min-h-screen bg-black">
        <Header />
        <Hero />
        <Experience />
        <Menu />
      </main>
    </ReactLenis>
  );
}