import { motion } from 'motion/react';
import { Code2, Database, Wrench, Users, Zap } from 'lucide-react';

const skillCategories = [
  {
    category: 'Frontend',
    icon: Code2,
    color: 'from-cyan-500 to-blue-500',
    skills: [
      { name: 'React', level: 85 },
      { name: 'TypeScript', level: 80 },
      { name: 'HTML/CSS', level: 90 },
      { name: 'Tailwind CSS', level: 85 }
    ]
  },
  {
    category: 'Backend',
    icon: Database,
    color: 'from-purple-500 to-pink-500',
    skills: [
      { name: 'Node.js', level: 75 },
      { name: 'Python', level: 80 },
      { name: 'Bases de Datos', level: 75 },
      { name: 'APIs REST', level: 70 }
    ]
  },
  {
    category: 'Herramientas',
    icon: Wrench,
    color: 'from-emerald-500 to-teal-500',
    skills: [
      { name: 'Git/GitHub', level: 85 },
      { name: 'VS Code', level: 90 },
      { name: 'Figma', level: 75 },
      { name: 'Docker', level: 65 }
    ]
  },
  {
    category: 'Soft Skills',
    icon: Users,
    color: 'from-orange-500 to-red-500',
    skills: [
      { name: 'Trabajo en Equipo', level: 90 },
      { name: 'Comunicación', level: 85 },
      { name: 'Resolución de Problemas', level: 88 },
      { name: 'Aprendizaje Continuo', level: 95 }
    ]
  }
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 relative overflow-hidden">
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
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-primary text-sm">TECH STACK</span>
          </div>
          <h2 className="text-5xl md:text-6xl mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Habilidades
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tecnologías y herramientas que domino en mi arsenal de desarrollo
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              {/* Glowing border effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-2xl`} />
              
              <div className="relative bg-card/50 backdrop-blur-xl border border-primary/20 rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(0,217,255,0.2)] h-full">
                {/* Icon with glow */}
                <div className="mb-6 relative">
                  <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-20 blur-2xl`} />
                  <div className="relative p-3 bg-secondary/50 rounded-xl w-fit border border-primary/20">
                    <category.icon className="w-8 h-8 text-primary" />
                  </div>
                </div>

                <h3 className="text-xl mb-6 text-primary">{category.category}</h3>
                
                <div className="space-y-5">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-foreground">{skill.name}</span>
                        <span className="text-sm text-primary">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-secondary/50 rounded-full overflow-hidden border border-primary/10">
                        <motion.div
                          className="h-full relative"
                          style={{
                            background: `linear-gradient(90deg, var(--primary), var(--accent))`
                          }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ 
                            duration: 1.5, 
                            delay: categoryIndex * 0.1 + skillIndex * 0.1,
                            ease: "easeOut"
                          }}
                          viewport={{ once: true }}
                        >
                          {/* Animated glow */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                            animate={{ x: ['-100%', '200%'] }}
                            transition={{ 
                              duration: 2, 
                              repeat: Infinity,
                              delay: categoryIndex * 0.2 + skillIndex * 0.2
                            }}
                          />
                        </motion.div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-primary/10 to-transparent rounded-tr-2xl" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
