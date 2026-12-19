/* =====================================================
   GamePortal - categories.js (Thể Loại)
   Hiển thị 6 nhóm thể loại đầy đủ kèm ảnh minh họa game,
   số lượng, mức giá thấp nhất và liên kết lọc sang Cửa Hàng.
   ===================================================== */
GP.start(function () {
    'use strict';

    var grid = document.getElementById('categories-grid');
    if (!grid) { return; }

    GP.categories.forEach(function (cat) {
        var list = GP.gamesByTags(cat.tags);
        var minPrice = list.reduce(function (m, g) { return Math.min(m, g.price); }, Infinity);
        var thumbs = list.slice(0, 3).map(function (g) {
            return '<img src="' + GP.esc(g.image) + '" alt="' + GP.esc(g.name) + '" loading="lazy">';
        }).join('');

        var card = document.createElement('article');
        card.className = 'card category-card clickable';
        card.setAttribute('role', 'link');
        card.setAttribute('tabindex', '0');

        card.innerHTML =
            '<div class="category-head">' +
                '<span class="category-icon" style="color:' + GP.esc(cat.color) + '">' + cat.icon + '</span>' +
                '<span class="tag">' + list.length + ' tựa game</span>' +
            '</div>' +
            '<h3>' + GP.esc(cat.label) + '</h3>' +
            '<p>' + GP.esc(cat.description) + '</p>' +
            '<div class="category-thumbs">' + thumbs + '</div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;">' +
                '<span style="font-size:12px;color:var(--text-muted);">Từ ' + (minPrice === Infinity ? '—' : GP.formatPrice(minPrice)) + '</span>' +
                '<span class="card-link">Khám phá thể loại &rarr;</span>' +
            '</div>';

        var url = 'featured.html?category=' + encodeURIComponent(cat.key);
        function go() { location.href = url; }
        card.addEventListener('click', go);
        card.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
        });

        grid.appendChild(card);
    });
});
