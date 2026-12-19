$(function () {
    $(".categorybox li.A").click(function () {
        $(".diary").fadeIn(500);
        $(".pointer1").css("background-color", "#AA0000");
        $(".pointer2").css("background-color", "#555555");
        $(".pointer3").css("background-color", "#555555");
        $(".pointer4").css("background-color", "#555555");
    });
});

$(function () {
    $(".category li.P").click(function () {
        $(".diary.puzzle").fadeIn(500);
        $(".diary.blog").fadeOut(500);
        $(".diary.etc").fadeOut(500);
        $(".pointer1").css("background-color", "#555555");
        $(".pointer2").css("background-color", "#153db4");
        $(".pointer3").css("background-color", "#555555");
        $(".pointer4").css("background-color", "#555555");
    });
});

$(function () {
    $(".category li.B").click(function () {
        $(".diary.puzzle").fadeOut(500);
        $(".diary.blog").fadeIn(500);
        $(".diary.etc").fadeOut(500);
        $(".pointer1").css("background-color", "#555555");
        $(".pointer2").css("background-color", "#555555");
        $(".pointer3").css("background-color", "#990099");
        $(".pointer4").css("background-color", "#555555");
    });
});

$(function () {
    $(".category li.E").click(function () {
        $(".diary.puzzle").fadeOut(500);
        $(".diary.blog").fadeOut(500);
        $(".diary.etc").fadeIn(500);
        $(".pointer1").css("background-color", "#555555");
        $(".pointer2").css("background-color", "#555555");
        $(".pointer3").css("background-color", "#555555");
        $(".pointer4").css("background-color", "#185518");
    });
});

$(function () {
    $(".order").click(function () {
        $(".order").toggleClass('ordernew')
        $(".diarybox").toggleClass('ordernew')
        $(".pointer0").toggleClass('ordernew')
    });
});

$(function () {
    $(".deadend").click(function () {
        alert("リンクが無効か、変更された可能性があります。他のアクセス方法を試してください");
    });
});

$(function () {
    $(".blocked").click(function () {
        alert("広告がブロックされました");
    });
});


// // 値が変更されたときに処理を実行
// $(".search-input").on('change', function () {
//     // 選択された値を取得
//     var selectedVal = $("search-input").val();
// });

