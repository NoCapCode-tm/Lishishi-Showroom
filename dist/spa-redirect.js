(function () {
  'use strict';

  var PATH_SEGMENTS_TO_KEEP = 0;

  function isSafeRelativePath(candidate) {
    if (typeof candidate !== 'string' || !candidate) return false;
    if (candidate.charAt(0) !== '/') return false;
    if (candidate.indexOf('//') === 0) return false;
    if (/[\r\n\0<>]/.test(candidate)) return false;
    if (/^(javascript|data|vbscript):/i.test(candidate)) return false;
    return true;
  }

  var currentScript = document.currentScript;
  var mode = currentScript ? currentScript.getAttribute('data-spa-mode') : '';
  var l = window.location;

  if (mode === '404') {
    var pathSegments = l.pathname.split('/');
    var baseSegment = pathSegments.slice(0, 1 + PATH_SEGMENTS_TO_KEEP).join('/');
    var routeRest = pathSegments
      .slice(1 + PATH_SEGMENTS_TO_KEEP)
      .join('/')
      .replace(/&/g, '~and~');
    var queryRest = l.search
      ? '&' + l.search.slice(1).replace(/&/g, '~and~')
      : '';
    var target =
      l.protocol +
      '//' +
      l.hostname +
      (l.port ? ':' + l.port : '') +
      baseSegment +
      '/?/' +
      routeRest +
      queryRest +
      l.hash;

    l.replace(target);
    return;
  }

  if (mode === 'restore') {
    if (l.search && l.search.indexOf('?/') === 0) {
      var decoded = l.search
        .slice(1)
        .split('&')
        .map(function (s) {
          return s.replace(/~and~/g, '&');
        })
        .join('?');

      var basePath = l.pathname.slice(0, -1);
      var restored = (basePath + decoded + l.hash).replace(/\/{2,}/g, '/');
      if (isSafeRelativePath(restored)) {
        window.history.replaceState(null, '', restored);
      }
    }
  }
})();
