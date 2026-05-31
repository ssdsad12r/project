import React, { useContext } from 'react';
import { LangContext } from '../App';

const content = {
  ru: {
    title: 'Продукты и услуги',
    headers: ['№', 'Наименование', 'Описание', 'Цена'],
    rows: [
      ['1', 'Индивидуальные занятия', 'Подготовка к экзаменам (ЕГЭ, ОГЭ)', '1500 руб./час'],
      ['2', 'Групповые занятия', 'Занятия для группы до 5 человек', '800 руб./час с человека'],
      ['3', 'Онлайн-курс', 'Записанный курс по информатике', '5000 руб.'],
      ['4', 'Консультация', 'Разовая консультация по предмету', '1000 руб.'],
    ],
  },
  en: {
    title: 'Products & Services',
    headers: ['#', 'Name', 'Description', 'Price'],
    rows: [
      ['1', 'Individual lessons', 'Exam preparation', '1500 RUB/hr'],
      ['2', 'Group lessons', 'Groups up to 5 people', '800 RUB/hr per person'],
      ['3', 'Online course', 'Recorded CS course', '5000 RUB'],
      ['4', 'Consultation', 'One-time subject consultation', '1000 RUB'],
    ],
  },
};

function Products() {
  const { lang } = useContext(LangContext);
  const c = content[lang];
  return (
    <>
      <h1>{c.title}</h1>
      <table>
        <thead>
          <tr>{c.headers.map(h => <th key={h}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {c.rows.map(row => (
            <tr key={row[0]}>
              {row.map((cell, i) => <td key={i}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default Products;