$(function () {
    $('.search button').click(function () {
        var $keyword = $('#search').val();
        $('.append').remove();
        $('.light').remove();
        $(".result").fadeIn(100);
        // 「サンプル」を検索でリンクを表示
        if ($keyword.toUpperCase() == 'FJNP001054') {
            $(".result a").attr('href', 'newspaper1.html');
            $(".result a p").text('切り抜き記事-0318');
            $(".result").append('<a href="newspaper1.html" class="append"><p>遺留品リスト</p></a>');
            $(".result a").fadeIn(0);
            $(".result .none").fadeOut(0);
        }

        else if ($keyword == 'かなみ') {
            $(".result a").attr('href', 'k-profile.html');
            $(".result a p").text('かなみ｜プロフィール');

            $(".result a").fadeIn(0);
            $(".result .none").fadeOut(0);
        }

        else if ($keyword == '星野二曹') {
            $(".result a").attr('href', 'hosino-profile.html');
            $(".result a p").text('星野二曹｜プロフィール');
            $(".result a").fadeIn(0);
            $(".result .none").fadeOut(0);
        }

        else if ($keyword.toLowerCase() == 'qandam' || $keyword.toLowerCase() == 'qandam謎解きコンテスト') {
            $(".result a").attr('href', 'qandam.html');
            $(".result a p").text('謎解きコンテスト結果発表');
            $(".result a").fadeIn(0);
            $(".result .none").fadeOut(0);
        }

        else if ($keyword == '双子島') {
            $(".result a").attr('href', 'q-interview.html');
            $(".result a p").text('受賞者メッセージ');
            $(".result a").fadeIn(0);
            $(".result .none").fadeOut(0);
        }

        else if ($keyword == '吊り橋のパズル') {
            $(".result a").attr('href', 'c-bell.html');
            $(".result a").attr('target', "_blank");
            $(".result a p").text('チャット履歴');
            $(".result a").fadeIn(0);
            $(".result .none").fadeOut(0);
        }

        // else if ($keyword == 'どうしよう、ここ') {
        //     $(".result a").attr('href', 'mail-re.html');
        //     $(".result a p").text('返信履歴');
        //     $(".result a").fadeIn(0);
        //     $(".result .none").fadeOut(0);
        // }

        else if ($keyword == 'コンテスト結果に関するご相談') {
            $(".result a").attr('href', 'mail-bell.html');
            $(".result a p").text('メール履歴');
            $(".result a").fadeIn(0);
            $(".result .none").fadeOut(0);
        }


        else if ($keyword == '木の花の開く頃に') {
            $(".result a").attr('href', 'fax.html');
            $(".result a p").text('広報誌記事');
            $(".result a").fadeIn(0);
            $(".result .none").fadeOut(0);
        }

        else if ($keyword == '富士河口湖' || $keyword == '富士河口湖町') {
            $(".result a").attr('href', 'newspaper0315.html');
            $(".result a p").text('新聞切り抜き-0315');
            $(".result").append('<a href="map.html" class="append"><p>スクリーンショット</p></a>');

            $(".result a").fadeIn(0);
            $(".result .none").fadeOut(0);
        }

        else if ($keyword.replace(/\s+/g, "") == '観光ホテル不死身') {
            $(".result a").attr('href', 'reservation.html');
            $(".result a p").text('予約票');
            $(".result a").fadeIn(0);
            $(".result .none").fadeOut(0);
        }

        else if ($keyword == '桐嶋孝司') {
            $(".result a").attr('href', 'c-sosuke.html');
            $(".result a p").text('チャット履歴');
            $(".result a").attr('target', "_blank");
            $(".result").append('<a href="mail-newpic.html" class="append"><p>お申込み確認メール</p></a>');
            $(".result a").fadeIn(0);
            $(".result .none").fadeOut(0);
        }

        else if ($keyword == 'モルヒネ') {
            $(".result a").attr('href', 'morphine.html');
            $(".result a p").text('患者のみなさまへ');
            $(".result a").fadeIn(0);
            $(".result .none").fadeOut(0);
        }

        else if ($keyword == 'コーポ涼秋荘') {
            $(".result a").attr('href', 'shinpou.html');
            $(".result a p").text('京洛新報Web');
            $(".result").append('<a href="truth.html" class="append"><p>週刊真相　読者投稿</p></a>');
            $(".result a").fadeIn(0);
            $(".result .none").fadeOut(0);
        }

        else if ($keyword == '#週刊真相' || $keyword == '＃週刊真相') {
            $(".result a").attr('href', 'timeline.html');
            $(".result a p").text('#週刊真相 のツイートまとめ');
            $(".result a").fadeIn(0);
            $(".result .none").fadeOut(0);
        }

        else if ($keyword == '金見荘助') {
            $(".result a").attr('href', 'obituary.html');
            $(".result a p").text('新聞記事');
            $(".result a").fadeIn(0);
            $(".result .none").fadeOut(0);
        }

        else if ($keyword == 'たびだち' || $keyword == '公営火葬場たびだち') {
            $(".result a").attr('href', 'pamflet.html');
            $(".result a p").text('たびだち　パンフレット');
            $(".result").append('<a href="caution.html" class="append"><p>スタッフの皆さまへ</p></a>');
            $(".result a").fadeIn(0);
            $(".result .none").fadeOut(0);
        }

        else if ($keyword == '牧野径子') {
            $(".result a").attr('href', 'hearing.html');
            $(".result a p").text('ヒアリング内容');
            $(".result a").fadeIn(0);
            $(".result .none").fadeOut(0);
        }

        else if ($keyword.toUpperCase() == 'LICHT') {
            $(".result").append('<p class="light">光</p>');
            $(".result a").fadeOut(0);
            $(".result .none").fadeOut(0);
        }

        else {
            $(".result a").fadeOut(0);
            $(".result .none").fadeIn(0);
        }

    });
});

$(function () {
    $(".enter").click(function () {
        $(".overlay").toggle(500)
    });
});

$(function () {
    $(".enter-h").click(function () {
        $(".overlay").toggle(500)
    });
});


$(function () {
    $('.overlayback').click(function (e) {
        $('.overlay').fadeOut(500);
        $(".overlay2").fadeOut(500)
        $(".overlaybox p").text('管理者パスワードを入力してください');
        // $('.overlayback').fadeOut(500);
        // $('.overlaybox').fadeOut(500);
    });
});

$(function () {
    $(".login").click(function () {
        $(".c-overlay").toggle(500);
    })
});

$(function () {
    $('.c-overlayback').click(function (e) {
        $('.c-overlay').toggle(500);
        // $('.overlayback').fadeOut(500);
        // $('.overlaybox').fadeOut(500);
    });
});

$(function () {
    $(document).click(function (e) {
        if (!$(e.target).closest('.search').length) {
            $('.result').fadeOut(100);
        }
    });
});

$(function () {
    $("a.last-q").click(function () {
        $(".overlay2").toggle(500)
    });
});

$(function () {
    $('.c-overlaybox button').click(function () {
        var $keyword = $('#c-pass').val();

        // 「Answer」を入力でリンクに遷移
        if ($keyword === 'LIAR') {
            alert("このユーザーは既にログイン済みです");
        }

        else {
            alert("パスワードが違います");
        }

    });
});

