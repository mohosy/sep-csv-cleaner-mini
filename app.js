const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<textarea id="csv">name,score\nAda,91\nLinus,88\n,77\nGrace,</textarea><button id="clean">Clean</button>';
function run(){const lines=document.getElementById('csv').value.trim().split('\n');const rows=lines.map(l=>l.split(','));const header=rows[0];const clean=[header.join(',')];for(const r of rows.slice(1)){if(r.every(x=>x.trim()===''))continue;clean.push(r.map(x=>x.trim()===''?'N/A':x.trim()).join(','));}out.textContent=clean.join('\n');}
ui.onclick=e=>{if(e.target.id==='clean')run()};run();
