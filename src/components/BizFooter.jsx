import React from 'react';

// ✅ BIZ-FOOTER (2026-12-07): 토스페이먼츠 카드사 심사 · 전자상거래법 제10조 사업자정보 표시 — 사업자등록증과 글자까지 같게
export default function BizFooter({ style }) {
  const s = { fontSize: 'calc(11px * var(--fs, 1))', lineHeight: 1.75, color: 'rgba(140,150,160,0.95)', padding: '18px 16px 28px', borderTop: '1px solid rgba(140,150,160,0.25)', marginTop: '8px', wordBreak: 'keep-all', ...style };
  const a = { color: 'inherit', textDecoration: 'underline' };
  return (
    <footer style={s}>
      <div style={{ fontWeight: 800, marginBottom: '4px' }}>썬제이유랩</div>
      <div>대표자 김승철 · 사업자등록번호 665-10-03351</div>
      <div>주소 강원특별자치도 강릉시 노가니남길 25, 202동 405호(노암동, 2주공아파트)</div>
      <div>전화 010-7249-8089 · 이메일 sunjulab.a1@gmail.com</div>
      <div>통신판매업 신고: 간이과세자로 신고 면제</div>
      <div style={{ marginTop: '6px' }}>
        <a href="/refund.html" style={a}>환불정책</a>{' · '}
        <a href="/meta/privacy.html" style={a}>개인정보처리방침</a>
      </div>
    </footer>
  );
}
