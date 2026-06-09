/* ============================================================
   HIDDEN GEM COLLECTIONS — Mock Data Layer
   In a production build this is replaced by API calls.
   ============================================================ */

// Reusable, already-proven product photography (high-res boutique shots)
const IMG = {
  dress:      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80',
  heels:      'https://lh3.googleusercontent.com/aida-public/AB6AXuB7sh48Q9MzGQ9Ke9tAuVFXoFNqWU_CIg0dLwUtsdB51ThJw963jeq0PGZffiaNAa9pnDTVZyeBDEqxa64KCsFS8cpT5i-_0g_RdqwEHne5I4OxZasNrJDHcesRYL0_EDD4s7QybxHoOSbr9ohOkZS-HIAfPQDR8NT_APU3PIbAtFDSh_IyAJ0GmesGcGddIJbbOg5xUrKJ4Wbiye1aBHJo5Jcx_xIhQj5efMVwwABsMqQa0RfDaR48sdwtcshqnbPrkvaQN2YmI6_x',
  bag:        'https://lh3.googleusercontent.com/aida-public/AB6AXuAkEEtpcOoh-yqYQ_RkltR7-UA4g5_JvhyNmWd8KJYygSMPM9luqkA1uGZ7rXEOZpAP-Whrb-EmvP4bxNGQWZitpALRUUqhSNtpPCrcQu7ficbhg55Er1RzUYebLUyZ2W9ZhS70eHT2_WjGAMbsV2yg8IPSwtfeC95U8nr5uuUSQPPPLaxTBPJ6fL7yPRcegtqrNRo15Sjv94gN8zMCBSZCirNu2UqvR9aHgTui8CyM-g7ZlA5xxuE1KNdtnIpzG89C0l8WE-5bblzE',
  blouse:     'https://lh3.googleusercontent.com/aida-public/AB6AXuCpV7YiGUKNqHu2HTitx6aI705NLTvGybRdNtFJ44-FXmu9OR9zHCnc9IzAgvbcX-6k5Ch5X-g12gS-nCgF-pcXhyz1R4xCmZ6SYRMGJ1j5T5QN4jA2ddHbsSItd9VXv7xeVNwP2-9jrBshaB5Fj68UiWOcasso9XE5pW2PPk4jIxYQjIi_5tKDfp5a_jsvwJFp3s918Sb5Cja2g5Dl5y07xwxHrSQnBd1xCqH9fp_rnXX2dUftdZALdROT1MuKpb2R78YbMAdB-CdE',
  blouse2:    'https://lh3.googleusercontent.com/aida-public/AB6AXuC6F7nF6xEiFsyUKjH3XNIe8iKDx8h_wwh5TGWcBNPg-apl3pC0QER1E6InA1d0RjOoL-mACPWuNZ-MMDTIpKtqKBkhlRzIntZeHIDigh6DXTw1Kmh96t8vtH6WGIUZgJY-Rkj2bYaslgV0WQQVGPv-R6Gr_xIRnA8JoJG5TYwJ7G8QvwlRZW9eXH4KQLnxDSDGNcW_yY6BmkUTn8NLsfQGYgpQm9h9fhmDmCzHiOWw-K7xz__apecr8m9OBhI8Xp0ckwIebeYSkLOc',
  velvetHeel: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpO1fICnN0Q47fmfHrEyfBZziEcPB2kiyZpLAOXFBIL-safUgDKabn_WqnZfeaKkGiF-C6cMde8K2KaF6UdPwsYOvSX0wy7kOtDLVIIwpC53Hcnfc80V-GSviur_eLBcPEvTDIGegEG4Vigvc0LoAMaFwOck72koXKdRG5zwMIooF_iZpUCZoPAGy14SVSNszfVBMP8siwq0TVs2Y-yaMO5KS8p9qpVHRVxAybMhKnj-D-KBscZrvrjkzIDUdHDVDDWDYdYLwN3ZAi',
  gown:       'https://lh3.googleusercontent.com/aida-public/AB6AXuD0RsRKA2J70Jz7-06w-BiWQOKOuZsUzjeEFU77wP3j8TqCGtk9m2_v1hMYbHy6ISQw8yblg1IWeLARTDPMwBOQ5MQSrKZY41BAmPmWfdH0OgsaAQPjehI7Cj0oe3dbNCm_54ouez7Bmy_EsJVZJSuGcb3aWKckm3MPFOKFilTcrX3eDyZTjBfLeuPFyHhZbwKZkKcaeHCDHP0G2bBVFfr6qnqmmL0RlZd6EbogCjFoCWtLMACul7yPNSPA6OGRbdOgSUPvZmyxxU4r',
  stiletto:   'https://lh3.googleusercontent.com/aida-public/AB6AXuCK6FhVzwGvmr0U6XEi7LBbPbyb18Gp-sK6PLJZnO9Mb8F88qQn0wh0izUjgH3fJU1mskm1Io9PKSI-s1fbB-GKdsO23of_UzmpbPNN-iDghMqYWdPPpt2WIq5wOLcnYPKYWalW4eBu9VNWPMW42PGSIz3_wqWPAdizi2PUoV1Qn5qYBHDnjQSknQaotsHzwNoK8wJ6HBCEAgkUM5krF_PqRnpRyCjtNojas48SUQl0uh8sX2Fq9X0g7XdeVgn_R0iaqZW8gbiGFR_J',
  tote:       'https://lh3.googleusercontent.com/aida-public/AB6AXuD9XN-J7EDSqtYdkh9gq1H_GIcEvY4AoHy2CS6QY3m4Ol7v51lGwIMEYv_47bxI5ezp3H2RXGYTptqKBfGAN6jW_eFlSMLujGz2fkFRaKR7Zrvjiby3152XagmR0OkcCdgvMeSCgu0vZ6wqFrIJxlCpv2PBRYZpY9MMPk-hGBOCV12iVXstQC9x4oUGeA0jsaTO6mqhhF_tyIUYhAjwasiuFpQAtQgCDbXstmvQuDN5rRyoyn8oErmKmY3b8OB2x1V6HBHUJA5MSN4v',
  clutch:     'https://lh3.googleusercontent.com/aida-public/AB6AXuAkadgfC44Gf4UXL5oXb5zW_hOz8wfxzBBTMp1WVQw86SQ-Km11ftVjn2Hsat3oiuBeh4AH9-Xkh87QMjOg5pJ0kyTOZd5omvoMsQ4HIUcuhmjD3mCssus0DnHxrMKVcmfWYIpjuYQhe4GrXiQSVSfblfASh6nHfWtpyZ22rifvFUJwhGaL1wQv09WsjOTjAyI5w2eIEi5VK481joqse5KBDXISy1TuznTx6m6xIeF3Xfut3k9c8TdeF332_SEkXBO0-FSvEKofMqtR',
  cotton:     'https://lh3.googleusercontent.com/aida-public/AB6AXuDuhYujQOXXxjqnnRJlC8ykOo6ZdPujoG52RyVyFpZjQXpkgnSM5YUDKBoH0s0nK8H5lni87EECvkI78O1IAyBPNR6S7tLAvOAOkqiiuMAmdNmsJsBoWkOkloRpHtSoJLpFwCyLGVhnnP_cL2gaLx4mvcc3m11xIQP6AePox_vHEIkSTb2QGU7BS7y3RHGUzRrlfFWFaKR7RAhxaZPqZhkM8FBZvksV5f6jpwyHYQUoVxFaIHUS_M1vjh4lYyPgaVwH9RIMBK8qkfEJ',
  map:        'https://lh3.googleusercontent.com/aida-public/AB6AXuD1djuxcxu9898FB2AidvwSUBxRl5EN2MbJ8sM5HkUh5-0aAXQKwftsWBN4VoqCnbAQci1pgbaJDmWZUyktLXSeDQrqOm7ap5AAh7187wP8jkzInsSJFIMi-QwE77u1IAiOIq5BUIc7hNudHrMhaIiYJIfIyR4w8sKcnwlFiZSmh7QG-f8ldxia5d1ZMLjQWdyGSQOzAf1Od1hVRnOvmWhfWTQudCPxdLMfLPaDuLIMfUk_cHRQ7k2acGOsMCcTE-AFAOaXGUd12aAp',
  avatar:     'https://lh3.googleusercontent.com/aida-public/AB6AXuAARAox7M2r0qNGraU96NIBWVZuL18nTqk0NC4-9-bUdDjqAr_Pxwnd3LL49I_C46fq_xcpI37Ixu77A59gH09H2nq5qOJLhcUSlawyZ5nnfgXk2brl96od0xEs3r9QQtHB3dp4Ox1qU-b01EF84aoK1idUui334WgcdyDUWvKmhr8rqIhfkMglfUussRS1haanH5sAigyN5yF3FcxH5yXaweXlprzr2OQYNRpVlZcqLxiuq1uHmXXYnWdemrqRCrTFOxbMN4KuXD_f'
};

