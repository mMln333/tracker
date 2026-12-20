'use strict';
/* ==================================================================
   Трекер домашних тренировок А/Б
   Данные: localStorage. Таймеры: на timestamp'ах — переживают сон телефона.
================================================================== */

/* ---------- утилиты ---------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const kg   = v => (v % 1 ? v.toFixed(1) : String(v)) + ' кг';
const mmss = s => { s = Math.max(0, Math.round(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
const dtLong  = d => new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
const dtShort = d => new Intl.DateTimeFormat('ru-RU', { day: '2-digit', month: 'short', year: 'numeric' }).format(d);

/* INLINE SVG: плюс и минус (единственные svg кроме крестика не через assets) */
const SVG_PLUS  = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
const SVG_MINUS = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';

/* ---------- вибрация + уведомление по завершению таймера ----------
   ВАЖНО: таймер считаем от Date.now(), а не от setInterval — поэтому
   после пробуждения телефона оставшееся время пересчитывается корректно.
   На iOS navigator.vibrate не поддерживается браузером — там остаётся
   уведомление Notification API (если разрешено) и звуковой/визуальный сигнал. */
function signal(title, body) {
  if (navigator.vibrate) navigator.vibrate([180, 90, 180]);
  if ('Notification' in window && Notification.permission === 'granted' && document.hidden) {
    try { new Notification(title, { body }); } catch (e) {}
  }
}
function askNotify() {
  if ('Notification' in window && Notification.permission === 'default') {
    try { Notification.requestPermission(); } catch (e) {}
  }
}

/* ==================================================================
   БАЗА УПРАЖНЕНИЙ: техника + аналоги без гантелей
   type: 'reps' | 'time'; weighted: нужен ли выбор веса; sets: подходы
================================================================== */
const REC_REPS = 'Рекомендация 8-12. Если меньше - уменьшай вес. Если больше - увеличивай.';
const REC_TIME = 'Рекомендация 30-60 секунд. Держи технику важнее времени.';

