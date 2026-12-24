// 마감 뒤 투표 화면과 진행 화면에 같은 결과를 그린다
function drawResult(box, s) {
  const p = v => s.total ? (v / s.total * 100).toFixed(1) + '%' : '0%';
  box.innerHTML = `<div class="res"><div class="y">찬성<div class="big one">${+s.yes}명</div>${p(s.yes)}</div>
<div class="n">반대<div class="big one">${+s.no}명</div>${p(s.no)}</div></div>
<div class="bar" aria-hidden="true"><i style="flex:${+s.yes};background:var(--yes)"${s.yes ? '' : ' hidden'}></i><i style="flex:${+s.no};background:var(--no)"${s.no ? '' : ' hidden'}></i></div>
<p style="text-align:center">교사 ${+s.eligible}명 중 ${+s.total}명 투표, ${s.eligible - s.total}명 미투표</p>
<p class="mute" style="text-align:center">비율은 투표한 인원 기준입니다.</p>`;
}
