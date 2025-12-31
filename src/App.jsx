import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartHandshake, Crown, Sprout } from 'lucide-react';

// --- TELA 1: INTRODUÇÃO ---
const IntroScreen = ({ onFinish }) => {
  const [displayName, setDisplayName] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlName = params.get('nome');
    if (urlName) setDisplayName(urlName);
  }, []);

  return (
    <motion.div 
      // A key é crucial para o AnimatePresence identificar este elemento
      key="intro-content"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white px-4 text-center overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-96 md:h-96 bg-yellow-500/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="relative z-10 flex flex-col items-center w-full max-w-4xl"
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 md:mb-8 leading-tight">
          {displayName ? (
            <><span className="text-yellow-500">{displayName},</span><br /></>
          ) : null}
          Você é do tamanho <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-amber-500">
            dos seus sonhos!
          </span>
        </h1>
        
        <p className="text-gray-400 mb-8 md:mb-12 text-xs sm:text-sm md:text-base font-light tracking-[0.2em] uppercase max-w-xs md:max-w-none">
          Uma mensagem para o seu 2026
        </p>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onFinish}
          className="px-8 py-3 md:px-10 md:py-4 bg-transparent border border-yellow-500 text-yellow-500 font-bold rounded-full text-base md:text-lg hover:bg-yellow-500 hover:text-slate-900 transition-colors shadow-[0_0_15px_rgba(234,179,8,0.3)]"
        >
          Abrir Carta ✨
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

