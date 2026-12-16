(function () {
  'use strict';

  // 初始化整页粒子背景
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

  // 初始化 Layui 导航
  if (window.layui && typeof window.layui.use === 'function') {
    window.layui.use(['element'], function () {
      var element = window.layui.element;
      // 根据滚动位置更新导航高亮
      var links = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
      var sections = links.map(function (a) {
        return document.querySelector(a.getAttribute('href'));
      }).filter(Boolean);

      function updateNav() {
        var y = window.scrollY + 110;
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
    }, 150);
  }

  // 动态问候语
  var greeting = document.getElementById('greeting');
  if (greeting) {
    var hour = new Date().getHours();
    if (hour < 5) greeting.textContent = '夜深了';
    else if (hour < 11) greeting.textContent = '早上好';
    else if (hour < 14) greeting.textContent = '中午好';
    else if (hour < 18) greeting.textContent = '下午好';
    else greeting.textContent = '晚上好';
  }

  // 年份
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
