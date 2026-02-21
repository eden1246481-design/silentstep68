import type { NoiseZone, Review, Note, Route, TimeSlot, City, HealthEffect } from '@/types';

// Р“РѕСЂРѕРґР° РљР°Р·Р°С…СЃС‚Р°РЅР°
export const cities: City[] = [
  { id: 'almaty', name: 'РђР»РјР°С‚С‹', center: [43.2380, 76.8829], zoom: 12 },
  { id: 'astana', name: 'РђСЃС‚Р°РЅР°', center: [51.1699, 71.4491], zoom: 12 },
  { id: 'shymkent', name: 'РЁС‹РјРєРµРЅС‚', center: [42.3417, 69.5901], zoom: 12 },
];

// РЁСѓРјРѕРІС‹Рµ Р·РѕРЅС‹ РђР»РјР°С‚С‹ (СЂР°СЃС€РёСЂРµРЅРЅС‹Рµ РґР°РЅРЅС‹Рµ СЃ СЂР°Р·РЅС‹РјРё С„РѕСЂРјР°РјРё)
export const noiseZonesAlmaty: NoiseZone[] = [
  // Р’С‹СЃРѕРєРёР№ С€СѓРј - С†РµРЅС‚СЂ, РјР°РіРёСЃС‚СЂР°Р»Рё (РїРѕР»РёРіРѕРЅС‹)
  {
    id: 'alm-1',
    name: 'РџСЂРѕСЃРїРµРєС‚ РќР°Р·Р°СЂР±Р°РµРІР°',
    coordinates: [
      [43.2380, 76.8829],
      [43.2400, 76.8850],
      [43.2420, 76.8880],
      [43.2410, 76.8900],
      [43.2390, 76.8870],
      [43.2370, 76.8840],
    ],
    level: 'high',
    avgDb: 78,
    description: 'РћР¶РёРІР»С‘РЅРЅР°СЏ РјР°РіРёСЃС‚СЂР°Р»СЊ СЃ РёРЅС‚РµРЅСЃРёРІРЅС‹Рј РґРІРёР¶РµРЅРёРµРј',
    shape: 'polygon',
  },
  {
    id: 'alm-2',
    name: 'РЈР»РёС†Р° Р–РёР±РµРє Р–РѕР»С‹',
    coordinates: [
      [43.2550, 76.8700],
      [43.2570, 76.8720],
      [43.2590, 76.8750],
      [43.2580, 76.8770],
      [43.2560, 76.8740],
      [43.2540, 76.8710],
    ],
    level: 'high',
    avgDb: 75,
    description: 'Р¦РµРЅС‚СЂР°Р»СЊРЅР°СЏ СѓР»РёС†Р° СЃ РјР°РіР°Р·РёРЅР°РјРё Рё РєР°С„Рµ',
    shape: 'polygon',
  },
  {
    id: 'alm-3',
    name: 'РџСЂРѕСЃРїРµРєС‚ РђР»СЊ-Р¤Р°СЂР°Р±Рё',
    coordinates: [
      [43.2250, 76.9000],
      [43.2270, 76.9030],
      [43.2290, 76.9060],
      [43.2280, 76.9080],
      [43.2260, 76.9050],
      [43.2240, 76.9020],
    ],
    level: 'high',
    avgDb: 80,
    description: 'Р“Р»Р°РІРЅР°СЏ С‚СЂР°РЅСЃРїРѕСЂС‚РЅР°СЏ Р°СЂС‚РµСЂРёСЏ РіРѕСЂРѕРґР°',
    shape: 'polygon',
  },
  {
    id: 'alm-4',
    name: 'РЈР»РёС†Р° РЎРµР№С„СѓР»Р»РёРЅР°',
    coordinates: [
      [43.2650, 76.9450],
      [43.2670, 76.9480],
      [43.2690, 76.9510],
      [43.2680, 76.9530],
      [43.2660, 76.9500],
      [43.2640, 76.9470],
    ],
    level: 'high',
    avgDb: 76,
    description: 'РћР¶РёРІР»С‘РЅРЅР°СЏ СѓР»РёС†Р° СЃ РёРЅС‚РµРЅСЃРёРІРЅС‹Рј С‚СЂР°С„РёРєРѕРј',
    shape: 'polygon',
  },
  {
    id: 'alm-5',
    name: 'РџСЂРѕСЃРїРµРєС‚ Р Р°Р№С‹РјР±РµРєР°',
    coordinates: [
      [43.2800, 76.8900],
      [43.2820, 76.8930],
      [43.2840, 76.8960],
      [43.2830, 76.8980],
      [43.2810, 76.8950],
      [43.2790, 76.8920],
    ],
    level: 'high',
    avgDb: 77,
    description: 'РњР°РіРёСЃС‚СЂР°Р»СЊ СЃ РїР»РѕС‚РЅС‹Рј РґРІРёР¶РµРЅРёРµРј',
    shape: 'polygon',
  },
  // РЎСЂРµРґРЅРёР№ С€СѓРј (РєСЂСѓРіРё)
  {
    id: 'alm-6',
    name: 'Р Р°Р№РѕРЅ РђСѓСЌР·РѕРІР°',
    coordinates: [[43.2450, 76.8600]],
    level: 'medium',
    avgDb: 62,
    description: 'Р–РёР»РѕР№ СЂР°Р№РѕРЅ СЃ СѓРјРµСЂРµРЅРЅС‹Рј С‚СЂР°С„РёРєРѕРј',
    shape: 'circle',
    radius: 800,
  },
  {
    id: 'alm-7',
    name: 'Р Р°Р№РѕРЅ Р‘РѕСЃС‚Р°РЅРґС‹Рє',
    coordinates: [[43.2350, 76.9200]],
    level: 'medium',
    avgDb: 58,
    description: 'РЎРїР°Р»СЊРЅС‹Р№ СЂР°Р№РѕРЅ СЃ СЂР°Р·РІРёС‚РѕР№ РёРЅС„СЂР°СЃС‚СЂСѓРєС‚СѓСЂРѕР№',
    shape: 'circle',
    radius: 900,
  },
  {
    id: 'alm-8',
    name: 'Р Р°Р№РѕРЅ Р–РµС‚С‹СЃСѓ',
    coordinates: [[43.2700, 76.9100]],
    level: 'medium',
    avgDb: 60,
    description: 'Р–РёР»РѕР№ СЂР°Р№РѕРЅ СЃРѕ СЃСЂРµРґРЅРёРј СѓСЂРѕРІРЅРµРј С€СѓРјР°',
    shape: 'circle',
    radius: 700,
  },
  {
    id: 'alm-9',
    name: 'Р Р°Р№РѕРЅ РђР»РјР°Р»РёРЅСЃРєРёР№',
    coordinates: [[43.2520, 76.9350]],
    level: 'medium',
    avgDb: 63,
    description: 'Р¦РµРЅС‚СЂР°Р»СЊРЅС‹Р№ Р¶РёР»РѕР№ СЂР°Р№РѕРЅ',
    shape: 'circle',
    radius: 600,
  },
  // РќРёР·РєРёР№ С€СѓРј - РїР°СЂРєРё, СЃРєРІРµСЂС‹ (РїРѕР»РёРіРѕРЅС‹ Рё РєСЂСѓРіРё)
  {
    id: 'alm-10',
    name: 'РџР°СЂРє РёРјРµРЅРё 28 РіРІР°СЂРґРµР№С†РµРІ',
    coordinates: [
      [43.2500, 76.9550],
      [43.2520, 76.9580],
      [43.2540, 76.9610],
      [43.2530, 76.9630],
      [43.2510, 76.9600],
      [43.2490, 76.9570],
    ],
    level: 'low',
    avgDb: 45,
    description: 'РўРёС…РёР№ РїР°СЂРє РґР»СЏ РїСЂРѕРіСѓР»РѕРє Рё РѕС‚РґС‹С…Р°',
    shape: 'polygon',
  },
  {
    id: 'alm-11',
    name: 'РЎРєРІРµСЂ Сѓ Р¦РµРЅС‚СЂР°Р»СЊРЅРѕРіРѕ СЃС‚Р°РґРёРѕРЅР°',
    coordinates: [
      [43.2600, 76.9450],
      [43.2620, 76.9480],
      [43.2640, 76.9510],
      [43.2630, 76.9530],
      [43.2610, 76.9500],
      [43.2590, 76.9470],
    ],
    level: 'low',
    avgDb: 42,
    description: 'Р—РµР»С‘РЅР°СЏ Р·РѕРЅР° СЃ РјРёРЅРёРјР°Р»СЊРЅС‹Рј С€СѓРјРѕРј',
    shape: 'polygon',
  },
  {
    id: 'alm-12',
    name: 'Р‘РѕС‚Р°РЅРёС‡РµСЃРєРёР№ СЃР°Рґ',
    coordinates: [[43.2200, 76.9100]],
    level: 'low',
    avgDb: 38,
    description: 'РЎР°РјРѕРµ С‚РёС…РѕРµ РјРµСЃС‚Рѕ РІ РіРѕСЂРѕРґРµ',
    shape: 'circle',
    radius: 1000,
  },
  {
    id: 'alm-13',
    name: 'РџР°СЂРє Р“РѕСЂСЊРєРѕРіРѕ',
    coordinates: [
      [43.2750, 76.9350],
      [43.2770, 76.9380],
      [43.2790, 76.9410],
      [43.2780, 76.9430],
      [43.2760, 76.9400],
      [43.2740, 76.9370],
    ],
    level: 'low',
    avgDb: 44,
    description: 'Р¦РµРЅС‚СЂР°Р»СЊРЅС‹Р№ РїР°СЂРє РѕС‚РґС‹С…Р°',
    shape: 'polygon',
  },
  {
    id: 'alm-14',
    name: 'РЎРєРІРµСЂ РёРј. РђР±Р°СЏ',
    coordinates: [[43.2650, 76.8750]],
    level: 'low',
    avgDb: 41,
    description: 'РўРёС…РёР№ СЃРєРІРµСЂ РІ С†РµРЅС‚СЂРµ',
    shape: 'circle',
    radius: 400,
  },
  {
    id: 'alm-15',
    name: 'РџР°СЂРє Р”РѕСЃС‚С‹Рє',
    coordinates: [[43.2280, 76.9500]],
    level: 'low',
    avgDb: 43,
    description: 'РџР°СЂРє РґР»СЏ СЃРµРјРµР№РЅРѕРіРѕ РѕС‚РґС‹С…Р°',
    shape: 'circle',
    radius: 500,
  },
];

