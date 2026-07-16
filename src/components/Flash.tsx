import { motion, useReducedMotion } from 'framer-motion';
import { flashItems } from '../data';

const ROTATIONS = ['-2deg', '1.5deg', '-1deg', '2.5deg', '-3deg', '1deg'];

export default function Flash() {
  const reduce = useReducedMotion();

  return (
    <section className="section" id="flash">
      <div className="container">
        <div className="section-header">
          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            AVAILABLE FLASH
          </motion.h2>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Pre-drawn sketches ready to go. Pick one, DM me, get inked.
          </motion.p>
        </div>

        <div className="flash-grid">
          {flashItems.map((item, i) => (
            <motion.div
              key={item.title}
              className="flash-card"
              style={{ rotate: ROTATIONS[i % ROTATIONS.length] }}
              initial={reduce ? false : { opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: i * 0.07,
                ease: [0.16, 1, 0.3, 1] as const,
              }}
              whileHover={reduce ? undefined : {
                y: -12,
                rotate: 0,
                scale: 1.04,
                transition: { type: 'spring', stiffness: 300, damping: 18 },
              }}
            >
              <div className="flash-card-img-wrap">
                <img src={item.img} alt={item.title} loading="lazy" />
              </div>
              <div className="flash-card-info">
                <span className="flash-card-title">{item.title}</span>
                <span className="flash-card-size">{item.size}</span>
              </div>
              <span className="file-caption">{item.file}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
