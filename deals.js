/* =====================================================
   GamePortal - deals.js (Ưu Đãi & Mã Giảm Giá)
   Đồng hồ đếm ngược Flash Sale, Kho mã Coupon bấm 1 chạm,
   danh sách game giảm giá và game miễn phí.
   ===================================================== */
GP.start(function () {
    'use strict';

    /* ----- Đồng hồ đếm ngược Flash Sale ----- */
    var hEl = document.getElementById('cd-hours');
    var mEl = document.getElementById('cd-mins');
    var sEl = document.getElementById('cd-secs');

    function pad(n) { return n < 10 ? '0' + n : String(n); }
    var targetEnd = new Date();
    targetEnd.setHours(23, 59, 59, 999);

    function tickCountdown() {
        var diff = Math.max(0, Math.floor((targetEnd.getTime() - Date.now()) / 1000));
        var h = Math.floor(diff / 3600);
        var m = Math.floor((diff % 3600) / 60);
        var s = diff % 60;
        if (hEl) { hEl.textContent = pad(h); }
        if (mEl) { mEl.textContent = pad(m); }
        if (sEl) { sEl.textContent = pad(s); }
    }
    tickCountdown();
    setInterval(tickCountdown, 1000);

    /* ----- Kho Mã Giảm Giá ----- */
    var couponVault = document.getElementById('coupon-vault');
    if (couponVault) {
        Object.keys(GP.coupons).forEach(function (key) {
            var c = GP.coupons[key];
            var card = document.createElement('div');
            card.className = 'coupon-card';
            card.innerHTML =
                '<span class="coupon-card-code">' + GP.esc(c.code) + ' · -' + Math.round(c.rate * 100) + '%</span>' +
                '<h3>' + GP.esc(c.title) + '</h3>' +
                '<p style="color:var(--text-muted);font-size:13.5px;">' + GP.esc(c.desc) + '</p>' +
                '<div class="coupon-card-actions">' +
                    '<button type="button" class="btn-outline js-copy-coupon">Sao Chép</button>' +
                    '<button type="button" class="btn-buy-sm js-apply-coupon">Áp Dụng Vào Giỏ</button>' +
                '</div>';

            card.querySelector('.js-copy-coupon').addEventListener('click', function () {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(c.code);
                }
                GP.toast('Đã sao chép mã ' + c.code + '!', 'success');
            });

            card.querySelector('.js-apply-coupon').addEventListener('click', function () {
                GP.setCoupon(c.code);
                GP.toast('Đã chọn mã ' + c.code + ' cho giỏ hàng!', 'success');
                GP.openDrawer('cart');
            });

            couponVault.appendChild(card);
        });
    }

    /* ----- Game Đang Giảm Giá & Game Miễn Phí ----- */
    var saleGrid = document.getElementById('deals-sale-grid');
    if (saleGrid) {
        GP.games.filter(function (g) { return g.discount > 0; })
            .sort(function (a, b) { return b.discount - a.discount; })
            .forEach(function (g) { saleGrid.appendChild(GP.createCard(g)); });
    }

    var freeGrid = document.getElementById('deals-free-grid');
    if (freeGrid) {
        GP.games.filter(function (g) { return g.price === 0; })
            .forEach(function (g) { freeGrid.appendChild(GP.createCard(g)); });
    }

    GP.refreshStates();
});