// РЁСѓРјРѕРІС‹Рµ Р·РѕРЅС‹ РђСЃС‚Р°РЅС‹
export const noiseZonesAstana: NoiseZone[] = [
  // Р’С‹СЃРѕРєРёР№ С€СѓРј
  {
    id: 'ast-1',
    name: 'РџСЂРѕСЃРїРµРєС‚ РљР°Р±Р°РЅР±Р°Р№ Р±Р°С‚С‹СЂР°',
    coordinates: [
      [51.1600, 71.4200],
      [51.1620, 71.4230],
      [51.1640, 71.4260],
      [51.1630, 71.4280],
      [51.1610, 71.4250],
      [51.1590, 71.4220],
    ],
    level: 'high',
    avgDb: 77,
    description: 'Р“Р»Р°РІРЅР°СЏ РјР°РіРёСЃС‚СЂР°Р»СЊ Р»РµРІРѕРіРѕ Р±РµСЂРµРіР°',
    shape: 'polygon',
  },
  {
    id: 'ast-2',
    name: 'РџСЂРѕСЃРїРµРєС‚ РўСѓСЂР°РЅ',
    coordinates: [
      [51.1500, 71.4000],
      [51.1520, 71.4030],
      [51.1540, 71.4060],
      [51.1530, 71.4080],
      [51.1510, 71.4050],
      [51.1490, 71.4020],
    ],
    level: 'high',
    avgDb: 74,
    description: 'РћР¶РёРІР»С‘РЅРЅС‹Р№ РїСЂРѕСЃРїРµРєС‚ СЃ РёРЅС‚РµРЅСЃРёРІРЅС‹Рј РґРІРёР¶РµРЅРёРµРј',
    shape: 'polygon',
  },
  {
    id: 'ast-3',
    name: 'РЈР»РёС†Р° РЎР°СЂС‹Р°СЂРєР°',
    coordinates: [
      [51.1700, 71.4300],
      [51.1720, 71.4330],
      [51.1740, 71.4360],
      [51.1730, 71.4380],
      [51.1710, 71.4350],
      [51.1690, 71.4320],
    ],
    level: 'high',
    avgDb: 76,
    description: 'Р¦РµРЅС‚СЂР°Р»СЊРЅР°СЏ СѓР»РёС†Р° РґРµР»РѕРІРѕРіРѕ СЂР°Р№РѕРЅР°',
    shape: 'polygon',
  },
  {
    id: 'ast-4',
    name: 'РџСЂРѕСЃРїРµРєС‚ РњР°РЅРіРёР»РёРє Р•Р»',
    coordinates: [[51.1400, 71.3800]],
    level: 'high',
    avgDb: 73,
    description: 'РќРѕРІР°СЏ РјР°РіРёСЃС‚СЂР°Р»СЊ РіРѕСЂРѕРґР°',
    shape: 'circle',
    radius: 700,
  },
  // РЎСЂРµРґРЅРёР№ С€СѓРј
  {
    id: 'ast-5',
    name: 'Р Р°Р№РѕРЅ РќСѓСЂР°',
    coordinates: [[51.1800, 71.3800]],
    level: 'medium',
    avgDb: 61,
    description: 'Р–РёР»РѕР№ СЂР°Р№РѕРЅ СЃ СѓРјРµСЂРµРЅРЅС‹Рј С‚СЂР°С„РёРєРѕРј',
    shape: 'circle',
    radius: 800,
  },
  {
    id: 'ast-6',
    name: 'Р Р°Р№РѕРЅ РђР»РјР°С‚С‹',
    coordinates: [[51.1400, 71.4500]],
    level: 'medium',
    avgDb: 59,
    description: 'РЎРїР°Р»СЊРЅС‹Р№ СЂР°Р№РѕРЅ',
    shape: 'circle',
    radius: 750,
  },
  {
    id: 'ast-7',
    name: 'Р Р°Р№РѕРЅ Р•СЃРёР»СЊ',
    coordinates: [[51.1650, 71.3900]],
    level: 'medium',
    avgDb: 60,
    description: 'Р–РёР»РѕР№ СЂР°Р№РѕРЅ РЅР° Р»РµРІРѕРј Р±РµСЂРµРіСѓ',
    shape: 'circle',
    radius: 650,
  },
  // РќРёР·РєРёР№ С€СѓРј
  {
    id: 'ast-8',
    name: 'РџР°СЂРє РџСЂРµР·РёРґРµРЅС‚Р°',
    coordinates: [
      [51.1650, 71.4150],
      [51.1670, 71.4180],
      [51.1690, 71.4210],
      [51.1680, 71.4230],
      [51.1660, 71.4200],
      [51.1640, 71.4170],
    ],
    level: 'low',
    avgDb: 43,
    description: 'РџР°СЂРє РґР»СЏ РѕС‚РґС‹С…Р° Рё РїСЂРѕРіСѓР»РѕРє',
    shape: 'polygon',
  },
  {
    id: 'ast-9',
    name: 'РќР°Р±РµСЂРµР¶РЅР°СЏ Р•СЃРёР»СЊ',
    coordinates: [
      [51.1550, 71.4100],
      [51.1570, 71.4130],
      [51.1590, 71.4160],
      [51.1580, 71.4180],
      [51.1560, 71.4150],
      [51.1540, 71.4120],
    ],
    level: 'low',
    avgDb: 46,
    description: 'РўРёС…Р°СЏ РЅР°Р±РµСЂРµР¶РЅР°СЏ СЂРµРєРё',
    shape: 'polygon',
  },
  {
    id: 'ast-10',
    name: 'Р‘РѕС‚Р°РЅРёС‡РµСЃРєРёР№ СЃР°Рґ',
    coordinates: [[51.1750, 71.4400]],
    level: 'low',
    avgDb: 40,
    description: 'РўРёС…Р°СЏ Р·РѕРЅР° СЃ СЂРµРґРєРёРјРё СЂР°СЃС‚РµРЅРёСЏРјРё',
    shape: 'circle',
    radius: 600,
  },
  {
    id: 'ast-11',
    name: 'РџР°СЂРє Р–Р°СЃС‚Р°СЂ',
    coordinates: [[51.1450, 71.4200]],
    level: 'low',
    avgDb: 44,
    description: 'РџР°СЂРє РґР»СЏ РјРѕР»РѕРґС‘Р¶Рё',
    shape: 'circle',
    radius: 500,
  },
];

