// Service worker: cho cài game như ứng dụng và chơi được khi mất mạng.
// Lúc đóng gói, vite.config.ts điền danh sách file vào hai chỗ bên dưới, nên mỗi bản đăng lên là một file khác nhau.
// Trang luôn hỏi mạng trước, nên có mạng là có bản mới nhất. Tranh, chữ, code có mã trong tên file nên lấy từ máy trước.
const CORE = ["assets/alegreya-sans-latin-400-normal-DtLlO8BS.woff2","assets/alegreya-sans-latin-700-normal-DEbcy2sF.woff2","assets/alegreya-sans-vietnamese-400-normal-D7fwYHgb.woff2","assets/alegreya-sans-vietnamese-700-normal-CHYTK2w7.woff2","assets/charm-latin-700-normal-WwDgov_0.woff2","assets/charm-vietnamese-700-normal-Dj5311GZ.woff2","assets/index-CXuWERM5.js","assets/index-DGue-GI0.css","bieu-tuong-180.png","bieu-tuong-192.png","bieu-tuong-512.png","bieu-tuong-tron-512.png","manifest.webmanifest"];
const FILES = ["assets/act-cuuvi-1-CDXFVFyN.webp","assets/act-cuuvi-2-BRwc1R4g.webp","assets/act-cuuvi-3-B0VXyn6P.webp","assets/act-hoa-1-DzBvdADL.webp","assets/act-hoa-2-1GkCYc71.webp","assets/act-hoa-3-CN155apl.webp","assets/act-loi-1-DieAS6g7.webp","assets/act-loi-2-CC1J418v.webp","assets/act-loi-3-D6Ie7Q-P.webp","assets/act-muop-1-qTiHMSau.webp","assets/act-muop-2-Cyup29vX.webp","assets/act-muop-3-CgAAMw5A.webp","assets/act-nguyet-1-Cc6w1f_1.webp","assets/act-nguyet-2-DBK238AU.webp","assets/act-nguyet-3-DY5tDPmr.webp","assets/act-quyt-1-CF7opTzn.webp","assets/act-quyt-2-CUu_VjwA.webp","assets/act-quyt-3-ClY3uNiF.webp","assets/act-than-1-F34orMWW.webp","assets/act-than-2-24oFWVkN.webp","assets/act-than-3-Bt8_pbrS.webp","assets/act-tuyet-1-CJw1EpUe.webp","assets/act-tuyet-2-DSBSMvRx.webp","assets/act-tuyet-3-BEWQLiB-.webp","assets/alegreya-sans-latin-400-normal-DtLlO8BS.woff2","assets/alegreya-sans-latin-700-normal-DEbcy2sF.woff2","assets/alegreya-sans-vietnamese-400-normal-D7fwYHgb.woff2","assets/alegreya-sans-vietnamese-700-normal-CHYTK2w7.woff2","assets/background-CMyPsFNl.webp","assets/background-dong-DJCNKQ_o.webp","assets/background-ha-k3Ij0Fc2.webp","assets/background-thu-Dg3SXNQ7.webp","assets/background-xuan-BAx3JIPc.webp","assets/bay-hac-DNQ4RShc.webp","assets/bay-phung-kWyees61.webp","assets/bay-rong-DEjb0SIY.webp","assets/bay-thuyen-OXJblVpi.webp","assets/bay-voi-BCunGaLr.webp","assets/canh-dong-DvTfM_l-.webp","assets/canh-ha-DrOwEY4D.webp","assets/canh-thu-BUmgSUXD.webp","assets/canh-xuan-DyZ7n0f2.webp","assets/charm-latin-700-normal-WwDgov_0.woff2","assets/charm-vietnamese-700-normal-Dj5311GZ.woff2","assets/chieu-DbOrGpDT.webp","assets/cloud-BDxZ-Wgt.webp","assets/cursor-DaEfq7zv.webp","assets/dai-Dbtj5gXS.webp","assets/floating-island-5xWDzTda.webp","assets/ghe-dao-C2FVN406.webp","assets/ghe-du-CwezvCCH.webp","assets/ghe-gia-CXDXD-iU.webp","assets/ghe-may-Cey6jyod.webp","assets/ghe-muc-CpZhuo0t.webp","assets/ghe-phen-DqUlGC4w.webp","assets/ghe-phong-CVKxrOBh.webp","assets/ghe-sen-B5hBpN1E.webp","assets/goc-khung-BRqhLePs.webp","assets/index-CXuWERM5.js","assets/index-DGue-GI0.css","assets/khach-ho-CBqbNL8f.webp","assets/khach-kiem-C3AmfoVG.webp","assets/khach-ngu-Bqm0mwA1.webp","assets/le-day-tet-C2la0Mqi.webp","assets/le-day-thu-bwlIVYwB.webp","assets/le-mam-tet-OVM5ANq2.webp","assets/le-mam-thu-DIKMQYyS.webp","assets/le-tranh-tet-BBqotqVn.webp","assets/le-tranh-thu-DBZVawCv.webp","assets/lo-PXodU5R_.webp","assets/muop-dan-duong-q9KfZY0Q.webp","assets/nhan-vat-onU-YVnT.webp","assets/pavilion-Bv4Ze4ss.webp","assets/phi-thang-Div6KEJ6.webp","assets/pose-cuuvi-1-DXKH74Rz.webp","assets/pose-cuuvi-2-imsG4ti7.webp","assets/pose-cuuvi-3-C9M2p_Ml.webp","assets/pose-hoa-1-jJ8CJT5z.webp","assets/pose-hoa-2-DLCs1PNF.webp","assets/pose-hoa-3-C-lNoEkq.webp","assets/pose-loi-1-JuTgzjv3.webp","assets/pose-loi-2-CnsgdYGJ.webp","assets/pose-loi-3-DSgIxUqX.webp","assets/pose-muop-1-B6nF6t8a.webp","assets/pose-muop-2-E5TSPdLt.webp","assets/pose-muop-3-DMWihGY7.webp","assets/pose-nguyet-1-CPHPycoU.webp","assets/pose-nguyet-2-DeyFgyK3.webp","assets/pose-nguyet-3-BhYeG2pb.webp","assets/pose-quyt-1-C78EPJnG.webp","assets/pose-quyt-2-WsIGKbE2.webp","assets/pose-quyt-3-CSI8E-hk.webp","assets/pose-than-1-D4A57Gef.webp","assets/pose-than-2-C9WeWI6q.webp","assets/pose-than-3-8heEvqk-.webp","assets/pose-tuyet-1-DevktYU7.webp","assets/pose-tuyet-2-CQ2R2P9c.webp","assets/pose-tuyet-3-DDfZaLwd.webp","assets/qua-banh-DE8al9kc.webp","assets/qua-ca-drJorlqH.webp","assets/qua-co-BeBUzZJC.webp","assets/qua-sup-CkdklfAo.webp","assets/suoi-1n-Oy1I-.webp","assets/sword-DywRmK3I.webp","assets/tea-table-BhTsRpoo.webp","assets/teapot-BnpFcOJC.webp","assets/tho-nguyet-B78eQ9EB.webp","assets/trang-tri-binh-1-DRyT3ILN.webp","assets/trang-tri-binh-2-DEWnxxPY.webp","assets/trang-tri-binh-3-Cv8j68xO.webp","assets/trang-tri-binh-4-BdLVFDNV.webp","assets/trang-tri-binh-tet-B78OZjNL.webp","assets/trang-tri-binh-thu-D8sa7PAP.webp","assets/trang-tri-cay-1-99-Z2VL8.webp","assets/trang-tri-cay-2-BI5oYVNC.webp","assets/trang-tri-cay-3-CPxkWQ4N.webp","assets/trang-tri-cay-4-BvG3eO16.webp","assets/trang-tri-cay-tet-v_HQKUIa.webp","assets/trang-tri-cay-thu-DKJOpgny.webp","assets/trang-tri-den-1-BomYcYBd.webp","assets/trang-tri-den-2-BXI7SyiE.webp","assets/trang-tri-den-3-CtAHmZ2P.webp","assets/trang-tri-den-4-CTY9-IAp.webp","assets/trang-tri-den-tet-CSU7jAX_.webp","assets/trang-tri-den-thu-C2COKSn3.webp","assets/truyen-duoi-1-DBwdMulq.webp","assets/truyen-kiep-1-Cm1U0ncj.webp","assets/truyen-kiep-2-BZJZSx_H.webp","assets/truyen-la-1-BF82sdJ3.webp","assets/truyen-la-2-BC9vA9DA.webp","assets/truyen-lo-1-BADf69LE.webp","assets/truyen-lo-2-Dg3jgQAP.webp","assets/truyen-quan-1-Dbj0N4dq.webp","assets/truyen-quan-2-Dg1Ct7ZM.webp","assets/truyen-suoi-1-B4pM8lj4.webp","assets/truyen-trang-1-FkxgWBTB.webp","assets/vuon-BkX8namV.webp","assets/walk-cuuvi-1-BH-KQZek.webp","assets/walk-hoa-1-BzKEl7hJ.webp","assets/walk-loi-1-BEx3pkc8.webp","assets/walk-muop-1-CUCqh6Ov.webp","assets/walk-nguyet-1-D1FY1X_B.webp","assets/walk-quyt-1-B56dzwL3.webp","assets/walk-than-1-DkH8OU3Y.webp","assets/walk-tuyet-1-C88LATVr.webp","bieu-tuong-180.png","bieu-tuong-192.png","bieu-tuong-512.png","bieu-tuong-tron-512.png","manifest.webmanifest"];
/** File code chính của bản này, để chắc trang vừa tải đúng là bản này */
const ENTRY = 'assets/index-CXuWERM5.js';
/** Mọi game trên cùng địa chỉ github.io dùng chung chỗ cất, nên tên phải riêng */
const CACHE = 'tiem-tra-meo-tep';
const PAGE = new URL('./', self.registration.scope).href;
const full = (file) => new URL(file, PAGE).href;
const hashed = (url) => url.startsWith(full('assets/'));
const find = (cache, url) => cache.match(url, { ignoreVary: true });

