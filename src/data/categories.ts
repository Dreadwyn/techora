export interface CategoryItem {
  slug: string;
  name: string;
  nameRu: string;
  description: string;
  descriptionRu: string;
  primary?: boolean;
  icon: 'monitor' | 'cpu' | 'package' | 'globe' | 'shield' | 'wrench' | 'zap' | 'shopping-bag';
  subcategories: string[];
}

export const CATEGORIES: CategoryItem[] = [
  {
    slug: 'windows',
    name: 'Windows',
    nameRu: 'Windows',
    description: 'Windows 10 & 11 errors, performance tuning, settings, drivers, and updates.',
    descriptionRu: 'Ошибки Windows 10 и 11, производительность, настройки, драйверы и обновления.',
    primary: true,
    icon: 'monitor',
    subcategories: ['performance', 'errors', 'settings', 'drivers', 'updates', 'troubleshooting'],
  },
  {
    slug: 'hardware',
    name: 'Hardware',
    nameRu: 'Железо',
    description: 'CPUs, GPUs, RAM, SSD health, storage diagnostics, and peripherals.',
    descriptionRu: 'Процессоры, видеокарты, ОЗУ, здоровье SSD, накопители и периферия.',
    icon: 'cpu',
    subcategories: ['cpu', 'gpu', 'ram', 'storage', 'diagnostics'],
  },
  {
    slug: 'software',
    name: 'Software',
    nameRu: 'Программы',
    description: 'Installing, uninstalling, compatibility checks, and safe updates.',
    descriptionRu: 'Установка, удаление, совместимость и безопасные обновления программ.',
    icon: 'package',
    subcategories: ['install', 'uninstall', 'compatibility', 'updates'],
  },
  {
    slug: 'internet',
    name: 'Internet & Browsers',
    nameRu: 'Интернет и браузеры',
    description: 'Chrome, Edge, Firefox, DNS, Wi-Fi stability, and memory optimization.',
    descriptionRu: 'Chrome, Edge, Firefox, DNS, Wi-Fi и оптимизация памяти браузера.',
    icon: 'globe',
    subcategories: ['browsers', 'wifi', 'dns', 'networking'],
  },
  {
    slug: 'security',
    name: 'Cybersecurity',
    nameRu: 'Кибербезопасность',
    description: 'Account protection, two-factor authentication, data safety, and malware removal.',
    descriptionRu: 'Защита аккаунтов, двухфакторная аутентификация, данные и вредоносное ПО.',
    icon: 'shield',
    subcategories: ['accounts', 'privacy', 'malware', 'backups'],
  },
  {
    slug: 'troubleshooting',
    name: 'Troubleshooting',
    nameRu: 'Диагностика',
    description: 'Crashes, freezes, system recovery, and structured fault isolation.',
    descriptionRu: 'Ошибки, зависания, восстановление системы и пошаговая диагностика.',
    icon: 'wrench',
    subcategories: ['crashes', 'recovery', 'diagnostics'],
  },
  {
    slug: 'productivity',
    name: 'Productivity',
    nameRu: 'Продуктивность',
    description: 'Office apps, file management, shortcuts, and practical automation.',
    descriptionRu: 'Офисные программы, работа с файлами и полезные инструменты.',
    icon: 'zap',
    subcategories: ['files', 'shortcuts', 'automation'],
  },
  {
    slug: 'buying-guides',
    name: 'Buying Guides',
    nameRu: 'Гиды по выбору',
    description: 'Practical guides for choosing laptops, components, accessories, and software.',
    descriptionRu: 'Выбор компьютеров, комплектующих, аксессуаров и программ.',
    icon: 'shopping-bag',
    subcategories: ['laptops', 'components', 'accessories'],
  },
];

export function getCategoryBySlug(slug: string): CategoryItem | undefined {
  return CATEGORIES.find((cat) => cat.slug === slug);
}
