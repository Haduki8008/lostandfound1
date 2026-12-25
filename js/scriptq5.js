$(function () {
    $(".backimg").draggable({
        containment: "parent",
        scroll: false,
        stop: function (event, ui) {
            console.log("position:", ui.position.left, ui.position.top);
            var posX = ui.position.left;
            var posY = ui.position.top;

            if (60 < posX && posX <= 210) {
                $('img.moon').attr('src', 'images/moon_c2.jpg');
                $('.q5').removeClass('fullmoon');
                $('.q5').removeClass('newmoon');
            }
            else if (210 < posX && posX <= 310) {
                $('img.moon').attr('src', 'images/moon_h2.jpg');
                $('.q5').removeClass('fullmoon');
                $('.q5').removeClass('newmoon');
            }
            else if (310 < posX && posX <= 370) {
                $('img.moon').attr('src', 'images/moon_f.jpg');
                $('.q5').addClass('fullmoon');
                $('.q5').removeClass('newmoon');
            }
            else if (370 < posX && posX <= 470) {
                $('img.moon').attr('src', 'images/moon_h1.jpg');
                $('.q5').removeClass('fullmoon');
                $('.q5').removeClass('newmoon');
            }
            else if (470 < posX && posX <= 610) {
                $('img.moon').attr('src', 'images/moon_c1.jpg');
                $('.q5').removeClass('fullmoon');
                $('.q5').removeClass('newmoon');
            }
            else {
                $('img.moon').attr('src', 'images/moon_n.jpg');
                $('.q5').removeClass('fullmoon');
                $('.q5').addClass('newmoon');
            }
        }
    });
});

$(function () {
    $(".moving2 img").draggable({
        containment: "parent",
        scroll: false,
        stop: function (event, ui) {
            console.log("position:", ui.position.left, ui.position.top);
            var posX = ui.position.left;
            var posY = ui.position.top;

            if (300 < posX && posX <= 450) {
                $('.moonshadow').css({ position: 'absolute', left: '-80px' });
                $('.q5').removeClass('eclipse');
            }
            else if (450 < posX && posX <= 520) {
                $('.moonshadow').css({ position: 'absolute', left: '0px' });
                $('.q5').addClass('eclipse');
            }
            else {
                $('.moonshadow').css({ position: 'absolute', left: '-160px' });
                $('.q5').removeClass('eclipse');
            }
        }
    });
});

$(function () {
    $('.q5 button').click(function () {
        var $keyword = $('#answer5').val();

        // 「Answer」を入力でリンクに遷移
        if ($keyword.toUpperCase() === 'NEWMOON' && $('.q5').hasClass('newmoon')) {
            window.location.href = 'newmoon.html';
        }

        else if ($keyword.toUpperCase() === 'ECLIPSE' && $('.q5').hasClass('fullmoon') && $('.q5').hasClass('eclipse')&& localStorage.getItem(KEY8)) {
            window.location.href = 'eclipse.html';
        }

                   else if ($keyword.toUpperCase() === 'NEWMOON') {
            alert("問題と答えが一致しません");
        }
                    else if ($keyword.toUpperCase() === 'ECLIPSE'&& localStorage.getItem(KEY8)) {
            alert("問題と答えが一致しません");
        }
                                            else if ($keyword.toUpperCase() === 'ECLIPSE'&& !localStorage.getItem(KEY8)) {
            alert("もっと単純に考えましょう");
        }

        else {
            alert("答えが違います");
        }

    });
});
