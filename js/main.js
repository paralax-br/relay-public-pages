// Small progressive enhancements: the pages work without it.
(function () {
  'use strict';

  // Mark the nav link of the current page.
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('header nav a').forEach(function (a) {
    if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
  });

  // Build a table of contents from the h2 headings of the legal pages.
  var headings = document.querySelectorAll('main h2');
  var firstParagraph = document.querySelector('main p:not(.meta)');
  if (headings.length > 3 && firstParagraph) {
    var toc = document.createElement('nav');
    toc.className = 'toc';
    toc.setAttribute('aria-label', 'Índice');
    var list = document.createElement('ol');
    headings.forEach(function (h, i) {
      h.id = h.id || 'secao-' + (i + 1);
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent.replace(/^\d+\.\s*/, '');
      li.appendChild(a);
      list.appendChild(li);
    });
    var title = document.createElement('strong');
    title.textContent = 'Nesta página';
    toc.appendChild(title);
    toc.appendChild(list);
    firstParagraph.insertAdjacentElement('afterend', toc);
  }

  // Footer year.
  var footer = document.querySelector('footer');
  if (footer) footer.insertAdjacentText('beforeend', ' \u00b7 \u00a9 ' + new Date().getFullYear() + ' Relay');
})();