const MOVES = {
  squat: { name: 'Приседания с гантелями', type: 'reps', sets: 3, weighted: true, rec: REC_REPS, alt: 'squat_bw', guide: [
    'Возьми гантели в опущенные руки вдоль корпуса, стопы на ширине плеч.',
    'На вдохе опускайся до параллели или ниже: колени идут вдоль стоп, спина прямая, пятки на полу.',
    'На выдохе поднимайся через всю стопу, не блокируй колени полностью в верхней точке.',
    'Не кругли спину и не заваливай корпус сильно вперёд.' ] },
  squat_bw: { name: 'Приседания без веса', type: 'reps', sets: 3, weighted: false, rec: REC_REPS, alt: null, guide: [
    'Стопы на ширине плеч, руки вытяни вперёд или сложи на груди для баланса.',
    'На вдохе опускайся ниже параллели, колени вдоль стоп, пятки не отрываются.',
    'На выдохе поднимайся через всю стопу.',
    'Держи темп: 2 секунды вниз, 1 вверх.' ] },
  pullover: { name: 'Пуловер', type: 'reps', sets: 3, weighted: true, rec: REC_REPS, alt: 'pullup', guide: [
    'Лёжа на скамье или полу, гантель над грудью в двух руках.',
    'Слегка согнутые руки опускай за голову до ощущения растяжения широчайших.',
    'Возвращай силой широчайших в исходную, не разводи локти.',
    'Пресс напряжён, поясница без прогиба.' ] },
  pullup: { name: 'Подтягивания', type: 'reps', sets: 3, weighted: false, rec: 'Рекомендация 5-8. Если меньше - используй резину или негативы.', alt: null, guide: [
    'Хват чуть шире плеч, вис на прямых руках.',
    'Тяни грудь к перекладине, сводя локти вниз и к корпусу.',
    'Опускайся подконтрольно до полного выпрямления.',
    'Если тяжело - используй резиновую петлю или негативные повторения.' ] },
  pushup: { name: 'Отжимания', type: 'reps', sets: 3, weighted: false, rec: REC_REPS, alt: null, guide: [
    'Ладони чуть шире плеч, корпус в прямую линию.',
    'Опускайся до касания грудью пола, локти около 45° к корпусу.',
    'На выдохе выжимай себя до полного выпрямления рук.',
    'Пресс напряжён, таз не провисает и не задирается.' ] },
  row: { name: 'Тяга в наклоне', type: 'reps', sets: 3, weighted: true, rec: REC_REPS, alt: 'table_row', guide: [
    'Наклон корпуса около 45°, спина прямая, гантели в опущенных руках.',
    'Тяни гантели к низу живота: локти назад, лопатки сводим.',
    'Опускай подконтрольно, не кругля спину.',
    'Без рывка корпусом — работает спина, а не инерция.' ] },
  table_row: { name: 'Тяга под столом', type: 'reps', sets: 3, weighted: false, rec: REC_REPS, alt: null, guide: [
    'Ляг под устойчивый стол, возьмись за кромку стола, тело прямое на пятках.',
    'Тяни грудь к столу, сводя лопатки.',
    'Опускайся подконтрольно до почти прямых рук.',
    'Держи корпус прямой линией, не провисай тазом.' ] },
  plank: { name: 'Планка', type: 'time', sets: 1, weighted: false, rec: REC_TIME, alt: null, guide: [
    'Локти под плечами, предплечья на полу.',
    'Корпус в прямую линию от макушки до пяток.',
    'Пресс и ягодицы напряжены, поясница не провисает.',
    'Дыши ровно, не задерживай дыхание.' ] },
  triceps: { name: 'Трицепс (французский жим)', type: 'reps', sets: 3, weighted: true, rec: REC_REPS, alt: 'diamond_pushup', guide: [
    'Сидя или стоя, гантель за головой в двух руках.',
    'Локти смотрят вверх и зафиксированы близко к голове.',
    'Сгибай руки до 90° и ниже, разгибай до полного выпрямления силой трицепса.',
    'Не разводи локти и не прогибай поясницу.' ] },
  diamond_pushup: { name: 'Алмазные отжимания', type: 'reps', sets: 3, weighted: false, rec: REC_REPS, alt: null, guide: [
    'Ладони вместе под грудью: большой и указательный пальцы образуют «алмаз».',
    'Опускайся, держа локти близко к корпусу.',
    'Выжимай вверх до полного выпрямления рук.',
    'Если тяжело — выполняй с колен.' ] },
  deadlift: { name: 'Становая тяга с гантелями', type: 'reps', sets: 3, weighted: true, rec: REC_REPS, alt: 'sl_dl', guide: [
    'Гантели перед бёдрами, стопы на ширине плеч.',
    'Отводи таз назад, спина идеально прямая, ноги слегка согнуты.',
    'Опускай гантели вдоль ног до середины голени, чувствуя растяжение задней поверхности.',
    'Поднимайся силой ягодиц, не кругля спину.' ] },
  sl_dl: { name: 'Одноногая тяга без веса', type: 'reps', sets: 3, weighted: false, rec: REC_REPS, alt: null, guide: [
    'Стой на одной ноге, руки вдоль корпуса или в стороны для баланса.',
    'Наклоняйся вперёд с прямой спиной, свободная нога уходит назад.',
    'Опускайся до горизонтали корпуса и удерживай равновесие.',
    'Поднимайся без касания пола. Отработал подход на одной ноге — смени ногу.' ] },
  bench: { name: 'Жим лёжа с гантелями', type: 'reps', sets: 3, weighted: true, rec: REC_REPS, alt: 'pushup', guide: [
    'Лёжа на скамье или полу, гантели у боков груди, локти около 45°.',
    'Выжимай гантели вверх до почти касания друг друга.',
    'Опускай подконтрольно до лёгкого растяжения груди.',
    'Стопы упираются, лопатки сведены.' ] },
  lateral: { name: 'Подъём гантелей в стороны', type: 'reps', sets: 3, weighted: true, rec: REC_REPS, alt: 'pike_pushup', guide: [
    'Стоя, гантели в опущенных руках у бёдер.',
    'Поднимай руки в стороны до уровня плеч, локти чуть согнуты.',
    'Опускай подконтрольно, без раскачки корпусом.',
    'Не задирай плечи к ушам, мизинец чуть выше большого пальца в верхней точке.' ] },
  pike_pushup: { name: 'Отжимания домиком', type: 'reps', sets: 3, weighted: false, rec: REC_REPS, alt: null, guide: [
    'Корпус в перевёрнутую «V»: таз вверх, ладони на полу на ширине плеч.',
    'Сгибай локти, опуская макушку к полу между ладоней.',
    'Выжимай себя обратно в исходную.',
    'Держи таз высоко всё время — так нагрузку получают плечи.' ] },
  lunge: { name: 'Выпады с гантелями', type: 'reps', sets: 3, weighted: true, rec: REC_REPS, alt: 'step_up', guide: [
    'Стоя прямо, гантели в опущенных руках.',
    'Шаг вперёд и опускайся до 90° в обоих коленях.',
    'Колено передней ноги над стопой, заднее почти касается пола.',
    'Оттолкнись передней ногой и вернись. Чередуй ноги.' ] },
  step_up: { name: 'Подъёмы на опору', type: 'reps', sets: 3, weighted: false, rec: REC_REPS, alt: null, guide: [
    'Встань перед устойчивым стулом или диваном.',
    'Поставь одну ногу на опору и поднимись силой этой ноги.',
    'Опускайся назад подконтрольно, не спрыгивай.',
    'Отработал подход на одну ногу — смени ногу. Не помогай нижней ногой.' ] },
  crunch: { name: 'Скручивания', type: 'reps', sets: 3, weighted: false, rec: 'Рекомендация 12-20. Держи темп и дыхание.', alt: null, guide: [
    'Лёжа на спине, колени согнуты, руки у груди или у висков.',
    'На выдохе скрути верх спины от пола, тянись рёбрами к тазу.',
    'Опускайся подконтрольно, не бросай голову.',
    'Не тяни шею руками и не делай полный подъём корпуса — только скручивание.' ] },
  biceps: { name: 'Подъём на бицепс', type: 'reps', sets: 3, weighted: true, rec: REC_REPS, alt: 'table_row_sup', guide: [
    'Стоя, гантели в опущенных руках, локти прижаты к корпусу.',
    'Сгибай руки силой бицепса, без раскачки корпуса.',
    'Опускай подконтрольно, вдвое дольше подъёма.',
    'Не закидывай гантели кистями в верхней точке.' ] },
  table_row_sup: { name: 'Тяга под столом обратным хватом', type: 'reps', sets: 3, weighted: false, rec: REC_REPS, alt: null, guide: [
    'Ляг под стол, возьмись за кромку обратным хватом (ладони к себе).',
    'Тяни грудь к столу, локти держи близко к корпусу.',
    'Опускайся подконтрольно до почти прямых рук.',
    'Бицепс работает как в подъёме гантели — за счёт супинации хвата.' ] }
};

