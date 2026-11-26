//(1) about us
$(window).on('scroll', function() {

    var scrollTop = $(window).scrollTop();
    var windowHeight = $(window).height();

    var historyTop = $('.aboutus .history').offset().top;

    // history가 화면 중앙에 도달하면 배경 변경
    if (scrollTop + windowHeight >= historyTop) {
        $('.aboutus').addClass('bg_change');
    } else {
        $('.aboutus').removeClass('bg_change');
    }

});

let started = false;

$(window).on('scroll', function () {
    const $count = $('.count');

    if (!$count.length || started) return;

    // 화면의 세로 중앙 위치
    const windowCenter = $(window).scrollTop() + $(window).height() / 2;

    // 카운트 요소의 세로 중앙 위치
    const countCenter = $count.offset().top + $count.outerHeight() / 2;

    // 요소가 화면 중앙에 도달하면 실행
    if (windowCenter >= countCenter) {
        started = true;

        let count = 0;
        const target = 8;

        const counter = setInterval(function () {
            count++;
            $count.text(count);

            if (count >= target) {
                clearInterval(counter);
            }
        }, 150);
    }
}).trigger('scroll');

//(2) media
$(document).ready(function(){

    // ==============================
    // 1. 영상 클릭 → 모달 열기
    // ==============================
    $('.media_content a').on('click', function(e){

        // a태그 기본 이동 방지
        e.preventDefault();

        // 클릭한 a태그의 유튜브 주소
        const videoUrl = $(this).attr('href');

        // URL에서 영상 ID 추출
        let videoId = '';

        try {
            const url = new URL(videoUrl);

            if (
                url.hostname === 'www.youtube.com' ||
                url.hostname === 'youtube.com' ||
                url.hostname === 'm.youtube.com'
            ) {
                videoId = url.searchParams.get('v');
            } else if (
                url.hostname === 'youtu.be'
            ) {
                videoId = url.pathname.slice(1);
            }
        } catch(error) {
            console.error('유튜브 URL 오류:', error);
            return;
        }

        // 영상 ID가 없으면 중단
        if(!videoId) return;

        // ==============================
        // 2. iframe 생성
        // ==============================
        const iframeUrl =
            'https://www.youtube.com/embed/' +
            videoId +
            '?autoplay=1&rel=0';

        const $iframe = $('<iframe>')
            .attr({
                src: iframeUrl,
                title: '삼성 라이온즈 공식 영상',
                allow: 'autoplay; encrypted-media; picture-in-picture',
                allowfullscreen: 'allowfullscreen'
            });

        $('.video_area')
            .empty()
            .append($iframe);

        // 모달 열기
        $('.video_modal').fadeIn(300);

        // 배경 스크롤 방지
        $('body').css('overflow', 'hidden');

    });


    // ==============================
    // 3. 모달 닫기 함수
    // ==============================
    function closeVideoModal(){

        $('.video_modal').fadeOut(300, function(){

            // iframe 제거 → 영상 정지
            $('.video_area').empty();

        });

        // 스크롤 복구
        $('body').css('overflow', '');

    }


    // ==============================
    // 4. X 버튼
    // ==============================
    $('.modal_close').on('click', function(){

        closeVideoModal();

    });


    // ==============================
    // 5. 모달 바깥 영역 클릭
    // ==============================
    $('.video_modal').on('click', function(e){

        if(e.target === this){
            closeVideoModal();
        }

    });


    // ==============================
    // 6. ESC 키로 닫기
    // ==============================
    $(document).on('keydown', function(e){

        if(
            e.key === 'Escape' &&
            $('.video_modal').is(':visible')
        ){
            closeVideoModal();
        }

    });

});


//(3) train
document.addEventListener('DOMContentLoaded', function () {

    // 모든 선수 트랙 선택
    const tracks = document.querySelectorAll('.players .track');

    tracks.forEach(function (track) {

        const train = track.querySelector('.train');
        const ul = train.querySelector('ul');

        if (!train || !ul) return;

        // 각 트랙의 원본 선수 목록
        const originalItems = Array.from(ul.children);

        if (originalItems.length === 0) return;

        let position = 0;
        let lastTime = null;
        let resetWidth = 0;

        const speed =
                        track.id === 'playerTrack1' ? 60 :
                        track.id === 'playerTrack2' ? 45 :
                        50;

        // 원본 목록의 전체 너비 계산
        function getOriginalWidth() {

            let width = 0;

            originalItems.forEach(function (li) {

                const style = getComputedStyle(li);

                width += li.getBoundingClientRect().width;
                width += parseFloat(style.marginLeft) || 0;
                width += parseFloat(style.marginRight) || 0;

            });

            const style = getComputedStyle(ul);
            const gap = parseFloat(style.columnGap) || 0;

            width += gap * originalItems.length;

            return width;
        }

        // 트랙 복제
        function createClones() {

            ul.querySelectorAll('.clone').forEach(function (li) {
                li.remove();
            });

            resetWidth = getOriginalWidth();

            if (resetWidth === 0) return;

            // 화면 너비에 맞게 복제 개수 계산
            const repeatCount =
                Math.ceil(train.clientWidth / resetWidth) + 1;

            for (let i = 0; i < repeatCount; i++) {

                originalItems.forEach(function (li) {

                    const clone = li.cloneNode(true);

                    clone.classList.add('clone');
                    clone.setAttribute('aria-hidden', 'true');

                    ul.appendChild(clone);
                });
            }
        }

        createClones();

        // 무한 자동 이동
        function animate(time) {

            if (lastTime === null) {
                lastTime = time;
            }

            const deltaTime =
                Math.min((time - lastTime) / 1000, 0.05);

            lastTime = time;

            if (resetWidth > 0) {

                position -= speed * deltaTime;

                if (position <= -resetWidth) {
                    position += resetWidth;
                }

                ul.style.transform =
                    `translateX(${position}px)`;
            }

            requestAnimationFrame(animate);
        }

        requestAnimationFrame(animate);

        // 브라우저 크기 변경
        window.addEventListener('resize', function () {

            createClones();

            position = 0;
            lastTime = null;

            ul.style.transform = 'translateX(0)';
        });

    });

});

//(4)swiper
$(function () {

    let swiper1 = null;
    let swiper2 = null;
    let isMobile = null;

    function updateSwiper() {

        // 640px 이하에서만 Swiper 실행
        const mobile = window.innerWidth <= 768;

        if (mobile === isMobile) return;
        isMobile = mobile;

        // 기존 Swiper 제거
        if (swiper1) {
            swiper1.destroy(true, true);
            swiper1 = null;
        }

        if (swiper2) {
            swiper2.destroy(true, true);
            swiper2 = null;
        }

        // 641px 이상에서는 실행하지 않음
        if (!mobile) return;

        // GAME HILIGHT
        swiper1 = new Swiper(".swiper1", {
            slidesPerView: 1.15,
            spaceBetween: 12,
            centeredSlides: false,
            loop: false,
            speed: 500,

            pagination: {
                el: ".pagination1",
                clickable: true,
                dynamicBullets: false
            }
        });

        // BEHIND CONTENTS
        swiper2 = new Swiper(".swiper2", {
            slidesPerView: 1.15,
            spaceBetween: 12,
            centeredSlides: false,
            loop: false,
            speed: 500,

            pagination: {
                el: ".pagination2",
                clickable: true,
                dynamicBullets: false
            }
        });
    }

    updateSwiper();

    $(window).on("resize", updateSwiper);

});
