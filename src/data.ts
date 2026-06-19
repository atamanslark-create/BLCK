import { Tournament, SocialLink, NewsItem, Clan, PlayerRanking, ShopItem } from './types';

export const INITIAL_TOURNAMENTS: Tournament[] = [
  {
    id: 't-cs2-cup-12',
    title: 'GameBro CS2 5v5 Cup #12',
    game: 'CS2',
    date: '2026-06-25',
    time: '18:00',
    prizePool: '5,000 ₴ + Скіни',
    status: 'open',
    maxTeams: 16,
    registeredTeams: ['CyberWolves', 'Dniprove', 'KyiV-Kings', 'Ghost_Riders', 'Carpathian Gladiators'],
    format: '5v5 Single Elimination, BO1 (Фінал BO3)',
    entryFee: 'Безкоштовно',
    rules: 'Стандартний киберспортивний регламент CS2. Гра ведеться на серверах з низьким пінгом для України. Використання стороннього софту, скриптів або багоюзу суворо заборонено та карається довічним баном у спільноті GameBro UA. Спілкування під час матчів відбувається у дискорд-кімнатах турніру.',
    discordLink: 'https://discord.gg/gamebroua'
  },
  {
    id: 't-dota-1v1-mid',
    title: 'Dota 2 Solo Mid Arena #4',
    game: 'Dota2',
    date: '2026-06-28',
    time: '17:05',
    prizePool: '3,000 ₴ + Аркани',
    status: 'open',
    maxTeams: 32,
    registeredTeams: ['Slayer_pro', 'Miracle_Fan', 'Dendi_junior', 'pudge_enjoyer', 'ukr_storm', 'Ghost-mid', 'Cyber_Ukr', 'DotaVibe'],
    format: '1v1 Mid-only, Double Elimination',
    entryFee: 'Безкоштовно',
    rules: 'Перемога присуджується за 2 кіли або за знесену Т1 вежу. Заборонено використання будь-яких рун, окрім рун води. Заборонено фармити ліс. Герої вибираються за домовленістю або дзеркальний пік SF/Puck/Queen of Pain на вирішальних стадіях.',
    discordLink: 'https://discord.gg/gamebroua'
  },
  {
    id: 't-val-showdown',
    title: 'Valorant Showdown 2v2',
    game: 'Other',
    date: '2026-06-26',
    time: '19:00',
    prizePool: '4,000 ₴ + Скін зброї',
    status: 'open',
    maxTeams: 16,
    registeredTeams: ['Sentinels_Ukr', 'NAVI_Enjoyer', 'Glitch_Gang', 'NoAimNoGain'],
    format: '2v2 Custom Match, Single Elimination',
    entryFee: 'Безкоштовно',
    rules: 'Турнір проводиться у форматі 2v2 на картах Bind, Ascent, Haven. Переможцем раунду виступає команда, що набрала першою 13 раундів. Заборонено використовувати баги з флешками чи смоками.',
    discordLink: 'https://discord.gg/gamebroua'
  },
  {
    id: 't-fifa-championship',
    title: 'FIFA 26 Ultimate Cup UA',
    game: 'FIFA',
    date: '2026-07-02',
    time: '16:30',
    prizePool: '4,000 ₴ + Медалі',
    status: 'upcoming',
    maxTeams: 32,
    registeredTeams: ['Sheva7', 'Mudryk_Speed', 'Zina_Vibe', 'Lviv_Leo'],
    format: '1v1 Play-off, Ultimate Team Mode',
    entryFee: '50 ₴ (у накопичувальний пул)',
    rules: 'Турнір проводиться онлайн серед користувачів PS5, Xbox Series та PC через кросплей у режимі FUT Friendlies. Час тайму — 6 хвилин. Складність — Легенда. Заборонено затягувати час перепасовкою на своїй половині поля більше 5 ігрових хвилин.',
    discordLink: 'https://discord.gg/gamebroua'
  },
  {
    id: 't-cs2-wingman',
    title: 'CS2 Wingman Cup: Cyber Duo #3',
    game: 'CS2',
    date: '2026-06-18',
    time: '19:00',
    prizePool: '1,500 ₴',
    status: 'completed',
    maxTeams: 8,
    registeredTeams: ['Duo_Pro', 'No_Mercy', 'Krypton', 'UA_Squadters', 'Aim_Bots', 'Flash_bang', 'Smoke_line', 'He_grenade'],
    format: '2v2 Wingman (Напарники), SE Cup',
    entryFee: 'Безкоштовно',
    rules: 'Напарники 2v2 на картах Vertigo, Overpass, Inferno (плейсиент напарників). Матчі до 16 раундів з автоматичним овертаймом у разі нічиєї.',
    discordLink: 'https://discord.gg/gamebroua'
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'Telegram',
    platform: 'telegram',
    url: 'https://t.me/gamebroua',
    handle: '@gamebro_ua',
    description: 'Головний інформаційний хаб: свіжі анонси турнірів, новини геймінгу, аналітика матчів та розіграші призів!',
    color: 'bg-sky-500 hover:bg-sky-600 text-white',
    accentColor: '#0EA5E9'
  },
  {
    name: 'Discord',
    platform: 'discord',
    url: 'https://discord.gg/gamebroua',
    handle: 'discord.gg/gamebroua',
    description: 'Серце нашої спільноти: голосовий зв’язок, автоматизований пошук напарників, турнірне лобі та щоденні геймінг-сесії.',
    color: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    accentColor: '#4F46E5'
  },
  {
    name: 'Twitch',
    platform: 'twitch',
    url: 'https://twitch.tv/gamebroua',
    handle: 'twitch.tv/gamebro_ua',
    description: 'Офіційні трансляції фіналів чемпіонатів, стріми шоу-матчів від наших адмінів, інтерактиви з глядачами та чат!',
    color: 'bg-purple-600 hover:bg-purple-700 text-white',
    accentColor: '#9333EA'
  },
  {
    name: 'YouTube',
    platform: 'youtube',
    url: 'https://youtube.com/c/gamebroua',
    handle: 'GameBro UA Gaming',
    description: 'Професійний контент: фірмові відео-огляди, хайлайти турнірів, гайди по метам (CS2/Dota) та розбори кращих моментів.',
    color: 'bg-red-600 hover:bg-red-700 text-white',
    accentColor: '#DC2626'
  }
];

