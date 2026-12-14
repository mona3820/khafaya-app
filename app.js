(function () {
    'use strict';

    var app = document.getElementById('app');
    var digits = '٠١٢٣٤٥٦٧٨٩';

    function ar(value) {
        return String(value).replace(/[0-9]/g, function (d) { return digits[Number(d)]; });
    }

    function esc(text) {
        return String(text).replace(/[&<>"]/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
        });
    }

    function fallback(id) {
        return ' onerror="this.onerror=null;this.src=\'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg\'"';
    }

    function brand() {
        return '<header class="brand">' +
            '<div><div class="mark">خفايا</div><div class="tagline">الوجه الآخر للتاريخ</div></div>' +
            '<a class="brand-link" href="' + CHANNEL_URL + '" target="_blank" rel="noreferrer">القناة على يوتيوب</a>' +
            '</header>';
    }

    function nav(active) {
        return '<nav class="nav" aria-label="صفحات التطبيق">' +
            '<a href="#/"' + (active === 'home' ? ' aria-current="page"' : '') + '>الحلقات</a>' +
            '<a href="#/shorts"' + (active === 'shorts' ? ' aria-current="page"' : '') + '>شورتس</a>' +
            '</nav>';
    }

    function adSlot(kind) {
        var isBanner = kind === 'banner';
        return '<div class="ad ' + (isBanner ? 'ad-banner' : 'ad-native') + '" role="complementary" aria-label="مساحة إعلان">' +
            '<span class="ad-label">مساحة إعلان</span>' +
            '<span class="ad-size">' + (isBanner ? 'بانر ٣٢٠ في ٥٠' : 'وحدة إعلانية أصلية') + '</span>' +
            '</div>';
    }

    function episodeCard(episode) {
        return '<a class="ep" href="#/watch/' + episode.id + '">' +
            '<div class="ep-poster"><img src="' + episode.thumb + '" alt="' + esc(episode.alt) + '" loading="lazy" referrerpolicy="no-referrer"' + fallback(episode.id) + '>' +
            '<span class="ep-duration">' + ar(episode.duration) + '</span></div>' +
            '<div class="ep-meta"><span class="badge">الحلقة ' + ar(episode.number) + '</span></div>' +
            '<h3 class="ep-title">' + esc(episode.title) + '</h3>' +
            '</a>';
    }

    function shortCard(short) {
        return '<a class="short" href="#/short/' + short.id + '">' +
            '<div class="short-poster"><img src="' + short.thumb + '" alt="' + esc(short.alt) + '" loading="lazy" referrerpolicy="no-referrer"' + fallback(short.id) + '></div>' +
            '<h3 class="short-title">' + esc(short.title) + '</h3>' +
            '</a>';
    }

    function player(id, title, thumb, alt, vertical) {
        return '<div class="player' + (vertical ? ' is-vertical' : '') + '" data-id="' + id + '" data-title="' + esc(title) + '">' +
            '<img src="' + thumb + '" alt="' + esc(alt) + '" referrerpolicy="no-referrer"' + fallback(id) + '>' +
            '<button class="player-start" type="button" aria-label="شغّل ' + esc(title) + '">' +
            '<span class="play" aria-hidden="true"></span>' +
            '</button>' +
            '</div>';
    }

    function home() {
        var episodes = EPISODES.map(episodeCard).join('');
        var strip = SHORTS.map(shortCard).join('');
        return brand() + nav('home') +
            '<p class="intro">حكايات عن ملوك وملكات وأسرار حاول الزمن يمحوها. الحلقات والشورتس كلها جوه التطبيق.</p>' +
            adSlot('banner') +
            '<section class="section"><div class="section-head"><h2 class="h2">الحلقات</h2>' +
            '<span class="count">' + ar(EPISODES.length) + ' حلقات</span></div>' +
            '<div class="episodes">' + episodes + '</div></section>' +
            '<section class="section"><div class="section-head"><h2 class="h2">شورتس</h2>' +
            '<span class="count">' + ar(SHORTS.length) + ' شورت</span>' +
            '<a class="more" href="#/shorts">كل الشورتس</a></div>' +
            '<div class="strip">' + strip + '</div></section>' +
            '<footer class="note">الحلقات والشورتس متقرأة من قناة خفايا على يوتيوب يوم ١٤ ديسمبر ٢٠٢٦. التشغيل من مشغل يوتيوب الرسمي، ومساحات الإعلانات لسه فاضية.</footer>';
    }

    function shortsPage() {
        return brand() + nav('shorts') +
            '<div class="section-head"><h2 class="h2">كل الشورتس</h2>' +
            '<span class="count">' + ar(SHORTS.length) + ' شورت</span></div>' +
            '<div class="shorts-grid">' + SHORTS.map(shortCard).join('') + '</div>';
    }

    function watchEpisode(episode) {
        var next = null;
        for (var i = 0; i < EPISODES.length; i++) {
            if (EPISODES[i].number === episode.number + 1) { next = EPISODES[i]; break; }
        }
        if (!next) { next = EPISODES[EPISODES.length - 1]; }
        var note = episode.number === EPISODES[0].number
            ? '<p class="next-note">دي آخر حلقة نزلت، وبعدها بنرجع نبدأ من الحلقة الأولى.</p>'
            : '';
        return '<div class="watch-head"><a class="back" href="#/">كل الحلقات</a><span class="mark-sm">خفايا</span></div>' +
            player(episode.id, episode.title, episode.thumb, episode.alt, false) +
            '<div class="watch-meta"><span class="badge">الحلقة ' + ar(episode.number) + '</span>' +
            '<span class="count">' + ar(episode.duration) + '</span></div>' +
            '<h1 class="watch-title">' + esc(episode.title) + '</h1>' +
            adSlot('native') +
            '<section class="next"><div class="section-head"><h2 class="h2">الحلقة اللي بعدها</h2></div>' +
            note + episodeCard(next) + '</section>';
    }

    function watchShort(short) {
        var index = 0;
        for (var i = 0; i < SHORTS.length; i++) { if (SHORTS[i].id === short.id) { index = i; } }
        var next = SHORTS[(index + 1) % SHORTS.length];
        return '<div class="watch-head"><a class="back" href="#/shorts">كل الشورتس</a><span class="mark-sm">خفايا</span></div>' +
            player(short.id, short.title, short.thumb, short.alt, true) +
            '<h1 class="watch-title">' + esc(short.title) + '</h1>' +
            adSlot('native') +
            '<section class="next"><div class="section-head"><h2 class="h2">الشورت اللي بعده</h2></div>' +
            shortCard(next) + '</section>';
    }

    function findEpisode(id) {
        for (var i = 0; i < EPISODES.length; i++) { if (EPISODES[i].id === id) { return EPISODES[i]; } }
        return null;
    }

    function findShort(id) {
        for (var i = 0; i < SHORTS.length; i++) { if (SHORTS[i].id === id) { return SHORTS[i]; } }
        return null;
    }

    function mountPlayers() {
        var players = app.querySelectorAll('.player');
        for (var i = 0; i < players.length; i++) {
            (function (box) {
                var button = box.querySelector('.player-start');
                if (!button) { return; }
                button.addEventListener('click', function () {
                    var frame = document.createElement('iframe');
                    frame.src = 'https://www.youtube.com/embed/' + box.getAttribute('data-id') + '?autoplay=1&rel=0&playsinline=1';
                    frame.title = box.getAttribute('data-title');
                    frame.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
                    frame.setAttribute('allowfullscreen', '');
                    frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
                    box.innerHTML = '';
                    box.appendChild(frame);
                });
            })(players[i]);
        }
    }

    function render() {
        var hash = location.hash.replace(/^#/, '') || '/';
        var watchMatch = hash.match(/^\/watch\/([A-Za-z0-9_-]+)/);
        var shortMatch = hash.match(/^\/short\/([A-Za-z0-9_-]+)/);
        var html;

        if (watchMatch && findEpisode(watchMatch[1])) {
            html = watchEpisode(findEpisode(watchMatch[1]));
        } else if (shortMatch && findShort(shortMatch[1])) {
            html = watchShort(findShort(shortMatch[1]));
        } else if (/^\/shorts\/?$/.test(hash)) {
            html = shortsPage();
        } else {
            html = home();
        }

        app.innerHTML = html;
        mountPlayers();
        window.scrollTo(0, 0);
    }

    window.addEventListener('hashchange', render);
    render();

    if ('serviceWorker' in navigator && location.protocol === 'https:') {
        window.addEventListener('load', function () {
            navigator.serviceWorker.register('sw.js').catch(function () {});
        });
    }
})();
