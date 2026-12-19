/* =====================================================
   GamePortal - login.js (Đăng Nhập, Đăng Ký & Demo)
   ===================================================== */
GP.start(function () {
    'use strict';

    var loginForm = document.getElementById('login-form');
    var signupForm = document.getElementById('signup-form');
    if (!loginForm || !signupForm) { return; }

    if (GP.getUser()) { location.replace('library.html'); return; }

    function messageBox(form) {
        var box = document.createElement('p');
        box.className = 'form-msg';
        box.setAttribute('role', 'alert');
        form.insertBefore(box, form.querySelector('button[type="submit"]'));
        return box;
    }

    function show(box, text, ok) {
        box.textContent = text;
        box.className = 'form-msg ' + (ok ? 'ok' : 'error');
    }

    var loginMsg = messageBox(loginForm);
    var signupMsg = messageBox(signupForm);

    // Đổi tab thì xóa thông báo cũ
    ['tab-login', 'tab-signup'].forEach(function (id) {
        var radio = document.getElementById(id);
        if (radio) {
            radio.addEventListener('change', function () {
                loginMsg.textContent = ''; loginMsg.className = 'form-msg';
                signupMsg.textContent = ''; signupMsg.className = 'form-msg';
            });
        }
    });

    // Hiện / ẩn mật khẩu
    Array.prototype.forEach.call(document.querySelectorAll('.toggle-pass'), function (btn) {
        btn.addEventListener('click', function () {
            var target = document.getElementById(btn.getAttribute('data-target'));
            if (!target) { return; }
            var showPass = target.type === 'password';
            target.type = showPass ? 'text' : 'password';
            btn.textContent = showPass ? 'Ẩn' : 'Hiện';
        });
    });

    // Thanh đo độ mạnh mật khẩu
    var signupPass = document.getElementById('signup-password');
    var meterFill = document.getElementById('pass-meter-fill');
    if (signupPass && meterFill) {
        signupPass.addEventListener('input', function () {
            var v = signupPass.value;
            var score = 0;
            if (v.length >= 6) { score++; }
            if (/[A-Z]/.test(v) && /[a-z]/.test(v)) { score++; }
            if (/\d/.test(v)) { score++; }
            if (/[^A-Za-z0-9]/.test(v) || v.length >= 10) { score++; }
            var widths = ['0%', '25%', '50%', '75%', '100%'];
            var colors = ['#ef4444', '#ef4444', '#f59e0b', '#38bdf8', '#10b981'];
            meterFill.style.width = widths[score];
            meterFill.style.backgroundColor = colors[score];
        });
    }

    // Đăng ký
    signupForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var result = GP.register(
            document.getElementById('signup-username').value,
            document.getElementById('signup-email').value,
            document.getElementById('signup-password').value
        );
        if (!result.ok) { show(signupMsg, result.message, false); return; }

        signupForm.reset();
        if (meterFill) { meterFill.style.width = '0%'; }
        signupMsg.textContent = '';
        signupMsg.className = 'form-msg';
        document.getElementById('tab-login').checked = true;
        document.getElementById('login-email').value = result.username;
        show(loginMsg, 'Đăng ký thành công! Nhập mật khẩu để đăng nhập.', true);
        document.getElementById('login-password').focus();
    });

    // Đăng nhập
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var result = GP.login(
            document.getElementById('login-email').value,
            document.getElementById('login-password').value
        );
        if (!result.ok) { show(loginMsg, result.message, false); return; }
        location.href = GP.popNextPage();
    });

    // Đăng nhập nhanh Demo
    var demoBtn = document.getElementById('demo-login-btn');
    if (demoBtn) {
        demoBtn.addEventListener('click', function () {
            GP.loginDemo();
            GP.toast('Đã đăng nhập tài khoản Demo GameMaster!', 'success');
            setTimeout(function () { location.href = GP.popNextPage(); }, 350);
        });
    }
});
