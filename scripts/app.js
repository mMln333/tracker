'use strict';
// Ключи упражнений используются также в именах фотографий.
const exercisesRu = {
 squat:['Приседания с гантелями','Поставь стопы на ширине плеч, руки с гантелями опусти вдоль тела. Отведи таз назад и согни колени по направлению носков. Сохраняя опору на всю стопу, плавно встань.','air'],
 air:['Приседания без веса','Поставь ноги на ширине плеч и вытяни руки вперёд. Опусти таз назад и вниз, удерживая пятки на полу. Вернись в стойку.'],
 pullover:['Пуловер с гантелью','Ляг на спину, стопы на полу. Надёжно удерживай одну гантель двумя руками над грудью. Чуть согни локти и плавно отведи руки за голову до комфортного положения. Верни их по той же дуге, не прогибая поясницу.','pullup'],
 pullup:['Подтягивания','Возьмись за устойчивый турник чуть шире плеч. Опусти плечи и тяни локти вниз, приближая грудь к перекладине. Опустись плавно, без раскачки.'],
 push:['Отжимания','Упрись ладонями чуть шире плеч. Удерживай корпус в одной линии, локти направляй немного назад. Опусти грудь и оттолкнись от пола. Для облегчения поставь руки на устойчивое возвышение.'],
 row:['Тяга в наклоне','Слегка согни колени и наклонись от тазобедренных суставов. Сохраняй нейтральное положение спины. Потяни гантели к поясу, ведя локти назад, затем медленно опусти.','wrow'],
 wrow:['Тяга лёжа на животе','Ляг на живот и вытяни руки вперёд. Слегка приподними руки, согни локти и потяни их к рёбрам, сводя лопатки. Плавно вытяни руки. Смотри в пол.'],
 plank:['Планка','Встань на предплечья и носки, локти под плечами. Подтяни живот и удерживай прямую линию от головы до пяток. Дыши ровно. Закончи подход, если таз начинает провисать.'],
 triceps:['Разгибание рук на трицепс','Стоя, удерживай одну гантель двумя руками над головой. Сгибай локти, медленно опуская гантель за голову. Разогни руки, сохраняя плечи неподвижными.','narrow'],
 narrow:['Узкие отжимания','Поставь ладони на ширине плеч. Опускай корпус, ведя локти вдоль боков. Выжми себя вверх, сохраняя спину ровной. Можно опираться на колени.'],
 dead:['Становая тяга с гантелями','Держи гантели перед бёдрами. Слегка согни колени и отведи таз назад, опуская гантели вдоль ног. Остановись до округления спины и выпрямись за счёт движения таза.','hinge'],
 hinge:['Наклоны без веса','Скрести руки на груди и слегка согни колени. Отводи таз назад, наклоняя прямой корпус вперёд до натяжения задней поверхности бёдер. Плавно выпрямись.'],
 press:['Жим гантелей лёжа','Ляг на спину, согни колени. Держи гантели над грудью. Разводя локти под углом около 45° к корпусу, опусти руки до мягкого касания пола плечами. Выжми гантели вверх.','push'],
 raise:['Подъём гантелей в стороны','Встань ровно и чуть согни локти. Подними руки через стороны немного перед собой до уровня плеч, не раскачиваясь. Плавно опусти гантели.','side'],
 side:['Отведение руки с сопротивлением','Положи ладонь на наружную сторону другого плеча чуть выше локтя. Поднимай эту руку в сторону до уровня плеча, слегка сопротивляясь ладонью. Медленно опусти. Повтори другой рукой. Запиши повторы на одну сторону.'],
 lunge:['Выпады с гантелями','Удерживай гантели вдоль тела. Сделай шаг назад, согни обе ноги, направляя переднее колено вдоль стопы. Оттолкнись передней ногой и вернись. Смени сторону. Укажи повторы на одну ногу.','reverse'],
 reverse:['Выпады без веса','Положи руки на пояс, шагни назад и опустись, удерживая переднюю стопу на полу. Плавно встань и повтори с другой ноги. Укажи повторы на одну ногу.'],
 crunch:['Скручивания','Ляг на спину, согни колени и положи стопы на пол. На выдохе потяни рёбра к тазу и приподними лопатки, не тяни голову руками. На вдохе опустись.'],
 curl:['Сгибание рук на бицепс','Держи гантели ладонями вперёд, локти у корпуса. Согни руки, не раскачивая корпус. Медленно опусти гантели.','resist'],
 resist:['Сгибание руки с сопротивлением','Прижми локоть к боку, разверни ладонь вверх. Второй рукой слегка дави на предплечье. Сгибай и разгибай руку с ровным сопротивлением. Смени сторону и запиши повторы на одну руку.']
};
const exercisesEn = {
  "squat": [
    "Dumbbell squat",
    "Stand with your feet shoulder-width apart and a dumbbell at each side. Sit your hips back and bend your knees in line with your toes. Keep your feet flat and push through the floor to stand."
  ],
  "air": [
    "Bodyweight squat",
    "Stand with your feet shoulder-width apart and reach your arms forward. Sit back and down, keeping your heels on the floor. Return to standing."
  ],
  "pullover": [
    "Dumbbell pullover",
    "Lie on your back with your feet flat. Hold one dumbbell securely above your chest with both hands. Keep a slight bend in your elbows and lower the weight behind your head as far as feels comfortable. Bring it back along the same arc without arching your lower back."
  ],
  "pullup": [
    "Pull-up",
    "Grip a stable bar slightly wider than shoulder width. Draw your shoulders down and pull your elbows toward your sides, bringing your chest toward the bar. Lower yourself slowly without swinging."
  ],
  "push": [
    "Push-up",
    "Place your hands slightly wider than your shoulders. Keep your body in a straight line and angle your elbows slightly back. Lower your chest and press back up. For an easier variation, place your hands on a stable raised surface."
  ],
  "row": [
    "Bent-over dumbbell row",
    "Bend your knees slightly and hinge forward at the hips. Keep your spine neutral. Drive your elbows back to pull the dumbbells toward your waist, then lower them slowly."
  ],
  "wrow": [
    "Prone row",
    "Lie face down with your arms extended overhead. Lift your arms slightly and draw your elbows toward your ribs, squeezing your shoulder blades together. Extend your arms slowly. Keep looking down."
  ],
  "plank": [
    "Plank",
    "Rest on your forearms and toes with your elbows under your shoulders. Brace your core and keep a straight line from head to heels. Breathe steadily. End the set if your hips start to sag."
  ],
  "triceps": [
    "Overhead triceps extension",
    "Stand holding one dumbbell overhead with both hands. Bend your elbows to lower the weight slowly behind your head. Straighten your arms while keeping your upper arms still."
  ],
  "narrow": [
    "Close-grip push-up",
    "Place your hands shoulder-width apart. Lower your body with your elbows close to your sides. Press back up, keeping your back straight. You can also do this from your knees."
  ],
  "dead": [
    "Dumbbell deadlift",
    "Hold the dumbbells in front of your thighs. Soften your knees and push your hips back, lowering the weights close to your legs. Stop before your back rounds, then drive your hips forward to stand."
  ],
  "hinge": [
    "Bodyweight hip hinge",
    "Cross your arms over your chest and slightly bend your knees. Push your hips back and tip your torso forward with a straight back until you feel a stretch in your hamstrings. Return to standing slowly."
  ],
  "press": [
    "Dumbbell floor press",
    "Lie on your back with your knees bent. Hold the dumbbells above your chest. Keep your elbows about 45° from your torso and lower the weights until your upper arms gently touch the floor. Press back up."
  ],
  "raise": [
    "Dumbbell lateral raise",
    "Stand tall with a slight bend in your elbows. Raise the weights out to the sides and slightly forward to shoulder height without swinging. Lower them slowly."
  ],
  "side": [
    "Self-resisted lateral raise",
    "Place one palm on the outside of your opposite arm just above the elbow. Raise that arm out to the side to shoulder height while pressing gently against it. Lower slowly and switch sides. Log reps for one side."
  ],
  "lunge": [
    "Dumbbell reverse lunge",
    "Hold a dumbbell at each side. Step back and bend both knees, keeping your front knee in line with your toes. Push through the front foot to stand. Switch sides. Log reps for one leg."
  ],
  "reverse": [
    "Bodyweight reverse lunge",
    "Put your hands on your hips, step back and lower your body with the front foot flat. Rise smoothly and repeat on the other side. Log reps for one leg."
  ],
  "crunch": [
    "Crunch",
    "Lie on your back with knees bent and feet flat. Exhale and draw your ribs toward your pelvis to lift your shoulder blades. Keep your neck relaxed. Inhale as you lower."
  ],
  "curl": [
    "Dumbbell biceps curl",
    "Hold the dumbbells with your palms facing forward and elbows close to your sides. Curl the weights without swinging your torso. Lower slowly."
  ],
  "resist": [
    "Self-resisted biceps curl",
    "Keep one elbow against your side, palm up. Press gently on your forearm with your other hand. Bend and straighten your arm against steady resistance. Switch sides and log reps for one arm."
  ]
};
let exercises=exercisesRu;
const plans={А:['squat','pullover','push','row','plank','triceps'],Б:['dead','press','raise','lunge','crunch','curl']};
const SETS=3, REST=60, KEY='ritm-ab-v1';
const $=s=>document.querySelector(s), app=$('#app'), modal=$('dialog');
let db={history:[],day:'А'}, storageOK=true;
try{db=JSON.parse(localStorage.getItem(KEY))||db}catch{storageOK=false}
// Обновление профиля из первой версии без потери истории.
// Храним исходные идентификаторы дней и упражнений независимо от языка.
const t=(ru,en)=>db.lang==='en'?en:ru;
const locale=()=>t('ru-RU','en-GB');
const dayLabel=d=>t(d,d==='А'?'A':'B');
function applyLanguage(){
 document.documentElement.lang=t('ru','en');
 const manifest=document.querySelector('link[rel=manifest]');
 const href=t('./manifest.json','./manifest-en.json');
 if(manifest&&manifest.getAttribute('href')!==href)manifest.href=href;
 document.title=t('Программа тренировок А/Б','A/B Workout Program');
 exercises=db.lang==='en'
  ? Object.fromEntries(Object.entries(exercisesEn).map(([id,copy])=>[id,[...copy,exercisesRu[id][2]]]))
  : exercisesRu;
}
if(db.user)delete db.user.age;
db.choices??={};
if(!db.weights){
 db.weights=db.history.filter(h=>h.mass).reverse().map(h=>({t:h.start,value:h.mass}));
 if(db.user&&db.user.mass!==db.weights.at(-1)?.value)recordMass(db.user.mass);
}
function recordMass(value){db.weights.push({t:Date.now(),value})}
let w=db.current, page=!db.user?'welcome':w&&!w.paused?'work':'home', day=db.day;
let toastTimeout;
function notify(msg){
 const el=$('[role=status]');el.hidden=false;el.textContent=msg;
 clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>el.hidden=true,3500);
}
function prune(){
 const d=new Date(),date=d.getDate();
 d.setDate(1);d.setMonth(d.getMonth()-4);
 d.setDate(Math.min(date,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));
 db.weights=db.weights.filter(p=>p.t>=+d);
 db.history=db.history.filter(h=>h.start>=+d);
}
function save(){
 db.current=w;prune();
 try{if(!storageOK)throw Error();localStorage.setItem(KEY,JSON.stringify(db))}
 catch{notify(t("Не удалось сохранить данные. Проверь доступ к хранилищу браузера.","Could not save your data. Check your browser storage settings."))}
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icon=id=>`<img src="./assets/icons/${id}.svg" alt="" width="24" height="24">`;
const btn=(a,t,c='btn',label='')=>`<button type="button" class="${c}" data-action="${a}" ${label?'aria-label="'+label+'"':''}>${t}</button>`;
const closeBtn=()=>btn('close','×','square',t("Закрыть","Close"));
const dateText=t=>new Date(t).toLocaleDateString(locale(),{day:'numeric',month:'long',year:'numeric'}).replace(/ г\.$/,'');
const duration=ms=>Math.floor(ms/60000)+t(" мин "," min ")+Math.floor(ms/1000%60)+t(" с"," s");
const elapsed=()=>w.ms+(w.paused||w.phase==='result'?0:Date.now()-w.since);
const brand=()=>t("<div class=\"brand\">РИТМ</div>","<div class=\"brand\">RITM</div>");
const steps=i=>`<div class="steps" aria-label="${t("Шаг","Step")} ${i} ${t("из 2","of 2")}"><i class="${i===1?'active':''}"></i><i class="${i===2?'active':''}"></i></div>`;
const intro=()=>`<h1>${t("Тренировки","Workouts")} <em>${t("А/Б","A/B")}</em></h1>
<p>${t("Для тех, кто хочет тренироваться дома или в зале. Чередуй дни А и Б — по 6 упражнений на всё тело. Программа отсчитает отдых и запомнит твои веса и повторы.","Train at home or at the gym. Alternate between days A and B. Each day has six exercises for a full-body workout. The app times your rest and tracks your weights and reps.")}</p>
<div class="quote"><b>−10 ${t("кг за 3 месяца","kg in 3 months")}</b><small>${t("Личный результат автора программы","The program creator’s personal result")}</small></div>`;
const massField=(v='')=>`<label>${t("Вес, кг","Weight, kg")}<input name="mass" inputmode="decimal" required placeholder="${t("Например, 65,5","For example, 65.5")}" value="${v}"></label>`;
function profile(){
 const u=db.user||{};
 return `<header>${btn(u.name?'info':'welcome',icon('back'),'square',t("Назад","Back"))}${u.name?'':brand()}</header>
 <div class="hero stack">${u.name?'':steps(2)}<h1>${u.name?t("Профиль","Profile"):t("Давай знакомиться","Let’s get to know you")}</h1>
 <form novalidate><label>${t("Имя","Name")}<input name="username" required maxlength="32" autocomplete="given-name" placeholder="${t("Твоё имя","Your name")}" value="${esc(u.name||'')}"></label>
 <label>${t("Пол","Sex")}<span class="select-wrap"><select name="sex" required><option value="">${t("Выбери пол","Select your sex")}</option><option value="Женский" ${u.sex==='Женский'?'selected':''}>${t("Женский","Female")}</option><option value="Мужской" ${u.sex==='Мужской'?'selected':''}>${t("Мужской","Male")}</option></select></span></label>
 ${massField(u.mass)}
 <small class="error" role="alert"></small><button class="btn">${u.name?t("Сохранить","Save"):t("Начать","Start")}</button></form>
 ${u.name?btn('reset',t("Сбросить данные","Reset data"),'btn reset-link'):''}</div>`;
}
const tabs=()=>({home:t("Главная","Home"),progress:t("Прогресс","Progress"),history:t("История","History"),info:t("Инфо","Info")});
function nav(){return '<nav>'+Object.entries(tabs()).map(([id,t])=>btn(id,icon(id)+t,page===id?'active':'')).join('')+'</nav>'}
function languageButton(){
 return btn('language',t('En','Ru'),'language',t('Переключить на английский','Switch to Russian'));
}
function home(){
 return `<header class="home-top"><time>${dateText(Date.now())}</time>${languageButton()}</header><div class="hero"><h1>${t("Привет,","Hi,")} ${esc(db.user.name)}! 👋</h1>
 <p>${w?t("У тебя есть незаконченная тренировка. День ","You have an unfinished workout for day ")+dayLabel(w.day)+'.':t("Сегодня по плану день ","Today is day ")+dayLabel(db.day)+t(". Начинаем тренировку?",". Ready to start?")}</p>
 ${w?'<div class="actions">'+btn('resume',t("Продолжить","Resume"))+btn('new',t("Начать новую","Start new"),'btn outline')+'</div>':btn('start',t("Начать","Start")+icon('arrow'),'btn cta')}</div>`;
}
// Для подключения Яндекс Форм укажи адрес опубликованной формы.
const feedbackURL='';
function info(){return `${intro()}
 <div class="panel stack"><h3>${t("Как тренироваться","How to train")}</h3><p>${t("В каждом упражнении три подхода. После каждого запиши повторы. Между подходами есть минута отдыха. Нажми на книгу, чтобы посмотреть технику, или на стрелки, чтобы выбрать замену без гантелей.","Do three sets of each exercise. Log your reps after each set and rest for one minute between sets. Tap the book to see the instructions or the arrows to switch to an exercise without dumbbells.")}</p></div>
 ${btn('profile',t("Мой профиль","My profile"),'btn outline')}
 <div class="panel stack"><h3>${t("Анонимный отзыв","Anonymous feedback")}</h3>${feedbackURL?'<a href="'+feedbackURL+t("\">Открыть форму</a>","\">Open form</a>"):t("<small>Скоро здесь появится форма обратной связи.</small>","<small>A feedback form will be available here soon.</small>")}</div>
 <a href="#privacy" data-action="privacy">${t("Политика конфиденциальности","Privacy policy")}</a>`}

// Сравнение только одинаковых вариантов упражнений в один и тот же день программы.
const setsFor=(h,id)=>h.sets.filter(s=>s.id===id);
const previous=(id,d=w.day)=>db.history.find(h=>h.done&&h.day===d&&setsFor(h,id).length);
const total=ss=>ss.reduce((a,s)=>a+s.n,0);
const maximum=ss=>Math.max(...ss.map(s=>s.kg));
const unit=id=>id==='plank'?t("сек","sec"):t("повт.","reps");
function summary(ss){
 return ss.map(s=>(s.kg?s.kg+t(" кг × "," kg × "):'')+s.n).join(' · ')+' '+unit(ss[0].id);
}
// Последний выбор сохраняется отдельно для каждого места в программе.
function selectedId(baseId,d){
 const alt=exercises[baseId][2];
 if(!alt)return baseId;
 const key=d+':'+baseId;
 if(!db.choices[key]){
  const h=db.history.find(h=>h.day===d&&h.sets.some(s=>[baseId,alt].includes(s.id)));
  db.choices[key]=h?.sets.slice().reverse().find(s=>[baseId,alt].includes(s.id))?.id||baseId;
 }
 return db.choices[key];
}

const fmt=value=>value.toLocaleString(locale(),{maximumFractionDigits:2});
const shortDate=t=>new Date(t).toLocaleDateString(locale(),{day:'numeric',month:'short'});
function graph(points,label){
 const values=points.map(p=>p.value);
 return `<canvas class="chart" role="img" aria-label="${label} · ${values.map(fmt).join(', ')}" data-values="${values.join(',')}"></canvas>
 <div class="between small"><span>${shortDate(points[0].t)}</span><span>${points.length>1?shortDate(points.at(-1).t):t("Первый замер","First entry")}</span></div>`;
}
function drawGraph(canvas){
 const values=canvas.dataset.values.split(',').map(Number);
 const width=canvas.clientWidth,height=canvas.clientHeight;
 if(!width||!height)return;
 const scale=window.devicePixelRatio||1;
 canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);
 const ctx=canvas.getContext('2d');
 ctx.scale(scale,scale);
 const style=getComputedStyle(canvas);
 const token=name=>style.getPropertyValue('--'+name).trim();
 const low=Math.min(...values),high=Math.max(...values);
 const pad=8,span=width-2*pad;
 const points=values.map((v,i)=>({
  x:values.length===1?width/2:pad+i*span/(values.length-1),
  y:high===low?height/2:height-16-(height-32)*(v-low)/(high-low)
 }));
 ctx.strokeStyle=token('edge');ctx.lineWidth=1;
 for(const y of [16,height/2,height-16]){
  ctx.beginPath();ctx.moveTo(pad,y);ctx.lineTo(width-pad,y);ctx.stroke();
 }
 if(points.length>1){
  const line=new Path2D();
  line.moveTo(points[0].x,points[0].y);
  // Горизонтальные касательные не позволяют кривой выходить за реальные экстремумы.
  for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i],mid=(a.x+b.x)/2;
   line.bezierCurveTo(mid,a.y,mid,b.y,b.x,b.y);
  }
  const area=new Path2D(line);
  area.lineTo(width-pad,height);area.lineTo(pad,height);area.closePath();
  const fill=ctx.createLinearGradient(0,0,0,height);
  fill.addColorStop(0,token('accent'));fill.addColorStop(1,'transparent');
  ctx.globalAlpha=.5;ctx.fillStyle=fill;ctx.fill(area);ctx.globalAlpha=1;
  ctx.lineWidth=2.5;ctx.strokeStyle=token('bright');ctx.stroke(line);
 }
 ctx.lineWidth=2;ctx.strokeStyle=token('bright');ctx.fillStyle=token('surface');
 for(const {x,y} of points){
  ctx.beginPath();ctx.arc(x,y,Math.min(4,Math.max(1.3,span/values.length/4)),0,2*Math.PI);
  ctx.fill();ctx.stroke();
 }
}
function drawCharts(){document.querySelectorAll('canvas.chart').forEach(drawGraph)}
window.addEventListener('resize',drawCharts);

