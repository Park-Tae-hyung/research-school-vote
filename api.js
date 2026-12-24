// 공개용 키입니다. 표와 결과 테이블은 이 키로 직접 읽을 수 없고, 정해진 함수만 부를 수 있습니다.
const API = 'https://tntywsmcdnxtqrejawbh.supabase.co/rest/v1/rpc/';
const KEY = 'sb_publishable_sjo3OBfZInETcCvVdj5-XQ_b1gfhoz0';
async function rpc(name, body) {
  const r = await fetch(API + name, {
    method: 'POST', cache: 'no-store', referrerPolicy: 'no-referrer',
    headers: { apikey: KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(body), signal: AbortSignal.timeout(12000)
  });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
}
