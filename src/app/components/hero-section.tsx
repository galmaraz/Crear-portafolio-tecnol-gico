import { motion } from 'motion/react';
import { Github, Linkedin, Mail, Download, Terminal, Code, Cpu } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary/50 to-background relative overflow-hidden">
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,217,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,217,255,0.05)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_100%)]" />
      
      {/* Animated particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-primary rounded-full"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: 0
          }}
          animate={{
            y: [null, Math.random() * window.innerHeight],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: Math.random() * 10 + 5,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}

      {/* Glowing orbs */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, #00d9ff 0%, transparent 70%)',
          filter: 'blur(80px)',
          top: '10%',
          left: '10%'
        }}
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)',
          filter: 'blur(80px)',
          bottom: '10%',
          right: '10%'
        }}
        animate={{
          x: [0, -100, 0],
          y: [0, 100, 0],
          scale: [1, 1.3, 1]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Floating code symbols */}
          <div className="absolute -left-20 top-20 opacity-20">
            <motion.div
              animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <Terminal className="w-16 h-16 text-primary" />
            </motion.div>
          </div>
          <div className="absolute -right-20 bottom-20 opacity-20">
            <motion.div
              animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
            >
              <Code className="w-16 h-16 text-accent" />
            </motion.div>
          </div>
          <div className="absolute left-1/2 -top-10 opacity-20">
            <motion.div
              animate={{ y: [0, -15, 0], rotate: [0, 15, 0] }}
              transition={{ duration: 7, repeat: Infinity }}
            >
              <Cpu className="w-20 h-20 text-primary" />
            </motion.div>
          </div>

          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block mb-6 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full backdrop-blur-sm">
                <span className="text-primary">{'<developer />'}</span>
              </div>
            </motion.div>

            <motion.h1
              className="text-6xl md:text-8xl mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent font-bold"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{
                textShadow: '0 0 80px rgba(0, 217, 255, 0.3)'
              }}
            >
              Galia Almaraz
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-8"
            >
              <div className="text-2xl md:text-3xl mb-2 text-primary/90">
                <motion.span
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {'>'}_
                </motion.span>{' '}
                Estudiante de Tecnología
              </div>
              <div className="text-lg md:text-xl text-muted-foreground">
                Universidad Adventista de Bolivia | Último Año
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mb-12 max-w-2xl mx-auto"
            >
              <div className="p-6 bg-card/50 backdrop-blur-xl border border-primary/20 rounded-2xl shadow-[0_0_50px_rgba(0,217,255,0.1)]">
                <p className="text-lg text-foreground/80">
                  Creando el futuro con código, diseño y tecnología. 
                  Transformando ideas en experiencias digitales innovadoras.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-4 justify-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <a
                href="#contact"
                className="group relative px-8 py-4 bg-primary text-primary-foreground rounded-xl overflow-hidden transition-all hover:shadow-[0_0_40px_rgba(0,217,255,0.6)]"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative z-10 flex items-center gap-2">
                  Iniciar Proyecto
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </span>
              </a>
              <a
                href="#projects"
                className="px-8 py-4 border-2 border-primary/50 text-primary rounded-xl hover:bg-primary/10 transition-all backdrop-blur-sm hover:shadow-[0_0_30px_rgba(0,217,255,0.3)]"
              >
                Ver Proyectos
              </a>
            </motion.div>

            <motion.div
              className="flex gap-6 justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              {[
                { icon: Github, href: 'https://github.com', label: 'GitHub' },
                { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:galia@example.com', label: 'Email' },
                { icon: Download, href: '#', label: 'CV' }
              ].map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="p-4 bg-secondary/50 backdrop-blur-sm border border-primary/20 rounded-xl hover:bg-primary/20 hover:border-primary/50 transition-all hover:shadow-[0_0_20px_rgba(0,217,255,0.4)]"
                  aria-label={social.label}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                >
                  <social.icon className="w-6 h-6 text-primary" />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Animated scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-8 h-14 border-2 border-primary/50 rounded-full flex justify-center pt-3 shadow-[0_0_20px_rgba(0,217,255,0.3)]">
          <motion.div
            className="w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_rgba(0,217,255,0.8)]"
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
