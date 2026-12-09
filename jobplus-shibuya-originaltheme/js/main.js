jQuery(document).ready(function($){
    // AOSの初期化 これせんとうごかねぇ
    AOS.init();

    // メディアのブレイクポイント
    const BREAK_POINT_SP_MAX = 600;
    const BREAK_POINT_TB_MIN = 601; 
    const BREAK_POINT_TB_MAX = 1024;

    // トップへ戻るボタン
    const $ttb = $('.c-to-top-btn');

    // ハンバーガーボタン
    const $hamburger_btn = $('#hamburger-btn');
    const $nav = $('nav');
    const isMenuOpen = 'isOpen';
    
    // スクロールメニュー表示
    const $fixed_menu = $('.c-fixed-menu');
    const isFixed = "fixed";

    /*=================================================
    トップへ戻るボタン
    ===================================================*/
    $ttb.hide();
    $fixed_menu.hide();

    // 規定値以上スクロールでボタン表示
    $(window).scroll(function(){
        if(window.innerWidth >= BREAK_POINT_TB_MAX){ //PC画面の場合のみ処理
            if($(this).scrollTop() > 700){
                $ttb.fadeIn();
            }else{
                $ttb.fadeOut();
            }

            // ＃headerのfixed
            if($(this).scrollTop() > 400){
                $fixed_menu.fadeIn();
                $(".site-menu-fixed").addClass(isFixed);
            }else{
                $fixed_menu.fadeOut();
                $(".site-menu-fixed").removeClass(isFixed);
            }
        }
    })

    // #to-top-btnクリック時のイベント
    $ttb.click(function () {
        $('body,html').animate({scrollTop: 0}, 600, "swing");
        return false;
    })

    /*=================================================
    スムーススクロール
    ===================================================*/
    const serviceButtonSelector = '.p-mainvisual__buttons .c-service-button';
    const anchoredCtaSelector = '.p-mainvisual__bubble-link, ' + serviceButtonSelector;

    // 補正対象のCTAを除き、既存ナビのスクロール処理を維持する。
    $('a[href^="#"]').not(anchoredCtaSelector).click(function(event){
        event.preventDefault(); // デフォルトの動作（ページジャンプ）を防ぐ

        let href = $(this).attr("href");
        let target = $(href == "#" || href == "" ? 'html' : href);
        let position = target.offset().top;
        $("html, body").animate({scrollTop:position}, 600, "swing");
    })

    // 吹き出しと3サービスのCTAでURLとキーボードフォーカスを維持する。
    $(anchoredCtaSelector).on('click', function(event){
        if (event.isDefaultPrevented() || event.ctrlKey || event.metaKey ||
            event.shiftKey || event.altKey || event.button > 0) return;

        const hash = this.hash;
        const target = document.getElementById(hash.slice(1));
        if (!target) return;

        event.preventDefault();
        if (window.location.hash !== hash) window.history.pushState(null, '', hash);
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const behavior = reduceMotion ? 'instant' : 'smooth';

        if (this.matches(serviceButtonSelector)) {
            // AOSの親要素が移動中でも、変形を含まないレイアウト上の座標へ移動する。
            let top = target.offsetTop;
            for (let parent = target.offsetParent; parent; parent = parent.offsetParent) {
                top += parent.offsetTop + parent.clientTop;
            }
            const margin = parseFloat(getComputedStyle(target).scrollMarginTop);
            $('html, body').stop(true);
            window.scrollTo({ top: top - margin, behavior });
            return;
        }

        target.scrollIntoView({ behavior });
    });

    /*=================================================
    ハンバーガーメニュー on-off スマホ用
    ===================================================*/
    $($hamburger_btn).on('click', function(){
        hamburger();
    })

    $('nav a').on('click', function(){
        hamburger();
    })

    // ESCキーで閉じる
    $(document).on('keydown', function(event) {
        console.log(event.key);
        if (event.key === "Escape") {
            if ($hamburger_btn.hasClass(isMenuOpen)) {
                hamburger(); // すでに開いてるときだけ閉じる
            }
        }
    });

    // ハンバーガーmethod
    function hamburger(){
        $hamburger_btn.toggleClass(isMenuOpen);
            if($hamburger_btn.hasClass(isMenuOpen)){
                $($nav).addClass(isMenuOpen);
            } else {
                $($nav).removeClass(isMenuOpen);
    }}

    /*=================================================
    コンタクトフォーム7のフォーム送信成功後にサンクスページに飛ばす
    ===================================================*/
    $(document).on('wpcf7mailsent', function(event) {
        window.location.href = "/thanks";
    });
})