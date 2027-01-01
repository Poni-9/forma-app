/* (2. 11. 2026) FORMAI — opomnik za trening: obvestilo s strežnika (Web Push) in odprtje aplikacije ob tapu. */
self.addEventListener('push', function (e) {
  var d = {}
  try { d = e.data ? e.data.json() : {} } catch (_) { d = { title: 'FORMAI', body: e.data ? e.data.text() : '' } }
  var title = d.title || 'FORMAI'
  // (3.87.1) skupni ogenj: številka na ikoni aplikacije = dnevi ognja (iPhone z obvestili, Windows, macOS; Android je ne podpira)
  if (typeof d.appBadge === 'number' && self.navigator && self.navigator.setAppBadge) {
    try { (d.appBadge > 0 ? self.navigator.setAppBadge(d.appBadge) : self.navigator.clearAppBadge()).catch(function () {}) } catch (_) { /* brez podpore */ }
  }
  e.waitUntil(self.registration.showNotification(title, {
    body: d.body || '', tag: d.tag || 'trening', renotify: false,
    icon: 'icons/icon-192-v2.png', badge: 'icons/icon-192-v2.png', data: { url: d.url || '#/danes' },
  }))
})
self.addEventListener('notificationclick', function (e) {
  e.notification.close()
  var url = new URL((e.notification.data && e.notification.data.url) || '#/danes', self.registration.scope).href
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) { var c = list[i]; if ('focus' in c) { c.navigate && c.navigate(url).catch(function () {}); return c.focus() } }
    return self.clients.openWindow ? self.clients.openWindow(url) : null
  }))
})