const DAYS = {
  A: ['squat', 'pullover', 'pushup', 'row', 'plank', 'triceps'],
  B: ['deadlift', 'bench', 'lateral', 'lunge', 'crunch', 'biceps']
};
const REST_SEC = 90;          // отдых между подходами
const PLANK_DEF = 45;         // планка по умолчанию, сек
const MONTHS4 = 122 * 864e5;  // окно данных прогресса

/* ---------- состояние ---------- */
let profile  = LS.get('ht_profile', null);
let sessions = LS.get('ht_sessions', []);
let ui = { tab: 'home', progDay: 'A' };
let tickId = null;

const saveSessions = () => LS.set('ht_sessions', sessions);
const activeSession = () => sessions.find(s => s.status === 'active') || null;
const doneSessions = () => sessions.filter(s => s.status === 'done').sort((a, b) => a.startedAt - b.startedAt);

/* ---------- навигация ---------- */
const SCREENS = ['onb1', 'onb2', 'tabs', 'workout'];
function showScreen(id) { SCREENS.forEach(s => $('#' + s).classList.toggle('hidden', s !== id)); }
function goTabs(tab) {
  ui.tab = tab;
  showScreen('tabs');
  $$('.tab-content').forEach(t => t.classList.add('hidden'));
  $('#tab-' + tab).classList.remove('hidden');
  $$('#tabbar .tab').forEach(b => b.classList.toggle('is-active', b.dataset.tab === tab));
  stopTick();
  if (tab === 'home') renderHome();
  if (tab === 'progress') renderProgress();
  if (tab === 'history') renderHistory();
}

/* ==================================================================
   ГЛАВНАЯ
================================================================== */
function nextDay() {
  const act = activeSession();
  if (act) return act.day;
  const done = doneSessions();
  return done.length ? (done[done.length - 1].day === 'A' ? 'B' : 'A') : 'A';
}
function renderHome() {
  $('#home-date').textContent = dtLong(new Date());
  $('#home-greet').textContent = 'Привет, ' + profile.name + '! 👋';
  const act = activeSession();
  const day = nextDay();
  $('#home-text').textContent = act
    ? 'У тебя есть незаконченная тренировка — день ' + act.day + '. Продолжим или начнём новую?'
    : 'Сегодня по плану день ' + day + '. Готова(готов) начать тренировку?';
  $('#home-actions').innerHTML = act
    ? '<button class="btn btn-primary" data-act="continue">Продолжить</button>' +
      '<button class="btn btn-ghost" data-act="start-new">Начать новую</button>'
    : '<button class="btn btn-primary" data-act="start-new">Начать <img src="./assets/icons/icon-arrow-right.svg" alt=""></button>';
}

/* ==================================================================
   ТРЕНИРОВКА: создание / открытие
================================================================== */
function newWorkout(day) {
  const act = activeSession();
  if (act) { act.status = 'abandoned'; act.endedAt = Date.now(); } // старая незавершёнка уходит в историю
  const s = {
    id: 's' + Date.now(), day, startedAt: Date.now(), endedAt: null, status: 'active',
    pos: 0, set: 0, phase: 'exercise',
    items: DAYS[day].map(id => ({ base: id, chosen: id, sets: [], skipped: false })),
    restEndsAt: null, plankEndsAt: null, plankTotal: null,
    draft: null, errReps: false, weightAfter: null
  };
  sessions.push(s); saveSessions();
  openWorkout(s);
}
function openWorkout(s) {
  showScreen('workout');
  catchUp(s);
  renderWorkout();
}
/* если таймеры истекли, пока телефон спал / вкладка была закрыта */
function catchUp(s) {
  let g = 0;
  while (g++ < 60) {
    if (s.phase === 'rest' && s.restEndsAt && s.restEndsAt <= Date.now()) {
      s.restEndsAt = null; s.phase = 'exercise';
    } else if (s.phase === 'plank_run' && s.plankEndsAt && s.plankEndsAt <= Date.now()) {
      s.plankEndsAt = null;
      s.items[s.pos].sets.push({ t: s.plankTotal });
      advanceAfterSet(s);
    } else break;
  }
  saveSessions();
}

