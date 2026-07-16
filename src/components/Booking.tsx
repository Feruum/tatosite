import { motion, useReducedMotion } from 'framer-motion';
import { TELEGRAM_URL, INSTAGRAM_URL } from '../data';

export default function Booking() {
  const reduce = useReducedMotion();

  return (
    <section className="section" id="booking">
      <div className="container">
        <div className="booking-layout">
          <motion.div
            className="booking-text"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <h2>BOOKING OPEN</h2>
            <p className="booking-sub">
              No forms. No bots. Just message me.
            </p>
            <p className="booking-body">
              Tell me your idea, where you want it, and roughly how big.
              I reply within a day. Flash or custom — both welcome.
            </p>
          </motion.div>

          <motion.div
            className="booking-actions"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <motion.a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary booking-btn"
              whileHover={{ scale: 1.05, rotate: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            >
              <img src="/svg/telegram_circle.svg" alt="" />
              Telegram @zlxtx21
            </motion.a>
            <motion.a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline booking-btn"
              whileHover={{ scale: 1.05, rotate: 1 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            >
              <img src="/svg/insta_circle.svg" alt="" />
              Instagram DM
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          className="booking-stickers"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="sticker booking-sticker" style={{ rotate: '-4deg' }}>
            <img src="/png_transparent/footer_doge_speech.png" alt="" />
            <span className="file-caption">doge_speech.png</span>
          </div>
          <div className="sticker booking-sticker" style={{ rotate: '3deg' }}>
            <img src="/png_transparent/sparkle_big_02.png" alt="" />
          </div>
          <div className="sticker booking-sticker" style={{ rotate: '-2deg' }}>
            <img src="/png_transparent/footer_praying_hands.png" alt="" />
            <span className="file-caption">praying_hands.png</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
