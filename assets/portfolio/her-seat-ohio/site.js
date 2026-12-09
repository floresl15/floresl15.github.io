(function(){
  // Homepage: compare the 2026 baseline with a 50% parity illustration.
  const homeGrid=document.getElementById('home-seat-grid');
  const homeToggle=document.getElementById('home-parity-toggle');
  const homeCount=document.getElementById('home-seat-count');
  if(homeGrid && homeToggle){
    for(let i=0;i<132;i++){const s=document.createElement('span');s.className='seat'+(i<46?' w':'');homeGrid.appendChild(s);}
    let parity=false;
    homeToggle.addEventListener('click',()=>{parity=!parity;const seats=homeGrid.children;for(let i=46;i<66;i++)seats[i].className='seat'+(parity?' w extra':'');homeCount.textContent=parity?'66':'46';homeToggle.textContent=parity?'Show 2026: 46 seats':'Show parity: 66 seats';homeToggle.setAttribute('aria-pressed',String(parity));});
  }
  // Animated evidence bars.
  const bars=document.querySelectorAll('.track i[data-w]');
  function fillBars(){bars.forEach(b=>{b.style.width=(Number(b.dataset.w)*2)+'%';});}
  if(bars.length && 'IntersectionObserver' in window){const target=bars[0].closest('.bars');new IntersectionObserver((entries,obs)=>{if(entries[0].isIntersecting){fillBars();obs.disconnect();}}).observe(target);}else if(bars.length){fillBars();}
  // Leader directory search and political-affiliation filter.
  const search=document.getElementById('leader-search'), filter=document.getElementById('party-filter'), leaderGrid=document.getElementById('leader-grid'), leaderCount=document.getElementById('leader-count');
  function filterLeaders(){if(!leaderGrid)return;const q=(search?.value||'').toLowerCase().trim(),f=filter?.value||'all';let count=0;leaderGrid.querySelectorAll('.leader-card').forEach(card=>{const matchText=(card.dataset.name||'').includes(q),matchParty=f==='all'||card.dataset.party===f;const visible=matchText&&matchParty;card.hidden=!visible;if(visible)count++;});if(leaderCount)leaderCount.textContent='Showing '+count+' leader'+(count===1?'':'s');}
  search?.addEventListener('input',filterLeaders);filter?.addEventListener('change',filterLeaders);
  // Goal page: slider updates seat visualization and percentage.
  const goalGrid=document.getElementById('goal-seat-grid'),slider=document.getElementById('seat-slider'),sliderSeats=document.getElementById('slider-seats'),sliderPercent=document.getElementById('slider-percent');
  if(goalGrid&&slider){for(let i=0;i<132;i++){const s=document.createElement('span');s.className='seat'+(i<46?' w':'');goalGrid.appendChild(s);}const update=()=>{const n=Number(slider.value);[...goalGrid.children].forEach((s,i)=>s.className='seat'+(i<n?' w'+(i>=46?' extra':''):''));sliderSeats.textContent=n;sliderPercent.textContent=(n/132*100).toFixed(1)+'%';slider.setAttribute('aria-valuetext',n+' of 132 seats, '+(n/132*100).toFixed(1)+' percent');};slider.addEventListener('input',update);update();}
  // Action checklist progress indicator.
  const checklist=document.getElementById('action-checklist'),progress=document.getElementById('action-progress'),progressLabel=document.getElementById('action-progress-label');
  if(checklist&&progress){const boxes=[...checklist.querySelectorAll('input[type=checkbox]')];const update=()=>{const n=boxes.filter(b=>b.checked).length;progress.style.width=(n/boxes.length*100)+'%';progressLabel.textContent=n+' of '+boxes.length+' actions selected';};boxes.forEach(b=>b.addEventListener('change',update));update();}
})();
