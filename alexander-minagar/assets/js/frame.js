(() => {
  const films = window.FRAME_FILMS;
  const $ = id => document.getElementById(id);
  let limit = 24;
  const stars = r => '★'.repeat(Math.floor(r)) + (r % 1 ? '½' : '');
  const filtered = () => {
    const q = $('search').value.trim().toLowerCase();
    const r = $('rating').value;
    const g = $('genre').value;
    const list = films.filter(f => f.title.toLowerCase().includes(q) && (r === 'all' || f.rating === Number(r)) && (g === 'all' || f.genres.includes(g)));
    if ($('sort').value !== 'rank') list.sort((a,b) => a.title.localeCompare(b.title) * ($('sort').value === 'az' ? 1 : -1));
    return list;
  };
  function card(f) {
    const a = document.createElement('a'); a.className = 'frame-card';
    a.href = 'https://letterboxd.com/search/films/' + encodeURIComponent(f.title) + '/'; a.target = '_blank'; a.rel = 'noopener noreferrer';
    const art = document.createElement('div'); art.className = 'frame-art tone-' + (films.indexOf(f)%6); art.setAttribute('aria-hidden','true');
    const number = document.createElement('span'); number.textContent = String(films.indexOf(f)+1).padStart(3,'0');
    const name = document.createElement('strong'); name.textContent = f.title; art.append(number,name);
    const meta = document.createElement('div'); meta.className = 'frame-meta';
    const title = document.createElement('span'); title.textContent = f.title;
    const rating = document.createElement('span'); rating.className = 'frame-stars'; rating.textContent = stars(f.rating); rating.setAttribute('aria-label', f.rating + ' out of 5 stars');
    const genres = document.createElement('span'); genres.className = 'frame-genres'; genres.textContent = f.genres.join(' · ');
    meta.append(title,rating,genres); a.append(art,meta); return a;
  }
  function render() { const list=filtered(); $('film-grid').replaceChildren(...list.slice(0,limit).map(card)); $('results').textContent = list.length ? `Showing ${Math.min(limit,list.length)} of ${list.length} films` : 'No films match your filters.'; $('more').hidden = list.length <= limit; $('random').disabled = !list.length; }
  $('total').textContent=films.length; $('perfect').textContent=films.filter(f=>f.rating===5).length; $('average').textContent=(films.reduce((s,f)=>s+f.rating,0)/films.length).toFixed(2);
  ['search','rating','genre','sort'].forEach(id=>$(id).addEventListener(id==='search'?'input':'change',()=>{limit=24;$('pick').hidden=true;render();}));
  $('more').addEventListener('click',()=>{limit+=24;render();});
  $('random').addEventListener('click',()=>{const list=filtered();if(!list.length)return;const f=list[Math.floor(Math.random()*list.length)];const label=document.createElement('p');label.textContent='Tonight’s pick';const a=document.createElement('a');a.textContent=f.title+' · '+stars(f.rating)+' ↗';a.href='https://letterboxd.com/search/films/'+encodeURIComponent(f.title)+'/';a.target='_blank';a.rel='noopener noreferrer';$('pick').replaceChildren(label,a);$('pick').hidden=false;});
  const genres = [...new Set(films.flatMap(f => f.genres))].sort();
  for (const genre of genres) { const option = document.createElement('option'); option.value = genre; option.textContent = genre + ' (' + films.filter(f => f.genres.includes(genre)).length + ')'; $('genre').append(option); }
  render();
})();