/* ---------- дефолты из предыдущей тренировки ---------- */
function prevDoneSession(s) {
  return doneSessions().filter(p => p.day === s.day && p.startedAt < s.startedAt).pop() || null;
}
function prevItem(prev, base) { return prev ? prev.items.find(i => i.base === base) : null; }
function defaultWeight(s, item) {
  const pi = prevItem(prevDoneSession(s), item.base);
  if (pi) { const set = [...pi.sets].reverse().find(x => !x.skip && x.w); if (set) return set.w; }
  return 5;
}
function defaultPlank(s, item) {
  const pi = prevItem(prevDoneSession(s), item.base);
  if (pi) { const set = [...pi.sets].reverse().find(x => !x.skip && x.t); if (set) return set.t; }
  return PLANK_DEF;
}
function ensureDraft(s) {
  if (!s.draft) s.draft = { w: defaultWeight(s, s.items[s.pos]), r: 0, t: defaultPlank(s, s.items[s.pos]), rw: profile.weight || 70 };
}

/* ==================================================================
   РЕНДЕР ТРЕНИРОВКИ
================================================================== */
function renderTimeline(s) {
  let html = '';
  s.items.forEach((it, i) => {
    const mv = MOVES[it.chosen];
    let cls = '', fill = 0;
    if (i < s.pos || it.skipped) cls = 'done';
    else if (i === s.pos) fill = Math.min(1, it.sets.length / mv.sets);
    html += '<i class="' + cls + '"><b style="width:' + (cls === 'done' ? 100 : fill * 100) + '%"></b></i>';
  });
  const resDone = s.phase.startsWith('res');
  html += '<i class="' + (resDone ? 'done' : '') + '"><b style="width:' + (resDone ? 100 : 0) + '%"></b></i>';
  $('#timeline').innerHTML = html;
}

function stepperHTML(act, val, unit, min, max, step, err) {
  const disM = val <= min, disP = val >= max;
  return '<div class="step' + (err ? ' is-err' : '') + '">' +
    '<button data-act="' + act + '-"' + (disM ? ' class="is-dis"' : '') + ' aria-label="Меньше">' + SVG_MINUS + '</button>' +
    '<div class="val">' + val + (unit ? '<span class="unit">' + unit + '</span>' : '') + '</div>' +
    '<button data-act="' + act + '+"' + (disP ? ' class="is-dis"' : '') + ' aria-label="Больше">' + SVG_PLUS + '</button></div>';
}