async function keep(cache, url) {
  if (hashed(url) && await find(cache, url)) return;
  const res = await fetch(url, { cache: hashed(url) ? 'default' : 'reload' });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  await cache.put(url, res);
}

self.addEventListener('install', (e) => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await Promise.all(CORE.map((file) => keep(cache, full(file))));
  // Trang cất sau cùng, và phải khớp với code vừa cất. Mạng còn đưa trang cũ thì bỏ, lần sau thử lại.
  const res = await fetch(PAGE, { cache: 'reload' });
  if (!res.ok || !(await res.clone().text()).includes(ENTRY)) throw new Error('Trang chưa khớp với bản này');
  await cache.put(PAGE, res);
  await self.skipWaiting();
})()));

self.addEventListener('activate', (e) => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  const known = new Set([PAGE, ...FILES.map(full)]);
  for (const req of await cache.keys()) if (!known.has(req.url)) await cache.delete(req);
  await self.clients.claim();
})()));

/** Trang: hỏi mạng trước, mạng chết hoặc chậm quá 6 giây thì mở bản đã cất */
async function page(request) {
  const saved = async () => find(await caches.open(CACHE), PAGE);
  const net = fetch(request, { cache: 'no-cache' });
  const slow = new Promise((done) => { setTimeout(() => done(saved()), 6000); });
  try {
    return await Promise.race([net, slow]) ?? await net;
  } catch {
    return await saved() ?? Response.error();
  }
}
async function asset(request) {
  const cache = await caches.open(CACHE);
  const got = await find(cache, request.url);
  if (got) return got;
  const res = await fetch(request);
  if (res.status === 200) await cache.put(request.url, res.clone()).catch(() => {});
  return res;
}
self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET') return;
  const url = request.url.split(/[?#]/)[0];
  if (request.mode === 'navigate' && (url === PAGE || url === full('index.html'))) e.respondWith(page(request));
  else if (hashed(url)) e.respondWith(asset(request));
  // Biểu tượng và bảng khai báo: hỏi mạng trước, mất mạng thì lấy bản đã cất
  else if (CORE.some((file) => full(file) === url)) e.respondWith(fetch(request).catch(async () => await find(await caches.open(CACHE), url) ?? Response.error()));
});

/** Game đã cài thì tải nốt mọi tranh còn thiếu, mỗi lúc vài file cho nhẹ mạng */
async function fill() {
  const cache = await caches.open(CACHE);
  const queue = FILES.map(full).filter(hashed);
  const work = async () => { for (let url; (url = queue.shift());) await keep(cache, url).catch(() => {}); };
  await Promise.all([work(), work(), work(), work()]);
}
self.addEventListener('message', (e) => { if (e.data === 'tai-du') e.waitUntil(fill()); });

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const open = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).find((c) => c.url.startsWith(PAGE));
    return open ? open.focus() : self.clients.openWindow(PAGE);
  })());
});
