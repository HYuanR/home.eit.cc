(function () {
  'use strict';

  // 整页粒子背景
  var canvas = document.getElementById('pageCanvas');
  if (canvas && typeof window.initParticleCanvas === 'function') {
    window.initParticleCanvas(canvas, {
      density: 11000,
      minParticles: 65,
      maxParticles: 170,
      linkDistance: 125,
      mouseDistance: 180,
      speed: 0.4
    });
  }

  // Layui 导航高亮
  if (window.layui && typeof window.layui.use === 'function') {
    window.layui.use(['element'], function () {
      var element = window.layui.element;
      var links = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
      var sections = links.map(function (a) {
        return document.querySelector(a.getAttribute('href'));
      }).filter(Boolean);

      function updateNav() {
        var y = window.scrollY + 100;
        var current = sections[0];
        sections.forEach(function (sec) {
          if (sec.offsetTop <= y) current = sec;
        });
        links.forEach(function (a) {
          var li = a.parentElement;
          if (li) li.classList.toggle('layui-this', current && a.getAttribute('href') === '#' + current.id);
        });
        if (element && element.render) element.render('nav');
      }

      window.addEventListener('scroll', updateNav, { passive: true });
      updateNav();
    });
  }

  // 纸飞机开场动画
  var plane = document.getElementById('heroPlane');
  if (plane) {
    setTimeout(function () {
      plane.classList.add('is-flying');
    }, 100);
  }

  // 年份
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
