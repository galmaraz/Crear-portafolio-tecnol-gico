import { motion } from 'motion/react';
import { ExternalLink, Github, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import viedma from '../../assets/img/viedma.png'
import isp from '../../assets/img/isp.png'
import lavanderia from '../../assets/img/lavanderia.png'
import sonrisa from '../../assets/img/sonrisa.png'


const projects = [
  {
    title: 'Sistema de Gestión de Lavanderia',
    description: 'Plataforma web para la gestion de lavanderia de la UAB',
    image: lavanderia,
    tags: ['React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/piano7check/g4-lavanderia.git',
    demo: 'https://github.com/piano7check/g4-lavanderia.git',
    color: 'from-cyan-500/20 to-blue-500/20'
  },
  {
    title: 'Sistema de gestion ISP',
    description: 'Plataforma web para la gestion de los planes de internet.',
    image: isp,
    tags: ['Html', 'Css, TypeScript'],
    github: 'https://github.com/galmaraz/Sistema-de-Gesti-n-ISP.git',
    demo: 'https://github.com/galmaraz/Sistema-de-Gesti-n-ISP.git',
    color: 'from-purple-500/20 to-pink-500/20'
  },
  {
    title: 'Pagina Web Hospital Viedman',
    description: 'Pagina informativa en desarrollo para el hospital viedma de Cochabamba.',
    image: viedma,
    tags: ['Html', 'Css, TypeScript'],
    github: 'https://github.com/galmaraz/gerencia_de_proyectos.git',
    demo: 'https://github.com/galmaraz/gerencia_de_proyectos.git',
    color: 'from-emerald-500/20 to-teal-500/20'
  },
  {
    title: 'Clinica brillante sonrisa',
    description: 'Sistema web para la clinica brillante sonrisa para predecir duracion del tratamiento de ortodoncia que esta en etapa de diseño ',
    image: sonrisa,
    tags: ['React', 'Tailwind', 'Motion'],
    github: 'https://github.com',
    demo: 'https://example.com',
    color: 'from-orange-500/20 to-red-500/20'
  }
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,217,255,0.03)_2px,transparent_2px),linear-gradient(90deg,rgba(0,217,255,0.03)_2px,transparent_2px)] bg-[size:60px_60px]" />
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
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-primary text-sm">PROYECTOS</span>
          </div>
          <h2 className="text-5xl md:text-6xl mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Mis Creaciones
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Proyectos que demuestran mi pasión por crear soluciones innovadoras
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              {/* Glow effect */}
              <div className={`absolute -inset-1 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500 rounded-3xl`} />
              
              <div className="relative bg-card/50 backdrop-blur-xl border border-primary/20 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 shadow-lg hover:shadow-[0_0_40px_rgba(0,217,255,0.2)]">
                {/* Image container */}
                <div className="relative overflow-hidden aspect-video">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />
                  
                  {/* Hover overlay with links */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 bg-background/80 backdrop-blur-sm rounded-full hover:bg-primary/20 border border-primary/30 transition-all"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github className="w-6 h-6 text-primary" />
                    </motion.a>
                    <motion.a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 bg-background/80 backdrop-blur-sm rounded-full hover:bg-primary/20 border border-primary/30 transition-all"
                      whileHover={{ scale: 1.1, rotate: -5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink className="w-6 h-6 text-primary" />
                    </motion.a>
                  </div>

                  {/* Corner decoration */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-primary/20 to-transparent" />
                </div>
                
                <div className="p-6 relative">
                  {/* Title with glow effect */}
                  <h3 className="text-2xl mb-3 text-primary group-hover:text-shadow-[0_0_20px_rgba(0,217,255,0.5)]">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-5 leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag, tagIndex) => (
                      <motion.span
                        key={tag}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 + tagIndex * 0.05 }}
                        viewport={{ once: true }}
                        className="px-3 py-1 bg-primary/10 border border-primary/30 text-primary text-sm rounded-full backdrop-blur-sm hover:bg-primary/20 transition-colors"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4 pt-4 border-t border-primary/10">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Código</span>
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Demo en Vivo</span>
                    </a>
                  </div>

                  {/* Bottom corner decoration */}
                  <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-accent/10 to-transparent rounded-bl-2xl" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