function renderWorkout() {
  const s = activeSession();
  if (!s) { goTabs('home'); return; }
  renderTimeline(s);
  const v = $('#workout-view');
  const it = s.items[s.pos], mv = MOVES[it.chosen];

  if (s.phase === 'exercise') {
    ensureDraft(s);
    const hasAlt = !!MOVES[it.base].alt;
    const hadPrev = !!prevItem(prevDoneSession(s), it.base);
    let card = '';
    if (mv.type === 'reps') {
      if (mv.weighted) {
        card += '<div class="field-label"><img src="./assets/icons/icon-dumbbell.svg" alt="">Вес одной гантели</div>' +
          stepperHTML('w', kgNum(s.draft.w), 'кг', 0, 80, 0.5, false) +
          '<p class="help">' + (hadPrev ? 'Значение предыдущей тренировки' : 'Выбери вес, чтобы последние повторы давались тяжело') + '</p>' +
          '<div class="divider"></div>';
      } else {
        card += '<p class="help">Собственный вес — без отягощения</p><div class="divider"></div>';
      }
      card += '<div class="field-label"><img src="./assets/icons/icon-reps.svg" alt="">Сколько повторений?</div>' +
        stepperHTML('r', s.draft.r, '', 0, 60, 1, s.errReps) +
        '<p class="help' + (s.errReps ? ' is-err' : '') + '">' + (s.errReps ? 'Введите количество повторений' : mv.rec) + '</p>';
    } else {
      card += '<div class="field-label"><img src="./assets/icons/icon-timer.svg" alt="">Время удержания</div>' +
        stepperHTML('t', s.draft.t, 'сек', 10, 300, 5, false) +
        '<p class="help">' + (hadPrev ? 'Значение предыдущей тренировки' : mv.rec) + '</p>';
    }
    v.innerHTML =
      '<!-- IMAGE: иллюстрация упражнения, assets/img/ex/' + it.chosen + '.jpg -->' +
      '<div class="image-slot ex-img" data-note="Место под изображение: ' + mv.name + ' (assets/img/ex/' + it.chosen + '.jpg)"></div>' +
      '<div class="ex-title"><h2>' + mv.name + '</h2>' +
        (hasAlt ? '<button class="icon-btn" data-act="alt" aria-label="Замена"><img src="./assets/icons/icon-swap.svg" alt=""></button>' : '') +
      '</div>' +
      '<div class="card">' + card + '</div>' +
      '<div class="w-actions">' +
        (mv.type === 'time'
          ? '<button class="btn btn-primary" data-act="start">Начать</button>'
          : '<button class="btn btn-primary' + (s.draft.r <= 0 ? ' is-dis' : '') + '" data-act="cont">Продолжить</button>') +
        '<button class="btn btn-ghost" data-act="skip">Пропустить</button>' +
      '</div>';
    stopTick();
  }

  else if (s.phase === 'rest') {
    const nextName = nextLabel(s);
    v.innerHTML =
      '<div class="card timer-card">' +
        '<div class="field-label"><img src="./assets/icons/icon-timer.svg" alt="">Отдых</div>' +
        '<div class="timer-time" id="rest-time">' + mmss((s.restEndsAt - Date.now()) / 1000) + '</div>' +
        '<div class="timer-bar"><i id="rest-bar"></i></div>' +
        '<p class="timer-next">Дальше: ' + nextName + '</p>' +
        '<button class="btn btn-ghost btn-block" data-act="rest-skip">Продолжить сразу</button>' +
      '</div>';
    ensureTick();
  }

  else if (s.phase === 'plank_run') {
    v.innerHTML =
      '<div class="card timer-card">' +
        '<div class="field-label"><img src="./assets/icons/icon-timer.svg" alt="">Планка</div>' +
        '<div class="timer-time" id="plank-time">' + mmss((s.plankEndsAt - Date.now()) / 1000) + '</div>' +
        '<div class="timer-bar"><i id="plank-bar"></i></div>' +
        '<p class="timer-next">Держи корпус прямой линией</p>' +
        '<button class="btn btn-ghost btn-block" data-act="plank-stop">Остановить досрочно</button>' +
      '</div>';
    ensureTick();
  }

  else if (s.phase === 'res_weight') {
    ensureDraft(s);
    v.innerHTML =
      '<h2> Rezультат тренировки</h2>'.replace('Rezультат', 'Результат') +
      '<div class="card">' +
        '<div class="field-label"><img src="./assets/icons/icon-scale.svg" alt="">Текущий вес</div>' +
        stepperHTML('rw', kgNum(s.draft.rw), 'кг', 30, 250, 0.5, false) +
        '<p class="help">Чтобы видеть динамику прогресса</p>' +
      '</div>' +
      '<div class="w-actions">' +
        '<button class="btn btn-primary" data-act="rw-save">Сохранить</button>' +
        '<button class="btn btn-ghost" data-act="rw-skip">Пропустить</button>' +
      '</div>';
    stopTick();
  }

  else if (s.phase === 'res_summary') {
    v.innerHTML = '<h2>Итоги</h2>' +
      '<p class="note">Время тренировки: ' + Math.round((Date.now() - s.startedAt) / 60000) + ' мин</p>' +
      '<div class="card">' + summaryRows(s) + '</div>' +
      '<div class="w-actions"><button class="btn btn-primary" data-act="finish">Закончить</button></div>';
    stopTick();
  }
}
const kgNum = v => (v % 1 ? v.toFixed(1) : String(v));
function nextLabel(s) {
  const it = s.items[s.pos], mv = MOVES[it.chosen];
  if (it.sets.length < mv.sets) return mv.name + ' — подход ' + (it.sets.length + 1);
  const nx = s.items[s.pos + 1];
  return nx ? MOVES[nx.chosen].name : 'результат';
}

/* ---------- метрики и итоги ---------- */
function metricOf(item) {
  const mv = MOVES[item.chosen];
  const sets = item.sets.filter(x => !x.skip);
  if (!sets.length) return null;
  if (mv.type === 'time') return { t: Math.max(...sets.map(x => x.t)), reps: sets.reduce((a, x) => a + x.t, 0) };
  if (mv.weighted) return { w: Math.max(...sets.map(x => x.w)), reps: sets.reduce((a, x) => a + x.r, 0) };
  return { r: Math.max(...sets.map(x => x.r)), reps: sets.reduce((a, x) => a + x.r, 0) };
}
function deltaStr(d, unit) {
  if (d == null) return '';
  if (d === 0) return '<span class="res-delta muted">±0 ' + unit + '</span>';
  return '<span class="res-delta ' + (d > 0 ? 'up' : 'down') + '">' + (d > 0 ? '+' : '−') + Math.abs(d % 1 ? d.toFixed(1) : d) + ' ' + unit + '</span>';
}
function summaryRows(s) {
  const prev = prevDoneSession(s);
  return s.items.map(it => {
    const mv = MOVES[it.chosen];
    const cur = metricOf(it);
    const pi = prevItem(prev, it.base);
    const pm = pi ? metricOf(pi) : null;
    let val = '', dl = '';
    if (!cur) val = '<span class="muted">пропущено</span>';
    else if (mv.type === 'time') { val = cur.t + ' сек'; dl = pm ? deltaStr(cur.t - pm.t, 'сек') : '<span class="res-delta muted">первая тренировка</span>'; }
    else if (mv.weighted) { val = kg(cur.w) + ' × ' + cur.reps + ' повт'; dl = pm ? deltaStr(cur.w - pm.w, 'кг') + ' ' + deltaStr(cur.reps - pm.reps, 'повт') : '<span class="res-delta muted">первая тренировка</span>'; }
    else { val = cur.r + ' повт'; dl = pm ? deltaStr(cur.reps - pm.reps, 'повт') : '<span class="res-delta muted">первая тренировка</span>'; }
    return '<div class="res-row"><div class="res-name">' + mv.name + '</div><div class="res-val">' + val + '<br>' + dl + '</div></div>';
  }).join('');
}

