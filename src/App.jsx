// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Sidebar from './components/layout/Sidebar';
import PCViewer from './components/3d/Scene'; // <-- Зверни увагу, тут Scene замість PCViewer
import { useStore, translations } from './store/useStore';

function ConfiguratorPage() {
  const { viewerBg, setViewerBg, language, setLanguage } = useStore();
  const t = translations[language];

  // Динамічний фон
  const bgClass = viewerBg === 'dark' ? 'bg-neutral-900' : 'bg-gray-200';

  return (
    <div className="flex w-screen h-screen overflow-hidden bg-gray-100 font-sans">
      <div className="flex-1 flex flex-col relative">
        <header className="bg-gray-950 text-white p-4 shadow-md flex justify-between items-center z-10 absolute w-full top-0 left-0">
          <Link to="/" className="text-sm font-bold tracking-wider hover:text-blue-400 transition-colors">
            {t.back}
          </Link>
          
          <div className="space-x-6 flex items-center">
            {/* Перемикач фону (Світлий/Темний) */}
            <button 
              onClick={() => setViewerBg(viewerBg === 'light' ? 'dark' : 'light')}
              className="text-lg hover:opacity-75 transition-opacity"
              title="Змінити фон"
            >
              {viewerBg === 'light' ? '🌙' : '☀️'}
            </button>

            {/* Перемикач мови */}
            <button 
              onClick={() => setLanguage(language === 'uk' ? 'en' : 'uk')}
              className="text-xs font-bold px-2 py-1 border border-neutral-700 rounded hover:bg-neutral-800 transition-colors"
            >
              {language === 'uk' ? 'EN' : 'UA'}
            </button>

            <button className="text-sm hover:text-blue-400">{t.cart} (0)</button>
            <button className="text-sm hover:text-blue-400">{t.admin}</button>
          </div>
        </header>
        
        <main className={`flex-1 w-full h-full transition-colors duration-500 ${bgClass}`}>
          <PCViewer />
        </main>
      </div>

      <Sidebar />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/configurator" element={<ConfiguratorPage />} />
      </Routes>
    </Router>
  );
}