
$(document).ready(function () {

   
    $('.player_list > div').hide();
    $('.player_list > .pitcher').show();
    $('.position_grid a[data-position="pitcher"]').addClass('active');

    // 포지션 카드 클릭
    $('.position_grid a').on('click', function (e) {
        e.preventDefault();

        // 클릭한 포지션 가져오기
        const position = $(this).data('position');

        // 모든 선수 목록 숨기기
        $('.player_list > div').hide();

        // 선택한 포지션만 보여주기
        $('.player_list > .' + position).fadeIn(400);

        // 선택된 카드 active 처리
        $('.position_grid a').removeClass('active');
        $(this).addClass('active');

        // 선수 목록 위치로 스크롤
        $('html, body').animate({
            scrollTop: $('.player_list').offset().top - 100
        }, 600);
    });

        const spotlightSwiper = new Swiper('.spotlightSwiper', {

        // CSS에서 지정한 슬라이드 너비 사용
        slidesPerView: 'auto',

        // 카드 사이 간격
        spaceBetween: 20,

        // 슬라이드 이동 속도
        speed: 800,

        // 마우스 드래그
        grabCursor: true,

        // 무한 반복 없이 마지막에서 정지
        loop: false,

        // 이전 / 다음 버튼
        navigation: {
            nextEl: '.spotlight_next',
            prevEl: '.spotlight_prev'
        },

        // 진행바
        pagination: {
            el: '.spotlight_progress',
            type: 'progressbar'
        },

        // 반응형 간격
        breakpoints: {
            0: {
                spaceBetween: 10
            },

            641: {
                spaceBetween: 15
            },

            1025: {
                spaceBetween: 20
            }
        }

    });
});
