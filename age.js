/* Languway Spanish — sistema de estudio adaptado a la edad.
   Solo se guarda una franja de edad (no la fecha de nacimiento) y se usa para elegir valores
   iniciales de los ajustes que ya existen. El criterio de aprobado (75 %) no cambia con la edad. */
(function (L) {
  'use strict';
  const { h } = L;
  const BANDS = [
    { id: 'u13', es: 'Menos de 13 años', en: 'Under 13', ar: 'أقل من 13 سنة', minor: true,
      why: ['Sesiones cortas (10 min), voz más lenta, letra grande, audio automático y ayuda en tu idioma siempre visible.', 'Short sessions (10 min), slower voice, larger text, automatic audio and help in your language always visible.', 'جلسات قصيرة (10 دقائق) وصوت أبطأ وخط أكبر وتشغيل تلقائي للصوت ومساعدة دائمة بلغتك.'],
      set: { rate: 0.85, fontScale: 1.15, easyFont: true, autoPlay: true, celebrate: true, reviewLimit: 15, showImages: true, supFade: 'always' }, goals: { minutesPerDay: 10, lessonsPerWeek: 3 } },
    { id: '13-15', es: '13 a 15 años', en: '13 to 15', ar: 'من 13 إلى 15 سنة', minor: true,
      why: ['Sesiones de 15 min, voz algo más lenta, repasos de 20 palabras y ayuda que se reduce poco a poco.', '15-minute sessions, a slightly slower voice, reviews of 20 words and help that fades gradually.', 'جلسات 15 دقيقة وصوت أبطأ قليلاً ومراجعات من 20 كلمة ومساعدة تقل تدريجياً.'],
      set: { rate: 0.95, fontScale: 1, easyFont: false, autoPlay: false, celebrate: true, reviewLimit: 20, showImages: true, supFade: 'auto' }, goals: { minutesPerDay: 15, lessonsPerWeek: 4 } },
    { id: '16-17', es: '16 a 17 años', en: '16 to 17', ar: 'من 16 إلى 17 سنة', minor: true,
      why: ['Sesiones de 20 min, velocidad normal y repasos de 25 palabras.', '20-minute sessions, normal speed and reviews of 25 words.', 'جلسات 20 دقيقة وسرعة عادية ومراجعات من 25 كلمة.'],
      set: { rate: 1, fontScale: 1, easyFont: false, autoPlay: false, celebrate: true, reviewLimit: 25, showImages: true, supFade: 'auto' }, goals: { minutesPerDay: 20, lessonsPerWeek: 4 } },
    { id: '18-29', es: '18 a 29 años', en: '18 to 29', ar: 'من 18 إلى 29 سنة', minor: false,
      why: ['Ritmo intensivo: 20 min al día, 5 lecciones por semana y repasos de 30 palabras.', 'Intensive pace: 20 min a day, 5 lessons a week and reviews of 30 words.', 'وتيرة مكثفة: 20 دقيقة يومياً و5 دروس أسبوعياً ومراجعات من 30 كلمة.'],
      set: { rate: 1, fontScale: 1, easyFont: false, autoPlay: false, celebrate: true, reviewLimit: 30, showImages: true, supFade: 'auto' }, goals: { minutesPerDay: 20, lessonsPerWeek: 5 } },
    { id: '30-49', es: '30 a 49 años', en: '30 to 49', ar: 'من 30 إلى 49 سنة', minor: false,
      why: ['Ritmo flexible para quien tiene poco tiempo: 15 min al día y 4 lecciones por semana.', 'Flexible pace for busy people: 15 min a day and 4 lessons a week.', 'وتيرة مرنة لمن وقته ضيق: 15 دقيقة يومياً و4 دروس أسبوعياً.'],
      set: { rate: 1, fontScale: 1, easyFont: false, autoPlay: false, celebrate: true, reviewLimit: 30, showImages: true, supFade: 'auto' }, goals: { minutesPerDay: 15, lessonsPerWeek: 4 } },
    { id: '50+', es: '50 años o más', en: '50 or older', ar: '50 سنة فأكثر', minor: false,
      why: ['Ritmo tranquilo: 15 min al día, voz algo más lenta, letra más grande y repasos de 20 palabras.', 'Relaxed pace: 15 min a day, a slightly slower voice, larger text and reviews of 20 words.', 'وتيرة هادئة: 15 دقيقة يومياً وصوت أبطأ قليلاً وخط أكبر ومراجعات من 20 كلمة.'],
      set: { rate: 0.9, fontScale: 1.15, easyFont: true, autoPlay: false, celebrate: true, reviewLimit: 20, showImages: true, supFade: 'always' }, goals: { minutesPerDay: 15, lessonsPerWeek: 3 } },
  ];
  const A = (L.age = { BANDS });
  A.band = (id) => BANDS.find((b) => b.id === id) || null;
  A.current = () => { try { return A.band(L.S.prog.settings.ageBand); } catch (e) { return null; } };
  A.isMinor = () => { const b = A.current(); return !!(b && b.minor); };
  A.label = (b) => { const l = L.sup && L.sup.lang ? L.sup.lang() : 'es'; return l === 'ar' ? b.ar : l === 'en' ? b.en : b.es; };
  A.explain = (b) => { const l = L.sup && L.sup.lang ? L.sup.lang() : 'es'; return b.why[l === 'ar' ? 2 : l === 'en' ? 1 : 0]; };
  // Aplica los valores recomendados de la franja (el usuario puede cambiarlos después en Configuración)
  A.apply = function (id) {
    const b = A.band(id); if (!b) return false;
    const S = L.S; Object.assign(S.prog.settings, b.set, { ageBand: id });
    S.prog.goals = Object.assign(S.prog.goals || {}, b.goals);
    S.markProg && S.markProg(); L.U && L.U.save && L.U.save(true);
    return true;
  };
  // Selector reutilizable (bienvenida y Configuración)
  A.picker = function (value, onchange) {
    const box = h('div', { class: 'choices', role: 'radiogroup', 'aria-label': 'Edad · Age · العمر' });
    const note = h('p', { class: 'muted', 'aria-live': 'polite' });
    const show = (id) => { const b = A.band(id); note.textContent = b ? A.explain(b) : ''; };
    BANDS.forEach((b) => box.appendChild(h('label', { class: 'choice' },
      h('input', { type: 'radio', name: 'ageband', value: b.id, checked: b.id === value || null, onchange: () => { show(b.id); onchange && onchange(b.id); } }),
      h('span', null, b.es + ' · ' + b.en + ' · ' + b.ar))));
    show(value);
    return h('div', null, box, note);
  };
})(window.LWS);