// РЁСѓРјРѕРІС‹Рµ Р·РѕРЅС‹ РЁС‹РјРєРµРЅС‚Р°
export const noiseZonesShymkent: NoiseZone[] = [
  // Р’С‹СЃРѕРєРёР№ С€СѓРј
  {
    id: 'shy-1',
    name: 'РџСЂРѕСЃРїРµРєС‚ РўР°СѓРєРµ С…Р°РЅР°',
    coordinates: [
      [42.3300, 69.5800],
      [42.3320, 69.5830],
      [42.3340, 69.5860],
      [42.3330, 69.5880],
      [42.3310, 69.5850],
      [42.3290, 69.5820],
    ],
    level: 'high',
    avgDb: 75,
    description: 'Р“Р»Р°РІРЅР°СЏ РјР°РіРёСЃС‚СЂР°Р»СЊ РіРѕСЂРѕРґР°',
    shape: 'polygon',
  },
  {
    id: 'shy-2',
    name: 'РЈР»РёС†Р° Р‘Р°Р№С‚СѓСЂСЃС‹РЅРѕРІР°',
    coordinates: [
      [42.3450, 69.5900],
      [42.3470, 69.5930],
      [42.3490, 69.5960],
      [42.3480, 69.5980],
      [42.3460, 69.5950],
      [42.3440, 69.5920],
    ],
    level: 'high',
    avgDb: 73,
    description: 'Р¦РµРЅС‚СЂР°Р»СЊРЅР°СЏ СѓР»РёС†Р° СЃ Р°РєС‚РёРІРЅС‹Рј РґРІРёР¶РµРЅРёРµРј',
    shape: 'polygon',
  },
  {
    id: 'shy-3',
    name: 'РЈР»РёС†Р° РљСѓРЅР°РµРІР°',
    coordinates: [[42.3350, 69.5700]],
    level: 'high',
    avgDb: 74,
    description: 'РћР¶РёРІР»С‘РЅРЅР°СЏ СѓР»РёС†Р°',
    shape: 'circle',
    radius: 600,
  },
  // РЎСЂРµРґРЅРёР№ С€СѓРј
  {
    id: 'shy-4',
    name: 'Р Р°Р№РѕРЅ РђР±Р°Р№',
    coordinates: [[42.3500, 69.5700]],
    level: 'medium',
    avgDb: 60,
    description: 'Р–РёР»РѕР№ СЂР°Р№РѕРЅ',
    shape: 'circle',
    radius: 800,
  },
  {
    id: 'shy-5',
    name: 'Р Р°Р№РѕРЅ РљР°СЂР°С‚Р°Сѓ',
    coordinates: [[42.3200, 69.6000]],
    level: 'medium',
    avgDb: 57,
    description: 'РЎРїР°Р»СЊРЅС‹Р№ СЂР°Р№РѕРЅ',
    shape: 'circle',
    radius: 750,
  },
  {
    id: 'shy-6',
    name: 'Р Р°Р№РѕРЅ Р•РЅР±РµРєС€Рё',
    coordinates: [[42.3400, 69.6100]],
    level: 'medium',
    avgDb: 59,
    description: 'Р–РёР»РѕР№ СЂР°Р№РѕРЅ СЃ СѓРјРµСЂРµРЅРЅС‹Рј С€СѓРјРѕРј',
    shape: 'circle',
    radius: 700,
  },
  // РќРёР·РєРёР№ С€СѓРј
  {
    id: 'shy-7',
    name: 'РџР°СЂРє РёРјРµРЅРё РђР±Р°СЏ',
    coordinates: [
      [42.3400, 69.5850],
      [42.3420, 69.5880],
      [42.3440, 69.5910],
      [42.3430, 69.5930],
      [42.3410, 69.5900],
      [42.3390, 69.5870],
    ],
    level: 'low',
    avgDb: 42,
    description: 'Р¦РµРЅС‚СЂР°Р»СЊРЅС‹Р№ РїР°СЂРє РіРѕСЂРѕРґР°',
    shape: 'polygon',
  },
  {
    id: 'shy-8',
    name: 'РЎРєРІРµСЂ Р–Р°СЃС‚Р°СЂ',
    coordinates: [
      [42.3350, 69.5950],
      [42.3370, 69.5980],
      [42.3390, 69.6010],
      [42.3380, 69.6030],
      [42.3360, 69.6000],
      [42.3340, 69.5970],
    ],
    level: 'low',
    avgDb: 44,
    description: 'РўРёС…РёР№ СЃРєРІРµСЂ РґР»СЏ РѕС‚РґС‹С…Р°',
    shape: 'polygon',
  },
  {
    id: 'shy-9',
    name: 'Р‘РѕС‚Р°РЅРёС‡РµСЃРєРёР№ СЃР°Рґ',
    coordinates: [[42.3250, 69.5800]],
    level: 'low',
    avgDb: 39,
    description: 'РўРёС…Р°СЏ Р·РѕРЅР° СЃ С„Р»РѕСЂРѕР№',
    shape: 'circle',
    radius: 550,
  },
  {
    id: 'shy-10',
    name: 'РџР°СЂРє РќРµР·Р°РІРёСЃРёРјРѕСЃС‚Рё',
    coordinates: [[42.3550, 69.5950]],
    level: 'low',
    avgDb: 43,
    description: 'РџР°СЂРє РґР»СЏ СЃРµРјРµР№РЅРѕРіРѕ РѕС‚РґС‹С…Р°',
    shape: 'circle',
    radius: 650,
  },
];

