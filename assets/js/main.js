(function () {
  document.documentElement.classList.add('js');

  var root = document.documentElement;
  var toggle = document.getElementById('themeToggle');
  var metaTheme = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0a0f1a' : '#fbfcff');
    }
    if (toggle) {
      toggle.setAttribute('aria-label', theme === 'dark' ? '切换浅色模式' : '切换深色模式');
    }
  }

  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {}
    });
  }

  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var greetingEl = document.getElementById('greeting');
  if (greetingEl) {
    var hour = new Date().getHours();
    if (hour < 5) greetingEl.textContent = '夜深了';
    else if (hour < 11) greetingEl.textContent = '早上好';
    else if (hour < 14) greetingEl.textContent = '中午好';
    else if (hour < 18) greetingEl.textContent = '下午好';
    else greetingEl.textContent = '晚上好';
  }

  var reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(function (el) { observer.observe(el); });
})();
