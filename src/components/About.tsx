import { motion, useReducedMotion } from 'framer-motion';
import { aboutPoints } from '../data';

export default function About() {
  const reduce = useReducedMotion();

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about-layout">
          <div className="about-left">
            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
            >
              NOT A SALON.<br />A SKETCHBOOK<br />THAT BITES.
            </motion.h2>
          </div>

          <div className="about-right">
            <motion.p
              className="about-intro"
              initial={reduce ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              I'm ZLATA. I do tattoos in Almaty — black ink, meme flash,
              Kazakh ornaments, weird animals. Everything is hand-drawn,
              one-of-one, no copies, no mass production.
            </motion.p>

            <div className="about-points">
              {aboutPoints.map((point, i) => (
                <motion.div
                  key={point.label}
                  className="about-point"
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.15 + i * 0.08,
                    ease: [0.16, 1, 0.3, 1] as const,
                  }}
                >
                  <img src={point.img} alt="" />
                  <div>
                    <span className="about-point-label">{point.label}</span>
                    <p className="about-point-text">{point.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}
