import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  {
    q: "Сколько держится керамическое покрытие и как за ним ухаживать?",
    a: "Настоящая многослойная керамика 9H держится на кузове от 24 до 36 месяцев в зависимости от условий эксплуатации и пробега. Для максимальной долговечности эффекта рекомендуется 3-фазная детейлинг-мойка с нейтральным pH и профилактическое обновление верхнего гидрофобного слоя (TopCoat) раз в 6–9 месяцев."
  },
  {
    q: "Как защитная полиуретановая плёнка затягивает царапины?",
    a: "Премиальный полиуретан оснащён внешним эластомерным слоем TopCoat с эффектом памяти формы. При появлении микроцарапин от веток, песка или щетки достаточно полить поверхность тёплой водой (+40°C...+50°C) или оставить автомобиль на солнце — молекулярные связи смыкаются, и поверхность снова становится идеально гладкой."
  },
  {
    q: "Не истончится ли заводской лак при полировке?",
    a: "Нет. Перед началом работ мастер замеряет толщину покрытия цифровым толщиномером на каждом элементе. Заводской слой лака составляет в среднем 40–50 микрон. В ходе нашей мягкой восстановительной полировки мы снимаем всего 2–3 микрона — ровно столько, сколько необходимо для сглаживания оптических кромок царапин, сохраняя 95% ресурса лака."
  },
  {
    q: "Через какое время после нанесения керамики можно эксплуатировать и мыть автомобиль?",
    a: "После нанесения состава автомобиль находится в теплом боксе студии не менее 12–18 часов для первичной стабилизации кристаллической решетки. Забирать автомобиль можно сразу. Однако полную химическую стойкость кварц набирает в течение 7–10 дней, поэтому в первую неделю рекомендуется избегать щелочных бесконтактных моек."
  },
  {
    q: "В чем принципиальная разница между винилом и антигравийным полиуретаном (PPF)?",
    a: "Винил (PVC) толщиной всего 80–100 микрон предназначен только для изменения цвета или рекламы: он легко пробивается гравием и мутнеет. Полиуретан PPF — это высокотехнологичный эластичный материал толщиной 200–215 микрон. Он обладает высочайшей упругостью, амортизирует удары камней на трассе на высокой скорости и защищает кузов даже при скользящих парковочных притирках."
  }
];

export const Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="relative py-24 sm:py-32 bg-[#07080a] border-t border-white/5 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-400/30 bg-gold-400/5 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Часто задаваемые вопросы</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-wide">
            Вопросы и ответы <span className="text-gold-gradient">ZEUS</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base font-light">
            Прозрачные ответы на ключевые технологические вопросы по уходу за автомобилем.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-[#0c1017] border border-white/10 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-display text-sm sm:text-base font-bold text-white tracking-wide">
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'bg-gold-400 text-black rotate-180 shadow-[0_0_15px_rgba(222,184,65,0.4)]'
                        : 'bg-white/5 text-slate-400'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed font-light border-t border-white/5 animate-in fade-in duration-300">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