// --- TELA 2: CONTEÚDO PRINCIPAL ---
const MainContent = () => {
  const [name, setName] = useState('');
  const [guestList, setGuestList] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const saved = localStorage.getItem('guestbook_dreams');
    if (saved) setGuestList(JSON.parse(saved));
    
    // Configuração do Confetti
    const end = Date.now() + 1500;
    const colors = ['#fbbf24', '#f59e0b', '#ffffff'];
    (function frame() {
      confetti({ particleCount: 2, angle: 60, spread: 55, origin: { x: 0 }, colors: colors });
      confetti({ particleCount: 2, angle: 120, spread: 55, origin: { x: 1 }, colors: colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    }());
  }, []);

  const handleAddName = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const newList = [name, ...guestList];
    setGuestList(newList);
    localStorage.setItem('guestbook_dreams', JSON.stringify(newList));
    setName('');
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.7 } });
  };

  const cards = [
    { 
      Icon: HeartHandshake, 
      title: "Gentileza consigo", 
      desc: "Não se cobre tanto. Você está fazendo o melhor que pode, eu sei disso e acredito em você.", 
      delay: 0.4 
    },
    { 
      Icon: Crown, 
      title: "Coragem de ser", 
      desc: "O mundo precisa de menos cópia e mais autenticidade. Seja autêntico, cê é foda, parcero!", 
      delay: 0.6 
    },
    { 
      Icon: Sprout, 
      title: "Paciência", 
      desc: "Sonhos grandes levam tempo. Celebre as pequenas vitórias do dia a dia.", 
      delay: 0.8 
    },
  ];

  return (
    // Gradiente ajustado para começar em Slate-950 (igual a intro) e ir para Slate-900
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 text-white pb-32 overflow-x-hidden selection:bg-yellow-500/30">
      
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="w-full flex justify-center py-6 px-4 relative z-40"
      >
        <div className="w-full max-w-md bg-slate-800/50 rounded-xl overflow-hidden shadow-2xl backdrop-blur-sm border border-white/5">
          {/* Link do Spotify Corrigido e Estrutura Atualizada */}
          <iframe 
            data-testid="embed-iframe"
            style={{ borderRadius: '12px' }} 
            src="https://open.spotify.com/embed/track/1L1yQkU69NiYAC2oFqft90?utm_source=generator" 
            width="100%" 
            height="152" 
            frameBorder="0" 
            allowFullScreen="" 
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
            loading="lazy"
            className="bg-slate-800"
          ></iframe>
        </div>
      </motion.header>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="container mx-auto px-4 pt-4 md:pt-10 flex flex-col justify-center items-center text-center min-h-[40vh]"
      >
        <h2 className="text-yellow-500 font-medium tracking-widest text-xs md:text-sm mb-4 md:mb-6 uppercase">
          Para a minha rapaziada
        </h2>
        
        <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-200 leading-relaxed font-light max-w-3xl">
          "2025 foi intenso, né? Mas a gente sobreviveu à correria e cá estamos, no último dia de 2025.<br/><br/>
          Pra 2026, eu não desejo nada além de saúde, paz e harmonia a todos aqueles que eu gosto. Desejo <strong className="text-white font-bold border-b-2 border-yellow-500">MUITAS FELICIDADES</strong> para vocês.<br/><br/>
          Que a gente tenha dinheiro no bolso, saúde pra gastar e que a gente curta cada momento. Curta com os seus, se divirta, viva intensamente e lembre-se sempre: <strong className="text-white font-bold text-yellow-400">VOCÊ É DO TAMANHO DOS SEUS SONHOS</strong>."
        </p>
        
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5, duration: 1 }}
          className="mt-8 md:mt-12 text-gray-500 text-xs md:text-sm animate-bounce"
        >
          👇 Separei umas dicas pra nós
        </motion.div>
      </motion.div>

      {/* Cards */}
      <div className="container mx-auto px-4 relative z-10 mb-16 md:mb-20 mt-8 md:mt-10">
        <h3 className="text-center text-white/40 text-[10px] md:text-xs mb-6 md:mb-8 uppercase tracking-widest">3 Lembretes para o coração</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
          {cards.map((card, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: card.delay, duration: 0.6 }}
              className="glass p-6 md:p-8 rounded-2xl bg-slate-800/40 border border-white/5 hover:border-yellow-500/30 hover:bg-slate-800/60 transition-all group flex flex-col items-start"
            >
              <div className="mb-4 md:mb-6 p-3 rounded-xl bg-yellow-500/10 group-hover:bg-yellow-500/20 transition-colors duration-300">
                <card.Icon 
                  className="w-8 h-8 md:w-10 md:h-10 text-yellow-500 group-hover:scale-110 transition duration-300" 
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-3 group-hover:text-yellow-400 text-left transition-colors">{card.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed text-left">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Guestbook */}
      <motion.div 
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        className="container mx-auto px-4 max-w-xl"
      >
        <div className="glass p-6 md:p-8 rounded-3xl border border-white/5 text-center bg-slate-800/30 shadow-2xl backdrop-blur-md">
          <h3 className="text-xl md:text-2xl font-bold mb-2">Li e guardei</h3>
          <p className="text-gray-500 text-xs mb-6">Deixe seu nome para confirmar o recebimento.</p>

          <form onSubmit={handleAddName} className="flex flex-col sm:flex-row gap-3 mb-6">
            <input 
              type="text" placeholder="Seu nome..." value={name} onChange={(e) => setName(e.target.value)}
              className="flex-1 bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition placeholder-gray-600 text-sm md:text-base"
            />
            <button type="submit" className="bg-gradient-to-r from-yellow-600 to-amber-600 text-white font-bold px-6 py-3 rounded-lg hover:brightness-110 transition shadow-lg text-sm md:text-base">
              Salvar
            </button>
          </form>

          {guestList.length > 0 && (
            <div className="flex flex-wrap gap-2 justify-center max-h-40 overflow-y-auto custom-scrollbar p-2">
              {guestList.map((guest, idx) => (
                <motion.span 
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  key={idx} 
                  className="bg-slate-800 px-3 py-1 rounded-full text-[10px] md:text-xs text-yellow-100 border border-slate-700"
                >
                  ✨ {guest}
                </motion.span>
              ))}
            </div>
          )}
        </div>
      </motion.div>
      
      <footer className="text-center py-8 md:py-12 text-gray-700 text-[10px] md:text-xs">
        Feito por Andrews com carinho para 2026.
      </footer>
    </div>
  );
};

function App() {
  const [showMain, setShowMain] = useState(false);
  
  return (
    <div className="font-sans antialiased selection:bg-yellow-500/30 selection:text-yellow-200 bg-slate-950">
      {/* mode="wait" impede que as telas se sobreponham de forma estranha e key="intro" impede erros do React */}
      <AnimatePresence mode="wait">
        {!showMain && (
          <IntroScreen 
            key="intro" 
            onFinish={() => setShowMain(true)} 
          />
        )}
      </AnimatePresence>
      
      {showMain && <MainContent />}
    </div>
  );
}

export default App;