function massCard(){
 const points=db.weights,last=points.at(-1);
 if(!last)return t("<article class=\"panel list\"><h3>Вес тела</h3><small>За последние 4 месяца замеров нет</small></article>","<article class=\"panel list\"><h3>Body weight</h3><small>No weigh-ins in the last four months</small></article>");
 const delta=+(last.value-points[0].value).toFixed(2);
 return `<article class="panel list body-weight"><h3>${t("Вес тела","Body weight")}</h3>
 <div class="between"><h2>${fmt(last.value)} ${t("кг","kg")}</h2>${points.length>1?`<small>${delta>0?'+':''}${fmt(delta)} ${t("кг за период","kg over this period")}</small>`:''}</div>
 ${graph(points,t("Вес тела, кг","Body weight, kg"))}
 <details><summary>${t("Все замеры","All weigh-ins")}</summary>${points.slice().reverse().map(p=>'<p>'+dateText(p.t)+' · '+fmt(p.value)+t(" кг</p>"," kg</p>")).join('')}</details></article>`;
}
function progress(){
 const cards=plans[day].map(baseId=>{
  const id=selectedId(baseId,day),name=exercises[id][0];
  const points=db.history.filter(h=>h.done&&h.day===day)
    .map(h=>({t:h.start,ss:setsFor(h,id)})).filter(p=>p.ss.length).reverse();
  const last=points.at(-1);
  if(!last)return '<article class="panel list"><b>'+name+t("</b><small>Пока нет выполненных подходов</small></article>","</b><small>No completed sets yet</small></article>");
  const weighted=!!exercises[id][2];
  const label=weighted?t("Макс. вес гантели, кг","Max weight per dumbbell, kg"):id==='plank'?t("Время за тренировку, сек","Time per workout, sec"):t("Повторы за тренировку","Reps per workout");
  points.forEach(p=>p.value=weighted?maximum(p.ss):total(p.ss));
  return `<article class="panel list"><b>${name}</b>
  <div class="between"><small>${label}</small><b>${fmt(last.value)}</b></div>
  ${graph(points,label)}
  <details><summary>${summary(last.ss)}</summary>${points.slice().reverse().map(p=>'<p>'+dateText(p.t)+'<br>'+summary(p.ss)+'</p>').join('')}</details></article>`;
 });
 return `<h1>${t("Прогресс","Progress")}</h1><small>${t("Данные хранятся за последние 4 месяца.","Data is kept for the last four months.")}</small>${massCard()}
 <div class="toggle">${['А','Б'].map(d=>btn(d,t("День ","Day ")+dayLabel(d),d===day?'active':'')).join('')}</div>
 <div class="list">${cards.join('')}</div>`;
}
function history(){
 const items=[...(w?[w]:[]),...db.history];
 return t("<h1>История</h1><div class=\"list\">","<h1>History</h1><div class=\"list\">")+(items.map(h=>`<article class="panel list">
 <div class="between"><b>${dateText(h.start)}</b><span class="badge">${t("День","Day")} ${dayLabel(h.day)}</span></div>
 <small>${duration(h.ms)} · ${t("Подходы","Sets")} ${h.sets.length}/18${h.mass?' · '+h.mass+t(" кг"," kg"):''}</small>
 ${!h.done?t("<em>Не завершена</em>","<em>Unfinished</em>"):''}
 ${h.sets.length?t("<details><summary>Упражнения</summary>","<details><summary>Exercises</summary>")+[...new Set(h.sets.map(s=>s.id))].map(id=>'<p>'+exercises[id][0]+'<br>'+summary(setsFor(h,id))+'</p>').join('')+'</details>':''}
 ${h===w?btn('resume',t("Продолжить","Resume")):''}</article>`).join('')||t("<p>Здесь появятся твои тренировки.</p>","<p>Your workouts will appear here.</p>")+btn('home',t("На главную","Go home")))+'</div>';
}
const base=()=>plans[w.day][Math.floor(w.pos/SETS)];
const current=()=>w.alt?exercises[base()][2]:base();
const setNo=()=>w.pos%SETS+1;
function defaults(){
 const id=current(),last=setsFor(w,id).at(-1)||setsFor(previous(id)||{sets:[]},id).at(-1);
 w.kg=last?.kg??(exercises[id][2]?5:0);
 w.n=id==='plank'?last?.n||30:0;
}
function start(){
 day=db.day;
 w={day:db.day,start:Date.now(),since:Date.now(),ms:0,sets:[],pos:0,phase:'set',alt:false};
 w.alt=selectedId(base(),w.day)!==base();
 defaults();go('work');
}
function archive(done){
 db.history.unshift({start:w.start,sets:w.sets,day:w.day,ms:elapsed(),done,mass:w.mass});
 if(done)db.day=w.day==='А'?'Б':'А';
 day=db.day;w=null;
}
function stop(){
 w.ms=elapsed();w.phase='result';go('work');
}
function timer(phase,seconds,from=Date.now()){
 w.phase=phase;w.end=from+seconds*1000;w.length=seconds;go('work');
}
// Сначала фиксируем выполненный подход, затем подготавливаем следующий.
function advance(skip='',from=Date.now()){
 if(!skip)w.sets.push({id:current(),kg:w.kg,n:w.n});
 w.pos+=skip==='exercise'?SETS-w.pos%SETS:1;
 if(w.pos>=18){stop();return}
 if(setNo()===1)w.alt=selectedId(base(),w.day)!==base();
 defaults();
 if(skip){w.phase='set';go('work')}else timer('rest',REST,from);
}
function counter(key,title,hint){
 const weight=key==='kg', timed=current()==='plank',suffix=weight?t("кг","kg"):timed?t("сек","sec"):'';
 return `<div class="control"><b class="row">${icon(weight?'weight':timed?'clock':'bolt')}${title}</b>
 <div class="counter ${w[key]?'':'zero'}">${btn(key+'-','−','',t("Уменьшить — ","Decrease — ")+title)}
 <div class="row"><input aria-label="${title}" id="${key}" inputmode="${weight?'decimal':'numeric'}" maxlength="5" value="${w[key]}"><strong>${suffix}</strong></div>
 ${btn(key+'+','+','',t("Увеличить — ","Increase — ")+title)}</div><small data-hint="${key}">${hint}</small></div>`;
}
// Фото для упражнения и шторки. Например, squat:'./assets/images/squat.webp'.
const photos={
 // Добавь путь для каждого снимка. Список ключей см. в exercises.
 squat:'', air:'', pullover:'', pullup:'', push:'', row:'', wrow:'',
 plank:'', triceps:'', narrow:'', dead:'', hinge:'', press:'', raise:'',
 side:'', lunge:'', reverse:'', crunch:'', curl:''
};
function workout(){
 if(w.phase==='result')return result();
 const id=current(),[name]=exercises[id],plank=id==='plank',rest=w.phase==='rest';
 const top=`<div class="timeline" aria-label="${t("Упражнение","Exercise")} ${Math.floor(w.pos/3)+1} ${t("из 6, подход","of 6, set")} ${setNo()} ${t("из 3","of 3")}">${plans[w.day].map((_,i)=>'<i style="--fill:'+Math.min(100,Math.max(0,(w.pos+1-i*3)*100/3))+'%"></i>').join('')}</div>
 <header>${btn('book',icon('book'),'square',t("Техника","Form guide"))}<small>${t("День","Day")} ${dayLabel(w.day)} · ${t("Подход","Set")} ${setNo()} ${t("из 3","of 3")}</small>${btn('exit','×','square',t("Выйти","Exit"))}</header>`;
 if(w.phase!=='set')return top+`<div class="timer stack"><div class="timer-center stack"><h1>${rest?t("Отдохни немного","Take a break"):t("Планка","Plank")}</h1>
 <div class="ring"><b><span id="seconds"></span></b></div>
 ${rest?`<div class="panel">${t("Далее —","Up next —")} ${name}<br><span class="badge">${t("Подход","Set")} ${setNo()}</span></div>`:''}</div>
 <div class="list">${rest?btn('extend',t("Добавить 30 сек","Add 30 seconds"))+btn('next',t("Пропустить","Skip"),'btn outline'):btn('early',t("Закончить подход","Finish set"))+btn('skip',t("Пропустить","Skip"),'btn outline')}</div></div>`;
 const hint=setsFor(w,id).length?t("Значение прошлого подхода","Last set"):previous(id)?t("Значение предыдущей тренировки","Last workout"):plank?t("Выбери длительность в секундах","Choose a duration in seconds"):t("Выбери комфортную нагрузку","Choose a comfortable weight");
 return top+`<div class="hero"><div class="between"><h2>${name}</h2>${exercises[base()][2]?btn('swap',icon('swap'),'square swap',t("Заменить упражнение","Switch exercise")):''}</div>
 <div class="panel controls">${exercises[id][2]?counter('kg',t("Вес одной гантели","Weight per dumbbell"),hint):''}
 ${counter('n',plank?t("Время планки","Plank duration"):t("Сколько повторений?","How many reps?"),plank?hint:t("Ориентир — 8–12 повторений. Выбирай нагрузку, при которой сохраняешь технику.","Aim for 8–12 reps. Choose a weight that lets you maintain good form."))}</div>
 <div class="actions">${btn('continue',plank?t("Начать","Start"):t("Продолжить","Continue"),w.n?'btn':'btn dim')}${btn('skip',t("Пропустить","Skip"),'btn outline')}</div></div>`;
}
function result(){
 if(!w.weighed)return `<div class="hero"><h1>${t("Сколько ты весишь сейчас?","How much do you weigh today?")}</h1><p>${t("Можно записать вес или сразу перейти к итогам.","Log your weight or skip to your workout summary.")}</p><form novalidate>${massField()}<small role="alert" class="error"></small><button class="btn">${t("К результатам","View results")}</button>${btn('without',t("Пропустить","Skip"),'btn outline')}</form></div>`;
 function diff(a,b,label){
  if(b===undefined||a===b)return '';
  return `<small class="${a>b?'up':'down'}">${label} ${a>b?'+':''}${+(a-b).toFixed(2)}</small>`;
 }
 return `<h1>${t("Итоги тренировки","Workout summary")}</h1><p>${t("День","Day")} ${dayLabel(w.day)} · ${duration(w.ms)} · ${t("Подходы","Sets")} ${w.sets.length}/18${w.mass?' · '+w.mass+t(" кг"," kg"):''}</p>
 <small>${t("Изменения относительно прошлой тренировки с тем же упражнением","Changes since your last workout with the same exercise")}</small>
 ${[...new Set(w.sets.map(s=>s.id))].map(id=>{
 const ss=setsFor(w,id),prev=previous(id),old=prev&&setsFor(prev,id);
 const changes=old?diff(ss.length,old.length,t("Подходы","Sets"))+diff(total(ss),total(old),id==='plank'?t("Секунды","Seconds"):t("Повторы","Reps"))+diff(maximum(ss),maximum(old),t("Макс. вес, кг","Max weight, kg")):'';
 return `<article class="panel list"><b>${exercises[id][0]}</b><p>${summary(ss)}</p>${changes||'<small>'+(old?t("Без изменений","No change"):t("Первый результат","First result"))+'</small>'}</article>`;
 }).join('')||t("<p>Нет выполненных подходов.</p>","<p>No sets completed.</p>")}${btn('finish',t("Закончить","Finish"))}`;
}

