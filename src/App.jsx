import React, { useMemo, useState } from 'react';

const meatSets = [
  {
    id: 'family-10',
    name: 'Семейный набор 10 кг',
    weight: 10,
    price: 28500,
    portions: '≈ 20–24 ужина',
    fits: '2–3 человека на 3–4 недели',
    items: ['Фарш 2 кг', 'Рёбра 2 кг', 'Стейки 2 кг', 'Кости для бульона 1 кг', 'Гуляш 3 кг'],
  },
  {
    id: 'smart-20',
    name: 'Большой набор 20 кг',
    weight: 20,
    price: 52500,
    portions: '≈ 40–48 ужинов',
    fits: '3–4 человека на 4–5 недель',
    items: ['Фарш 4 кг', 'Рёбра 4 кг', 'Стейки 4 кг', 'Кости для бульона 2 кг', 'Гуляш 6 кг'],
  },
  {
    id: 'party-30',
    name: 'Праздничный набор 30 кг',
    weight: 30,
    price: 78000,
    portions: '≈ 60–72 ужина',
    fits: '5+ человек на 5–6 недель',
    items: ['Фарш 6 кг', 'Рёбра 6 кг', 'Стейки 6 кг', 'Кости для бульона 3 кг', 'Гуляш 9 кг'],
  },
];

const recipes = {
  '1-2': [
    'Котлеты из фарша',
    'Суп на косточке',
    'Гуляш с картофелем',
    'Стейк на сковороде',
  ],
  '3-4': [
    'Плов с мясом',
    'Тушёное мясо с овощами',
    'Фрикадельки',
    'Запечённые рёбра',
  ],
  '5+': [
    'Бешбармак',
    'Манты с мясом',
    'Шашлык на компанию',
    'Большая кастрюля бульона',
  ],
};

function formatCurrency(value) {
  return new Intl.NumberFormat('ru-RU').format(value) + ' ₸';
}