// Р’СЃРµ С€СѓРјРѕРІС‹Рµ Р·РѕРЅС‹ РїРѕ РіРѕСЂРѕРґР°Рј
export const allNoiseZones: Record<string, NoiseZone[]> = {
  almaty: noiseZonesAlmaty,
  astana: noiseZonesAstana,
  shymkent: noiseZonesShymkent,
};

// РўРµРєСѓС‰РёРµ Р·РѕРЅС‹ (РґР»СЏ СЃРѕРІРјРµСЃС‚РёРјРѕСЃС‚Рё)
export const noiseZones = noiseZonesAlmaty;

// РћС‚Р·С‹РІС‹ РїРѕР»СЊР·РѕРІР°С‚РµР»РµР№
export const mockReviews: Review[] = [
  {
    id: '1',
    userId: 'user1',
    userName: 'РђР№РіСѓР»СЊ Рљ.',
    location: [43.2380, 76.8829],
    noiseLevel: 'high',
    rating: 2,
    comment: 'РћС‡РµРЅСЊ С€СѓРјРЅРѕ, РѕСЃРѕР±РµРЅРЅРѕ РІ С‡Р°СЃ РїРёРє. Р›СѓС‡С€Рµ РѕР±С…РѕРґРёС‚СЊ СЃС‚РѕСЂРѕРЅРѕР№.',
    timestamp: '2026-01-15T14:30:00Z',
    likes: 12,
  },
  {
    id: '2',
    userId: 'user2',
    userName: 'Р”РјРёС‚СЂРёР№ Рњ.',
    location: [43.2500, 76.9550],
    noiseLevel: 'low',
    rating: 5,
    comment: 'РћС‚Р»РёС‡РЅРѕРµ РјРµСЃС‚Рѕ РґР»СЏ СѓС‚СЂРµРЅРЅРёС… РїСЂРѕР±РµР¶РµРє! РўРёС…Рѕ Рё СЃРїРѕРєРѕР№РЅРѕ.',
    timestamp: '2026-01-14T08:15:00Z',
    likes: 8,
  },
  {
    id: '3',
    userId: 'user3',
    userName: 'Р•Р»РµРЅР° РЎ.',
    location: [43.2450, 76.8600],
    noiseLevel: 'medium',
    rating: 3,
    comment: 'Р”РЅС‘Рј РЅРѕСЂРјР°Р»СЊРЅРѕ, РЅРѕ РІРµС‡РµСЂРѕРј СЃС‚Р°РЅРѕРІРёС‚СЃСЏ С€СѓРјРЅРѕРІР°С‚Рѕ.',
    timestamp: '2026-01-13T18:45:00Z',
    likes: 5,
  },
  {
    id: '4',
    userId: 'user4',
    userName: 'РќСѓСЂР»Р°РЅ Рђ.',
    location: [43.2200, 76.9100],
    noiseLevel: 'low',
    rating: 5,
    comment: 'Р‘РѕС‚Р°РЅРёС‡РµСЃРєРёР№ СЃР°Рґ - СЃРїР°СЃРµРЅРёРµ РѕС‚ РіРѕСЂРѕРґСЃРєРѕРіРѕ С€СѓРјР°!',
    timestamp: '2026-01-12T10:00:00Z',
    likes: 15,
  },
  {
    id: '5',
    userId: 'user5',
    userName: 'РњР°СЂРёСЏ Р’.',
    location: [43.2250, 76.9000],
    noiseLevel: 'high',
    rating: 1,
    comment: 'РђР»СЊ-Р¤Р°СЂР°Р±Рё - РєРѕС€РјР°СЂ РґР»СЏ РїРµС€РµС…РѕРґРѕРІ. РџРѕСЃС‚РѕСЏРЅРЅС‹Р№ РіСѓР» РјР°С€РёРЅ.',
    timestamp: '2026-01-11T16:20:00Z',
    likes: 20,
  },
];

// Р—Р°РјРµС‚РєРё РїРѕР»СЊР·РѕРІР°С‚РµР»РµР№
export const mockNotes: Note[] = [
  {
    id: '1',
    userId: 'user1',
    location: [43.2520, 76.9580],
    text: 'РўРёС…РёР№ СѓРіРѕР»РѕРє РґР»СЏ С‡С‚РµРЅРёСЏ',
    type: 'quiet',
    timestamp: '2026-01-15T10:00:00Z',
  },
  {
    id: '2',
    userId: 'user2',
    location: [43.2400, 76.8850],
    text: 'РЎС‚СЂРѕР№РєР°! РћС‡РµРЅСЊ С€СѓРјРЅРѕ СЃ 8 СѓС‚СЂР°',
    type: 'noise',
    timestamp: '2026-01-14T09:30:00Z',
  },
  {
    id: '3',
    userId: 'user3',
    location: [43.2350, 76.9200],
    text: 'РЈСЋС‚РЅС‹Р№ РґРІРѕСЂРёРє Р±РµР· РјР°С€РёРЅ',
    type: 'quiet',
    timestamp: '2026-01-13T15:00:00Z',
  },
];