$(function () {
    $('.overlaybox button').click(function () {
        var $keyword = $('#pass').val();

        // 「Answer」を入力でリンクに遷移
        if ($keyword === 'LIAR') {
            window.location.href = 'userpage.html';
        }

        else {
            alert("パスワードが違います");
        }

    });
});

$(function () {
    $('.overlaybox2 button').click(function () {
        var $keyword = $('#culprit').val();

        // 「Answer」を入力でリンクに遷移
        if ($keyword === '桐嶋孝司') {
            window.location.href = 'end.html';
        }

        else if ($keyword.replace(/\s+/g, "") == "パズル作家グループK") {
            window.location.href = 'c-2.html';
        }

        else {
            alert("答えが違います");
        }

    });
});

$(function () {
    $('.overlaybox-h button').click(function () {
        var $keyword = $('#pass').val();

        // 「Answer」を入力でリンクに遷移
        if ($keyword === '知能指数') {
            window.location.href = 'iq.html';
        }

        else {
            $("p.locked-h").text('パスワードが違います');
        }

    });
});

$(function () {
    $('.finalanswer button').click(function () {
        window.location.href = 'void.html';
        alert("解答を送信しました。チャットを終了します。");
    });
});


$(function () {
    $(window).on("scroll", function () {
        // 一番上（位置0）より上のスクロールや微小な動きを除外
        //   if (currentPos <= 0) {
        //     $('.top').removeClass('show');
        //     return;
        // }
        if (0 < $(this).scrollTop()) {

            $(".top").addClass('show');

        }

        // else {

        //     $(".top").removeClass('show');

        // }

    })
});


// 各解答欄


$(function () {
    $('.q1 button').click(function () {
        var $keyword = $('#answer1').val();

        // 「Answer」を入力でリンクに遷移
        if ($keyword === 'シマネ') {
            window.location.href = 'shimane.html';
        }

        else if ($keyword === 'ハワイ'&& localStorage.getItem(KEY8)) {
            window.location.href = 'hawaii.html';
        }

        else {
            alert("答えが違います");
        }

    });
});

$(function () {
    $('.q2 button').click(function () {
        var $keyword = $('#answer2').val();

        // 「Answer」を入力でリンクに遷移
        if ($keyword === 'マホロバ') {
            window.location.href = 'mahoroba.html';
        }

        else if ($keyword === 'PROOF'&& localStorage.getItem(KEY8)) {
            window.location.href = 'proof.html';
        }

        else {
            alert("答えが違います");
        }

    });
});

$(function () {
    $('.q3 button').click(function () {
        var $keyword = $('#answer3').val();

        // 「Answer」を入力でリンクに遷移
        if ($keyword === '福岡') {
            window.location.href = 'fukuoka.html';
        }

        else if ($keyword === '北海道'&& localStorage.getItem(KEY8)) {
            window.location.href = 'hokkaido.html';
        }

        else {
            alert("答えが違います");
        }

    });
});

$(function () {
    $('.q4 button').click(function () {
        var $keyword = $('#answer4').val();
        function toHiragana(str) {
            return str.replace(/[\u30a1-\u30f6]/g, (ch) =>
                String.fromCharCode(ch.charCodeAt(0) - 0x60)
            );
        }

        // 「Answer」を入力でリンクに遷移
        if (toHiragana($keyword) === 'まーかー') {
            window.location.href = 'marker.html';
        }

        else if (toHiragana($keyword) === 'さいかい'&& localStorage.getItem(KEY8)) {
            window.location.href = 'saikai.html';
        }

        else {
            alert("答えが違います");
        }

    });
});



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

        else {
            alert("答えが違います");
        }

    });
});
$(function () {
    $('.q6 button').click(function () {
        var $keyword = $('#answer6').val();

        // 「Answer」を入力でリンクに遷移
        if ($keyword === 'つきみ') {
            window.location.href = 'tsukimi.html';
        }

        else if ($keyword === 'つづみ'&& localStorage.getItem(KEY8)) {
            window.location.href = 'tsudumi.html';
        }

        else {
            alert("答えが違います");
        }

    });
});


// Q7用、リロード検知

document.addEventListener('DOMContentLoaded', function () {
    var perfEntries = performance.getEntriesByType("navigation");
    perfEntries.forEach(function (pe) {
        if (pe.type === 'reload') {
            // 再読み込みだった場合の処理
            $('.q71 img').attr('src', 'images/q7-1a1.jpg');
            $('.q72 img').attr('src', 'images/q7-1a2.jpg');
            $('.q73 img').attr('src', 'images/q7-1a3.jpg');
            $('.credit7').fadeOut(0);

        } else if (pe.type === 'navigate') {
            // リンクやURL直接入力などでページが読み込まれた場合の処理
        } else if (pe.type === 'back_forward') {
            // ブラウザの戻る、進むボタンによってページが読み込まれた場合の処理
        } else if (pe.type === 'prerender') {
            // rel="prerender"を使って事前にページが読み込まれた場合の処理
        }
    });
});

