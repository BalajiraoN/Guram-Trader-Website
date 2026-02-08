import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const images = [
  { src: "https://images.unsplash.com/photo-1762591692261-fe68814ced60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW5zaWxlJTIwZmFicmljJTIwc3RydWN0dXJlJTIwcm9vZnxlbnwxfHx8fDE3NzA0ODM0MDN8MA&ixlib=rb-4.1.0&q=80&w=1080", category: "Roofing" },
  { src: "https://images.unsplash.com/photo-1669387448840-610c588f003d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBsaXZpbmclMjByb29tJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzcwNDA3NDE4fDA&ixlib=rb-4.1.0&q=80&w=1080", category: "Interiors" },
  { src: "https://images.unsplash.com/photo-1764722870675-f7953f9269d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBtb2R1bGFyJTIwY29udGFpbmVyJTIwaG9tZXxlbnwxfHx8fDE3NzA0ODM0MDN8MA&ixlib=rb-4.1.0&q=80&w=1080", category: "Container" },
  { src: "https://images.unsplash.com/photo-1548513911-163fbb0d1e23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVlbCUyMHN0cnVjdHVyZSUyMGJ1aWxkaW5nJTIwZnJhbWV8ZW58MXx8fHwxNzcwNDgzNDAzfDA&ixlib=rb-4.1.0&q=80&w=1080", category: "PEB" },
  { src: "https://images.unsplash.com/photo-1668026694348-b73c5eb5e299?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzcwNDY5NTg4fDA&ixlib=rb-4.1.0&q=80&w=1080", category: "Interiors" },
  { src: "https://images.unsplash.com/photo-1716089559571-ca5b6441d1a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXJnZSUyMHdoaXRlJTIwdGVuc2lsZSUyMHJvb2YlMjBzdHJ1Y3R1cmUlMjBwYXJrfGVufDF8fHx8MTc3MDQ4MzQ2NXww&ixlib=rb-4.1.0&q=80&w=1080", category: "Roofing" },
  { src: "https://images.unsplash.com/photo-1717403129691-09ef4110c4b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250YWluZXIlMjBob3VzZSUyMGV4dGVyaW9yJTIwZ2FyZGVufGVufDF8fHx8MTc3MDQ4MzQ2NXww&ixlib=rb-4.1.0&q=80&w=1080", category: "Container" },
  { src: "https://images.unsplash.com/photo-1597057435443-8a51eeb5538f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwd2FyZWhvdXNlJTIwc3RlZWwlMjBzdHJ1Y3R1cmUlMjBpbnNpZGV8ZW58MXx8fHwxNzcwNDgzNDY1fDA&ixlib=rb-4.1.0&q=80&w=1080", category: "PEB" },
];

const categories = ["All", "PEB", "Roofing", "Container", "Interiors"];

export const Gallery = () => {
  const [filter, setFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { t } = useLanguage();

  const filteredImages = filter === "All"
    ? images
    : images.filter(img => img.category === filter);

  const getCategoryLabel = (cat: string) => {
    const categoriesMap = t('gallery', 'categories');
    return categoriesMap[cat.toLowerCase()] || cat;
  };

  return (
    <section id="gallery" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-[#0A1E40] dark:text-white mb-4"
            whileHover={{ scale: 1.02 }}
          >
            {t('gallery', 'title')}
          </motion.h2>
          <motion.div
            className="w-24 h-1 bg-[#DAA520] mx-auto mb-8"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />

          {/* Animated filter buttons */}
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
          >
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setFilter(cat)}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`relative px-6 py-2 rounded-full font-medium transition-all overflow-hidden ${filter === cat
                  ? 'bg-[#0A1E40] dark:bg-[#DAA520] text-white dark:text-[#0A1E40]'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
              >
                {/* Animated background for active state */}
                {filter === cat && (
                  <motion.span
                    layoutId="activeFilter"
                    className="absolute inset-0 bg-[#0A1E40] dark:bg-[#DAA520] -z-10"
                    transition={{ type: 'spring' as const, stiffness: 300, damping: 30 }}
                  />
                )}
                {getCategoryLabel(cat)}
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        {/* Uniform Grid Layout */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, i) => (
              <motion.div
                layout
                key={`${image.src}-${i}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{
                  duration: 0.4,
                  delay: i * 0.05,
                  type: 'spring' as const,
                  stiffness: 100,
                }}
                className="relative group cursor-pointer overflow-hidden rounded-xl aspect-[4/3]"
                onClick={() => setSelectedImage(image.src)}
              >
                <motion.div
                  className="relative w-full h-full"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={image.src}
                    alt={image.category}
                    className="w-full h-full object-cover rounded-xl"
                  />

                  {/* Hover overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-[#0A1E40] via-[#0A1E40]/50 to-transparent rounded-xl flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <motion.div
                      className="w-14 h-14 rounded-full bg-[#DAA520] flex items-center justify-center mb-3 scale-0 group-hover:scale-100 transition-transform duration-300"
                    >
                      <ZoomIn size={24} className="text-[#0A1E40]" />
                    </motion.div>
                    <span className="text-white font-bold text-lg tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      {getCategoryLabel(image.category)}
                    </span>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              {/* Close button */}
              <motion.button
                className="absolute top-6 right-6 text-white p-3 hover:bg-white/10 rounded-full transition-colors z-10"
                onClick={() => setSelectedImage(null)}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                whileHover={{ scale: 1.1, rotate: 90 }}
                transition={{ duration: 0.3 }}
              >
                <X size={32} />
              </motion.button>

              {/* Image */}
              <motion.img
                src={selectedImage}
                alt="Full size"
                className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                initial={{ scale: 0.5, opacity: 0, rotateY: -45 }}
                animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                exit={{ scale: 0.5, opacity: 0, rotateY: 45 }}
                transition={{ type: 'spring' as const, stiffness: 200, damping: 25 }}
                onClick={(e) => e.stopPropagation()}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