// РњР°СЂС€СЂСѓС‚С‹ (РѕР±С‹С‡РЅС‹Р№ vs С‚РёС…РёР№)
export const mockRoutes: { regular: Route; quiet: Route } = {
  regular: {
    id: 'regular-1',
    name: 'РћР±С‹С‡РЅС‹Р№ РјР°СЂС€СЂСѓС‚',
    points: [
      [43.2380, 76.8829],
      [43.2400, 76.8850],
      [43.2420, 76.8880],
      [43.2450, 76.8900],
      [43.2480, 76.8930],
    ],
    distance: 2.3,
    duration: 28,
    avgNoiseLevel: 72,
    noiseScore: 3,
  },
  quiet: {
    id: 'quiet-1',
    name: 'РўРёС…РёР№ РјР°СЂС€СЂСѓС‚',
    points: [
      [43.2380, 76.8829],
      [43.2390, 76.8810],
      [43.2410, 76.8790],
      [43.2430, 76.8770],
      [43.2450, 76.8750],
      [43.2470, 76.8780],
      [43.2480, 76.8800],
      [43.2480, 76.8930],
    ],
    distance: 3.1,
    duration: 38,
    avgNoiseLevel: 48,
    noiseScore: 8,
  },
};

// Р“СЂР°С„РёРє С€СѓРјРѕРІРѕРіРѕ РІСЂРµРјРµРЅРё РґР»СЏ РђР»РјР°С‚С‹ (СѓРЅРёРєР°Р»СЊРЅС‹Рµ РґР°РЅРЅС‹Рµ)
export const timeSlotsAlmaty: TimeSlot[] = [
  { hour: 0, label: '00:00', noiseLevel: 38, trafficIntensity: 'low' },
  { hour: 1, label: '01:00', noiseLevel: 35, trafficIntensity: 'low' },
  { hour: 2, label: '02:00', noiseLevel: 33, trafficIntensity: 'low' },
  { hour: 3, label: '03:00', noiseLevel: 32, trafficIntensity: 'low' },
  { hour: 4, label: '04:00', noiseLevel: 35, trafficIntensity: 'low' },
  { hour: 5, label: '05:00', noiseLevel: 42, trafficIntensity: 'low' },
  { hour: 6, label: '06:00', noiseLevel: 58, trafficIntensity: 'medium' },
  { hour: 7, label: '07:00', noiseLevel: 74, trafficIntensity: 'high' },
  { hour: 8, label: '08:00', noiseLevel: 79, trafficIntensity: 'high' },
  { hour: 9, label: '09:00', noiseLevel: 76, trafficIntensity: 'high' },
  { hour: 10, label: '10:00', noiseLevel: 70, trafficIntensity: 'medium' },
  { hour: 11, label: '11:00', noiseLevel: 68, trafficIntensity: 'medium' },
  { hour: 12, label: '12:00', noiseLevel: 72, trafficIntensity: 'medium' },
  { hour: 13, label: '13:00', noiseLevel: 70, trafficIntensity: 'medium' },
  { hour: 14, label: '14:00', noiseLevel: 68, trafficIntensity: 'medium' },
  { hour: 15, label: '15:00', noiseLevel: 71, trafficIntensity: 'medium' },
  { hour: 16, label: '16:00', noiseLevel: 75, trafficIntensity: 'high' },
  { hour: 17, label: '17:00', noiseLevel: 81, trafficIntensity: 'high' },
  { hour: 18, label: '18:00', noiseLevel: 79, trafficIntensity: 'high' },
  { hour: 19, label: '19:00', noiseLevel: 73, trafficIntensity: 'medium' },
  { hour: 20, label: '20:00', noiseLevel: 64, trafficIntensity: 'medium' },
  { hour: 21, label: '21:00', noiseLevel: 56, trafficIntensity: 'low' },
  { hour: 22, label: '22:00', noiseLevel: 48, trafficIntensity: 'low' },
  { hour: 23, label: '23:00', noiseLevel: 42, trafficIntensity: 'low' },
];

// Р“СЂР°С„РёРє С€СѓРјРѕРІРѕРіРѕ РІСЂРµРјРµРЅРё РґР»СЏ РђСЃС‚Р°РЅС‹ (СѓРЅРёРєР°Р»СЊРЅС‹Рµ РґР°РЅРЅС‹Рµ - Р±РѕР»РµРµ РЅРёР·РєРёР№ СѓСЂРѕРІРµРЅСЊ)
export const timeSlotsAstana: TimeSlot[] = [
  { hour: 0, label: '00:00', noiseLevel: 32, trafficIntensity: 'low' },
  { hour: 1, label: '01:00', noiseLevel: 30, trafficIntensity: 'low' },
  { hour: 2, label: '02:00', noiseLevel: 28, trafficIntensity: 'low' },
  { hour: 3, label: '03:00', noiseLevel: 27, trafficIntensity: 'low' },
  { hour: 4, label: '04:00', noiseLevel: 30, trafficIntensity: 'low' },
  { hour: 5, label: '05:00', noiseLevel: 38, trafficIntensity: 'low' },
  { hour: 6, label: '06:00', noiseLevel: 52, trafficIntensity: 'medium' },
  { hour: 7, label: '07:00', noiseLevel: 68, trafficIntensity: 'high' },
  { hour: 8, label: '08:00', noiseLevel: 73, trafficIntensity: 'high' },
  { hour: 9, label: '09:00', noiseLevel: 70, trafficIntensity: 'high' },
  { hour: 10, label: '10:00', noiseLevel: 63, trafficIntensity: 'medium' },
  { hour: 11, label: '11:00', noiseLevel: 61, trafficIntensity: 'medium' },
  { hour: 12, label: '12:00', noiseLevel: 65, trafficIntensity: 'medium' },
  { hour: 13, label: '13:00', noiseLevel: 63, trafficIntensity: 'medium' },
  { hour: 14, label: '14:00', noiseLevel: 61, trafficIntensity: 'medium' },
  { hour: 15, label: '15:00', noiseLevel: 64, trafficIntensity: 'medium' },
  { hour: 16, label: '16:00', noiseLevel: 68, trafficIntensity: 'high' },
  { hour: 17, label: '17:00', noiseLevel: 74, trafficIntensity: 'high' },
  { hour: 18, label: '18:00', noiseLevel: 72, trafficIntensity: 'high' },
  { hour: 19, label: '19:00', noiseLevel: 66, trafficIntensity: 'medium' },
  { hour: 20, label: '20:00', noiseLevel: 57, trafficIntensity: 'medium' },
  { hour: 21, label: '21:00', noiseLevel: 49, trafficIntensity: 'low' },
  { hour: 22, label: '22:00', noiseLevel: 42, trafficIntensity: 'low' },
  { hour: 23, label: '23:00', noiseLevel: 36, trafficIntensity: 'low' },
];

