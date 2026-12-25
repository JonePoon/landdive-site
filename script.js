(function () {
  'use strict';

  // 单一版本数据源（静态常量，浏览器端不请求 GitHub API，避免匿名限流）。
  // 2026-12-25 v0.17.0 Release 已发布并实测三个资产下载 SHA-256 与 SHA256SUMS 一致。
  var RELEASE = {
    version: 'v0.17.0',
    setupUrl: 'https://github.com/JonePoon/landdive/releases/download/v0.17.0/Landdive-0.17.0-x86_64-setup.exe',
    zipUrl: 'https://github.com/JonePoon/landdive/releases/download/v0.17.0/Landdive-v0.17.0-windows-x86_64.zip',
    checksumsUrl: 'https://github.com/JonePoon/landdive/releases/download/v0.17.0/SHA256SUMS',
    notesUrl: 'https://github.com/JonePoon/landdive/releases/tag/v0.17.0'
  };

  document.querySelectorAll('[data-dl]').forEach(function (el) {
    var kind = el.getAttribute('data-dl');
    if (kind === 'setup') el.href = RELEASE.setupUrl;
    else if (kind === 'zip') el.href = RELEASE.zipUrl;
    else if (kind === 'checksums') el.href = RELEASE.checksumsUrl;
    else if (kind === 'notes') el.href = RELEASE.notesUrl;
  });
  document.querySelectorAll('[data-ver]').forEach(function (el) {
    el.textContent = RELEASE.version;
  });

  // 吸顶导航滚动态：只切换一条底部分隔线
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 6);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 移动端折叠菜单
  var navInner = document.querySelector('.nav-inner');
  var navToggle = document.getElementById('navToggle');
  function setNav(open) {
    if (!navInner || !navToggle) return;
    navInner.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (navToggle && navInner) {
    navToggle.addEventListener('click', function () {
      setNav(!navInner.classList.contains('open'));
    });
    navInner.querySelectorAll('.nav-links a').forEach(function (link) {
      link.addEventListener('click', function () { setNav(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setNav(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 768) setNav(false);
    });
  }

  // 代码块复制按钮
  document.querySelectorAll('.copy-btn[data-copy]').forEach(function (btn) {
    var original = btn.textContent;
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function (ok) {
        btn.textContent = ok ? '已复制' : '复制失败';
        setTimeout(function () { btn.textContent = original; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      } else {
        done(false);
      }
    });
  });
})();
