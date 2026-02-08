import React from 'react';
import { motion } from 'motion/react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const ThemeToggle = ({ scrolled }: { scrolled: boolean }) => {
    const { theme, toggleTheme } = useTheme();

    return (
        <motion.button
            onClick={toggleTheme}
            className={`relative p-2 rounded-full overflow-hidden transition-colors duration-300 ${scrolled
                    ? 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'
                    : 'bg-white/10 hover:bg-white/20'
                }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle theme"
        >
            <motion.div
                initial={false}
                animate={{
                    rotate: theme === 'dark' ? 180 : 0,
                }}
                transition={{
                    type: 'spring',
                    stiffness: 200,
                    damping: 15,
                }}
                className="relative w-6 h-6"
            >
                {/* Sun Icon */}
                <motion.div
                    initial={false}
                    animate={{
                        scale: theme === 'light' ? 1 : 0,
                        opacity: theme === 'light' ? 1 : 0,
                        rotate: theme === 'light' ? 0 : -90,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex items-center justify-center"
                >
                    <Sun
                        size={20}
                        className={scrolled ? 'text-amber-500' : 'text-yellow-300'}
                    />
                </motion.div>

                {/* Moon Icon */}
                <motion.div
                    initial={false}
                    animate={{
                        scale: theme === 'dark' ? 1 : 0,
                        opacity: theme === 'dark' ? 1 : 0,
                        rotate: theme === 'dark' ? 0 : 90,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex items-center justify-center"
                >
                    <Moon
                        size={20}
                        className={scrolled ? 'text-indigo-400' : 'text-blue-200'}
                    />
                </motion.div>
            </motion.div>

            {/* Animated background glow */}
            <motion.div
                initial={false}
                animate={{
                    background: theme === 'dark'
                        ? 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)'
                        : 'radial-gradient(circle, rgba(251,191,36,0.3) 0%, transparent 70%)',
                }}
                className="absolute inset-0 pointer-events-none"
            />
        </motion.button>
    );
};