export const STATS = [
  { label: 'Учасників спільноти', value: '4,500+', desc: 'Гравців у соцмережах та Discord' },
  { label: 'Проведено турнірів', value: '110+', desc: 'З CS 2, Dota 2, FIFA, Brawl' },
  { label: 'Розіграно призів', value: '185,000 ₴', desc: 'Загальний призовий фонд турнірів' },
  { label: 'Активних команд', value: '80+', desc: 'Постійно тренуються та грають разом' }
];

export const GAME_DETAILS = [
  {
    id: 'CS2',
    name: 'Counter-Strike 2',
    iconName: 'Shield',
    banner: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600',
    description: 'Регулярні кланові війни 5v5, щотижневі турніри Retake та Wingman, а також своя власна ліга з внутрішнім лобі.',
    colorClass: 'border-amber-500/30 shadow-amber-500/5',
    tagColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30'
  },
  {
    id: 'Dota2',
    name: 'Dota 2',
    iconName: 'Swords',
    banner: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600',
    description: 'Професійні змагання 5v5 (Ukr League), турніри 1v1 Arena для мідерів, постійна база для пошуку паті-ранкеду.',
    colorClass: 'border-red-500/30 shadow-red-500/5',
    tagColor: 'bg-red-500/10 text-red-500/90 border-red-500/30'
  },
  {
    id: 'FIFA',
    name: 'EA Sports FC / FIFA',
    iconName: 'Trophy',
    banner: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=600',
    description: 'Кубки Weekend League, дуелі 1v1 за титул найкращого кіберфутболіста, підтримка кросплею PS5, Xbox та ПК.',
    colorClass: 'border-cyan-500/30 shadow-cyan-500/5',
    tagColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
  }
];

export const INITIAL_NEWS: NewsItem[] = [
  {
    id: 'news-steam-1',
    title: 'Весняний розпродаж Steam 2026: Тисячі знижок та ексклюзивні нагороди!',
    category: 'івент',
    date: '18 червня 2026',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=600',
    summary: 'Сезонний розпродаж у Steam розпочався! Купуйте популярні кіберспортивні хіти зі знижкою до 90% та збирайте святкові колекційні картки.',
    content: 'Гарячий сезон знижок у Steam офіційно розпочато! Цього року Valve підготували унікальний інтерактивний квест та величезну кількість унікальних нагород. Гравці можуть збирати ексклюзивні колекційні картки, купувати стікери, значки та прикрашати свій Steam-профіль тематичними анімованими фонами. Майже всі відомі симулятори та шутери отримали значне зниження ціни, тож поспішайте до офіційного магазину Valve!',
    steamUrl: 'https://store.steampowered.com/news/'
  },
  {
    id: 'news-steam-2',
    title: 'CS2 Оновлення балансу: Зміни маппулу та покращення Subtick',
    category: 'оновлення',
    date: '17 червня 2026',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600',
    summary: 'Valve випустили черговий патч для Counter-Strike 2, суттєво оптимізувавши мережевий код та оновивши фізику димових гранат.',
    content: 'Велике оновлення Counter-Strike 2 спрямоване на усунення мікро-фризів та покращення реєстрації попадань на серверах. Розробники внесли зміни до геометрії карти Mirage та Vertigo, а також дещо переробили поведінку димових завіс під час вибуху осколкових гранат. Також оптимізовано затримку звукових ефектів для кращого орієнтування у просторі.',
    steamUrl: 'https://store.steampowered.com/news/app/730'
  },
  {
    id: 'news-steam-3',
    title: 'Dota 2: Crownfall Act IV — Фінал легендарной битви за Скайрас',
    category: 'івент',
    date: '15 червня 2026',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600',
    summary: 'Довгоочікуваний фінальний етап події "Crownfall" вже у грі. Відкрийте нові квести, унікальні локації та заберіть фірмові аркани.',
    content: 'Фінальний розділ епічної історії Crownfall відкриває двері до самого серця Шпилів Скайрасу. Гравцям належить завершити велику подорож, розв\'язати унікальні геймплейні квести на інтерактивній мапі та здобути ексклюзивні нагороди, включаючи нову аркану для Skywrath Mage та Vengeful Spirit. Долучайтеся до гри та змініть хід історії разом із мільйонами геймерів!',
    steamUrl: 'https://store.steampowered.com/news/app/570'
  },
  {
    id: 'news-steam-4',
    title: 'Оновлення клієнта Steam: Швидший запуск та краща сумісність геймпадів',
    category: 'новини',
    date: '12 червня 2026',
    image: 'https://images.unsplash.com/photo-1605901309584-818e25960a8f?auto=format&fit=crop&q=80&w=600',
    summary: 'Компанія Valve випустила нову стабільну збірку клієнта Steam з оптимізацією фонових навантажень та покращеннями для Steam Deck.',
    content: 'Свіже стабільне оновлення клієнта Steam приносить численні виправлення для користувачів на різних операційних системах. Покращено швидкість завантаження шейдерів для Steam Deck, покращено інтерфейс налаштування Bluetooth-контролерів DualSense та Xbox Series, а також знижено корисне споживання оперативної пам\'яті у фоновому режимі під час завантаження великих ігор.',
    steamUrl: 'https://store.steampowered.com/news/?feed=steam_blog'
  }
];