$(function () {
    $('.q7 button').click(function () {
        var $keyword = $('#answer7').val();

        // 「Answer」を入力でリンクに遷移
        if ($keyword === 'CHAIR') {
            window.location.href = 'chair.html';
        }

        else if ($keyword === 'ARMCHAIR'&& localStorage.getItem(KEY8)) {
            window.location.href = 'armchair.html';
        }

        else {
            alert("答えが違います");
        }

    });
});

$(function () {
    $('.q8 button').click(function () {
        var $keyword = $('#answer8').val();

        // 「Answer」を入力でリンクに遷移
        if ($keyword === '火村') {
            window.location.href = 'himura.html';
        }

        else if ($keyword === '金見'&& localStorage.getItem(KEY8)) {
            window.location.href = 'kanami.html';
        }

        else if ($keyword === '桐嶋') {
            alert('彼は本当に死んでいますか？');
        }

        else {
            alert("答えが違います");
        }

    });
});

// Q9用、放置検知

// 1分間（60,000ミリ秒）
const IDLE_TIMEOUT = 30000;
let idleTimer = null;

// 放置されたときに実行する処理
function onIdle() {
    $('.timer img').attr('src', 'images/q9b.jpg');
    $('.visible-a').fadeIn(200);
    $('.visible-b').fadeOut(0);
}

// タイマーをリセットする関数
function resetIdleTimer() {
    // 既存のタイマーがあればクリア
    if (idleTimer) {
        clearTimeout(idleTimer);
    }
    // 新しいタイマーを設定
    idleTimer = setTimeout(onIdle, IDLE_TIMEOUT);
}

// 監視する操作イベントの一覧
const activityEvents = [
    'mousedown', // マウスクリック
    'mousemove', // マウス移動
    'keypress',  // キーボード入力
    'scroll',    // スクロール
    'touchstart' // スマホでのタップ
];

// 各イベントにリスナーを登録
activityEvents.forEach(eventType => {
    window.addEventListener(eventType, resetIdleTimer, { passive: true });
});

// 初回読み込み時にタイマーを開始
resetIdleTimer();

$(function () {
    $('.q9 button').click(function () {
        var $keyword = $('#answer9').val();

        // 「Answer」を入力でリンクに遷移
        if ($keyword === 'DISCOVER') {
            window.location.href = 'discover.html';
        }

        else if ($keyword === 'DECIPHER'&& localStorage.getItem(KEY8)) {
            window.location.href = 'decipher.html';
        }

        else {
            alert("答えが違います");
        }

    });
});

// $(function () {
//     $(".light").click(function () {
//         $('.spothidden').css("opacity", 0);
//         $('.dashboard img').css("opacity", 1);
//     });
// });

$(document).on('click', '.light', function () {
    // 処理
    $('.spothidden').css("opacity", 0);
    $('.dashboard img').css("opacity", 1);
});

// Password表示

"use strict";
const spot = document.querySelector(".spotlight");

document.addEventListener("mousemove", (event) => {
    // .spotlight 要素の画面上の位置を取得
    const rect = spot.getBoundingClientRect();

    // マウス位置から要素の左上位置を引き算する
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    spot.style.setProperty("--x", `${x}px`);
    spot.style.setProperty("--y", `${y}px`);
});

$(function () {
    $(".endbox .end-small").click(function () {
        $(".endbox .end-small").toggle(0);
        $(".endbox .end-big").delay(500).toggle(500);
    })
});

$(function () {
    $(".endbox .end-big").click(function () {
        $(".endbox .end-big").toggle(0);
        $(".endbox .end-small").delay(500).toggle(500);
    })
});


// ここからチャット欄

$(function () {
    $(".inview").on("inview", function (event, isInView) {
        if (isInView) {
            $(this).stop().addClass("is-show");
        }
    });
});

function noscroll(e) {
    e.preventDefault();
}

$(function () {
    $(".lock").on("inview", function (event, isInView) {
        if (isInView) {
            document.addEventListener('touchmove', noscroll, { passive: false });
            document.addEventListener('wheel', noscroll, { passive: false });
        }
    });
});

// チャット1

const KEY1 = "visited_1";

// function applyOpacity() {
//     const target1 = document.getElementById("select1");
//     if (target1 && localStorage.getItem(KEY1) === "true") {
//         target1.classList.add("show");
//     }
// }

window.addEventListener("DOMContentLoaded", () => {
    const isCheckpoint = window.location.pathname.endsWith("/index.html");

    if (isCheckpoint && !localStorage.getItem(KEY1)) {
        localStorage.setItem(KEY1, "true");
        alert("ようこそ、Kのパズル資料館へ。\n引き続き、私の謎をお楽しみください。\n\n彼の死を無駄にしないためにも、ね？");
    }

    // ページ読み込み時にすでに保存されていれば反映
    applyOpacity();
});