const JERSEY = {
  // Premier League — real product photography (jerseystore.co.ke / championskit.in)
  arsenal: 'https://i0.wp.com/jerseystore.co.ke/wp-content/uploads/2024/05/img_6172.jpeg?resize=500%2C667&ssl=1',
  manutd:  'https://i0.wp.com/jerseystore.co.ke/wp-content/uploads/2025/07/manchester-united-adidas-home-shirt-2025-26_ss5_p-2027946492Bpv-22Bu-mbmtushvfpqbvpxcn8p72Bv-9ih3arxne4x7eohhsnss.jpg?resize=500%2C667&ssl=1',
  mancity: 'https://championskit.in/cdn/shop/files/rn-image_picker_lib_temp_e1c674d9-a627-44c6-83b6-602886e58e43.png',
  chelsea: 'https://i0.wp.com/jerseystore.co.ke/wp-content/uploads/2025/07/chelsea-nike-home-stadium-shirt-2025-26_ss5_p-2024924652Bpv-52Bu-2gcvqxc9vlx6povideuj2Bv-dwxcvwlvczc98nrqywdw.jpg?resize=500%2C667&ssl=1',
  // FIFA World Cup 2026 — real product photography (championskit.in)
  argentinaHome: 'https://championskit.in/cdn/shop/files/rn-image_picker_lib_temp_9df97e78-f684-4469-b0cc-4e215d00423a.png?v=1763730425&width=720',
  argentinaAway: 'https://championskit.in/cdn/shop/files/rn-image_picker_lib_temp_1ab33bee-13a9-4c28-bc4b-c1394f50d8c9.png?v=1773166776&width=720',
  brazilHome:    'https://championskit.in/cdn/shop/files/rn-image_picker_lib_temp_1934d4d5-ede2-4624-8787-ce42b13bf08b.png?v=1778134108&width=720',
  brazilAway:    'https://championskit.in/cdn/shop/files/rn-image_picker_lib_temp_c090c75a-0f7b-4349-af98-8e7ca6ed7273.png?v=1773499329&width=720',
  portugalHome:  'https://championskit.in/cdn/shop/files/rn-image_picker_lib_temp_aeeadc34-d19d-4112-9190-18ab89a412ea.png?v=1766053620&width=720',
  portugalAway:  'https://championskit.in/cdn/shop/files/rn-image_picker_lib_temp_92c6408a-d2fa-4220-b450-92b36c627033.png?v=1773170363&width=720',
  spainAway:     'https://championskit.in/cdn/shop/files/rn-image_picker_lib_temp_615db681-5dc4-401f-9a32-0ed65c2da2c9.png?v=1776323955&width=720',
  germanyHome:   'https://championskit.in/cdn/shop/files/rn-image_picker_lib_temp_9e0a255f-090d-4fd3-b769-a7b85803f11d.jpg?v=1763404908&width=720'
};

