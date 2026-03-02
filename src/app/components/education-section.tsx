import { motion } from 'motion/react';
import { GraduationCap, Award, BookOpen, Trophy } from 'lucide-react';

const education = [
  {
    degree: 'Ingeniería en Sistemas',
    institution: 'Universidad Adventista de Bolivia',
    period: '2021 - 2025',
    status: 'Último Año',
    description: 'Enfoque en desarrollo de software, bases de datos y arquitectura de sistemas.',
    icon: GraduationCap
  }
];

const certifications = [
  {
    title: 'Desarrollo Web Full Stack',
    issuer: 'Plataforma Online',
    year: '2024',
    icon: Award
  },
  {
    title: 'Diseño de Interfaces UI/UX',
    issuer: 'Institución de Diseño',
    year: '2023',
    icon: Award
  }
];

const courses = [
  'Algoritmos y Estructuras de Datos',
  'Desarrollo de Aplicaciones Web',
  'Bases de Datos Avanzadas',
  'Ingeniería de Software',
  'Inteligencia Artificial',
  'Computación en la Nube'
];

export function EducationSection() {
  return (
    <section id="education" className="py-20 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
            <Trophy className="w-4 h-4 text-primary" />
            <span className="text-primary text-sm">EDUCACIÓN</span>
          </div>
          <h2 className="text-5xl md:text-6xl mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Mi Formación
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Main Education */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12 group"
          >
            {education.map((edu) => (
              <div key={edu.degree} className="relative">
                {/* Glow effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary opacity-20 group-hover:opacity-40 blur-2xl transition-opacity duration-500 rounded-3xl" />
                
                <div className="relative bg-card/50 backdrop-blur-xl border border-primary/20 rounded-3xl p-10 hover:border-primary/50 transition-all shadow-lg hover:shadow-[0_0_50px_rgba(0,217,255,0.2)]">
                  <div className="flex flex-col md:flex-row items-start gap-8">
                    {/* Icon */}
                    <div className="relative">
                      <div className="absolute inset-0 bg-primary/30 blur-2xl" />
                      <div className="relative p-6 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl border border-primary/30 backdrop-blur-sm">
                        <edu.icon className="w-12 h-12 text-primary" />
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-4 mb-3">
                        <h3 className="text-3xl text-primary">{edu.degree}</h3>
                        <motion.span 
                          className="px-4 py-2 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-full shadow-lg"
                          animate={{ 
                            boxShadow: [
                              '0 0 20px rgba(0,217,255,0.5)',
                              '0 0 40px rgba(0,217,255,0.8)',
                              '0 0 20px rgba(0,217,255,0.5)'
                            ]
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          {edu.status}
                        </motion.span>
                      </div>
                      <p className="text-xl text-foreground/90 mb-2">{edu.institution}</p>
                      <p className="text-muted-foreground mb-4 flex items-center gap-2">
                        <span className="inline-block w-2 h-2 bg-primary rounded-full" />
                        {edu.period}
                      </p>
                      <p className="text-foreground/80 text-lg leading-relaxed">
                        {edu.description}
                      </p>
                    </div>
                  </div>

                  {/* Decorative corners */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-primary/10 to-transparent rounded-tr-3xl" />
                  <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-accent/10 to-transparent rounded-bl-3xl" />
                </div>
              </div>
            ))}
          </motion.div>

          {/* Certifications and Courses Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-2xl" />
              
              <div className="relative bg-card/50 backdrop-blur-xl border border-primary/20 rounded-2xl p-8 hover:border-primary/50 transition-all h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-primary/10 rounded-lg border border-primary/30">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl text-primary">Certificaciones</h3>
                </div>
                
                <div className="space-y-4">
                  {certifications.map((cert, index) => (
                    <motion.div
                      key={cert.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ x: 10 }}
                      className="relative group/item"
                    >
                      <div className="absolute -inset-1 bg-primary/20 opacity-0 group-hover/item:opacity-100 blur-lg transition-opacity rounded-xl" />
                      
                      <div className="relative bg-secondary/30 border border-primary/10 rounded-xl p-4 hover:border-primary/30 transition-all">
                        <h4 className="mb-2 text-foreground">{cert.title}</h4>
                        <p className="text-sm text-muted-foreground mb-1">{cert.issuer}</p>
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          <p className="text-sm text-primary">{cert.year}</p>
                        </div>
                        
                        {/* Corner accent */}
                        <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-primary/5 to-transparent rounded-br-xl" />
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/5 to-transparent rounded-tr-2xl" />
              </div>
            </motion.div>

            {/* Courses */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-2xl" />
              
              <div className="relative bg-card/50 backdrop-blur-xl border border-primary/20 rounded-2xl p-8 hover:border-primary/50 transition-all h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-accent/10 rounded-lg border border-accent/30">
                    <BookOpen className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-2xl text-accent">Cursos Destacados</h3>
                </div>
                
                <div className="grid grid-cols-1 gap-3">
                  {courses.map((course, index) => (
                    <motion.div
                      key={course}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      viewport={{ once: true }}
                      whileHover={{ x: -5 }}
                      className="group/course relative"
                    >
                      <div className="absolute -inset-1 bg-accent/20 opacity-0 group-hover/course:opacity-100 blur-lg transition-opacity rounded-lg" />
                      
                      <div className="relative bg-secondary/30 border border-accent/10 rounded-lg p-4 hover:bg-secondary/50 hover:border-accent/30 transition-all flex items-center gap-3">
                        <div className="flex-shrink-0 w-2 h-2 bg-accent rounded-full group-hover/course:shadow-[0_0_10px_rgba(124,58,237,0.8)] transition-shadow" />
                        <span className="text-foreground/90">{course}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Background decoration */}
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-accent/5 to-transparent rounded-bl-2xl" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