export default function App() {
  const [familySize, setFamilySize] = useState('3-4');
  const [cookRate, setCookRate] = useState('4');
  const [freezerSpace, setFreezerSpace] = useState('medium');
  const [selectedId, setSelectedId] = useState('smart-20');

  const recommendation = useMemo(() => {
    if (familySize === '5+' || cookRate === '5+' || freezerSpace === 'large') {
      return meatSets.find((item) => item.id === 'party-30');
    }
    if (familySize === '3-4' || cookRate === '4' || freezerSpace === 'medium') {
      return meatSets.find((item) => item.id === 'smart-20');
    }
    return meatSets.find((item) => item.id === 'family-10');
  }, [familySize, cookRate, freezerSpace]);

  const selected = meatSets.find((item) => item.id === selectedId);
  const visibleRecipes = recipes[familySize] || recipes['3-4'];

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <div>
            <p style={styles.eyebrow}>Магазин охлаждённого мяса с готовыми комплектами</p>
            <h1 style={styles.title}>Готовые мясные наборы для семьи и удобного хранения</h1>
            <p style={styles.subtitle}>
              Выберите подходящий набор за несколько секунд, получите готовый комплект с понятным меню и объёмом.
            </p>
          </div>
          <div style={styles.badge}>Готовые наборы для дома</div>
        </header>

        <section style={styles.grid}>
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>Выбор набора за 3 шага</h2>
            <p style={styles.cardText}>Укажите параметры семьи и хранения — мы сразу покажем готовый набор, который будет удобен.</p>

            <label style={styles.label}>Сколько человек дома регулярно ест мясо?</label>
            <div style={styles.row}>
              {['1-2', '3-4', '5+'].map((value) => (
                <button
                  key={value}
                  onClick={() => setFamilySize(value)}
                  style={{ ...styles.choiceBtn, ...(familySize === value ? styles.choiceBtnActive : {}) }}
                >
                  {value} человека
                </button>
              ))}
            </div>

            <label style={styles.label}>Сколько раз в неделю вы готовите мясо?</label>
            <div style={styles.row}>
              {['2-3', '4', '5+'].map((value) => (
                <button
                  key={value}
                  onClick={() => setCookRate(value)}
                  style={{ ...styles.choiceBtn, ...(cookRate === value ? styles.choiceBtnActive : {}) }}
                >
                  {value} раз
                </button>
              ))}
            </div>

            <label style={styles.label}>Сколько места в морозилке?</label>
            <div style={styles.row}>
              {[
                ['small', 'Мало места'],
                ['medium', 'Средне'],
                ['large', 'Много'],
              ].map(([value, label]) => (
                <button
                  key={value}
                  onClick={() => setFreezerSpace(value)}
                  style={{ ...styles.choiceBtn, ...(freezerSpace === value ? styles.choiceBtnActive : {}) }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ ...styles.card, ...styles.highlightCard }}>
            <div style={styles.recommendationTop}>
              <span style={styles.recommendationLabel}>Рекомендуем</span>
              <h2 style={styles.recommendationTitle}>{recommendation.name}</h2>
              <p style={styles.cardText}>{recommendation.fits}</p>
            </div>

            <div style={styles.metrics}>
              <div style={styles.metricBox}>
                <div style={styles.metricLabel}>Вес</div>
                <div style={styles.metricValue}>{recommendation.weight} кг</div>
              </div>
              <div style={styles.metricBox}>
                <div style={styles.metricLabel}>Цена</div>
                <div style={styles.metricValue}>{formatCurrency(recommendation.price)}</div>
              </div>
              <div style={styles.metricBox}>
                <div style={styles.metricLabel}>Хватит на</div>
                <div style={styles.metricValue}>{recommendation.portions}</div>
              </div>
            </div>

            <div style={styles.reasonsBox}>
              <strong>Почему это подходит:</strong>
              <ul style={styles.list}>
                <li>объём соответствует размеру семьи</li>
                <li>не придётся переплачивать за лишний запас</li>
                <li>поместится в морозилку по вашему сценарию</li>
              </ul>
            </div>
          </div>
        </section>

        <section style={styles.card}>
          <h2 style={styles.cardTitle}>Сравнение наборов</h2>
          <p style={styles.cardText}>Сравните ключевые параметры: вес, цену и рекомендованную семью.</p>
          <div style={styles.compareGrid}>
            {meatSets.map((set) => {
              const isSelected = selectedId === set.id;
              const isRecommended = recommendation.id === set.id;
              return (
                <div key={set.id} style={{ ...styles.planCard, ...(isSelected ? styles.planCardActive : {}) }}>
                  <div style={styles.planHeaderRow}>
                    <div>
                      <h3 style={styles.planTitle}>{set.name}</h3>
                      <p style={styles.planSubtitle}>{set.fits}</p>
                    </div>
                    {isRecommended && <span style={styles.smallTag}>Советуем</span>}
                  </div>
                  <div style={styles.planPrice}>{formatCurrency(set.price)}</div>
                  <div style={styles.planInfo}>{set.portions}</div>
                  <ul style={styles.list}>
                    {set.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <button
                    onClick={() => setSelectedId(set.id)}
                    style={{ ...styles.primaryBtn, ...(isSelected ? styles.primaryBtnSelected : {}) }}
                  >
                    {isSelected ? 'Выбрано' : 'Выбрать набор'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <section style={styles.grid}>
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>3. Что можно приготовить</h2>
            <p style={styles.cardText}>Пользователь видит не “килограммы”, а будущие блюда. Это снижает страх купить слишком много.</p>
            <div style={styles.recipeGrid}>
              {visibleRecipes.map((recipe) => (
                <div key={recipe} style={styles.recipeItem}>{recipe}</div>
              ))}
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>Ответы на частые вопросы</h2>
            <div style={styles.faqItem}><strong>Как узнать, что мясо свежее?</strong><br />Каждый набор поставляется с датой разделки и информацией о партии.</div>
            <div style={styles.faqItem}><strong>Смогу ли я разместить набор в морозилке?</strong><br />Мы указываем объём и состав, чтобы вы точно знали, сколько места потребуется.</div>
            <div style={styles.faqItem}><strong>Не слишком ли много 20 кг?</strong><br />Этот набор подходит для семьи 4–5 человек на 4–5 недель; меньшим семьям лучше 10 кг.</div>
            <div style={styles.faqItem}><strong>Что приготовить из набора?</strong><br />Каждый набор сопровождается идеями блюд и простой рецептурой.</div>
          </div>
        </section>

        <section style={styles.checkoutBar}>
          <div>
            <div style={styles.checkoutCaption}>Ваш выбор</div>
            <div style={styles.checkoutTitle}>{selected.name}</div>
          </div>
          <div style={styles.checkoutRight}>
            <div style={styles.checkoutPrice}>{formatCurrency(selected.price)}</div>
            <button style={styles.ctaBtn}>Оформить заказ</button>
          </div>
        </section>
      </div>
    </div>
  );
}

const styles = {
  page: {
    fontFamily: 'Inter, Arial, sans-serif',
    background: '#f5f7fb',
    minHeight: '100vh',
    color: '#1f2937',
    padding: '32px 16px',
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
    display: 'grid',
    gap: 20,
  },
  header: {
    background: '#ffffff',
    borderRadius: 24,
    padding: 28,
    boxShadow: '0 10px 30px rgba(15,23,42,0.08)',
    display: 'flex',
    justifyContent: 'space-between',
    gap: 20,
    alignItems: 'flex-start',
    flexWrap: 'wrap',
  },
  eyebrow: { fontSize: 12, fontWeight: 700, color: '#64748b', letterSpacing: 1.1, margin: '0 0 8px 0' },
  title: { fontSize: 34, lineHeight: 1.15, margin: '0 0 10px 0' },
  subtitle: { fontSize: 16, lineHeight: 1.6, margin: 0, maxWidth: 760, color: '#475569' },
  badge: { background: '#ecfeff', color: '#155e75', padding: '12px 16px', borderRadius: 999, fontWeight: 700 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 },
  card: { background: '#fff', borderRadius: 24, padding: 24, boxShadow: '0 10px 30px rgba(15,23,42,0.08)' },
  highlightCard: { background: 'linear-gradient(135deg, #111827 0%, #1f2937 100%)', color: '#f8fafc' },
  cardTitle: { margin: '0 0 8px 0', fontSize: 24 },
  cardText: { margin: '0 0 16px 0', color: 'inherit', opacity: 0.9, lineHeight: 1.6 },
  label: { display: 'block', marginTop: 16, marginBottom: 8, fontWeight: 600 },
  row: { display: 'flex', gap: 10, flexWrap: 'wrap' },
  choiceBtn: {
    border: '1px solid #cbd5e1',
    background: '#fff',
    borderRadius: 14,
    padding: '10px 14px',
    cursor: 'pointer',
    fontWeight: 600,
  },
  choiceBtnActive: { border: '1px solid #0f172a', background: '#0f172a', color: '#fff' },
  recommendationTop: { marginBottom: 16 },
  recommendationLabel: { display: 'inline-block', background: '#22c55e', color: '#052e16', fontWeight: 800, padding: '6px 10px', borderRadius: 999, marginBottom: 12 },
  recommendationTitle: { margin: '0 0 8px 0', fontSize: 28 },
  metrics: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 12, margin: '16px 0' },
  metricBox: { background: 'rgba(255,255,255,0.08)', borderRadius: 18, padding: 14 },
  metricLabel: { fontSize: 12, opacity: 0.8, marginBottom: 6 },
  metricValue: { fontSize: 18, fontWeight: 700 },
  reasonsBox: { background: 'rgba(255,255,255,0.08)', padding: 16, borderRadius: 18 },
  list: { paddingLeft: 18, lineHeight: 1.8, margin: '10px 0 0 0' },
  compareGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 },
  planCard: { border: '1px solid #e2e8f0', borderRadius: 20, padding: 20, background: '#f8fafc' },
  planCardActive: { border: '2px solid #111827', background: '#fff' },
  planHeaderRow: { display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'flex-start' },
  planTitle: { margin: 0, fontSize: 20 },
  planSubtitle: { margin: '8px 0 10px 0', color: '#64748b', lineHeight: 1.5 },
  smallTag: { background: '#d1fae5', color: '#065f46', padding: '6px 10px', borderRadius: 999, fontSize: 12, fontWeight: 700 },
  planPrice: { fontSize: 28, fontWeight: 800, marginBottom: 6 },
  planInfo: { color: '#475569', marginBottom: 10 },
  primaryBtn: {
    width: '100%',
    marginTop: 12,
    background: '#111827',
    color: '#fff',
    border: 'none',
    borderRadius: 14,
    padding: '12px 16px',
    fontWeight: 700,
    cursor: 'pointer',
  },
  primaryBtnSelected: { background: '#16a34a' },
  recipeGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 },
  recipeItem: { background: '#eef2ff', borderRadius: 14, padding: 14, fontWeight: 600 },
  faqItem: { background: '#f8fafc', borderRadius: 16, padding: 14, marginBottom: 10, lineHeight: 1.6 },
  checkoutBar: {
    background: '#0f172a',
    color: '#fff',
    borderRadius: 24,
    padding: 24,
    display: 'flex',
    justifyContent: 'space-between',
    gap: 20,
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  checkoutCaption: { opacity: 0.75, marginBottom: 4 },
  checkoutTitle: { fontSize: 24, fontWeight: 700 },
  checkoutRight: { display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' },
  checkoutPrice: { fontSize: 28, fontWeight: 800 },
  ctaBtn: {
    background: '#22c55e',
    color: '#052e16',
    border: 'none',
    borderRadius: 14,
    padding: '14px 18px',
    fontWeight: 800,
    cursor: 'pointer',
  },
};
