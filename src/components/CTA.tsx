import { motion } from 'framer-motion';

export const CTA = () => {
    return (
        <section className="py-32 px-6 bg-gradient-to-t from-bg-surface to-[#0a0f1d] relative overflow-hidden">
            {/* Abstract light effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary-dark/30 blur-[120px] rounded-[100%]" />
            </div>

            <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
                <motion.h2
                    className="text-4xl md:text-5xl font-bold text-white mb-12 leading-tight"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Se você pensa grande,<br />
                    <span className="text-primary-light">precisa de estrutura à altura.</span>
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <a href="#comecar" className="inline-block px-10 py-5 text-xl font-bold rounded-xl bg-primary text-bg-dark hover:bg-primary-light transition-all duration-300 shadow-[0_0_30px_rgba(16,185,129,0.2)] hover:shadow-[0_0_50px_rgba(52,211,153,0.4)] transform hover:-translate-y-1">
                        Começar com Disciplina
                    </a>
                </motion.div>

                <motion.p
                    className="mt-8 text-text-muted font-medium"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    Você continua sendo o protagonista.<br />
                    Nós organizamos o ambiente.
                </motion.p>
            </div>
        </section>
    );
};
