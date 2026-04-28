'use client';

import { motion } from 'motion/react';
import { 
  Cpu, 
  Smartphone, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  ChevronRight,
  Zap,
  ShieldCheck,
  Clock
} from 'lucide-react';
import Image from 'next/image';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const services = [
  {
    title: 'Assistência Especializada',
    description: 'Diagnóstico avançado e reparos técnicos com equipamentos de precisão.',
    icon: <ShieldCheck className="w-8 h-8 text-blue-400" />,
  },
  {
    title: 'Reparo em Placas',
    description: 'Micro-soldagem e recuperação de circuitos integrados com tecnologia de ponta.',
    icon: <Cpu className="w-8 h-8 text-red-400" />,
  },
  {
    title: 'Venda de Novos e Seminovos',
    description: 'Os melhores dispositivos do mercado com garantia e procedência garantida.',
    icon: <Zap className="w-8 h-8 text-green-400" />,
  },
  {
    title: 'Troca de Telas e Conectores',
    description: 'Substituição rápida e eficiente com peças de alta qualidade original.',
    icon: <Smartphone className="w-8 h-8 text-cyan-400" />,
  }
];

export default function Home() {
  const whatsappNumber = '555381331250';
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  return (
    <main className="min-h-screen font-sans selection:bg-blue-500/30 overflow-x-hidden">
      {/* Background Gradients */}
      <div className="fixed inset-0 -z-10 bg-black">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/20 blur-[120px]" />
        <div className="absolute bottom-[0%] right-[-10%] w-[50%] h-[50%] rounded-full bg-red-900/10 blur-[120px]" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-6 py-3">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-blue-600 rounded-lg flex items-center justify-center font-display font-bold text-xl">
              3D
            </div>
            <span className="font-display font-bold text-lg hidden sm:block tracking-tight">
              ELETRÔNICOS
            </span>
          </motion.div>
          
          <div className="flex gap-4 sm:gap-8 items-center text-xs sm:text-sm">
            <a href="#servicos" className="font-medium hover:text-blue-400 transition-colors uppercase tracking-widest">Serviços</a>
            <a href="#contato" className="font-medium hover:text-red-400 transition-colors uppercase tracking-widest">Contato</a>
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black px-4 py-2 rounded-full font-bold hover:bg-blue-500 hover:text-white transition-all transform hover:scale-105"
            >
              Falar com Técnico
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="space-y-8"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono tracking-widest text-blue-400 uppercase">
              <Zap className="w-3 h-3 fill-current" /> Assistência Técnica de Alta Performance
            </motion.div>
            
            <motion.h1 
              variants={fadeInUp}
              className="font-display text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter"
            >
              EXPANDINDO OS <br /> LIMITES DO SEU <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-red-500">HARDWARE.</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-white/60 max-w-xl font-light leading-relaxed">
              Especialistas em micro-soldagem e reparo de placas em Pelotas. Recuperamos o que outros consideram impossível com precisão milimétrica.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-blue-600 hover:text-white transition-all flex items-center gap-2 group"
              >
                Solicitar Orçamento <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="flex -space-x-2 items-center">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-white/10 flex items-center justify-center overflow-hidden relative">
                    <Image 
                      src={`https://picsum.photos/seed/tech-user-${i}/100/100`} 
                      alt="Testimonial" 
                      fill
                      className="object-cover" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
                <div className="pl-4 flex flex-col justify-center">
                  <span className="text-sm font-bold leading-tight">+500 Clientes</span>
                  <span className="text-[10px] text-white/40 leading-none">Satisfeitos em Pelotas</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative aspect-square lg:aspect-auto h-full min-h-[400px] bg-gradient-to-tl from-blue-500/10 to-red-500/10 rounded-[3rem] border border-white/5 overflow-hidden group shadow-2xl backdrop-blur-3xl"
          >
            {/* Grid Pattern instead of image */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-overlay" />
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 via-transparent to-red-500/5" />
            
            {/* HUD Elements */}
            <div className="absolute top-8 left-8 p-4 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl space-y-2">
              <Cpu className="w-10 h-10 text-blue-400" />
              <div>
                <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Repair Protocol</div>
                <div className="text-sm font-bold">Diagnóstico Ativo</div>
              </div>
            </div>

            <div className="absolute bottom-12 right-12 p-5 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl flex items-center gap-4">
              <div className="w-1.5 h-12 bg-blue-500 rounded-full" />
              <div>
                <div className="text-2xl font-black font-mono">100%</div>
                <div className="text-[10px] text-white/40 uppercase font-mono">Qualidade Tech</div>
              </div>
            </div>
            
            {/* Spinning decorative circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] border border-white/5 rounded-full animate-[spin_20s_linear_infinite] border-dashed" />
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="servicos" className="py-24 px-6 relative">
         <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-500/5 blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="space-y-4">
              <h2 className="text-xs font-mono tracking-[0.3em] text-blue-500 font-bold uppercase">Workstation Protocol</h2>
              <p className="font-display text-4xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[0.9]">TECNOLOGIA <br /> SEM COMPROMISSOS.</p>
            </div>
            <p className="max-w-xs text-white/40 text-sm font-light leading-relaxed">
              Unimos expertise técnica russa com os equipamentos mais avançados do mercado para garantir que seu dispositivo volte à vida melhor do que antes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative h-full bg-white/[0.03] border border-white/5 rounded-[2.5rem] p-8 transition-all hover:bg-white/[0.08] hover:border-blue-500/30 flex flex-col justify-between"
              >
                <div className="space-y-6">
                  <div className="w-16 h-16 rounded-3xl bg-black flex items-center justify-center border border-white/10 group-hover:scale-110 group-hover:bg-blue-600 transition-all duration-500 shadow-lg">
                    {service.icon}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold font-display tracking-tight leading-none">{service.title}</h3>
                    <p className="text-white/40 text-sm font-light leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
                
                <div className="pt-8 flex items-center justify-between">
                  <a 
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-2 text-blue-400 font-bold text-[10px] tracking-widest uppercase hover:text-white transition-colors"
                  >
                    Abrir Chamada <ChevronRight className="w-4 h-4" />
                  </a>
                  <div className="text-[10px] font-mono text-white/10">0{idx + 1}</div>
                </div>
                
                {/* Background Glow */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-500/10 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase / Why Us */}
      <section className="py-24 px-6 overflow-hidden bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <motion.div 
                initial={{ rotate: -2, opacity: 0 }}
                whileInView={{ rotate: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="relative z-10 rounded-[3rem] overflow-hidden border border-white/10 aspect-square shadow-2xl scale-95 bg-gradient-to-br from-blue-500/20 to-red-500/20 backdrop-blur-2xl px-12 flex items-center justify-center"
              >
                <Cpu className="w-32 h-32 text-blue-500/50 animate-pulse" />
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              </motion.div>
              
              <div className="absolute -bottom-8 -left-8 p-10 bg-red-600 rounded-[2.5rem] shadow-2xl space-y-2 hidden md:block">
                <div className="text-5xl font-black font-display">+10 Anos</div>
                <div className="text-xs font-mono uppercase tracking-[0.2em] opacity-80">Experiência Real</div>
              </div>
            </div>

            <div className="space-y-12 order-1 lg:order-2">
              <div className="space-y-4">
                <h2 className="text-xs font-mono tracking-[0.4em] text-red-500 font-bold uppercase">Expertise Protocol</h2>
                <h3 className="font-display text-5xl md:text-6xl font-black tracking-tighter leading-[0.9]">
                  RECUPERANDO O <br /> <span className="text-blue-500">IRRECUPERÁVEL.</span>
                </h3>
              </div>
              
              <div className="grid gap-8">
                {[
                  { title: "Diagnóstico Ultra-Preciso", desc: "Varredura completa de componentes usando softwares de verificação logaria.", icon: <Zap /> },
                  { title: "Micro-Soldagem Avançada", desc: "Intervenção em nível microscópico para reparo de trilhas e componentes SMD.", icon: <ShieldCheck /> },
                  { title: "Ecossistema de Peças", desc: "Acesso global aos fornecedores certificados das maiores marcas.", icon: <Clock /> }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 items-start group">
                    <div className="w-14 h-14 shrink-0 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                      {item.icon}
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xl font-bold tracking-tight">{item.title}</h4>
                      <p className="text-white/40 text-sm font-light leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Huge CTA */}
      <section className="px-6 py-24">
        <div className="max-w-7xl mx-auto relative rounded-[4rem] overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-900 to-red-700 p-12 md:p-32 text-center group">
          <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/matrix-grid/2000/2000')] opacity-5 mix-blend-overlay pointer-events-none" />
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="relative z-10 space-y-10 max-w-3xl mx-auto"
          >
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black font-display leading-[0.8] tracking-tighter">
              DÊ UMA NOVA <br /> VIDA AO SEU <br /> EQUIPAMENTO.
            </h2>
            <p className="text-xl font-light opacity-90 leading-relaxed">
              Não aceite &quot;não tem conserto&quot; como resposta definitiva. Fale com quem é autoridade técnica em Pelotas.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer" 
                className="px-12 py-6 bg-white text-black rounded-full font-black text-xl hover:scale-110 hover:shadow-2xl transition-all"
              >
                Solicitar via WhatsApp
              </a>
              <a 
                href="tel:+555381331250"
                className="px-12 py-6 bg-black text-white rounded-full font-black text-xl hover:scale-110 hover:shadow-2xl transition-all"
              >
                Ligar Instantaneamente
              </a>
            </div>
          </motion.div>
          
          {/* Animated Glows */}
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-blue-400/20 blur-[120px] animate-pulse" />
          <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-red-400/20 blur-[120px] animate-pulse delay-700" />
        </div>
      </section>

      {/* Unified Footer */}
      <footer id="contato" className="bg-black border-t border-white/5 pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-16 mb-32">
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-blue-600 rounded-xl flex items-center justify-center font-display font-bold text-2xl shadow-lg">
                  3D
                </div>
                <span className="font-display font-bold text-2xl tracking-tighter">
                  ELETRÔNICOS
                </span>
              </div>
              <p className="text-white/40 text-lg font-light leading-relaxed max-w-sm">
                A referência em tecnologia e reparo especializado em Pelotas, RS. Liderado por Yuri Corrêa.
              </p>
              <div className="flex gap-4">
                <a href="https://www.instagram.com/3deletro" target="_blank" className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-blue-600 hover:scale-110 transition-all border border-white/5">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="https://www.facebook.com/share/1HLY4FPR3D/" target="_blank" className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-blue-600 hover:scale-110 transition-all border border-white/5">
                  <Facebook className="w-6 h-6" />
                </a>
              </div>
            </div>

            <div className="space-y-8">
              <h4 className="text-xs font-mono tracking-[0.4em] uppercase text-white/30">Localização</h4>
              <div className="flex gap-4 items-start group cursor-default">
                <MapPin className="w-6 h-6 text-red-500 shrink-0 group-hover:scale-125 transition-transform" />
                <span className="text-sm font-light text-white/60 leading-relaxed">
                  Rua Lobo da Costa, 520, Centro<br />
                  Pelotas RS, 96010-150<br />
                  Lojas 414 • 413 • 412
                </span>
              </div>
            </div>

            <div className="space-y-8">
              <h4 className="text-xs font-mono tracking-[0.4em] uppercase text-white/30">Protocolo de Contato</h4>
              <div className="space-y-6">
                <div className="flex gap-4 items-center group">
                  <Phone className="w-6 h-6 text-blue-500 shrink-0 group-hover:scale-125 transition-transform" />
                  <a href="tel:+555381331250" className="text-sm font-bold text-white/60 hover:text-white transition-colors">+55 53 8133-1250</a>
                </div>
                <div className="flex gap-4 items-center group">
                  <Clock className="w-6 h-6 text-green-500 shrink-0 group-hover:scale-125 transition-transform" />
                  <span className="text-sm font-light text-white/60">Seg - Sex: 09h às 18h<br />Sábado: 09h às 13h</span>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h4 className="text-xs font-mono tracking-[0.4em] uppercase text-white/30">Mapa do Site</h4>
              <ul className="space-y-4 text-xs font-mono tracking-widest text-white/40 uppercase">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Start Protocol</a></li>
                <li><a href="#servicos" className="hover:text-blue-400 transition-colors">Service Grid</a></li>
                <li><a href="#contato" className="hover:text-blue-400 transition-colors">Contact Terminal</a></li>
                <li><a href={whatsappUrl} className="hover:text-blue-400 transition-colors">Open Ticket</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-mono tracking-[0.4em] text-white/10 uppercase">
            <p>© 2025 3D ELETRÔNICOS PELOTAS. REPARO DE NÍVEL MILITAR.</p>
            <div className="flex gap-8">
              <span className="hover:text-blue-500 transition-colors cursor-help">Security Protocol</span>
              <span className="hover:text-blue-500 transition-colors cursor-help">Tech Docs</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
