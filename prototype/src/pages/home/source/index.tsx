import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { ChevronDown, ChevronUp, MessageCircle, Sparkles, CarFront, Droplets, HeartHandshake } from 'lucide-react';
import { DisplayImage } from '@/core/DisplayImage';
import { initPage } from '@/core/page-entry';

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const Hero = () => {
  return (
    <section className="relative min-h-[100vh] flex flex-col items-center justify-center bg-background-app overflow-hidden px-6 pt-[var(--safe-area-inset-top)] pb-12 text-center">
      {/* Background Array */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-30">
        <svg viewBox="0 0 400 400" className="w-full max-w-[500px] text-accent-gold animate-[spin_60s_linear_infinite]">
          {/* Delicate golden SVG lines representing Five Elements formations */}
          <circle cx="200" cy="200" r="180" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="200" cy="200" r="140" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="200,60 333,245 86,145 314,145 67,245" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          <polygon points="200,20 380,150 310,360 90,360 20,150" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <motion.div 
        className="relative z-10 flex flex-col items-center w-full max-w-[var(--content-max-width)]"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 
          variants={fadeUpVariant}
          className="text-accent-gold"
          style={{ 
            fontFamily: 'var(--font-family-display)', 
            fontSize: 'var(--font-size-display)',
            fontWeight: 'var(--font-weight-display)',
            letterSpacing: 'var(--letter-spacing-display)'
          }}
        >
          開運不求人
        </motion.h1>
        <motion.p 
          variants={fadeUpVariant}
          className="mt-4 text-text-primary"
          style={{ 
            fontFamily: 'var(--font-family-body)', 
            fontSize: 'var(--font-size-body-lg)',
            letterSpacing: 'var(--letter-spacing-body-lg)'
          }}
        >
          一噴一擦天庫降臨，五行歸一陣法成。
        </motion.p>

        <motion.div variants={fadeUpVariant} className="relative w-64 h-64 my-12 flex items-center justify-center">
          {/* Pulsing 5-element array around the car */}
          <motion.div 
            className="absolute inset-0 rounded-full border border-accent-gold"
            animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div 
            className="absolute inset-4 rounded-full border border-accent-gold"
            animate={{ scale: [1, 1.05, 1], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          />
          {/* Car silhouette */}
          <svg className="w-32 h-32 text-text-primary z-10" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5H6.5c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.85 7h10.29l1.08 3.11H5.77L6.85 7zM19 17H5v-5h14v5z" />
            <circle cx="7.5" cy="14.5" r="1.5" />
            <circle cx="16.5" cy="14.5" r="1.5" />
          </svg>
        </motion.div>

        <motion.p variants={fadeUpVariant} className="text-text-secondary text-sm mb-8">
          財富是結果，機緣才是起點。
        </motion.p>

        <motion.div variants={fadeUpVariant} className="flex flex-col sm:flex-row gap-4 w-full justify-center px-4">
          <button 
            className="w-full sm:w-auto px-6 py-4 rounded-md border border-accent-gold text-accent-gold bg-transparent font-medium active:bg-accent-gold/10 transition-colors"
            onClick={() => document.getElementById('numerology')?.scrollIntoView({ behavior: 'smooth' })}
          >
            了解開運原理
          </button>
          <button 
            className="w-full sm:w-auto px-6 py-4 rounded-md bg-accent-gold text-button-text-primary font-bold shadow-[var(--glow-gold)] active:bg-accent-gold-dim transition-colors"
            onClick={() => (window as any).App?.transitionTo('purchase')}
          >
            立即請領 NT$1,500
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}

const LifeNeeds = () => {
  return (
    <section className="py-20 px-6 bg-background-surface">
      <motion.div 
        className="max-w-[var(--content-max-width)] mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.h2 
          variants={fadeUpVariant}
          className="text-text-primary mb-12 text-center"
          style={{ fontFamily: 'var(--font-family-h2)', fontSize: 'var(--font-size-h2)' }}
        >
          有能力，不代表有機會。
        </motion.h2>

        <div className="space-y-6">
          {[
            "拜訪客戶卻沒有訂單",
            "合作臨時變卦",
            "努力卻缺少貴人"
          ].map((text, i) => (
            <motion.div key={i} variants={fadeUpVariant} className="relative bg-background-app p-6 rounded-r-lg border-l-2 border-accent-gold shadow-md flex items-center">
              <p className="text-text-primary text-lg" style={{ fontFamily: 'var(--font-family-body-lg)' }}>{text}</p>
            </motion.div>
          ))}
        </div>

        <motion.p 
          variants={fadeUpVariant}
          className="mt-12 text-center text-accent-gold italic text-lg"
          style={{ fontFamily: 'var(--font-family-body-lg)' }}
        >
          求財之前，更值得為人生機緣祈福。
        </motion.p>
      </motion.div>
    </section>
  );
}

const Numerology = () => {
  const [activeNode, setActiveNode] = useState<'life' | 'travel' | 'career' | 'wealth'>('life');
  const palaces = {
    life: { title: '命宮', desc: '自身能力與核心特質，萬物之本。' },
    travel: { title: '遷移宮', desc: '外出際遇與外部機緣，汽車祈願法器的設計起源。' },
    career: { title: '官祿宮', desc: '事業發展與職場順逆。' },
    wealth: { title: '財帛宮', desc: '財富格局與理財機遇。' }
  };

  return (
    <section id="numerology" className="py-20 px-6 bg-background-app">
      <motion.div 
        className="max-w-[var(--content-max-width)] mx-auto flex flex-col items-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.h2 variants={fadeUpVariant} className="text-accent-gold mb-12 text-center" style={{ fontFamily: 'var(--font-family-h2)', fontSize: 'var(--font-size-h2)' }}>
          專業命理
        </motion.h2>

        {/* Interactive Diagram */}
        <motion.div variants={fadeUpVariant} className="relative w-full max-w-[320px] aspect-square mb-8 select-none">
          <svg viewBox="0 0 320 320" className="w-full h-full">
            {/* Connecting lines */}
            <line x1="160" y1="40" x2="160" y2="280" stroke="var(--accent-gold)" strokeWidth="1" opacity="0.3" />
            <line x1="40" y1="160" x2="280" y2="160" stroke="var(--accent-gold)" strokeWidth="1" opacity="0.3" />
            
            <circle cx="160" cy="160" r="60" fill="var(--background-surface)" stroke="var(--accent-gold)" strokeWidth="1" />
            
            {/* Center Text */}
            <text x="160" y="155" textAnchor="middle" fill="var(--accent-gold)" fontSize="18" fontWeight="bold" fontFamily="var(--font-family-h3)" alignmentBaseline="middle">
              {palaces[activeNode].title}
            </text>
            
            {/* Nodes */}
            <g transform="translate(160, 40)" onClick={() => setActiveNode('career')} className="cursor-pointer">
              <circle cx="0" cy="0" r="24" fill={activeNode === 'career' ? 'var(--accent-gold)' : 'var(--background-app)'} stroke="var(--accent-gold)" strokeWidth="1.5" className="transition-colors duration-300" />
              <text x="0" y="1" textAnchor="middle" fill={activeNode === 'career' ? 'var(--button-text-primary)' : 'var(--text-primary)'} fontSize="16" fontFamily="var(--font-family-body)" alignmentBaseline="middle" className="transition-colors duration-300">官</text>
            </g>
            <g transform="translate(160, 280)" onClick={() => setActiveNode('wealth')} className="cursor-pointer">
              <circle cx="0" cy="0" r="24" fill={activeNode === 'wealth' ? 'var(--accent-gold)' : 'var(--background-app)'} stroke="var(--accent-gold)" strokeWidth="1.5" className="transition-colors duration-300" />
              <text x="0" y="1" textAnchor="middle" fill={activeNode === 'wealth' ? 'var(--button-text-primary)' : 'var(--text-primary)'} fontSize="16" fontFamily="var(--font-family-body)" alignmentBaseline="middle" className="transition-colors duration-300">財</text>
            </g>
            <g transform="translate(40, 160)" onClick={() => setActiveNode('life')} className="cursor-pointer">
              <circle cx="0" cy="0" r="24" fill={activeNode === 'life' ? 'var(--accent-gold)' : 'var(--background-app)'} stroke="var(--accent-gold)" strokeWidth="1.5" className="transition-colors duration-300" />
              <text x="0" y="1" textAnchor="middle" fill={activeNode === 'life' ? 'var(--button-text-primary)' : 'var(--text-primary)'} fontSize="16" fontFamily="var(--font-family-body)" alignmentBaseline="middle" className="transition-colors duration-300">命</text>
            </g>
            <g transform="translate(280, 160)" onClick={() => setActiveNode('travel')} className="cursor-pointer">
              <circle cx="0" cy="0" r="24" fill={activeNode === 'travel' ? 'var(--accent-gold)' : 'var(--background-app)'} stroke="var(--accent-gold)" strokeWidth="1.5" className="transition-colors duration-300" />
              <text x="0" y="1" textAnchor="middle" fill={activeNode === 'travel' ? 'var(--button-text-primary)' : 'var(--text-primary)'} fontSize="16" fontFamily="var(--font-family-body)" alignmentBaseline="middle" className="transition-colors duration-300">遷</text>
            </g>
          </svg>
        </motion.div>

        <motion.div 
          key={activeNode}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="min-h-[60px] text-center px-4"
        >
          <p className="text-text-primary text-base" style={{ fontFamily: 'var(--font-family-body)' }}>
            {palaces[activeNode].desc}
          </p>
        </motion.div>
        
        <motion.p variants={fadeUpVariant} className="mt-8 text-sm text-text-secondary text-center">
          以《紫微斗數全書》三方四正思想解析。命宮與遷移宮互為對宮。
        </motion.p>
      </motion.div>
    </section>
  )
}

const HeavenlyArray = () => {
  return (
    <section className="py-20 px-6 bg-[var(--bg-gradient-surface)] overflow-hidden">
      <motion.div 
        className="max-w-[var(--content-max-width)] mx-auto flex flex-col items-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.h2 variants={fadeUpVariant} className="text-text-primary mb-12 text-center" style={{ fontFamily: 'var(--font-family-h2)', fontSize: 'var(--font-size-h2)' }}>
          天庫陣法
        </motion.h2>
        <motion.p variants={fadeUpVariant} className="text-center text-text-secondary mb-12">
          承玉皇四殿下欽賜天庫的品牌信仰，將加持及疏文祈福的茉莉花水融入鍍膜。
        </motion.p>
        
        <motion.div variants={fadeUpVariant} className="grid grid-cols-2 gap-y-10 gap-x-4 mb-16 w-full max-w-[320px]">
          <div className="flex flex-col items-center">
            <CarFront className="w-10 h-10 text-accent-gold mb-3 opacity-90" strokeWidth={1.5} />
            <span className="text-text-primary text-sm font-medium">以車為陣基</span>
          </div>
          <div className="flex flex-col items-center">
            <Sparkles className="w-10 h-10 text-accent-gold mb-3 opacity-90" strokeWidth={1.5} />
            <span className="text-text-primary text-sm font-medium">以花為陣引</span>
          </div>
          <div className="flex flex-col items-center">
            <Droplets className="w-10 h-10 text-accent-gold mb-3 opacity-90" strokeWidth={1.5} />
            <span className="text-text-primary text-sm font-medium">以膜為陣衣</span>
          </div>
          <div className="flex flex-col items-center">
            <HeartHandshake className="w-10 h-10 text-accent-gold mb-3 opacity-90" strokeWidth={1.5} />
            <span className="text-text-primary text-sm font-medium">以功德善願為陣心</span>
          </div>
        </motion.div>

        {/* Rotating array graphic */}
        <motion.div variants={fadeUpVariant} className="relative w-64 h-64 animate-[spin_40s_linear_infinite]">
          <svg viewBox="0 0 200 200" className="w-full h-full text-accent-gold opacity-60">
            <polygon points="100,10 186.6,50 186.6,150 100,190 13.4,150 13.4,50" fill="none" stroke="currentColor" strokeWidth="1" />
            <polygon points="100,25 170,145 30,145" fill="none" stroke="currentColor" strokeWidth="1" />
            <polygon points="100,175 170,55 30,55" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="100" cy="100" r="40" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}

const FiveFortunes = () => {
  const [activeNode, setActiveNode] = useState(0);
  const fortunes = [
    { title: '智運', desc: '破局智慧' },
    { title: '緣運', desc: '貴人相助' },
    { title: '機運', desc: '翻身機緣' },
    { title: '財運', desc: '起家財源' },
    { title: '福運', desc: '積善福德' }
  ];

  return (
    <section className="py-20 px-6 bg-background-app">
      <motion.div 
        className="max-w-[var(--content-max-width)] mx-auto flex flex-col items-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.h2 variants={fadeUpVariant} className="text-accent-gold mb-12 text-center" style={{ fontFamily: 'var(--font-family-h2)', fontSize: 'var(--font-size-h2)' }}>
          天庫五運
        </motion.h2>

        <motion.div variants={fadeUpVariant} className="relative w-full max-w-[280px] aspect-square mb-8 select-none">
          <svg viewBox="0 0 280 280" className="w-full h-full absolute inset-0">
            <circle cx="140" cy="140" r="110" fill="none" stroke="var(--accent-gold)" strokeWidth="1" opacity="0.2" />
          </svg>
          
          {fortunes.map((fortune, index) => {
            const angle = (index * 72 - 90) * (Math.PI / 180);
            const r = 110;
            const x = 140 + r * Math.cos(angle);
            const y = 140 + r * Math.sin(angle);
            const isActive = activeNode === index;
            
            return (
              <div 
                key={index}
                onClick={() => setActiveNode(index)}
                className={`absolute w-14 h-14 -ml-7 -mt-7 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 ${isActive ? 'bg-accent-gold shadow-[var(--glow-gold)] scale-110' : 'bg-background-surface border border-accent-gold/40'}`}
                style={{ left: `${(x/280)*100}%`, top: `${(y/280)*100}%` }}
              >
                <span className={`text-sm font-medium ${isActive ? 'text-button-text-primary' : 'text-accent-gold-dim'}`}>
                  {fortune.title}
                </span>
              </div>
            )
          })}
          
          {/* Central Active Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeNode}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="text-center"
              >
                <span className="block text-accent-gold text-lg mb-1 font-medium">{fortunes[activeNode].title}</span>
                <span className="block text-text-primary">{fortunes[activeNode].desc}</span>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.p variants={fadeUpVariant} className="mt-8 text-center text-text-primary text-lg" style={{ fontFamily: 'var(--font-family-body-lg)' }}>
          願出門逢貴人，行路遇機緣。
        </motion.p>
      </motion.div>
    </section>
  )
}

const DIYApplication = () => {
  return (
    <section className="py-20 px-6 bg-background-surface">
      <motion.div 
        className="max-w-[var(--content-max-width)] mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.h2 variants={fadeUpVariant} className="text-text-primary mb-12 text-center" style={{ fontFamily: 'var(--font-family-h2)', fontSize: 'var(--font-size-h2)' }}>
          DIY自主啟陣
        </motion.h2>

        <div className="space-y-8 mb-12 relative pl-2">
          <div className="absolute left-8 top-6 bottom-6 w-px bg-accent-gold opacity-20"></div>
          
          {[
            { step: 1, title: "洗淨愛車", desc: "濕上、乾上皆可，徹底清除表面髒污。" },
            { step: 2, title: "噴擦啟動", desc: "每片車門大小噴2～3下，以纖維布均勻擦拭。" },
            { step: 3, title: "翻面收淨", desc: "再將纖維布翻至乾淨面，輕輕收淨殘餘藥劑。" }
          ].map((item) => (
            <motion.div key={item.step} variants={fadeUpVariant} className="relative flex gap-6 items-start">
              <div className="w-12 h-12 shrink-0 rounded-full bg-background-app border border-accent-gold flex items-center justify-center z-10 text-accent-gold font-bold">
                {item.step}
              </div>
              <div className="pt-2">
                <h3 className="text-accent-gold text-lg mb-1 font-medium">{item.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fadeUpVariant} className="bg-background-app border border-accent-gold rounded-full py-4 px-6 text-center shadow-[var(--glow-gold)] mx-auto">
          <span className="text-accent-gold font-bold text-base sm:text-lg">一噴一擦陣法成，翻面收淨迎好運。</span>
        </motion.div>
      </motion.div>
    </section>
  )
}

const FourMethods = () => {
  const methods = [
    { title: '洗車立願', desc: '有所求', icon: '🙏' },
    { title: '洗塵辭舊', desc: '遇不順', icon: '✨' },
    { title: '加強祈願', desc: '逢初一', icon: '🌙' },
    { title: '行善修福', desc: '遇天赦', icon: '🕊️' }
  ];

  return (
    <section className="py-20 px-6 bg-background-app">
      <motion.div 
        className="max-w-[var(--content-max-width)] mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.h2 variants={fadeUpVariant} className="text-accent-gold mb-12 text-center" style={{ fontFamily: 'var(--font-family-h2)', fontSize: 'var(--font-size-h2)' }}>
          自主開運四法
        </motion.h2>
        
        <div className="grid grid-cols-2 gap-4">
          {methods.map((m, i) => (
            <motion.div key={i} variants={fadeUpVariant} className="bg-background-surface border border-border-dark p-6 rounded-lg text-center flex flex-col items-center">
              <span className="text-3xl mb-4 grayscale opacity-80">{m.icon}</span>
              <h3 className="text-accent-gold text-lg mb-1 font-medium">{m.title}</h3>
              <p className="text-text-secondary text-sm">{m.desc}</p>
            </motion.div>
          ))}
        </div>
        <motion.p variants={fadeUpVariant} className="text-center text-text-secondary mt-8 text-sm">
          不要求每次祈願重新鍍膜，心誠則靈。
        </motion.p>
      </motion.div>
    </section>
  )
}

const ProductSales = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  
  const faqs = [
    { q: "一瓶可以使用多久？", a: "首次施工使用100ml，剩餘200ml供日常維護，正常使用約可維持半年至一年。" },
    { q: "鍍膜會傷車漆嗎？", a: "不會，我們的配方為溫和的水性鍍膜，不含研磨劑，保護車漆同時增加光澤。" },
    { q: "機車也可以使用嗎？", a: "可以的，只要是有金屬烤漆的表面皆可使用。" },
  ];

  return (
    <section className="py-20 px-6 bg-background-surface pb-32">
      <motion.div 
        className="max-w-[var(--content-max-width)] mx-auto flex flex-col items-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        {/* Product Image Placeholder */}
        <motion.div variants={fadeUpVariant} className="w-full max-w-[320px] aspect-[3/4] relative rounded-lg overflow-hidden border border-accent-gold mb-8 bg-background-app shadow-lg">
          <DisplayImage 
            src={'/ojo-assets/ojo_img_1f8c9b0ae3a5.jpg'}
            alt="玉皇秘術・御陣五行鍍膜"
          />
        </motion.div>

        <motion.h2 variants={fadeUpVariant} className="text-text-primary text-2xl mb-2 font-bold text-center" style={{ fontFamily: 'var(--font-family-display)' }}>
          玉皇秘術・御陣五行鍍膜
        </motion.h2>
        <motion.div variants={fadeUpVariant} className="text-accent-gold text-xl font-bold mb-6">
          300ml ｜ NT$1,500
        </motion.div>

        <motion.ul variants={fadeUpVariant} className="text-text-secondary space-y-2 mb-8 text-center text-sm sm:text-base">
          <li>捍衛者五倍濃縮配方</li>
          <li>首次施工100ml，剩餘200ml日常維護</li>
        </motion.ul>

        <motion.div variants={fadeUpVariant} className="bg-background-app border border-accent-gold/50 p-4 rounded-md mb-8 w-full max-w-[320px] text-center">
          <span className="text-accent-gold font-bold text-sm sm:text-base">🎁 加贈 2027整年度天赦日祈願法會</span>
        </motion.div>

        <motion.button 
          variants={fadeUpVariant}
          className="w-full max-w-[320px] py-4 rounded-md bg-accent-gold text-button-text-primary font-bold text-lg mb-16 shadow-[var(--glow-gold-strong)] active:scale-[0.98] transition-transform"
          onClick={() => (window as any).App?.transitionTo('purchase')}
        >
          立即請領 NT$1,500
        </motion.button>

        {/* FAQ Accordion */}
        <motion.div variants={fadeUpVariant} className="w-full">
          <h3 className="text-accent-gold text-xl mb-6 text-center border-b border-border-dark pb-4 font-medium">常見問題 FAQ</h3>
          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-border-dark pb-2">
                <button 
                  className="w-full flex justify-between items-center text-left py-4"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="text-text-primary font-medium pr-4">{faq.q}</span>
                  {openFaq === i ? <ChevronUp className="text-accent-gold shrink-0" /> : <ChevronDown className="text-text-secondary shrink-0" />}
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-4 text-text-secondary text-sm leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

const BrandMission = () => {
  return (
    <section className="py-24 px-6 bg-background-app text-center border-t border-border-dark pb-40">
      <motion.div 
        className="max-w-[var(--content-max-width)] mx-auto flex flex-col items-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.h2 variants={fadeUpVariant} className="text-2xl sm:text-3xl mb-12 leading-relaxed" style={{ fontFamily: 'var(--font-family-display)' }}>
          <span className="block text-text-primary mb-4">希望，</span>
          <span className="block text-text-primary mb-4">不應該是一種奢侈品。</span>
          <span className="block text-accent-gold">求財，不應先傷財。</span>
        </motion.h2>
        
        <motion.p variants={fadeUpVariant} className="text-text-secondary tracking-[0.3em] mb-20 text-lg">
          天庫共享・天下起家
        </motion.p>

        <motion.div variants={fadeUpVariant} className="text-xs text-text-secondary opacity-50 space-y-1">
          <p>MARS綠色洗車實驗所</p>
          <p>© {new Date().getFullYear()} MARS. All rights reserved.</p>
        </motion.div>
      </motion.div>
    </section>
  )
}

const GlobalFixedElements = () => {
  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#08070D]/90 backdrop-blur-md border-t border-border-dark" style={{ paddingBottom: 'var(--safe-area-inset-bottom)' }}>
        <div className="max-w-[var(--content-max-width)] mx-auto px-4 py-3 flex items-center justify-between gap-6">
          <div className="flex flex-col shrink-0">
            <span className="text-[10px] text-text-secondary mb-0.5">五行鍍膜</span>
            <span className="text-accent-gold font-bold text-lg">NT$1,500</span>
          </div>
          <button 
            className="flex-1 max-w-[200px] py-3 rounded-md bg-accent-gold text-button-text-primary font-bold shadow-[var(--glow-gold)] active:bg-accent-gold-dim transition-colors"
            onClick={() => (window as any).App?.transitionTo('purchase')}
          >
            立即請領
          </button>
        </div>
      </div>
      
      {/* LINE FAB */}
      <button 
        className="fixed right-4 z-50 w-14 h-14 bg-[#06C755] rounded-full flex items-center justify-center shadow-lg shadow-black/50 active:scale-95 transition-transform"
        style={{ bottom: 'calc(80px + var(--safe-area-inset-bottom))' }}
        onClick={() => (window as any).App?.transitionTo('line_messaging')}
        aria-label="LINE私訊"
      >
        <MessageCircle className="text-white w-7 h-7" />
      </button>
    </>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background-app text-text-primary font-[family-name:var(--font-family-body)] selection:bg-accent-gold selection:text-button-text-primary overflow-x-hidden">
      <Hero />
      <LifeNeeds />
      <Numerology />
      <HeavenlyArray />
      <FiveFortunes />
      <DIYApplication />
      <FourMethods />
      <ProductSales />
      <BrandMission />
      <GlobalFixedElements />
    </div>
  );
}

initPage(Home);
