(() => {
 const $=id=>document.getElementById(id), key='still-settings-v1', logKey='still-log-v1';
 const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))||f;}catch{return f;}};
 const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch{}};
 const defaults={focus:25,short:5,long:15}, limits={focus:180,short:60,long:60};
 const stored=read(key,{}), durations={...defaults};
 for(const m of Object.keys(defaults)){const n=stored[m];if(Number.isInteger(n)&&n>=1&&n<=limits[m])durations[m]=n;$(m+'-min').value=durations[m];}
 let mode='focus',total=durations.focus*60,left=total,deadline=0,tick=null;
 const labels={focus:'Focus session',short:'Short break',long:'Long break'}, circumference=2*Math.PI*99;
 const day=()=>{const d=new Date();return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;};
 function stats(add=0){let l=read(logKey,{});if(l.day!==day())l={day:day(),sessions:0,minutes:0};if(add){l.sessions++;l.minutes+=add;save(logKey,l);}$('sessions').textContent=l.sessions||0;$('minutes').textContent=l.minutes||0;}
 function stop(){if(tick!==null)clearInterval(tick);tick=null;}
 function render(){const m=Math.floor(left/60),s=left%60;$('clock').textContent=`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;$('ring').style.strokeDasharray=circumference;$('ring').style.strokeDashoffset=circumference*(1-left/total);$('mode-label').textContent=labels[mode];$('start').textContent=tick!==null?'Pause':left===total||left===0?(mode==='focus'?'Start focus':'Start break'):'Resume';document.title=(tick!==null?$('clock').textContent+' · ':'')+'Still | Alexander Minagar';}
 function update(){left=Math.max(0,Math.ceil((deadline-Date.now())/1000));if(!left){stop();if(mode==='focus')stats(total/60);$('message').textContent=mode==='focus'?'Focus complete. Time for a break.':'Break complete. Ready to focus?';}render();}
 function reset(message='Ready when you are.'){stop();total=left=durations[mode]*60;$('message').textContent=message;render();}
 document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.mode===mode)return;mode=b.dataset.mode;document.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));reset();}));
 $('start').addEventListener('click',()=>{if(tick!==null){update();if(tick!==null){stop();$('message').textContent='Paused.';render();}return;}if(!left)left=total;deadline=Date.now()+left*1000;tick=setInterval(update,200);$('message').textContent=mode==='focus'?'One thing at a time.':'Enjoy your break.';render();});
 $('reset').addEventListener('click',()=>reset());
 $('settings').addEventListener('submit',e=>{e.preventDefault();if(!$('settings').reportValidity())return;for(const m of Object.keys(defaults))durations[m]=Number($(m+'-min').value);save(key,durations);reset('Durations updated.');});
 document.addEventListener('visibilitychange',()=>{if(tick!==null)update();stats();});window.addEventListener('focus',()=>stats());stats();render();
})();
