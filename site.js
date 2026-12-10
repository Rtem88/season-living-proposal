'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const content=[
 ['Место на карте','Направления','islands','Прежде чем уехать на месяц, хочется понять, где окажешься в первый вечер. Страница направления соединяет карту с подробностями жизни на месте.',['Период заезда и стоимость за выбранный срок.','Дорога из Норвегии и точка встречи с координатором.','Расстояние от жилья до магазинов, моря и мест занятий.']],
 ['Свои апартаменты','Проживание','home','Гостю важно представить обычное утро. В карточке жилья показываем кухню, спальню и путь от входной двери до ближайшего места встречи.',['Фотографии конкретных апартаментов, вместимость и удобства.','Доступность: этаж, лифт, лестницы и особенности входа.','Цена за апартаменты или за человека, условия и доплаты.']],
 ['Движение по силам','Хобби и спорт','walk','Кто-то хочет пройти длинную тропу, а кому-то достаточно часа у моря. Человек подбирает нагрузку до поездки.',['Фильтр по интересам: прогулки, спорт и местные занятия.','Продолжительность, уровень нагрузки и язык общения.','Даты и стоимость участия, возможность оставить день свободным.']],
 ['Компания на месте','Сообщество','board-night','Даже если вы приезжаете один, у вас уже есть точка встречи. Организатор заранее рассказывает, кто встретит гостей и как познакомиться с группой.',['Знакомство с местным координатором.','Вечер настольных игр: можно прийти одному и присоединиться к партии.','Понятный способ связаться с организатором до и во время поездки.']]
];
const dialog=$('#detail');let selected=0;
function openCard(i){selected=i;const [name,,pic,copy,items]=content[i];$('#detailtitle').textContent=name;$('#detailpic').src='assets/'+['balloons','lounge','strength','jenga'][i]+'.jpg';$('#detailcopy').textContent=copy;$('#detaillist').replaceChildren(...items.map(text=>Object.assign(document.createElement('li'),{textContent:text})));if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
dialog.setAttribute('aria-labelledby','detailtitle');
content.forEach(([name,label,pic],i)=>{const b=document.createElement('button');b.className='card';b.setAttribute('aria-haspopup','dialog');b.innerHTML='<img alt="" src="assets/'+pic+'.jpg"><span><small>'+label+'</small><b>'+name+'</b></span><span class="plus" aria-hidden="true">↗</span>';b.onclick=()=>openCard(i);$('#cards').append(b)});
$('#close').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};$('#following').onclick=()=>openCard((selected+1)%content.length);
function animate(el){if(!matchMedia('(prefers-reduced-motion: reduce)').matches)el.animate([{opacity:.4,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:500})}
const day=[
 ['09:00','Завтрак без будильника','pancakes','Испечь оладьи, налить кофе и открыть окна. Первое утро можно оставить себе.'],
 ['11:00','Кофе по-соседски','coffee','В маленьком баре за углом бариста ставит на стойку эспрессо. Здесь удобно договориться с соседями о планах на вечер.'],
 ['15:00','Найти прохладу','arcade','В полдень сворачиваем под каменные аркады. Берём скетчбук и ищем интересный ракурс для первого рисунка.'],
 ['19:00','Вечер знакомств','toast','За ужином каждый делится одной находкой дня. Кто-то записывает адрес пекарни, кто-то уже нашёл попутчика на выходные.']
];
function moment(i){const [time,name,pic,copy]=day[i];$('#daypic').src='assets/'+pic+'.jpg';$('#dayname').textContent=name;$('#hour').textContent=time;$('#daycopy').textContent=copy;all('#steps button').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));animate($('#moment'))}
day.forEach(([time,name],i)=>{const b=document.createElement('button');b.innerHTML='<small>'+time+'</small>'+name;b.onclick=()=>moment(i);$('#steps').append(b)});moment(0);
function accordion(target,rows,group){rows.forEach(([title,copy],i)=>{const d=document.createElement('details');d.name=group;d.open=i===0;d.innerHTML='<summary>'+title+'</summary><p>'+copy+'</p>';$(target).append(d)})}
accordion('#questions',[['Как подобрать направление?','На сайте гость выбирает на карте или в каталоге период, бюджет и интересы. На странице каждого места он видит жильё, занятия и местного координатора.'],['Что входит в цену поездки?','Предлагаем начать с пакета проживания на выбранный период. Организатор указывает базовую цену и отдельно перечисляет платные занятия. До оплаты менеджер подтверждает полную сумму и условия отмены.'],['Что произойдёт после заявки?','Менеджер получит контакты, даты, выбранное жильё и интересы гостя. Он уточнит наличие у партнёров и свяжется с гостем для подтверждения.'],['Как обновлять предложения?','В админке команда ставит точку на карте, добавляет фотографии и привязывает апартаменты и занятия. Даты и цены можно менять самостоятельно, а завершённые заезды — скрывать.']],'path');
accordion('#cost',[['Концепция и презентация · 300 €','Согласуем аудиторию, предложение и модель продаж. Подготовим презентацию на русском языке.'],['Прототип и дизайн · 600 €','Спроектируем путь гостя и экраны для компьютера и телефона.'],['Сайт, карта и каталог · 950 €','Разработаем адаптивные страницы направлений, карту, фильтры, карточки и форму заявки.'],['Админка и заявки · 550 €','Настроим редактирование предложений, хранение заявок и уведомления менеджеру на почту.'],['Тестирование и запуск · 200 €','Проверим выбор услуг и отправку заявок. Поможем опубликовать первое направление и обучим команду.']],'estimate');
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');observer.unobserve(e.target)}}),{threshold:.12});all('.card,.daygrid,.postcards,.money').forEach(el=>observer.observe(el));