const CATEGORIES = [
  { id: 'all',        name: 'All',         icon: 'apps' },
  { id: 'jerseys',    name: 'Jerseys',     icon: 'sports_soccer' },
  { id: 'dresses',    name: 'Dresses',     icon: 'checkroom' },
  { id: 'shoes',      name: 'Shoes',       icon: 'footprint' },
  { id: 'bags',       name: 'Bags',        icon: 'shopping_bag' },
  { id: 'accessories',name: 'Accessories', icon: 'diamond' },
  { id: 'tops',       name: 'Tops',        icon: 'apparel' }
];

const PRODUCTS = [
  {
    id: 'p1', name: 'Emerald Silk Blouse', category: 'tops', sku: 'TP-092-EM',
    price: 4500, compareAt: 7500, rating: 4.8, reviews: 126, stock: 12,
    badge: 'Flash Sale', tags: ['New In', 'Limited'],
    sizes: ['S', 'M', 'L'], colors: [{ name: 'Forest', hex: '#0d7a5f' }, { name: 'Noir', hex: '#111' }],
    image: IMG.blouse, gallery: [IMG.blouse, IMG.blouse2, IMG.cotton],
    desc: 'A luxurious pure-silk blouse with a fluid drape, hand-finished seams and a mother-of-pearl button placket. Made for evening wear that turns heads. Limited pieces remaining.'
  },
  {
    id: 'p2', name: 'Velvet Evening Gown', category: 'dresses', sku: 'DR-092-EM',
    price: 12500, compareAt: null, rating: 4.9, reviews: 88, stock: 2,
    badge: 'Exclusive', tags: ['Editorial'],
    sizes: ['S', 'M', 'L'], colors: [{ name: 'Emerald', hex: '#0d9488' }, { name: 'Noir', hex: '#111' }],
    image: IMG.gown, gallery: [IMG.gown, IMG.dress, IMG.blouse],
    desc: 'Floor-sweeping silk-velvet gown with a sculpted bodice and bias-cut skirt. A true hidden gem for galas and the kind of nights you remember.'
  },
  {
    id: 'p3', name: 'Midnight Velvet Heels', category: 'shoes', sku: 'SH-104-BK',
    price: 8900, compareAt: 11000, rating: 4.7, reviews: 203, stock: 14,
    badge: null, tags: ['Best Seller'],
    sizes: ['37', '38', '39', '40'], colors: [{ name: 'Noir', hex: '#111' }],
    image: IMG.velvetHeel, gallery: [IMG.velvetHeel, IMG.heels, IMG.stiletto],
    desc: 'Italian-crafted velvet stilettos on a 90mm heel with a cushioned leather footbed. Sophisticated, comfortable, unforgettable.'
  },
  {
    id: 'p4', name: 'Caramel Leather Tote', category: 'bags', sku: 'BG-055-CR',
    price: 14500, compareAt: null, rating: 4.9, reviews: 64, stock: 8,
    badge: 'New', tags: ['New In'],
    sizes: ['One Size'], colors: [{ name: 'Caramel', hex: '#b5651d' }, { name: 'Noir', hex: '#111' }],
    image: IMG.tote, gallery: [IMG.tote, IMG.bag, IMG.clutch],
    desc: 'Structured full-grain leather tote with solid brass hardware and a suede-lined interior. Carries your whole world, beautifully.'
  },
  {
    id: 'p5', name: 'Noir Patent Stilettos', category: 'shoes', sku: 'SH-118-BK',
    price: 8900, compareAt: null, rating: 4.6, reviews: 151, stock: 14,
    badge: null, tags: [],
    sizes: ['37', '38', '39', '40', '41'], colors: [{ name: 'Noir', hex: '#111' }],
    image: IMG.stiletto, gallery: [IMG.stiletto, IMG.velvetHeel, IMG.heels],
    desc: 'Sleek patent-leather stilettos with a glossy finish and razor-sharp silhouette. The little black shoe every wardrobe deserves.'
  },
  {
    id: 'p6', name: 'Crystal Evening Clutch', category: 'accessories', sku: 'BG-201-SL',
    price: 6500, compareAt: 9000, rating: 4.8, reviews: 42, stock: 1,
    badge: 'Low Stock', tags: ['Limited'],
    sizes: ['One Size'], colors: [{ name: 'Silver', hex: '#c0c0c0' }],
    image: IMG.clutch, gallery: [IMG.clutch, IMG.bag, IMG.tote],
    desc: 'Hand-beaded crystal clutch with a concealed chain strap. Catches every flash of light in the room. Only one left.'
  },
  {
    id: 'p7', name: 'Tailored Cotton Blouse', category: 'tops', sku: 'TP-011-WH',
    price: 3200, compareAt: null, rating: 4.5, reviews: 310, stock: 24,
    badge: null, tags: ['Everyday'],
    sizes: ['S', 'M', 'L', 'XL'], colors: [{ name: 'White', hex: '#fff' }, { name: 'Sky', hex: '#7dd3fc' }],
    image: IMG.cotton, gallery: [IMG.cotton, IMG.blouse, IMG.blouse2],
    desc: 'Crisp Egyptian-cotton blouse with a structured collar and clean tailored lines. The effortless foundation of a capsule wardrobe.'
  },
  {
    id: 'p8', name: 'Designer Heels — Marble', category: 'shoes', sku: 'SH-077-NU',
    price: 9800, compareAt: 13000, rating: 4.7, reviews: 97, stock: 6,
    badge: 'Sale', tags: ['Best Seller'],
    sizes: ['37', '38', '39', '40'], colors: [{ name: 'Nude', hex: '#e3bc9a' }],
    image: IMG.heels, gallery: [IMG.heels, IMG.velvetHeel, IMG.stiletto],
    desc: 'Luxury designer heels with a dramatic silhouette and gold-accent heel cap. Photographed on marble for good reason.'
  },
  {
    id: 'p9', name: 'Editorial Flow Dress', category: 'dresses', sku: 'DR-145-BK',
    price: 10500, compareAt: null, rating: 4.9, reviews: 73, stock: 9,
    badge: 'New Arrival', tags: ['New In', 'Editorial'],
    sizes: ['S', 'M', 'L'], colors: [{ name: 'Noir', hex: '#111' }, { name: 'Emerald', hex: '#0d9488' }],
    image: IMG.dress, gallery: [IMG.dress, IMG.gown, IMG.blouse],
    desc: 'An elegant flowing dress with directional pleating that moves like liquid. Studio-shot minimalism for the woman who is the statement.'
  },
  {
    id: 'p10', name: 'Moody Leather Handbag', category: 'bags', sku: 'BG-066-BK',
    price: 13200, compareAt: null, rating: 4.8, reviews: 55, stock: 7,
    badge: null, tags: ['Best Seller'],
    sizes: ['One Size'], colors: [{ name: 'Noir', hex: '#111' }, { name: 'Cognac', hex: '#9a4f1b' }],
    image: IMG.bag, gallery: [IMG.bag, IMG.tote, IMG.clutch],
    desc: 'Premium pebbled-leather handbag with a magnetic flap and adjustable strap. Understated, luxurious, endlessly versatile.'
  },
  {
    id: 'p11', name: 'Forest Silk Wrap Top', category: 'tops', sku: 'TP-130-FR',
    price: 5200, compareAt: 6800, rating: 4.6, reviews: 61, stock: 10,
    badge: 'Sale', tags: ['Limited'],
    sizes: ['S', 'M', 'L'], colors: [{ name: 'Forest', hex: '#0d7a5f' }],
    image: IMG.blouse2, gallery: [IMG.blouse2, IMG.blouse, IMG.cotton],
    desc: 'A silk wrap top with a flattering V-neckline and tie waist. Day-to-night versatility in the season’s richest green.'
  },
  {
    id: 'p12', name: 'Gold Accent Diamond Studs', category: 'accessories', sku: 'AC-300-GD',
    price: 7800, compareAt: null, rating: 5.0, reviews: 38, stock: 15,
    badge: 'Exclusive', tags: ['Limited', 'New In'],
    sizes: ['One Size'], colors: [{ name: 'Gold', hex: '#eab308' }],
    image: IMG.clutch, gallery: [IMG.clutch, IMG.bag],
    desc: 'Champagne-gold studs with brilliant-cut stones. The finishing accent that signals you know exactly what you’re doing.'
  },

  /* ===== JERSEY DROP — Premier League ===== */
  {
    id: 'j1', name: 'Arsenal Home Jersey 24/25', category: 'jerseys', sku: 'JS-ARS-01',
    price: 500, compareAt: 1000, rating: 4.9, reviews: 214, stock: 30,
    badge: 'Flash Sale', tags: ['Premier League', 'New In'],
    sizes: ['S', 'M', 'L', 'XL'], colors: [{ name: 'Cannon Red', hex: '#EF0107' }],
    image: JERSEY.arsenal, gallery: [JERSEY.arsenal],
    desc: 'Official-fit Arsenal home kit in iconic cannon red with crisp white sleeves. Breathable performance fabric — wear it to the Emirates or the estate pitch.'
  },
  {
    id: 'j2', name: 'Manchester United Home 24/25', category: 'jerseys', sku: 'JS-MUN-01',
    price: 500, compareAt: 1000, rating: 4.8, reviews: 308, stock: 26,
    badge: 'Flash Sale', tags: ['Premier League', 'Best Seller'],
    sizes: ['S', 'M', 'L', 'XL'], colors: [{ name: 'Devil Red', hex: '#DA291C' }],
    image: JERSEY.manutd, gallery: [JERSEY.manutd],
    desc: 'The legendary Red Devils home shirt with a black collar trim. Moisture-wicking, true-to-size and built for matchday.'
  },
  {
    id: 'j3', name: 'Manchester City Home 24/25', category: 'jerseys', sku: 'JS-MCI-01',
    price: 500, compareAt: 1000, rating: 4.7, reviews: 142, stock: 22,
    badge: 'New', tags: ['Premier League', 'New In'],
    sizes: ['S', 'M', 'L', 'XL'], colors: [{ name: 'Sky Blue', hex: '#6CABDD' }],
    image: JERSEY.mancity, gallery: [JERSEY.mancity],
    desc: 'Sky-blue Manchester City home kit with navy collar detailing. Lightweight, sharp and ready for the treble chase.'
  },
  {
    id: 'j9', name: 'Chelsea Home Kit 25/26', category: 'jerseys', sku: 'JS-CHE-01',
    price: 500, compareAt: 1000, rating: 4.8, reviews: 187, stock: 24,
    badge: 'Flash Sale', tags: ['Premier League', 'New In'],
    sizes: ['S', 'M', 'L', 'XL'], colors: [{ name: 'Stamford Blue', hex: '#034694' }],
    image: JERSEY.chelsea, gallery: [JERSEY.chelsea],
    desc: 'The Blues’ 25/26 home shirt in classic Stamford Bridge blue. Nike stadium fit, breathable and matchday-ready.'
  },

  /* ===== JERSEY DROP — FIFA World Cup 2026 ===== */
  {
    id: 'j4', name: 'Brazil 2026 World Cup Home Jersey', category: 'jerseys', sku: 'JS-BRA-26',
    price: 3800, compareAt: 5000, rating: 4.9, reviews: 176, stock: 28,
    badge: 'Flash Sale', tags: ['World Cup', 'New In'],
    sizes: ['S', 'M', 'L', 'XL'], colors: [{ name: 'Canarinho', hex: '#FCD116' }],
    image: JERSEY.brazilHome, gallery: [JERSEY.brazilHome, JERSEY.brazilAway],
    desc: 'The 2026 canary-yellow Brazil home kit (player version) with green trim. Samba-ready, fan-favourite — limited World Cup drop.'
  },
  {
    id: 'j5', name: 'Argentina 2026 World Cup Home Jersey', category: 'jerseys', sku: 'JS-ARG-26',
    price: 3800, compareAt: 5000, rating: 5.0, reviews: 201, stock: 24,
    badge: 'Flash Sale', tags: ['World Cup', 'Best Seller'],
    sizes: ['S', 'M', 'L', 'XL'], colors: [{ name: 'Albiceleste', hex: '#75AADB' }],
    image: JERSEY.argentinaHome, gallery: [JERSEY.argentinaHome, JERSEY.argentinaAway],
    desc: 'The 2026 sky-blue and white striped Argentina home kit. Carry the Albiceleste pride — premium fan edition, while stocks last.'
  },
  {
    id: 'j6', name: 'Portugal 2026 World Cup Home Jersey', category: 'jerseys', sku: 'JS-POR-26',
    price: 3800, compareAt: 5000, rating: 4.9, reviews: 158, stock: 26,
    badge: 'New', tags: ['World Cup', 'New In'],
    sizes: ['S', 'M', 'L', 'XL'], colors: [{ name: 'Vermelho', hex: '#c8102e' }],
    image: JERSEY.portugalHome, gallery: [JERSEY.portugalHome, JERSEY.portugalAway],
    desc: 'The 2026 deep-red Portugal home kit with green trim. Worn by the Seleção — premium fan edition for the World Cup run.'
  },
  {
    id: 'j7', name: 'Spain 2026 World Cup Away Jersey', category: 'jerseys', sku: 'JS-ESP-26',
    price: 3800, compareAt: null, rating: 4.8, reviews: 121, stock: 20,
    badge: null, tags: ['World Cup'],
    sizes: ['S', 'M', 'L', 'XL'], colors: [{ name: 'La Roja', hex: '#1c2b6b' }],
    image: JERSEY.spainAway, gallery: [JERSEY.spainAway],
    desc: 'The 2026 Spain away kit (player version) in a bold modern colourway. Lightweight performance fabric, true-to-size fit.'
  },
  {
    id: 'j8', name: 'Germany 2026 World Cup Home Jersey', category: 'jerseys', sku: 'JS-GER-26',
    price: 3800, compareAt: 5000, rating: 4.8, reviews: 137, stock: 23,
    badge: 'Sale', tags: ['World Cup', 'Best Seller'],
    sizes: ['S', 'M', 'L', 'XL'], colors: [{ name: 'Die Mannschaft', hex: '#ffffff' }],
    image: JERSEY.germanyHome, gallery: [JERSEY.germanyHome],
    desc: 'The classic 2026 Germany home kit in clean white with black detailing. Four-star heritage, matchday-ready performance fit.'
  },

  /* ===== KENYAN BOUTIQUE STAPLES ===== */
  {
    id: 'k1', name: 'Ankara Print Maxi Dress', category: 'dresses', sku: 'BT-ANK-01',
    price: 5200, compareAt: null, rating: 4.8, reviews: 94, stock: 16,
    badge: 'New Arrival', tags: ['Boutique', 'New In'],
    sizes: ['S', 'M', 'L', 'XL'], colors: [{ name: 'Royal Print', hex: '#1d4ed8' }, { name: 'Sunset', hex: '#ea580c' }],
    image: IMG.dress, gallery: [IMG.dress, IMG.gown],
    desc: 'A flowing Ankara-print maxi tailored locally — bold African wax print, side pockets and a flattering empire waist. A true Nairobi boutique signature.'
  },
  {
    id: 'k2', name: 'Kitenge Two-Piece Set', category: 'dresses', sku: 'BT-KIT-02',
    price: 6500, compareAt: 8000, rating: 4.9, reviews: 73, stock: 11,
    badge: 'Sale', tags: ['Boutique', 'Limited'],
    sizes: ['S', 'M', 'L'], colors: [{ name: 'Emerald Wax', hex: '#0d9488' }, { name: 'Ruby Wax', hex: '#be123c' }],
    image: IMG.blouse2, gallery: [IMG.blouse2, IMG.blouse],
    desc: 'Matching Kitenge crop top and skirt set in vibrant wax fabric, hand-finished by Gikomba artisans. Statement co-ord for every occasion.'
  },
  {
    id: 'k3', name: 'Swahili Silk Kaftan', category: 'dresses', sku: 'BT-KAF-03',
    price: 7200, compareAt: null, rating: 4.7, reviews: 58, stock: 9,
    badge: null, tags: ['Boutique'],
    sizes: ['One Size'], colors: [{ name: 'Coast Gold', hex: '#eab308' }, { name: 'Indigo', hex: '#3730a3' }],
    image: IMG.gown, gallery: [IMG.gown, IMG.dress],
    desc: 'A breezy coastal kaftan in lightweight silk with intricate Swahili embroidery at the neckline. Effortless elegance from Lamu to Westlands.'
  },
  {
    id: 'k4', name: 'Maasai Beaded Sandals', category: 'shoes', sku: 'BT-MAA-04',
    price: 2800, compareAt: 3600, rating: 4.8, reviews: 132, stock: 20,
    badge: 'Sale', tags: ['Boutique', 'Best Seller'],
    sizes: ['37', '38', '39', '40', '41'], colors: [{ name: 'Maa Multi', hex: '#dc2626' }, { name: 'Noir', hex: '#111' }],
    image: IMG.heels, gallery: [IMG.heels, IMG.stiletto],
    desc: 'Handcrafted leather sandals with authentic Maasai beadwork in vivid tribal patterns. Comfortable, durable and unmistakably Kenyan.'
  },
  {
    id: 'k5', name: 'Kanga Wrap & Headscarf', category: 'accessories', sku: 'BT-KAN-05',
    price: 1500, compareAt: null, rating: 4.6, reviews: 88, stock: 40,
    badge: 'New', tags: ['Boutique', 'New In'],
    sizes: ['One Size'], colors: [{ name: 'Pwani Blue', hex: '#0ea5e9' }, { name: 'Jamhuri', hex: '#16a34a' }],
    image: IMG.cotton, gallery: [IMG.cotton, IMG.blouse],
    desc: 'A classic 100% cotton Kanga with a printed Swahili proverb border — wear it as a wrap, scarf or shawl. The most versatile piece in any Kenyan wardrobe.'
  }
];

