/* Paste your lead router address here, e.g. 'https://lead-router.yourname.workers.dev'. Empty = demo, nothing is sent. */
(function () {
  var ROUTER = '';
  var EVERFLOW_DOMAIN = ''; // only needed if affiliate links come straight to this site
  if (!ROUTER) return;
  document.write('<script src="' + ROUTER + '/tracker.js" data-page="cystinorm-it"' + (EVERFLOW_DOMAIN ? ' data-ef-domain="' + EVERFLOW_DOMAIN + '"' : '') + '><\/script>');
})();
