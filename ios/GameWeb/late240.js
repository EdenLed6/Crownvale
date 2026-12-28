'use strict';

// Preview the real turn rules on a private copy of the order book.
function forecast240(s,i,r,p){
 if(!r.raw&&!r.mid)return '';
 const copy={...s,guild219:{...s.guild219,rows:s.guild219.rows.map(row=>({...row}))}};
 shiftGuild219(copy,{hp:1,cleared:true},true);
 const next=copy.guild219.rows[i],d=trades219[i];
 const moves=['raw','mid','stock'].map((k,j)=>r[k]===next[k]?'':'<span>'+goodsArt219(i,j)+[d.raw,d.mid,d.good][j]+' '+r[k]+' → '+next[k]+'</span>').join('');
 const stop=!p.source&&r.raw?d.source:d.finish;
 return '<details class="forecast240"><summary>After a win <b>'+(next.stock>r.stock?d.good:next.mid>r.mid?d.mid:'Paused')+'</b></summary><div>'+(moves||'Build '+structures[stop][0])+'</div></details>';
}

function seal240(s,v,n,choice){
 const i=petitions219[n][2],aid=guildStock219(s,i),cost=4+n;
 const shortfall=choice===0&&!aid?Math.max(0,cost-s.gold):0;
 const label=shortfall?'Need '+shortfall+' gold':choice===0?'Spend '+(aid?'1 '+loads219[i]:cost+' gold'):choice===1?'Accept '+(3+Math.floor(n/3))+' gold':'Disarm both';
 const payment=choice===0&&aid?goodsArt219(i,2):icon(choice===2?'sword':'gold');
 const house=ruler219(n);
 return '<div class="dispatch219 dispatch239" role="status">'+courtPreview239(v,house,(house+1)%3,choice)+'</div>'+
 '<div class="verdict240"><button type="button" class="reset240" data-do="court219:open">Cancel</button>'+
 btn('court219:seal-'+n+'-'+choice,payment+label,'cta primary confirm219',shortfall?label:'Seal decision · '+label,!!shortfall)+'</div>';
}

function workSteps240(proof){
 const step=proof?2:0;
 return '<ol class="steps240" aria-label="Work stages">'+['Survey','Return alive','Build'].map((label,i)=>
  '<li'+(step===i?' aria-current="step"':'')+'>'+(i<step?glyph('check'):icon(['map','helm','build'][i]))+label+'</li>').join('')+'</ol>';
}

function route240(p){
 return '<div class="route240">'+icon('map')+'<span>'+regions23[p.region].name+' · Risk '+p.tier+'+'+
 '<small>'+(p.mode===3?'Map '+p.cover+'%, then reach the light.':instructions13[p.mode])+'</small></span></div>';
}
