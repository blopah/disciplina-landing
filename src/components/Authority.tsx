import { motion } from 'framer-motion';

export const Authority = () => {
    return (
        <section className="py-32 px-6 bg-[#0a0f1d] relative z-10 border-t border-white/5">
            <div className="max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 tracking-tight leading-tight">
                        Disciplina não é motivação.<br />
                        <span className="text-primary-light">É sistema.</span>
                    </h2>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 text-2xl md:text-3xl font-medium text-text-muted">
                        <p className="line-through decoration-primary-dark/60 decoration-4">Motivação oscila.</p>
                        <p className="text-white">Estrutura sustenta.</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