// 別タブ・別ウィンドウで localStorage が更新された瞬間に反映
window.addEventListener("storage", (event) => {
    if (event.key === KEY1 && event.newValue === "true") {
        applyOpacity();
    }
});


// チャット2

const KEY2 = "visited_2";

function applyOpacity2() {
    const target2 = document.getElementById("select2");
    if (target2 && localStorage.getItem(KEY2) === "true") {
        target2.classList.add("show");
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const isCheckpoint2 = window.location.pathname.endsWith("/discover.html");

    if (isCheckpoint2 && !localStorage.getItem(KEY2)) {
        localStorage.setItem(KEY2, "true");
        alert("チャット2が更新されました");
    }

    // ページ読み込み時にすでに保存されていれば反映
    applyOpacity2();
});

// 別タブ・別ウィンドウで localStorage が更新された瞬間に反映
window.addEventListener("storage", (event) => {
    if (event.key === KEY2 && event.newValue === "true") {
        applyOpacity2();
    }
});

// チャット3

const KEY3 = "visited_3";

function applyOpacity3() {
    const target3 = document.getElementById("select3");
    if (target3 && localStorage.getItem(KEY3) === "true") {
        target3.classList.add("show");
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const isCheckpoint3 = window.location.pathname.endsWith("/hosino-profile.html");

    if (isCheckpoint3 && !localStorage.getItem(KEY3)) {
        localStorage.setItem(KEY3, "true");
        alert("チャット3が更新されました");
    }

    // ページ読み込み時にすでに保存されていれば反映
    applyOpacity3();
});

// 別タブ・別ウィンドウで localStorage が更新された瞬間に反映
window.addEventListener("storage", (event) => {
    if (event.key === KEY3 && event.newValue === "true") {
        applyOpacity3();
    }
});

// チャット4

const KEY4 = "visited_4";

function applyOpacity4() {
    const target4 = document.getElementById("select4");
    if (target4 && localStorage.getItem(KEY4) === "true") {
        target4.classList.add("show");
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const isCheckpoint4 = window.location.pathname.endsWith("/blog-hosino.html");

    if (isCheckpoint4 && !localStorage.getItem(KEY4)) {
        localStorage.setItem(KEY4, "true");
        alert("チャット4が更新されました");
    }

    // ページ読み込み時にすでに保存されていれば反映
    applyOpacity4();
});

// 別タブ・別ウィンドウで localStorage が更新された瞬間に反映
window.addEventListener("storage", (event) => {
    if (event.key === KEY4 && event.newValue === "true") {
        applyOpacity4();
    }
});

// チャット5

const KEY5 = "visited_5";

function applyOpacity5() {
    const target5 = document.getElementById("select5");
    if (target5 && localStorage.getItem(KEY5) === "true") {
        target5.classList.add("show");
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const isCheckpoint5 = window.location.pathname.endsWith("/iq.html");

    if (isCheckpoint5 && !localStorage.getItem(KEY5)) {
        localStorage.setItem(KEY5, "true");
        alert("チャット5が更新されました");
    }

    // ページ読み込み時にすでに保存されていれば反映
    applyOpacity5();
});

// 別タブ・別ウィンドウで localStorage が更新された瞬間に反映
window.addEventListener("storage", (event) => {
    if (event.key === KEY5 && event.newValue === "true") {
        applyOpacity5();
    }
});

// チャット6

const KEY6 = "visited_6";

function applyOpacity6() {
    const target6 = document.getElementById("select6");
    if (target6 && localStorage.getItem(KEY6) === "true") {
        target6.classList.add("show");
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const isCheckpoint6 = window.location.pathname.endsWith("/c-sosuke.html");

    if (isCheckpoint6 && !localStorage.getItem(KEY6)) {
        localStorage.setItem(KEY6, "true");
        alert("チャット6が更新されました");
    }

    // ページ読み込み時にすでに保存されていれば反映
    applyOpacity6();
});

// 別タブ・別ウィンドウで localStorage が更新された瞬間に反映
window.addEventListener("storage", (event) => {
    if (event.key === KEY6 && event.newValue === "true") {
        applyOpacity6();
    }
});

// チャット7

const KEY7 = "visited_7";

function applyOpacity7() {
    const target7 = document.getElementById("select7");
    if (target7 && localStorage.getItem(KEY7) === "true") {
        target7.classList.add("show");
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const isCheckpoint7 = window.location.pathname.endsWith("/obituary.html");

    if (isCheckpoint7 && !localStorage.getItem(KEY7)) {
        localStorage.setItem(KEY7, "true");
        alert("チャット7が更新されました");
    }

    // ページ読み込み時にすでに保存されていれば反映
    applyOpacity7();
});

