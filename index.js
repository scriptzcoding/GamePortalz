/* =====================================================
   GamePortal - index.js (Trang Chủ)
   Hiển thị thống kê, danh mục nhanh, slider quảng cáo,
   lưới game nổi bật, ưu đãi hot và form nhận bản tin.
   ===================================================== */
GP.start(function () {
    'use strict';

    /* ----- Thống kê nhanh trên Hero ----- */
    var statTotal = document.getElementById('stat-total-games');
    var statSale = document.getElementById('stat-sale-games');
    var statFree = document.getElementById('stat-free-games');
    if (statTotal) { statTotal.textContent = GP.games.length + '+'; }
    if (statSale) {
        statSale.textContent = GP.games.filter(function (g) { return g.discount > 0; }).length;
    }
    if (statFree) {
        statFree.textContent = GP.games.filter(function (g) { return g.price === 0; }).length;
    }

    /* ----- Danh mục nhanh ----- */
    var quickCats = document.getElementById('home-quick-cats');
    if (quickCats) {
        GP.categories.forEach(function (c) {
            var count = GP.gamesByTags(c.tags).length;
            var a = document.createElement('a');
            a.className = 'quick-cat-pill';
            a.href = 'featured.html?category=' + encodeURIComponent(c.key);
            a.innerHTML =
                '<span class="quick-cat-icon" style="color:' + GP.esc(c.color) + '">' + c.icon + '</span>' +
                '<div><strong>' + GP.esc(c.shortLabel) + '</strong><span>' + count + ' tựa game</span></div>';
            quickCats.appendChild(a);
        });
    }

    /* ----- Lưới Game Nổi Bật & Ưu Đãi Hot ----- */
    var trendingGrid = document.getElementById('home-trending');
    if (trendingGrid) {
        var picks = GP.games.slice().sort(function (a, b) {
            return b.rating - a.rating;
        }).slice(0, 6);
        picks.forEach(function (g) { trendingGrid.appendChild(GP.createCard(g)); });
    }

    var dealsGrid = document.getElementById('home-deals');
    if (dealsGrid) {
        var deals = GP.games.filter(function (g) { return g.discount > 0; }).slice(0, 3);
        deals.forEach(function (g) { dealsGrid.appendChild(GP.createCard(g)); });
    }

    /* ----- Promo Slider ----- */
    var box = document.querySelector('.promo-slider');
    if (box) {
        var slides = Array.prototype.slice.call(box.querySelectorAll('.promo-slide'));
        var dots = Array.prototype.slice.call(box.querySelectorAll('.promo-dot'));
        var prevBtn = box.querySelector('.promo-prev');
        var nextBtn = box.querySelector('.promo-next');

        if (slides.length >= 2) {
            var DELAY = 5000;
            var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            var current = 0, timer = null;

            function show(i) {
                current = (i + slides.length) % slides.length;
                slides.forEach(function (s, k) {
                    var on = k === current;
                    s.classList.toggle('active', on);
                    s.setAttribute('aria-hidden', on ? 'false' : 'true');
                    s.tabIndex = on ? 0 : -1;
                });
                dots.forEach(function (d, k) {
                    d.classList.toggle('active', k === current);
                    d.setAttribute('aria-current', k === current ? 'true' : 'false');
                });
            }

            function stop() { if (timer) { clearInterval(timer); timer = null; } }
            function start() {
                stop();
                if (reduceMotion || document.hidden) { return; }
                timer = setInterval(function () { show(current + 1); }, DELAY);
            }

            dots.forEach(function (d, k) {
                d.addEventListener('click', function () { show(k); start(); });
            });
            if (prevBtn) { prevBtn.addEventListener('click', function () { show(current - 1); start(); }); }
            if (nextBtn) { nextBtn.addEventListener('click', function () { show(current + 1); start(); }); }

            box.addEventListener('keydown', function (e) {
                if (e.key === 'ArrowRight') { show(current + 1); start(); }
                else if (e.key === 'ArrowLeft') { show(current - 1); start(); }
            });

            var touchStartX = 0;
            box.addEventListener('touchstart', function (e) {
                if (e.touches && e.touches.length) { touchStartX = e.touches[0].clientX; stop(); }
            }, { passive: true });
            box.addEventListener('touchend', function (e) {
                if (!e.changedTouches || !e.changedTouches.length) { return; }
                var dx = e.changedTouches[0].clientX - touchStartX;
                if (Math.abs(dx) > 40) { show(dx < 0 ? current + 1 : current - 1); }
                start();
            }, { passive: true });

            box.addEventListener('mouseenter', stop);
            box.addEventListener('mouseleave', start);
            document.addEventListener('visibilitychange', function () {
                if (document.hidden) { stop(); } else { start(); }
            });

            show(0);
            start();
        }
    }

    /* ----- Đăng ký nhận bản tin ----- */
    var newsForm = document.getElementById('newsletter-form');
    if (newsForm) {
        newsForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var emailInput = document.getElementById('newsletter-email');
            var email = emailInput ? emailInput.value.trim().toLowerCase() : '';
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                GP.toast('Vui lòng nhập địa chỉ email hợp lệ.', 'error');
                return;
            }
            var list = GP.load(GP.KEY.newsletter, []);
            if (list.indexOf(email) === -1) {
                list.push(email);
                GP.save(GP.KEY.newsletter, list);
            }
            newsForm.reset();
            GP.toast('Đăng ký nhận tin khuyến mãi thành công!', 'success');
        });
    }

    GP.refreshStates();
});
