import { useState, useEffect } from 'react'
import { Trophy, Clock, MapPin, Calendar, TrendingUp, Users, Shield, Zap, Info } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import nanadeImg from './assets/nanade.png'
import vitorImg from './assets/vitor.png'
import heroBg from './assets/hero-bg.png'

// --- Mock Data & Constants ---
const EVENT_DATE = new Date('2026-05-30T22:00:00').getTime()

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10 px-6 py-4 flex justify-between items-center">
    <div className="text-2xl font-black italic tracking-tighter text-white">
      NANADE <span className="text-brand-yellow">TO</span> FIGHT
    </div>
    <div className="hidden md:flex gap-8 text-sm font-bold uppercase tracking-widest text-white/70">
      <a href="#hero" className="hover:text-brand-blue transition-colors">Início</a>
      <a href="#event" className="hover:text-brand-blue transition-colors">Evento</a>
      <a href="#voting" className="hover:text-brand-blue transition-colors">Favorito</a>
      <a href="#betting" className="hover:text-brand-blue transition-colors">Apostas</a>
    </div>
    <button className="bg-brand-blue hover:bg-neon-blue text-white px-6 py-2 rounded-full font-bold uppercase text-xs tracking-widest transition-all box-glow-blue">
      Ingressos
    </button>
  </nav>
)

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime()
      const diff = EVENT_DATE - now
      
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="flex gap-4 md:gap-8 mt-8">
      {[
        { label: 'Dias', val: timeLeft.days },
        { label: 'Horas', val: timeLeft.hours },
        { label: 'Min', val: timeLeft.minutes },
        { label: 'Seg', val: timeLeft.seconds },
      ].map((item, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className="text-3xl md:text-5xl font-black text-white glow-blue">
            {String(item.val).padStart(2, '0')}
          </div>
          <div className="text-[10px] md:text-xs uppercase font-bold text-white/40 tracking-widest mt-1">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  )
}

export default function App() {
  const [votes, setVotes] = useState({ nanade: 12450, vitor: 8900 })
  const [betAmount, setBetAmount] = useState('')
  const [selectedFighter, setSelectedFighter] = useState<'nanade' | 'vitor' | null>(null)
  const [bets, setBets] = useState([
    { name: 'Ricardo M.', amount: 2500, fighter: 'Nanade' },
    { name: 'Thiago S.', amount: 1800, fighter: 'Vitor' },
    { name: 'Leticia F.', amount: 1500, fighter: 'Nanade' },
    { name: 'Marcos O.', amount: 1200, fighter: 'Nanade' },
    { name: 'Ana P.', amount: 1000, fighter: 'Vitor' },
  ])
  const [totalVolume, setTotalVolume] = useState(45200)
  const [showBetFeedback, setShowBetFeedback] = useState(false)

  // Simulation of volume increase
  useEffect(() => {
    const interval = setInterval(() => {
      setTotalVolume(v => v + Math.floor(Math.random() * 50))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleVote = (fighter: 'nanade' | 'vitor') => {
    setVotes(prev => ({ ...prev, [fighter]: prev[fighter] + 1 }))
  }

  const handleBet = () => {
    if (!selectedFighter || !betAmount || isNaN(Number(betAmount))) return
    
    const newBet = {
      name: 'Você',
      amount: Number(betAmount),
      fighter: selectedFighter === 'nanade' ? 'Nanade' : 'Vitor'
    }
    
    setBets(prev => [newBet, ...prev.slice(0, 4)])
    setTotalVolume(v => v + Number(betAmount))
    setShowBetFeedback(true)
    setTimeout(() => setShowBetFeedback(false), 3000)
    setBetAmount('')
  }

  const nanadePercentage = Math.round((votes.nanade / (votes.nanade + votes.vitor)) * 100)
  const vitorPercentage = 100 - nanadePercentage

  const oddsNanade = (totalVolume / (totalVolume * 0.6)).toFixed(2)
  const oddsVitor = (totalVolume / (totalVolume * 0.4)).toFixed(2)

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-brand-blue selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 opacity-40 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/80" />
        
        {/* Neon Accents */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-blue/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-yellow/10 blur-[120px] rounded-full animate-pulse" />

        <div className="relative z-10 container mx-auto px-6 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-block px-4 py-1 border border-brand-yellow/30 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] text-brand-yellow mb-4 bg-brand-yellow/5">
              Evento Principal • Peso Pesado
            </div>
            <h1 className="text-6xl md:text-9xl font-black italic tracking-tighter mb-2 leading-none">
              NANADE <span className="text-brand-yellow">TO</span> FIGHT
            </h1>
            <p className="text-lg md:text-2xl font-bold uppercase tracking-widest text-white/60">
              A Noite da Glória
            </p>
          </motion.div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 w-full">
            {/* Fighter A */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center group"
            >
              <div className="relative w-64 h-80 md:w-80 md:h-[450px] mb-6 overflow-hidden rounded-2xl border-2 border-brand-blue/30 group-hover:border-brand-blue transition-all duration-500 box-glow-blue">
                <img src={nanadeImg} alt="Nanade" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100" />
                <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black to-transparent">
                  <h3 className="text-2xl font-black italic">NANADE SILVA</h3>
                  <p className="text-xs font-bold text-brand-blue uppercase">"The Blade"</p>
                </div>
              </div>
            </motion.div>

            <div className="flex flex-col items-center">
              <div className="text-5xl md:text-7xl font-black italic text-brand-yellow opacity-30 select-none">VS</div>
              <Countdown />
              <a href="#betting" className="mt-12 bg-white text-black px-12 py-4 rounded-full font-black uppercase text-sm tracking-widest hover:bg-brand-yellow transition-all hover:scale-105 active:scale-95 shadow-xl shadow-white/5">
                Apostar Agora
              </a>
            </div>

            {/* Fighter B */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center group"
            >
              <div className="relative w-64 h-80 md:w-80 md:h-[450px] mb-6 overflow-hidden rounded-2xl border-2 border-brand-yellow/30 group-hover:border-brand-yellow transition-all duration-500 box-glow-yellow">
                <img src={vitorImg} alt="Vitor" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100" />
                <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black to-transparent">
                  <h3 className="text-2xl font-black italic">VITOR SANTOS</h3>
                  <p className="text-xs font-bold text-brand-yellow uppercase">"The Punisher"</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section id="event" className="py-24 bg-[#080808] border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Calendar, title: 'Data', val: '30 de Maio, 2026', desc: 'Sábado à noite' },
              { icon: Clock, title: 'Horário', val: '22:00 BRT', desc: 'Card Principal' },
              { icon: MapPin, title: 'Local', val: 'Arena Fight', desc: 'São Paulo, SP' },
              { icon: Info, title: 'Evento', val: 'Main Event', desc: 'Disputa de Cinturão' },
            ].map((item, i) => (
              <motion.div 
                whileHover={{ y: -5 }}
                key={i} 
                className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all"
              >
                <item.icon className="w-6 h-6 text-brand-blue mb-4" />
                <h4 className="text-xs font-bold uppercase text-white/40 tracking-widest mb-1">{item.title}</h4>
                <p className="text-xl font-bold text-white mb-1">{item.val}</p>
                <p className="text-sm text-white/60">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Voting Section */}
      <section id="voting" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black italic mb-4">QUEM É O FAVORITO?</h2>
            <p className="text-white/40 uppercase tracking-widest text-sm font-bold">Votação aberta ao público</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <button 
              onClick={() => handleVote('nanade')}
              className="group relative p-8 rounded-3xl bg-brand-blue/10 border-2 border-brand-blue/20 hover:border-brand-blue transition-all text-left overflow-hidden"
            >
              <div className="relative z-10">
                <h3 className="text-2xl font-black italic group-hover:text-brand-blue transition-colors">NANADE</h3>
                <p className="text-4xl font-black mt-2">{nanadePercentage}%</p>
                <p className="text-xs font-bold uppercase text-brand-blue mt-4 opacity-0 group-hover:opacity-100 transition-all">Votar nele</p>
              </div>
              <div className="absolute right-[-10%] bottom-[-10%] opacity-10 group-hover:opacity-20 transition-all">
                <Users size={120} />
              </div>
            </button>

            <button 
              onClick={() => handleVote('vitor')}
              className="group relative p-8 rounded-3xl bg-brand-yellow/5 border-2 border-brand-yellow/10 hover:border-brand-yellow transition-all text-left overflow-hidden"
            >
              <div className="relative z-10">
                <h3 className="text-2xl font-black italic group-hover:text-brand-yellow transition-colors">VITOR</h3>
                <p className="text-4xl font-black mt-2">{vitorPercentage}%</p>
                <p className="text-xs font-bold uppercase text-brand-yellow mt-4 opacity-0 group-hover:opacity-100 transition-all">Votar nele</p>
              </div>
              <div className="absolute right-[-10%] bottom-[-10%] opacity-10 group-hover:opacity-20 transition-all">
                <Users size={120} />
              </div>
            </button>
          </div>

          <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden flex">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${nanadePercentage}%` }}
              className="h-full bg-brand-blue shadow-[0_0_15px_rgba(0,102,255,0.5)]" 
            />
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${vitorPercentage}%` }}
              className="h-full bg-brand-yellow shadow-[0_0_15px_rgba(255,255,0,0.5)]" 
            />
          </div>
        </div>
      </section>

      {/* Betting Section */}
      <section id="betting" className="py-24 bg-[#080808] border-y border-white/5 relative">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 text-brand-yellow mb-4">
                <TrendingUp size={20} />
                <span className="font-bold uppercase tracking-widest text-sm">Mercado Ao Vivo</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black italic mb-6">SIMULADOR DE <br /> APOSTAS</h2>
              <p className="text-white/60 mb-8 max-w-md">
                Veja as odds em tempo real baseadas no volume de apostas da comunidade. 
                Selecione seu lutador, insira o valor e veja quanto você poderia ganhar.
              </p>
              
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 mb-8">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs font-bold text-white/40 uppercase mb-1">Volume Total Apostado</p>
                    <p className="text-3xl font-black text-white glow-blue">R$ {totalVolume.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-green-500 uppercase flex items-center gap-1 justify-end">
                      <Zap size={10} /> Em Alta
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <button 
                    onClick={() => setSelectedFighter('nanade')}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all font-bold uppercase tracking-widest text-xs ${selectedFighter === 'nanade' ? 'border-brand-blue bg-brand-blue/20 text-brand-blue' : 'border-white/10 hover:border-white/30 text-white/60'}`}
                  >
                    Nanade (x{oddsNanade})
                  </button>
                  <button 
                    onClick={() => setSelectedFighter('vitor')}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all font-bold uppercase tracking-widest text-xs ${selectedFighter === 'vitor' ? 'border-brand-yellow bg-brand-yellow/20 text-brand-yellow' : 'border-white/10 hover:border-white/30 text-white/60'}`}
                  >
                    Vitor (x{oddsVitor})
                  </button>
                </div>
                
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 font-bold">R$</span>
                  <input 
                    type="text" 
                    placeholder="Valor da aposta"
                    value={betAmount}
                    onChange={(e) => setBetAmount(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 pl-12 text-white font-bold focus:outline-none focus:border-brand-blue transition-all"
                  />
                </div>

                {selectedFighter && betAmount && !isNaN(Number(betAmount)) && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-green-500/10 border border-green-500/20"
                  >
                    <div className="flex justify-between items-center text-xs font-bold uppercase">
                      <span className="text-green-500">Retorno Possível</span>
                      <span className="text-green-500 text-lg">R$ {(Number(betAmount) * Number(selectedFighter === 'nanade' ? oddsNanade : oddsVitor)).toLocaleString()}</span>
                    </div>
                  </motion.div>
                )}

                <button 
                  onClick={handleBet}
                  className="w-full bg-brand-blue hover:bg-neon-blue py-5 rounded-xl font-black uppercase tracking-widest text-sm transition-all hover:scale-[1.02] active:scale-[0.98] box-glow-blue"
                >
                  Confirmar Aposta
                </button>
              </div>
            </div>

            {/* Leaderboard */}
            <div className="relative">
              <div className="absolute inset-0 bg-brand-blue/5 blur-[100px] rounded-full" />
              <div className="relative p-8 rounded-3xl bg-black border border-white/10 shadow-2xl">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-black italic">RANKING GERAL</h3>
                  <Shield className="text-brand-yellow" size={24} />
                </div>
                
                <div className="space-y-4">
                  {bets.map((bet, i) => (
                    <motion.div 
                      layout
                      key={`${bet.name}-${i}`}
                      className="flex justify-between items-center p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black ${i === 0 ? 'bg-brand-yellow text-black' : 'bg-white/10 text-white'}`}>
                          {i + 1}
                        </span>
                        <div>
                          <p className="font-bold text-sm">{bet.name}</p>
                          <p className={`text-[10px] font-bold uppercase ${bet.fighter === 'Nanade' ? 'text-brand-blue' : 'text-brand-yellow'}`}>{bet.fighter}</p>
                        </div>
                      </div>
                      <p className="font-black text-brand-blue">R$ {bet.amount.toLocaleString()}</p>
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-8 pt-8 border-t border-white/5 text-center">
                  <p className="text-[10px] font-bold uppercase text-white/30 tracking-widest">Atualizado em tempo real</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {showBetFeedback && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[60] bg-brand-blue text-white px-8 py-4 rounded-2xl font-black uppercase text-sm shadow-2xl flex items-center gap-4"
            >
              <Zap className="text-brand-yellow animate-pulse" />
              Aposta Registrada com Sucesso!
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/10 bg-black">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="text-3xl font-black italic tracking-tighter">
              NANADE <span className="text-brand-yellow">TO</span> FIGHT
            </div>
            
            <div className="flex gap-12 text-xs font-bold uppercase tracking-widest text-white/40">
              <a href="#" className="hover:text-white transition-colors">Termos</a>
              <a href="#" className="hover:text-white transition-colors">Privacidade</a>
              <a href="#" className="hover:text-white transition-colors">Contato</a>
              <a href="#" className="hover:text-white transition-colors">Suporte</a>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-all cursor-pointer">
                <Trophy size={18} className="text-brand-blue" />
              </div>
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-all cursor-pointer">
                <Shield size={18} className="text-brand-yellow" />
              </div>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/5 text-center text-[10px] font-bold uppercase text-white/20 tracking-[0.4em]">
            &copy; 2026 Nanade to Fight. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  )
}
