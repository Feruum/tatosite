import { motion, useReducedMotion } from 'framer-motion';
import { TELEGRAM_URL, INSTAGRAM_URL, navItems } from '../data';

export default function Footer() {
  const reduce = useReducedMotion();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="footer-brand">
              <span className="footer-brand-mark">z1xtx</span>
              <span className="footer-brand-sub">ZLATA / Tattoo Almaty</span>
            </div>
            <p className="footer-tagline">
              Black ink, meme flash, Kazakh ornaments. Personal tattoo art
              from Almaty, Kazakhstan.
            </p>
            <div className="footer-social">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <img src="/svg/insta_circle.svg" alt="Instagram" />
              </a>
              <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Telegram">
                <img src="/svg/telegram_circle.svg" alt="Telegram" />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Site</h4>
            <ul>
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">Telegram: @zlxtx21</a></li>
              <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram: @z1xtx</a></li>
              <li>Booking via DM</li>
              <li>Almaty, Kazakhstan</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Studio</h4>
            <ul>
              <li>Private studio, not a salon</li>
              <li>Mon-Sat / 12:00-20:00</li>
              <li>Sun / Closed</li>
              <li>By appointment only</li>
            </ul>
          </div>
        </div>

        <motion.div
          className="footer-bottom"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span>(c) {new Date().getFullYear()} z1xtx. All rights reserved.</span>
          <span>Made with ink and bad decisions.</span>
        </motion.div>
      </div>

      <img
        className="footer-sticker"
        src="/png_transparent/footer_doge_speech.png"
        alt=""
        aria-hidden="true"
      />
    </footer>
  );
}