// Customer orders (with tracking timeline)
const ORDERS = [
  {
    id: 'HDN-892', date: 'Today, 09:15 AM', total: 13400, payment: 'M-Pesa', status: 'out_for_delivery',
    rider: 'David', area: 'Ruaka', eta: 'Arriving Today',
    items: [{ name: 'Emerald Silk Blouse', qty: 1, image: IMG.blouse }, { name: 'Crystal Evening Clutch', qty: 1, image: IMG.clutch }],
    timeline: [
      { label: 'Order Placed', time: '08:40 AM', done: true },
      { label: 'Dispatched', time: '09:15 AM · Hub HQ', done: true },
      { label: 'Out for Delivery', time: 'Rider David approaching Ruaka', done: false, active: true },
      { label: 'Delivered', time: 'Pending', done: false }
    ]
  },
  {
    id: 'HDN-871', date: 'Yesterday', total: 8900, payment: 'M-Pesa', status: 'delivered',
    rider: 'Mary', area: 'Westlands', eta: 'Delivered',
    items: [{ name: 'Midnight Velvet Heels', qty: 1, image: IMG.velvetHeel }],
    timeline: [
      { label: 'Order Placed', time: 'Mon 14:02', done: true },
      { label: 'Dispatched', time: 'Mon 15:30', done: true },
      { label: 'Out for Delivery', time: 'Mon 16:10', done: true },
      { label: 'Delivered', time: 'Mon 17:24 · Signed by recipient', done: true }
    ]
  }
];