/* ==================================================================
   ЛОГИКА ПОДХОДОВ / ТАЙМЕРОВ
================================================================== */
function startRest(s) { s.phase = 'rest'; s.restEndsAt = Date.now() + REST_SEC * 1000; }
function advanceAfterSet(s) {
  const it = s.items[s.pos], mv = MOVES[it.chosen];
  if (it.sets.length < mv.sets) { startRest(s); }
  else {
    s.pos++; s.set = 0; s.draft = null; s.errReps = false;
    if (s.pos < s.items.length) startRest(s);
    else s.phase = 'res_weight';
  }
}
function advanceNoRest(s) {
  const it = s.items[s.pos], mv = MOVES[it.chosen];
  if (it.sets.length < mv.sets) { s.phase = 'exercise'; }
  else {
    s.pos++; s.set = 0; s.draft = null; s.errReps = false;
    s.phase = s.pos < s.items.length ? 'exercise' : 'res_weight';
  }
}
function restDone(s, silent) {
  s.restEndsAt = null; s.phase = 'exercise';
  if (!silent) signal('Отдых окончен', 'Следующее: ' + nextLabel(s));
  saveSessions(); renderWorkout();
}
function plankDone(s, secs) {
  s.plankEndsAt = null;
  s.items[s.pos].sets.push({ t: secs || s.plankTotal });
  signal('Планка завершена', 'Время отдыха');
  advanceAfterSet(s); saveSessions(); renderWorkout();
}

/* тик: пересчёт от timestamp — не зависит от сна телефона */
function ensureTick() { if (!tickId) tickId = setInterval(tick, 250); }
function stopTick() { if (tickId) { clearInterval(tickId); tickId = null; } }
function tick() {
  const s = activeSession();
  if (!s) return;
  if (s.phase === 'rest' && s.restEndsAt) {
    const rem = (s.restEndsAt - Date.now()) / 1000;
    const el = $('#rest-time'); if (el) el.textContent = mmss(rem);
    const bar = $('#rest-bar'); if (bar) bar.style.width = Math.max(0, rem / REST_SEC * 100) + '%';
    if (rem <= 0) restDone(s, false);
  } else if (s.phase === 'plank_run' && s.plankEndsAt) {
    const rem = (s.plankEndsAt - Date.now()) / 1000;
    const el = $('#plank-time'); if (el) el.textContent = mmss(rem);
    const bar = $('#plank-bar'); if (bar) bar.style.width = Math.max(0, rem / s.plankTotal * 100) + '%';
    if (rem <= 0) plankDone(s, null);
  }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });

/* ==================================================================
   ДЕЙСТВИЯ НА ЭКРАНЕ ТРЕНИРОВКИ
================================================================== */
function onWorkoutAct(act) {
  const s = activeSession(); if (!s) return;
  const it = s.items[s.pos], mv = MOVES[it.chosen];
  ensureDraft(s);
  switch (act) {
    case 'w-': s.draft.w = Math.max(0, +(s.draft.w - 0.5).toFixed(1)); break;
    case 'w+': s.draft.w = Math.min(80, +(s.draft.w + 0.5).toFixed(1)); break;
    case 'r-': s.draft.r = Math.max(0, s.draft.r - 1); s.errReps = false; break;
    case 'r+': s.draft.r = Math.min(60, s.draft.r + 1); s.errReps = false; break;
    case 't-': s.draft.t = Math.max(10, s.draft.t - 5); break;
    case 't+': s.draft.t = Math.min(300, s.draft.t + 5); break;
    case 'rw-': s.draft.rw = Math.max(30, +(s.draft.rw - 0.5).toFixed(1)); break;
    case 'rw+': s.draft.rw = Math.min(250, +(s.draft.rw + 0.5).toFixed(1)); break;
    case 'cont':
      if (s.draft.r <= 0) { s.errReps = true; break; }
      it.sets.push(mv.weighted ? { w: s.draft.w, r: s.draft.r } : { w: 0, r: s.draft.r });
      advanceAfterSet(s); saveSessions(); break;
    case 'start':
      askNotify();
      s.plankTotal = s.draft.t; s.plankEndsAt = Date.now() + s.draft.t * 1000; s.phase = 'plank_run';
      saveSessions(); break;
    case 'plank-stop':
      plankDone(s, Math.max(1, Math.round((s.plankTotal * 1000 - (s.plankEndsAt - Date.now())) / 1000)));
      return;
    case 'rest-skip': restDone(s, true); return;
    case 'skip': openSheet('sheet-skip'); return;
    case 'alt': openAlt(s); return;
    case 'rw-save': s.weightAfter = s.draft.rw; s.phase = 'res_summary'; saveSessions(); break;
    case 'rw-skip': s.weightAfter = null; s.phase = 'res_summary'; saveSessions(); break;
    case 'finish': finishWorkout(s); return;
    default: return;
  }
  saveSessions(); renderWorkout();
}
function finishWorkout(s) {
  s.status = 'done'; s.endedAt = Date.now();
  if (s.weightAfter) { profile.weight = s.weightAfter; LS.set('ht_profile', profile); }
  saveSessions(); stopTick(); goTabs('home');
}

