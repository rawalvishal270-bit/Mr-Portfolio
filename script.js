'use strict';
const $=(s,root=document)=>root.querySelector(s),$$=(s,root=document)=>[...root.querySelectorAll(s)];
const root=document.documentElement,themeButton=$('#themeToggle'),menuButton=$('#menuBtn'),nav=$('#navLinks');
function applyTheme(theme){root.dataset.theme=theme;themeButton.setAttribute('aria-label',theme==='dark'?'Switch to light theme':'Switch to dark theme');$('.theme-icon').textContent=theme==='dark'?'☼':'☾';$('meta[name="theme-color"]').content=theme==='dark'?'#0b1020':'#f6f7fb';}
applyTheme(root.dataset.theme==='light'?'light':'dark');
themeButton.addEventListener('click',()=>{const next=root.dataset.theme==='dark'?'light':'dark';applyTheme(next);try{localStorage.setItem('theme',next)}catch(e){}});
function setMenu(open){nav.classList.toggle('open',open);menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');}
menuButton.addEventListener('click',()=>setMenu(menuButton.getAttribute('aria-expanded')!=='true'));
$$('a',nav).forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
document.addEventListener('click',e=>{if(!e.target.closest('.nav')&&!e.target.closest('#navLinks'))setMenu(false)});
const header=$('#header'),progress=$('#scrollProgress'),sections=$$('main section[id]'),navItems=$$('.nav-links a');
function onScroll(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';header.classList.toggle('scrolled',scrollY>12);let current='home';sections.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.38)current=s.id});navItems.forEach(a=>a.classList.toggle('active',a.hash==='#'+current));}
addEventListener('scroll',onScroll,{passive:true});onScroll();
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});$$('.reveal').forEach(el=>observer.observe(el));}else{$$('.reveal').forEach(el=>el.classList.add('visible'));}
$('#year').textContent=new Date().getFullYear();
// Contact uses a mailto link because no third-party form endpoint has been configured.
// Project cards only expose the verified repository link; planned work has no fabricated URLs.
