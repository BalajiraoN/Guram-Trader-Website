import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Globe, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const LanguageSwitcher = ({ mobile = false }: { mobile?: boolean }) => {
    const { language, setLanguage } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);

    const languages = [
        { code: 'en', name: 'English', label: 'EN' },
        { code: 'hi', name: 'Hindi', label: 'HI' },
        { code: 'kn', name: 'Kannada', label: 'KN' },
    ] as const;

    const currentLang = languages.find(l => l.code === language) || languages[0];

    if (mobile) {
        return (
            <div className="flex gap-2 p-2">
                {languages.map((lang) => (
                    <button
                        key={lang.code}
                        onClick={() => setLanguage(lang.code)}
                        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${language === lang.code
                                ? 'bg-[#DAA520] text-[#0A1E40]'
                                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300'
                            }`}
                    >
                        {lang.label}
                    </button>
                ))}
            </div>
        );
    }

    return (
        <div className="relative">
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                <Globe size={18} className="text-[#DAA520]" />
                <span className="font-medium text-sm">{currentLang.label}</span>
                <ChevronDown size={14} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 top-full mt-2 w-32 bg-white dark:bg-gray-900 rounded-lg shadow-xl overflow-hidden py-1 z-50 border border-gray-100 dark:border-gray-800"
                    >
                        {languages.map((lang) => (
                            <button
                                key={lang.code}
                                onClick={() => {
                                    setLanguage(lang.code);
                                    setIsOpen(false);
                                }}
                                className={`w-full text-left px-4 py-2 text-sm transition-colors hover:bg-gray-50 dark:hover:bg-gray-800 ${language === lang.code
                                        ? 'text-[#DAA520] font-bold'
                                        : 'text-gray-700 dark:text-gray-200'
                                    }`}
                            >
                                {lang.name}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
