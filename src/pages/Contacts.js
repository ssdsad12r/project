import React, { useContext } from 'react';
import { LangContext } from '../App';

const content = {
  ru: {
    title: 'Обратная связь',
    phone: '+7 908 517 50 43',
    wa: 'WhatsApp: +7 908 517 50 43',
    tg: 'Telegram: @teacher',
    formTitle: 'Задать вопрос',
    namePlaceholder: 'Ваше имя',
    msgPlaceholder: 'Ваш вопрос',
    sendBtn: 'Отправить',
  },
  en: {
    title: 'Contact Us',
    phone: '+7 908 517 50 43',
    wa: 'WhatsApp: +7 908 517 50 43',
    tg: 'Telegram: @teacher',
    formTitle: 'Ask a question',
    namePlaceholder: 'Your name',
    msgPlaceholder: 'Your question',
    sendBtn: 'Send',
  },
};

function Contacts() {
  const { lang } = useContext(LangContext);
  const c = content[lang];
  return (
    <>
      <h1>{c.title}</h1>
      <p>{c.phone}</p>
      <p style={{ marginTop: 8 }}>{c.wa}</p>
      <p style={{ marginTop: 4 }}>{c.tg}</p>
      <div style={{ marginTop: 20 }}>
        <strong>{c.formTitle}</strong>
        <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 320 }}>
          <input
            type="text"
            placeholder={c.namePlaceholder}
            style={{ padding: '6px 10px', borderRadius: 4, border: 'none', fontSize: 14 }}
          />
          <textarea
            placeholder={c.msgPlaceholder}
            rows={4}
            style={{ padding: '6px 10px', borderRadius: 4, border: 'none', fontSize: 14, resize: 'vertical' }}
          />
          <button
            style={{
              background: 'white', color: 'blue', border: 'none',
              padding: '8px 20px', borderRadius: 4, cursor: 'pointer',
              fontWeight: 'bold', fontSize: 14, alignSelf: 'flex-start'
            }}
          >
            {c.sendBtn}
          </button>
        </div>
      </div>
    </>
  );
}

export default Contacts;
