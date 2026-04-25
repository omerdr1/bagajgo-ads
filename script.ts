// Slider'ın sonsuz döngüde kayması için markaları iki kez ekle
window.addEventListener('DOMContentLoaded', () => {
  const slider = document.getElementById('brandSlider');
  if (slider) {
    slider.innerHTML += slider.innerHTML; // Markaları iki kez ekle
  }
});

// Adım adım slider fonksiyonu
const sliderImages = document.getElementById('sliderImages');
const stepSlides = sliderImages ? sliderImages.querySelectorAll('.step-slide') : [];
let stepIndex = 0;

function showStepSlide(index) {
  if (!sliderImages) return;
  sliderImages.style.transform = `translateX(-${index * 100}%)`;
}

const prevBtn = document.getElementById('slidePrev');
const nextBtn = document.getElementById('slideNext');

if (prevBtn && nextBtn && stepSlides.length > 0) {
  prevBtn.onclick = function() {
    stepIndex = (stepIndex - 1 + stepSlides.length) % stepSlides.length;
    showStepSlide(stepIndex);
  };
  nextBtn.onclick = function() {
    stepIndex = (stepIndex + 1) % stepSlides.length;
    showStepSlide(stepIndex);
  };
  // İlk adımı göster
  showStepSlide(stepIndex);
}

// Otomatik kayan sliderlar
function startSlider(sliderSelector, direction = 'left', speed = 1) {
  const slider = document.getElementById(sliderSelector);
  if (!slider) return;
  // Görselleri iki kez ekle, sonsuz döngü için
  slider.innerHTML += slider.innerHTML;
  let pos = 0;
  function animate() {
    if (!slider) return;
    pos += (direction === 'left' ? speed : -speed);
    if (Math.abs(pos) >= slider.scrollWidth / 2) pos = 0;
    slider.style.transform = `translateX(${pos * -1}px)`;
    requestAnimationFrame(animate);
  }
  animate();
}

window.addEventListener('DOMContentLoaded', () => {
  startSlider('sliderLeft', 'left', 0.5);
  startSlider('sliderRight', 'right', 0.5);
});

// Stepper Slider (Adım Adım Slider)
window.addEventListener('DOMContentLoaded', () => {
  const stepperTrack = document.getElementById('stepperSliderTrack');
  const stepperSlides = stepperTrack ? stepperTrack.querySelectorAll('.stepper-slide') : [];
  let stepperIndex = 0;

  function showStepperSlide(index) {
    if (!stepperTrack) return;
    stepperTrack.style.transform = `translateX(-${index * 112}%)`;
  }

  const stepperPrev = document.getElementById('stepperPrev');
  const stepperNext = document.getElementById('stepperNext');

  if (stepperPrev && stepperNext && stepperSlides.length > 0) {
    stepperPrev.onclick = function() {
      stepperIndex = (stepperIndex - 1 + stepperSlides.length) % stepperSlides.length;
      showStepperSlide(stepperIndex);
    };
    stepperNext.onclick = function() {
      stepperIndex = (stepperIndex + 1) % stepperSlides.length;
      showStepperSlide(stepperIndex);
    };
    // İlk adımı göster
    showStepperSlide(stepperIndex);
  }
});

// YouTube video açma
document.getElementById('videoBox')?.addEventListener('click', function() {
  const videoId = 'JGSxlkLcYHo'; // Buraya kendi video ID'ni yaz
  const iframe = document.createElement('iframe');
  iframe.width = '100%';
  iframe.height = '315';
  iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  iframe.title = 'YouTube video player';
  iframe.frameBorder = '0';
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.allowFullscreen = true;
  this.innerHTML = '';
  this.appendChild(iframe);
});

window.addEventListener('DOMContentLoaded', () => {
  // Son hero başlık animasyonunun süresi + delay: 0.6s + 0.7s = 1.3s
  setTimeout(() => {
    document.getElementById('heroSub')?.classList.add('visible');
  }, 1400);
});

let slider = document.getElementById('verticalSlider');
let slideIndex = 0;
const slideCount = slider.children.length;
const slideWidth = slider.children[0].offsetWidth + 32; // 32px gap

function autoSlide() {
  slideIndex++;
  if (slideIndex > slideCount - 4) { // 4: ekranda görünen resim adedi
    slideIndex = 0;
  }
  slider.style.transform = `translateX(-${slideIndex * slideWidth}px)`;
}

setInterval(autoSlide, 2500);

// Dalga animasyonu
window.addEventListener('DOMContentLoaded', () => {
  const wave = document.getElementById('wavePath');
  if (!wave) return;
  let t = 0;
  function animateWave() {
    t += 0.03;
    // Dalga için dinamik path oluştur
    const amplitude = 12; // dalga yüksekliği
    const frequency = 2;  // dalga sıklığı
    let d = "M0,32";
    for (let x = 0; x <= 1440; x += 48) {
      const y = 80 + Math.sin((x / 1440) * Math.PI * frequency + t) * amplitude;
      d += `L${x},${y.toFixed(1)}`;
    }
    d += "L1440,120L0,120Z";
    wave.setAttribute('d', d);
    requestAnimationFrame(animateWave);
  }
  animateWave();
});