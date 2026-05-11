import type { HistoryScreenData } from '@/src/entities/history-screen/model/types';

// Temporary mock payload. Safe to remove after Directus integration is ready.
export const mockHistoryScreenData: HistoryScreenData = {
  characters: [
    {
      id: '1',
      slug: 'peter-i',
      title: 'Пётр I',
      years: '1672-1725',
      birthYear: 1672,
      deathYear: 1725,
      eraLabel: 'Россия: Императоры',
      shortDescription:
        'Первый император Всероссийский, реформатор армии, флота и государственного управления.',
      portraitUrl:
        'https://upload.wikimedia.org/wikipedia/commons/3/3f/Carel_de_Moor_-_Portrait_of_Peter_the_Great.jpg',
      metadata: [
        { label: 'Эпоха', value: 'Конец XVII - начало XVIII века' },
        { label: 'Роль', value: 'Император и реформатор' },
        { label: 'Столица', value: 'Санкт-Петербург' },
        { label: 'Реформа', value: 'Табель о рангах' },
      ],
      timeline: [
        { year: '1682', label: 'Начало соправления' },
        { year: '1697', label: 'Великое посольство в Европу' },
        { year: '1703', label: 'Основан Санкт-Петербург' },
        { year: '1721', label: 'Провозглашен императором' },
      ],
      achievements: [
        {
          id: 'p1',
          title: 'Создание флота',
          sectionId: 'fleet',
          periodLabel: '1696-1720',
          description:
            'Пётр I создал регулярный флот, что изменило военный баланс и дало выход к морским коммуникациям.',
        },
        {
          id: 'p2',
          title: 'Основание Санкт-Петербурга',
          sectionId: 'spb',
          periodLabel: '1703',
          description:
            'Новый город стал политическим и культурным центром, а позже столицей империи.',
        },
        {
          id: 'p3',
          title: 'Табель о рангах',
          sectionId: 'ranks',
          periodLabel: '1722',
          description:
            'Система служебных рангов связала карьерный рост с государственной службой, а не происхождением.',
        },
      ],
    },
    {
      id: '2',
      slug: 'ekaterina-ii',
      title: 'Екатерина II',
      years: '1729-1796',
      birthYear: 1729,
      deathYear: 1796,
      eraLabel: 'Россия: Императоры',
      shortDescription: 'Период просвещенного абсолютизма и территориального расширения империи.',
      portraitUrl:
        'https://upload.wikimedia.org/wikipedia/commons/4/4f/Vigilius_Eriksen_-_Catherine_II_of_Russia_-_Google_Art_Project.jpg',
      metadata: [
        { label: 'Эпоха', value: 'XVIII век' },
        { label: 'Роль', value: 'Императрица' },
        { label: 'Политика', value: 'Просвещенный абсолютизм' },
        { label: 'Реформа', value: 'Губернская реформа' },
      ],
      timeline: [
        { year: '1762', label: 'Восхождение на престол' },
        { year: '1767', label: 'Созыв Уложенной комиссии' },
        { year: '1783', label: 'Присоединение Крыма' },
        { year: '1796', label: 'Окончание правления' },
      ],
      achievements: [
        {
          id: 'e1',
          title: 'Губернская реформа',
          sectionId: 'province-reform',
          periodLabel: '1775',
          description:
            'Перестройка административного деления усилила управляемость регионов и централизовала власть.',
        },
        {
          id: 'e2',
          title: 'Развитие образования',
          sectionId: 'education',
          periodLabel: '1760-1790',
          description:
            'Поддержка просвещения и создание новых учебных учреждений усилили культурное развитие страны.',
        },
        {
          id: 'e3',
          title: 'Расширение империи',
          sectionId: 'expansion',
          periodLabel: '1768-1792',
          description:
            'Военные и дипломатические успехи привели к расширению территорий, включая присоединение Крыма.',
        },
      ],
    },
    {
      id: '3',
      slug: 'alexander-nevsky',
      title: 'Александр Невский',
      years: '1221-1263',
      birthYear: 1221,
      deathYear: 1263,
      eraLabel: 'Россия: Средневековье',
      shortDescription:
        'Князь Новгородский и Владимирский, известный дипломатией и победой в Невской битве.',
      portraitUrl:
        'https://upload.wikimedia.org/wikipedia/commons/1/14/Alexander_Nevsky%2C_by_Pavel_Korine.jpg',
      metadata: [
        { label: 'Эпоха', value: 'XIII век' },
        { label: 'Роль', value: 'Князь и полководец' },
        { label: 'Битва', value: 'Ледовое побоище' },
        { label: 'Статус', value: 'Святой' },
      ],
      timeline: [
        { year: '1240', label: 'Невская битва' },
        { year: '1242', label: 'Ледовое побоище' },
        { year: '1252', label: 'Великое княжение во Владимире' },
      ],
      achievements: [
        {
          id: 'a1',
          title: 'Невская битва',
          sectionId: 'neva-battle',
          periodLabel: '1240',
          description:
            'Победа на Неве укрепила международный авторитет Новгорода и сдержала внешнюю экспансию.',
        },
        {
          id: 'a2',
          title: 'Ледовое побоище',
          sectionId: 'ice-battle',
          periodLabel: '1242',
          description:
            'Разгром рыцарей Ливонского ордена на Чудском озере остановил продвижение на северо-запад Руси.',
        },
        {
          id: 'a3',
          title: 'Политическая дипломатия',
          sectionId: 'diplomacy',
          periodLabel: '1247-1263',
          description:
            'Сдержанная дипломатическая линия помогла сохранить устойчивость княжеств в сложной внешней обстановке.',
        },
      ],
    },
  ],
  timeline: {
    fromYear: 1200,
    toYear: 1800,
    markers: [
      { id: 'm1', year: 1252, characterId: '3', label: 'Александр Невский (начало великого княжения)' },
      { id: 'm2', year: 1721, characterId: '1', label: 'Пётр I (начало правления как император)' },
      { id: 'm3', year: 1762, characterId: '2', label: 'Екатерина II (восшествие на престол)' },
    ],
  },
};
