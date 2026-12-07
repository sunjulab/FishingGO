// ✅ TOSS-BILLING (2026-12-07): 토스페이먼츠 v2 SDK — 카드 등록(빌링 인증)만 화면에서 하고, 빌링키 발급·청구는 서버가 한다
// 클라이언트 키는 공개돼도 되는 값 · 라이브 전환 때 VITE_TOSS_CLIENT_KEY(live_ck_…)로 바꾼다
export const TOSS_CLIENT_KEY = import.meta.env.VITE_TOSS_CLIENT_KEY || 'test_ck_BX7zk2yd8yJlQAQekexE3x9POLqK';
export const TOSS_IS_TEST = TOSS_CLIENT_KEY.startsWith('test_');
const SDK = 'https://js.tosspayments.com/v2/standard';
let sdkP = null;
function loadSdk() {
  if (window.TossPayments) return Promise.resolve(window.TossPayments);
  if (sdkP) return sdkP;
  sdkP = new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = SDK; s.async = true;
    s.onload = () => (window.TossPayments ? ok(window.TossPayments) : no(new Error('결제 모듈을 불러오지 못했습니다.')));
    s.onerror = () => { sdkP = null; no(new Error('결제 모듈을 불러오지 못했습니다. 네트워크를 확인해 주세요.')); };
    document.head.appendChild(s);
  });
  return sdkP;
}
// 카드 등록 창 → 성공하면 successUrl?authKey=…&customerKey=… 로 돌아온다
export async function requestTossBillingAuth({ customerKey, email, name }) {
  const TossPayments = await loadSdk();
  const tp = TossPayments(TOSS_CLIENT_KEY);
  const payment = tp.payment({ customerKey });
  const back = `${window.location.origin}/vvip-subscribe/`;
  await payment.requestBillingAuth({
    method: 'CARD',
    successUrl: `${back}?toss=ok`,
    failUrl: `${back}?toss=fail`,
    ...(email && /@/.test(email) ? { customerEmail: email } : {}),
    ...(name ? { customerName: String(name).slice(0, 30) } : {}),
  });
}
