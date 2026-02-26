import { motion } from 'framer-motion';

export const Solution = () => {
    const steps = [
        { title: "Organiza", desc: "Coleta e categoriza todos os seus inputs em um único lugar." },
        { title: "Estrutura", desc: "Transforma ideias caóticas em planos de ação claros e datas definidas." },
        { title: "Mantém constância", desc: "Sistema de lembretes ativos que garantem a execução no longo prazo." }
    ];

    return (
        <section className="py-32 px-6 bg-gradient-to-b from-bg-dark to-bg-surface overflow-hidden relative">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    className="text-center mb-20"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Disciplina cria estrutura <br className="hidden sm:block" />
                        onde antes havia caos.
                    </h2>
                    <p className="text-xl text-text-muted max-w-2xl mx-auto">
                        Agenda inteligente, planejamento estruturado, lembretes ativos,
                        relatórios personalizados e evolução contínua.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={idx}
                            className="p-8 rounded-2xl bg-bg-dark border border-white/5 relative group"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                        >
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-light to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-2xl" />
                            <h3 className="text-2xl font-bold text-primary-light mb-4">{step.title}</h3>
                            <p className="text-text-muted leading-relaxed">{step.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Mockup Simulation */}
                <motion.div
                    className="w-full max-w-5xl mx-auto rounded-xl shadow-[0_0_50px_rgba(16,185,129,0.1)] border border-primary-light/10 bg-bg-dark overflow-hidden relative"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="flex items-center px-4 py-3 border-b border-white/10 bg-[#1e1e1e]">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/80" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                            <div className="w-3 h-3 rounded-full bg-green-500/80" />
                        </div>
                    </div>
                    <div className="p-8 flex items-center justify-center min-h-[500px] relative">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-primary-dark)_0%,_transparent_100%)] opacity-20" />
                        <div className="absolute inset-0 bg-transparent flex flex-col pt-12 px-8">
                            {/* Mockup UI wireframe components */}
                            <div className="h-8 w-1/4 bg-white/5 rounded mb-8" />
                            <div className="flex gap-6">
                                <div className="w-64 h-full bg-white/5 rounded border border-white/10 p-4 shrink-0 hidden md:block">
                                    <div className="h-4 w-1/2 bg-white/10 rounded mb-6" />
                                    <div className="space-y-4">
                                        {[...Array(5)].map((_, i) => <div key={i} className="h-3 w-5/6 bg-white/5 rounded" />)}
                                    </div>
                                </div>
                                <div className="flex-1 space-y-6">
                                    <div className="flex gap-4">
                                        {[...Array(3)].map((_, i) => <div key={i} className="h-32 flex-1 bg-white/5 rounded border border-white/10" />)}
                                    </div>
                                    <div className="h-64 w-full bg-white/5 rounded border border-white/10" />
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