// 別タブ・別ウィンドウで localStorage が更新された瞬間に反映
window.addEventListener("storage", (event) => {
    if (event.key === KEY7 && event.newValue === "true") {
        applyOpacity7();
    }
});

// チャット8

const KEY8 = "visited_8";

function applyOpacity8() {
    const target8 = document.getElementById("select8");
    if (target8 && localStorage.getItem(KEY8) === "true") {
        target8.classList.add("show");
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const isCheckpoint8 = window.location.pathname.endsWith("/hearing.html");

    if (isCheckpoint8 && !localStorage.getItem(KEY8)) {
        localStorage.setItem(KEY8, "true");
        alert("チャット8が更新されました");
    }

    // ページ読み込み時にすでに保存されていれば反映
    applyOpacity8();
});

// 別タブ・別ウィンドウで localStorage が更新された瞬間に反映
window.addEventListener("storage", (event) => {
    if (event.key === KEY8 && event.newValue === "true") {
        applyOpacity8();
    }
});

// チャット9

const KEY9 = "visited_9";

function applyOpacity9() {
    const target9 = document.getElementById("select9");
    if (target9 && localStorage.getItem(KEY9) === "true") {
        target9.classList.add("show");
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const isCheckpoint9 = window.location.pathname.endsWith("/kanami.html");

    if (isCheckpoint9 && !localStorage.getItem(KEY9)) {
        localStorage.setItem(KEY9, "true");
        alert("チャット9が更新されました");
    }

    // ページ読み込み時にすでに保存されていれば反映
    applyOpacity9();
});

// 別タブ・別ウィンドウで localStorage が更新された瞬間に反映
window.addEventListener("storage", (event) => {
    if (event.key === KEY9 && event.newValue === "true") {
        applyOpacity9();
    }
});

// チャット10

const KEY10 = "visited_10";

function applyOpacity10() {
    const target10 = document.getElementById("select10");
    if (target10 && localStorage.getItem(KEY10) === "true") {
        target10.classList.add("show");
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const isCheckpoint10 = window.location.pathname.endsWith("/end.html");

    if (isCheckpoint10 && !localStorage.getItem(KEY10)) {
        localStorage.setItem(KEY10, "true");
        alert("チャット10が更新されました");
    }

    // ページ読み込み時にすでに保存されていれば反映
    applyOpacity10();
});

// 別タブ・別ウィンドウで localStorage が更新された瞬間に反映
window.addEventListener("storage", (event) => {
    if (event.key === KEY10 && event.newValue === "true") {
        applyOpacity10();
    }
});

$(function () {
    $(".climax").click(function () {
        alert("解答編が更新されました");
        $('#selectA').addClass("show");
        window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
    })
});


$(function () {
    $("#select1").click(function () {
        $(".chatbox .thread1").fadeIn(500);
        $(".chatbox .thread2").fadeOut(500);
        $(".chatbox .thread3").fadeOut(500);
        $(".chatbox .thread4").fadeOut(500);
        $(".chatbox .thread5").fadeOut(500);
        $(".chatbox .thread6").fadeOut(500);
        $(".chatbox .thread7").fadeOut(500);
        $(".chatbox .thread8").fadeOut(500);
        $(".chatbox .thread9").fadeOut(500);
        $(".chatbox .thread10").fadeOut(500);
        $(".chatbox .threadA").fadeOut(500);
        $(".select").css("background-color", "#333333");
        $(".select:nth-child(1)").css("background-color", "#FF0000");
                document.removeEventListener('touchmove', noscroll);
        document.removeEventListener('wheel', noscroll);
    });
});

$(function () {
    $("#select2").click(function () {
        $(".chatbox .thread1").fadeOut(500);
        $(".chatbox .thread2").fadeIn(500);
        $(".chatbox .thread3").fadeOut(500);
        $(".chatbox .thread4").fadeOut(500);
        $(".chatbox .thread5").fadeOut(500);
        $(".chatbox .thread6").fadeOut(500);
        $(".chatbox .thread7").fadeOut(500);
        $(".chatbox .thread8").fadeOut(500);
        $(".chatbox .thread9").fadeOut(500);
        $(".chatbox .thread10").fadeOut(500);
        $(".chatbox .threadA").fadeOut(500);
        $(".select").css("background-color", "#333333");
        $(".select:nth-child(2)").css("background-color", "#FF0055");
                document.removeEventListener('touchmove', noscroll);
        document.removeEventListener('wheel', noscroll);
    });
});

$(function () {
    $("#select3").click(function () {
        $(".chatbox .thread1").fadeOut(500);
        $(".chatbox .thread2").fadeOut(500);
        $(".chatbox .thread3").fadeIn(500);
        $(".chatbox .thread4").fadeOut(500);
        $(".chatbox .thread5").fadeOut(500);
        $(".chatbox .thread6").fadeOut(500);
        $(".chatbox .thread7").fadeOut(500);
        $(".chatbox .thread8").fadeOut(500);
        $(".chatbox .thread9").fadeOut(500);
        $(".chatbox .thread10").fadeOut(500);
        $(".chatbox .threadA").fadeOut(500);
        $(".select").css("background-color", "#333333");
        $(".select:nth-child(3)").css("background-color", "#FF0088");
                document.removeEventListener('touchmove', noscroll);
        document.removeEventListener('wheel', noscroll);
    });
});

