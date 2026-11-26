document.addEventListener('DOMContentLoaded', () => {
  const interactiveLight = document.getElementById('interactiveCursorLight');
  
  if (!interactiveLight) return;

  // 디바운스 및 부드러운 위치 갱신 (requestAnimationFrame)
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 3;
  let currentX = mouseX;
  let currentY = mouseY;
  let isTicking = false;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!isTicking) {
      window.requestAnimationFrame(() => {
        // 부드러운 감속 모션 (LERP)
        currentX += (mouseX - currentX) * 0.12;
        currentY += (mouseY - currentY) * 0.12;

        interactiveLight.style.left = `${currentX}px`;
        interactiveLight.style.top = `${currentY}px`;

        isTicking = false;
      });
      isTicking = true;
    }
  });

  // 터치 기기 대응: 터치 시 해당 좌표로 순간 이동
  window.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      interactiveLight.style.left = `${touch.clientX}px`;
      interactiveLight.style.top = `${touch.clientY}px`;
    }
  }, { passive: true });



  const emblemImg = document.querySelector(
      '#emblemCard .emblem-img-box img'
  );

  // 삼성 라이온즈 우승 연도별 엠블럼
  const emblems = [
      './images/main/aboutus/em1.png', // 1985
      './images/main/aboutus/em2.png', // 2002
      './images/main/aboutus/em3.png', // 2005
      './images/main/aboutus/em4.png', // 2006
      './images/main/aboutus/em5.png', // 2011
      './images/main/aboutus/em6.png', // 2012
      './images/main/aboutus/em7.png', // 2013
      './images/main/aboutus/em8.png',  // 2014
      './images/main/aboutus/em9.png' //2026
  ];

  const years = [
      1985, 2002, 2005, 2006,
      2011, 2012, 2013, 2014,2026
  ];

  let currentIndex = 0;

  // 2.5초마다 이미지 변경
  setInterval(function () {

      // 1. 현재 이미지 사라짐
      emblemImg.classList.add('fade-out');

      setTimeout(function () {

          // 2. 다음 이미지로 변경
          currentIndex =
              (currentIndex + 1) % emblems.length;

          emblemImg.src = emblems[currentIndex];
          emblemImg.alt =
              years[currentIndex] + '년 삼성 라이온즈 우승 엠블럼';

          // 3. 새로운 이미지 등장
          emblemImg.classList.remove('fade-out');

      }, 500);

  }, 2500);

  const track = document.querySelector(
        '.lions-marquee .marquee-track'
    );

    if (!track) return;

    const group = track.querySelector('.marquee-group');

    if (!group) return;

    const clone = group.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');

    track.appendChild(clone);


  const historySwiper = new Swiper('.historySwiper', {
      slidesPerView: 1.2,
      spaceBetween: 10,
      speed: 800,
      grabCursor: true,

      navigation: {
          nextEl: '.history_next',
          prevEl: '.history_prev'
      },

      breakpoints: {
          0: {
              spaceBetween: 15
          },
          641: {
              spaceBetween: 20
          },
          1025: {
              spaceBetween: 25
          }
      }
  });

});