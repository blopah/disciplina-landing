import { motion } from 'framer-motion';

export const Concept = () => {
    return (
        <section className="py-32 px-6 bg-bg-dark border-y border-white/5 relative overflow-hidden">
            {/* Background abstract lines representing AI */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--color-primary-light)" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16 relative z-10">

                {/* IA Side */}
                <motion.div
                    className="flex-1 text-center md:text-right"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h3 className="text-5xl md:text-7xl font-mono font-bold text-primary-light/80 mb-6 tracking-tight">IA</h3>
                    <p className="text-2xl text-text-muted">Inteligência Artificial<br />organiza dados.</p>
                </motion.div>

                {/* Divider */}
                <div className="hidden md:block w-px h-64 bg-gradient-to-b from-transparent via-primary to-transparent opacity-50" />
                <div className="md:hidden h-px w-full max-w-xs bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />

                {/* HI Side */}
                <motion.div
                    className="flex-1 text-center md:text-left"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h3 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 tracking-tight">HI</h3>
                    <p className="text-2xl text-text-main">Inteligência Humana<br />constrói futuro.</p>
                </motion.div>

            </div>

            <motion.div
                className="mt-24 text-center relative z-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
            >
                <p className="text-3xl md:text-5xl font-extrabold text-white">
                    Disciplina une as duas.
                </p>
            </motion.div>
        </section>
    );
};