// Rider job board
const JOBS = {
  active: [
    { id: '8824A', priority: 'urgent', label: 'URGENT PICKUP', customer: 'Alex Kamau', phone: '0712 345 678', address: 'Two Rivers Mall, Ruaka', eta: '4 mins away', payment: 'Cash on Delivery', otp: '4827' },
    { id: '8825B', priority: 'standard', label: 'STANDARD DELIVERY', customer: 'Sarah Ochieng', phone: '0723 119 884', address: 'Sarit Centre, Westlands', eta: '12 mins away', payment: 'M-Pesa Paid', otp: '1593' },
    { id: '8826C', priority: 'standard', label: 'STANDARD DELIVERY', customer: 'David Mutua', phone: '0700 552 113', address: 'Village Market, Gigiri', eta: '25 mins away', payment: 'M-Pesa Paid', otp: '7042' }
  ],
  completed: [
    { id: '8810Z', priority: 'done', label: 'COMPLETED', customer: 'Mary Wanjiku', phone: '0712 000 111', address: 'Joyland Apartments, Ruaka', eta: 'Delivered 17:24', payment: 'Cash collected' },
    { id: '8809Y', priority: 'done', label: 'COMPLETED', customer: 'Joan Njeri', phone: '0733 444 555', address: 'Garden City, Thika Rd', eta: 'Delivered 15:02', payment: 'M-Pesa' }
  ],
  stats: { active: 3, completed: 12, earnings: 3850 }
};