// Р“СЂР°С„РёРє С€СѓРјРѕРІРѕРіРѕ РІСЂРµРјРµРЅРё РґР»СЏ РЁС‹РјРєРµРЅС‚Р° (СѓРЅРёРєР°Р»СЊРЅС‹Рµ РґР°РЅРЅС‹Рµ)
export const timeSlotsShymkent: TimeSlot[] = [
  { hour: 0, label: '00:00', noiseLevel: 35, trafficIntensity: 'low' },
  { hour: 1, label: '01:00', noiseLevel: 32, trafficIntensity: 'low' },
  { hour: 2, label: '02:00', noiseLevel: 30, trafficIntensity: 'low' },
  { hour: 3, label: '03:00', noiseLevel: 29, trafficIntensity: 'low' },
  { hour: 4, label: '04:00', noiseLevel: 32, trafficIntensity: 'low' },
  { hour: 5, label: '05:00', noiseLevel: 40, trafficIntensity: 'low' },
  { hour: 6, label: '06:00', noiseLevel: 55, trafficIntensity: 'medium' },
  { hour: 7, label: '07:00', noiseLevel: 71, trafficIntensity: 'high' },
  { hour: 8, label: '08:00', noiseLevel: 76, trafficIntensity: 'high' },
  { hour: 9, label: '09:00', noiseLevel: 73, trafficIntensity: 'high' },
  { hour: 10, label: '10:00', noiseLevel: 67, trafficIntensity: 'medium' },
  { hour: 11, label: '11:00', noiseLevel: 65, trafficIntensity: 'medium' },
  { hour: 12, label: '12:00', noiseLevel: 69, trafficIntensity: 'medium' },
  { hour: 13, label: '13:00', noiseLevel: 67, trafficIntensity: 'medium' },
  { hour: 14, label: '14:00', noiseLevel: 65, trafficIntensity: 'medium' },
  { hour: 15, label: '15:00', noiseLevel: 68, trafficIntensity: 'medium' },
  { hour: 16, label: '16:00', noiseLevel: 72, trafficIntensity: 'high' },
  { hour: 17, label: '17:00', noiseLevel: 78, trafficIntensity: 'high' },
  { hour: 18, label: '18:00', noiseLevel: 76, trafficIntensity: 'high' },
  { hour: 19, label: '19:00', noiseLevel: 70, trafficIntensity: 'medium' },
  { hour: 20, label: '20:00', noiseLevel: 61, trafficIntensity: 'medium' },
  { hour: 21, label: '21:00', noiseLevel: 53, trafficIntensity: 'low' },
  { hour: 22, label: '22:00', noiseLevel: 46, trafficIntensity: 'low' },
  { hour: 23, label: '23:00', noiseLevel: 40, trafficIntensity: 'low' },
];

// Р’СЃРµ РіСЂР°С„РёРєРё РїРѕ РіРѕСЂРѕРґР°Рј
export const allTimeSlots: Record<string, TimeSlot[]> = {
  almaty: timeSlotsAlmaty,
  astana: timeSlotsAstana,
  shymkent: timeSlotsShymkent,
};

// РўРµРєСѓС‰РёР№ РіСЂР°С„РёРє (РґР»СЏ СЃРѕРІРјРµСЃС‚РёРјРѕСЃС‚Рё)
export const timeSlots = timeSlotsAlmaty;

// РРЅС„РѕСЂРјР°С†РёСЏ Рѕ РІР»РёСЏРЅРёРё С€СѓРјР° РЅР° Р·РґРѕСЂРѕРІСЊРµ
export const healthEffects: HealthEffect[] = [
  {
    id: '1',
    title: 'РЎС‚СЂРµСЃСЃ Рё С‚СЂРµРІРѕР¶РЅРѕСЃС‚СЊ',
    description: 'РџРѕСЃС‚РѕСЏРЅРЅС‹Р№ С€СѓРј Р°РєС‚РёРІРёСЂСѓРµС‚ РІС‹Р±СЂРѕСЃ СЃС‚СЂРµСЃСЃРѕРІС‹С… РіРѕСЂРјРѕРЅРѕРІ, С‡С‚Рѕ РїСЂРёРІРѕРґРёС‚ Рє С…СЂРѕРЅРёС‡РµСЃРєРѕР№ С‚СЂРµРІРѕР¶РЅРѕСЃС‚Рё Рё СЂР°Р·РґСЂР°Р¶РёС‚РµР»СЊРЅРѕСЃС‚Рё.',
    icon: 'brain',
    dbRange: '55-70 dB',
    color: '#F59E0B',
  },
  {
    id: '2',
    title: 'РќР°СЂСѓС€РµРЅРёРµ СЃРЅР°',
    description: 'РЁСѓРј РІС‹С€Рµ 40 dB РјРѕР¶РµС‚ РЅР°СЂСѓС€Р°С‚СЊ С„Р°Р·С‹ СЃРЅР°, РІС‹Р·С‹РІР°С‚СЊ С‡Р°СЃС‚С‹Рµ РїСЂРѕР±СѓР¶РґРµРЅРёСЏ Рё СѓС‚СЂРµРЅРЅСЋСЋ СѓСЃС‚Р°Р»РѕСЃС‚СЊ.',
    icon: 'moon',
    dbRange: '40-55 dB',
    color: '#8B5CF6',
  },
  {
    id: '3',
    title: 'РЎРµСЂРґРµС‡РЅРѕ-СЃРѕСЃСѓРґРёСЃС‚С‹Рµ РїСЂРѕР±Р»РµРјС‹',
    description: 'Р”Р»РёС‚РµР»СЊРЅРѕРµ РІРѕР·РґРµР№СЃС‚РІРёРµ С€СѓРјР° 65+ dB РїРѕРІС‹С€Р°РµС‚ СЂРёСЃРє РіРёРїРµСЂС‚РѕРЅРёРё Рё СЃРµСЂРґРµС‡РЅРѕ-СЃРѕСЃСѓРґРёСЃС‚С‹С… Р·Р°Р±РѕР»РµРІР°РЅРёР№.',
    icon: 'heart',
    dbRange: '65+ dB',
    color: '#EF4444',
  },
  {
    id: '4',
    title: 'РЎРЅРёР¶РµРЅРёРµ РєРѕРЅС†РµРЅС‚СЂР°С†РёРё',
    description: 'РЁСѓРј РѕС‚РІР»РµРєР°РµС‚ РІРЅРёРјР°РЅРёРµ, СЃРЅРёР¶Р°РµС‚ РїСЂРѕРґСѓРєС‚РёРІРЅРѕСЃС‚СЊ СЂР°Р±РѕС‚С‹ Рё СЃРїРѕСЃРѕР±РЅРѕСЃС‚СЊ Рє РѕР±СѓС‡РµРЅРёСЋ.',
    icon: 'focus',
    dbRange: '50-65 dB',
    color: '#3B82F6',
  },
  {
    id: '5',
    title: 'РЈС‚РѕРјР»СЏРµРјРѕСЃС‚СЊ',
    description: 'РџРѕСЃС‚РѕСЏРЅРЅР°СЏ Р±РѕСЂСЊР±Р° РѕСЂРіР°РЅРёР·РјР° СЃ С€СѓРјРѕРј РїСЂРёРІРѕРґРёС‚ Рє С…СЂРѕРЅРёС‡РµСЃРєРѕР№ СѓСЃС‚Р°Р»РѕСЃС‚Рё Рё СЃРЅРёР¶РµРЅРёСЋ РёРјРјСѓРЅРёС‚РµС‚Р°.',
    icon: 'battery',
    dbRange: '60+ dB',
    color: '#10B981',
  },
];

