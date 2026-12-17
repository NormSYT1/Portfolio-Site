const image = (name) => `${process.env.PUBLIC_URL}/images/${name}.webp`;

export const projects = [
  {
    id: 1,
    title: 'Mini Tanks War',
    image: image('Mini_Tanks_War'),
    group: 'itch',
    description:
      'Üretken Akademi bitirme projesi, etraftaki hareket eden tankları yok et.',
    technologies: ['Unity', 'C#'],
    link: 'https://normsyt1.itch.io/mini-tanks-war',
    year: 2024,
    role: 'Solo Game Developer',
  },
  {
    id: 2,
    title: 'Helix Jump',
    image: image('Helix_Jump'),
    group: 'itch',
    description:
      'Zıplayan topu boşluklardan geçir, kırmızı engellere çarpmadan aşağı in, skor kazan.',
    technologies: ['Unity', 'C#'],
    link: 'https://normsyt1.itch.io/helix-jump',
    year: 2024,
    role: 'Solo Game Developer',
  },
  {
    id: 3,
    title: 'Balloon Popping Game',
    image: image('Balloon_Popping_Game'),
    group: 'itch',
    description:
      'Zamana karşı yarış, ekrandaki tüm balonları patlatarak en yüksek skoru elde et.',
    technologies: ['Unity', 'C#'],
    link: 'https://normsyt1.itch.io/balloon-popping-game',
    year: 2025,
    role: 'Solo Game Developer',
  },
  {
    id: 4,
    title: 'Brick Breaker',
    image: image('Brick_Breaker'),
    group: 'itch',
    description:
      'Tüm tuğlaları kır ve bölümleri tamamla, ileriki bölümlerde farklı renk tuğlalar seni bekliyor.',
    technologies: ['Unity', 'C#'],
    link: 'https://normsyt1.itch.io/brick-breaker',
    year: 2023,
    role: 'Solo Game Developer',
  },
  {
    id: 5,
    title: 'Labyrinth Flower',
    image: image('Labyrinth_Flower'),
    group: 'itch',
    description:
      'Karmaşık labirentlerde doğru yolu bul, çiçeğe ulaşarak bir sonraki bölüme geç.',
    technologies: ['Unity', 'C#'],
    link: 'https://normsyt1.itch.io/labyrinth-flower',
    year: 2024,
    role: 'Solo Game Developer',
  },
  {
    id: 6,
    title: 'Colored Balls',
    image: image('Colored_Balls'),
    group: 'itch',
    description:
      'Aynı renkteki toplarla etkileşime gir ve en yüksek skoru yap.',
    technologies: ['Unity', 'C#'],
    link: 'https://normsyt1.itch.io/colored-balls',
    year: 2024,
    role: 'Solo Game Developer',
  },
  {
    id: 7,
    title: 'The Ice Is Watching',
    image: image('The_Ice_Is_Watching'),
    group: 'steam',
    description:
      'Genç kız, gizemli bir yaratıktan kaçarken karlı ormanda kayıp sevgilisini aramaya çalışır.',
    technologies: ['Unity', 'C#'],
    link: 'https://store.steampowered.com/app/4367760/The_Ice_is_Watching',
    year: 2026,
    role: 'Programmer, Tester',
  },
  {
    id: 8,
    title: 'Market Simülatör',
    image: image('Cargo_Simulator'),
    group: 'itch',
    description: 'Marketini büyüt, siparişleri hazırla ve teslimat yap.',
    technologies: ['Unity', 'C#'],
    link: 'https://normsyt1.itch.io/cargomarket-simulator',
    year: 2026,
    role: 'Programmer, Tester, Level Designer',
  },
  {
    id: 20,
    title: 'Blog Site',
    image: image('Blog_Site'),
    group: 'general',
    description:
      'Blog yazıları paylaş, kategorilere göz at, içerikleri keşfet ve yönet.',
    technologies: ['C#', 'HTML', 'CSS', 'MSSQL', 'ASP.NET'],
    link: 'http://normsytblogv1.somee.com',
    year: 2026,
    role: 'Full Stack Developer',
  },
  {
    id: 21,
    title: 'Food Site',
    image: image('Food_Site'),
    group: 'general',
    description:
      'Lezzetli yemekleri, tatlıları keşfet ve kategorileri inceleyip sipariş ver.',
    technologies: ['JavaScript', 'HTML', 'CSS', 'React'],
    link: 'https://normsyt1.github.io/REACT-FOOD-SITE/',
    year: 2026,
    role: 'Full Stack Developer',
  },
  {
    id: 30,
    title: 'Dark UI Settings Menu',
    image: image('Dark_UI'),
    group: 'asset',
    description:
      'Korku oyunu temalı bir ayarlar menüsü yapımı, kullanıcı dostu ve modern bir arayüz sunar.',
    technologies: ['Unity', 'Figma'],
    link: 'https://assetstore.unity.com/packages/2d/gui/dark-horror-themed-ui-396360',
    year: 2026,
    role: 'Solo Game Developer',
  },
  {
    id: 31,
    title: 'Water Surface',
    image: image('Water_Surface'),
    group: 'asset',
    description:
      'Su yüzeyi ve su altı efekti yapımı, gerçekçi su efektleri ve görsel deneyim sunar.',
    technologies: ['Unity'],
    link: 'https://assetstore.unity.com/packages/3d/environments/water-surface-underwater-system-built-in-rp-396850',
    year: 2026,
    role: 'Solo Game Developer',
  },
];

export const groups = [
  { id: 'steam', label: '🚂 Steam Projeleri' },
  { id: 'itch', label: '🎮 Basic / Itch.io Projeler' },
  { id: 'general', label: '💻 Genel / Yazılım Projeler' },
  { id: 'asset', label: '🛒 Unity Asset Store' },
];