// Inventory (attendant)
const INVENTORY = [
  { name: 'Emerald Silk Gown', sku: 'DR-092-EM', price: 12500, stock: 2,  category: 'dresses', image: IMG.gown,       badge: 'low' },
  { name: 'Noir Stilettos',    sku: 'SH-104-BK', price: 8900,  stock: 14, category: 'shoes',   image: IMG.stiletto,   badge: null  },
  { name: 'Caramel Leather Tote', sku: 'BG-055-CR', price: 14500, stock: 8, category: 'bags',  image: IMG.tote,       badge: 'new' },
  { name: 'Crystal Evening Clutch', sku: 'BG-201-SL', price: 6500, stock: 1, category: 'bags', image: IMG.clutch,     badge: 'low' },
  { name: 'Tailored Cotton Blouse', sku: 'TP-011-WH', price: 3200, stock: 24, category: 'tops', image: IMG.cotton,    badge: null  },
  { name: 'Emerald Silk Blouse', sku: 'TP-092-EM', price: 4500, stock: 12, category: 'tops',   image: IMG.blouse,     badge: null  },
  { name: 'Midnight Velvet Heels', sku: 'SH-104-VL', price: 8900, stock: 3, category: 'shoes', image: IMG.velvetHeel, badge: 'low' },
  { name: 'Editorial Flow Dress', sku: 'DR-145-BK', price: 10500, stock: 9, category: 'dresses', image: IMG.dress,    badge: null  }
];

