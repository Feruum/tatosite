export interface FlashItem {
  img: string;
  title: string;
  file: string;
  size: string;
}

export interface GalleryItem {
  title: string;
  meta: string;
  img: string;
  file: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface AboutPoint {
  label: string;
  text: string;
  img: string;
}

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Flash', href: '#flash' },
  { label: 'Custom', href: '#custom' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Booking', href: '#booking' },
];

export const aboutPoints: AboutPoint[] = [
  {
    label: 'blackwork',
    text: 'Bold black ink. No filler, no gradients, no soft stuff.',
    img: '/png_transparent/why_lion_mirror.png',
  },
  {
    label: 'meme flash',
    text: 'Doge, crying cats, samosa cats. Stupid ideas done seriously.',
    img: '/png_transparent/why_meme_punch_cat.png',
  },
  {
    label: 'kazakh ornaments',
    text: 'Neotribal motifs from the steppe. Old patterns, new skin.',
    img: '/png_transparent/ornament_sun_spike.png',
  },
  {
    label: 'weird custom',
    text: 'You bring the chaos. I bring the needle. Sketches from scratch.',
    img: '/png_transparent/why_original_art_spike.png',
  },
];

export const flashItems: FlashItem[] = [
  {
    img: '/png_transparent/samosa_cat.png',
    title: 'Samosa Cat',
    file: 'samosa_cat.png',
    size: '5-8 cm',
  },
  {
    img: '/png_transparent/zltxa_face.png',
    title: 'ZLTXA Face',
    file: 'zltxa_face.png',
    size: '6-10 cm',
  },
  {
    img: '/png_transparent/beshbarmak_creature.png',
    title: 'Beshbarmak',
    file: 'beshbarmak_flash.png',
    size: '7-12 cm',
  },
  {
    img: '/png_transparent/skating_snow_leopard.png',
    title: 'Skating Leopard',
    file: 'skating_leopard.png',
    size: '8-15 cm',
  },
  {
    img: '/png_transparent/why_dog_cap.png',
    title: 'Doge in Cap',
    file: 'doge_cap.png',
    size: '4-7 cm',
  },
  {
    img: '/png_transparent/why_meme_punch_cat.png',
    title: 'Punch Cat',
    file: 'punch_cat.png',
    size: '5-8 cm',
  },
];

export const gallery: GalleryItem[] = [
  {
    title: 'Skating Leopard',
    meta: 'Almaty / 2024',
    img: '/ui/work_01_skating_snow_leopard_tattoo_photo.png',
    file: 'skating_snow_leopard_tattoo.png',
  },
  {
    title: 'ZLTXA',
    meta: 'Almaty / 2024',
    img: '/ui/work_02_zltxa_tattoo_photo.png',
    file: 'zltxa_tattoo.png',
  },
  {
    title: 'Love Panther',
    meta: 'Almaty / 2023',
    img: '/ui/work_03_love_panther_tattoo_photo.png',
    file: 'love_panther_tattoo.png',
  },
  {
    title: 'Samosa Cat',
    meta: 'Almaty / 2024',
    img: '/ui/work_04_samosa_cat_tattoo_photo.png',
    file: 'samosa_cat_tattoo.png',
  },
  {
    title: 'Snow Leopard',
    meta: 'Almaty / 2023',
    img: '/ui/work_05_snow_leopard_tattoo_photo.png',
    file: 'snow_leopard_tattoo.png',
  },
  {
    title: 'Beshbarmak',
    meta: 'Almaty / 2024',
    img: '/ui/work_06_beshbarmak_tattoo_photo.png',
    file: 'beshbarmak_tattoo.png',
  },
];

export const faqItems: FaqItem[] = [
  {
    q: 'Больно ли делать тату?',
    a: 'Да, немного. Но не так, как ты боишься. Места с тонкой кожей чувствительнее, но всё терпимо. Перерыв можно сделать в любой момент.',
  },
  {
    q: 'Как записаться?',
    a: 'Пиши в Telegram или DM в Instagram. Опиши идею, место на теле, примерный размер. Я отвечаю в течение дня.',
  },
  {
    q: 'Можно прийти со своим эскизом?',
    a: 'Да. Принеси идею, референс, скриншот, мем — что угодно. Я доработаю под tattoo и согласую с тобой перед сеансом.',
  },
  {
    q: 'Где находится мастер?',
    a: 'Алматы. Точную локацию скажу при записи. Работаю в частной студии, не в салоне красоты.',
  },
  {
    q: 'Сколько стоит?',
    a: 'Зависит от размера, детализации и места. Flash дешевле, custom дороже. Цену называю после согласования эскиза.',
  },
  {
    q: 'Как подготовиться к сеансу?',
    a: 'Поешь, поспи, не пей алкоголь накануне. Надень удобную одежду, чтобы открыть место для тату. Всё остальное — на мне.',
  },
];

export const TELEGRAM_URL = 'https://t.me/zlxtx21';
export const INSTAGRAM_URL = 'https://instagram.com/z1xtx';
