import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function Transformations() {
  const cases = [
    {
      before: "https://picsum.photos/seed/before-1/600/400",
      after: "https://picsum.photos/seed/after-1/600/400",
      title: "Zirkonyum Gülüş Tasarımı",
      description: "Çapraşıklık ve renklenmelerin 2 haftada zirkonyum kaplamalarla düzeltilmesi."
    },
    {
      before: "https://picsum.photos/seed/before-2/600/400",
      after: "https://picsum.photos/seed/after-2/600/400",
      title: "İmplant Destekli Protez",
      description: "Tam dişsizlik vakasında All-on-4 tekniği ile sabit protez uygulaması."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">
              Gülüş Dönüşümleri
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-surface-950 leading-tight">
              Sanat ve Bilimin <br className="hidden md:block" />
              Buluştuğu Nokta
            </h3>
          </div>
          <a
            href="#galeri"
            className="inline-flex items-center gap-2 text-sm font-medium text-surface-900 hover:text-brand-600 transition-colors group"
          >
            <span>Tüm Vakaları İncele</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {cases.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <div className="relative rounded-3xl overflow-hidden mb-6 border border-surface-100 shadow-sm">
                <div className="flex">
                  <div className="w-1/2 relative">
                    <img
                      src={item.before}
                      alt="Öncesi"
                      className="w-full h-full object-cover grayscale opacity-80"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 bg-surface-950/60 backdrop-blur-md rounded-full text-xs font-medium text-white">
                      Öncesi
                    </div>
                  </div>
                  <div className="w-1/2 relative border-l-2 border-white">
                    <img
                      src={item.after}
                      alt="Sonrası"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 px-3 py-1 bg-brand-600/80 backdrop-blur-md rounded-full text-xs font-medium text-white">
                      Sonrası
                    </div>
                  </div>
                </div>
              </div>
              
              <h4 className="text-2xl font-display font-bold text-surface-950 mb-2">
                {item.title}
              </h4>
              <p className="text-surface-600 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
