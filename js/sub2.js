 window.onload = function() {
    var container = document.getElementById('map1');
    var options = {
        center: new kakao.maps.LatLng(35.8411, 128.6816),
        level: 2
    };

    var map = new kakao.maps.Map(container, options);
    
    var mapTypeControl = new kakao.maps.MapTypeControl();
    map.addControl(mapTypeControl, kakao.maps.ControlPosition.TOPRIGHT);

    var zoomControl = new kakao.maps.ZoomControl();
    map.addControl(zoomControl, kakao.maps.ControlPosition.RIGHT);
    
    var markerPosition  = new kakao.maps.LatLng(35.8411, 128.6816); 
    var marker = new kakao.maps.Marker({
        position: markerPosition,
    });

    marker.setMap(map);
    
    var overlay = new kakao.maps.CustomOverlay({
        map: map,
        position: marker.getPosition()       
    });
}

$(document).ready(function() {

    var swiper4 = new Swiper('.swiper4', {
        slidesPerView: 1,
        spaceBetween: 0,

        observer: true,
        observeParents: true,

        navigation: {
            nextEl: '.swiper4 .swiper-button-next',
            prevEl: '.swiper4 .swiper-button-prev',
        },

        pagination: {
            el: '.swiper4 .pagination4',
            clickable: true,
        }
    });

});


$(document).ready(function() {

    // 탭 메뉴 클릭
    $('.seatmap .tabs li a').on('click', function(e) {
        e.preventDefault();

        // 클릭한 탭의 순서 찾기
        var index = $(this).parent().index();

        // 모든 탭 active 제거
        $('.seatmap .tabs li a').removeClass('active');

        // 클릭한 탭에 active 추가
        $(this).addClass('active');

        // 모든 좌석 정보 숨기기
        $('.seatmap .seat_panel').removeClass('active');

        // 클릭한 순서에 맞는 좌석 정보 표시
        $('.seatmap .seat_panel').eq(index).addClass('active');

    });

});