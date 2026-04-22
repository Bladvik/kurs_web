// src/store/useStore.js
import { create } from 'zustand';

export const translations = {
  en: {
    configTitle: "Configuration",
    rgbLabel: "RGB Glow",
    searchPlaceholder: "Search components...",
    lowestPrice: "Lowest Price",
    highestPrice: "Highest Price",
    az: "A-Z",
    removePart: "Remove Component",
    equipPart: "Equip to Build",
    cart: "Cart",
    admin: "Admin Login",
    back: "← BACK TO MENU",
    all: "All",
    loading: "Loading 3D Models...",
    clearRgb: "Turn Off RGB",
    enterConfig: "Enter Configurator",
    slide1Title: "Real-time 3D Visualization",
    slide1Sub: "Experience every angle.",
    slide1Desc: "Build and inspect your dream workstation in a fully interactive 3D environment before making a decision.",
    slide2Title: "Per-Component RGB Customization",
    slide2Sub: "Absolute lighting control.",
    slide2Desc: "True emissive materials and real-time light casting make your build truly your own.",
    slide3Title: "Premium Components",
    slide3Sub: "Only the best hardware.",
    slide3Desc: "Swap between top-tier GPUs, CPUs, and cooling systems instantly."
  },
  uk: {
    configTitle: "Конфігурація",
    rgbLabel: "RGB підсвітка",
    searchPlaceholder: "Пошук компонентів...",
    lowestPrice: "Найдешевші",
    highestPrice: "Найдорожчі",
    az: "А-Я",
    removePart: "Прибрати компонент",
    equipPart: "Встановити в збірку",
    cart: "Кошик",
    admin: "Вхід для адміна",
    back: "← ПОВЕРНУТИСЯ ДО МЕНЮ",
    all: "Всі",
    loading: "Завантаження 3D моделей...",
    clearRgb: "Вимкнути RGB",
    enterConfig: "Увійти в конфігуратор",
    slide1Title: "3D-візуалізація в реальному часі",
    slide1Sub: "Відчуйте кожен кут.",
    slide1Desc: "Зберіть та огляньте вашу омріяну робочу станцію в повністю інтерактивному 3D середовищі.",
    slide2Title: "Налаштування RGB",
    slide2Sub: "Абсолютний контроль освітлення.",
    slide2Desc: "Реалістичне світіння та розсіяння світла для унікального вигляду вашої збірки.",
    slide3Title: "Преміальні компоненти",
    slide3Sub: "Тільки найкраще обладнання.",
    slide3Desc: "Миттєво змінюйте топові відеокарти, процесори та системи охолодження."
  }
};

const initialCatalog = [
  { id: 'case-1', name: 'NZXT H510i', type: 'Case', price: 109, properties: { color: 'White', formFactor: 'ATX' }, transform: { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] } },
  { id: 'mb-1', name: 'ASUS ROG Crosshair X670E', type: 'Motherboard', price: 499, properties: { socket: 'AM5', formFactor: 'ATX' }, transform: { position: [-0.2, 1.6, 2.0], rotation: [0, 0, 0], scale: [0.35, 0.35, 0.35] } },
  { id: 'psu-1', name: 'Corsair RM1000x', type: 'PSU', price: 189, properties: { wattage: '1000W', rating: '80+ Gold' }, transform: { position: [-0.5, -0.8, -0.1], rotation: [0, 26.7, 0], scale: [0.1, 0.1, 0.1] } },
  { id: 'cpu-1', name: 'AMD Ryzen 9 7950X', type: 'CPU', price: 599, properties: { cores: '16', socket: 'AM5' }, transform: { position: [0.05,2.25, -0.7], rotation: [Math.PI / 2, -1.55, 0], scale: [0.015, 0.015, 0.015] } },
  { id: 'ram-1', name: 'Corsair Vengeance RGB', type: 'RAM', price: 149, properties: { capacity: '32GB', speed: '6000MHz' }, transform: { position: [0.6, 2.3, -0.9], rotation: [0 , -Math.PI/1.75 , -Math.PI/2], scale: [0.19, 0.13, 0.13] } },
  { id: 'gpu-1', name: 'NVIDIA RTX 4090', type: 'GPU', price: 1599, properties: { vram: '24GB', color: 'Black' }, transform: { position: [0.2, 1.3, -1.6], rotation: [-Math.PI /2, Math.PI , 0], scale: [0.6, 0.6, 0.6] } },
  { id: 'ssd-1', name: 'Samsung 990 PRO 2TB', type: 'SSD', price: 169, properties: { capacity: '2TB', type: 'NVMe M.2' }, transform: { position: [1.9, 0.5, -1], rotation: [1.6, -Math.PI /2, 0], scale: [0.15, 0.15, 0.15] } },
  { id: 'fans-1', name: 'Lian Li UNI FAN SL120', type: 'CaseFans', price: 89, properties: { size: '120mm', rgb: 'Yes' }, transform: { position: [-2.4, 2.3, 0.6], rotation: [0, Math.PI / 2, 0], scale: [0.5, 0.5, 0.5] } }
];

export const useStore = create((set) => ({
  catalog: initialCatalog,
  searchQuery: '',
  sortOption: 'price-asc',
  categoryFilter: 'All',
  
  viewerBg: 'dark',
  language: 'en', 

  partColors: {
    CaseFans: { rgb: '#00d8ff' },
    RAM: { rgb: '#ff0044' },
    GPU: { rgb: '#00ff00' }
  },

  selectedParts: {
    Case: 'case-1', Motherboard: 'mb-1', CPU: 'cpu-1', GPU: 'gpu-1',
    RAM: 'ram-1', PSU: 'psu-1', SSD: 'ssd-1', CaseFans: 'fans-1'
  },

  setSearchQuery: (query) => set({ searchQuery: query }),
  setSortOption: (option) => set({ sortOption: option }),
  setCategoryFilter: (category) => set({ categoryFilter: category }),
  setViewerBg: (bg) => set({ viewerBg: bg }),
  setLanguage: (lang) => set({ language: lang }),
  
  setPartColor: (partType, colorType, color) => set((state) => ({
    partColors: {
      ...state.partColors,
      [partType]: {
        ...(state.partColors[partType] || {}),
        [colorType]: color
      }
    }
  })),

  equipPart: (type, partId) => set((state) => {
    const isAlreadyEquipped = state.selectedParts[type] === partId;
    return {
      selectedParts: { ...state.selectedParts, [type]: isAlreadyEquipped ? null : partId }
    };
  })
}));