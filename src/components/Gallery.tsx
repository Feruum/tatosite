import { motion, useReducedMotion } from 'framer-motion';
import { gallery } from '../data';

export default function Gallery() {
  const reduce = useReducedMotion();

  return (
    <section className="section" id="gallery">
      <div className="container">
        <div className="section-header">
          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            ON SKIN
          </motion.h2>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Flash that made it to the body. Swipe through.
          </motion.p>
        </div>
      </div>

      <div className="container">
        <div className="gallery-scroll">
          {gallery.map((item, i) => (
            <motion.div
              key={item.title}
              className="gallery-item"
              initial={reduce ? false : { opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.5,
                delay: i * 0.06,
                ease: [0.16, 1, 0.3, 1] as const,
              }}
            >
              <div className="gallery-card">
                <img
                  className="gallery-img"
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                />
                <div className="gallery-caption">
                  <span className="gallery-caption-title">{item.title}</span>
                  <span className="gallery-caption-meta">{item.meta}</span>
                  <span className="file-caption">{item.file}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
