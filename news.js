/* =====================================================
   GamePortal - news.js (Tin Tức & Cộng Đồng)
   Lọc bài viết, tìm kiếm, mở Modal đọc chi tiết,
   nút Thích bài viết và Bình luận lưu vào localStorage.
   ===================================================== */
GP.start(function () {
    'use strict';

    var featuredBox = document.getElementById('news-featured');
    var grid = document.getElementById('news-grid');
    var chipsBox = document.getElementById('news-chips');
    var searchEl = document.getElementById('news-search');
    if (!grid) { return; }

    var activeCat = 'all';
    var q = '';
    var KEY_LIKES = 'gp_news_likes';
    var KEY_COMMENTS = 'gp_news_comments_';

    function getLikes() { return GP.load(KEY_LIKES, {}); }
    function toggleLike(id) {
        var map = getLikes();
        map[id] = !map[id];
        GP.save(KEY_LIKES, map);
        return map[id];
    }

    function openArticle(article) {
        var likes = getLikes();
        var liked = !!likes[article.id];
        var baseLikes = 42 + (article.title.length % 35);
        var comments = GP.load(KEY_COMMENTS + article.id, [
            { user: 'MinhKhang', date: '18/12/2026', text: 'Thông tin rất hữu ích, cảm ơn GamePortal!' }
        ]);

        var paragraphs = article.content.map(function (p) {
            return '<p style="margin-bottom:12px;color:var(--text-soft);line-height:1.7;">' + GP.esc(p) + '</p>';
        }).join('');

        var html =
            '<img src="' + GP.esc(article.image) + '" style="width:100%;max-height:240px;object-fit:cover;border-radius:12px;margin-bottom:16px;" alt="">' +
            '<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:14px;font-size:13px;color:var(--text-muted);">' +
                '<span><strong style="color:var(--accent);">' + GP.esc(article.category) + '</strong> · ' + GP.esc(article.author) + '</span>' +
                '<span>' + GP.esc(article.date) + ' · ' + GP.esc(article.readTime) + '</span>' +
            '</div>' +
            paragraphs +
            '<div style="display:flex;align-items:center;gap:12px;margin:18px 0;padding:12px 0;border-top:1px solid var(--border);border-bottom:1px solid var(--border);">' +
                '<button type="button" class="btn-outline" id="art-like-btn">' + (liked ? '👍 Đã Thích' : '👍 Thích Bài Viết') + ' (<span id="art-like-cnt">' + (baseLikes + (liked ? 1 : 0)) + '</span>)</button>' +
                '<a href="featured.html" class="btn-buy-sm">Xem Game Liên Quan</a>' +
            '</div>' +
            '<h4 style="margin-bottom:10px;">Bình Luận Cộng Đồng</h4>' +
            '<form id="art-comment-form" style="display:flex;gap:8px;margin-bottom:14px;">' +
                '<input type="text" id="art-comment-input" placeholder="Viết bình luận của bạn..." style="flex:1;padding:10px 12px;border-radius:10px;border:1px solid var(--border);background:var(--bg-input);color:var(--text-main);">' +
                '<button type="submit" class="btn">Gửi</button>' +
            '</form>' +
            '<div id="art-comment-list" class="review-list"></div>';

        GP.openModal(article.title, html);

        var likeBtn = document.getElementById('art-like-btn');
        if (likeBtn) {
            likeBtn.addEventListener('click', function () {
                var on = toggleLike(article.id);
                likeBtn.innerHTML = (on ? '👍 Đã Thích' : '👍 Thích Bài Viết') + ' (<span id="art-like-cnt">' + (baseLikes + (on ? 1 : 0)) + '</span>)';
            });
        }

        function renderComments() {
            var listEl = document.getElementById('art-comment-list');
            if (!listEl) { return; }
            listEl.innerHTML = comments.map(function (c) {
                return '<div class="review-card"><div class="review-head"><strong>' + GP.esc(c.user) + '</strong><small style="color:var(--text-muted);">' + GP.esc(c.date) + '</small></div><p>' + GP.esc(c.text) + '</p></div>';
            }).join('');
        }
        renderComments();

        var cForm = document.getElementById('art-comment-form');
        if (cForm) {
            cForm.addEventListener('submit', function (e) {
                e.preventDefault();
                var inp = document.getElementById('art-comment-input');
                var txt = inp.value.trim();
                if (!txt) { return; }
                var u = GP.getUser();
                comments.unshift({
                    user: u ? u.username : 'Khách GamePortal',
                    date: new Date().toLocaleDateString('vi-VN'),
                    text: txt
                });
                GP.save(KEY_COMMENTS + article.id, comments);
                inp.value = '';
                renderComments();
                GP.toast('Đã đăng bình luận!', 'success');
            });
        }
    }

    /* ----- Featured Lead Story ----- */
    if (featuredBox && GP.news.length) {
        var lead = GP.news[0];
        featuredBox.innerHTML =
            '<img src="' + GP.esc(lead.image) + '" alt="' + GP.esc(lead.title) + '">' +
            '<div>' +
                '<span class="tag">' + GP.esc(lead.category) + ' · Tiêu Điểm</span>' +
                '<h2 style="font-size:26px;margin:12px 0 10px;">' + GP.esc(lead.title) + '</h2>' +
                '<p style="color:var(--text-muted);margin-bottom:14px;">' + GP.esc(lead.summary) + '</p>' +
                '<div class="news-meta" style="margin-bottom:16px;"><span>' + GP.esc(lead.author) + '</span><span>' + GP.esc(lead.date) + ' · ' + GP.esc(lead.readTime) + '</span></div>' +
                '<button type="button" class="btn" id="read-lead-btn">Đọc Bài Viết</button>' +
            '</div>';
        document.getElementById('read-lead-btn').addEventListener('click', function () { openArticle(lead); });
    }

    /* ----- Filter Chips ----- */
    var cats = ['all', 'Cập Nhật', 'Esports', 'Đánh Giá', 'Hướng Dẫn'];
    if (chipsBox) {
        cats.forEach(function (c) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'chip' + (c === 'all' ? ' active' : '');
            b.setAttribute('data-ncat', c);
            b.textContent = c === 'all' ? 'Tất cả bài viết' : c;
            chipsBox.appendChild(b);
        });
        chipsBox.addEventListener('click', function (e) {
            var btn = e.target.closest('.chip');
            if (!btn) { return; }
            activeCat = btn.getAttribute('data-ncat');
            Array.prototype.forEach.call(chipsBox.querySelectorAll('.chip'), function (x) {
                x.classList.toggle('active', x === btn);
            });
            renderGrid();
        });
    }

    if (searchEl) {
        searchEl.addEventListener('input', function () { q = searchEl.value; renderGrid(); });
    }

    function renderGrid() {
        var normQ = GP.normalize(q.trim());
        var list = GP.news.filter(function (n) {
            var okCat = activeCat === 'all' || n.category === activeCat;
            var okQ = !normQ || GP.normalize(n.title + ' ' + n.summary + ' ' + n.category).indexOf(normQ) !== -1;
            return okCat && okQ;
        });

        grid.innerHTML = '';
        if (!list.length) {
            grid.innerHTML = '<p class="no-result">Không có bài viết nào phù hợp.</p>';
            return;
        }

        list.forEach(function (n) {
            var card = document.createElement('article');
            card.className = 'news-card';
            card.innerHTML =
                '<img src="' + GP.esc(n.image) + '" alt="' + GP.esc(n.title) + '" loading="lazy">' +
                '<div class="news-card-body">' +
                    '<div class="news-meta"><span class="tag">' + GP.esc(n.category) + '</span><span>' + GP.esc(n.date) + '</span></div>' +
                    '<h3 style="font-size:17px;">' + GP.esc(n.title) + '</h3>' +
                    '<p style="color:var(--text-muted);font-size:13.5px;flex:1;">' + GP.esc(n.summary) + '</p>' +
                    '<div class="news-meta"><span>' + GP.esc(n.readTime) + '</span><button type="button" class="btn-outline js-read-art">Đọc Tiếp &rarr;</button></div>' +
                '</div>';
            card.querySelector('.js-read-art').addEventListener('click', function () { openArticle(n); });
            grid.appendChild(card);
        });
    }

    renderGrid();
});
