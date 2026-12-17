const image = (name) => `${process.env.PUBLIC_URL}/images/${name}.webp`;

export const projects = [
  {
    id: 1,
    title: 'Mini Tanks War',
    image: image('Mini_Tanks_War'),
    group: 'itch',
    description:
      'Üretken Akademi bitirme projesi. Haritada hareket eden düşman tankları tek tek yok etmeye çalıştığın hızlı tempolu bir tank savaşı oyunu.',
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
      'Zıplayan topu helezon kulenin boşluklarından geçirerek aşağı indir. Kırmızı bölgelere çarpmamaya dikkat et, ne kadar derine inersen skorun o kadar yükselir.',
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
      'Zamana karşı oynanan bir refleks oyunu. Süre dolmadan ekrandaki tüm balonları patlat ve en yüksek skoru yakala.',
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
      'Klasik tuğla kırma oyunu. Topu sektir, tüm tuğlaları kırarak bölümü tamamla. İlerleyen bölümlerde farklı renkli tuğlalar seni bekliyor.',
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
      'Karmaşık labirentlerde doğru yolu bulup çiçeğe ulaş ve bir sonraki bölüme geç. Bölümler ilerledikçe labirentler zorlaşır.',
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
      'Aynı renkteki toplarla etkileşime girerek eşleştir ve en yüksek skoru yapmaya çalış.',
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
      'Karlı bir gecede eski sevgilisinden gelen mesajla evinden dışarı çıkan genç bir kızın hikâyesi. Bıraktığı ipuçlarını takip ederken beklenmedik yaratıklarla ve saplantılı bir katille başa çıkmaya çalıştığın bir korku oyunu. Steam üzerinde yayında.',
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
    description: 'Kendi marketini yönet. Siparişleri hazırla, teslimatları yap ve marketini adım adım büyüt.',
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
      'ASP.NET ve MSSQL ile geliştirilmiş blog platformu. Yazı paylaşabilir, kategorilere göz atabilir, içerikleri keşfedip yönetebilirsin.',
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
      'React ile yapılmış yemek sitesi. Yemekleri ve tatlıları kategorilere göre incele, beğendiklerini sipariş ver.',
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
      'Korku oyunları için hazırlanmış, kullanıcı dostu ve modern bir ayarlar menüsü arayüzü. Unity Asset Store üzerinde yayında.',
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
      'Gerçekçi su yüzeyi ve su altı efekti sistemi (Built-in RP). Unity Asset Store üzerinde yayında.',
    technologies: ['Unity'],
    link: 'https://assetstore.unity.com/packages/3d/environments/water-surface-underwater-system-built-in-rp-396850',
    year: 2026,
    role: 'Solo Game Developer',
  },
];

export const groups = [
  { id: 'steam', intro: 'Steam üzerinde yayınlanan ekip projeleri.', label: '🚂 Steam Projeleri' },
  { id: 'itch', intro: 'itch.io üzerinde oynayabileceğin kişisel ve ekip oyunları.', label: '🎮 Basic / Itch.io Projeler' },
  { id: 'general', intro: 'Web ve yazılım alanında geliştirdiğim projeler.', label: '💻 Genel / Yazılım Projeler' },
  { id: 'asset', intro: 'Unity Asset Store üzerinde yayınladığım paketler.', label: '🛒 Unity Asset Store' },
];