const flight = $('.flight');
const atlas = $('#atlas');
const trail = $('#trail');
$('#travelled').setAttribute('d',trail.getAttribute('d'));
const distance = trail.getTotalLength();
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const vistas = all('.vista');
const selectorButtons = all('[data-s]');
const routeStops = [
  ['Жильё','Дом на побережье','Начните с выбора апартаментов. Сравните тихую улицу возле тропы и дом рядом с набережной.'],
  ['Здоровье','Утренняя прогулка','Выберите комфортную нагрузку. Можно пройти короткую петлю вместе с группой или вернуться к дому пораньше.'],
  ['Питание','На кухне у шефа','Загляните на мастер-класс: шеф распределяет начинку, а гости собирают маленькие порции для дегустации.'],
  ['Хобби','Клуб домашних рецептов','У каждого гостя своё блюдо и история о нём. За общим столом обмениваемся рецептами, которые захочется увезти домой.']
];
const blurbs = [$('#intro').textContent,'Откройте ставни, спуститесь к морю и позавтракайте на площади. Днём вас ждёт прогулка вдоль берега или свободное время дома.','Выйти из дома к подножию Доломитовых Альп. Выбрать короткую тропу и вернуться в деревню к ужину.'];
const locations = [.10,.38,.65,.96];
const photos = ["studio","river","cooking","shared-lunch"];
const stations = routeStops.map((stop,i) => {
  const p = trail.getPointAtLength(distance*locations[i]);
  const dot = document.createElementNS('http://www.w3.org/2000/svg','circle');
  dot.setAttribute('r',7);
  dot.setAttribute('stroke','#b9d79c'); dot.setAttribute('stroke-width',3);
  $('#pins').append(dot);
  const button = document.createElement('button');
  button.textContent=stop[0]; button.onclick=()=>pickStop(i);
  dot.style.cursor='pointer'; dot.onclick=button.onclick;
  $('#stops').append(button);
  return {dot,button,p};
});
const homeMarker=document.createElementNS('http://www.w3.org/2000/svg','path');
homeMarker.setAttribute('d','M-10 0L0 -10L10 0V10H-10Z');
homeMarker.setAttribute('fill','#f6e6a5');
$('#pins').append(homeMarker);
function chooseHome(){
  const quay=$('#house').selectedIndex===1;
  homeMarker.dataset.position=quay?'180 167':'62 203';
  $('#housecopy').textContent=quay?'Апартаменты рядом с рынком и местом встречи.':'Студия на тихой улице рядом с началом тропы.';
}
$('#house').onchange=()=>{chooseHome();schedule()};chooseHome();
const clamp=n=>Math.max(0,Math.min(1,n));
function span(el){return Math.max(1,el.offsetHeight-el.firstElementChild.offsetHeight)}
function progress(el){return clamp(-el.getBoundingClientRect().top/span(el))}
function jump(el,f){window.scrollTo({top:scrollY+el.getBoundingClientRect().top+span(el)*f,behavior:'instant'})}
selectorButtons.forEach((b,i)=>b.onclick=()=>jump(flight,i*.48));
let activeStop=-2,activeScene=-1;
const waycard=$('.waycard');
const field=$('.routefield');
function drawRoute(f){
  // Each chapter spends its first third travelling, then rests at the stop.
  const chapter=Math.min(stations.length-.0001,f*stations.length);
  const idx=Math.floor(chapter);
  const phase=chapter-idx;
  const travel=clamp(phase/.34);
  const start=idx===0?0:locations[idx-1];
  const pos=start+(locations[idx]-start)*travel;
  const pt=trail.getPointAtLength(pos*distance);
  const next=trail.getPointAtLength(Math.min(distance,pos*distance+1));
  const sx=field.clientWidth/1000, sy=field.clientHeight/310;
  const nativeSize=' scale('+1/sx+' '+1/sy+')';
  const angle=Math.atan2((next.y-pt.y)*sy,(next.x-pt.x)*sx)*180/Math.PI;
  homeMarker.setAttribute('transform','translate('+homeMarker.dataset.position+')'+nativeSize);
  $('#arrow').setAttribute('transform','translate('+pt.x+' '+pt.y+')'+nativeSize+' rotate('+angle+')');
  $('#travelled').setAttribute('stroke-dasharray',pos*distance+' '+(distance+1));
  stations.forEach(({dot,button,p},i)=>{
    dot.setAttribute('transform','translate('+p.x+' '+p.y+')'+nativeSize);
    dot.style.opacity='1';
    dot.setAttribute('fill',i===idx?'#f2ff96':(i<idx?'#9bb25b':'#18382d'));
    button.setAttribute('aria-pressed',String(i===idx));
  });
  const visible=phase>=.34;
  waycard.classList.toggle('present',visible);
  waycard.setAttribute('aria-hidden',String(!visible));
  if(visible){
    if(activeStop!==idx){
      const [type,name,copy]=routeStops[idx];
      $('#stoptype').textContent='0'+(idx+1)+' / '+type;
      $('#stopname').textContent=name;
      $('#stopcopy').textContent=copy;
      $('#wayphoto').src='assets/'+photos[idx]+'.jpg';
      activeStop=idx;
    }
    const x=stations[idx].p.x/1000*field.clientWidth;
    const y=stations[idx].p.y/310*field.clientHeight;
    const left=Math.max(5,Math.min(field.clientWidth-waycard.offsetWidth-5,x-waycard.offsetWidth/2));
    const top=y>=waycard.offsetHeight+18?y-waycard.offsetHeight-13:Math.min(y+13,field.clientHeight-waycard.offsetHeight);
    waycard.style.left=left+'px';
    waycard.style.top=Math.max(0,top)+'px';
  }
  field.style.setProperty('--drift',reduced.matches?'0px':(f*34-17)+'px');
}
function pickStop(i){
  const f=(i+.62)/stations.length;
  if(atlas.offsetHeight>atlas.firstElementChild.offsetHeight+5)jump(atlas,f);
  drawRoute(f);
}
function frame(){
  const f=progress(flight), position=f*(vistas.length-1);
  const idx=Math.round(position);
  vistas.forEach((vista,i)=>{
    const opacity=i===0?1:clamp((position-i+.75)*2);
    vista.style.opacity=reduced.matches?Number(i===idx):opacity;
  });
  for(let i=0;i<vistas.length;i++){
    const z=reduced.matches?1:(i===0?1+.24*f:1.14-.14*f);
    vistas[i].style.transform='scale('+z+')';
  }
  $('.flightline').style.transform='scaleX('+f+')';
  if(activeScene!==idx){
    activeScene=idx;$('#intro').textContent=blurbs[idx];$('#country').textContent=['Иордания · 29°35′ N','Италия · 44°07′ N','Италия · 46°37′ N'][idx];
    selectorButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===idx)));
  }
  if(atlas.offsetHeight>atlas.firstElementChild.offsetHeight+5||activeStop===-2)drawRoute(progress(atlas));
}
let pending=false;
function schedule(){if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;frame()})}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);frame();
