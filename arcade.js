/* =====================================================
   GamePortal - arcade.js (4 Mini-Game JS Thuần)
   1. Neon Snake (Canvas 2D)
   2. Aim Target Pro (Phản xạ FPS 30s)
   3. Cyber Memory (Lật thẻ trí nhớ 4x4)
   4. Neon Breaker (Đập gạch Canvas 2D)
   ===================================================== */
GP.start(function () {
    'use strict';

    var stage = document.getElementById('arcade-stage');
    var sidebar = document.getElementById('arcade-sidebar');
    if (!stage || !sidebar) { return; }

    var scores = GP.load(GP.KEY.arcade, { snake: 0, aim: 0, memoryBestMoves: 0, breaker: 0 });
    var activeCleanup = null;

    function saveBest(key, val, lowerIsBetter) {
        var improved = false;
        if (lowerIsBetter) {
            if (!scores[key] || val < scores[key]) { scores[key] = val; improved = true; }
        } else {
            if ((scores[key] || 0) < val) { scores[key] = val; improved = true; }
        }
        GP.save(GP.KEY.arcade, scores);
        if (improved) { GP.toast('Kỷ lục mới: ' + val + '!', 'success'); }
    }

    function stopCurrent() {
        if (typeof activeCleanup === 'function') {
            activeCleanup();
            activeCleanup = null;
        }
    }

    /* =====================================================
       MINI-GAME 1: NEON SNAKE
       ===================================================== */
    function startSnake() {
        stopCurrent();
        stage.innerHTML =
            '<div class="arcade-hud">' +
                '<div><h3>🐍 Neon Snake</h3><p style="font-size:13px;color:var(--text-muted);">Dùng phím mũi tên / WASD hoặc nút bấm bên dưới để ăn hạt năng lượng.</p></div>' +
                '<div class="arcade-scores">' +
                    '<div class="stat-pill"><strong id="snk-score">0</strong><span>Điểm</span></div>' +
                    '<div class="stat-pill"><strong id="snk-best">' + (scores.snake || 0) + '</strong><span>Kỷ Lục</span></div>' +
                '</div>' +
            '</div>' +
            '<div class="arcade-canvas-wrap">' +
                '<canvas id="snk-canvas" class="arcade-canvas" width="420" height="420"></canvas>' +
                '<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;justify-content:center;">' +
                    '<div class="dpad-controls">' +
                        '<div></div><button type="button" data-dir="up">▲</button><div></div>' +
                        '<button type="button" data-dir="left">◀</button><button type="button" data-dir="down">▼</button><button type="button" data-dir="right">▶</button>' +
                    '</div>' +
                    '<button type="button" class="btn" id="snk-restart">Chơi Lại</button>' +
                '</div>' +
            '</div>';

        var canvas = document.getElementById('snk-canvas');
        var ctx = canvas.getContext('2d');
        var CELL = 21, GRID = 20;
        var snake, dir, nextDir, food, score, alive, loop;

        function placeFood() {
            do {
                food = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) };
            } while (snake.some(function (s) { return s.x === food.x && s.y === food.y; }));
        }

        function reset() {
            snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
            dir = { x: 1, y: 0 };
            nextDir = { x: 1, y: 0 };
            score = 0;
            alive = true;
            document.getElementById('snk-score').textContent = '0';
            placeFood();
            draw();
        }

        function setDir(nx, ny) {
            if (dir.x + nx === 0 && dir.y + ny === 0) { return; }
            nextDir = { x: nx, y: ny };
        }

        function tick() {
            if (!alive) { return; }
            dir = nextDir;
            var head = {
                x: (snake[0].x + dir.x + GRID) % GRID,
                y: (snake[0].y + dir.y + GRID) % GRID
            };

            if (snake.some(function (s) { return s.x === head.x && s.y === head.y; })) {
                alive = false;
                saveBest('snake', score, false);
                document.getElementById('snk-best').textContent = scores.snake || 0;
                draw();
                return;
            }

            snake.unshift(head);
            if (head.x === food.x && head.y === food.y) {
                score += 10;
                document.getElementById('snk-score').textContent = score;
                placeFood();
            } else {
                snake.pop();
            }
            draw();
        }

        function draw() {
            ctx.fillStyle = '#050814';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Lưới mờ
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
            for (var i = 0; i <= GRID; i++) {
                ctx.beginPath(); ctx.moveTo(i * CELL, 0); ctx.lineTo(i * CELL, canvas.height); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(0, i * CELL); ctx.lineTo(canvas.width, i * CELL); ctx.stroke();
            }

            // Thức ăn neon
            ctx.fillStyle = '#f43f5e';
            ctx.beginPath();
            ctx.arc(food.x * CELL + CELL / 2, food.y * CELL + CELL / 2, 7, 0, Math.PI * 2);
            ctx.fill();

            // Thân rắn
            snake.forEach(function (s, idx) {
                ctx.fillStyle = idx === 0 ? '#38bdf8' : '#818cf8';
                ctx.fillRect(s.x * CELL + 2, s.y * CELL + 2, CELL - 4, CELL - 4);
            });

            if (!alive) {
                ctx.fillStyle = 'rgba(5, 8, 20, 0.78)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.fillStyle = '#ffffff';
                ctx.font = 'bold 26px Segoe UI';
                ctx.textAlign = 'center';
                ctx.fillText('KẾT THÚC: ' + score + ' ĐIỂM', canvas.width / 2, canvas.height / 2);
            }
        }

        function onKey(e) {
            var k = e.key.toLowerCase();
            if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright'].indexOf(k) !== -1) { e.preventDefault(); }
            if (k === 'arrowup' || k === 'w') { setDir(0, -1); }
            else if (k === 'arrowdown' || k === 's') { setDir(0, 1); }
            else if (k === 'arrowleft' || k === 'a') { setDir(-1, 0); }
            else if (k === 'arrowright' || k === 'd') { setDir(1, 0); }
        }

        document.addEventListener('keydown', onKey);
        var snkTouchX = 0, snkTouchY = 0;
        canvas.addEventListener('touchstart', function (e) {
            if (e.touches && e.touches.length) {
                snkTouchX = e.touches[0].clientX;
                snkTouchY = e.touches[0].clientY;
            }
        }, { passive: true });
        canvas.addEventListener('touchend', function (e) {
            if (!e.changedTouches || !e.changedTouches.length) { return; }
            var dx = e.changedTouches[0].clientX - snkTouchX;
            var dy = e.changedTouches[0].clientY - snkTouchY;
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) { return; }
            if (Math.abs(dx) > Math.abs(dy)) { setDir(dx > 0 ? 1 : -1, 0); }
            else { setDir(0, dy > 0 ? 1 : -1); }
        }, { passive: true });
        Array.prototype.forEach.call(stage.querySelectorAll('[data-dir]'), function (b) {
            b.addEventListener('click', function () {
                var d = b.getAttribute('data-dir');
                if (d === 'up') { setDir(0, -1); }
                else if (d === 'down') { setDir(0, 1); }
                else if (d === 'left') { setDir(-1, 0); }
                else if (d === 'right') { setDir(1, 0); }
            });
        });
        document.getElementById('snk-restart').addEventListener('click', reset);

        reset();
        loop = setInterval(tick, 115);

        activeCleanup = function () {
            clearInterval(loop);
            document.removeEventListener('keydown', onKey);
        };
    }

    /* =====================================================
       MINI-GAME 2: AIM TARGET PRO (30s Reflex)
       ===================================================== */
    function startAim() {
        stopCurrent();
        stage.innerHTML =
            '<div class="arcade-hud">' +
                '<div><h3>🎯 Aim Target Pro</h3><p style="font-size:13px;color:var(--text-muted);">Bấm trúng mục tiêu đỏ càng nhanh càng tốt trong 30 giây!</p></div>' +
                '<div class="arcade-scores">' +
                    '<div class="stat-pill"><strong id="aim-time">30s</strong><span>Thời Gian</span></div>' +
                    '<div class="stat-pill"><strong id="aim-score">0</strong><span>Điểm</span></div>' +
                    '<div class="stat-pill"><strong id="aim-acc">100%</strong><span>Chính Xác</span></div>' +
                    '<div class="stat-pill"><strong id="aim-best">' + (scores.aim || 0) + '</strong><span>Kỷ Lục</span></div>' +
                '</div>' +
            '</div>' +
            '<div class="aim-board" id="aim-board"></div>' +
            '<div style="display:flex;justify-content:center;margin-top:16px;"><button type="button" class="btn" id="aim-start">Bắt Đầu Lượt Mới</button></div>';

        var board = document.getElementById('aim-board');
        var scoreEl = document.getElementById('aim-score');
        var timeEl = document.getElementById('aim-time');
        var accEl = document.getElementById('aim-acc');
        var bestEl = document.getElementById('aim-best');
        var startBtn = document.getElementById('aim-start');

        var time = 30, score = 0, hits = 0, shots = 0, running = false, timer = null;

        function spawnTarget() {
            board.innerHTML = '';
            if (!running) { return; }
            var t = document.createElement('button');
            t.type = 'button';
            t.className = 'aim-target';
            t.style.left = (10 + Math.random() * 80) + '%';
            t.style.top = (14 + Math.random() * 72) + '%';
            t.addEventListener('click', function (e) {
                e.stopPropagation();
                if (!running) { return; }
                hits++; shots++;
                score += 10;
                updateHud();
                spawnTarget();
            });
            board.appendChild(t);
        }

        function updateHud() {
            scoreEl.textContent = score;
            timeEl.textContent = time + 's';
            accEl.textContent = (shots ? Math.round((hits / shots) * 100) : 100) + '%';
        }

        board.addEventListener('click', function () {
            if (!running) { return; }
            shots++;
            score = Math.max(0, score - 2);
            updateHud();
        });

        function run() {
            clearInterval(timer);
            time = 30; score = 0; hits = 0; shots = 0; running = true;
            updateHud();
            spawnTarget();
            timer = setInterval(function () {
                time--;
                updateHud();
                if (time <= 0) {
                    clearInterval(timer);
                    running = false;
                    board.innerHTML = '<div style="display:grid;place-items:center;height:100%;font-size:22px;font-weight:800;">Hết giờ! Tổng điểm: ' + score + '</div>';
                    saveBest('aim', score, false);
                    bestEl.textContent = scores.aim || 0;
                }
            }, 1000);
        }

        startBtn.addEventListener('click', run);
        run();

        activeCleanup = function () { clearInterval(timer); };
    }

    /* =====================================================
       MINI-GAME 3: CYBER MEMORY (Lật Thẻ)
       ===================================================== */
    function startMemory() {
        stopCurrent();
        stage.innerHTML =
            '<div class="arcade-hud">' +
                '<div><h3>🃏 Cyber Memory</h3><p style="font-size:13px;color:var(--text-muted);">Tìm 8 cặp biểu tượng giống nhau với số lượt lật ít nhất!</p></div>' +
                '<div class="arcade-scores">' +
                    '<div class="stat-pill"><strong id="mem-moves">0</strong><span>Số Lượt</span></div>' +
                    '<div class="stat-pill"><strong id="mem-pairs">0/8</strong><span>Đã Ghép</span></div>' +
                    '<div class="stat-pill"><strong id="mem-best">' + (scores.memoryBestMoves || '—') + '</strong><span>Tốt Nhất</span></div>' +
                '</div>' +
            '</div>' +
            '<div class="memory-board" id="mem-board"></div>' +
            '<div style="display:flex;justify-content:center;margin-top:18px;"><button type="button" class="btn" id="mem-reset">Trộn Bài Lại</button></div>';

        var board = document.getElementById('mem-board');
        var icons = ['🎮', '🚀', '⚔️', '🏎️', '🛡️', '💎', '🔥', '👾'];
        var cards = [], flipped = [], matchedCount = 0, moves = 0, locked = false;

        function initBoard() {
            cards = icons.concat(icons).sort(function () { return Math.random() - 0.5; });
            flipped = []; matchedCount = 0; moves = 0; locked = false;
            document.getElementById('mem-moves').textContent = '0';
            document.getElementById('mem-pairs').textContent = '0/8';
            board.innerHTML = '';

            cards.forEach(function (symbol, idx) {
                var btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'memory-card';
                btn.textContent = '✦';
                btn.setAttribute('data-idx', idx);
                btn.addEventListener('click', function () { flip(btn, symbol); });
                board.appendChild(btn);
            });
        }

        function flip(btn, symbol) {
            if (locked || btn.classList.contains('flipped') || btn.classList.contains('matched')) { return; }
            btn.classList.add('flipped');
            btn.textContent = symbol;
            flipped.push({ btn: btn, symbol: symbol });

            if (flipped.length === 2) {
                moves++;
                document.getElementById('mem-moves').textContent = moves;
                var a = flipped[0], b = flipped[1];
                if (a.symbol === b.symbol) {
                    a.btn.classList.add('matched');
                    b.btn.classList.add('matched');
                    flipped = [];
                    matchedCount++;
                    document.getElementById('mem-pairs').textContent = matchedCount + '/8';
                    if (matchedCount === 8) {
                        saveBest('memoryBestMoves', moves, true);
                        document.getElementById('mem-best').textContent = scores.memoryBestMoves;
                        GP.toast('Xuất sắc! Hoàn thành trong ' + moves + ' lượt!', 'success');
                    }
                } else {
                    locked = true;
                    setTimeout(function () {
                        a.btn.classList.remove('flipped'); a.btn.textContent = '✦';
                        b.btn.classList.remove('flipped'); b.btn.textContent = '✦';
                        flipped = [];
                        locked = false;
                    }, 620);
                }
            }
        }

        document.getElementById('mem-reset').addEventListener('click', initBoard);
        initBoard();
        activeCleanup = null;
    }

    /* =====================================================
       MINI-GAME 4: NEON BREAKER (Đập Gạch)
       ===================================================== */
    function startBreaker() {
        stopCurrent();
        stage.innerHTML =
            '<div class="arcade-hud">' +
                '<div><h3>🧱 Neon Breaker</h3><p style="font-size:13px;color:var(--text-muted);">Di chuột trên khung hoặc bấm phím ◀ ▶ để đỡ bóng phá gạch!</p></div>' +
                '<div class="arcade-scores">' +
                    '<div class="stat-pill"><strong id="brk-score">0</strong><span>Điểm</span></div>' +
                    '<div class="stat-pill"><strong id="brk-lives">3</strong><span>Mạng</span></div>' +
                    '<div class="stat-pill"><strong id="brk-best">' + (scores.breaker || 0) + '</strong><span>Kỷ Lục</span></div>' +
                '</div>' +
            '</div>' +
            '<div class="arcade-canvas-wrap">' +
                '<canvas id="brk-canvas" class="arcade-canvas" width="520" height="360"></canvas>' +
                '<div class="brk-touch-bar">' +
                    '<button type="button" class="btn-outline" id="brk-left-btn">◀ Trái</button>' +
                    '<button type="button" class="btn" id="brk-restart">Chơi Lại</button>' +
                    '<button type="button" class="btn-outline" id="brk-right-btn">Phải ▶</button>' +
                '</div>' +
            '</div>';

        var canvas = document.getElementById('brk-canvas');
        var ctx = canvas.getContext('2d');
        var paddleW = 90, paddleH = 12, paddleX, ball, bricks, score, lives, raf, keys = { left: false, right: false };
        var ROWS = 4, COLS = 7, colors = ['#f43f5e', '#f59e0b', '#38bdf8', '#a855f7'];

        function buildBricks() {
            bricks = [];
            for (var r = 0; r < ROWS; r++) {
                for (var c = 0; c < COLS; c++) {
                    bricks.push({ x: 18 + c * 70, y: 34 + r * 28, w: 62, h: 18, alive: true, color: colors[r] });
                }
            }
        }

        function resetBall() {
            ball = { x: canvas.width / 2, y: canvas.height - 40, dx: 3.4 * (Math.random() > 0.5 ? 1 : -1), dy: -3.6, r: 7 };
        }

        function reset() {
            paddleX = (canvas.width - paddleW) / 2;
            score = 0; lives = 3;
            document.getElementById('brk-score').textContent = '0';
            document.getElementById('brk-lives').textContent = '3';
            buildBricks();
            resetBall();
        }

        function frame() {
            if (keys.left) { paddleX = Math.max(0, paddleX - 6); }
            if (keys.right) { paddleX = Math.min(canvas.width - paddleW, paddleX + 6); }

            ball.x += ball.dx;
            ball.y += ball.dy;

            if (ball.x - ball.r < 0 || ball.x + ball.r > canvas.width) { ball.dx = -ball.dx; }
            if (ball.y - ball.r < 0) { ball.dy = -ball.dy; }

            // Va chạm thanh đỡ
            if (ball.y + ball.r >= canvas.height - 22 && ball.y + ball.r <= canvas.height - 8 &&
                ball.x >= paddleX && ball.x <= paddleX + paddleW && ball.dy > 0) {
                var hit = (ball.x - (paddleX + paddleW / 2)) / (paddleW / 2);
                ball.dx = hit * 4.8;
                ball.dy = -Math.abs(ball.dy);
            }

            // Va chạm gạch
            bricks.forEach(function (b) {
                if (!b.alive) { return; }
                if (ball.x > b.x && ball.x < b.x + b.w && ball.y > b.y && ball.y < b.y + b.h) {
                    b.alive = false;
                    ball.dy = -ball.dy;
                    score += 15;
                    document.getElementById('brk-score').textContent = score;
                }
            });

            if (bricks.every(function (b) { return !b.alive; })) {
                buildBricks();
                resetBall();
                GP.toast('Qua màn! Tiếp tục ghi điểm nào!', 'success');
            }

            // Rơi bóng
            if (ball.y - ball.r > canvas.height) {
                lives--;
                document.getElementById('brk-lives').textContent = lives;
                if (lives <= 0) {
                    saveBest('breaker', score, false);
                    document.getElementById('brk-best').textContent = scores.breaker || 0;
                    ctx.fillStyle = 'rgba(5, 8, 20, 0.8)';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    ctx.fillStyle = '#ffffff';
                    ctx.font = 'bold 24px Segoe UI';
                    ctx.textAlign = 'center';
                    ctx.fillText('KẾT THÚC: ' + score + ' ĐIỂM', canvas.width / 2, canvas.height / 2);
                    return;
                }
                resetBall();
            }

            // Vẽ
            ctx.fillStyle = '#050814';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            bricks.forEach(function (b) {
                if (!b.alive) { return; }
                ctx.fillStyle = b.color;
                ctx.fillRect(b.x, b.y, b.w, b.h);
            });

            ctx.fillStyle = '#38bdf8';
            ctx.fillRect(paddleX, canvas.height - 20, paddleW, paddleH);

            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
            ctx.fill();

            raf = requestAnimationFrame(frame);
        }

        function movePaddleTo(clientX) {
            var rect = canvas.getBoundingClientRect();
            var relX = (clientX - rect.left) * (canvas.width / rect.width);
            paddleX = Math.max(0, Math.min(canvas.width - paddleW, relX - paddleW / 2));
        }

        function onMove(e) { movePaddleTo(e.clientX); }
        function onTouchMove(e) {
            if (e.touches && e.touches.length) {
                e.preventDefault();
                movePaddleTo(e.touches[0].clientX);
            }
        }

        function onKeyDown(e) {
            if (e.key === 'ArrowLeft') { keys.left = true; }
            if (e.key === 'ArrowRight') { keys.right = true; }
        }
        function onKeyUp(e) {
            if (e.key === 'ArrowLeft') { keys.left = false; }
            if (e.key === 'ArrowRight') { keys.right = false; }
        }

        canvas.addEventListener('mousemove', onMove);
        canvas.addEventListener('touchstart', onTouchMove, { passive: false });
        canvas.addEventListener('touchmove', onTouchMove, { passive: false });

        var leftBtn = document.getElementById('brk-left-btn');
        var rightBtn = document.getElementById('brk-right-btn');
        if (leftBtn) {
            leftBtn.addEventListener('pointerdown', function () { keys.left = true; });
            leftBtn.addEventListener('pointerup', function () { keys.left = false; });
            leftBtn.addEventListener('pointerleave', function () { keys.left = false; });
        }
        if (rightBtn) {
            rightBtn.addEventListener('pointerdown', function () { keys.right = true; });
            rightBtn.addEventListener('pointerup', function () { keys.right = false; });
            rightBtn.addEventListener('pointerleave', function () { keys.right = false; });
        }
        document.addEventListener('keydown', onKeyDown);
        document.addEventListener('keyup', onKeyUp);
        document.getElementById('brk-restart').addEventListener('click', function () {
            cancelAnimationFrame(raf);
            reset();
            raf = requestAnimationFrame(frame);
        });

        reset();
        raf = requestAnimationFrame(frame);

        activeCleanup = function () {
            cancelAnimationFrame(raf);
            document.removeEventListener('keydown', onKeyDown);
            document.removeEventListener('keyup', onKeyUp);
        };
    }

    var runners = { snake: startSnake, aim: startAim, memory: startMemory, breaker: startBreaker };

    sidebar.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-arcade]');
        if (!btn) { return; }
        var key = btn.getAttribute('data-arcade');
        Array.prototype.forEach.call(sidebar.querySelectorAll('.arcade-game-btn'), function (b) {
            b.classList.toggle('active', b === btn);
        });
        if (runners[key]) { runners[key](); }
    });

    startSnake();
});
