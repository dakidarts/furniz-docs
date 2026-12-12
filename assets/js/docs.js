(function () {
  'use strict';
  var themeStored = null;
  try { themeStored = localStorage.getItem('furniz-docs-theme'); } catch (e) {}
  if (themeStored) document.documentElement.setAttribute('data-theme', themeStored);
  document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
    button.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('furniz-docs-theme', next); } catch (e) {}
    });
  });

  var mobile = document.getElementById('mobileMenu');
  document.querySelectorAll('[data-nav-open]').forEach(function (button) {
    button.addEventListener('click', function () { if (mobile) mobile.hidden = false; });
  });
  document.querySelectorAll('[data-nav-close]').forEach(function (button) {
    button.addEventListener('click', function () { if (mobile) mobile.hidden = true; });
  });

  var sidebar = document.getElementById('docsSidebar');
  document.querySelectorAll('[data-sidebar-open]').forEach(function (button) {
    button.addEventListener('click', function () { if (sidebar) sidebar.classList.add('is-open'); });
  });
  document.querySelectorAll('[data-sidebar-close]').forEach(function (button) {
    button.addEventListener('click', function () { if (sidebar) sidebar.classList.remove('is-open'); });
  });

  document.querySelectorAll('[data-copy]').forEach(function (button) {
    button.addEventListener('click', function () {
      var block = button.closest('.code-block');
      var text = block ? block.querySelector('code').innerText : '';
      if (navigator.clipboard && text) {
        navigator.clipboard.writeText(text).then(function () {
          var original = button.innerHTML;
          button.innerHTML = '<i class="bi bi-check2"></i> Copied';
          setTimeout(function () { button.innerHTML = original; }, 1800);
        });
      }
    });
  });

  var dialog = document.getElementById('searchDialog');
  var input = document.getElementById('docsSearchInput');
  var results = document.getElementById('docsSearchResults');
  var index = null;
  function openSearch() {
    if (!dialog) return;
    dialog.hidden = false;
    if (input) { input.value = ''; input.focus(); }
    if (!index) {
      fetch('search-index.json').then(function (response) { return response.json(); }).then(function (data) { index = data; }).catch(function () { index = []; });
    }
  }
  function closeSearch() { if (dialog) dialog.hidden = true; }
  document.querySelectorAll('[data-search-open]').forEach(function (button) { button.addEventListener('click', openSearch); });
  document.querySelectorAll('[data-search-close]').forEach(function (button) { button.addEventListener('click', closeSearch); });
  document.addEventListener('keydown', function (event) {
    if (event.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { event.preventDefault(); openSearch(); }
    if (event.key === 'Escape') { closeSearch(); if (mobile) mobile.hidden = true; }
  });
  if (input) {
    input.addEventListener('input', function () {
      var query = input.value.trim().toLowerCase();
      if (!results) return;
      results.innerHTML = '';
      if (!query || !index) { results.innerHTML = '<p class="muted">Start typing to search installation, settings, Studio, payments and more.</p>'; return; }
      var matches = index.filter(function (item) {
        return (item.title + ' ' + item.text).toLowerCase().indexOf(query) !== -1;
      }).slice(0, 20);
      if (!matches.length) { results.innerHTML = '<p class="muted">Nothing matched. Try a shorter word.</p>'; return; }
      matches.forEach(function (item) {
        var link = document.createElement('a');
        link.className = 'search-result';
        link.href = item.url;
        link.innerHTML = '<strong>' + item.title + '</strong><span>' + (item.text || '').slice(0, 110) + '</span>';
        results.appendChild(link);
      });
    });
  }

  var lightbox = document.getElementById('lightbox');
  var image = document.getElementById('lightboxImage');
  var caption = document.getElementById('lightboxCaption');
  document.querySelectorAll('[data-lightbox]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      if (!lightbox || !image) return;
      image.src = trigger.getAttribute('data-lightbox');
      image.alt = trigger.querySelector('img') ? trigger.querySelector('img').alt : '';
      if (caption) caption.textContent = image.alt;
      lightbox.hidden = false;
    });
  });
  document.querySelectorAll('[data-print]').forEach(function (link) {
    link.addEventListener('click', function (event) { event.preventDefault(); window.print(); });
  });
  document.querySelectorAll('[data-lightbox-close]').forEach(function (button) {
    button.addEventListener('click', function () { if (lightbox) lightbox.hidden = true; });
  });
  if (lightbox) lightbox.addEventListener('click', function (event) { if (event.target === lightbox) lightbox.hidden = true; });
})();
