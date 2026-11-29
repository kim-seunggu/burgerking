// .left-swiper 요소를 대상으로 Swiper 인스턴스 생성 및 옵션 설정
let leftSwiper = new Swiper('.left-swiper', {
  autoplay: {
    delay: 4000, // (4000ms = 4초)
    disableOnInteraction: false // 사용자가 건드려도 autoplay 유지
  },
  loop: true, // 마지막 슬라이드에서 첫 번째 슬라이드로 자연스럽게 이어지도록 무한 반복 설정
  
  // 페이지네이션(하단 점 네비게이션) 설정
  pagination: {
    el: '.left-swiper .swiper-pagination', // 페이지네이션 버튼이 생성될 HTML 요소 지정
    clickable: true // 사용자가 점(bullet)을 클릭했을 때 해당 슬라이드로 바로 이동 가능하도록 설정
  }
});

// 왼쪽 노티스 정지/재생 버튼 제어 기능
const autoplayBtn = document.querySelector('.swiper-autoplay-button');

autoplayBtn.addEventListener('click', function () {
  if (leftSwiper.autoplay.running) {
    leftSwiper.autoplay.stop(); // 멈춤
    autoplayBtn.classList.add('paused'); // 재생 아이콘으로 변경
  } else {
    leftSwiper.autoplay.start(); // 재생 시작
    autoplayBtn.classList.remove('paused'); // 일시정지 아이콘으로 변경
  }
});

// guide 섹션 스와이퍼 설정
let guideSwiper = new Swiper('.guide-swiper', {
  autoplay: {
    delay: 2000,
    disableOnInteraction: false
  },
  loop: true,
  pagination: {
    el: '.guide-swiper .swiper-pagination',
    clickable: true
  }
});

// APP 섹션 스마트폰 화면 (세로 스크롤 + 가로 스와이프 분리 제어)
document.addEventListener("DOMContentLoaded", function () {
  const screenEl = document.querySelector("#body_layout .app .inner .app-box .left .screen");
  const imgEls = document.querySelectorAll("#body_layout .app .inner .app-box .left .screen img");
  if (!screenEl || imgEls.length === 0) return;

  const slideWidth = 232; // 이미지 한 장 너비
  const scrollUpY = -120; // 위로 스크롤할 높이

  let slideIndex = 0; // 현재 보여줄 이미지 번호 (0, 1, 2)
  let isScrolled = false; // 현재 이미지가 위로 스크롤된 상태인지 여부

  setInterval(function () {
    const currentImg = imgEls[slideIndex];

    if (!isScrolled) {
      // 1단계: 현재 이미지(imgEls[slideIndex])만 위로 세로 스크롤
      currentImg.style.transition = "transform 0.8s";
      currentImg.style.transform = `translateY(${scrollUpY}px)`;
      isScrolled = true;
    } else {
      // 2단계: 위로 스크롤 끝난 뒤 이동
      if (slideIndex < imgEls.length - 1) {
        // 1 -> 2, 2 -> 3: 대각선 없이 가로 스와이프
        const prevIndex = slideIndex;
        slideIndex = slideIndex + 1;

        screenEl.style.transition = "transform 0.6s";
        screenEl.style.transform = `translateX(${-slideWidth * slideIndex}px)`;
        isScrolled = false;

        // 스와이프가 끝난 뒤(0.6초 후) 지나간 이전 이미지의 세로 위치 원복
        setTimeout(function () {
          imgEls[prevIndex].style.transition = "none";
          imgEls[prevIndex].style.transform = "translateY(0)";
        }, 600);
      } else {
        // 3 -> 1: 스와이프 없이 '뚝' 끊어서 첫 화면으로 즉시 복귀
        screenEl.style.transition = "none";
        screenEl.style.transform = "translateX(0px)";

        currentImg.style.transition = "none";
        currentImg.style.transform = "translateY(0px)";

        slideIndex = 0;
        isScrolled = false;
      }
    }
  }, 1500);
});

// 버거킹 TO-TOP (그 자리에서 opacity 페이드 인/아웃)
gsap.registerPlugin(ScrollToPlugin);

const totopEl = document.querySelector('#body_layout .to-top');

if (totopEl) {
  // 초기 상태: 그 자리에서 숨김
  gsap.set(totopEl, {
    opacity: 0,
    pointerEvents: 'none'
  });

  window.addEventListener('scroll', _.throttle(function () {
    if (window.scrollY > 500) {
      gsap.to(totopEl, 0.4, {
        opacity: 1,
        pointerEvents: 'auto'
      });
    } else {
      gsap.to(totopEl, 0.4, {
        opacity: 0,
        pointerEvents: 'none'
      });
    }
  }, 300));

  // 클릭 시 페이지 최상단으로 부드럽게 이동
  totopEl.addEventListener('click', function () {
    gsap.to(window, 0.1, {
      scrollTo: 0
    });
  });
}