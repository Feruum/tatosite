import { motion, useReducedMotion } from 'framer-motion';

export default function Custom() {
  const reduce = useReducedMotion();

  return (
    <section className="section section-dark" id="custom">
      <div className="container custom-layout">
        <div className="custom-left">
          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            YOUR STUPID IDEA.<br />BUT LEGENDARY.
          </motion.h2>

          <motion.p
            className="custom-body"
            initial={reduce ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Got a meme you want on your skin? A snow leopard riding a
            skateboard? Your grandma's recipe as an ornament? Bring it.
          </motion.p>

          <motion.p
            className="custom-body"
            initial={reduce ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            I sketch from scratch. No stock designs, no copy-paste. We
            talk, I draw, you approve, then ink goes in.
          </motion.p>

          <motion.a
            href="#booking"
            className="btn btn-primary"
            initial={reduce ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ scale: 1.05, rotate: -1 }}
            whileTap={{ scale: 0.95 }}
          >
            Bring Your Idea
          </motion.a>
        </div>

        <div className="custom-right">
          <motion.div
            className="sticker custom-sticker"
            style={{ rotate: '4deg' }}
            initial={reduce ? false : { opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] as const }}
            whileHover={reduce ? undefined : { y: -10, rotate: 0, scale: 1.05 }}
          >
            <img src="/png_transparent/why_original_art_spike.png" alt="" />
            <span className="file-caption">original_art_spike.png</span>
          </motion.div>

          <motion.div
            className="sticker custom-sticker"
            style={{ rotate: '-5deg' }}
            initial={reduce ? false : { opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.34, 1.56, 0.64, 1] as const }}
            whileHover={reduce ? undefined : { y: -10, rotate: 0, scale: 1.05 }}
          >
            <img src="/png_transparent/skating_snow_leopard.png" alt="" />
            <span className="file-caption">skating_leopard.png</span>
          </motion.div>

          <motion.div
            className="sticker custom-sticker"
            style={{ rotate: '2deg' }}
            initial={reduce ? false : { opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.34, 1.56, 0.64, 1] as const }}
            whileHover={reduce ? undefined : { y: -10, rotate: 0, scale: 1.05 }}
          >
            <img src="/png_transparent/beshbarmak_creature.png" alt="" />
            <span className="file-caption">beshbarmak_creature.png</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