$(function () {
    $("#select4").click(function () {
        $(".chatbox .thread1").fadeOut(500);
        $(".chatbox .thread2").fadeOut(500);
        $(".chatbox .thread3").fadeOut(500);
        $(".chatbox .thread4").fadeIn(500);
        $(".chatbox .thread5").fadeOut(500);
        $(".chatbox .thread6").fadeOut(500);
        $(".chatbox .thread7").fadeOut(500);
        $(".chatbox .thread8").fadeOut(500);
        $(".chatbox .thread9").fadeOut(500);
        $(".chatbox .thread10").fadeOut(500);
        $(".chatbox .threadA").fadeOut(500);
        $(".select").css("background-color", "#333333");
        $(".select:nth-child(4)").css("background-color", "#FF55FF");
                document.removeEventListener('touchmove', noscroll);
        document.removeEventListener('wheel', noscroll);
    });
});

$(function () {
    $("#select5").click(function () {
        $(".chatbox .thread1").fadeOut(500);
        $(".chatbox .thread2").fadeOut(500);
        $(".chatbox .thread3").fadeOut(500);
        $(".chatbox .thread4").fadeOut(500);
        $(".chatbox .thread5").fadeIn(500);
        $(".chatbox .thread6").fadeOut(500);
        $(".chatbox .thread7").fadeOut(500);
        $(".chatbox .thread8").fadeOut(500);
        $(".chatbox .thread9").fadeOut(500);
        $(".chatbox .thread10").fadeOut(500);
        $(".chatbox .threadA").fadeOut(500);
        $(".select").css("background-color", "#333333");
        $(".select:nth-child(5)").css("background-color", "#AA00FF");
                document.removeEventListener('touchmove', noscroll);
        document.removeEventListener('wheel', noscroll);
    });
});

$(function () {
    $("#select6").click(function () {
        $(".chatbox .thread1").fadeOut(500);
        $(".chatbox .thread2").fadeOut(500);
        $(".chatbox .thread3").fadeOut(500);
        $(".chatbox .thread4").fadeOut(500);
        $(".chatbox .thread5").fadeOut(500);
        $(".chatbox .thread6").fadeIn(500);
        $(".chatbox .thread7").fadeOut(500);
        $(".chatbox .thread8").fadeOut(500);
        $(".chatbox .thread9").fadeOut(500);
        $(".chatbox .thread10").fadeOut(500);
        $(".chatbox .threadA").fadeOut(500);
        $(".select").css("background-color", "#333333");
        $(".select:nth-child(6)").css("background-color", "#8800FF");
                document.removeEventListener('touchmove', noscroll);
        document.removeEventListener('wheel', noscroll);
    });
});

$(function () {
    $("#select7").click(function () {
        $(".chatbox .thread1").fadeOut(500);
        $(".chatbox .thread2").fadeOut(500);
        $(".chatbox .thread3").fadeOut(500);
        $(".chatbox .thread4").fadeOut(500);
        $(".chatbox .thread5").fadeOut(500);
        $(".chatbox .thread6").fadeOut(500);
        $(".chatbox .thread7").fadeIn(500);
        $(".chatbox .thread8").fadeOut(500);
        $(".chatbox .thread9").fadeOut(500);
        $(".chatbox .thread10").fadeOut(500);
        $(".chatbox .threadA").fadeOut(500);
        $(".select").css("background-color", "#333333");
        $(".select:nth-child(7)").css("background-color", "#5500FF");
                document.removeEventListener('touchmove', noscroll);
        document.removeEventListener('wheel', noscroll);
    });
});

$(function () {
    $("#select8").click(function () {
        $(".chatbox .thread1").fadeOut(500);
        $(".chatbox .thread2").fadeOut(500);
        $(".chatbox .thread3").fadeOut(500);
        $(".chatbox .thread4").fadeOut(500);
        $(".chatbox .thread5").fadeOut(500);
        $(".chatbox .thread6").fadeOut(500);
        $(".chatbox .thread7").fadeOut(500);
        $(".chatbox .thread8").fadeIn(500);
        $(".chatbox .thread9").fadeOut(500);
        $(".chatbox .thread10").fadeOut(500);
        $(".chatbox .threadA").fadeOut(500);
        $(".select").css("background-color", "#333333");
        $(".select:nth-child(8)").css("background-color", "#2200FF");
                document.removeEventListener('touchmove', noscroll);
        document.removeEventListener('wheel', noscroll);
    });
});

