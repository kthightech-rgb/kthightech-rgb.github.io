// 설치 버튼용 최소 서비스워커 (래온 허브와 같은 방식).
// 아무것도 저장(캐시)하지 않습니다. 화면은 항상 GitHub의 최신 파일을 그대로 받습니다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!doctype html><meta charset="utf-8"><title>법정 점검·계약 일정 알리미</title><body style="font:18px sans-serif;padding:40px">인터넷 연결을 확인한 뒤 다시 열어 주세요.</body>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
