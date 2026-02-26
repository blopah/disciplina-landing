import { motion } from 'framer-motion';
import { BrainCircuit, ListX, CalendarOff, Layers } from 'lucide-react';

export const Problem = () => {
    const problems = [
        { icon: <BrainCircuit size={28} />, text: "Ideias demais, execução de menos" },
        { icon: <ListX size={28} />, text: "Projetos iniciados e não concluídos" },
        { icon: <CalendarOff size={28} />, text: "Compromissos esquecidos" },
        { icon: <Layers size={28} />, text: "Sensação constante de desorganização" },
    ];

    return (
        <section className="py-24 px-6 bg-bg-dark relative">
            <div className="max-w-5xl mx-auto flex flex-col items-center">
                <motion.h2
                    className="text-4xl md:text-5xl font-bold text-center mb-16 leading-tight"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Sua mente é rápida.<br />
                    <span className="text-text-muted">Seu sistema não.</span>
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl">
                    {problems.map((prob, idx) => (
                        <motion.div
                            key={idx}
                            className="flex items-center gap-4 p-6 rounded-xl bg-bg-surface border border-white/5 hover:border-primary-light/20 transition-colors"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                        >
                            <div className="text-primary-light shrink-0">
                                {prob.icon}
                            </div>
                            <p className="text-lg text-text-main font-medium">{prob.text}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    className="mt-20 text-center"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="text-2xl font-semibold text-white/90">
                        O problema não é capacidade.
                    </p>
                    <p className="text-2xl font-bold text-primary-light mt-2">
                        É falta de estrutura.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};