$(function () {
    $("#select9").click(function () {
        $(".chatbox .thread1").fadeOut(500);
        $(".chatbox .thread2").fadeOut(500);
        $(".chatbox .thread3").fadeOut(500);
        $(".chatbox .thread4").fadeOut(500);
        $(".chatbox .thread5").fadeOut(500);
        $(".chatbox .thread6").fadeOut(500);
        $(".chatbox .thread7").fadeOut(500);
        $(".chatbox .thread8").fadeOut(500);
        $(".chatbox .thread9").fadeIn(500);
        $(".chatbox .thread10").fadeOut(500);
        $(".chatbox .threadA").fadeOut(500);
        $(".select").css("background-color", "#333333");
        $(".select:nth-child(9)").css("background-color", "#0000FF");
                document.removeEventListener('touchmove', noscroll);
        document.removeEventListener('wheel', noscroll);
    });
});

$(function () {
    $("#select10").click(function () {
        $(".chatbox .thread1").fadeOut(500);
        $(".chatbox .thread2").fadeOut(500);
        $(".chatbox .thread3").fadeOut(500);
        $(".chatbox .thread4").fadeOut(500);
        $(".chatbox .thread5").fadeOut(500);
        $(".chatbox .thread6").fadeOut(500);
        $(".chatbox .thread7").fadeOut(500);
        $(".chatbox .thread8").fadeOut(500);
        $(".chatbox .thread9").fadeOut(500);
        $(".chatbox .thread10").fadeIn(500);
        $(".chatbox .threadA").fadeOut(500);
        $(".select").css("background-color", "#333333");
        $(".select:nth-child(10)").css("background-color", "#0055FF");
                document.removeEventListener('touchmove', noscroll);
        document.removeEventListener('wheel', noscroll);
    });
});

$(function () {
    $("#selectA").click(function () {
        $(".chatbox .thread1").fadeOut(500);
        $(".chatbox .thread2").fadeOut(500);
        $(".chatbox .thread3").fadeOut(500);
        $(".chatbox .thread4").fadeOut(500);
        $(".chatbox .thread5").fadeOut(500);
        $(".chatbox .thread6").fadeOut(500);
        $(".chatbox .thread7").fadeOut(500);
        $(".chatbox .thread8").fadeOut(500);
        $(".chatbox .thread9").fadeOut(500);
        $(".chatbox .thread10").fadeOut(500);
        $(".chatbox .threadA").fadeIn(500);
        $(".select").css("background-color", "#333333");
        $(".select:nth-child(11)").css("background-color", "#0088FF");
    });
});


$(function () {
    $(".login").click(function () {
        $(".c-overlay").fadeIn(500);
    })
});

// $(function () {
//     $('#draggable').on('dragstart', function (e) {
//         e.preventDefault(); // ブラウザ標準のドラッグを阻止
//     });
// });

$(function () {
    $(".vote1").click(function () {
        $(".survey1").css("margin-bottom", "10px");
        $(".survey1").removeClass('lock');
        document.removeEventListener('touchmove', noscroll);
        document.removeEventListener('wheel', noscroll);
        $(".vote1.true").css("background-color", "#00ff80");
        $(".vote1.true p").prepend('○');
        $(".vote1.false").css("background-color", "#555555");
        $(".vote1.false p").prepend('×');
        $(".vote1").css('pointer-events', 'none');
    })
});

$(function () {
    $(".vote2").click(function () {
        $(".survey2").css("margin-bottom", "10px");
        $(".survey2").removeClass('lock');
        document.removeEventListener('touchmove', noscroll);
        document.removeEventListener('wheel', noscroll);
        $(".vote2.true").css("background-color", "#00ff80");
        $(".vote2.true p").prepend('○');
        $(".vote2.false").css("background-color", "#555555");
        $(".vote2.false p").prepend('×');
                $(".vote2").css('pointer-events', 'none');
    })
});

$(function () {
    $(".vote3").click(function () {
        $(".survey3").css("margin-bottom", "10px");
        $(".survey3").removeClass('lock');
        document.removeEventListener('touchmove', noscroll);
        document.removeEventListener('wheel', noscroll);
        $(".vote3.true").css("background-color", "#00ff80");
        $(".vote3.true p").prepend('○');
                $(".vote3").css('pointer-events', 'none');
    })
});

$(function () {
    $(".vote4").click(function () {
        $(".survey4").css("margin-bottom", "10px");
        $(".survey4").removeClass('lock');
        document.removeEventListener('touchmove', noscroll);
        document.removeEventListener('wheel', noscroll);
        $(".vote4.true").css("background-color", "#00ff80");
        $(".vote4.true p").prepend('○');
        $(".vote4.false").css("background-color", "#555555");
        $(".vote4.false p").prepend('×');
                $(".vote4").css('pointer-events', 'none');
    })
});


