// 어통조아 서비스 워커: 홈 화면에 '앱'으로 설치되게 하는 최소한의 것.
// 화면을 기기에 저장(캐시)하지 않는다 - 항상 인터넷의 최신 화면을 쓴다. (업데이트가 바로 반영되도록)
// 같은 주소의 페이지 열기(GET)만 그대로 인터넷에서 가져오고, 서버(Apps Script) 저장 요청은 건드리지 않는다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(fetch(req));
});
