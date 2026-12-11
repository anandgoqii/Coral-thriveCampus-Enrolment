import React from 'react';
import { motion } from 'motion/react';
import { Building2, GraduationCap, HeartHandshake, Users } from 'lucide-react';
import { Language } from '../types/programme';
import { CONTENT } from '../data/content';
import { EditorialImage } from './EditorialImage';

interface AudienceSectionProps {
  lang: Language;
}

export const AudienceSection: React.FC<AudienceSectionProps> = ({ lang }) => {
  const t = CONTENT[lang];

  const icons = [
    <GraduationCap key="student" className="h-5 w-5" aria-hidden="true" />,
    <HeartHandshake key="parent" className="h-5 w-5" aria-hidden="true" />,
    <Users key="teacher" className="h-5 w-5" aria-hidden="true" />,
    <Building2 key="school" className="h-5 w-5" aria-hidden="true" />,
  ];

  const accentMap = {
    green: 'bg-[#F2F8F2] text-[#2E9B70]',
    blue: 'bg-[#E7F0FD] text-[#0359AE]',
    orange: 'bg-[#FFF8EB] text-[#D9820B]',
    deep: 'bg-[#023E7A] text-white',
  } as const;

  return (
    <section id="audience" className="border-t border-[#EAE1D2] bg-[#FAF7F2] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-bold tracking-wider text-[#FB001F] sm:text-sm">
            {t.audience.eyebrow}
          </p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[#023E7A] sm:text-3xl lg:text-4xl">
            {t.audience.headline}
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.audience.items.map((item, idx) => (
            <motion.article
              key={item.role}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0359AE]/35 hover:shadow-md"
            >
              <div className="aspect-video overflow-hidden bg-[#EAE1D2]/40">
                <EditorialImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold tracking-wide text-[#FB001F]">
                    {item.role}
                  </span>
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                      accentMap[item.accent]
                    }`}
                  >
                    {icons[idx]}
                  </div>
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug text-[#023E7A]">
                  {item.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#5A6478]">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
