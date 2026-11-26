
$(document).ready(function() {

    // ======================================
    // 1. KBO 구단 정보
    // ======================================
    const TEAM_INFO = {
        '삼성': {
            name: '삼성라이온즈',
            logo: './images/main/team/samsung.svg'
        },
        '한화': {
            name: '한화이글스',
            logo: './images/main/team/hanwha.svg'
        },
        'LG': {
            name: 'LG트윈스',
            logo: './images/main/team/lg.svg'
        },
        '두산': {
            name: '두산베어스',
            logo: './images/main/team/doosan.svg'
        },
        'KIA': {
            name: 'KIA타이거즈',
            logo: './images/main/team/kia.svg'
        },
        'KT': {
            name: 'KT위즈',
            logo: './images/main/team/kt.svg'
        },
        'SSG': {
            name: 'SSG랜더스',
            logo: './images/main/team/ssg.svg'
        },
        '롯데': {
            name: '롯데자이언츠',
            logo: './images/main/team/lotte.svg'
        },
        'NC': {
            name: 'NC다이노스',
            logo: './images/main/team/nc.svg'
        },
        '키움': {
            name: '키움히어로즈',
            logo: './images/main/team/kiwoom.svg'
        }
    };


    // ======================================
    // 2. 날짜 변환
    // ======================================
    function formatDate(date, time) {

        if (!date) return '날짜 미정';

        const value = String(date).replace(/\D/g, '');

        if (value.length !== 8) return String(date);

        const year = Number(value.slice(0, 4));
        const month = Number(value.slice(4, 6));
        const day = Number(value.slice(6, 8));

        // 날짜가 정상적인지 확인
        const d = new Date(Date.UTC(year, month - 1, day));

        const weekdays = ['일', '월', '화', '수', '목', '금', '토'];

        const dateText =
            year + '.' +
            String(month).padStart(2, '0') + '.' +
            String(day).padStart(2, '0') +
            ' (' + weekdays[d.getUTCDay()] + ')';

        return dateText + (time ? ' ' + time : '');
    }


    // ======================================
    // 3. D-DAY 계산
    // ======================================
    function getDday(gameDate, today) {

        if (!gameDate || !today) return '';

        function toUTC(value) {
            const s = String(value).replace(/\D/g, '');

            return Date.UTC(
                Number(s.slice(0, 4)),
                Number(s.slice(4, 6)) - 1,
                Number(s.slice(6, 8))
            );
        }

        const diff = Math.round(
            (toUTC(gameDate) - toUTC(today)) / 86400000
        );

        if (!Number.isFinite(diff)) return '';
        if (diff === 0) return 'D-DAY';
        if (diff > 0) return 'D-' + diff;

        return 'D+' + Math.abs(diff);
    }


    // ======================================
    // 4. 구단 영역 생성
    // ======================================
    function createTeam(teamName, type, isResult) {

        const info = TEAM_INFO[teamName] || {
            name: teamName,
            logo: ''
        };

        const $team = $('<div>')
            .addClass('team ' + type);

        // HOME / AWAY
        if (isResult) {
            $('<span>')
                .addClass('team_type')
                .text(type === 'away' ? '[AWAY]' : '[HOME]')
                .appendTo($team);
        }

        // 구단 로고
        if (info.logo) {
            $('<img>')
                .addClass('team_logo')
                .attr({
                    src: info.logo,
                    alt: info.name + ' 로고'
                })
                .appendTo($team);
        }

        // 구단 이름
        if (isResult) {
            $('<strong>')
                .addClass('team_name')
                .text(info.name)
                .appendTo($team);
        }

        return $team;
    }


    // ======================================
    // 5. 최근 경기 결과 생성
    // ======================================
    function createResult(game) {

        const $box = $('<div>').addClass('score_box');

        // 경기 날짜 + 경기장
        $('<p>')
            .addClass('game_date')
            .text(
                formatDate(game.date, game.startTime) +
                (game.stadium ? '  ' + game.stadium : '')
            )
            .appendTo($box);


        // 양 팀 + 점수
        const $teams = $('<div>').addClass('teams');

        // 원정팀
        $teams.append(
            createTeam(game.awayTeam, 'away', true)
        );


        // 점수
        const $score = $('<div>').addClass('score_area');

        const awayScore = Number(game.awayScore);
        const homeScore = Number(game.homeScore);

        $('<span>')
            .addClass('away_score')
            .toggleClass(
                'winner',
                awayScore > homeScore
            )
            .text(game.awayScore)
            .appendTo($score);

        $('<span>')
            .addClass('colon')
            .text(':')
            .appendTo($score);

        $('<span>')
            .addClass('home_score')
            .toggleClass(
                'winner',
                homeScore > awayScore
            )
            .text(game.homeScore)
            .appendTo($score);

        $teams.append($score);


        // 홈팀
        $teams.append(
            createTeam(game.homeTeam, 'home', true)
        );

        $box.append($teams);

        // ======================================
        // 승리 / 패전 / 세이브 투수
        // ======================================
        const $pitchers = $('<div>').addClass('pitcher_info');

        // 승리투수
        if (game.winPitcher) {
            const $win = $('<p>').addClass('win_pitcher');

            $('<span>').text('승').appendTo($win);
            $('<strong>').text(game.winPitcher).appendTo($win);

            $pitchers.append($win);
        }

        // 패전투수
        if (game.losePitcher) {
            const $lose = $('<p>').addClass('lose_pitcher');

            $('<span>').text('패').appendTo($lose);
            $('<strong>').text(game.losePitcher).appendTo($lose);

            $pitchers.append($lose);
        }

        // 세이브투수
        if (game.savePitcher) {
            const $save = $('<p>').addClass('save_pitcher');

            $('<span>').text('세').appendTo($save);
            $('<strong>').text(game.savePitcher).appendTo($save);

            $pitchers.append($save);
        }

        if ($pitchers.children().length) {
            $box.append($pitchers);
        }

        return $box;
    }


    // ======================================
    // 6. 다음 경기 카드 생성
    // ======================================
    function createNext(game, today) {

        const $box = $('<div>').addClass('next_box');


        // 상단 제목 + D-DAY
        const $top = $('<div>').addClass('next_top');

        $('<strong>')
            .text('NEXT GAME')
            .appendTo($top);

        $('<span>')
            .addClass('d_day')
            .text(getDday(game.date, today))
            .appendTo($top);

        $box.append($top);


        // 구단 로고
        const $teams = $('<div>').addClass('next_teams');

        $teams.append(
            createTeam(game.awayTeam, 'away', false)
        );

        $('<span>')
            .addClass('vs')
            .text('VS')
            .appendTo($teams);

        $teams.append(
            createTeam(game.homeTeam, 'home', false)
        );

        $box.append($teams);


        // 구단 이름
        const awayName =
            TEAM_INFO[game.awayTeam]?.name || game.awayTeam;

        const homeName =
            TEAM_INFO[game.homeTeam]?.name || game.homeTeam;

        $('<p>')
            .addClass('next_team_name')
            .text(awayName + ' VS ' + homeName)
            .appendTo($box);


        // 경기 날짜 및 경기장
        const $info = $('<div>').addClass('next_info');

        $('<p>')
            .addClass('next_date')
            .text(formatDate(game.date, game.startTime))
            .appendTo($info);

        $('<p>')
            .addClass('next_stadium')
            .text(game.stadium || '경기장 미정')
            .appendTo($info);

        $box.append($info);


        // 경기 일정 페이지 이동
        $('<a>')
            .addClass('next_btn')
            .attr({
                href: 'https://www.koreabaseball.com/Schedule/Schedule.aspx',
                target: '_blank',
                rel: 'noopener noreferrer'
            })
            .text('경기 일정 보기')
            .appendTo($box);

        return $box;
    }


    // ======================================
    // 7. Render API 호출
    // ======================================
    $.ajax({

        url: 'https://kbo-api.onrender.com/api/lions',
        type: 'GET',
        dataType: 'json',
        timeout: 120000,

        success: function(data) {

            const $result = $('.gamecenter .result');
            const $next = $('.gamecenter .next');

            $result.empty();
            $next.empty();


            // 최근 경기
            if (data.result) {

                $result.append(
                    createResult(data.result)
                );

            } else {

                $result.append(
                    $('<p>')
                        .addClass('empty_message')
                        .text('최근 경기 결과가 없습니다.')
                );
            }


            // 다음 경기
         if (data.next) {

            $next.append(
                createNext(data.next, data.today)
            );

        } else {

            const $empty = $('<div>').addClass('next_empty');

            // 제목
            $('<strong>')
                .text('NEXT GAME')
                .appendTo($empty);

            // 예정된 경기 없음 안내
            $('<p>')
                .text('예정된 경기가 없습니다.')
                .appendTo($empty);

            // 경기 일정 보기 버튼
            $('<a>')
                .addClass('next_btn')
                .attr({
                    href: 'https://www.koreabaseball.com/Schedule/Schedule.aspx',
                    target: '_blank',
                    rel: 'noopener noreferrer'
                })
                .text('경기 일정 보기')
                .appendTo($empty);

            $next.append($empty);
        }

        },

        error: function(xhr) {

            console.error('KBO API 오류:', xhr.responseText);

            $('.gamecenter .result')
                .html('<p class="empty_message">경기 결과를 불러올 수 없습니다.</p>');

            $('.gamecenter .next')
                .html('<p class="empty_message">경기 일정을 불러올 수 없습니다.</p>');
        }

    });

});
