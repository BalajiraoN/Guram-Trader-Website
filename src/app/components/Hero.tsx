
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

// Floating particles component
const FloatingParticles = () => {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    delay: Math.random() * 5,
    duration: Math.random() * 10 + 15,
    x: Math.random() * 100,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-[#DAA520]/20"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            bottom: '-10px',
          }}
          animate={{
            y: [0, -800],
            opacity: [0, 0.8, 0],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
};

export const Hero = () => {
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <div id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <motion.div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1681413290585-42a32a5dcab6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwYmFja2dyb3VuZCUyMGRhcmt8ZW58MXx8fHwxNzcwNDgzNDAzfDA&ixlib=rb-4.1.0&q=80&w=1920")'
        }}
      >
        <div className="absolute inset-0 bg-[#0A1E40]/70 mix-blend-multiply" />
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-[#0A1E40] via-transparent to-transparent opacity-80"
          animate={{
            opacity: [0.7, 0.85, 0.7],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>

      {/* Floating Particles */}
      <FloatingParticles />

      {/* Animated gradient overlay */}
      <motion.div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, transparent 0%, rgba(10,30,64,0.3) 100%)',
        }}
        animate={{
          background: [
            'radial-gradient(circle at 30% 30%, transparent 0%, rgba(10,30,64,0.3) 100%)',
            'radial-gradient(circle at 70% 70%, transparent 0%, rgba(10,30,64,0.3) 100%)',
            'radial-gradient(circle at 30% 30%, transparent 0%, rgba(10,30,64,0.3) 100%)',
          ],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h2
            variants={itemVariants}
            className="text-[#DAA520] font-bold text-lg md:text-xl uppercase tracking-[0.2em] mb-4"
          >
            <motion.span
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {t('hero', 'welcome')}
            </motion.span>
          </motion.h2>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
          >
            <motion.span
              animate={{
                textShadow: [
                  '0 0 0px rgba(218,165,32,0)',
                  '0 0 30px rgba(218,165,32,0.5)',
                  '0 0 0px rgba(218,165,32,0)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              GURAM{' '}
            </motion.span>
            <motion.span
              className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#DAA520]"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              style={{ backgroundSize: '200% 200%' }}
            >
              TRADERS
            </motion.span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-10 font-light leading-relaxed"
          >
            {t('hero', 'subtitle')}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.a
              href="#services"
              className="relative px-8 py-4 bg-[#DAA520] text-[#0A1E40] font-bold rounded-lg overflow-hidden flex items-center justify-center gap-2 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Button glow effect */}
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-[#FFD700] to-[#DAA520]"
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="relative z-10 flex items-center gap-2">
                {t('hero', 'explore')}
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight size={20} />
                </motion.span>
              </span>
            </motion.a>

            <motion.a
              href="#contact"
              className="relative px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg overflow-hidden group"
              whileHover={{
                scale: 1.05,
                backgroundColor: 'rgba(255,255,255,0.1)',
              }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.span
                className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300"
              />
              <span className="relative z-10">{t('hero', 'contact')}</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>


    </div>
  );
};
