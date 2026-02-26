import { motion } from 'framer-motion';

export const Hero = () => {
    return (
        <section className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-bg-dark px-4 sm:px-6 lg:px-8">

            {/* Abstract Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-primary-dark)_0%,_transparent_70%)] opacity-30 mix-blend-screen" />

                {/* Animated Digital Lines/Neural Net Simulation */}
                <motion.div
                    className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] rounded-full border border-primary-light/5"
                    animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.3, 0.1] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                    className="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] rounded-full border border-primary/10"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                />

                {/* Deep Green Glow at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-primary-dark/40 to-transparent" />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto text-center mt-20">
                <motion.h1
                    className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    Estrutura para quem <br className="hidden sm:block" /> pensa demais.
                </motion.h1>

                <motion.p
                    className="mt-6 text-xl md:text-2xl text-text-muted max-w-3xl mx-auto leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                >
                    Disciplina é um sistema inteligente que <span className="text-white">organiza sua rotina</span>,
                    estrutura seus projetos e fortalece sua constância.
                </motion.p>

                <motion.div
                    className="mt-4 mb-10 text-sm font-medium tracking-widest text-primary-light uppercase"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                >
                    Powered by HI — Human Intelligence
                </motion.div>

                <motion.div
                    className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                >
                    <a href="#comecar" className="w-full sm:w-auto px-8 py-4 text-lg font-semibold rounded-lg bg-primary text-bg-dark hover:bg-primary-light transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(52,211,153,0.5)] transform hover:-translate-y-1">
                        Começar agora
                    </a>
                    <a href="#funcionamento" className="w-full sm:w-auto px-8 py-4 text-lg font-medium rounded-lg text-white border border-white/20 hover:border-white/50 hover:bg-white/5 transition-all duration-300">
                        Ver como funciona
                    </a>
                </motion.div>
            </div>

            {/* Down arrow indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/40"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
                <svg className="w-6 h-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                </svg>
            </motion.div>
        </section>
    );
};