// Р¦РІРµС‚Р° РґР»СЏ СѓСЂРѕРІРЅРµР№ С€СѓРјР°
export const noiseLevelColors = {
  low: '#22C55E',
  medium: '#EAB308',
  high: '#EF4444',
};

// РњРµС‚РєРё РґР»СЏ СѓСЂРѕРІРЅРµР№ С€СѓРјР°
export const noiseLevelLabels = {
  low: 'РќРёР·РєРёР№ (РґРѕ 50 dB)',
  medium: 'РЎСЂРµРґРЅРёР№ (50-65 dB)',
  high: 'Р’С‹СЃРѕРєРёР№ (65+ dB)',
};

// РСЃС‚РѕС‡РЅРёРєРё РґР»СЏ СЂР°Р·РґРµР»Р° Рѕ Р·РґРѕСЂРѕРІСЊРµ
export const healthSources = [
  {
    name: 'Р’РћР— - Р СѓРєРѕРІРѕРґСЃС‚РІРѕ РїРѕ РѕР±С‰РµСЃС‚РІРµРЅРЅРѕРјСѓ С€СѓРјСѓ',
    url: 'https://www.who.int/publications/i/item/9789249003561',
  },
  {
    name: 'Р•РІСЂРѕРїРµР№СЃРєРѕРµ Р°РіРµРЅС‚СЃС‚РІРѕ РѕРєСЂСѓР¶Р°СЋС‰РµР№ СЃСЂРµРґС‹',
    url: 'https://www.eea.europa.eu/',
  },
  {
    name: 'Sleep Foundation - РЁСѓРј Рё СЃРѕРЅ',
    url: 'https://www.sleepfoundation.org/noise-and-sleep',
  },
  {
    name: 'European Heart Journal - РЁСѓРј Рё СЃРµСЂРґС†Рµ',
    url: 'https://academic.oup.com/eurheartj',
  },
];

// FAQ РґР°РЅРЅС‹Рµ
export const faqData = [
  {
    question: 'Р§С‚Рѕ С‚Р°РєРѕРµ SilentPath?',
    answer: 'SilentPath вЂ” СЌС‚Рѕ РІРµР±-РїР»Р°С‚С„РѕСЂРјР° РґР»СЏ РІРёР·СѓР°Р»РёР·Р°С†РёРё СѓСЂРѕРІРЅСЏ С‚СЂР°РЅСЃРїРѕСЂС‚РЅРѕРіРѕ С€СѓРјР° РІ РіРѕСЂРѕРґР°С… РљР°Р·Р°С…СЃС‚Р°РЅР°. РџР»Р°С‚С„РѕСЂРјР° РїРѕРјРѕРіР°РµС‚ РЅР°С…РѕРґРёС‚СЊ С‚РёС…РёРµ РјР°СЂС€СЂСѓС‚С‹, РѕСЃС‚Р°РІР»СЏС‚СЊ РѕС‚Р·С‹РІС‹ Рѕ РјРµСЃС‚Р°С… Рё РїР»Р°РЅРёСЂРѕРІР°С‚СЊ РїСЂРѕРіСѓР»РєРё РІ РєРѕРјС„РѕСЂС‚РЅРѕРµ РІСЂРµРјСЏ.',
  },
  {
    question: 'РљР°Рє СЂР°Р±РѕС‚Р°РµС‚ РєР°СЂС‚Р° С€СѓРјР°?',
    answer: 'РљР°СЂС‚Р° РѕС‚РѕР±СЂР°Р¶Р°РµС‚ С€СѓРјРѕРІС‹Рµ Р·РѕРЅС‹ СЂР°Р·РЅС‹РјРё С†РІРµС‚Р°РјРё: Р·РµР»С‘РЅС‹Р№ вЂ” РЅРёР·РєРёР№ СѓСЂРѕРІРµРЅСЊ С€СѓРјР° (РґРѕ 50 dB), Р¶С‘Р»С‚С‹Р№ вЂ” СЃСЂРµРґРЅРёР№ (50-65 dB), РєСЂР°СЃРЅС‹Р№ вЂ” РІС‹СЃРѕРєРёР№ (65+ dB). Р”Р°РЅРЅС‹Рµ РѕСЃРЅРѕРІР°РЅС‹ РЅР° РјРѕРґРµР»РёСЂРѕРІР°РЅРёРё Рё РѕС‚Р·С‹РІР°С… РїРѕР»СЊР·РѕРІР°С‚РµР»РµР№.',
  },
  {
    question: 'РљР°Рє РїРѕСЃС‚СЂРѕРёС‚СЊ С‚РёС…РёР№ РјР°СЂС€СЂСѓС‚?',
    answer: 'РџРµСЂРµР№РґРёС‚Рµ РІ СЂР°Р·РґРµР» В«РўРёС…РёРµ РјР°СЂС€СЂСѓС‚С‹В», СѓСЃС‚Р°РЅРѕРІРёС‚Рµ С‚РѕС‡РєСѓ A (РѕС‚РєСѓРґР°) Рё С‚РѕС‡РєСѓ B (РєСѓРґР°) РЅР° РєР°СЂС‚Рµ, Р·Р°С‚РµРј РЅР°Р¶РјРёС‚Рµ В«РЎСЂР°РІРЅРёС‚СЊ РјР°СЂС€СЂСѓС‚С‹В». РЎРёСЃС‚РµРјР° РїРѕРєР°Р¶РµС‚ РѕР±С‹С‡РЅС‹Р№ Рё С‚РёС…РёР№ РјР°СЂС€СЂСѓС‚ СЃ СѓРєР°Р·Р°РЅРёРµРј СѓСЂРѕРІРЅСЏ С€СѓРјР°.',
  },
  {
    question: 'РњРѕРіСѓ Р»Рё СЏ РґРѕР±Р°РІРёС‚СЊ Р·Р°РјРµС‚РєСѓ Р±РµР· СЂРµРіРёСЃС‚СЂР°С†РёРё?',
    answer: 'РќРµС‚, РґР»СЏ РґРѕР±Р°РІР»РµРЅРёСЏ Р·Р°РјРµС‚РѕРє Рё РѕС‚Р·С‹РІРѕРІ РЅРµРѕР±С…РѕРґРёРјРѕ Р·Р°СЂРµРіРёСЃС‚СЂРёСЂРѕРІР°С‚СЊСЃСЏ Рё РІРѕР№С‚Рё РІ Р°РєРєР°СѓРЅС‚. Р­С‚Рѕ РїРѕРјРѕРіР°РµС‚ РїРѕРґРґРµСЂР¶РёРІР°С‚СЊ РєР°С‡РµСЃС‚РІРѕ РєРѕРЅС‚РµРЅС‚Р° Рё Р·Р°С‰РёС‰Р°С‚СЊ РґР°РЅРЅС‹Рµ РїРѕР»СЊР·РѕРІР°С‚РµР»РµР№.',
  },
  {
    question: 'РљР°РєРёРµ РіРѕСЂРѕРґР° РїРѕРґРґРµСЂР¶РёРІР°СЋС‚СЃСЏ?',
    answer: 'РќР° РґР°РЅРЅС‹Р№ РјРѕРјРµРЅС‚ РїР»Р°С‚С„РѕСЂРјР° РѕС…РІР°С‚С‹РІР°РµС‚ РђР»РјР°С‚С‹, РђСЃС‚Р°РЅСѓ Рё РЁС‹РјРєРµРЅС‚. Р’ Р±СѓРґСѓС‰РµРј РїР»Р°РЅРёСЂСѓРµС‚СЃСЏ СЂР°СЃС€РёСЂРµРЅРёРµ РЅР° РґСЂСѓРіРёРµ РіРѕСЂРѕРґР° РљР°Р·Р°С…СЃС‚Р°РЅР°.',
  },
  {
    question: 'РљР°Рє С€СѓРј РІР»РёСЏРµС‚ РЅР° Р·РґРѕСЂРѕРІСЊРµ?',
    answer: 'РџРѕСЃС‚РѕСЏРЅРЅС‹Р№ С€СѓРј РјРѕР¶РµС‚ РІС‹Р·С‹РІР°С‚СЊ СЃС‚СЂРµСЃСЃ, РЅР°СЂСѓС€Р°С‚СЊ СЃРѕРЅ, РїРѕРІС‹С€Р°С‚СЊ Р°СЂС‚РµСЂРёР°Р»СЊРЅРѕРµ РґР°РІР»РµРЅРёРµ Рё СЃРЅРёР¶Р°С‚СЊ РєРѕРЅС†РµРЅС‚СЂР°С†РёСЋ. РџРѕРґСЂРѕР±РЅР°СЏ РёРЅС„РѕСЂРјР°С†РёСЏ РґРѕСЃС‚СѓРїРЅР° РІ СЂР°Р·РґРµР»Рµ В«Рћ Р·РґРѕСЂРѕРІСЊРµВ».',
  },
];

