(function(){
  'use strict';
  var MENU=[
    {t:'Главная',h:'https://orchestra.by/'},
    {t:'Оркестр',c:[
      {t:'История',h:'https://orchestra.by/kollektiv/'},
      {t:'Михаил Финберг',h:'https://orchestra.by/finberg/'}]},
    {t:'Руководство',h:'https://orchestra.by/rukovodstvo/'},
    {t:'Солисты',h:'https://orchestra.by/solisty/'},
    {t:'Мультимедиа',c:[
      {t:'Фотогалерея',h:'https://orchestra.by/foto/'},
      {t:'Видео',h:'https://orchestra.by/video/'}]},
    {t:'Контакты',c:[
      {t:'Контакты',h:'https://orchestra.by/kontakty/'},
      {t:'Обращения граждан',h:'https://orchestra.by/obrashheniya-grazhdan'},
      {t:'Электронные обращения',h:'https://orchestra.by/elektronnye-obrashheniya/'},
      {t:'Административные процедуры',h:'https://orchestra.by/administrativnye-procedury/'},
      {t:'Портал рейтинговой оценки',h:'https://orchestra.by/portal-rejtingovoj-ocenki/'}]},
    {t:'Деятельность',c:[
      {t:'Работа комиссии по противодействию коррупции',c:[
        {t:'План работы комиссии по противодействию коррупции',h:'https://orchestra.by/plany-raboty-komissii/'}]},
      {t:'Республиканский список экстремистских материалов',h:'https://orchestra.by/respublikanskij-spisok-ekstremistskix-materialov/'},
      {t:'Политика в отношении обработки персональных данных',h:'https://orchestra.by/politika-v-otnoshenii-obrabotki-personalnyx-dannyx/'},
      {t:'Первичная профсоюзная организация',h:'https://orchestra.by/pervichnaya-profsoyuznaya-organizaciya/'}]}
  ];
  var CHEV='<svg class="chev" viewBox="0 0 10 10"><path d="M1 3l4 4 4-4"/></svg>';
  function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
  function build(items,sub){
    return items.map(function(i){
      if(i.c) return '<li><button type="button" class="tgl" aria-expanded="false">'+esc(i.t)+CHEV+'</button><ul class="sub">'+build(i.c,true)+'</ul></li>';
      return '<li><a href="'+i.h+'">'+esc(i.t)+'</a></li>';
    }).join('');
  }
  var html=build(MENU);
  document.querySelectorAll('[data-menu]').forEach(function(ul){ul.innerHTML=html});

  /* раскрытие пунктов: клик (и наведение на десктопе у верхнего меню) */
  var desktop=window.matchMedia('(min-width:1181px) and (hover:hover)');
  function setOpen(li,on){
    li.classList.toggle('open',on);
    var b=li.querySelector(':scope>.tgl'); if(b) b.setAttribute('aria-expanded',on);
  }
  function closeAll(except){
    document.querySelectorAll('.menu li.open').forEach(function(li){
      if(!except||!li.contains(except)) setOpen(li,false);
    });
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest('.tgl');
    if(b){
      var li=b.parentElement, on=!li.classList.contains('open');
      if(li.parentElement.matches('.menu')) closeAll(li);
      setOpen(li,on); return;
    }
    if(!e.target.closest('.menu')) closeAll();
    document.querySelectorAll('[data-lang].open').forEach(function(l){
      if(!l.contains(e.target)){l.classList.remove('open');l.querySelector('button').setAttribute('aria-expanded','false')}
    });
  });
  document.querySelectorAll('#header .menu>li').forEach(function(li){
    li.addEventListener('mouseenter',function(){if(desktop.matches&&li.querySelector('.tgl')){closeAll(li);setOpen(li,true)}});
    li.addEventListener('mouseleave',function(){if(desktop.matches)setOpen(li,false)});
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeAll();
    document.querySelectorAll('[data-lang].open').forEach(function(l){l.classList.remove('open')})}});

  /* бургер */
  var burger=document.querySelector('.burger'), nav=document.getElementById('nav');
  burger.addEventListener('click',function(){
    var on=!nav.classList.contains('open');
    nav.classList.toggle('open',on);
    burger.setAttribute('aria-expanded',on);
    burger.setAttribute('aria-label',on?'Закрыть меню':'Открыть меню');
  });
  window.matchMedia('(min-width:1181px)').addEventListener('change',function(m){
    if(m.matches){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');closeAll()}
  });

  /* язык */
  document.querySelectorAll('[data-lang]').forEach(function(l){
    l.querySelector('button').addEventListener('click',function(e){
      var on=!l.classList.contains('open'); l.classList.toggle('open',on);
      e.currentTarget.setAttribute('aria-expanded',on);
    });
  });

  /* соцсети */
  var SOC=[
    ['Instagram','https://www.instagram.com/orchestra.by/','<path d="M12 7.300A4.700 4.700 0 1 0 12 16.700 4.700 4.700 0 0 0 12 7.300zm0 7.700a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM17.200 6a1.100 1.100 0 1 0 0 2.200 1.100 1.100 0 0 0 0-2.200zM16 3H8a5 5 0 0 0-5 5v8a5 5 0 0 0 5 5h8a5 5 0 0 0 5-5V8a5 5 0 0 0-5-5zm3.300 13a3.300 3.300 0 0 1-3.300 3.300H8A3.300 3.300 0 0 1 4.700 16V8A3.300 3.300 0 0 1 8 4.700h8A3.300 3.300 0 0 1 19.300 8z"/>'],
    ['Facebook','https://www.facebook.com/orchestra.by/','<path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21z"/>'],
    ['YouTube','https://youtube.com/channel/UCNOkDOYyFF0W8J9kOMLjd3w','<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.200 0 7.800-.4a2.5 2.5 0 0 0 1.800-1.800C22 15.200 22 12 22 12s0-3.200-.4-4.800zM10 15V9l5.200 3z"/>'],
    ['TikTok','https://www.tiktok.com/@orchestra.by?_t=ZM-8ueUmjiAyUp&_r=1','<path d="M16.500 3h-3v12.200a2.600 2.600 0 1 1-2.600-2.600c.3 0 .5 0 .8.100V9.600a5.700 5.700 0 1 0 4.800 5.600V9a6.400 6.400 0 0 0 3.500 1V7a3.700 3.700 0 0 1-3.500-4z"/>'],
    ['RUTUBE','https://rutube.ru/channel/58368752/','<path d="M6 5h8.200c2.500 0 4 1.200 4 3.400 0 1.700-.9 2.800-2.400 3.200L18.600 19h-3l-2.400-6H8.800v6H6zm2.800 2.300v3.400h4.900c1 0 1.700-.5 1.700-1.700s-.7-1.700-1.700-1.700z"/>']
  ];
  document.querySelectorAll('[data-soc]').forEach(function(box){
    var n=+box.getAttribute('data-soc');
    box.innerHTML=SOC.slice(0,n).map(function(s){
      return '<a href="'+s[1]+'" target="_blank" rel="noopener" aria-label="'+s[0]+'" title="'+s[0]+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+s[2]+'</svg></a>';
    }).join('');
  });

  /* Версия для слабовидящих: здесь подключается плагин заказчика (BVI или аналог).
     Кнопки уже имеют класс .bvi-open; при необходимости вызовите плагин вручную: */
  document.querySelectorAll('[data-a11y]').forEach(function(b){
    b.addEventListener('click',function(){ /* new isvek.Bvi(...) / плагин сайта заказчика */ });
  });
})();
