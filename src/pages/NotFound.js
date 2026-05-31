import React, { useContext } from 'react';
import { LangContext } from '../App';

function NotFound() {
  const { lang } = useContext(LangContext);
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>{lang === 'ru' ? 'Вы ошиблись адресом!' : 'Page not found!'}</p>
    </div>
  );
}

export default NotFound;
