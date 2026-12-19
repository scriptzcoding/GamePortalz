/* =====================================================
   GamePortal - common.js
   Phần lõi dùng chung cho MỌI trang (JavaScript thuần / basic JS).
   Không dùng thư viện hay framework ngoài, chạy tốt cả qua file:// lẫn http://.
   ===================================================== */
(function () {
    'use strict';

    var GAMES = window.GP_GAMES || [];
    var CATS = window.GP_CATEGORIES || [];
    var COUPONS = window.GP_COUPONS || {};
    var NEWS = window.GP_NEWS || [];

    var KEY = {
        theme: 'gp_theme',
        users: 'gp_users',
        session: 'gp_session',
        cart: 'gp_cart',
        coupon: 'gp_coupon',
        payMethod: 'gp_pay_method',
        library: 'gp_library_',
        wishlist: 'gp_wishlist_',
        orders: 'gp_orders_',
        reviews: 'gp_reviews_',
        profile: 'gp_profile_',
        tickets: 'gp_tickets',
        newsletter: 'gp_newsletter',
        arcade: 'gp_arcade_scores',
        next: 'gp_next',
        chat: 'gp_chat',
        chatOpen: 'gp_chat_open'
    };

    var THEMES = [
        { id: 'aurora', label: 'Aurora', icon: '🌌' },
        { id: 'sunset', label: 'Sunset', icon: '🌅' },
        { id: 'emerald', label: 'Emerald', icon: '🌿' },
        { id: 'light', label: 'Sáng', icon: '☀️' }
    ];

    /* ---------- Hàm tiện ích cơ bản ---------- */
    function $(sel, root) { return (root || document).querySelector(sel); }
    function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

    function load(key, fallback, store) {
        try {
            var raw = (store || localStorage).getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) { return fallback; }
    }

    function save(key, value, store) {
        try { (store || localStorage).setItem(key, JSON.stringify(value)); } catch (e) { /* bỏ qua nếu đầy */ }
    }

    function remove(key, store) {
        try { (store || localStorage).removeItem(key); } catch (e) { /* bỏ qua */ }
    }

    function esc(str) {
        return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    function formatPrice(n) {
        return n === 0 ? 'Miễn Phí' : Number(n).toLocaleString('vi-VN') + '₫';
    }

    function parsePrice(text) {
        var digits = String(text).replace(/\D/g, '');
        return digits ? parseInt(digits, 10) : 0;
    }

    function normalize(str) {
        return String(str || '').toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/g, 'd');
    }

    function hashPassword(s) {
        var h = 5381;
        for (var i = 0; i < s.length; i++) { h = ((h << 5) + h + s.charCodeAt(i)) | 0; }
        return (h >>> 0).toString(36) + ':' + s.length;
    }

    function currentFile() {
        return location.pathname.split('/').pop() || 'index.html';
    }

    function currentPageWithQuery() {
        return currentFile() + (location.search || '');
    }

    /* ---------- Chủ đề màu sắc (Theme) ---------- */
    function getTheme() {
        var t = load(KEY.theme, 'aurora');
        var valid = THEMES.some(function (x) { return x.id === t; });
        return valid ? t : 'aurora';
    }

    function applyTheme(themeId, announce) {
        document.documentElement.setAttribute('data-theme', themeId);
        save(KEY.theme, themeId);
        var btn = $('#gp-theme-btn');
        var info = THEMES.filter(function (x) { return x.id === themeId; })[0] || THEMES[0];
        if (btn) {
            btn.innerHTML = info.icon + ' <span class="btn-label-hide-sm">' + info.label + '</span>';
            btn.title = 'Đổi giao diện màu (hiện tại: ' + info.label + ')';
        }
        var mobTheme = $('#gp-mob-theme');
        if (mobTheme) {
            mobTheme.innerHTML = info.icon + ' Giao diện: ' + info.label;
        }
        if (announce) {
            var match = THEMES.filter(function (x) { return x.id === themeId; })[0];
            toast('Đã chuyển sang giao diện ' + (match ? match.label : themeId) + '.', 'info');
        }
    }

    function cycleTheme() {
        var cur = getTheme();
        var idx = 0;
        for (var i = 0; i < THEMES.length; i++) {
            if (THEMES[i].id === cur) { idx = i; break; }
        }
        var next = THEMES[(idx + 1) % THEMES.length];
        applyTheme(next.id, true);
    }

    applyTheme(getTheme(), false);

    /* ---------- Tra cứu game ---------- */
    function byId(id) {
        return GAMES.filter(function (g) { return g.id === id; })[0] || null;
    }

    function idFromHref(href) {
        var s = String(href || '');
        var m1 = s.match(/[?&]id=([^&#]+)/);
        if (m1) { return decodeURIComponent(m1[1]); }
        var m2 = s.match(/chi-tiet-([^\/?#]+)\.html/);
        return m2 ? m2[1] : null;
    }

    function categoryObj(key) {
        return CATS.filter(function (c) { return c.key === key; })[0] || null;
    }

    function categoryOf(tag) {
        for (var i = 0; i < CATS.length; i++) {
            if (CATS[i].tags.indexOf(tag) !== -1) { return CATS[i].key; }
        }
        return 'other';
    }

    function gamesByTags(tags) {
        return GAMES.filter(function (g) { return tags.indexOf(g.tag) !== -1; });
    }

    function relatedGames(game, limit) {
        var catKey = categoryOf(game.tag);
        var list = GAMES.filter(function (g) {
            return g.id !== game.id && categoryOf(g.tag) === catKey;
        });
        if (list.length < (limit || 4)) {
            GAMES.forEach(function (g) {
                if (g.id !== game.id && list.indexOf(g) === -1) { list.push(g); }
            });
        }
        return list.slice(0, limit || 4);
    }

    /* ---------- Toast thông báo ---------- */
    var toastWrap;
    function toast(message, type) {
        if (!toastWrap) {
            toastWrap = document.createElement('div');
            toastWrap.className = 'toast-wrap';
            document.body.appendChild(toastWrap);
        }
        var t = document.createElement('div');
        t.className = 'toast' + (type ? ' toast-' + type : '');
        t.setAttribute('role', 'status');
        t.textContent = message;
        toastWrap.appendChild(t);
        setTimeout(function () { t.classList.add('hide'); }, 2800);
        setTimeout(function () { if (t.parentNode) { t.parentNode.removeChild(t); } }, 3200);
    }

    /* ---------- Tài khoản & Hồ sơ ---------- */
    function getUser() { return load(KEY.session, null); }

    function userSuffix() {
        var u = getUser();
        return u ? u.username : 'guest';
    }

    function getLibrary() {
        var u = getUser();
        return u ? load(KEY.library + u.username, []) : [];
    }

    function saveLibrary(list) {
        var u = getUser();
        if (u) { save(KEY.library + u.username, list); }
    }

    function isOwned(id) {
        return getLibrary().some(function (g) { return g.id === id; });
    }

    function getWishlist() {
        return load(KEY.wishlist + userSuffix(), []);
    }

    function saveWishlist(list) {
        save(KEY.wishlist + userSuffix(), list);
    }

    function isWishlisted(id) {
        return getWishlist().indexOf(id) !== -1;
    }

    function toggleWishlist(id) {
        var game = byId(id);
        if (!game) { return false; }
        var list = getWishlist();
        var idx = list.indexOf(id);
        var added = false;
        if (idx === -1) {
            list.push(id);
            added = true;
            toast('Đã lưu "' + game.name + '" vào Yêu Thích.', 'success');
        } else {
            list.splice(idx, 1);
            toast('Đã bỏ "' + game.name + '" khỏi Yêu Thích.', 'info');
        }
        saveWishlist(list);
        refreshStates();
        return added;
    }

    function getOrders() {
        var u = getUser();
        return u ? load(KEY.orders + u.username, []) : [];
    }

    function saveOrders(list) {
        var u = getUser();
        if (u) { save(KEY.orders + u.username, list); }
    }

    function getProfile() {
        var u = getUser();
        if (!u) { return null; }
        var def = {
            displayName: u.username,
            bio: 'Game thủ đam mê khám phá thế giới số trên GamePortal.',
            avatar: '🎮',
            playtime: {}
        };
        var stored = load(KEY.profile + u.username, null);
        return stored ? Object.assign({}, def, stored) : def;
    }

    function saveProfile(data) {
        var u = getUser();
        if (!u) { return; }
        var current = getProfile();
        save(KEY.profile + u.username, Object.assign({}, current, data));
    }

    function addPlaytime(gameId, mins) {
        var prof = getProfile();
        if (!prof) { return; }
        var pt = prof.playtime || {};
        pt[gameId] = (pt[gameId] || 0) + mins;
        saveProfile({ playtime: pt });
    }

    function requireLogin() {
        if (getUser()) { return true; }
        save(KEY.next, currentPageWithQuery(), sessionStorage);
        toast('Vui lòng đăng nhập để tiếp tục.', 'info');
        setTimeout(function () { location.href = 'login.html'; }, 650);
        return false;
    }

    function logout() {
        remove(KEY.session);
        toast('Đã đăng xuất tài khoản.', 'info');
        setTimeout(function () { location.reload(); }, 350);
    }

    function register(username, email, password) {
        username = String(username).trim();
        email = String(email).trim().toLowerCase();

        if (!/^[A-Za-z0-9_.]{3,20}$/.test(username)) {
            return { ok: false, message: 'Tên đăng nhập gồm 3–20 ký tự: chữ cái, số, dấu _ hoặc dấu chấm.' };
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return { ok: false, message: 'Email không hợp lệ.' };
        }
        if (password.length < 6) {
            return { ok: false, message: 'Mật khẩu cần ít nhất 6 ký tự.' };
        }

        var users = load(KEY.users, []);
        if (users.some(function (u) { return u.username.toLowerCase() === username.toLowerCase(); })) {
            return { ok: false, message: 'Tên đăng nhập này đã được sử dụng.' };
        }
        if (users.some(function (u) { return u.email === email; })) {
            return { ok: false, message: 'Email này đã được đăng ký.' };
        }

        users.push({ username: username, email: email, pass: hashPassword(password) });
        save(KEY.users, users);
        return { ok: true, username: username };
    }

    function mergeGuestWishlist(username) {
        var guestWish = load(KEY.wishlist + 'guest', []);
        if (!guestWish.length) { return; }
        var userWish = load(KEY.wishlist + username, []);
        guestWish.forEach(function (id) {
            if (userWish.indexOf(id) === -1) { userWish.push(id); }
        });
        save(KEY.wishlist + username, userWish);
        remove(KEY.wishlist + 'guest');
    }

    function login(identifier, password) {
        var id = String(identifier).trim().toLowerCase();
        var pass = hashPassword(password);
        var user = load(KEY.users, []).filter(function (u) {
            return (u.username.toLowerCase() === id || u.email === id) && u.pass === pass;
        })[0];

        if (!user) { return { ok: false, message: 'Sai tên đăng nhập/email hoặc mật khẩu.' }; }
        save(KEY.session, { username: user.username, email: user.email });
        mergeGuestWishlist(user.username);
        return { ok: true };
    }

    // Tạo và đăng nhập nhanh tài khoản Demo có sẵn vài game & đơn hàng mẫu
    function loginDemo() {
        var demoName = 'GameMaster';
        var demoEmail = 'demo@gameportal.vn';
        var users = load(KEY.users, []);
        if (!users.some(function (u) { return u.username === demoName; })) {
            users.push({ username: demoName, email: demoEmail, pass: hashPassword('123456') });
            save(KEY.users, users);
        }
        save(KEY.session, { username: demoName, email: demoEmail });
        mergeGuestWishlist(demoName);

        var lib = load(KEY.library + demoName, []);
        if (!lib.length) {
            var now = new Date().toISOString();
            var seed1 = byId('velocity-strike');
            var seed2 = byId('pixel-odyssey');
            var seedList = [];
            if (seed1) { seedList.push(Object.assign(toCartItem(seed1), { paid: 0, date: now })); }
            if (seed2) { seedList.push(Object.assign(toCartItem(seed2), { paid: 126000, date: now })); }
            save(KEY.library + demoName, seedList);

            if (seed2) {
                save(KEY.orders + demoName, [{
                    id: 'GP-2026-8801',
                    date: now,
                    method: 'Ví GamePortal',
                    coupon: null,
                    subtotal: 126000,
                    discount: 0,
                    total: 126000,
                    items: [{ id: seed2.id, name: seed2.name, price: seed2.price, paid: 126000 }]
                }]);
            }
            var wish = load(KEY.wishlist + demoName, []);
            if (!wish.length) {
                save(KEY.wishlist + demoName, ['neon-cyberpunk-2088', 'valkyrie-blade']);
            }
        }
        return { ok: true, username: demoName };
    }

    function popNextPage() {
        var next = load(KEY.next, null, sessionStorage);
        remove(KEY.next, sessionStorage);
        return (next && /^[\w-]+\.html(\?[\w=&.%-]+)?$/.test(next)) ? next : 'index.html';
    }

    /* ---------- Giỏ hàng, Mã giảm giá & Thanh toán ---------- */
    function getCart() { return load(KEY.cart, []); }
    function setCart(list) { save(KEY.cart, list); }
    function inCart(id) { return getCart().some(function (g) { return g.id === id; }); }

    function getCoupon() {
        var c = load(KEY.coupon, null);
        return (c && COUPONS[c]) ? c : null;
    }

    function setCoupon(code) {
        if (code && COUPONS[code]) { save(KEY.coupon, code); }
        else { remove(KEY.coupon); }
    }

    function getPayMethod() {
        return load(KEY.payMethod, 'Ví GamePortal');
    }

    function setPayMethod(m) {
        save(KEY.payMethod, m);
    }

    function toCartItem(game) {
        return {
            id: game.id,
            name: game.name,
            price: game.price,
            tag: game.tag,
            href: game.href,
            image: game.image || ''
        };
    }

    function addToCart(game, announce) {
        if (!game) { return false; }
        if (isOwned(game.id)) {
            toast('Bạn đã sở hữu "' + game.name + '".', 'info');
            return false;
        }
        if (inCart(game.id)) {
            if (announce) { toast('"' + game.name + '" đã có trong giỏ hàng.', 'info'); }
            return false;
        }
        var cart = getCart();
        cart.push(toCartItem(game));
        setCart(cart);
        refreshStates();
        if (announce) { toast('Đã thêm "' + game.name + '" vào giỏ hàng.', 'success'); }
        return true;
    }

    function removeFromCart(id) {
        setCart(getCart().filter(function (g) { return g.id !== id; }));
        refreshStates();
    }

    function cartTotals() {
        var code = getCoupon();
        var subtotal = getCart().reduce(function (s, g) { return s + g.price; }, 0);
        var rate = (code && COUPONS[code]) ? COUPONS[code].rate : 0;
        var discount = Math.round(subtotal * rate);
        return { subtotal: subtotal, discount: discount, total: subtotal - discount, rate: rate, code: code };
    }

    function addToLibrary(lib, game, paid, now) {
        if (!lib.some(function (x) { return x.id === game.id; })) {
            var item = toCartItem(game);
            item.paid = paid;
            item.date = now;
            lib.push(item);
        }
    }

    function claimFree(game) {
        if (!requireLogin()) { return; }
        var lib = getLibrary();
        var now = new Date().toISOString();
        addToLibrary(lib, game, 0, now);
        saveLibrary(lib);
        setCart(getCart().filter(function (g) { return g.id !== game.id; }));

        var orders = getOrders();
        orders.unshift({
            id: 'GP-FREE-' + Math.floor(1000 + Math.random() * 9000),
            date: now,
            method: 'Nhận Miễn Phí',
            coupon: null,
            subtotal: 0,
            discount: 0,
            total: 0,
            items: [{ id: game.id, name: game.name, price: 0, paid: 0 }]
        });
        saveOrders(orders);

        refreshStates();
        toast('Đã nhận "' + game.name + '" vào Thư Viện!', 'success');
    }

    function buyNow(game) {
        if (!game || isOwned(game.id)) { return; }
        if (game.price === 0) { claimFree(game); return; }
        addToCart(game, false);
        openDrawer('cart');
    }

    function checkout() {
        if (!requireLogin()) { return; }
        var cart = getCart();
        if (!cart.length) { return; }

        var btn = $('#checkout-btn', drawer);
        if (btn) { btn.disabled = true; btn.textContent = 'Đang xử lý đơn hàng...'; }

        setTimeout(function () {
            var totals = cartTotals();
            var lib = getLibrary();
            var now = new Date().toISOString();
            var orderItems = [];

            cart.forEach(function (g) {
                var paid = Math.round(g.price * (1 - totals.rate));
                addToLibrary(lib, g, paid, now);
                orderItems.push({ id: g.id, name: g.name, price: g.price, paid: paid });
            });

            var orders = getOrders();
            var orderId = 'GP-2026-' + Math.floor(1000 + Math.random() * 9000);
            orders.unshift({
                id: orderId,
                date: now,
                method: getPayMethod(),
                coupon: totals.code,
                subtotal: totals.subtotal,
                discount: totals.discount,
                total: totals.total,
                items: orderItems
            });

            saveLibrary(lib);
            saveOrders(orders);
            setCart([]);
            setCoupon(null);
            drawerView = 'library';
            refreshStates();
            toast('Thanh toán thành công! Mã đơn: ' + orderId, 'success');
        }, 700);
    }

    /* ---------- Đánh giá cộng đồng (Reviews) ---------- */
    function getReviews(gameId) {
        var game = byId(gameId);
        var seeded = (game && game.reviews) ? game.reviews : [];
        var custom = load(KEY.reviews + gameId, []);
        return custom.concat(seeded);
    }

    function addReview(gameId, rating, text) {
        if (!requireLogin()) { return { ok: false }; }
        var clean = String(text || '').trim();
        if (clean.length < 6) {
            return { ok: false, message: 'Nội dung đánh giá cần ít nhất 6 ký tự.' };
        }
        var u = getUser();
        var custom = load(KEY.reviews + gameId, []);
        custom.unshift({
            user: u.username,
            rating: Math.max(1, Math.min(5, Number(rating) || 5)),
            date: new Date().toLocaleDateString('vi-VN'),
            text: clean
        });
        save(KEY.reviews + gameId, custom);
        return { ok: true };
    }

    function getAverageRating(game) {
        var custom = load(KEY.reviews + game.id, []);
        if (!custom.length) { return game.rating; }
        var baseSum = game.rating * 5;
        var customSum = custom.reduce(function (s, r) { return s + r.rating; }, 0);
        return Math.round(((baseSum + customSum) / (5 + custom.length)) * 10) / 10;
    }

    /* ---------- Ngăn kéo (Drawer): Giỏ Hàng, Yêu Thích, Thư Viện ---------- */
    var overlay, drawer, drawerView = null, lastFocus = null;

    function buildDrawer() {
        overlay = document.createElement('div');
        overlay.className = 'drawer-overlay';

        drawer = document.createElement('aside');
        drawer.className = 'drawer';
        drawer.setAttribute('role', 'dialog');
        drawer.setAttribute('aria-modal', 'true');
        drawer.setAttribute('aria-labelledby', 'drawer-title');
        drawer.innerHTML =
            '<div class="drawer-head">' +
                '<h3 id="drawer-title"></h3>' +
                '<button type="button" class="drawer-close" aria-label="Đóng">&times;</button>' +
            '</div>' +
            '<div class="drawer-body"></div>';

        document.body.appendChild(overlay);
        document.body.appendChild(drawer);

        overlay.addEventListener('click', closeDrawer);
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') { closeDrawer(); closeModal(); }
        });

        drawer.addEventListener('click', function (e) {
            var t = e.target;
            if (t.closest('.drawer-close')) { closeDrawer(); return; }

            var rmCart = t.closest('[data-remove]');
            if (rmCart) { removeFromCart(rmCart.getAttribute('data-remove')); return; }

            var rmWish = t.closest('[data-unwish]');
            if (rmWish) { toggleWishlist(rmWish.getAttribute('data-unwish')); return; }

            var moveCart = t.closest('[data-wish-to-cart]');
            if (moveCart) {
                var g = byId(moveCart.getAttribute('data-wish-to-cart'));
                if (g) { addToCart(g, true); }
                return;
            }

            var suggestCode = t.closest('[data-coupon-pick]');
            if (suggestCode) {
                var code = suggestCode.getAttribute('data-coupon-pick');
                setCoupon(code);
                renderCart();
                toast('Đã áp dụng mã ' + code + '.', 'success');
                return;
            }

            var payBtn = t.closest('[data-pay-method]');
            if (payBtn) {
                setPayMethod(payBtn.getAttribute('data-pay-method'));
                renderCart();
                return;
            }

            if (t.closest('#apply-coupon')) { applyCoupon(); return; }
            if (t.closest('#checkout-btn')) { checkout(); return; }

            var play = t.closest('[data-launch]');
            if (play) {
                var gm = byId(play.getAttribute('data-launch'));
                closeDrawer();
                if (gm) { openLauncherModal(gm); }
                return;
            }
        });

        drawer.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' && e.target.id === 'coupon-input') {
                e.preventDefault();
                applyCoupon();
            }
        });
    }

    function openDrawer(view) {
        lastFocus = document.activeElement;
        drawerView = view;
        renderDrawer();
        overlay.classList.add('open');
        drawer.classList.add('open');
        document.body.style.overflow = 'hidden';
        var close = $('.drawer-close', drawer);
        if (close) { close.focus(); }
    }

    function closeDrawer() {
        if (!drawer || !drawer.classList.contains('open')) { return; }
        overlay.classList.remove('open');
        drawer.classList.remove('open');
        document.body.style.overflow = '';
        drawerView = null;
        if (lastFocus && lastFocus.focus) { lastFocus.focus(); }
    }

    function renderDrawer() {
        if (drawerView === 'cart') { renderCart(); }
        else if (drawerView === 'library') { renderLibrary(); }
        else if (drawerView === 'wishlist') { renderWishlist(); }
    }

    function thumb(game) {
        var src = game.image || ('images/' + game.id + '.svg');
        return '<img class="drawer-thumb" src="' + esc(src) + '" alt="">';
    }

    function renderCart() {
        var body = $('.drawer-body', drawer);
        $('#drawer-title', drawer).textContent = 'Giỏ Hàng';
        var cart = getCart();

        if (!cart.length) {
            body.innerHTML =
                '<p class="drawer-empty">Giỏ hàng của bạn đang trống. Khám phá kho 24 tựa game hoặc săn ưu đãi ngay!</p>' +
                '<a class="btn drawer-btn" href="featured.html">Khám Phá Cửa Hàng</a>' +
                '<a class="btn-outline drawer-btn" href="deals.html">Xem Ưu Đãi Đang Sale</a>';
            return;
        }

        var t = cartTotals();
        var payMethod = getPayMethod();
        var methods = ['Ví GamePortal', 'Thẻ ATM/Visa', 'MoMo QR'];

        var items = cart.map(function (g) {
            return '<li class="drawer-item">' + thumb(g) +
                '<div class="drawer-info">' +
                    '<a href="' + esc(g.href) + '">' + esc(g.name) + '</a>' +
                    '<span class="drawer-sub">' + esc(g.tag) + '</span>' +
                '</div>' +
                '<span class="drawer-price">' + formatPrice(g.price) + '</span>' +
                '<button type="button" class="drawer-remove" data-remove="' + esc(g.id) + '" aria-label="Xóa ' + esc(g.name) + '">&times;</button>' +
            '</li>';
        }).join('');

        var couponBtns = Object.keys(COUPONS).map(function (c) {
            return '<button type="button" data-coupon-pick="' + esc(c) + '">' + esc(c) + ' (-' + Math.round(COUPONS[c].rate * 100) + '%)</button>';
        }).join('');

        var payHtml = methods.map(function (m) {
            return '<button type="button" class="pay-option' + (payMethod === m ? ' active' : '') + '" data-pay-method="' + esc(m) + '">' + esc(m) + '</button>';
        }).join('');

        body.innerHTML =
            '<ul class="drawer-list">' + items + '</ul>' +
            '<div class="coupon-row">' +
                '<input type="text" id="coupon-input" placeholder="Nhập mã giảm giá..." aria-label="Mã giảm giá" value="' + esc(t.code || '') + '">' +
                '<button type="button" class="btn-outline" id="apply-coupon">Áp dụng</button>' +
            '</div>' +
            '<div class="coupon-suggest">' + couponBtns + '</div>' +
            '<p class="coupon-msg" id="coupon-msg" role="status">' + (t.code ? 'Đang áp dụng mã ' + esc(t.code) + ' (-' + Math.round(t.rate * 100) + '%)' : '') + '</p>' +
            '<p style="font-size:12px;color:var(--text-muted);margin-bottom:8px;font-weight:600;">Phương thức thanh toán (mô phỏng)</p>' +
            '<div class="payment-methods">' + payHtml + '</div>' +
            '<div class="drawer-summary">' +
                '<div><span>Tạm tính</span><span>' + formatPrice(t.subtotal) + '</span></div>' +
                (t.discount ? '<div><span>Giảm giá (' + esc(t.code) + ')</span><span style="color:var(--success)">-' + formatPrice(t.discount) + '</span></div>' : '') +
                '<div class="drawer-total"><span>Tổng cộng</span><span>' + formatPrice(t.total) + '</span></div>' +
            '</div>' +
            '<button type="button" class="btn drawer-btn" id="checkout-btn">Thanh Toán Ngay</button>' +
            '<p class="purchase-note">Thanh toán mô phỏng bằng JavaScript thuần, không trừ tiền thật.</p>';
    }

    function applyCoupon() {
        var input = $('#coupon-input', drawer);
        var code = input.value.trim().toUpperCase();
        if (!code) { setCoupon(null); renderCart(); return; }
        if (!COUPONS[code]) {
            var msg = $('#coupon-msg', drawer);
            msg.textContent = 'Mã giảm giá không hợp lệ. Thử CYBER25 hoặc WELCOME20.';
            msg.className = 'coupon-msg error';
            return;
        }
        setCoupon(code);
        renderCart();
    }

    function renderWishlist() {
        var body = $('.drawer-body', drawer);
        $('#drawer-title', drawer).textContent = 'Danh Sách Yêu Thích';
        var ids = getWishlist();

        if (!ids.length) {
            body.innerHTML =
                '<p class="drawer-empty">Chưa có game nào trong danh sách yêu thích. Bấm biểu tượng ♡ trên thẻ game để lưu lại nhé!</p>' +
                '<a class="btn drawer-btn" href="featured.html">Khám Phá Game</a>';
            return;
        }

        var rows = ids.map(function (id) {
            var g = byId(id);
            if (!g) { return ''; }
            return '<li class="drawer-item">' + thumb(g) +
                '<div class="drawer-info">' +
                    '<a href="' + esc(g.href) + '">' + esc(g.name) + '</a>' +
                    '<span class="drawer-sub">' + esc(g.tag) + ' · ' + formatPrice(g.price) + '</span>' +
                '</div>' +
                '<button type="button" class="btn-buy-sm" data-wish-to-cart="' + esc(g.id) + '">+ Giỏ</button>' +
                '<button type="button" class="drawer-remove" data-unwish="' + esc(g.id) + '" aria-label="Bỏ thích">&times;</button>' +
            '</li>';
        }).join('');

        body.innerHTML =
            '<ul class="drawer-list">' + rows + '</ul>' +
            '<a class="btn drawer-btn" href="library.html?tab=wishlist">Quản Lý Trong Hồ Sơ</a>';
    }

    function renderLibrary() {
        var body = $('.drawer-body', drawer);
        $('#drawer-title', drawer).textContent = 'Thư Viện Nhanh';
        var lib = getLibrary();

        if (!getUser()) {
            body.innerHTML =
                '<p class="drawer-empty">Đăng nhập để xem thư viện game và lịch sử đơn hàng của bạn.</p>' +
                '<a class="btn drawer-btn" href="login.html">Đăng Nhập Ngay</a>';
            return;
        }
        if (!lib.length) {
            body.innerHTML =
                '<p class="drawer-empty">Thư viện đang trống. Nhận một game miễn phí hoặc mua game để bắt đầu!</p>' +
                '<a class="btn drawer-btn" href="featured.html">Xem Cửa Hàng</a>';
            return;
        }

        body.innerHTML =
            '<ul class="drawer-list">' + lib.map(function (g) {
                return '<li class="drawer-item">' + thumb(g) +
                    '<div class="drawer-info">' +
                        '<a href="' + esc(g.href) + '">' + esc(g.name) + '</a>' +
                        '<span class="drawer-sub">Thêm ngày: ' + new Date(g.date).toLocaleDateString('vi-VN') + '</span>' +
                    '</div>' +
                    '<button type="button" class="btn-buy-sm" data-launch="' + esc(g.id) + '">Chơi</button>' +
                '</li>';
            }).join('') + '</ul>' +
            '<a class="btn-outline drawer-btn" href="library.html">Mở Trang Thư Viện Đầy Đủ</a>';
    }

    /* ---------- Modal dùng chung (Tìm nhanh, Lightbox, Launcher) ---------- */
    var modalOverlay, modalBox;

    function buildModal() {
        modalOverlay = document.createElement('div');
        modalOverlay.className = 'modal-overlay';

        modalBox = document.createElement('div');
        modalBox.className = 'modal-box';
        modalBox.setAttribute('role', 'dialog');
        modalBox.setAttribute('aria-modal', 'true');
        modalBox.innerHTML =
            '<div class="modal-head">' +
                '<h3 id="gp-modal-title"></h3>' +
                '<button type="button" class="drawer-close" id="gp-modal-close" aria-label="Đóng">&times;</button>' +
            '</div>' +
            '<div class="modal-body" id="gp-modal-body"></div>';

        document.body.appendChild(modalOverlay);
        document.body.appendChild(modalBox);

        modalOverlay.addEventListener('click', closeModal);
        $('#gp-modal-close', modalBox).addEventListener('click', closeModal);
    }

    function openModal(title, htmlContent) {
        $('#gp-modal-title', modalBox).textContent = title;
        $('#gp-modal-body', modalBox).innerHTML = htmlContent;
        modalOverlay.classList.add('open');
        modalBox.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        if (!modalBox || !modalBox.classList.contains('open')) { return; }
        modalOverlay.classList.remove('open');
        modalBox.classList.remove('open');
        document.body.style.overflow = '';
    }

    function openSearchModal() {
        var html =
            '<div class="input-group">' +
                '<input type="search" id="gp-quick-search-input" placeholder="Gõ tên game, thể loại hoặc bài viết (VD: cyberpunk, đua xe, miễn phí)...">' +
            '</div>' +
            '<div class="search-results-list" id="gp-quick-search-results"></div>';
        openModal('Tìm Kiếm Nhanh GamePortal', html);

        var input = $('#gp-quick-search-input', modalBox);
        var results = $('#gp-quick-search-results', modalBox);

        function update(val) {
            var q = normalize(val.trim());
            var gameHits = GAMES.filter(function (g) {
                return !q || normalize(g.name + ' ' + g.tag + ' ' + g.tagline).indexOf(q) !== -1;
            }).slice(0, 6);

            var newsHits = NEWS.filter(function (n) {
                return q && normalize(n.title + ' ' + n.category).indexOf(q) !== -1;
            }).slice(0, 3);

            var out = gameHits.map(function (g) {
                return '<a class="search-hit" href="' + esc(g.href) + '">' +
                    '<img src="' + esc(g.image) + '" alt="">' +
                    '<div class="drawer-info"><strong>' + esc(g.name) + '</strong><span class="drawer-sub">' + esc(g.tag) + ' · ★ ' + getAverageRating(g) + '</span></div>' +
                    '<span class="drawer-price">' + formatPrice(g.price) + '</span>' +
                '</a>';
            }).join('');

            if (newsHits.length) {
                out += '<p style="font-size:12px;color:var(--text-muted);margin:8px 0 4px;">Tin tức liên quan</p>' +
                    newsHits.map(function (n) {
                        return '<a class="search-hit" href="news.html">' +
                            '<img src="' + esc(n.image) + '" alt="">' +
                            '<div class="drawer-info"><strong>' + esc(n.title) + '</strong><span class="drawer-sub">' + esc(n.category) + ' · ' + esc(n.date) + '</span></div>' +
                        '</a>';
                    }).join('');
            }

            results.innerHTML = out || '<p class="drawer-empty" style="margin:16px 0;">Không tìm thấy kết quả phù hợp.</p>';
        }

        update('');
        input.addEventListener('input', function () { update(input.value); });
        setTimeout(function () { input.focus(); }, 60);
    }

    function openLightbox(images, startIndex, title) {
        if (!images || !images.length) { return; }
        var idx = startIndex || 0;

        function renderLb() {
            var html =
                '<div class="lightbox-stage">' +
                    '<img src="' + esc(images[idx]) + '" alt="' + esc(title || 'Ảnh game') + '">' +
                '</div>' +
                '<div class="lightbox-nav">' +
                    '<button type="button" class="btn-outline" id="lb-prev">&larr; Ảnh trước</button>' +
                    '<span style="font-size:13px;color:var(--text-muted);">' + (idx + 1) + ' / ' + images.length + '</span>' +
                    '<button type="button" class="btn-outline" id="lb-next">Ảnh sau &rarr;</button>' +
                '</div>';
            openModal(title || 'Thư Viện Hình Ảnh', html);
            $('#lb-prev', modalBox).addEventListener('click', function () {
                idx = (idx - 1 + images.length) % images.length;
                renderLb();
            });
            $('#lb-next', modalBox).addEventListener('click', function () {
                idx = (idx + 1) % images.length;
                renderLb();
            });
        }
        renderLb();
    }

    function openLauncherModal(game) {
        var html =
            '<div style="display:flex;gap:16px;align-items:center;margin-bottom:14px;">' +
                '<img src="' + esc(game.image) + '" style="width:96px;height:60px;object-fit:cover;border-radius:10px;" alt="">' +
                '<div><h4>' + esc(game.name) + '</h4><p style="font-size:13px;color:var(--text-muted);">Dung lượng: ' + esc(game.size) + ' · ' + esc(game.tag) + '</p></div>' +
            '</div>' +
            '<p id="gp-launch-status" style="font-size:14px;color:var(--text-soft);">Đang kiểm tra tệp trò chơi và đồng bộ lưu trữ đám mây...</p>' +
            '<div class="progress-bar"><div class="progress-fill" id="gp-launch-bar"></div></div>' +
            '<div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;margin-top:16px;">' +
                '<a href="arcade.html" class="btn-outline">Chơi Mini-Game Thật</a>' +
                '<button type="button" class="btn" id="gp-launch-ok" disabled>Đang chuẩn bị...</button>' +
            '</div>';
        openModal('Trình Khởi Chạy GamePortal', html);

        var pct = 0;
        var bar = $('#gp-launch-bar', modalBox);
        var st = $('#gp-launch-status', modalBox);
        var okBtn = $('#gp-launch-ok', modalBox);

        var timer = setInterval(function () {
            if (!modalBox.classList.contains('open')) { clearInterval(timer); return; }
            pct = Math.min(100, pct + 16);
            if (bar) { bar.style.width = pct + '%'; }
            if (pct >= 100) {
                clearInterval(timer);
                addPlaytime(game.id, 15);
                if (st) { st.textContent = 'Sẵn sàng! Đã ghi nhận +15 phút trải nghiệm vào hồ sơ của bạn (mô phỏng).'; }
                if (okBtn) {
                    okBtn.disabled = false;
                    okBtn.textContent = 'Đóng Trình Khởi Chạy';
                    okBtn.onclick = closeModal;
                }
            }
        }, 220);
    }

    /* ---------- Xây dựng Thanh Điều Hướng & Chân Trang Thống Nhất ---------- */
    var cartBadge, wishBadge;

    function buildNavbar() {
        var nav = $('.navbar');
        if (!nav) { return; }

        var page = currentFile();
        var user = getUser();
        var curTheme = THEMES.filter(function (x) { return x.id === getTheme(); })[0] || THEMES[0];

        var links = [
            { href: 'index.html', label: 'Trang Chủ' },
            { href: 'featured.html', label: 'Cửa Hàng' },
            { href: 'categories.html', label: 'Thể Loại' },
            { href: 'deals.html', label: 'Ưu Đãi' },
            { href: 'arcade.html', label: 'Mini-Game' },
            { href: 'news.html', label: 'Tin Tức' },
            { href: 'support.html', label: 'Hỗ Trợ' }
        ];

        var navItemsHtml = links.map(function (l) {
            var active = (page === l.href) || (l.href === 'featured.html' && (page === 'game-detail.html' || page.indexOf('chi-tiet-') === 0));
            return '<li><a href="' + l.href + '"' + (active ? ' class="active"' : '') + '>' + l.label + '</a></li>';
        }).join('');

        var accountHtml;
        if (user) {
            var prof = getProfile();
            accountHtml =
                '<div class="user-pill">' +
                    '<button type="button" class="icon-pill-btn" id="gp-user-btn" aria-expanded="false">' +
                        '<span>' + esc((prof && prof.avatar) || '🎮') + '</span>' +
                        '<span class="btn-label-hide-sm">' + esc(user.username) + '</span>' +
                    '</button>' +
                    '<div class="user-menu" id="gp-user-menu">' +
                        '<div style="padding:8px 12px;border-bottom:1px solid var(--border);margin-bottom:4px;font-size:13px;"><strong>' + esc(user.username) + '</strong></div>' +
                        '<a href="library.html">📚 Thư Viện Game</a>' +
                        '<a href="library.html?tab=wishlist">♥ Yêu Thích</a>' +
                        '<a href="library.html?tab=orders">🧾 Lịch Sử Đơn Hàng</a>' +
                        '<a href="library.html?tab=profile">👤 Hồ Sơ & Thành Tựu</a>' +
                        '<button type="button" class="danger-item" id="gp-logout-btn">🚪 Đăng Xuất</button>' +
                    '</div>' +
                '</div>';
        } else {
            accountHtml = '<a href="login.html" class="btn-buy-sm">Đăng Nhập</a>';
        }

        nav.innerHTML =
            '<a href="index.html" class="logo"><span class="logo-mark">GP</span>GAME<span>PORTAL</span></a>' +
            '<ul class="nav-links" id="gp-nav-links">' +
                navItemsHtml +
                '<li class="nav-mobile-extras">' +
                    '<button type="button" class="btn-outline" id="gp-mob-theme">' + curTheme.icon + ' Giao diện: ' + curTheme.label + '</button>' +
                    '<button type="button" class="btn-outline" id="gp-mob-wish">♥ Yêu Thích (<span id="gp-mob-wish-cnt">0</span>)</button>' +
                '</li>' +
            '</ul>' +
            '<div class="nav-actions">' +
                '<button type="button" class="icon-pill-btn" id="gp-search-btn" title="Tìm kiếm nhanh (Ctrl+K)">🔍 <span class="btn-label-hide-sm">Tìm</span> <span class="kbd-hint">Ctrl+K</span></button>' +
                '<button type="button" class="icon-pill-btn nav-hide-xs" id="gp-theme-btn" title="Đổi tông màu giao diện">' + curTheme.icon + ' <span class="btn-label-hide-sm">' + curTheme.label + '</span></button>' +
                '<button type="button" class="icon-pill-btn nav-hide-xs" id="gp-wish-btn" title="Yêu thích">♥ <span class="cart-badge empty" id="gp-wish-badge">0</span></button>' +
                '<button type="button" class="icon-pill-btn" id="gp-cart-btn" title="Giỏ hàng">🛒 <span class="cart-badge empty" id="gp-cart-badge">0</span></button>' +
                accountHtml +
                '<button type="button" class="nav-toggle" id="gp-nav-toggle" aria-label="Mở menu" aria-expanded="false">☰</button>' +
            '</div>';

        cartBadge = $('#gp-cart-badge', nav);
        wishBadge = $('#gp-wish-badge', nav);

        $('#gp-search-btn', nav).addEventListener('click', openSearchModal);
        $('#gp-theme-btn', nav).addEventListener('click', cycleTheme);
        $('#gp-wish-btn', nav).addEventListener('click', function () { openDrawer('wishlist'); });
        $('#gp-cart-btn', nav).addEventListener('click', function () { openDrawer('cart'); });

        var mobThemeBtn = $('#gp-mob-theme', nav);
        if (mobThemeBtn) { mobThemeBtn.addEventListener('click', cycleTheme); }
        var mobWishBtn = $('#gp-mob-wish', nav);
        var navToggle = $('#gp-nav-toggle', nav);
        if (mobWishBtn) {
            mobWishBtn.addEventListener('click', function () {
                nav.classList.remove('nav-open');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.textContent = '☰';
                openDrawer('wishlist');
            });
        }
        navToggle.addEventListener('click', function (e) {
            e.stopPropagation();
            var isOpen = nav.classList.toggle('nav-open');
            navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            navToggle.textContent = isOpen ? '✕' : '☰';
        });

        $('#gp-nav-links', nav).addEventListener('click', function (e) {
            if (e.target.closest('a')) {
                nav.classList.remove('nav-open');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.textContent = '☰';
            }
        });

        document.addEventListener('click', function (e) {
            if (!nav.contains(e.target) && nav.classList.contains('nav-open')) {
                nav.classList.remove('nav-open');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.textContent = '☰';
            }
        });

        var userBtn = $('#gp-user-btn', nav);
        var userMenu = $('#gp-user-menu', nav);
        if (userBtn && userMenu) {
            userBtn.addEventListener('click', function (e) {
                e.stopPropagation();
                var open = userMenu.classList.toggle('open');
                userBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
            });
            document.addEventListener('click', function () {
                userMenu.classList.remove('open');
                userBtn.setAttribute('aria-expanded', 'false');
            });
            $('#gp-logout-btn', nav).addEventListener('click', logout);
        }

        document.addEventListener('keydown', function (e) {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                openSearchModal();
            }
        });
    }

    function buildFooter() {
        var footer = $('.footer');
        if (!footer) { return; }
        footer.innerHTML =
            '<div class="footer-content">' +
                '<div class="footer-brand">' +
                    '<a href="index.html" class="logo"><span class="logo-mark">GP</span>GAME<span>PORTAL</span></a>' +
                    '<p>Nền tảng khám phá, mua sắm và trải nghiệm game thế hệ mới với giao diện hiện đại, viết hoàn toàn bằng JavaScript cơ bản.</p>' +
                '</div>' +
                '<div class="footer-links">' +
                    '<h4>Khám Phá</h4>' +
                    '<ul>' +
                        '<li><a href="index.html">Trang Chủ</a></li>' +
                        '<li><a href="featured.html">Cửa Hàng 24 Game</a></li>' +
                        '<li><a href="categories.html">Thể Loại Game</a></li>' +
                        '<li><a href="deals.html">Ưu Đãi & Coupon</a></li>' +
                    '</ul>' +
                '</div>' +
                '<div class="footer-links">' +
                    '<h4>Tính Năng</h4>' +
                    '<ul>' +
                        '<li><a href="arcade.html">Mini-Game Arcade</a></li>' +
                        '<li><a href="news.html">Tin Tức & Hướng Dẫn</a></li>' +
                        '<li><a href="library.html">Thư Viện & Hồ Sơ</a></li>' +
                        '<li><a href="support.html">Hỗ Trợ & FAQ</a></li>' +
                    '</ul>' +
                '</div>' +
                '<div class="footer-social">' +
                    '<h4>Kết Nối Cộng Đồng</h4>' +
                    '<ul>' +
                        '<li><a href="https://www.facebook.com/profile.php?id=61569557705372" target="_blank" rel="noopener noreferrer">Facebook</a></li>' +
                        '<li><a href="https://discord.gg/3CeY6CC4q" target="_blank" rel="noopener noreferrer">Discord</a></li>' +
                        '<li><a href="https://www.youtube.com/@DUCMINHDUCMINH-u1c" target="_blank" rel="noopener noreferrer">YouTube</a></li>' +
                        '<li><a href="login.html">Tài Khoản Thành Viên</a></li>' +
                    '</ul>' +
                '</div>' +
            '</div>' +
            '<div class="footer-bottom">' +
                '<p>&copy; 2026 GamePortal. Dự án Cổng Game Hiện Đại (Vanilla JS).</p>' +
                '<p>24 Tựa Game · 4 Mini-Game Arcade · Lưu Trữ Cục Bộ</p>' +
            '</div>';
    }

    /* ---------- Ảnh lỗi ---------- */
    function initImages() {
        function mark(img) { img.classList.add('img-missing'); }
        $$('img').forEach(function (img) {
            if (img.complete && img.naturalWidth === 0) { mark(img); }
        });
        document.addEventListener('error', function (e) {
            var img = e.target;
            if (!img || img.tagName !== 'IMG') { return; }
            if (!img.dataset.triedSvg && /\.jpe?g(?:$|\?)/i.test(img.getAttribute('src') || '')) {
                img.dataset.triedSvg = '1';
                img.src = img.src.replace(/\.jpe?g(?=$|\?)/i, '.svg');
                return;
            }
            mark(img);
        }, true);
    }

    /* ---------- Render & Đồng Bộ Trạng Thái Thẻ Game ---------- */
    var bindings = [];

    function bindGame(game, buyBtn, cartBtn, wishBtn) {
        if (!game) { return; }
        if (buyBtn) {
            buyBtn.addEventListener('click', function () { buyNow(game); });
        }
        if (cartBtn) {
            cartBtn.addEventListener('click', function () {
                if (inCart(game.id)) { openDrawer('cart'); }
                else { addToCart(game, true); }
            });
        }
        if (wishBtn) {
            wishBtn.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                toggleWishlist(game.id);
            });
        }
        bindings.push({ game: game, buy: buyBtn || null, cart: cartBtn || null, wish: wishBtn || null });
    }

    function createCard(game) {
        var card = document.createElement('article');
        card.className = 'card';

        var badges = '';
        if (game.discount > 0) {
            badges += '<span class="badge-pill badge-discount">-' + game.discount + '%</span>';
        }
        if (game.price === 0) {
            badges += '<span class="badge-pill badge-free">Miễn Phí</span>';
        } else if (game.badge === 'Hot') {
            badges += '<span class="badge-pill badge-hot">HOT</span>';
        } else if (game.badge === 'Mới') {
            badges += '<span class="badge-pill badge-new">MỚI</span>';
        }

        var platHtml = (game.platforms || ['PC']).map(function (p) {
            return '<span class="platform-chip">' + esc(p) + '</span>';
        }).join('');

        var priceHtml = '<div class="price-wrap">' +
            (game.discount > 0 ? '<span class="price-old">' + formatPrice(game.originalPrice) + '</span>' : '') +
            '<span class="price' + (game.price === 0 ? ' is-free' : '') + '">' + formatPrice(game.price) + '</span>' +
        '</div>';

        card.innerHTML =
            '<div class="card-media">' +
                '<a href="' + esc(game.href) + '">' +
                    '<img src="' + esc(game.image) + '" alt="' + esc(game.name) + '" loading="lazy">' +
                '</a>' +
                '<div class="card-badges">' + badges + '</div>' +
                '<button type="button" class="wish-btn" aria-label="Yêu thích ' + esc(game.name) + '">♡</button>' +
            '</div>' +
            '<div class="card-body">' +
                '<div class="card-meta-top">' +
                    '<span class="tag">' + esc(game.tag) + '</span>' +
                    '<span class="card-rating">★ ' + getAverageRating(game) + '</span>' +
                '</div>' +
                '<h3><a class="card-title-link" href="' + esc(game.href) + '">' + esc(game.name) + '</a></h3>' +
                '<p>' + esc(game.tagline || game.description) + '</p>' +
                '<div class="platform-row">' + platHtml + '</div>' +
                '<div class="card-footer">' +
                    priceHtml +
                    '<div class="card-actions">' +
                        '<a href="' + esc(game.href) + '" class="btn-outline">Chi Tiết</a>' +
                        (game.price > 0 ? '<button type="button" class="btn-icon-sq js-cart-btn" title="Thêm vào giỏ">🛒</button>' : '') +
                        '<button type="button" class="btn-buy-sm js-buy-btn">' + (game.price === 0 ? 'Tải Về' : 'Mua') + '</button>' +
                    '</div>' +
                '</div>' +
            '</div>';

        bindGame(
            game,
            $('.js-buy-btn', card),
            $('.js-cart-btn', card),
            $('.wish-btn', card)
        );
        return card;
    }

    function refreshStates() {
        if (cartBadge) {
            var cn = getCart().length;
            cartBadge.textContent = cn;
            cartBadge.classList.toggle('empty', cn === 0);
        }
        if (wishBadge) {
            var wn = getWishlist().length;
            wishBadge.textContent = wn;
            wishBadge.classList.toggle('empty', wn === 0);
        }
        var mobWishCnt = $('#gp-mob-wish-cnt');
        if (mobWishCnt) {
            mobWishCnt.textContent = getWishlist().length;
        }

        bindings.forEach(function (b) {
            var owned = isOwned(b.game.id);
            var free = b.game.price === 0;
            var wished = isWishlisted(b.game.id);

            if (b.buy) {
                if (owned) {
                    b.buy.textContent = 'Đã Sở Hữu';
                    b.buy.disabled = true;
                } else {
                    b.buy.textContent = free ? 'Tải Về' : (b.buy.classList.contains('buy-btn') ? 'Mua Ngay' : 'Mua');
                    b.buy.disabled = false;
                }
            }

            if (b.cart) {
                b.cart.style.display = (owned || free) ? 'none' : '';
                if (b.cart.classList.contains('cart-btn')) {
                    b.cart.textContent = inCart(b.game.id) ? 'Đã Có Trong Giỏ — Xem Giỏ Hàng' : 'Thêm Vào Giỏ Hàng';
                } else {
                    b.cart.classList.toggle('active', inCart(b.game.id));
                    b.cart.title = inCart(b.game.id) ? 'Xem trong giỏ hàng' : 'Thêm vào giỏ hàng';
                }
            }

            if (b.wish) {
                b.wish.classList.toggle('active', wished);
                if (b.wish.classList.contains('wish-btn')) {
                    b.wish.textContent = wished ? '♥' : '♡';
                } else {
                    b.wish.textContent = wished ? '♥ Đã Yêu Thích' : '♡ Yêu Thích';
                }
            }
        });

        if (drawerView) { renderDrawer(); }
    }

    /* ---------- Hỗ trợ trang chi tiết (cả game-detail.html lẫn chi-tiet-*.html cũ) ---------- */
    function initDetail(id) {
        var game = byId(id);
        var buy = $('.buy-btn');
        var cart = $('.cart-btn');
        if (!game || !buy) { return; }

        var box = $('.purchase-box');
        if (box) {
            var shown = $('.price-large', box);
            if (shown) { shown.textContent = formatPrice(game.price); }
            if (game.price === 0 && cart) { cart.style.display = 'none'; }
        }

        // Thêm nút Yêu thích & Chia sẻ vào purchase-box nếu là trang chi-tiet-* cũ
        var wishBtn = $('.js-detail-wish');
        if (box && !wishBtn) {
            var extra = document.createElement('div');
            extra.className = 'detail-extra-actions';
            extra.innerHTML =
                '<button type="button" class="btn-outline js-detail-wish">♡ Yêu Thích</button>' +
                '<button type="button" class="btn-outline js-detail-share">🔗 Chia Sẻ</button>';
            var note = $('.purchase-note', box);
            if (note) { box.insertBefore(extra, note); }
            else { box.appendChild(extra); }
            wishBtn = $('.js-detail-wish', box);
            $('.js-detail-share', box).addEventListener('click', function () {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(location.href);
                }
                toast('Đã sao chép liên kết game "' + game.name + '"!', 'success');
            });
        }

        // Kích hoạt Lightbox cho ảnh gallery
        var galleryImgs = $$('.gallery img');
        if (galleryImgs.length) {
            var srcs = galleryImgs.map(function (im) { return im.getAttribute('src'); });
            galleryImgs.forEach(function (im, idx) {
                im.addEventListener('click', function () { openLightbox(srcs, idx, game.name); });
            });
        }

        // Nếu là trang chi-tiet-*.html cũ chưa có nút xem bản đầy đủ, thêm gợi ý mở tab cấu hình & đánh giá
        if (!$('#detail-main-col')) {
            var dm = $('.detail-main');
            if (dm && !$('.js-legacy-upgrade', dm)) {
                var tip = document.createElement('div');
                tip.className = 'support-card js-legacy-upgrade';
                tip.style.marginTop = '28px';
                tip.innerHTML =
                    '<h3 style="margin-bottom:8px;">Xem Cấu Hình &amp; Đánh Giá Cộng Đồng</h3>' +
                    '<p style="color:var(--text-muted);font-size:14px;margin-bottom:12px;">Khám phá bảng cấu hình tối thiểu/đề nghị, bình luận đánh giá sao và game liên quan trên trang chi tiết mới.</p>' +
                    '<a href="' + esc(game.href) + '" class="btn">Mở Giao Diện Chi Tiết Đầy Đủ &rarr;</a>';
                dm.appendChild(tip);
            }
        }

        bindGame(game, buy, cart, wishBtn);
        refreshStates();
        initMobileBuyBar(game, buy, box);
    }

    /* ---------- Thanh mua hàng cố định ở đáy màn hình (điện thoại) ----------
       Khung giá/nút mua nằm cuối trang chi tiết nên trên điện thoại phải cuộn rất xa.
       Thanh này luôn hiện giá + nút Mua, và tự ẩn khi khung mua gốc đã nằm trong màn hình.
       CSS chỉ hiển thị nó ở màn hình <= 860px. */
    function initMobileBuyBar(game, buy, box) {
        if (!box || !buy || $('.mobile-buy-bar')) { return; }

        var bar = document.createElement('div');
        bar.className = 'mobile-buy-bar';
        bar.innerHTML =
            '<div class="mbb-price">' +
                (game.discount > 0 ? '<s>' + formatPrice(game.originalPrice) + '</s>' : '') +
                '<strong>' + formatPrice(game.price) + '</strong>' +
            '</div>' +
            '<button type="button" class="btn mbb-btn"></button>';
        document.body.appendChild(bar);
        document.body.classList.add('has-buy-bar');

        var btn = $('.mbb-btn', bar);
        function sync() {
            btn.textContent = buy.textContent;
            btn.disabled = buy.disabled;
        }
        sync();
        btn.addEventListener('click', function () { buy.click(); });

        // Nút mua gốc đổi chữ/trạng thái (Đã Sở Hữu...) thì thanh này đổi theo
        if (window.MutationObserver) {
            new MutationObserver(sync).observe(buy, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['disabled'] });
        }

        // Ẩn thanh khi khung mua gốc đang hiển thị
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (entries) {
                bar.classList.toggle('is-hidden', entries[0].isIntersecting);
            }, { threshold: 0.15 }).observe(box);
        }
    }

    /* ---------- Trợ Lý Chatbot GamePortal ---------- */
    var TOPICS = [
        { re: /sci-?fi|khong gian|vu tru|mo phong/,  tags: ['Sci-Fi', 'Mô Phỏng'] },
        { re: /souls/,                               tags: ['Souls-like'] },
        { re: /kinh di|sinh ton|ma|horror/,          tags: ['Kinh Dị', 'Sinh Tồn'] },
        { re: /indie|giai do|puzzle|nhe/,            tags: ['Indie', 'Giải Đố'] },
        { re: /dua xe|racing|\bdua\b/,               tags: ['Đua Xe'] },
        { re: /ban sung|shooter|fps|moba/,           tags: ['Tactical FPS', 'Bắn Súng', 'MOBA'] },
        { re: /the thao|bong da|bong ro|sport/,      tags: ['Thể Thao'] },
        { re: /chien thuat|strategy/,                tags: ['Chiến Thuật', 'Sci-Fi'] },
        { re: /fantasy|phieu luu|nhap vai|rpg/,      tags: ['Fantasy', 'Hành Động RPG', 'Souls-like'] }
    ];

    function suggest(list) {
        return 'Gợi ý (' + list.length + ' game): ' + list.slice(0, 5).map(function (g) {
            return g.name + ' (' + formatPrice(g.price) + ')';
        }).join(', ') + '.';
    }

    function replyTo(raw) {
        var q = normalize(raw.trim());
        if (!q) { return 'Bạn muốn hỏi về game, ưu đãi, mã giảm giá hay mini-game?'; }

        if (/^(hi|hello|chao|xin chao|hey)\b/.test(q)) {
            var user = getUser();
            return 'Chào ' + (user ? user.username : 'bạn') + '! Hiện GamePortal có ' + GAMES.length + ' tựa game & 4 mini-game chơi trực tiếp. Hỏi mình tên game, mã giảm giá hoặc thể loại bạn thích nhé!';
        }

        if (/ma giam|coupon|khuyen mai|giam gia|sale|uu dai/.test(q)) {
            var codes = Object.keys(COUPONS).map(function (c) { return c + ' (-' + Math.round(COUPONS[c].rate * 100) + '%)'; });
            return 'Hiện có 4 mã giảm giá: ' + codes.join(', ') + '. Mở Giỏ Hàng hoặc vào trang Ưu Đãi để bấm áp dụng nhanh nhé!';
        }

        if (/mini|arcade|choi ngay|choi thu/.test(q)) {
            return 'Bạn vào mục Mini-Game trên thanh menu (arcade.html) để chơi ngay 4 game JS thuần: Neon Snake, Aim Target Pro, Cyber Memory và Đập Gạch Neon!';
        }

        if (/dang nhap|dang ky|tai khoan|demo/.test(q)) {
            return 'Vào trang Đăng Nhập và bấm nút "Đăng Nhập Nhanh (Tài Khoản Demo)" để trải nghiệm ngay Giỏ Hàng, Thư Viện và Đánh Giá game không cần tạo mới.';
        }

        if (/mien phi|free/.test(q)) {
            var free = GAMES.filter(function (g) { return g.price === 0; });
            return 'Game miễn phí 100%: ' + free.map(function (g) { return g.name + ' (' + g.tag + ')'; }).join(', ') + '.';
        }

        var named = GAMES.filter(function (g) { return q.indexOf(normalize(g.name)) !== -1; });
        if (named.length) {
            return named.map(function (g) {
                return g.name + ' [' + g.tag + '] — Giá: ' + formatPrice(g.price) + (g.discount ? ' (đang giảm ' + g.discount + '%)' : '') + ', Đánh giá: ★ ' + getAverageRating(g) + '.';
            }).join(' ');
        }

        for (var i = 0; i < TOPICS.length; i++) {
            if (TOPICS[i].re.test(q)) {
                var found = gamesByTags(TOPICS[i].tags);
                if (found.length) { return suggest(found); }
            }
        }

        if (/the loai|loai game|category/.test(q)) {
            return 'Có 6 nhóm thể loại: ' + CATS.map(function (c) { return c.label; }).join(', ') + '.';
        }

        if (/\bgia\b|bao nhieu|re nhat|dat nhat|price/.test(q)) {
            var sorted = GAMES.slice().sort(function (a, b) { return a.price - b.price; });
            var last = sorted[sorted.length - 1];
            if (/re nhat/.test(q)) { return 'Rẻ nhất là ' + sorted[0].name + ' (' + formatPrice(sorted[0].price) + ').'; }
            if (/dat nhat/.test(q)) { return 'Cao nhất là ' + last.name + ' (' + formatPrice(last.price) + ').'; }
            return 'Kho game có ' + GAMES.length + ' tựa, từ Miễn Phí đến ' + formatPrice(last.price) + '.';
        }

        var loose = GAMES.filter(function (g) {
            return normalize(g.name).split(/\s+/).some(function (w) { return w.length > 3 && q.indexOf(w) !== -1; });
        });
        if (loose.length) {
            return 'Có phải bạn tìm: ' + loose.map(function (g) { return g.name + ' (' + formatPrice(g.price) + ')'; }).join('; ') + '?';
        }

        return 'Thử hỏi mình: "Game miễn phí", "Mã giảm giá", "Game sinh tồn", "Mini-game", hoặc tên một tựa game cụ thể nhé!';
    }

    function initChat() {
        var root = document.createElement('div');
        root.className = 'chat-widget';
        root.innerHTML =
            '<button type="button" class="chat-toggle" aria-expanded="false" aria-controls="chat-panel" aria-label="Mở trợ lý GamePortal">' +
                '<span aria-hidden="true">💬</span>' +
                '<span class="chat-toggle-label">Trợ lý</span>' +
            '</button>' +
            '<section class="chat-panel" id="chat-panel" hidden aria-label="Trợ lý GamePortal">' +
                '<header class="chat-head">' +
                    '<div><strong>Trợ lý GamePortal</strong><p>Hỗ trợ 24 game, ưu đãi & mini-game</p></div>' +
                    '<button type="button" class="chat-close" aria-label="Đóng trò chuyện">&times;</button>' +
                '</header>' +
                '<div class="chat-log" role="log" aria-live="polite"></div>' +
                '<div class="chat-quick">' +
                    '<button type="button">Mã giảm giá</button>' +
                    '<button type="button">Game miễn phí</button>' +
                    '<button type="button">Mini-game</button>' +
                '</div>' +
                '<form class="chat-form">' +
                    '<input type="text" maxlength="240" placeholder="Nhập câu hỏi..." aria-label="Tin nhắn">' +
                    '<button type="submit" class="btn">Gửi</button>' +
                '</form>' +
            '</section>';
        document.body.appendChild(root);

        var panel = $('.chat-panel', root);
        var toggle = $('.chat-toggle', root);
        var log = $('.chat-log', root);
        var form = $('.chat-form', root);
        var input = $('input', form);
        var history = load(KEY.chat, [], sessionStorage);

        function render(text, who) {
            var row = document.createElement('div');
            row.className = 'chat-msg chat-msg-' + who;
            var bubble = document.createElement('p');
            bubble.textContent = text;
            row.appendChild(bubble);
            log.appendChild(row);
            log.scrollTop = log.scrollHeight;
        }

        function addMsg(text, who) {
            render(text, who);
            history.push({ who: who, text: text });
            save(KEY.chat, history.slice(-40), sessionStorage);
        }

        function ask(text) {
            var message = text.trim();
            if (!message) { return; }
            addMsg(message, 'user');
            input.value = '';
            setTimeout(function () { addMsg(replyTo(message), 'bot'); }, 240);
        }

        function setOpen(open, focus) {
            panel.hidden = !open;
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            root.classList.toggle('open', open);
            save(KEY.chatOpen, open, sessionStorage);
            if (open) {
                if (!history.length) {
                    addMsg('Xin chào! Mình có thể gợi ý 24 tựa game, mã giảm giá CYBER25 hoặc chỉ đường tới khu Mini-Game.', 'bot');
                }
                if (focus !== false) { input.focus(); }
            }
        }

        history.forEach(function (m) { render(m.text, m.who); });
        if (load(KEY.chatOpen, false, sessionStorage)) { setOpen(true, false); }

        toggle.addEventListener('click', function () { setOpen(panel.hidden); });
        $('.chat-close', root).addEventListener('click', function () { setOpen(false); });
        root.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && !panel.hidden) { setOpen(false); toggle.focus(); }
        });
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            ask(input.value);
        });
        $('.chat-quick', root).addEventListener('click', function (e) {
            var btn = e.target.closest('button');
            if (btn) { ask(btn.textContent); }
        });
    }

    /* ---------- Khởi động ---------- */
    function start(pageInit) {
        buildNavbar();
        buildFooter();
        buildDrawer();
        buildModal();
        initImages();
        if (typeof pageInit === 'function') { pageInit(); }
        initChat();
        refreshStates();

        window.addEventListener('storage', function (e) {
            if (e.key === KEY.session || e.key === KEY.theme) { location.reload(); return; }
            refreshStates();
        });
    }

    window.GP = {
        KEY: KEY,
        start: start,
        games: GAMES,
        categories: CATS,
        coupons: COUPONS,
        news: NEWS,
        byId: byId,
        idFromHref: idFromHref,
        categoryObj: categoryObj,
        categoryOf: categoryOf,
        gamesByTags: gamesByTags,
        relatedGames: relatedGames,
        normalize: normalize,
        esc: esc,
        load: load,
        save: save,
        formatPrice: formatPrice,
        parsePrice: parsePrice,
        toast: toast,
        getUser: getUser,
        register: register,
        login: login,
        loginDemo: loginDemo,
        logout: logout,
        requireLogin: requireLogin,
        popNextPage: popNextPage,
        getLibrary: getLibrary,
        isOwned: isOwned,
        getWishlist: getWishlist,
        isWishlisted: isWishlisted,
        toggleWishlist: toggleWishlist,
        getOrders: getOrders,
        getProfile: getProfile,
        saveProfile: saveProfile,
        addPlaytime: addPlaytime,
        getReviews: getReviews,
        addReview: addReview,
        getAverageRating: getAverageRating,
        setCoupon: setCoupon,
        addToCart: addToCart,
        bindGame: bindGame,
        createCard: createCard,
        buyNow: buyNow,
        openDrawer: openDrawer,
        openModal: openModal,
        closeModal: closeModal,
        openLightbox: openLightbox,
        openLauncherModal: openLauncherModal,
        initDetail: initDetail,
        refreshStates: refreshStates
    };
})();
