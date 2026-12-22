(function () {
  var host = location.hostname || ''
  var local = !host || host === 'localhost' || host === '127.0.0.1' || /^\d{1,3}(?:\.\d{1,3}){3}$/.test(host)
  var apiOrigin = 'https://api.mf799.shop'
  window.__SP_CONFIG__ = {
    apiBaseUrl: local ? '/api/v1' : apiOrigin + '/index.php/api/v1',
    assetOrigin: local ? '' : apiOrigin,
    siteKind: 'mobile',
    pcSiteUrl: 'https://mycf-jwrdc.ondigitalocean.app',
    mobileSiteUrl: 'https://mycf-jwrdc.ondigitalocean.app',
  }
})()
