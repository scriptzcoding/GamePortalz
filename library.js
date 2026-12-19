/* =====================================================
   GamePortal - library.js (Thư Viện, Yêu Thích, Đơn Hàng, Hồ Sơ)
   ===================================================== */
GP.start(function () {
    'use strict';

    var banner = document.getElementById('profile-banner');
    var tabsBox = document.getElementById('lib-tabs');
    var content = document.getElementById('lib-content');
    if (!content) { return; }

    var params = new URLSearchParams(location.search);
    var activeTab = params.get('tab') || 'library';
    var validTabs = ['library', 'wishlist', 'orders', 'profile'];
    if (validTabs.indexOf(activeTab) === -1) { activeTab = 'library'; }

    function renderBanner() {
        var user = GP.getUser();
        var wishCount = GP.getWishlist().length;

        if (!user) {
            banner.innerHTML =
                '<div class="profile-identity">' +
                    '<div class="profile-avatar">👤</div>' +
                    '<div><h2>Khách GamePortal</h2><p style="color:var(--text-muted);">Đăng nhập để đồng bộ thư viện game, lịch sử đơn hàng và thành tựu của bạn.</p></div>' +
                '</div>' +
                '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
                    '<a href="login.html" class="btn">Đăng Nhập / Đăng Ký</a>' +
                    '<button type="button" class="btn-outline" id="lib-demo-btn">Dùng Thử Tài Khoản Demo</button>' +
                '</div>';
            var demoBtn = document.getElementById('lib-demo-btn');
            if (demoBtn) {
                demoBtn.addEventListener('click', function () {
                    GP.loginDemo();
                    GP.toast('Đã đăng nhập tài khoản Demo!', 'success');
                    setTimeout(function () { location.reload(); }, 400);
                });
            }
            return;
        }

        var prof = GP.getProfile();
        var lib = GP.getLibrary();
        var orders = GP.getOrders();
        var ptMap = prof.playtime || {};
        var totalMins = Object.keys(ptMap).reduce(function (s, k) { return s + (ptMap[k] || 0); }, 0);

        banner.innerHTML =
            '<div class="profile-identity">' +
                '<div class="profile-avatar">' + GP.esc(prof.avatar || '🎮') + '</div>' +
                '<div>' +
                    '<h2>' + GP.esc(prof.displayName || user.username) + '</h2>' +
                    '<p style="color:var(--text-muted);font-size:14px;">' + GP.esc(prof.bio) + '</p>' +
                '</div>' +
            '</div>' +
            '<div class="profile-stats-row">' +
                '<div class="stat-pill"><strong>' + lib.length + '</strong><span>Game Sở Hữu</span></div>' +
                '<div class="stat-pill"><strong>' + wishCount + '</strong><span>Yêu Thích</span></div>' +
                '<div class="stat-pill"><strong>' + orders.length + '</strong><span>Đơn Hàng</span></div>' +
                '<div class="stat-pill"><strong>' + totalMins + 'p</strong><span>Thời Gian Chơi</span></div>' +
            '</div>';
    }

    function renderTab() {
        Array.prototype.forEach.call(tabsBox.querySelectorAll('.chip'), function (b) {
            b.classList.toggle('active', b.getAttribute('data-ltab') === activeTab);
        });

        var user = GP.getUser();

        /* ----- TAB 1: THƯ VIỆN GAME ----- */
        if (activeTab === 'library') {
            if (!user) {
                content.innerHTML = '<div class="no-result"><p style="margin-bottom:16px;">Bạn cần đăng nhập để xem thư viện game đã sở hữu.</p><a href="login.html" class="btn">Đi Tới Đăng Nhập</a></div>';
                return;
            }
            var lib = GP.getLibrary();
            if (!lib.length) {
                content.innerHTML = '<div class="no-result"><p style="margin-bottom:16px;">Thư viện game của bạn đang trống. Nhận ngay game miễn phí hoặc mua game tại Cửa Hàng!</p><a href="featured.html" class="btn">Khám Phá Cửa Hàng</a></div>';
                return;
            }
            var prof = GP.getProfile();
            var pt = (prof && prof.playtime) || {};
            var grid = document.createElement('div');
            grid.className = 'grid-container';

            lib.forEach(function (item) {
                var game = GP.byId(item.id) || item;
                var card = document.createElement('article');
                card.className = 'card';
                card.innerHTML =
                    '<div class="card-media"><a href="' + GP.esc(game.href) + '"><img src="' + GP.esc(game.image) + '" alt="' + GP.esc(game.name) + '"></a></div>' +
                    '<div class="card-body">' +
                        '<div class="card-meta-top"><span class="tag">' + GP.esc(game.tag) + '</span><span style="font-size:12px;color:var(--text-muted);">Đã chơi: ' + (pt[game.id] || 0) + ' phút</span></div>' +
                        '<h3>' + GP.esc(game.name) + '</h3>' +
                        '<p>Thêm ngày: ' + new Date(item.date).toLocaleDateString('vi-VN') + ' · Thanh toán: ' + GP.formatPrice(item.paid) + '</p>' +
                        '<div class="card-footer">' +
                            '<a href="' + GP.esc(game.href) + '" class="btn-outline">Chi Tiết</a>' +
                            '<button type="button" class="btn-buy-sm js-play-lib">▶ Chơi / Tải</button>' +
                        '</div>' +
                    '</div>';
                card.querySelector('.js-play-lib').addEventListener('click', function () {
                    GP.openLauncherModal(game);
                });
                grid.appendChild(card);
            });
            content.innerHTML = '';
            content.appendChild(grid);
            return;
        }

        /* ----- TAB 2: YÊU THÍCH (WISHLIST) ----- */
        if (activeTab === 'wishlist') {
            var wishIds = GP.getWishlist();
            if (!wishIds.length) {
                content.innerHTML = '<div class="no-result"><p style="margin-bottom:16px;">Danh sách yêu thích đang trống. Bấm ♡ trên bất kỳ tựa game nào để lưu lại!</p><a href="featured.html" class="btn">Xem Game Nổi Bật</a></div>';
                return;
            }
            var wGrid = document.createElement('div');
            wGrid.className = 'grid-container';
            wishIds.forEach(function (id) {
                var g = GP.byId(id);
                if (g) { wGrid.appendChild(GP.createCard(g)); }
            });
            content.innerHTML = '';
            content.appendChild(wGrid);
            GP.refreshStates();
            return;
        }

        /* ----- TAB 3: LỊCH SỬ ĐƠN HÀNG ----- */
        if (activeTab === 'orders') {
            if (!user) {
                content.innerHTML = '<div class="no-result"><p style="margin-bottom:16px;">Vui lòng đăng nhập để xem hóa đơn đã mua.</p><a href="login.html" class="btn">Đăng Nhập</a></div>';
                return;
            }
            var orders = GP.getOrders();
            if (!orders.length) {
                content.innerHTML = '<div class="no-result"><p>Bạn chưa có đơn hàng nào.</p></div>';
                return;
            }
            content.innerHTML = '<div class="orders-list">' + orders.map(function (o) {
                var itemsHtml = (o.items || []).map(function (it) {
                    return '<li style="display:flex;justify-content:space-between;padding:6px 0;font-size:14px;"><span>' + GP.esc(it.name) + '</span><span>' + GP.formatPrice(it.paid) + '</span></li>';
                }).join('');
                return '<div class="order-card">' +
                    '<div class="order-head">' +
                        '<div><strong>Mã đơn: ' + GP.esc(o.id) + '</strong><p style="font-size:12px;color:var(--text-muted);">' + new Date(o.date).toLocaleString('vi-VN') + ' · ' + GP.esc(o.method) + '</p></div>' +
                        '<div style="text-align:right;"><span class="tag" style="color:var(--success);border-color:rgba(16,185,129,0.4);">Hoàn tất</span><div style="font-weight:800;font-size:17px;color:var(--accent);margin-top:4px;">' + GP.formatPrice(o.total) + '</div></div>' +
                    '</div>' +
                    '<ul style="list-style:none;">' + itemsHtml + '</ul>' +
                    (o.coupon ? '<p style="font-size:12px;color:var(--success);margin-top:8px;">Đã áp dụng mã: ' + GP.esc(o.coupon) + ' (-' + GP.formatPrice(o.discount) + ')</p>' : '') +
                '</div>';
            }).join('') + '</div>';
            return;
        }

        /* ----- TAB 4: HỒ SƠ & THÀNH TỰU ----- */
        if (activeTab === 'profile') {
            if (!user) {
                content.innerHTML = '<div class="no-result"><p style="margin-bottom:16px;">Đăng nhập để tùy chỉnh hồ sơ cá nhân.</p><a href="login.html" class="btn">Đăng Nhập</a></div>';
                return;
            }
            var prof = GP.getProfile();
            var avatars = ['🎮', '⚡', '🦊', '🐉', '🚀', '👑', '👾', '🛡️'];
            var scores = GP.load(GP.KEY.arcade, {});
            var ownedCnt = GP.getLibrary().length;
            var ordCnt = GP.getOrders().length;

            var achs = [
                { icon: '🎉', name: 'Tân Binh GamePortal', desc: 'Đăng nhập tài khoản thành viên', ok: true },
                { icon: '📚', name: 'Nhà Sưu Tập', desc: 'Sở hữu ít nhất 2 tựa game trong thư viện', ok: ownedCnt >= 2 },
                { icon: '🛍️', name: 'Khách Hàng Thân Thiết', desc: 'Hoàn tất ít nhất 1 đơn hàng', ok: ordCnt >= 1 },
                { icon: '🐍', name: 'Cao Thủ Arcade', desc: 'Đạt tối thiểu 50 điểm ở một Mini-Game', ok: (scores.snake || 0) >= 50 || (scores.aim || 0) >= 50 || (scores.breaker || 0) >= 50 }
            ];

            content.innerHTML =
                '<div class="support-grid">' +
                    '<form class="profile-form" id="profile-save-form">' +
                        '<h3>Chỉnh Sửa Hồ Sơ</h3>' +
                        '<div class="input-group"><label>Chọn Biểu Tượng Đại Diện</label><div class="avatar-choices" id="avatar-choices">' +
                            avatars.map(function (av) {
                                return '<button type="button" class="avatar-choice' + (prof.avatar === av ? ' active' : '') + '" data-av="' + av + '">' + av + '</button>';
                            }).join('') +
                        '</div></div>' +
                        '<div class="input-group"><label for="prof-name">Tên Hiển Thị</label><input type="text" id="prof-name" value="' + GP.esc(prof.displayName) + '"></div>' +
                        '<div class="input-group"><label for="prof-bio">Giới Thiệu Bản Thân</label><textarea id="prof-bio" rows="3">' + GP.esc(prof.bio) + '</textarea></div>' +
                        '<button type="submit" class="btn">Lưu Thay Đổi</button>' +
                    '</form>' +
                    '<div class="support-card">' +
                        '<h3 style="margin-bottom:14px;">Thành Tựu Cá Nhân</h3>' +
                        '<div style="display:flex;flex-direction:column;gap:10px;">' +
                            achs.map(function (a) {
                                return '<div style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:10px;border:1px solid var(--border);background:var(--bg-input);opacity:' + (a.ok ? '1' : '0.45') + ';">' +
                                    '<span style="font-size:24px;">' + a.icon + '</span>' +
                                    '<div style="flex:1;"><strong>' + a.name + '</strong><p style="font-size:12px;color:var(--text-muted);">' + a.desc + '</p></div>' +
                                    '<span class="tag">' + (a.ok ? 'Đã Mở' : 'Chưa Mở') + '</span>' +
                                '</div>';
                            }).join('') +
                        '</div>' +
                    '</div>' +
                '</div>';

            var chosenAv = prof.avatar || '🎮';
            var avBox = document.getElementById('avatar-choices');
            avBox.addEventListener('click', function (e) {
                var btn = e.target.closest('.avatar-choice');
                if (!btn) { return; }
                chosenAv = btn.getAttribute('data-av');
                Array.prototype.forEach.call(avBox.querySelectorAll('.avatar-choice'), function (x) {
                    x.classList.toggle('active', x === btn);
                });
            });

            document.getElementById('profile-save-form').addEventListener('submit', function (e) {
                e.preventDefault();
                GP.saveProfile({
                    displayName: document.getElementById('prof-name').value.trim() || user.username,
                    bio: document.getElementById('prof-bio').value.trim(),
                    avatar: chosenAv
                });
                renderBanner();
                GP.toast('Đã cập nhật hồ sơ thành công!', 'success');
            });
        }
    }

    if (tabsBox) {
        tabsBox.addEventListener('click', function (e) {
            var btn = e.target.closest('[data-ltab]');
            if (!btn) { return; }
            activeTab = btn.getAttribute('data-ltab');
            renderTab();
        });
    }

    renderBanner();
    renderTab();
});
