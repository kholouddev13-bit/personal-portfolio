const themeSwitch = document.getElementById('theme-switch');
const htmlEl = document.documentElement; // ده الـ <html> tag

function applyTheme(isDark){
  if(isDark){
    htmlEl.classList.add('dark');
  } else {
    htmlEl.classList.remove('dark');
  }
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}


const savedTheme = localStorage.getItem('theme');
if(savedTheme){
  applyTheme(savedTheme === 'dark');
} else {
  
  applyTheme(htmlEl.classList.contains('dark'));
}


themeSwitch.addEventListener('click', () => {
  const isCurrentlyDark = htmlEl.classList.contains('dark');
  applyTheme(!isCurrentlyDark);
});



const sections = document.querySelectorAll('main .section');
const navLinks = document.querySelectorAll('.nav-link');
const navbarHeight = document.getElementById('navbar').offsetHeight;

function updateActiveLink(){
  
  let currentSectionId = sections[0].id;

  sections.forEach(section => {
    
    const sectionTop = section.offsetTop - navbarHeight - 100;
    if(window.scrollY >= sectionTop){
      currentSectionId = section.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if(link.dataset.section === currentSectionId){
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveLink);
updateActiveLink(); 



const burger = document.getElementById('burger');
const navLinksList = document.getElementById('nav-links');

burger.addEventListener('click', () => {
  navLinksList.classList.toggle('open');
});


navLinksList.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinksList.classList.remove('open'));
});



const filterButtons = document.querySelectorAll('.tab-btn');
const projectCards = document.querySelectorAll('.project-card');

function filterProjects(filterValue){
  projectCards.forEach(card => {
    const cardCategories = card.dataset.cat.split(' '); 

    if(filterValue === 'all' || cardCategories.includes(filterValue)){
      card.classList.add('show');
    } else {
      card.classList.remove('show');
    }
  });
}

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    filterProjects(btn.dataset.filter);
  });
});


filterProjects('all');



const track = document.getElementById('car-track');
const slides = document.querySelectorAll('.car-slide');
const dotsContainer = document.getElementById('car-dots');
const prevBtn = document.getElementById('car-prev');
const nextBtn = document.getElementById('car-next');

let currentSlide = 0;


slides.forEach((_, index) => {
  const dot = document.createElement('span');
  if(index === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToSlide(index));
  dotsContainer.appendChild(dot);
});
const dots = document.querySelectorAll('.car-dots span');

function goToSlide(index){
  
  currentSlide = (index + slides.length) % slides.length;

 
  track.style.transform = `translateX(${currentSlide * 100}%)`;

  dots.forEach(dot => dot.classList.remove('active'));
  dots[currentSlide].classList.add('active');
}

nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));


let autoPlay = setInterval(() => goToSlide(currentSlide + 1), 5000);

const carousel = document.getElementById('carousel');
carousel.addEventListener('mouseenter', () => clearInterval(autoPlay));
carousel.addEventListener('mouseleave', () => {
  autoPlay = setInterval(() => goToSlide(currentSlide + 1), 5000);
});


const gearBtn = document.getElementById('gear-btn');
const panel = document.getElementById('customize-panel');
const panelClose = document.getElementById('panel-close');
const overlay = document.getElementById('overlay');
const colorButtons = document.querySelectorAll('.color-dot');
const fontButtons = document.querySelectorAll('.font-btn');
const resetBtn = document.getElementById('reset-btn');

const DEFAULT_COLOR = '#7c5cff';
const DEFAULT_COLOR_2 = '#5b8cff';
const DEFAULT_FONT = "'Cairo', sans-serif";

function openPanel(){
  panel.classList.add('open');
  overlay.classList.add('show');
}
function closePanel(){
  panel.classList.remove('open');
  overlay.classList.remove('show');
}

gearBtn.addEventListener('click', openPanel);
panelClose.addEventListener('click', closePanel);
overlay.addEventListener('click', closePanel);

function setPrimaryColor(color, color2){
  document.documentElement.style.setProperty('--primary', color);
  document.documentElement.style.setProperty('--primary-2', color2);
  localStorage.setItem('primaryColor', color);
  localStorage.setItem('primaryColor2', color2);
}

function setFont(font){
  document.documentElement.style.setProperty('--font-main', font);
  localStorage.setItem('siteFont', font);
}

colorButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    colorButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    setPrimaryColor(btn.dataset.color, btn.dataset.color2);
  });
});

fontButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    fontButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    setFont(btn.dataset.font);
  });
});

resetBtn.addEventListener('click', () => {
  setPrimaryColor(DEFAULT_COLOR, DEFAULT_COLOR_2);
  setFont(DEFAULT_FONT);
  colorButtons.forEach(b => b.classList.remove('active'));
  fontButtons.forEach(b => b.classList.remove('active'));
  colorButtons[0].classList.add('active');
  fontButtons[0].classList.add('active');
});


const savedColor = localStorage.getItem('primaryColor');
const savedColor2 = localStorage.getItem('primaryColor2');
const savedFont = localStorage.getItem('siteFont');

if(savedColor && savedColor2) setPrimaryColor(savedColor, savedColor2);
if(savedFont) setFont(savedFont);



const scrollTopBtn = document.getElementById('scroll-top');

window.addEventListener('scroll', () => {
  if(window.scrollY > 400){
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('تم إرسال رسالتك بنجاح! هرد عليك في أقرب وقت 🙌');
  contactForm.reset();
});