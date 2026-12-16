(function () {
  'use strict';

  /**
   * 初始化整页粒子连线背景
   * 受 maccms.cn 的 canvasparticle.js 启发，增加 DPR 适配、鼠标坐标修正与响应式粒子数量。
   * Canvas 固定铺满视口（pointer-events: none），鼠标交互监听在 window 上。
   */
  window.initParticleCanvas = function (canvas, options) {
    if (!canvas || !canvas.getContext) return function () {};

    var ctx = canvas.getContext('2d');
    var opts = Object.assign({
      density: 11000,     // 每多少平方像素一个粒子
      minParticles: 65,
      maxParticles: 170,
      linkDistance: 125,  // 粒子连线距离
      mouseDistance: 180, // 鼠标连线距离
      speed: 0.4
    }, options || {});

    var reduceMotion = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var width = 0;
    var height = 0;
    var dpr = 1;
    var particles = [];
    var mouse = { x: null, y: null };
    var rafId = null;
    var running = true;

    function resize() {
      var rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    }

    function createParticles() {
      var count = Math.round((width * height) / opts.density);
      count = Math.max(opts.minParticles, Math.min(opts.maxParticles, count));
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() * 2 - 1) * opts.speed,
          vy: (Math.random() * 2 - 1) * opts.speed
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      var i, j, p, q;
      var linkSq = opts.linkDistance * opts.linkDistance;
      var mouseSq = opts.mouseDistance * opts.mouseDistance;

      for (i = 0; i < particles.length; i++) {
        p = particles[i];

        if (!reduceMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) { p.vx *= -1; p.x = Math.max(0, Math.min(width, p.x)); }
          if (p.y < 0 || p.y > height) { p.vy *= -1; p.y = Math.max(0, Math.min(height, p.y)); }
        }

        // 绘制粒子
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.fillRect(p.x - 0.6, p.y - 0.6, 1.2, 1.2);

        // 粒子之间的连线
        for (j = i + 1; j < particles.length; j++) {
          q = particles[j];
          var dx = p.x - q.x;
          var dy = p.y - q.y;
          var distSq = dx * dx + dy * dy;
          if (distSq < linkSq) {
            var alpha = (1 - distSq / linkSq) * 0.5 + 0.08;
            ctx.beginPath();
            ctx.lineWidth = (1 - distSq / linkSq) * 1.1 + 0.25;
            ctx.strokeStyle = 'rgba(255,255,255,' + alpha.toFixed(3) + ')';
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        // 与鼠标连线，并产生轻微排斥
        if (mouse.x !== null && mouse.y !== null) {
          var mx = p.x - mouse.x;
          var my = p.y - mouse.y;
          var mdSq = mx * mx + my * my;
          if (mdSq < mouseSq) {
            if (!reduceMotion && mdSq > mouseSq / 2) {
              p.x -= mx * 0.012;
              p.y -= my * 0.012;
            }
            var mAlpha = (1 - mdSq / mouseSq) * 0.55 + 0.1;
            ctx.beginPath();
            ctx.lineWidth = 0.9;
            ctx.strokeStyle = 'rgba(255,255,255,' + mAlpha.toFixed(3) + ')';
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }
    }

    function loop() {
      if (!running) return;
      draw();
      rafId = window.requestAnimationFrame(loop);
    }

    function onPointerMove(e) {
      var rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }

    function onPointerLeave() {
      mouse.x = null;
      mouse.y = null;
    }

    function onResize() {
      resize();
      if (reduceMotion) draw();
    }

    var resizeTimer = null;
    function onWindowResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(onResize, 120);
    }

    resize();
    if (reduceMotion) {
      draw();
      return function () {};
    }

    loop();

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('blur', onPointerLeave);
    window.addEventListener('resize', onWindowResize);

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(rafId);
      } else if (!running) {
        running = true;
        loop();
      }
    });

    return function destroy() {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onWindowResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('blur', onPointerLeave);
      document.documentElement.removeEventListener('mouseleave', onPointerLeave);
    };
  };
})();
