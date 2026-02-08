import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

const ServiceItem = ({ title, description, image, index, subItems }: { title: string, description: string, image: string, index: number, subItems?: string[] }) => {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        type: 'spring' as const,
        stiffness: 50,
      }}
      className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center py-16`}
    >
      {/* Image Side */}
      <motion.div
        className="w-full lg:w-1/2"
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring' as const, stiffness: 300 }}
      >
        <div className="relative overflow-hidden rounded-xl shadow-2xl group">
          {/* Image overlay with gradient */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-[#0A1E40]/80 via-[#0A1E40]/20 to-transparent z-10"
            initial={{ opacity: 0.3 }}
            whileHover={{ opacity: 0.1 }}
            transition={{ duration: 0.4 }}
          />

          {/* Shine effect on hover */}
          <motion.div
            className="absolute inset-0 z-20 pointer-events-none"
            initial={{ background: 'linear-gradient(120deg, transparent 30%, rgba(255,255,255,0) 40%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0) 60%, transparent 70%)' }}
            whileHover={{
              background: [
                'linear-gradient(120deg, transparent 30%, rgba(255,255,255,0) 40%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0) 60%, transparent 70%)',
                'linear-gradient(120deg, transparent 50%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.3) 70%, rgba(255,255,255,0) 80%, transparent 90%)',
              ],
            }}
            transition={{ duration: 0.5 }}
          />

          <motion.img
            src={image}
            alt={title}
            className="w-full h-[400px] object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.7 }}
          />


        </div>
      </motion.div>

      {/* Text Side */}
      <motion.div
        className="w-full lg:w-1/2 space-y-6 px-4"
        initial={{ opacity: 0, x: isEven ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <motion.h3
          className="text-3xl md:text-4xl font-bold text-[#0A1E40] dark:text-white border-l-4 border-[#DAA520] pl-4"
          whileHover={{ x: 10 }}
          transition={{ type: 'spring' as const, stiffness: 300 }}
        >
          {title}
        </motion.h3>
        <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed text-justify">
          {description}
        </p>

        {subItems && (
          <motion.div
            className="grid grid-cols-2 gap-4 mt-6"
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
            {subItems.map((item, idx) => (
              <motion.div
                key={idx}
                className="flex items-center gap-3 text-gray-700 dark:text-gray-200 font-medium group cursor-pointer"
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0 },
                }}
                whileHover={{ x: 5, color: '#DAA520' }}
              >
                <motion.span
                  className="w-2 h-2 bg-[#DAA520] rounded-full"
                  whileHover={{ scale: 1.5 }}
                />
                {item}
              </motion.div>
            ))}
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};

export const Services = () => {
  const { t } = useLanguage();

  const services = [
    {
      title: t('services', 'peb').title,
      description: t('services', 'peb').desc,
      image: "https://images.unsplash.com/photo-1548513911-163fbb0d1e23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVlbCUyMHN0cnVjdHVyZSUyMGJ1aWxkaW5nJTIwZnJhbWV8ZW58MXx8fHwxNzcwNDgzNDAzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      subItems: t('services', 'peb').sub
    },
    {
      title: t('services', 'tensile').title,
      description: t('services', 'tensile').desc,
      image: "https://images.unsplash.com/photo-1762591692261-fe68814ced60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW5zaWxlJTIwZmFicmljJTIwc3RydWN0dXJlJTIwcm9vZnxlbnwxfHx8fDE3NzA0ODM0MDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: t('services', 'container').title,
      description: t('services', 'container').desc,
      image: "https://i.postimg.cc/SQdfWj3W/76c9aa310d91a8700604b91f9415953f.jpg",
    },
    {
      title: t('services', 'interiors').title,
      description: t('services', 'interiors').desc,
      image: "https://images.unsplash.com/photo-1669387448840-610c588f003d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBsaXZpbmclMjByb29tJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzcwNDA3NDE4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-[#0A1E40] dark:text-white mb-4"
            whileHover={{ scale: 1.02 }}
          >
            {t('services', 'title')}
          </motion.h2>
          <motion.div
            className="w-24 h-1 bg-[#DAA520] mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
          <motion.p
            className="mt-6 text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            {t('services', 'subtitle')}
          </motion.p>
        </motion.div>

        <div className="space-y-12">
          {services.map((service, index) => (
            <ServiceItem
              key={index}
              {...service}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
