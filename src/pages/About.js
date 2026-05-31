import React, { useContext } from 'react';
import { LangContext } from '../App';

const content = {
  ru: {
    title: 'Южный федеральный университет',
    body: 'Кафедра информационных технологий. Опыт преподавания — 15 лет. Учёная степень: кандидат технических наук.',
  },
  en: {
    title: 'Southern Federal University',
    body: 'Department of Information Technologies. 15 years of teaching experience. Academic degree: Candidate of Technical Sciences.',
  },
};

function About() {
  const { lang } = useContext(LangContext);
  const c = content[lang];
  return (
    <>
      <h1>{c.title}</h1>
      <p>{c.body}</p>
    </>
  );
}

export default About;
