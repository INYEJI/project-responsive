//(1)스플래시 스크린 처리코드
window.addEventListener('DOMContentLoaded', () => {
  const splash = document.getElementById('splash-screen');

  // 방문 기록('splashVisited')이 없는 '첫 방문자'일 때만 실행합니다.
  if (!sessionStorage.getItem('splashVisited')) {
    
    // 1. 숨겨져 있던 스플래시 스크린을 화면에 표시합니다.
    splash.classList.add('active');

    // 2. 1초(1000ms) 후에 페이드 아웃 애니메이션을 실행합니다.
    setTimeout(() => {
      splash.classList.add('fade-out');
      // 3. 다음 방문 시에는 뜨지 않도록 세션에 기록을 저장합니다.
      sessionStorage.setItem('splashVisited', 'true');
    }, 1000);
  }
  // 이미 방문한 사용자는 아무런 클래스도 추가되지 않으므로 
  // CSS의 기본값인 display: none 상태가 유지되어 깜빡이지 않습니다.
});

$(window).on('scroll',function(){ //스크롤 값의 변화가 생기면

    var scroll = $(window).scrollTop(); //스크롤의 거리
    var win_height =$(window).height();
    var header_height =$('header').height();

   
    if(scroll>win_height){ //300이상의 거리가 발생되면
        $('.top_move').fadeIn('slow');  //top보여라~~~~
    }else{
        $('.top_move').fadeOut('fast');//top안보여라~~~~
    }


    if(scroll>win_height-header_height){ //300이상의 거리가 발생되면
        $('header').css('background','#074ca1db');  //헤더
        $('header').css('border-bottom','2px solid #0a1b3d84');  
    }else{
        $('header').css('background','transparent');//헤더
        $('header').css('border-bottom','2px solid transparent');  
    }
});


$('.top_move').click(function(e){
    e.preventDefault();
     //상단으로 스르륵 이동합니다.
    $("html,body").stop().animate({"scrollTop":0},1000); 
 });


// ===================================
// 반응형 네비게이션
// ===================================

$(function () {

    const $header = $('#headerArea');
    const $gnb = $('#gnb');
    const $menuBtn = $('.menuOpen');

    let isMenuOpen = false;
    let isMobile = window.innerWidth <= 768;

    // 메뉴 열기
    function openMenu() {
        $gnb.stop(true, true).slideDown(300);

        $header.addClass('mn_open');
        $menuBtn.attr('aria-expanded', 'true');

        isMenuOpen = true;
    }

    // 메뉴 닫기
    function closeMenu() {
        $gnb.stop(true, true).slideUp(300);

        $header.removeClass('mn_open');
        $menuBtn.attr('aria-expanded', 'false');

        isMenuOpen = false;
    }

    // 햄버거 클릭
    $menuBtn.on('click', function (e) {
        e.preventDefault();

        if (isMenuOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // 최초 화면 설정
    if (isMobile) {
        $gnb.hide();
    } else {
        $gnb.show();
    }

    // 반응형 전환
    $(window).on('resize', function () {

        const nowMobile = window.innerWidth <= 768;

        // 모바일 ↔ PC 전환 시에만 실행
        if (nowMobile === isMobile) return;

        isMobile = nowMobile;

        $gnb.stop(true, true).removeAttr('style');
        $header.removeClass('mn_open');
        $menuBtn.attr('aria-expanded', 'false');

        isMenuOpen = false;

        if (isMobile) {
            $gnb.hide();
        } else {
            $gnb.show();
        }
    });

});