/* ==================================================================
   ШТОРКИ
================================================================== */
function openSheet(id) {
  closeSheets();
  $('#' + id).classList.add('is-open');
  $('#backdrop').classList.add('is-on');
}
function closeSheets() {
  $$('.sheet').forEach(sh => sh.classList.remove('is-open'));
  $('#backdrop').classList.remove('is-on');
}
function openAlt(s) {
  const base = s.items[s.pos].base;
  const opts = [base, MOVES[base].alt].filter(Boolean);
  $('#alt-list').innerHTML = opts.map(id =>
    '<button class="alt-row' + (id === s.items[s.pos].chosen ? ' is-cur' : '') + '" data-alt="' + id + '">' +
    MOVES[id].name + (id === s.items[s.pos].chosen ? '<span class="chip is-accent">сейчас</span>' : '') + '</button>').join('');
  openSheet('sheet-alt');
}
function renderGuide(s) {
  const mv = MOVES[s.items[s.pos].chosen];
  $('#guide-body').innerHTML =
    '<h3>' + mv.name + '</h3>' +
    '<!-- IMAGE: иллюстрация техники, assets/guides/' + s.items[s.pos].chosen + '.jpg -->' +
    '<div class="image-slot guide-img" data-note="Место под изображение: техника — ' + mv.name + ' (assets/guides/' + s.items[s.pos].chosen + '.jpg)"></div>' +
    '<ol class="guide-steps">' + mv.guide.map(g => '<li>' + g + '</li>').join('') + '</ol>' +
    '<p class="guide-rec">' + mv.rec + '</p>';
}

/* ==================================================================
   ПРОГРЕСС
================================================================== */
function spark(vals) {
  if (!vals.length) return '';
  const w = 100, h = 32, p = 4;
  const min = Math.min(...vals), max = Math.max(...vals), span = (max - min) || 1;
  const pts = vals.map((v, i) => {
    const x = vals.length === 1 ? w / 2 : p + i * (w - 2 * p) / (vals.length - 1);
    const y = h - p - (v - min) / span * (h - 2 * p);
    return x.toFixed(1) + ',' + y.toFixed(1);
  }).join(' ');
  const dot = vals.length === 1 ? '<circle cx="' + w / 2 + '" cy="' + h / 2 + '" r="3" fill="var(--accent)"/>' : '';
  return '<svg class="spark" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none"><polyline points="' + pts + '" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>' + dot + '</svg>';
}
function renderProgress() {
  const day = ui.progDay;
  $$('#prog-seg .seg-btn').forEach(b => b.classList.toggle('is-active', b.dataset.day === day));
  const from = Date.now() - MONTHS4;
  const list = doneSessions().filter(s => s.day === day && s.endedAt >= from);
  $('#prog-cards').innerHTML = DAYS[day].map(base => {
    const mv = MOVES[base];
    const series = list.map(s => {
      const it = s.items.find(i => i.base === base);
      if (!it) return null;
      const m = metricOf(it);
      return m ? (mv.type === 'time' ? m.t : mv.weighted ? m.w : m.r) : null;
    }).filter(v => v != null);
    const stats = !series.length ? '<p class="help">Пока нет данных</p>' :
      spark(series) +
      '<div class="p-stats">' +
        '<span>Последняя<b>' + (mv.type === 'time' ? series[series.length - 1] + ' сек' : mv.weighted ? kg(series[series.length - 1]) : series[series.length - 1] + ' повт') + '</b></span>' +
        '<span>Лучшая<b>' + (mv.type === 'time' ? Math.max(...series) + ' сек' : mv.weighted ? kg(Math.max(...series)) : Math.max(...series) + ' повт') + '</b></span>' +
        '<span>Тренировок<b>' + series.length + '</b></span>' +
      '</div>';
    return '<div class="card"><div class="p-head"><h2 style="font-size:16px">' + mv.name + '</h2></div>' + stats + '</div>';
  }).join('');
}

