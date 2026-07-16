import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion';

const TITLE_WORDS = ['TATTOOS', 'THAT', 'HIT', 'DIFFERENT.'];

const titleContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const titleWord: Variants = {
  hidden: { opacity: 0, y: 40, rotate: -3 },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const captionVariants: Variants = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay: 0.8 + i * 0.15, ease: [0.34, 1.56, 0.64, 1] as const },
  }),
};

const hoverWobble = {
  scale: 1.08,
  y: -10,
  transition: { type: 'spring' as const, stiffness: 300, damping: 12 },
};

export default function Hero() {
  const reduce = useReducedMotion();
  const collageRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 40, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (reduce || !collageRef.current) return;
    const rect = collageRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const headX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const headY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);
  const catX = useTransform(smoothX, [-0.5, 0.5], [-28, 28]);
  const catY = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);
  const sitX = useTransform(smoothX, [-0.5, 0.5], [-22, 22]);
  const sitY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);
  const spark1X = useTransform(smoothX, [-0.5, 0.5], [-35, 35]);
  const spark1Y = useTransform(smoothY, [-0.5, 0.5], [-25, 25]);
  const spark2X = useTransform(smoothX, [-0.5, 0.5], [-30, 30]);
  const spark2Y = useTransform(smoothY, [-0.5, 0.5], [-22, 22]);

  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        {/* LEFT: Content */}
        <div className="hero-content">
          <motion.p
            className="eyebrow"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: '1rem' }}
          >
            z1xtx / ZLATA / Tattoo Almaty
          </motion.p>

          <motion.h1
            className="hero-title"
            variants={titleContainer}
            initial="hidden"
            animate="visible"
          >
            {TITLE_WORDS.map((word, i) => (
              <motion.span
                key={i}
                className="hero-title-word"
                variants={titleWord}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={reduce ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            meme flash. kazakh ornaments. black ink.
          </motion.p>

          <motion.p
            className="hero-body"
            initial={reduce ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Personal tattoo art from Almaty. Snow leopards, meme cats,
            ornamental blackwork, weird custom sketches. Not a salon. A
            sketchbook that bites.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={reduce ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <motion.a
              href="#booking"
              className="btn btn-primary"
              whileHover={{ scale: 1.05, rotate: -1.5 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            >
              Book via DM
            </motion.a>
            <motion.a
              href="#flash"
              className="btn btn-outline"
              whileHover={{ scale: 1.05, rotate: 1.5 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            >
              See Flash
            </motion.a>
          </motion.div>
        </div>

        {/* RIGHT: Collage with mouse parallax */}
        <div
          className="hero-collage"
          ref={collageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {/* Snow leopard head — drops from top */}
          <motion.div
            className="sticker"
            style={{
              top: '0%',
              left: '22%',
              width: 'clamp(110px, 18vw, 180px)',
              zIndex: 3,
              x: reduce ? 0 : headX,
              y: reduce ? 0 : headY,
            }}
            initial={reduce ? false : { y: -120, opacity: 0, rotate: -20 }}
            animate={{ y: 0, opacity: 1, rotate: -5 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] as const }}
            whileHover={hoverWobble}
          >
            <img src="/png_transparent/hero_snow_leopard_head.png" alt="Snow leopard head" />
            <span className="file-caption">snow_leopard_head.png</span>
          </motion.div>

          {/* Meme cat body — slides from left */}
          <motion.div
            className="sticker"
            style={{
              top: '28%',
              left: '0%',
              width: 'clamp(120px, 20vw, 200px)',
              zIndex: 2,
              x: reduce ? 0 : catX,
              y: reduce ? 0 : catY,
            }}
            initial={reduce ? false : { x: -120, opacity: 0, rotate: 25 }}
            animate={{ x: 0, opacity: 1, rotate: 8 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.34, 1.56, 0.64, 1] as const }}
            whileHover={hoverWobble}
          >
            <img src="/png_transparent/hero_meme_cat_body.png" alt="Meme cat" />
            <span className="file-caption">meme_cat_body.png</span>
          </motion.div>

          {/* Snow leopard sitting — slides from right */}
          <motion.div
            className="sticker"
            style={{
              bottom: '5%',
              right: '5%',
              width: 'clamp(130px, 22vw, 220px)',
              zIndex: 4,
              x: reduce ? 0 : sitX,
              y: reduce ? 0 : sitY,
            }}
            initial={reduce ? false : { x: 120, opacity: 0, rotate: 18 }}
            animate={{ x: 0, opacity: 1, rotate: -3 }}
            transition={{ duration: 0.7, delay: 0.6, ease: [0.34, 1.56, 0.64, 1] as const }}
            whileHover={hoverWobble}
          >
            <img src="/png_transparent/hero_snow_leopard_sitting.png" alt="Snow leopard sitting" />
            <span className="file-caption">leopard_sitting.png</span>
          </motion.div>

          {/* Sparkle big 01 — pops from tiny */}
          <motion.div
            className="sticker"
            style={{
              top: '5%',
              right: '8%',
              width: 'clamp(35px, 6vw, 60px)',
              zIndex: 5,
              x: reduce ? 0 : spark1X,
              y: reduce ? 0 : spark1Y,
            }}
            initial={reduce ? false : { scale: 0.2, opacity: 0, rotate: 40 }}
            animate={{ scale: 1, opacity: 1, rotate: 15 }}
            transition={{ duration: 0.6, delay: 0.8, ease: [0.34, 1.56, 0.64, 1] as const }}
            whileHover={{ scale: 1.3, rotate: 0, transition: { type: 'spring', stiffness: 300, damping: 10 } }}
          >
            <img src="/png_transparent/sparkle_big_01.png" alt="" />
          </motion.div>

          {/* Sparkle side — drops from top */}
          <motion.div
            className="sticker"
            style={{
              bottom: '15%',
              left: '10%',
              width: 'clamp(30px, 5vw, 50px)',
              zIndex: 5,
              x: reduce ? 0 : spark2X,
              y: reduce ? 0 : spark2Y,
            }}
            initial={reduce ? false : { y: -80, opacity: 0, rotate: -30 }}
            animate={{ y: 0, opacity: 1, rotate: -12 }}
            transition={{ duration: 0.6, delay: 0.9, ease: [0.34, 1.56, 0.64, 1] as const }}
            whileHover={{ scale: 1.3, rotate: 0, transition: { type: 'spring', stiffness: 300, damping: 10 } }}
          >
            <img src="/png_transparent/sparkle_side_01.png" alt="" />
          </motion.div>

          {/* Ornament sun spike — continuous slow rotation */}
          <motion.div
            style={{
              position: 'absolute',
              top: '35%',
              right: '20%',
              width: 'clamp(70px, 12vw, 120px)',
              opacity: 0.12,
              zIndex: 1,
              pointerEvents: 'none',
            }}
            initial={reduce ? false : { opacity: 0, scale: 0.5 }}
            animate={reduce ? { opacity: 0.12, scale: 1 } : { opacity: 0.12, scale: 1, rotate: 360 }}
            transition={reduce
              ? { duration: 0.8, delay: 0.5 }
              : { rotate: { duration: 25, repeat: Infinity, ease: 'linear' }, opacity: { duration: 0.8, delay: 0.5 }, scale: { duration: 0.8, delay: 0.5 } }
            }
          >
            <img src="/png_transparent/ornament_sun_spike.png" alt="" />
          </motion.div>

          {/* Captions — staggered script appearance */}
          <motion.span
            className="hero-caption"
            style={{ top: '12%', right: '0%', rotate: '8deg' }}
            custom={0}
            variants={captionVariants}
            initial="hidden"
            animate="visible"
          >
            snow leopard core
          </motion.span>
          <motion.span
            className="hero-caption"
            style={{ top: '45%', left: '5%', rotate: '-5deg' }}
            custom={1}
            variants={captionVariants}
            initial="hidden"
            animate="visible"
          >
            much ink very pain
          </motion.span>
          <motion.span
            className="hero-caption"
            style={{ bottom: '20%', right: '15%', rotate: '3deg' }}
            custom={2}
            variants={captionVariants}
            initial="hidden"
            animate="visible"
          >
            not basic
          </motion.span>
          <motion.span
            className="hero-caption"
            style={{ bottom: '0%', left: '20%', rotate: '-8deg' }}
            custom={3}
            variants={captionVariants}
            initial="hidden"
            animate="visible"
          >
            wild inside
          </motion.span>
        </div>
      </div>
    </section>
  );
}
