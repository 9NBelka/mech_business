
import React from 'react';
import { 
  Globe, 
  Cpu, 
  ShieldCheck, 
  Wrench, 
  BookOpen, 
  LayoutDashboard,
  Database,
  Eye,
  Activity,
  Zap,
  Lock,
  Search
} from 'lucide-react';
import { Product, Value } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'orbit',
    name: 'MECH ORBIT',
    domain: 'mechorbit.com',
    description: 'Центральне ядро та «єдине джерело правди». Операційна картина, фінанси та завантаження в масштабі всієї мережі.',
    icon: <Globe className="w-5 h-5 text-blue-500" />,
    category: 'platform'
  },
  {
    id: 'mechanic',
    name: 'MECH MECHANIC',
    domain: 'mechanic.vin',
    description: 'Інтерфейс для команди в боксі. Миттєва фотофіксація, чек-листи діагностики та контроль статусів робіт.',
    icon: <Wrench className="w-5 h-5 text-orange-500" />,
    category: 'app'
  },
  {
    id: 'bookvin',
    name: 'BOOKVIN',
    domain: 'book.vin',
    description: 'Додаток для автовласника. Цифрова сервісна книжка, прозорість процесу та доказова історія обслуговування.',
    icon: <BookOpen className="w-5 h-5 text-emerald-500" />,
    category: 'app'
  },
  {
    id: 'crm',
    name: 'MECH CRM',
    domain: 'crmmech.com',
    description: 'Система управління бізнес-процесами для перетворення операційного стандарту на прибуткову модель.',
    icon: <LayoutDashboard className="w-5 h-5 text-indigo-500" />,
    category: 'crm'
  },
  {
    id: 'aimech',
    name: 'AI MECH',
    domain: 'aimech.io',
    description: 'Рівень інтелекту екосистеми: автоматичне прогнозування поломок та аналіз операційних патернів команди.',
    icon: <Cpu className="w-5 h-5 text-purple-500" />,
    category: 'ai'
  },
  {
    id: 'profimech',
    name: 'PROFI MECH',
    domain: 'profimech.com',
    description: 'Система прозорих звітів та незалежної перевірки доказів. Інструмент підтримки високого стандарту якості.',
    icon: <ShieldCheck className="w-5 h-5 text-cyan-500" />,
    category: 'crm'
  }
];

export const VALUES: Value[] = [
  {
    title: 'Фіксація реальності',
    description: 'Кожна подія в боксі перетворюється на цифровий доказ. Ми виключаємо людський фактор там, де потрібні факти.',
    icon: <Eye className="w-6 h-6 text-blue-500" />
  },
  {
    title: 'Операційний стандарт',
    description: 'Ми будуємо не просто ПЗ, а інфраструктуру, яка робить сервіс керованим, прозорим та масштабованим.',
    icon: <Activity className="w-6 h-6 text-blue-500" />
  },
  {
    title: 'Довіра як актив',
    description: 'Доведена історія обслуговування підвищує цінність автомобіля та створює довгострокову лояльність клієнта.',
    icon: <Lock className="w-6 h-6 text-blue-500" />
  },
  {
    title: 'Мережевий Moat',
    description: 'Чим більше даних накопичується в системі, тим точнішою стає аналітика і вищим бар’єр для конкурентів.',
    icon: <Database className="w-6 h-6 text-blue-500" />
  }
];
