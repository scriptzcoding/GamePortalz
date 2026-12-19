/* =====================================================
   GamePortal - support.js (Hỗ Trợ, FAQ & Kiểm Tra PC)
   ===================================================== */
GP.start(function () {
    'use strict';

    var faqList = document.getElementById('faq-list');
    var faqSearch = document.getElementById('faq-search');
    var specBtn = document.getElementById('spec-check-btn');
    var specResult = document.getElementById('spec-check-result');
    var ticketForm = document.getElementById('support-ticket-form');
    var ticketListEl = document.getElementById('support-ticket-list');

    /* ----- FAQ Accordion ----- */
    function renderFaq(filter) {
        if (!faqList) { return; }
        var q = GP.normalize((filter || '').trim());
        var list = (window.GP_FAQS || []).filter(function (f) {
            return !q || GP.normalize(f.q + ' ' + f.a).indexOf(q) !== -1;
        });

        if (!list.length) {
            faqList.innerHTML = '<p class="no-result">Không tìm thấy câu hỏi phù hợp.</p>';
            return;
        }

        faqList.innerHTML = list.map(function (f, idx) {
            return '<div class="faq-item' + (idx === 0 && !q ? ' open' : '') + '">' +
                '<button type="button" class="faq-q"><span>' + GP.esc(f.q) + '</span><span>+</span></button>' +
                '<div class="faq-a">' + GP.esc(f.a) + '</div>' +
            '</div>';
        }).join('');
    }

    if (faqList) {
        faqList.addEventListener('click', function (e) {
            var btn = e.target.closest('.faq-q');
            if (!btn) { return; }
            btn.parentElement.classList.toggle('open');
        });
        renderFaq('');
    }

    if (faqSearch) {
        faqSearch.addEventListener('input', function () { renderFaq(faqSearch.value); });
    }

    /* ----- Kiểm Tra Cấu Hình Nhanh ----- */
    if (specBtn && specResult) {
        specBtn.addEventListener('click', function () {
            var ram = parseInt(document.getElementById('spec-ram').value, 10);
            var gpuTier = parseInt(document.getElementById('spec-gpu').value, 10);
            var compatible = GP.games.filter(function (g) {
                var needRam = parseInt(String(g.minSpecs.ram).replace(/\D/g, ''), 10) || 8;
                return ram >= needRam && (gpuTier >= 2 || needRam <= 8);
            });
            specResult.innerHTML =
                '<p style="color:var(--success);font-weight:700;margin-bottom:8px;">Máy của bạn chạy mượt ' + compatible.length + ' / ' + GP.games.length + ' tựa game trên GamePortal!</p>' +
                '<p style="font-size:13px;color:var(--text-muted);">Gợi ý phù hợp: ' +
                compatible.slice(0, 4).map(function (g) { return '<a href="' + GP.esc(g.href) + '" style="color:var(--accent);">' + GP.esc(g.name) + '</a>'; }).join(', ') +
                '</p>';
        });
    }

    /* ----- Gửi Ticket Hỗ Trợ ----- */
    function renderTickets() {
        if (!ticketListEl) { return; }
        var tickets = GP.load(GP.KEY.tickets, []);
        if (!tickets.length) {
            ticketListEl.innerHTML = '<p style="font-size:13px;color:var(--text-muted);">Chưa có yêu cầu hỗ trợ nào được gửi từ trình duyệt này.</p>';
            return;
        }
        ticketListEl.innerHTML = tickets.map(function (t) {
            return '<div class="review-card">' +
                '<div class="review-head"><strong>' + GP.esc(t.subject) + '</strong><span class="tag">' + GP.esc(t.status) + '</span></div>' +
                '<p style="font-size:13px;color:var(--text-muted);margin-bottom:6px;">' + GP.esc(t.email) + ' · ' + GP.esc(t.date) + '</p>' +
                '<p style="font-size:14px;">' + GP.esc(t.message) + '</p>' +
            '</div>';
        }).join('');
    }

    if (ticketForm) {
        ticketForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var email = document.getElementById('sup-email').value.trim();
            var subject = document.getElementById('sup-subject').value.trim();
            var message = document.getElementById('sup-msg').value.trim();

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || subject.length < 3 || message.length < 10) {
                GP.toast('Vui lòng nhập email hợp lệ, tiêu đề và mô tả ít nhất 10 ký tự.', 'error');
                return;
            }

            var tickets = GP.load(GP.KEY.tickets, []);
            tickets.unshift({
                id: 'TK-' + Math.floor(1000 + Math.random() * 9000),
                email: email,
                subject: subject,
                message: message,
                date: new Date().toLocaleString('vi-VN'),
                status: 'Đã tiếp nhận (Demo)'
            });
            GP.save(GP.KEY.tickets, tickets);
            ticketForm.reset();
            renderTickets();
            GP.toast('Đã gửi yêu cầu hỗ trợ thành công!', 'success');
        });
        renderTickets();
    }
});
