
const highlightSwiper = new Swiper('.highlightSwiper', {
  slidesPerView: 1.15,
  spaceBetween: 15,
  speed: 800,
  grabCursor: true,

  navigation: {
    nextEl: '.highlight_next',
    prevEl: '.highlight_prev'
  },

  breakpoints: {
    641: {
      slidesPerView: 2,
      spaceBetween: 15
    },
    1025: {
      slidesPerView: 3,
      spaceBetween: 20
    }
  }
});

const shortsSwiper = new Swiper('.shortsSwiper', {
  slidesPerView: 2.1,
  spaceBetween: 10,
  speed: 700,
  grabCursor: true,

  navigation: {
    nextEl: '.shorts_next',
    prevEl: '.shorts_prev'
  },

  breakpoints: {
    641: {
      slidesPerView: 3,
      spaceBetween: 15
    },
    1025: {
      slidesPerView: 4,
      spaceBetween: 20
    }
  }
});


$(function () {

  const $modal = $('#tvModal');
  const $videoArea = $modal.find('.tv_video_area');
  let lastTrigger = null;

  // 영상 열기
  $(document).on('click', '.tv_play[data-video]', function (e) {
    e.preventDefault();

    const videoId = $(this).attr('data-video');

    // 올바른 YouTube 영상 ID만 허용
    if (!/^[\w-]{11}$/.test(videoId || '')) return;

    lastTrigger = this;

    const videoUrl =
      'https://www.youtube-nocookie.com/embed/' +
      videoId +
      '?autoplay=1&rel=0';

    $videoArea.empty().append(
      $('<iframe>', {
        src: videoUrl,
        title: '삼성 라이온즈 영상',
        allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
        allowfullscreen: true
      })
    );

    $modal.prop('hidden', false);
    $('body').css('overflow', 'hidden');

    $modal.find('.tv_close').trigger('focus');
  });

  function closeVideo() {
    $modal.prop('hidden', true);

    // iframe 제거 → 영상 재생 중단
    $videoArea.empty();

    $('body').css('overflow', '');

    if (lastTrigger) lastTrigger.focus();
  }

  // 닫기 버튼
  $('.tv_close').on('click', closeVideo);

  // 팝업 바깥 클릭
  $modal.on('click', function (e) {
    if (e.target === this) closeVideo();
  });

  // ESC 키
  $(document).on('keydown', function (e) {
    if (e.key === 'Escape' && !$modal.prop('hidden')) {
      closeVideo();
    }
  });

});

$(function () {

    const $shortsModal = $('#shortsModal');
    const $shortsArea = $('.shorts_video_area');
    let lastShortsTrigger = null;

    // 쇼츠 클릭
    $('.shorts_play').on('click', function (e) {
        e.preventDefault();

        const videoId = $(this).data('video');

        // YouTube 영상 ID 확인
        if (!/^[A-Za-z0-9_-]{11}$/.test(videoId || '')) return;

        lastShortsTrigger = this;

        const videoUrl =
            'https://www.youtube-nocookie.com/embed/' +
            videoId +
            '?autoplay=1&playsinline=1&rel=0';

        const iframe = $('<iframe>', {
            src: videoUrl,
            title: 'LIONS SHORTS',
            allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen',
            allowfullscreen: true
        });

        $shortsArea.empty().append(iframe);

        $shortsModal.prop('hidden', false);
        $('body').css('overflow', 'hidden');
        $shortsModal.find('.shorts_close').trigger('focus');
    });

    // 닫기
    function closeShorts() {
        $shortsModal.prop('hidden', true);
        $shortsArea.empty(); // 영상 재생 중단
        $('body').css('overflow', '');

        if (lastShortsTrigger) {
            lastShortsTrigger.focus();
        }
    }

    // X 버튼 클릭
    $('.shorts_close').on('click', closeShorts);

    // 모달 바깥 클릭
    $shortsModal.on('click', function (e) {
        if (e.target === this) {
            closeShorts();
        }
    });

    // ESC 키
    $(document).on('keydown', function (e) {
        if (e.key === 'Escape' && !$shortsModal.prop('hidden')) {
            closeShorts();
        }
    });

});