// Manager insights
const INSIGHTS = {
  kpis: [
    { label: 'Total Revenue', value: 'KES 4.2M', icon: 'payments', delta: '+12.5% vs last week', tone: 'primary' },
    { label: 'Orders Today',  value: '48',       icon: 'shopping_cart', delta: 'Steady demand', tone: 'neutral' },
    { label: 'Active Riders', value: '842',      icon: 'two_wheeler', delta: '98% fulfillment', tone: 'primary' },
    { label: 'Top Category',  value: 'Footwear', icon: 'star',  delta: 'Exclusive tier', tone: 'tertiary' }
  ],
  weekly: [40, 55, 30, 70, 85, 60, 90],
  weekDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  fleet: [{ area: 'Ruaka', count: 2 }, { area: 'Kilimani', count: 1 }, { area: 'Westlands', count: 3 }],
  alerts: [
    { icon: 'inventory_2', title: 'Stock Depletion Risk', level: 'High', tone: 'tertiary',
      body: 'Velvet Rose sneakers projected to sell out by Thursday based on current velocity.', action: 'Reorder Inventory' },
    { icon: 'trending_up', title: 'Demand Surge Expected', level: 'Medium', tone: 'primary',
      body: 'Weather models predict rain; anticipate a 30% increase in outerwear orders this weekend.', action: null },
    { icon: 'storefront', title: 'Deadstock Opportunity', level: 'Low', tone: 'tertiary',
      body: 'Engagement for Red Leather Handbags dropped 60% this week. Consider a flash sale.', action: 'Launch Flash Sale' }
  ]
};