export const INITIAL_CLANS: Clan[] = [
  {
    id: 'clan-1',
    name: 'GameBro Crew',
    tag: 'GBC',
    membersCount: 45,
    rating: 2450,
    logo: '🏆',
    leader: 'Sh1nobi',
    description: 'Офіційний кістяк порталу GameBro UA. Постійні тренування, участь у PRO-дивізіонах та дружня атмосфера.'
  },
  {
    id: 'clan-2',
    name: 'Ukrainian Tigers',
    tag: 'UTG',
    membersCount: 38,
    rating: 2100,
    logo: '🐯',
    leader: 'ZloyPanda',
    description: 'Молодий та амбітний клан, орієнтований на швидке тактичне домінування у CS2 та Dota 2.'
  },
  {
    id: 'clan-3',
    name: 'Cyber Vikings',
    tag: 'CVK',
    membersCount: 29,
    rating: 1850,
    logo: '⚔️',
    leader: 'D1mpleUA',
    description: 'Північна витримка та залізний характер. Беремо участь у всіх щотижневих фанових кубках.'
  },
  {
    id: 'clan-4',
    name: 'Phoenix Force',
    tag: 'PHX',
    membersCount: 27,
    rating: 1600,
    logo: '🔥',
    leader: 'm0NESY_fan',
    description: 'Відроджуємось після поразок ще сильнішими! Відкритий набір для цілеспрямованих гравців від 16 років.'
  }
];

export const INITIAL_LEADERBOARD: PlayerRanking[] = [
  { rank: 1, username: 'Sh1nobi', xp: 2850, avatarUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=150' },
  { rank: 2, username: 'ZloyPanda', xp: 2420, avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150' },
  { rank: 3, username: 'D1mpleUA', xp: 2100, avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=150' },
  { rank: 4, username: 'm0NESY', xp: 1890, avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150' },
  { rank: 5, username: 'CyberBoy', xp: 1750, avatarUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=150' },
  { rank: 12, username: 'GameBro', xp: 1250, avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150', isCurrentUser: true }
];

export const INITIAL_SHOP_ITEMS: ShopItem[] = [
  {
    id: 'shop-hud-1',
    name: 'Худі GameBro "Champions" Neon Purple',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600',
    category: 'Одяг',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Лімітована серія фірмових худі GameBro UA з унікальним неоновим фіолетово-синім фірмовим логотипом. Матеріал — Натуральна трьохнитка (85% бавовна, 15% еластан), яка чудово тримає форму та зігріває під час довгих нічних сесій.'
  },
  {
    id: 'shop-hud-2',
    name: 'Ігрова Футболка GameBro Esports PRO',
    price: 799,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=600',
    category: 'Одяг',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Офіційна ігрова джерсі, виконана за технологією CoolMax, що дихає та ефективно відводить вологу під час напружених турнірних каток. Стильний чорно-неоновий принт з гербом GameBro UA.'
  },
  {
    id: 'shop-cap-1',
    name: 'Кепка GameBro Snapback "Vibe"',
    price: 499,
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=600',
    category: 'Аксесуари',
    sizes: ['One Size'],
    description: 'Зручний класичний снепбек з об’ємною вишивкою GameBro UA на передній панелі та регульованою застібкою ззаду.'
  }
];
