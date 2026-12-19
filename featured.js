/* =====================================================
   GamePortal - featured.js (Cửa Hàng 24 Game)
   Tìm kiếm không dấu, lọc theo thể loại, mức giá, nền tảng,
   sắp xếp đa tiêu chí, chế độ Lưới/Danh sách và phân trang.
   ===================================================== */
GP.start(function () {
    'use strict';

    var grid = document.getElementById('store-grid');
    if (!grid) { return; }

    var searchInput = document.getElementById('game-search');
    var priceSelect = document.getElementById('game-price');
    var platSelect = document.getElementById('game-platform');
    var sortSelect = document.getElementById('game-sort');
    var chipBox = document.getElementById('game-chips');
    var countEl = document.getElementById('result-count');
    var noResult = document.getElementById('no-result');
    var pagination = document.getElementById('store-pagination');
    var viewGridBtn = document.getElementById('view-grid-btn');
    var viewListBtn = document.getElementById('view-list-btn');
    var resetBtn = document.getElementById('reset-filters-btn');

    var PAGE_SIZE = 12;
    var params = new URLSearchParams(location.search);

    var state = {
        q: params.get('q') || '',
        cat: 'all',
        price: params.get('price') || 'all',
        plat: params.get('plat') || 'all',
        sort: params.get('sort') || 'default',
        page: 1,
        view: 'grid'
    };

    // Chế độ xem: nhớ lựa chọn của người dùng; chưa chọn thì điện thoại mặc định xem dạng danh sách gọn
    var isPhone = window.matchMedia && window.matchMedia('(max-width: 640px)').matches;
    var savedView = null;
    try { savedView = localStorage.getItem('gp_store_view'); } catch (e) { /* bỏ qua */ }
    state.view = (savedView === 'grid' || savedView === 'list') ? savedView : (isPhone ? 'list' : 'grid');
    function rememberView() { try { localStorage.setItem('gp_store_view', state.view); } catch (e) { /* bỏ qua */ } }

    var wantedCat = params.get('category');
    if (wantedCat && GP.categories.some(function (c) { return c.key === wantedCat; })) {
        state.cat = wantedCat;
    }

    if (searchInput) {
        searchInput.value = state.q;
        if (isPhone) { searchInput.placeholder = 'Tìm tên game, thể loại, studio...'; }
    }
    if (priceSelect && priceSelect.querySelector('option[value="' + state.price + '"]')) { priceSelect.value = state.price; }
    if (platSelect && platSelect.querySelector('option[value="' + state.plat + '"]')) { platSelect.value = state.plat; }
    if (sortSelect && sortSelect.querySelector('option[value="' + state.sort + '"]')) { sortSelect.value = state.sort; }

    // Tạo các chip thể loại
    [{ key: 'all', label: 'Tất cả (' + GP.games.length + ')', icon: '🎮' }].concat(GP.categories).forEach(function (c) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip';
        b.setAttribute('data-cat', c.key);
        var countText = c.key === 'all' ? '' : ' (' + GP.gamesByTags(c.tags).length + ')';
        b.textContent = (c.icon ? c.icon + ' ' : '') + c.label + countText;
        chipBox.appendChild(b);
    });

    function syncUrl() {
        var p = new URLSearchParams();
        if (state.cat !== 'all') { p.set('category', state.cat); }
        if (state.q.trim()) { p.set('q', state.q.trim()); }
        if (state.price !== 'all') { p.set('price', state.price); }
        if (state.plat !== 'all') { p.set('plat', state.plat); }
        if (state.sort !== 'default') { p.set('sort', state.sort); }
        var qs = p.toString();
        try { history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '')); } catch (e) { /* bỏ qua */ }
    }

    function matchPrice(g) {
        if (state.price === 'free') { return g.price === 0; }
        if (state.price === 'sale') { return g.discount > 0; }
        if (state.price === 'under250') { return g.price > 0 && g.price < 250000; }
        if (state.price === '250to400') { return g.price >= 250000 && g.price <= 400000; }
        if (state.price === 'over400') { return g.price > 400000; }
        return true;
    }

    function renderPagination(totalItems) {
        if (!pagination) { return; }
        pagination.innerHTML = '';
        var totalPages = Math.ceil(totalItems / PAGE_SIZE);
        if (totalPages <= 1) { return; }

        function makeBtn(label, pageNum, active, disabled) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'page-btn' + (active ? ' active' : '');
            btn.textContent = label;
            btn.disabled = !!disabled;
            btn.addEventListener('click', function () {
                state.page = pageNum;
                apply();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
            return btn;
        }

        pagination.appendChild(makeBtn('‹', state.page - 1, false, state.page === 1));
        for (var p = 1; p <= totalPages; p++) {
            pagination.appendChild(makeBtn(String(p), p, p === state.page, false));
        }
        pagination.appendChild(makeBtn('›', state.page + 1, false, state.page === totalPages));
    }

    function apply() {
        var q = GP.normalize(state.q.trim());
        var list = GP.games.filter(function (g) {
            var okCat = state.cat === 'all' || GP.categoryOf(g.tag) === state.cat;
            var okQ = !q || GP.normalize(g.name + ' ' + g.tag + ' ' + g.tagline + ' ' + g.developer).indexOf(q) !== -1;
            var okPrice = matchPrice(g);
            var okPlat = state.plat === 'all' || (g.platforms && g.platforms.indexOf(state.plat) !== -1);
            return okCat && okQ && okPrice && okPlat;
        });

        list.sort(function (a, b) {
            if (state.sort === 'rating') { return GP.getAverageRating(b) - GP.getAverageRating(a); }
            if (state.sort === 'price-asc') { return a.price - b.price; }
            if (state.sort === 'price-desc') { return b.price - a.price; }
            if (state.sort === 'discount') { return b.discount - a.discount; }
            if (state.sort === 'name') { return a.name.localeCompare(b.name); }
            return 0;
        });

        var totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
        if (state.page > totalPages) { state.page = 1; }

        var start = (state.page - 1) * PAGE_SIZE;
        var pageItems = list.slice(start, start + PAGE_SIZE);

        grid.innerHTML = '';
        pageItems.forEach(function (g) { grid.appendChild(GP.createCard(g)); });
        grid.classList.toggle('view-list', state.view === 'list');

        if (noResult) { noResult.hidden = list.length > 0; }
        if (countEl) {
            countEl.textContent = 'Hiển thị ' + pageItems.length + ' / ' + list.length + ' game phù hợp (Tổng kho: ' + GP.games.length + ' game)';
        }

        Array.prototype.forEach.call(chipBox.querySelectorAll('.chip'), function (c) {
            var on = c.getAttribute('data-cat') === state.cat;
            c.classList.toggle('active', on);
            c.setAttribute('aria-pressed', on ? 'true' : 'false');
        });

        if (viewGridBtn) { viewGridBtn.classList.toggle('active', state.view === 'grid'); }
        if (viewListBtn) { viewListBtn.classList.toggle('active', state.view === 'list'); }

        renderPagination(list.length);
        GP.refreshStates();
        syncUrl();
    }

    if (searchInput) { searchInput.addEventListener('input', function (e) { state.q = e.target.value; state.page = 1; apply(); }); }
    if (priceSelect) { priceSelect.addEventListener('change', function (e) { state.price = e.target.value; state.page = 1; apply(); }); }
    if (platSelect) { platSelect.addEventListener('change', function (e) { state.plat = e.target.value; state.page = 1; apply(); }); }
    if (sortSelect) { sortSelect.addEventListener('change', function (e) { state.sort = e.target.value; state.page = 1; apply(); }); }

    chipBox.addEventListener('click', function (e) {
        var chip = e.target.closest('.chip');
        if (chip) { state.cat = chip.getAttribute('data-cat'); state.page = 1; apply(); }
    });

    if (viewGridBtn) { viewGridBtn.addEventListener('click', function () { state.view = 'grid'; rememberView(); apply(); }); }
    if (viewListBtn) { viewListBtn.addEventListener('click', function () { state.view = 'list'; rememberView(); apply(); }); }

    if (resetBtn) {
        resetBtn.addEventListener('click', function () {
            state.q = ''; state.cat = 'all'; state.price = 'all'; state.plat = 'all'; state.sort = 'default'; state.page = 1;
            if (searchInput) { searchInput.value = ''; }
            if (priceSelect) { priceSelect.value = 'all'; }
            if (platSelect) { platSelect.value = 'all'; }
            if (sortSelect) { sortSelect.value = 'default'; }
            apply();
        });
    }

    apply();
});
