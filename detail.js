/* =====================================================
   GamePortal - detail.js (Trang Chi Tiết Game Động)
   Render đầy đủ thông tin game từ ?id=<id>:
   Hero, Tabs (Tổng quan / Cấu hình / Đánh giá cộng đồng),
   Gallery Lightbox, Hộp mua hàng và Game liên quan.
   ===================================================== */
GP.start(function () {
    'use strict';

    var params = new URLSearchParams(location.search);
    var id = params.get('id') || 'neon-cyberpunk-2088';
    var game = GP.byId(id) || GP.games[0];
    if (!game) { return; }

    document.title = 'GamePortal - ' + game.name;

    /* ----- Hero Banner ----- */
    var hero = document.getElementById('detail-hero');
    if (hero) {
        hero.style.backgroundImage = "url('" + game.heroImage + "')";
        hero.innerHTML =
            '<div class="game-hero-content">' +
                '<div class="game-hero-meta">' +
                    '<span class="tag">' + GP.esc(game.tag) + '</span>' +
                    '<span class="badge-pill" style="background:rgba(245,158,11,0.2);color:#fbbf24;border:1px solid rgba(245,158,11,0.4);">★ ' + GP.getAverageRating(game) + ' (' + game.reviewCount + ' đánh giá)</span>' +
                    (game.discount > 0 ? '<span class="badge-pill badge-discount">Giảm ' + game.discount + '%</span>' : '') +
                '</div>' +
                '<h1>' + GP.esc(game.name) + '</h1>' +
                '<p>' + GP.esc(game.tagline) + '</p>' +
            '</div>';
    }

    /* ----- Nội dung chính ----- */
    var mainCol = document.getElementById('detail-main-col');
    if (mainCol) {
        var featuresHtml = (game.features || []).map(function (f) {
            return '<li>' + GP.esc(f) + '</li>';
        }).join('');

        var shotsHtml = (game.screenshots || []).map(function (src, i) {
            return '<img src="' + GP.esc(src) + '" alt="' + GP.esc(game.name) + ' - hình ' + (i + 1) + '" loading="lazy">';
        }).join('');

        function renderSpecsTable(s) {
            return '<ul class="specs-list">' +
                '<li><span>Hệ điều hành</span><span>' + GP.esc(s.os) + '</span></li>' +
                '<li><span>CPU</span><span>' + GP.esc(s.cpu) + '</span></li>' +
                '<li><span>RAM</span><span>' + GP.esc(s.ram) + '</span></li>' +
                '<li><span>Đồ họa (GPU)</span><span>' + GP.esc(s.gpu) + '</span></li>' +
                '<li><span>Lưu trữ</span><span>' + GP.esc(s.storage) + '</span></li>' +
            '</ul>';
        }

        mainCol.innerHTML =
            '<a href="featured.html" class="back-link">&larr; Quay lại Cửa Hàng Game</a>' +
            '<div class="detail-tabs">' +
                '<button type="button" class="chip active" data-dtab="overview">📖 Tổng Quan & Hình Ảnh</button>' +
                '<button type="button" class="chip" data-dtab="specs">💻 Cấu Hình Hệ Thống</button>' +
                '<button type="button" class="chip" data-dtab="reviews">⭐ Đánh Giá (<span id="rev-count-tab">' + GP.getReviews(game.id).length + '</span>)</button>' +
            '</div>' +
            '<section class="detail-panel active" id="dpanel-overview">' +
                '<h2>Giới Thiệu Trò Chơi</h2>' +
                '<p>' + GP.esc(game.description) + '</p>' +
                '<h2>Tính Năng Nổi Bật</h2>' +
                '<ul class="feature-list">' + featuresHtml + '</ul>' +
                '<h2>Hình Ảnh Trong Game <small style="font-size:13px;color:var(--text-muted);font-weight:500;">(Bấm vào ảnh để phóng to)</small></h2>' +
                '<div class="gallery">' + shotsHtml + '</div>' +
            '</section>' +
            '<section class="detail-panel" id="dpanel-specs">' +
                '<div class="specs-grid">' +
                    '<div class="specs-card"><h3>Cấu Hình Tối Thiểu</h3>' + renderSpecsTable(game.minSpecs) + '</div>' +
                    '<div class="specs-card"><h3>Cấu Hình Đề Nghị</h3>' + renderSpecsTable(game.recSpecs) + '</div>' +
                '</div>' +
            '</section>' +
            '<section class="detail-panel" id="dpanel-reviews">' +
                '<form class="review-form" id="detail-review-form">' +
                    '<h3>Viết Đánh Giá Của Bạn</h3>' +
                    '<div class="star-picker" id="star-picker">' +
                        '<button type="button" data-star="1" class="active">★</button>' +
                        '<button type="button" data-star="2" class="active">★</button>' +
                        '<button type="button" data-star="3" class="active">★</button>' +
                        '<button type="button" data-star="4" class="active">★</button>' +
                        '<button type="button" data-star="5" class="active">★</button>' +
                    '</div>' +
                    '<textarea id="review-text" placeholder="Chia sẻ cảm nhận của bạn về đồ họa, lối chơi hoặc hiệu năng..."></textarea>' +
                    '<button type="submit" class="btn">Gửi Đánh Giá</button>' +
                '</form>' +
                '<div class="review-list" id="detail-review-list"></div>' +
            '</section>';

        // Chuyển tab
        Array.prototype.forEach.call(mainCol.querySelectorAll('[data-dtab]'), function (btn) {
            btn.addEventListener('click', function () {
                var target = btn.getAttribute('data-dtab');
                Array.prototype.forEach.call(mainCol.querySelectorAll('[data-dtab]'), function (b) {
                    b.classList.toggle('active', b === btn);
                });
                Array.prototype.forEach.call(mainCol.querySelectorAll('.detail-panel'), function (p) {
                    p.classList.toggle('active', p.id === 'dpanel-' + target);
                });
            });
        });

        // Quản lý sao & form đánh giá
        var chosenStars = 5;
        var starBtns = Array.prototype.slice.call(document.querySelectorAll('#star-picker button'));
        starBtns.forEach(function (sb) {
            sb.addEventListener('click', function () {
                chosenStars = parseInt(sb.getAttribute('data-star'), 10);
                starBtns.forEach(function (b) {
                    b.classList.toggle('active', parseInt(b.getAttribute('data-star'), 10) <= chosenStars);
                });
            });
        });

        function renderReviews() {
            var list = GP.getReviews(game.id);
            var revBox = document.getElementById('detail-review-list');
            var tabCnt = document.getElementById('rev-count-tab');
            if (tabCnt) { tabCnt.textContent = list.length; }
            if (!revBox) { return; }

            revBox.innerHTML = list.map(function (r) {
                var stars = '';
                for (var s = 1; s <= 5; s++) { stars += s <= r.rating ? '★' : '☆'; }
                return '<div class="review-card">' +
                    '<div class="review-head">' +
                        '<strong>' + GP.esc(r.user) + '</strong>' +
                        '<span class="review-stars">' + stars + ' <small style="color:var(--text-muted);margin-left:6px;">' + GP.esc(r.date) + '</small></span>' +
                    '</div>' +
                    '<p>' + GP.esc(r.text) + '</p>' +
                '</div>';
            }).join('');
        }
        renderReviews();

        var revForm = document.getElementById('detail-review-form');
        if (revForm) {
            revForm.addEventListener('submit', function (e) {
                e.preventDefault();
                var textEl = document.getElementById('review-text');
                var res = GP.addReview(game.id, chosenStars, textEl.value);
                if (!res.ok) {
                    if (res.message) { GP.toast(res.message, 'error'); }
                    return;
                }
                textEl.value = '';
                renderReviews();
                GP.toast('Cảm ơn bạn đã gửi đánh giá!', 'success');
            });
        }
    }

    /* ----- Hộp Mua Hàng (Sidebar) ----- */
    var buyBox = document.getElementById('detail-purchase-box');
    if (buyBox) {
        var priceBlock = (game.discount > 0 ? '<span class="price-old" style="font-size:15px;">' + GP.formatPrice(game.originalPrice) + '</span>' : '') +
            '<span class="price-large">' + GP.formatPrice(game.price) + '</span>';

        buyBox.innerHTML =
            priceBlock +
            '<button type="button" class="buy-btn">Mua Ngay</button>' +
            (game.price > 0 ? '<button type="button" class="cart-btn">Thêm Vào Giỏ Hàng</button>' : '') +
            '<div class="detail-extra-actions">' +
                '<button type="button" class="btn-outline js-detail-wish">♡ Yêu Thích</button>' +
                '<button type="button" class="btn-outline js-detail-share">🔗 Chia Sẻ</button>' +
            '</div>' +
            '<p class="purchase-note">Thanh toán mô phỏng — không trừ tiền thật.</p>' +
            '<ul class="specs-list">' +
                '<li><span>Nhà phát triển</span><span>' + GP.esc(game.developer) + '</span></li>' +
                '<li><span>Nhà phát hành</span><span>' + GP.esc(game.publisher) + '</span></li>' +
                '<li><span>Ngày phát hành</span><span>' + GP.esc(game.releaseDate) + '</span></li>' +
                '<li><span>Thể loại</span><span>' + GP.esc(game.tag) + '</span></li>' +
                '<li><span>Nền tảng</span><span>' + GP.esc((game.platforms || []).join(', ')) + '</span></li>' +
                '<li><span>Dung lượng</span><span>' + GP.esc(game.size) + '</span></li>' +
            '</ul>';

        var shareBtn = buyBox.querySelector('.js-detail-share');
        if (shareBtn) {
            shareBtn.addEventListener('click', function () {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(location.href);
                }
                GP.toast('Đã sao chép đường dẫn game!', 'success');
            });
        }
    }

    GP.initDetail(game.id);

    /* ----- Game Liên Quan ----- */
    var relGrid = document.getElementById('detail-related-grid');
    if (relGrid) {
        GP.relatedGames(game, 4).forEach(function (g) {
            relGrid.appendChild(GP.createCard(g));
        });
        GP.refreshStates();
    }
});