// Смена экрана и сохранение текущего шага для восстановления после перезагрузки.
function go(target){
 modal.close();page=target;applyLanguage();if(db.user)save();
 const tab=!!tabs()[page];
 const html=({welcome:()=>'<header>'+brand()+languageButton()+'</header>'+'<div class="hero">'+steps(1)+intro()+btn('profile',t("Далее","Next")+icon('arrow'),'btn cta')+'</div>',profile,home,history,progress,info,work:workout})[page]();
 app.className='screen '+page+(tab?' tab':'')+(['welcome','home'].includes(page)?' cover':'');
 if(page==='home')app.dataset.day=w?.day||db.day;
 app.style.removeProperty('--photo');
 if(page==='work'&&w.phase==='set'&&photos[current()])app.style.setProperty('--photo','url('+photos[current()]+')');
 app.innerHTML=html+(tab?nav():'');
 if(page==='progress')drawCharts();
 window.scrollTo(0,0);
 if($('#n'))syncCounters();
 tick();
}
function clearProfile(){
 db={history:[],day:'А',weights:[],choices:{},lang:db.lang};
 day=db.day;w=null;
 go('welcome');
}
function resetProfile(){
 if(!db.user||page!=='profile')return;
 try{localStorage.removeItem(KEY)}
 catch{
  modal.close();
  notify(t("Не удалось удалить данные. Проверь доступ к хранилищу браузера.","Could not delete your data. Check your browser storage settings."));
  return;
 }
 storageOK=true;
 const message=t('Данные удалены','Data deleted');
 clearProfile();
 notify(message);
}
// Другие открытые вкладки не должны записать старую тренировку после сброса.
window.addEventListener('storage',e=>{
 if(e.key===KEY&&e.newValue===null)clearProfile();
});
function sheet(title,body,side=''){
 modal.className=side?'side '+side:'';
 modal.innerHTML='<div class="stack">'+(side?'<header>'+closeBtn()+'</header>':'')+'<h2>'+title+'</h2>'+body+(side?'':btn('close',t("Отмена","Cancel"),'btn outline'))+'</div>';
 modal.showModal();modal.scrollTop=0;
}
function syncCounters(check=false){
 let valid=true;
 for(const key of ['kg','n']){
  const input=$('#'+key);if(!input)continue;
  const weight=key==='kg', timed=current()==='plank',max=weight?999:timed?3600:999;
  const val=Number(input.value.replace(',','.'));
  const good=Number.isFinite(val)&&val>0&&val<=max&&(weight?/^\d+(?:[.,]\d)?$/.test(input.value):/^\d+$/.test(input.value)&&Number.isInteger(val));
  const box=input.closest('.counter'),hint=$('[data-hint="'+key+'"]');
  hint.dataset.text??=hint.textContent;
  box.classList.toggle('zero',!val);
  box.querySelector('button').disabled=!(val>0);
  box.classList.toggle('invalid',check&&!good);hint.classList.toggle('error',check&&!good);
  hint.textContent=check&&!good?(weight?t("Укажи вес до 999 кг с точностью до 0,1","Enter a weight up to 999 kg with at most one decimal place"):timed?t("Введи время от 1 до 3600 секунд","Enter a duration from 1 to 3,600 seconds"):t("Введи количество повторений от 1 до 999","Enter 1 to 999 reps")):hint.dataset.text;
  w[key]=good?val:0;valid&&=good;
 }
 $('[data-action="continue"]').classList.toggle('dim',!valid);save();return valid;
}
app.oninput=e=>{if(['kg','n'].includes(e.target.id))syncCounters()};
app.addEventListener('focusin',e=>{if(e.target.tagName==='INPUT')e.target.select()});
app.onsubmit=e=>{
 e.preventDefault();
 const form=new FormData(e.target),mass=Number(form.get('mass').replace(',','.')),name=form.get('username')?.trim();
 if(page==='profile'&&!name){$('[role=alert]').textContent=t("Введи имя","Enter your name");return}
 if(page==='profile'&&!form.get('sex')){$('[role=alert]').textContent=t('Выбери пол','Select your sex');return}
 if(!(mass>0&&mass<1000)){$('[role=alert]').textContent=t("Проверь вес в килограммах","Check your weight in kilograms");return}
 if(page==='profile'){if(db.user?.mass!==mass)recordMass(mass);db.user={mass,name,sex:form.get('sex')};go('home')}
 else{w.mass=mass;w.weighed=true;go('work')}
};
let sound;
function enableSound(){
 try{sound??=new AudioContext();sound.resume().catch(()=>{})}catch{}
}
function signal(text){
 notify(text);
 try{navigator.vibrate?.([180,80,180]);
 if(!sound)return;
 const tone=sound.createOscillator(),gain=sound.createGain();
 tone.frequency.value=740;gain.gain.value=.12;gain.gain.exponentialRampToValueAtTime(.001,sound.currentTime+.5);
 tone.connect(gain).connect(sound.destination);tone.start();tone.stop(sound.currentTime+.5)}catch{}
}
// Конец хранится как абсолютное время. При пробуждении учитываем и уже прошедший отдых.
function tick(){
 if(page!=='work'||!['rest','plank'].includes(w.phase))return;
 const left=Math.max(0,Math.ceil((w.end-Date.now())/1000));
 if(left){
  $('#seconds').textContent=left;$('.ring').style.setProperty('--elapsed',Math.max(0,100-left/w.length*100)+'%');
  $('#seconds').style.transform='scale('+(left<100?1.85:left<1000?1.45:1)+')';return;
 }
 if(w.phase==='plank'){signal(t("Планка завершена","Plank complete"));advance('',w.end)}
 else{signal(t("Отдых завершён","Rest is over"));w.phase='set';go('work')}
}
setInterval(tick,250);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
window.addEventListener('pageshow',tick);
modal.onclick=e=>{
 if(e.target!==modal)return;
 const r=modal.getBoundingClientRect();
 if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)modal.close();
};
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-action]');if(!button)return;
 e.preventDefault();
 const a=button.dataset.action;
 if(a in tabs()||['profile','welcome'].includes(a)){go(a);return}
 if(a==='А'||a==='Б'){day=a;go('progress');return}
 if(/^(kg|n)[+-]$/.test(a)){
  const key=a.slice(0,-1),delta=key==='kg' ? 0.5 : current()==='plank'?5:1;
  const input=$('#'+key);
  input.value=Math.min(key==='n'&&current()==='plank'?3600:999,Math.max(0,+(w[key]+(a.endsWith('+')?delta:-delta)).toFixed(1)));
  syncCounters();return;
 }
 switch(a){
 case 'close':modal.close();break;
 case 'language':
  db.lang=t('en','ru');
  if(!db.user)save();
  go(page);break;
 case 'reset':
  sheet(t("Сбросить данные?","Reset your data?"), t("<p>Из этого браузера будут удалены профиль, замеры веса, история тренировок и незавершённая тренировка. Восстановить данные будет нельзя.</p>","<p>Your profile, weigh-ins, workout history and any unfinished workout will be deleted from this browser. This cannot be undone.</p>")+btn('confirm-reset',t("Удалить данные","Delete data"),'btn destructive'));
  modal.querySelector('[data-action="close"]').focus();
  break;
 case 'confirm-reset':resetProfile();break;
 case 'privacy':sheet(t("Политика конфиденциальности","Privacy policy"),t("<p>Профиль, вес и тренировки сохраняются в localStorage этого браузера на устройстве. Приложение не передаёт эти записи на сервер. У кого есть доступ к браузеру, тот может их увидеть.</p><p>История хранится четыре месяца. Профиль и текущая тренировка остаются до изменения или удаления. Чтобы удалить все записи, открой «Мой профиль» и нажми «Сбросить данные».</p><p>При загрузке файлов хостинг может получать технические данные запроса, включая IP-адрес. Офлайн-копия приложения хранится в кеше браузера.</p>","<p>Your profile, weight and workouts are saved in localStorage in this browser on this device. The app does not send these records to a server. Anyone with access to this browser can view them.</p><p>Workout history is kept for four months. Your profile and current workout remain until you change or delete them. To delete all records, open “My profile” and tap “Reset data”.</p><p>When loading files, the hosting provider may receive technical request data, including your IP address. An offline copy of the app is stored in the browser cache.</p>"),'right');break;
 case 'new':sheet(t("Начать новую тренировку?","Start a new workout?"),t("<p>Текущая останется в истории как незавершённая. Вернуться к ней будет нельзя.</p>","<p>Your current workout will be marked as unfinished in your history. You won’t be able to resume it.</p>")+btn('replace',t("Начать новую","Start new")));break;
 case 'replace':archive(false);start();break;
 case 'start':start();break;
 case 'resume':w.paused=false;w.since=Date.now();if(w.remaining!=null){w.end=w.since+w.remaining;delete w.remaining}enableSound();go('work');break;
 case 'exit':sheet(t("Прервать тренировку?","Pause your workout?"),btn('pause',t("Продолжить позже","Resume later"))+btn('end',t("Завершить тренировку","End workout"),'btn outline'),'right');break;
 case 'pause':w.ms=elapsed();w.paused=true;if(w.phase!=='set')w.remaining=Math.max(0,w.end-Date.now());go('home');break;
 case 'end':stop();break;
 case 'book':{
  const id=current();
  sheet(exercises[id][0],(photos[id]?'<img class="tech" src="'+photos[id]+t("\" alt=\"Техника выполнения\">","\" alt=\"Exercise instructions\">"):'')+t("<h3>Техника выполнения</h3><p>","<h3>Exercise instructions</h3><p>")+exercises[id][1]+t("</p><small>Двигайся плавно. Если появляется боль, остановись.</small>","</p><small>Move smoothly. Stop if you feel pain.</small>"),'left');break}
 case 'swap':sheet(t("Заменить упражнение?","Switch exercise?"),btn('change',exercises[w.alt?base():exercises[base()][2]][0]));break;
 case 'change':w.alt=!w.alt;db.choices[w.day+':'+base()]=current();defaults();go('work');break;
 case 'skip':sheet(t("Что пропустить?","What would you like to skip?"),btn('one',t("Пропустить подход","Skip set"))+btn('all',t("Пропустить упражнение","Skip exercise"),'btn outline'));break;
 case 'one':advance('set');break;
 case 'all':advance('exercise');break;
 case 'continue':if(syncCounters(true)){enableSound();if(current()==='plank')timer('plank',w.n);else advance()}break;
 case 'extend':w.end+=30000;w.length+=30;save();tick();break;
 case 'early':w.n=Math.max(1,Math.min(w.n,Math.floor(w.length-(w.end-Date.now())/1000)));advance();break;
 case 'next':w.phase='set';go('work');break;
 case 'without':w.weighed=true;go('work');break;
 case 'finish':if(w.mass){db.user.mass=w.mass;recordMass(w.mass)}archive(w.sets.length>0&&w.pos>=18);go('home');break;
 }
});
go(page);
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>notify(t("Офлайн-режим недоступен","Offline mode is unavailable")));