// Customer service / Help Center
const SUPPORT = {
  // Contact channels (the boutique "concierge")
  phone:    '+254 795 771 080',
  whatsapp: '254795771080',
  email:    'care@hiddengem.co.ke',
  hours:    'Mon–Sat · 8:00 AM – 8:00 PM EAT',
  // Quick-reply suggestions for the live chat
  quickReplies: [
    { label: 'Track my order',    key: 'track' },
    { label: 'Returns & refunds', key: 'returns' },
    { label: 'Payment help',      key: 'payment' },
    { label: 'Delivery info',     key: 'delivery' },
    { label: 'Talk to an agent',  key: 'agent' }
  ],
  // FAQ knowledge base — also powers the chat bot replies
  faqs: [
    { cat: 'Orders & Delivery', icon: 'local_shipping', q: 'How do I track my order?',
      a: 'Open <b>Orders</b> from the menu to see a live timeline for every purchase — from “Order Placed” to “Out for Delivery”. You’ll get a notification at each step, and your rider’s name appears once dispatched.' },
    { cat: 'Orders & Delivery', icon: 'schedule', q: 'How long does delivery take?',
      a: 'Within Nairobi, most orders arrive <b>same day or next day</b>. Outlying areas take 2–3 working days. Delivery inside the Nairobi metro is always <b>complimentary</b>.' },
    { cat: 'Payments', icon: 'payments', q: 'How does M-Pesa checkout work?',
      a: 'At checkout we send an <b>STK push</b> to your phone. Enter your M-Pesa PIN to authorise — you’re only charged once you confirm. A receipt code is saved to your order instantly.' },
    { cat: 'Payments', icon: 'lock', q: 'Is it safe to pay on the app?',
      a: 'Yes. Payments are processed through Safaricom’s secure M-Pesa gateway. We never see or store your PIN, and your card or wallet details stay encrypted.' },
    { cat: 'Returns', icon: 'cached', q: 'What is your return policy?',
      a: 'Enjoy <b>7-day returns</b> on unworn items with tags attached. Start a return from your order, or message us here and a concierge will arrange a free pickup.' },
    { cat: 'Returns', icon: 'account_balance_wallet', q: 'How long do refunds take?',
      a: 'Once we receive and inspect the item, refunds are sent back to your M-Pesa within <b>24–48 hours</b>. You’ll get a confirmation message with the transaction code.' },
    { cat: 'Products', icon: 'verified_user', q: 'Are your items authentic?',
      a: 'Every piece is hand-selected and <b>authenticity-verified</b> by our buyers before it’s listed. If anything ever falls short, we’ll make it right — guaranteed.' },
    { cat: 'Products', icon: 'straighten', q: 'How do I choose the right size?',
      a: 'Each product page lists available sizes. If you’re between sizes or need measurements, ask us in chat — we’ll check the garment for you before you buy.' },
    { cat: 'Account', icon: 'person', q: 'How do I change my delivery address?',
      a: 'Go to <b>Account → Delivery addresses</b> to add or edit where your gems are sent. You can pick a saved address at checkout.' }
  ]
};

window.HG_DATA = { IMG, CATEGORIES, PRODUCTS, ORDERS, JOBS, INVENTORY, INSIGHTS, SUPPORT };
