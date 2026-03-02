import { motion } from 'motion/react';
import { Code2, Sparkles, Rocket, GraduationCap, User } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import mifoto from '../../assets/img/galia2.png'


const highlights = [
  {
    icon: GraduationCap,
    title: 'Educación',
    description: 'Estudiante de último año comprometida con la excelencia académica',
    color: 'from-cyan-500 to-blue-500'
  },
  {
    icon: Code2,
    title: 'Desarrollo',
    description: 'Aprendiendo las últimas tecnologías y mejores prácticas',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Sparkles,
    title: 'Creatividad',
    description: 'Combinando diseño y funcionalidad en cada proyecto',
    color: 'from-emerald-500 to-teal-500'
  },
  {
    icon: Rocket,
    title: 'Innovación',
    description: 'Buscando soluciones creativas a problemas complejos',
    color: 'from-orange-500 to-red-500'
  }
];

interface AboutSectionProps {
  profileImage: string;
}

export function AboutSection({ profileImage }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
            <User className="w-4 h-4 text-primary" />
            <span className="text-primary text-sm">SOBRE MÍ</span>
          </div>
          <h2 className="text-5xl md:text-6xl mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Conóceme
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative group"
          >
            {/* Glowing border effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary opacity-50 blur-2xl group-hover:opacity-75 transition-opacity duration-500" />
            
            <div className="relative">
              {/* Rotating border */}
              <motion.div
                className="absolute inset-0 rounded-3xl"
                style={{
                  background: 'linear-gradient(45deg, var(--primary), var(--accent), var(--primary))',
                  padding: '3px',
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                <div className="w-full h-full bg-background rounded-3xl" />
              </motion.div>

              {/* Image */}
              <div className="relative rounded-3xl overflow-hidden">
                <ImageWithFallback
                  src={mifoto}
                  alt="Galia Almaraz Jaillita"
                  className="relative w-full aspect-square object-cover"
                  query="professional student technology"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                
                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-primary/50 rounded-tl-3xl" />
                <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-accent/50 rounded-br-3xl" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              <div className="relative bg-card/50 backdrop-blur-xl border border-primary/20 rounded-2xl p-6">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent rounded-tr-2xl" />
                <p className="text-lg leading-relaxed text-foreground/90 relative z-10">
                  Soy <span className="text-primary font-semibold">Galia Almaraz Jaillita</span>, 
                  estudiante de último año en la Universidad Adventista de Bolivia. Mi pasión 
                  por la tecnología me impulsa a aprender constantemente y a enfrentar nuevos 
                  desafíos.
                </p>
              </div>

              <div className="relative bg-card/50 backdrop-blur-xl border border-primary/20 rounded-2xl p-6">
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-accent/10 to-transparent rounded-bl-2xl" />
                <p className="text-lg leading-relaxed text-foreground/90 relative z-10">
                  Me especializo en crear soluciones tecnológicas innovadoras, combinando
                  conocimientos técnicos con creatividad para desarrollar proyectos que
                  marquen la diferencia en el mundo digital.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="group relative"
                >
                  {/* Glow effect on hover */}
                  <div className={`absolute -inset-1 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500 rounded-2xl`} />
                  
                  <div className="relative bg-card/50 backdrop-blur-xl border border-primary/20 rounded-2xl p-5 hover:border-primary/50 transition-all">
                    <div className="relative mb-3">
                      <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-20 blur-lg`} />
                      <div className="relative p-2 bg-secondary/50 rounded-lg w-fit border border-primary/20">
                        <item.icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <h3 className="mb-2 text-primary">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                    
                    {/* Corner decoration */}
                    <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-primary/5 to-transparent rounded-br-2xl" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
