// 설치 버튼용 최소 서비스워커.
// 아무것도 저장(캐시)하지 않습니다. 화면은 항상 GitHub의 최신 파일을 그대로 받습니다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return; // 그 밖의 요청(데이터·라이브러리·API)은 손대지 않음
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!doctype html><meta charset="utf-8"><title>래온</title><body style="font:18px sans-serif;padding:40px">인터넷 연결을 확인한 뒤 다시 열어 주세요.</body>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
