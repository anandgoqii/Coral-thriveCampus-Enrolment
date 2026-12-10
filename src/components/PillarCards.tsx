import React from 'react';
import { motion } from 'motion/react';
import { HeartPulse, Moon, Sprout } from 'lucide-react';
import { Language } from '../types/programme';
import { CONTENT } from '../data/content';
import { EditorialImage } from './EditorialImage';

interface PillarCardsProps {
  lang: Language;
}

export const PillarCards: React.FC<PillarCardsProps> = ({ lang }) => {
  const t = CONTENT[lang];

  const accentStyles = {
    green: {
      number: 'text-[#2E9B70]',
      iconBg: 'bg-[#F2F8F2] text-[#2E9B70]',
    },
    blue: {
      number: 'text-[#0359AE]',
      iconBg: 'bg-[#E7F0FD] text-[#0359AE]',
    },
    orange: {
      number: 'text-[#D9820B]',
      iconBg: 'bg-[#FFF8EB] text-[#D9820B]',
    },
  } as const;

  const icons = [
    <Sprout key="habits" className="h-4 w-4" aria-hidden="true" />,
    <HeartPulse key="mind" className="h-4 w-4" aria-hidden="true" />,
    <Moon key="routine" className="h-4 w-4" aria-hidden="true" />,
  ];

  return (
    <section id="pillars" className="border-t border-[#EAE1D2] bg-[#F7F3EA] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-bold tracking-wider text-[#FB001F] sm:text-sm">
            {t.pillars.eyebrow}
          </p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[#023E7A] sm:text-3xl lg:text-4xl">
            {t.pillars.headline}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5A6478] sm:text-lg">
            {t.pillars.subhead}
          </p>
        </motion.div>

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {t.pillars.items.map((pillar, idx) => {
            const style = accentStyles[pillar.accent];
            return (
              <motion.article
                key={pillar.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#0359AE]/35 hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EAE1D2]/40">
                  <EditorialImage
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-baseline gap-2">
                      <span className={`tabular-nums text-xs font-bold ${style.number}`}>
                        {pillar.number}.
                      </span>
                      <h3 className="text-lg font-bold text-[#023E7A] sm:text-xl">
                        {pillar.title}
                      </h3>
                    </div>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${style.iconBg}`}
                    >
                      {icons[idx]}
                    </span>
                  </div>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#5A6478] sm:text-base">
                    {pillar.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
