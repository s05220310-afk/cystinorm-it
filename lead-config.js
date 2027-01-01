/* Paste your lead router address here, e.g. 'https://lead-router.yourname.workers.dev'. Empty = demo, nothing is sent. */
(function () {
  var ROUTER = 'https://lead-router.readyforyou.workers.dev';
  var EVERFLOW_DOMAIN = ''; // only needed if affiliate links come straight to this site
  if (!ROUTER) return;
  var s = document.createElement('script');
  s.src = ROUTER + '/tracker.js';
  s.dataset.page = 'cystinorm-it';
  if (EVERFLOW_DOMAIN) s.dataset.efDomain = EVERFLOW_DOMAIN;
  document.head.appendChild(s);
})();