/* ==================================================================
   ИСТОРИЯ
================================================================== */
function renderHistory() {
  const list = [...sessions].sort((a, b) => b.startedAt - a.startedAt);
  if (!list.length) { $('#history-list').innerHTML = '<p class="help">Тренировок пока не было</p>'; return; }
  $('#history-list').innerHTML = list.map(s => {
    const dur = s.endedAt ? Math.round((s.endedAt - s.startedAt) / 60000) + ' мин' : '—';
    let right = '';
    if (s.status === 'active') right = '<button class="btn btn-primary" style="height:40px" data-sid="' + s.id + '">Продолжить</button>';
    else if (s.status === 'abandoned') right = '<span class="chip is-err">Не завершена</span>';
    else right = '<span class="chip">' + dur + '</span>';
    return '<div class="card plate"><div><div class="plate-date">' + dtShort(new Date(s.startedAt)) + '</div>' +
      '<div class="small muted">День ' + s.day + ' · ' + dur + '</div></div>' + right + '</div>';
  }).join('');
}

/* ==================================================================
   ИНИЦИАЛИЗАЦИЯ И СОБЫТИЯ
================================================================== */
function init() {
  /* онбординг */
  $('#onb1-next').onclick = () => { showScreen('onb2'); };
  $$('#f-gender .seg-btn').forEach(b => b.onclick = () => {
    $$('#f-gender .seg-btn').forEach(x => x.classList.remove('is-active'));
    b.classList.add('is-active');
  });
  $('#f-submit').onclick = () => {
    const name = $('#f-name').value.trim();
    const weight = parseFloat($('#f-weight').value);
    let ok = true;
    $('#f-name-err').classList.toggle('hidden', !!name); $('#f-name').classList.toggle('is-err', !name); if (!name) ok = false;
    $('#f-weight-err').classList.toggle('hidden', weight > 0); $('#f-weight').classList.toggle('is-err', !(weight > 0)); if (!(weight > 0)) ok = false;
    if (!ok) return;
    const age = parseInt($('#f-age').value, 10);
    profile = { name, gender: $('#f-gender .seg-btn.is-active').dataset.g, age: isNaN(age) ? null : age, weight, createdAt: Date.now() };
    LS.set('ht_profile', profile);
    goTabs('home');
  };

  /* tab bar */
  $('#tabbar').addEventListener('click', e => {
    const b = e.target.closest('.tab'); if (b) goTabs(b.dataset.tab);
  });
  $('#home-actions').addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    if (b.dataset.act === 'continue') { const s = activeSession(); if (s) openWorkout(s); }
    else newWorkout(nextDay());
  });
  $('#prog-seg').addEventListener('click', e => {
    const b = e.target.closest('.seg-btn'); if (b) { ui.progDay = b.dataset.day; renderProgress(); }
  });
  $('#history-list').addEventListener('click', e => {
    const b = e.target.closest('[data-sid]'); if (!b) return;
    const s = sessions.find(x => x.id === b.dataset.sid);
    if (s) openWorkout(s);
  });

  /* тренировка */
  $('#workout-view').addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (b) onWorkoutAct(b.dataset.act);
  });
  $('#btn-close-w').onclick = () => openSheet('sheet-close');
  $('#btn-guide').onclick = () => { const s = activeSession(); if (s) { renderGuide(s); openSheet('sheet-guide'); } };
  $('#sc-later').onclick = () => { closeSheets(); goTabs('home'); };
  $('#sc-finish').onclick = () => {
    const s = activeSession(); closeSheets();
    if (s) { s.phase = 'res_weight'; s.restEndsAt = null; s.plankEndsAt = null; saveSessions(); renderWorkout(); }
  };
  $('#ss-set').onclick = () => {
    const s = activeSession(); closeSheets(); if (!s) return;
    s.items[s.pos].sets.push({ skip: true });
    advanceNoRest(s); saveSessions(); renderWorkout();
  };
  $('#ss-ex').onclick = () => {
    const s = activeSession(); closeSheets(); if (!s) return;
    const it = s.items[s.pos], mv = MOVES[it.chosen];
    it.skipped = true;
    while (it.sets.length < mv.sets) it.sets.push({ skip: true });
    s.pos++; s.set = 0; s.draft = null; s.errReps = false;
    s.phase = s.pos < s.items.length ? 'exercise' : 'res_weight';
    saveSessions(); renderWorkout();
  };
  $('#alt-list').addEventListener('click', e => {
    const b = e.target.closest('[data-alt]'); if (!b) return;
    const s = activeSession(); if (!s) return;
    s.items[s.pos].chosen = b.dataset.alt; s.draft = null;
    closeSheets(); saveSessions(); renderWorkout();
  });
  $('#backdrop').onclick = closeSheets;

  /* старт */
  if (profile) goTabs('home'); else showScreen('onb1');

  /* PWA: service worker */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
  }
}
init();