import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import News from './pages/News';
import About from './pages/About';
import Contacts from './pages/Contacts';
import Products from './pages/Products';
import NotFound from './pages/NotFound';
import './App.css';

export const LangContext = React.createContext();

const translations = {
  ru: {
    news: 'Новости',
    about: 'Об авторе',
    contacts: 'Обратная связь',
    products: 'Продукты и услуги',
    footer: 'Сайт-визитка педагога © 2024',
    tagCloud: 'Облако тегов',
    tags: ['Образование', 'Наука', 'Педагогика', 'Технологии', 'React', 'Обучение', 'Инновации', 'ЮФУ'],
    banner: 'Рекламный баннер',
    langBtn: 'EN',
  },
  en: {
    news: 'News',
    about: 'About',
    contacts: 'Contacts',
    products: 'Products & Services',
    footer: 'Teacher portfolio site © 2024',
    tagCloud: 'Tag Cloud',
    tags: ['Education', 'Science', 'Pedagogy', 'Technology', 'React', 'Learning', 'Innovation', 'SFedU'],
    banner: 'Ad Banner',
    langBtn: 'RU',
  }
};

function App() {
  const [lang, setLang] = useState('ru');
  const t = translations[lang];

  return (
    <LangContext.Provider value={{ lang, t }}>
      <BrowserRouter>
        <div className="site-wrapper">

          {/* HEADER */}
          <header className="site-header">
            <div className="header-logo">🎓 Педагог</div>
            <nav className="header-nav">
              <NavLink to="/news">{t.news}</NavLink>
              <NavLink to="/about">{t.about}</NavLink>
              <NavLink to="/contacts">{t.contacts}</NavLink>
              <NavLink to="/products">{t.products}</NavLink>
            </nav>
            <button className="lang-btn" onClick={() => setLang(lang === 'ru' ? 'en' : 'ru')}>
              {t.langBtn}
            </button>
          </header>

          {/* MAIN */}
          <main className="site-main">
            {/* SECTION — навигация + баннер */}
            <section className="site-section">
              <div className="section-nav">
                <NavLink to="/news">{t.news}</NavLink>
                <NavLink to="/about">{t.about}</NavLink>
                <NavLink to="/contacts">{t.contacts}</NavLink>
                <NavLink to="/products">{t.products}</NavLink>
              </div>
              <div className="banner">{t.banner}</div>
            </section>

            {/* ARTICLE — контент страниц */}
            <article className="site-article">
              <Routes>
                <Route path="/" element={<Navigate to="/news" replace />} />
                <Route path="/news" element={<News />} />
                <Route path="/about" element={<About />} />
                <Route path="/contacts" element={<Contacts />} />
                <Route path="/products" element={<Products />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </article>

            {/* ASIDE — облако тегов + баннер */}
            <aside className="site-aside">
              <div className="tag-cloud">
                <strong>{t.tagCloud}</strong>
                <div className="tags">
                  {t.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="banner">{t.banner}</div>
            </aside>
          </main>

          {/* FOOTER */}
          <footer className="site-footer">
            <span>{t.footer}</span>
            <span>+7 908 517 50 43</span>
          </footer>

        </div>
      </BrowserRouter>
    </LangContext.Provider>
  );
}

export default App;