// Р РµРєРѕРјРµРЅРґР°С†РёРё РґР»СЏ РіРѕСЂРѕРґСЃРєРёС… СЃР»СѓР¶Р±
export const cityRecommendations = [
  {
    id: '1',
    title: 'РћР·РµР»РµРЅРµРЅРёРµ С€СѓРјРѕРІС‹С… РјР°РіРёСЃС‚СЂР°Р»РµР№',
    description: 'РџРѕСЃР°РґРєР° РґРµСЂРµРІСЊРµРІ Рё РєСѓСЃС‚Р°СЂРЅРёРєРѕРІ РІРґРѕР»СЊ РѕР¶РёРІР»С‘РЅРЅС‹С… РґРѕСЂРѕРі РїРѕРјРѕРіР°РµС‚ РїРѕРіР»РѕС‰Р°С‚СЊ РґРѕ 10-15 dB С€СѓРјР°.',
    icon: 'tree',
    priority: 'high',
  },
  {
    id: '2',
    title: 'РЈСЃС‚Р°РЅРѕРІРєР° С€СѓРјРѕР·Р°С‰РёС‚РЅС‹С… СЌРєСЂР°РЅРѕРІ',
    description: 'Р­РєСЂР°РЅС‹ РІС‹СЃРѕС‚РѕР№ 3-4 РјРµС‚СЂР° СЃРЅРёР¶Р°СЋС‚ СѓСЂРѕРІРµРЅСЊ С€СѓРјР° РЅР° 15-20 dB РґР»СЏ РїСЂРёР»РµРіР°СЋС‰РёС… Р¶РёР»С‹С… Р·РѕРЅ.',
    icon: 'shield',
    priority: 'high',
  },
  {
    id: '3',
    title: 'РџРµСЂРµРЅРѕСЃ РїР°СЂРєРѕРІРѕРє',
    description: 'РџРµСЂРµРЅРѕСЃ РїР°СЂРєРѕРІРѕРє СЃ С†РµРЅС‚СЂР°Р»СЊРЅС‹С… СѓР»РёС† РЅР° Р±РѕРєРѕРІС‹Рµ СЃРЅРёР¶Р°РµС‚ С€СѓРј РЅР° 5-10 dB.',
    icon: 'car',
    priority: 'medium',
  },
  {
    id: '4',
    title: 'РЎРѕР·РґР°РЅРёРµ С‚РёС…РёС… Р·РѕРЅ',
    description: 'РћР±СѓСЃС‚СЂРѕР№СЃС‚РІРѕ СЃРєРІРµСЂРѕРІ Рё РїР°СЂРєРѕРІ РІ Р¶РёР»С‹С… СЂР°Р№РѕРЅР°С… РґР°С‘С‚ Р¶РёС‚РµР»СЏРј РјРµСЃС‚Рѕ РґР»СЏ РѕС‚РґС‹С…Р° РѕС‚ С€СѓРјР°.',
    icon: 'park',
    priority: 'medium',
  },
  {
    id: '5',
    title: 'РћРіСЂР°РЅРёС‡РµРЅРёРµ СЃРєРѕСЂРѕСЃС‚Рё',
    description: 'РЎРЅРёР¶РµРЅРёРµ СЃРєРѕСЂРѕСЃС‚Рё РґРѕ 50 РєРј/С‡ РЅР° РіРѕСЂРѕРґСЃРєРёС… СѓР»РёС†Р°С… СѓРјРµРЅСЊС€Р°РµС‚ С€СѓРј РЅР° 3-5 dB.',
    icon: 'speed',
    priority: 'medium',
  },
];

