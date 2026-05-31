import React, { useContext } from 'react';
import { LangContext } from '../App';

const content = {
  ru: { title: 'Отличная новость.', body: 'Уже тепло!' },
  en: { title: 'Great news.', body: "It's warm already!" },
};

function News() {
  const { lang } = useContext(LangContext);
  const c = content[lang];
  return (
    <>
      <h1>{c.title}</h1>
      <p>{c.body}</p>
    </>
  );
}

export default News;
