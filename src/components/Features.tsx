import { motion } from 'framer-motion';
import { Calendar, CheckSquare, BellRing, BarChart3, TrendingUp } from 'lucide-react';

export const Features = () => {
    const features = [
        { icon: <Calendar size={24} />, title: "Organização de agenda" },
        { icon: <CheckSquare size={24} />, title: "Planejamento de projetos" },
        { icon: <BellRing size={24} />, title: "Lembretes ativos" },
        { icon: <BarChart3 size={24} />, title: "Relatórios personalizados" },
        { icon: <TrendingUp size={24} />, title: "Evolução baseada no seu padrão" },
    ];

    return (
        <section className="py-32 px-6 bg-bg-surface">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            className={`p-8 rounded-2xl bg-bg-dark border border-white/5 group hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] flex flex-col justify-center
                ${idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''}`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                        >
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white group-hover:text-primary-light transition-colors">{feature.title}</h3>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
