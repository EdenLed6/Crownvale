# Statement starts outside the 2.6 traces

Columns are zero-based. A missing trace is a test lead. It does not establish a defect.

| File and position | Source excerpt |
|---|---|
| [web/archive.js:3:48](../web/archive.js#L3) | throw Error('Invalid size'); |
| [web/archive.js:5:110](../web/archive.js#L5) | throw Error('Invalid characters'); |
| [web/archive.js:21:18](../web/archive.js#L21) | throw Error('Migration failed'); |
| [web/archive.js:36:13](../web/archive.js#L36) | console.warn('Save recovery',path,err.message)} |
| [web/archive.js:78:2](../web/archive.js#L78) | const box=$('saveText');box.focus();box.select(); |
| [web/archive.js:78:26](../web/archive.js#L78) | box.focus();box.select(); |
| [web/archive.js:78:38](../web/archive.js#L78) | box.select(); |
| [web/archive.js:79:2](../web/archive.js#L79) | const ok=document.execCommand('copy');toast(ok?'Save code copied':'Long press the selected text and  |
| [web/archive.js:79:40](../web/archive.js#L79) | toast(ok?'Save code copied':'Long press the selected text and copy');break; |
| [web/archive.js:79:109](../web/archive.js#L79) | break; |
| [web/archive.js:86:14](../web/archive.js#L86) | loadedVale=null;toast('Invalid or unavailable save. Town unchanged.')} |
| [web/archive.js:86:30](../web/archive.js#L86) | toast('Invalid or unavailable save. Town unchanged.')} |
| [web/atlas.js:46:79](../web/atlas.js#L46) | return; |
| [web/atlas.js:49:7](../web/atlas.js#L49) | a.offset&#91;0&#93;+=dx;a.offset&#91;1&#93;+=dy} |
| [web/atlas.js:49:23](../web/atlas.js#L49) | a.offset&#91;1&#93;+=dy} |
| [web/atlas.js:53:33](../web/atlas.js#L53) | e.stopPropagation();a.panning=false}else if(e.target===field)dismissWorldSheet()}; |
| [web/atlas.js:53:53](../web/atlas.js#L53) | a.panning=false}else if(e.target===field)dismissWorldSheet()}; |
| [web/atlas.js:53:94](../web/atlas.js#L53) | dismissWorldSheet()}; |
| [web/atlas.js:72:12](../web/atlas.js#L72) | return; |
| [web/audio.js:56:72](../web/audio.js#L56) | return; |
| [web/bestiary.js:128:18](../web/bestiary.js#L128) | return Math.hypot(j.x-b.aimX,j.z-b.aimZ)&lt;=width; |
| [web/bestiary.js:130:2](../web/bestiary.js#L130) | const sn=Math.sin(n.face),cs=Math.cos(n.face),along=dx*sn+dz*cs; |
| [web/bestiary.js:131:2](../web/bestiary.js#L131) | return along&gt;=0&amp;&amp;along&lt;=n.range&amp;&amp;Math.abs(dx*cs-dz*sn)&lt;=width; |
| [web/bestiary.js:134:14](../web/bestiary.js#L134) | return false; |
| [web/bestiary.js:135:18](../web/bestiary.js#L135) | return d&gt;=width; |
| [web/bestiary.js:140:66](../web/bestiary.js#L140) | q.beast.alarm=4; |
| [web/bestiary.js:148:51](../web/bestiary.js#L148) | force*=.68; |
| [web/bestiary.js:149:32](../web/bestiary.js#L149) | force*=1.41; |
| [web/bestiary.js:180:36](../web/bestiary.js#L180) | moveTo(j,j.x-n.x,j.z-n.z,2.46); |
| [web/bestiary.js:181:18](../web/bestiary.js#L181) | moveTo(j,n.x-j.x,n.z-j.z,1.81); |
| [web/bestiary.js:182:18](../web/bestiary.js#L182) | j.cool=Math.max(j.cool,.92); |
| [web/bestiary.js:183:18](../web/bestiary.js#L183) | j.roll=Math.max(j.roll,.59); |
| [web/bestiary.js:185:18](../web/bestiary.js#L185) | j.counter=0; |
| [web/bestiary.js:189:2](../web/bestiary.js#L189) | b.lunge=.29; |
| [web/bestiary.js:190:2](../web/bestiary.js#L190) | b.toX=b.code==='C'?n.x+Math.sin(n.face)*n.range:b.aimX; |
| [web/bestiary.js:191:2](../web/bestiary.js#L191) | b.toZ=b.code==='C'?n.z+Math.cos(n.face)*n.range:b.aimZ; |
| [web/bestiary.js:192:2](../web/bestiary.js#L192) | b.jumping=b.code==='J'; |
| [web/bestiary.js:196:49](../web/bestiary.js#L196) | n.open=n.rest; |
| [web/bestiary.js:456:25](../web/bestiary.js#L456) | obj.position.y+=.868*Math.sin(Math.PI*b.lunge/.29); |
| [web/bestiary.js:457:38](../web/bestiary.js#L457) | obj.position.y-=.244; |
| [web/bestiary.js:471:18](../web/bestiary.js#L471) | return; |
| [web/bestiary.js:476:2](../web/bestiary.js#L476) | const p=1-n.swing*4,d=Math.hypot(b.aimX-n.x,b.aimZ-n.z); |
| [web/bestiary.js:477:2](../web/bestiary.js#L477) | u.fx.position.y=u.hy*(1-p)+Math.sin(Math.PI*p)*.75; |
| [web/bestiary.js:478:2](../web/bestiary.js#L478) | u.fx.position.z=d*p/obj.scale.z;u.fx.scale.setScalar(.79); |
| [web/bestiary.js:478:34](../web/bestiary.js#L478) | u.fx.scale.setScalar(.79); |
| [web/biomes.js:587:4](../web/biomes.js#L587) | raft.position.set(j.x,.018+.013*Math.sin(t*3.338),j.z); |
| [web/biomes.js:588:4](../web/biomes.js#L588) | raft.rotation.y=j.face&#124;&#124;0;raft.rotation.z=.031*Math.sin(t*2.32); |
| [web/biomes.js:588:30](../web/biomes.js#L588) | raft.rotation.z=.031*Math.sin(t*2.32); |
| [web/buildings.js:1093:6](../web/buildings.js#L1093) | prism(face,trim,.073,.073,&#91;&#91;-.336,.178&#93;,&#91;-.295,-.452&#93;,&#91;.318,-.452&#93;,&#91;.336,.178&#93;&#93;); |
| [web/buildings.js:1094:6](../web/buildings.js#L1094) | drum(face,gold,0,-.116,.147,.233,.063,1,10).rotation.x=PI/2; |
| [web/buildings.js:1095:6](../web/buildings.js#L1095) | box(face,pine,0,-.116,.188,.198,.198,.034,PI/4); |
| [web/chambers.js:26:88](../web/chambers.js#L26) | return; |
| [web/civic.js:24:81](../web/civic.js#L24) | return; |
| [web/civic.js:107:73](../web/civic.js#L107) | return false; |
| [web/civic.js:242:34](../web/civic.js#L242) | return null; |
| [web/domain-ui.js:55:31](../web/domain-ui.js#L55) | return true; |
| [web/domain-ui.js:61:2](../web/domain-ui.js#L61) | const site=op==='pinSite',target=(site?'b:':'r:')+i; |
| [web/domain-ui.js:62:2](../web/domain-ui.js#L62) | if((site&amp;&amp;(!b&#124;&#124;b.l&gt;=12))&#124;&#124;(!site&amp;&amp;(!studies&#91;i&#93;&#124;&#124;d.known.includes(i))))break; |
| [web/domain-ui.js:62:72](../web/domain-ui.js#L62) | break; |
| [web/domain-ui.js:63:2](../web/domain-ui.js#L63) | if(s.targetPlan===target)delete s.targetPlan;else s.targetPlan=target; |
| [web/domain-ui.js:63:27](../web/domain-ui.js#L63) | delete s.targetPlan;else s.targetPlan=target; |
| [web/domain-ui.js:63:52](../web/domain-ui.js#L63) | s.targetPlan=target; |
| [web/domain-ui.js:64:2](../web/domain-ui.js#L64) | save();screen(); |
| [web/domain-ui.js:64:9](../web/domain-ui.js#L64) | screen(); |
| [web/domain-ui.js:65:2](../web/domain-ui.js#L65) | if(site)management(i); |
| [web/domain-ui.js:65:10](../web/domain-ui.js#L65) | management(i); |
| [web/domain-ui.js:66:7](../web/domain-ui.js#L66) | researchHall(studies&#91;i&#93;.branch,'',i); |
| [web/domain-ui.js:67:2](../web/domain-ui.js#L67) | break; |
| [web/domain-ui.js:70:18](../web/domain-ui.js#L70) | upgrades(index);break; |
| [web/domain-ui.js:70:34](../web/domain-ui.js#L70) | break; |
| [web/domain-ui.js:71:14](../web/domain-ui.js#L71) | researchHall(i&#124;&#124;0);break; |
| [web/domain-ui.js:71:33](../web/domain-ui.js#L71) | break; |
| [web/domain-ui.js:74:13](../web/domain-ui.js#L74) | works();break; |
| [web/domain-ui.js:74:21](../web/domain-ui.js#L74) | break; |
| [web/domain-ui.js:76:14](../web/domain-ui.js#L76) | if(refine(s,i)){recordDeed(s,'Refined '+i+' ingots');save();screen();smithy();toast('+'+i+' ingots') |
| [web/domain-ui.js:76:30](../web/domain-ui.js#L76) | recordDeed(s,'Refined '+i+' ingots');save();screen();smithy();toast('+'+i+' ingots')}break; |
| [web/domain-ui.js:76:67](../web/domain-ui.js#L76) | save();screen();smithy();toast('+'+i+' ingots')}break; |
| [web/domain-ui.js:76:74](../web/domain-ui.js#L76) | screen();smithy();toast('+'+i+' ingots')}break; |
| [web/domain-ui.js:76:83](../web/domain-ui.js#L76) | smithy();toast('+'+i+' ingots')}break; |
| [web/domain-ui.js:76:92](../web/domain-ui.js#L76) | toast('+'+i+' ingots')}break; |
| [web/domain-ui.js:76:115](../web/domain-ui.js#L76) | break; |
| [web/domain-ui.js:81:14](../web/domain-ui.js#L81) | rankBook(i);break; |
| [web/domain-ui.js:81:26](../web/domain-ui.js#L81) | break; |
| [web/domain-ui.js:83:71](../web/domain-ui.js#L83) | break; |
| [web/domain-ui.js:84:34](../web/domain-ui.js#L84) | toast('Need 20 coins to switch');break} |
| [web/domain-ui.js:84:67](../web/domain-ui.js#L84) | break} |
| [web/domain-ui.js:90:2](../web/domain-ui.js#L90) | if(i&gt;0&amp;&amp;b&amp;&amp;sumCount(s,b.t)&gt;1){ |
| [web/domain-ui.js:91:3](../web/domain-ui.js#L91) | if(freeHands(s)&lt;(b.t==='house'?2:b.t==='manor'?3:0)*b.l){toast('Reassign workers first');break} |
| [web/domain-ui.js:91:60](../web/domain-ui.js#L91) | toast('Reassign workers first');break} |
| [web/domain-ui.js:91:92](../web/domain-ui.js#L91) | break} |
| [web/domain-ui.js:92:3](../web/domain-ui.js#L92) | if(s.targetPlan?.startsWith('b:')){ |
| [web/domain-ui.js:93:4](../web/domain-ui.js#L93) | const pin=Number(s.targetPlan.slice(2)); |
| [web/domain-ui.js:94:4](../web/domain-ui.js#L94) | if(pin===i)delete s.targetPlan;else if(pin&gt;i)s.targetPlan='b:'+(pin-1); |
| [web/domain-ui.js:94:15](../web/domain-ui.js#L94) | delete s.targetPlan;else if(pin&gt;i)s.targetPlan='b:'+(pin-1); |
| [web/domain-ui.js:94:40](../web/domain-ui.js#L94) | if(pin&gt;i)s.targetPlan='b:'+(pin-1); |
| [web/domain-ui.js:94:49](../web/domain-ui.js#L94) | s.targetPlan='b:'+(pin-1); |
| [web/domain-ui.js:96:3](../web/domain-ui.js#L96) | s.town.splice(i,1);refresh(); |
| [web/domain-ui.js:96:22](../web/domain-ui.js#L96) | refresh(); |
| [web/domain-ui.js:97:3](../web/domain-ui.js#L97) | break; |
| [web/domain-ui.js:98:17](../web/domain-ui.js#L98) | catalog(index);break; |
| [web/domain-ui.js:98:32](../web/domain-ui.js#L98) | break; |
| [web/domain-ui.js:100:2](../web/domain-ui.js#L100) | const buy=op==='bulkBuy'; |
| [web/domain-ui.js:101:2](../web/domain-ui.js#L101) | if(lvl(s,'market')&amp;&amp;goods.slice(0,3).includes(index)&amp;&amp;pay(s,buy?{gold:25}:{&#91;index&#93;:50})){give(s,buy? |
| [web/domain-ui.js:101:91](../web/domain-ui.js#L101) | give(s,buy?{&#91;index&#93;:50}:{gold:15});save();screen();market()}else toast('Insufficient supplies');brea |
| [web/domain-ui.js:101:126](../web/domain-ui.js#L101) | save();screen();market()}else toast('Insufficient supplies');break; |
| [web/domain-ui.js:101:133](../web/domain-ui.js#L101) | screen();market()}else toast('Insufficient supplies');break; |
| [web/domain-ui.js:101:142](../web/domain-ui.js#L101) | market()}else toast('Insufficient supplies');break; |
| [web/domain-ui.js:101:156](../web/domain-ui.js#L101) | toast('Insufficient supplies');break; |
| [web/domain-ui.js:101:187](../web/domain-ui.js#L101) | break; |
| [web/domain-ui.js:117:37](../web/domain-ui.js#L117) | closePanel();return; |
| [web/domain-ui.js:128:10](../web/domain-ui.js#L128) | paneHistory.pop(); |
| [web/domain-ui.js:131:60](../web/domain-ui.js#L131) | paneHistory.shift(); |
| [web/dungeon.js:21:104](../web/dungeon.js#L21) | return false; |
| [web/dungeon.js:64:8](../web/dungeon.js#L64) | return 'No passage'; |
| [web/dungeon.js:72:38](../web/dungeon.js#L72) | return 'Read the tracks in the entrance'; |
| [web/dungeon.js:77:39](../web/dungeon.js#L77) | return false; |
| [web/dungeon.js:84:28](../web/dungeon.js#L84) | sagaArrival(j); |
| [web/dungeon.js:118:11](../web/dungeon.js#L118) | return 0; |
| [web/dungeon.js:134:19](../web/dungeon.js#L134) | j.hp=health(s); |
| [web/dungeon.js:135:33](../web/dungeon.js#L135) | j.hp=Math.min(health(s),j.hp+Math.ceil(health(s)/4)); |
| [web/dungeon.js:137:28](../web/dungeon.js#L137) | finishRoom(s); |
| [web/dungeon.js:143:18](../web/dungeon.js#L143) | s.steel+=2;j.steelEarned+=2} |
| [web/dungeon.js:143:29](../web/dungeon.js#L143) | j.steelEarned+=2} |
| [web/dungeon.js:150:15](../web/dungeon.js#L150) | return convoy(s); |
| [web/expanse.js:83:32](../web/expanse.js#L83) | return spot(Math.max(0,lo-.06),Math.min(1,hi+.06),spacing-1); |
| [web/expanse.js:150:37](../web/expanse.js#L150) | return; |
| [web/expanse.js:166:26](../web/expanse.js#L166) | goal=null;return} |
| [web/expanse.js:166:36](../web/expanse.js#L166) | return} |
| [web/expanse.js:178:17](../web/expanse.js#L178) | goal=null;return} |
| [web/expanse.js:178:27](../web/expanse.js#L178) | return} |
| [web/expanse.js:247:15](../web/expanse.js#L247) | return action('leave'); |
| [web/expanse.js:251:13](../web/expanse.js#L251) | return; |
| [web/game.js:7:12](../web/game.js#L7) | storageOK=false;console.error(err);return fresh()} |
| [web/game.js:7:28](../web/game.js#L7) | console.error(err);return fresh()} |
| [web/game.js:7:47](../web/game.js#L7) | return fresh()} |
| [web/game.js:59:12](../web/game.js#L59) | hud.innerHTML=streetHUD()} |
| [web/game.js:185:65](../web/game.js#L185) | delete state.vault;goal=null;stick=null;buttonHeld=false;recenter();refresh();redrawScene(); |
| [web/game.js:203:64](../web/game.js#L203) | return buildingOffer(t); |
| [web/game.js:211:3](../web/game.js#L211) | search:for(const r of &#91;12,22,34&#93;)for(let z=-r;z&lt;=r;z+=.5)for(let x=-r;x&lt;=r;x+=.5)if(!plot(state,x,z) |
| [web/game.js:211:10](../web/game.js#L211) | for(const r of &#91;12,22,34&#93;)for(let z=-r;z&lt;=r;z+=.5)for(let x=-r;x&lt;=r;x+=.5)if(!plot(state,x,z)){valid |
| [web/game.js:211:14](../web/game.js#L211) | const r of &#91;12,22,34&#93;)for(let z=-r;z&lt;=r;z+=.5)for(let x=-r;x&lt;=r;x+=.5)if(!plot(state,x,z)){valid=&#91;x, |
| [web/game.js:211:36](../web/game.js#L211) | for(let z=-r;z&lt;=r;z+=.5)for(let x=-r;x&lt;=r;x+=.5)if(!plot(state,x,z)){valid=&#91;x,z&#93;;break search} |
| [web/game.js:211:40](../web/game.js#L211) | let z=-r;z&lt;=r;z+=.5)for(let x=-r;x&lt;=r;x+=.5)if(!plot(state,x,z)){valid=&#91;x,z&#93;;break search} |
| [web/game.js:211:60](../web/game.js#L211) | for(let x=-r;x&lt;=r;x+=.5)if(!plot(state,x,z)){valid=&#91;x,z&#93;;break search} |
| [web/game.js:211:64](../web/game.js#L211) | let x=-r;x&lt;=r;x+=.5)if(!plot(state,x,z)){valid=&#91;x,z&#93;;break search} |
| [web/game.js:211:84](../web/game.js#L211) | if(!plot(state,x,z)){valid=&#91;x,z&#93;;break search} |
| [web/game.js:211:105](../web/game.js#L211) | valid=&#91;x,z&#93;;break search} |
| [web/game.js:211:117](../web/game.js#L211) | break search} |
| [web/game.js:213:12](../web/game.js#L213) | return estates(); |
| [web/game.js:239:10](../web/game.js#L239) | recenter(); |
| [web/game.js:269:4](../web/game.js#L269) | recenter();refresh();return toast('Reset complete. Old backups could not be erased.'); |
| [web/game.js:269:15](../web/game.js#L269) | refresh();return toast('Reset complete. Old backups could not be erased.'); |
| [web/game.js:269:25](../web/game.js#L269) | return toast('Reset complete. Old backups could not be erased.'); |
| [web/game.js:279:18](../web/game.js#L279) | return ninePanel(true); |
| [web/game.js:280:19](../web/game.js#L280) | s.tiles=&#91;...fixedTablets&#93;;selected=1;save();return ninePanel(); |
| [web/game.js:280:45](../web/game.js#L280) | selected=1;save();return ninePanel(); |
| [web/game.js:280:56](../web/game.js#L280) | save();return ninePanel(); |
| [web/game.js:280:63](../web/game.js#L280) | return ninePanel(); |
| [web/game.js:283:19](../web/game.js#L283) | if(winNine(s)){fanfare();save();screen();return ninePanel()}return toast('Some lines still do not to |
| [web/game.js:283:34](../web/game.js#L283) | fanfare();save();screen();return ninePanel()}return toast('Some lines still do not total 15.'); |
| [web/game.js:283:44](../web/game.js#L283) | save();screen();return ninePanel()}return toast('Some lines still do not total 15.'); |
| [web/game.js:283:51](../web/game.js#L283) | screen();return ninePanel()}return toast('Some lines still do not total 15.'); |
| [web/game.js:283:60](../web/game.js#L283) | return ninePanel()}return toast('Some lines still do not total 15.'); |
| [web/game.js:283:79](../web/game.js#L283) | return toast('Some lines still do not total 15.'); |
| [web/game.js:284:15](../web/game.js#L284) | return buildPanel(); |
| [web/game.js:288:15](../web/game.js#L288) | return smithy(); |
| [web/game.js:289:16](../web/game.js#L289) | return market(); |
| [web/game.js:291:15](../web/game.js#L291) | return smithy(); |
| [web/game.js:298:19](../web/game.js#L298) | return oathBrief(i); |
| [web/game.js:299:15](../web/game.js#L299) | if(swear(s,i))startRoad();return; |
| [web/game.js:299:29](../web/game.js#L299) | startRoad();return; |
| [web/game.js:299:41](../web/game.js#L299) | return; |
| [web/game.js:303:18](../web/game.js#L303) | j.code=&#91;&#93;;save();return alignPanel(); |
| [web/game.js:303:28](../web/game.js#L303) | save();return alignPanel(); |
| [web/game.js:303:35](../web/game.js#L303) | return alignPanel(); |
| [web/game.js:304:56](../web/game.js#L304) | return toast('The rings grind to a halt. Check the clues.'); |
| [web/game.js:313:35](../web/game.js#L313) | return toast('The empty flask · No tonics');if(tonic(s)){tone(792,.27);save();fieldHUD()}else toast( |
| [web/game.js:313:129](../web/game.js#L313) | toast(s.potion?'Already at full health':'Brew at the Alchemist');return; |
| [web/game.js:316:14](../web/game.js#L316) | return plan(s.town&#91;i&#93;.t,i); |
| [web/game.js:317:20](../web/game.js#L317) | placement.turn=(placement.turn+1)%4;preview.children&#91;0&#93;.rotation.y=placement.turn*PI/2;return; |
| [web/game.js:317:56](../web/game.js#L317) | preview.children&#91;0&#93;.rotation.y=placement.turn*PI/2;return; |
| [web/game.js:317:107](../web/game.js#L317) | return; |
| [web/game.js:318:16](../web/game.js#L318) | leavePlan();streetScene();screen();return; |
| [web/game.js:318:28](../web/game.js#L318) | streetScene();screen();return; |
| [web/game.js:318:42](../web/game.js#L318) | screen();return; |
| [web/game.js:318:51](../web/game.js#L318) | return; |
| [web/game.js:321:32](../web/game.js#L321) | return toast('Cannot build here'); |
| [web/game.js:326:20](../web/game.js#L326) | return toast('Check the upgrade requirements'); |
| [web/game.js:328:18](../web/game.js#L328) | if(passJudgment(s,arg)){save();screen();questPanel();fanfare()}return; |
| [web/game.js:328:42](../web/game.js#L328) | save();screen();questPanel();fanfare()}return; |
| [web/game.js:328:49](../web/game.js#L328) | screen();questPanel();fanfare()}return; |
| [web/game.js:328:58](../web/game.js#L328) | questPanel();fanfare()}return; |
| [web/game.js:328:71](../web/game.js#L328) | fanfare()}return; |
| [web/game.js:328:81](../web/game.js#L328) | return; |
| [web/game.js:337:3](../web/game.js#L337) | const b=s.town&#91;i&#93;,n=collect(s,i);if(!n)return inspect(i); |
| [web/game.js:337:36](../web/game.js#L337) | if(!n)return inspect(i); |
| [web/game.js:337:42](../web/game.js#L337) | return inspect(i); |
| [web/game.js:338:3](../web/game.js#L338) | screen();save();tone(890,.16);if(!modal.hidden)return management(i);pop(b,'+'+n+' '+yields&#91;b.t&#93;);ret |
| [web/game.js:338:12](../web/game.js#L338) | save();tone(890,.16);if(!modal.hidden)return management(i);pop(b,'+'+n+' '+yields&#91;b.t&#93;);return; |
| [web/game.js:338:19](../web/game.js#L338) | tone(890,.16);if(!modal.hidden)return management(i);pop(b,'+'+n+' '+yields&#91;b.t&#93;);return; |
| [web/game.js:338:33](../web/game.js#L338) | if(!modal.hidden)return management(i);pop(b,'+'+n+' '+yields&#91;b.t&#93;);return; |
| [web/game.js:338:50](../web/game.js#L338) | return management(i);pop(b,'+'+n+' '+yields&#91;b.t&#93;);return; |
| [web/game.js:338:71](../web/game.js#L338) | pop(b,'+'+n+' '+yields&#91;b.t&#93;);return; |
| [web/game.js:338:100](../web/game.js#L338) | return; |
| [web/game.js:341:67](../web/game.js#L341) | return; |
| [web/game.js:343:41](../web/game.js#L343) | return toast('Not enough '+(buying?'gold':arg)); |
| [web/game.js:347:20](../web/game.js#L347) | return toast('Check workshop and supplies'); |
| [web/game.js:350:15](../web/game.js#L350) | return briefing(i); |
| [web/game.js:351:18](../web/game.js#L351) | return trainingPanel(); |
| [web/game.js:353:20](../web/game.js#L353) | return toast('Need '+(shortages(tuition(s,arg))&#124;&#124;'a training point')); |
| [web/game.js:357:3](../web/game.js#L357) | if(trialStart(s,i))startRoad(); |
| [web/game.js:357:22](../web/game.js#L357) | startRoad(); |
| [web/game.js:358:3](../web/game.js#L358) | return; |
| [web/game.js:375:10](../web/game.js#L375) | return; |
| [web/game.js:381:80](../web/game.js#L381) | return; |
| [web/game.js:395:8](../web/game.js#L395) | const t=nextTarget(j);if(t)approach(t);else toast('Area cleared. Return to town.');return} |
| [web/game.js:395:30](../web/game.js#L395) | if(t)approach(t);else toast('Area cleared. Return to town.');return} |
| [web/game.js:395:35](../web/game.js#L395) | approach(t);else toast('Area cleared. Return to town.');return} |
| [web/game.js:395:52](../web/game.js#L395) | toast('Area cleared. Return to town.');return} |
| [web/game.js:395:91](../web/game.js#L395) | return} |
| [web/game.js:403:43](../web/game.js#L403) | return toast('The empty flask · No blessings');campPanel()} |
| [web/game.js:406:33](../web/game.js#L406) | return; |
| [web/game.js:439:31](../web/game.js#L439) | return; |
| [web/game.js:442:26](../web/game.js#L442) | closePanel(); |
| [web/game.js:446:55](../web/game.js#L446) | dismissWorldSheet();return true} |
| [web/game.js:446:75](../web/game.js#L446) | return true} |
| [web/game.js:450:20](../web/game.js#L450) | action('lookDone'); |
| [web/game.js:451:15](../web/game.js#L451) | action('cancelStreets'); |
| [web/game.js:452:19](../web/game.js#L452) | action('cancel'); |
| [web/game.js:454:6](../web/game.js#L454) | if(state.journey)status(); |
| [web/game.js:454:23](../web/game.js#L454) | status(); |
| [web/game.js:455:6](../web/game.js#L455) | return false; |
| [web/game.js:466:54](../web/game.js#L466) | return; |
| [web/game.js:471:17](../web/game.js#L471) | return; |
| [web/game.js:476:47](../web/game.js#L476) | return; |
| [web/game.js:484:47](../web/game.js#L484) | steering(e)}; |
| [web/game.js:492:42](../web/game.js#L492) | consumedStrike=false;return} |
| [web/game.js:492:63](../web/game.js#L492) | return} |
| [web/game.js:501:85](../web/game.js#L501) | return; |
| [web/game.js:512:1](../web/game.js#L512) | if(Math.hypot(p.ox-x,p.oz-z)&gt;6)dragged=true; |
| [web/game.js:512:32](../web/game.js#L512) | dragged=true; |
| [web/game.js:513:1](../web/game.js#L513) | if(dragged&amp;&amp;!state.journey){ |
| [web/game.js:514:2](../web/game.js#L514) | const a=ground(x,z);focus.x=clamp(focus.x+prev.x-a.x,-34,34);focus.z=clamp(focus.z+prev.z-a.z,-32,33 |
| [web/game.js:514:22](../web/game.js#L514) | focus.x=clamp(focus.x+prev.x-a.x,-34,34);focus.z=clamp(focus.z+prev.z-a.z,-32,33);updateCam();positi |
| [web/game.js:514:63](../web/game.js#L514) | focus.z=clamp(focus.z+prev.z-a.z,-32,33);updateCam();positionPins(); |
| [web/game.js:514:104](../web/game.js#L514) | updateCam();positionPins(); |
| [web/game.js:514:116](../web/game.js#L514) | positionPins(); |
| [web/game.js:523:15](../web/game.js#L523) | return; |
| [web/game.js:527:2](../web/game.js#L527) | let hit,nearest=Infinity; |
| [web/game.js:528:2](../web/game.js#L528) | for(const actor of actors){ |
| [web/game.js:528:6](../web/game.js#L528) | const actor of actors){ |
| [web/game.js:529:3](../web/game.js#L529) | const {obj,n}=actor; |
| [web/game.js:530:3](../web/game.js#L530) | if(n===j&#124;&#124;n.done&#124;&#124;n.t==='trap'&#124;&#124;!obj.visible&#124;&#124;j.wild&amp;&amp;!wildCanTap(j,n))continue; |
| [web/game.js:530:74](../web/game.js#L530) | continue; |
| [web/game.js:531:3](../web/game.js#L531) | const point=ray.intersectObject(obj)&#91;0&#93;; |
| [web/game.js:532:3](../web/game.js#L532) | if(point&amp;&amp;point.distance&lt;nearest){nearest=point.distance;hit=actor} |
| [web/game.js:532:37](../web/game.js#L532) | nearest=point.distance;hit=actor} |
| [web/game.js:532:60](../web/game.js#L532) | hit=actor} |
| [web/game.js:534:2](../web/game.js#L534) | if(hit)approach(hit.n);else {const b=j.expanse!=null?60:j.wild?16:j.rooms?5:9;goal={x:clamp(p.x,-b,b |
| [web/game.js:534:9](../web/game.js#L534) | approach(hit.n);else {const b=j.expanse!=null?60:j.wild?16:j.rooms?5:9;goal={x:clamp(p.x,-b,b),z:cla |
| [web/game.js:534:31](../web/game.js#L534) | const b=j.expanse!=null?60:j.wild?16:j.rooms?5:9;goal={x:clamp(p.x,-b,b),z:clamp(p.z,b===9?-10:-b,b= |
| [web/game.js:534:80](../web/game.js#L534) | goal={x:clamp(p.x,-b,b),z:clamp(p.z,b===9?-10:-b,b===9?10:b)}} |
| [web/game.js:543:17](../web/game.js#L543) | return; |
| [web/game.js:545:57](../web/game.js#L545) | interact();if(e.key==='Shift')action('evade'); |
| [web/game.js:545:87](../web/game.js#L545) | action('evade'); |
| [web/game.js:603:45](../web/game.js#L603) | window.crownResume() |
| [web/game.js:622:14](../web/game.js#L622) | toast('Storage unavailable. Progress is temporary.'); |
| [web/guide.js:68:58](../web/guide.js#L68) | return; |
| [web/guide.js:101:8](../web/guide.js#L101) | return toast(why); |
| [web/guide.js:106:18](../web/guide.js#L106) | return; |
| [web/guide.js:108:81](../web/guide.js#L108) | fanfare();toast('All seven rooms · Trial star earned')}tone(220,.24,'triangle');tone(330,.27,'sine', |
| [web/guide.js:108:91](../web/guide.js#L108) | toast('All seven rooms · Trial star earned')}tone(220,.24,'triangle');tone(330,.27,'sine',.09); |
| [web/hall.js:39:2](../web/hall.js#L39) | const i=+el.dataset.do.split(':')&#91;1&#93;,b=state.town&#91;i&#93;; |
| [web/hall.js:40:2](../web/hall.js#L40) | el.innerHTML=outputClock(i);el.disabled=!ready(b); |
| [web/hall.js:40:30](../web/hall.js#L40) | el.disabled=!ready(b); |
| [web/hall.js:92:18](../web/hall.js#L92) | return '&lt;div class="benefit"&gt;'+icon(state.verdict==='watch'?'shield':'quest')+(state.verdict==='watc |
| [web/hall.js:131:22](../web/hall.js#L131) | return; |
| [web/hall.js:152:7](../web/hall.js#L152) | return; |
| [web/hall.js:153:20](../web/hall.js#L153) | return management(i); |
| [web/hero.js:159:15](../web/hero.js#L159) | h.dust++;award++} |
| [web/hero.js:159:24](../web/hero.js#L159) | award++} |
| [web/hero.js:166:46](../web/hero.js#L166) | return false; |
| [web/hero.js:170:2](../web/hero.js#L170) | if(!heroInRange(id,0,2)&#124;&#124;h.active===id)return false; |
| [web/hero.js:170:41](../web/hero.js#L170) | return false; |
| [web/hero.js:171:2](../web/hero.js#L171) | h.active=id; |
| [web/hero.js:173:2](../web/hero.js#L173) | h.assist=!h.assist; |
| [web/hero.js:178:40](../web/hero.js#L178) | kit.bar&#91;kit.bar.indexOf(-1)&#93;=skill.art; |
| [web/hero.js:180:2](../web/hero.js#L180) | if(!h.skills.length&#124;&#124;!pay(s,cost(0,0,0,5)))return false; |
| [web/hero.js:180:45](../web/hero.js#L180) | return false; |
| [web/hero.js:181:2](../web/hero.js#L181) | h.skills=&#91;&#93;;for(const k of h.kits)k.bar=&#91;0,1,-1,-1&#93;; |
| [web/hero.js:181:14](../web/hero.js#L181) | for(const k of h.kits)k.bar=&#91;0,1,-1,-1&#93;; |
| [web/hero.js:181:18](../web/hero.js#L181) | const k of h.kits)k.bar=&#91;0,1,-1,-1&#93;; |
| [web/hero.js:181:36](../web/hero.js#L181) | k.bar=&#91;0,1,-1,-1&#93;; |
| [web/hero.js:183:2](../web/hero.js#L183) | if(!heroInRange(id,0,3)&#124;&#124;!heroInRange(k,-1,13)&#124;&#124;k&gt;=0&amp;&amp;!heroKnows(h,k))return false; |
| [web/hero.js:183:72](../web/hero.js#L183) | return false; |
| [web/hero.js:184:2](../web/hero.js#L184) | if(k&gt;=0&amp;&amp;kit.bar.includes(k))kit.bar&#91;kit.bar.indexOf(k)&#93;=kit.bar&#91;id&#93;; |
| [web/hero.js:184:31](../web/hero.js#L184) | kit.bar&#91;kit.bar.indexOf(k)&#93;=kit.bar&#91;id&#93;; |
| [web/hero.js:185:2](../web/hero.js#L185) | kit.bar&#91;id&#93;=k; |
| [web/hero.js:187:128](../web/hero.js#L187) | return false; |
| [web/hero.js:190:26](../web/hero.js#L190) | return false; |
| [web/hero.js:195:7](../web/hero.js#L195) | if(op==='gem'&#124;&#124;op==='enchant'){ |
| [web/hero.js:196:2](../web/hero.js#L196) | const price=op==='gem'?2:3; |
| [web/hero.js:197:2](../web/hero.js#L197) | if(!heroInRange(k,0,2)&#124;&#124;k===item&#91;op&#93;&#124;&#124;h.dust&lt;price&#124;&#124;lvl(s,'forge')&lt;(op==='gem'?1:2))return false; |
| [web/hero.js:197:86](../web/hero.js#L197) | return false; |
| [web/hero.js:198:2](../web/hero.js#L198) | h.dust-=price;item&#91;op&#93;=k; |
| [web/hero.js:198:16](../web/hero.js#L198) | item&#91;op&#93;=k; |
| [web/hero.js:199:7](../web/hero.js#L199) | return false; |
| [web/hero.js:214:65](../web/hero.js#L214) | return false; |
| [web/hero.js:242:8](../web/hero.js#L242) | if(phase===3)n.force=Math.ceil(n.force*1.2); |
| [web/hero.js:242:21](../web/hero.js#L242) | n.force=Math.ceil(n.force*1.2); |
| [web/hero.js:247:31](../web/hero.js#L247) | n.range+=.85; |
| [web/hero.js:248:31](../web/hero.js#L248) | n.force=Math.ceil(n.force*1.2); |
| [web/hero.js:249:31](../web/hero.js#L249) | n.chain=true; |
| [web/hero.js:250:32](../web/hero.js#L250) | n.moveName='Belch';n.wind=n.windTotal=1.54;n.force=Math.ceil(n.force*1.33)} |
| [web/hero.js:250:51](../web/hero.js#L250) | n.wind=n.windTotal=1.54;n.force=Math.ceil(n.force*1.33)} |
| [web/hero.js:250:75](../web/hero.js#L250) | n.force=Math.ceil(n.force*1.33)} |
| [web/hero.js:255:26](../web/hero.js#L255) | n.chain=true; |
| [web/hero.js:260:10](../web/hero.js#L260) | n.range+=.9;break; |
| [web/hero.js:260:22](../web/hero.js#L260) | break; |
| [web/hero.js:261:10](../web/hero.js#L261) | n.chain=true;break; |
| [web/hero.js:261:23](../web/hero.js#L261) | break; |
| [web/hero.js:268:16](../web/hero.js#L268) | n.range+=1.25;n.windTotal=n.wind=1.22} |
| [web/hero.js:268:30](../web/hero.js#L268) | n.windTotal=n.wind=1.22} |
| [web/hero.js:269:16](../web/hero.js#L269) | n.range+=.55;n.windTotal=n.wind=1.48;n.force=Math.round(n.force*1.15)} |
| [web/hero.js:269:29](../web/hero.js#L269) | n.windTotal=n.wind=1.48;n.force=Math.round(n.force*1.15)} |
| [web/hero.js:269:53](../web/hero.js#L269) | n.force=Math.round(n.force*1.15)} |
| [web/hero.js:270:15](../web/hero.js#L270) | n.chain=true; |
| [web/hero.js:273:16](../web/hero.js#L273) | n.range+=.6;n.windTotal=n.wind=1.06} |
| [web/hero.js:273:28](../web/hero.js#L273) | n.windTotal=n.wind=1.06} |
| [web/hero.js:283:1](../web/hero.js#L283) | if(n.tactic==='pounce'&amp;&amp;d&gt;1.5)moveTo(n,j.x-n.x,j.z-n.z,Math.min(d-1.5,1.55)); |
| [web/hero.js:283:31](../web/hero.js#L283) | moveTo(n,j.x-n.x,j.z-n.z,Math.min(d-1.5,1.55)); |
| [web/hero.js:284:1](../web/hero.js#L284) | if(n.tactic==='slam'&amp;&amp;(d&gt;=n.range&#124;&#124;j.immune&gt;0))n.open=1.82; |
| [web/hero.js:284:48](../web/hero.js#L284) | n.open=1.82; |
| [web/hero.js:285:1](../web/hero.js#L285) | if(n.tactic==='vault'&amp;&amp;d&lt;=n.range)moveTo(n,j.z-n.z,n.x-j.x,1.1); |
| [web/hero.js:285:35](../web/hero.js#L285) | moveTo(n,j.z-n.z,n.x-j.x,1.1); |
| [web/hero.js:301:32](../web/hero.js#L301) | moveTo(n,-dz*side,dx*side,dt*pace*.73); |
| [web/hero.js:304:2](../web/hero.js#L304) | const reach=d/Math.max(.1,dist(j,partner)); |
| [web/hero.js:305:2](../web/hero.js#L305) | moveTo(n,dx+(partner.x-j.x)*reach,dz+(partner.z-j.z)*reach,dt*pace); |
| [web/hero.js:315:24](../web/hero.js#L315) | j.stamina=Math.max(0,(j.stamina??heroStats(s).stamina)-30); |
| [web/hero.js:316:23](../web/hero.js#L316) | n.shell=2; |
| [web/hero.js:335:2](../web/hero.js#L335) | n.hp=Math.min(n.max,n.hp+Math.ceil(.016*n.max)); |
| [web/hero.js:343:45](../web/hero.js#L343) | force*=1.5; |
| [web/hero.js:344:17](../web/hero.js#L344) | force*=1+.03*heroTraining(s,2,1); |
| [web/hero.js:345:10](../web/hero.js#L345) | force*=((j.hits&#124;&#124;0)+1)%3===0?2:1; |
| [web/hero.js:346:10](../web/hero.js#L346) | force*=1+.04*heroTraining(s,3,1); |
| [web/hero.js:347:13](../web/hero.js#L347) | force*=1.35; |
| [web/hero.js:348:43](../web/hero.js#L348) | force*=n.tactic==='brace'&amp;&amp;n.wind&gt;0?.31:.56; |
| [web/hero.js:350:15](../web/hero.js#L350) | if(counter)n.shell=0;else force*=.5} |
| [web/hero.js:350:26](../web/hero.js#L350) | n.shell=0;else force*=.5} |
| [web/hero.js:350:41](../web/hero.js#L350) | force*=.5} |
| [web/hero.js:351:21](../web/hero.js#L351) | force*=1+.06*sets&#91;9&#93;+.02*heroTraining(s,4,3); |
| [web/hero.js:354:14](../web/hero.js#L354) | force*=1.5; |
| [web/hero.js:355:15](../web/hero.js#L355) | force*=2+.05*(sets&#91;8&#93;+heroTraining(s,0,2));j.might=0} |
| [web/hero.js:355:58](../web/hero.js#L355) | j.might=0} |
| [web/hero.js:363:74](../web/hero.js#L363) | return false; |
| [web/hero.js:364:86](../web/hero.js#L364) | return false; |
| [web/hero.js:366:15](../web/hero.js#L366) | return false; |
| [web/hero.js:375:9](../web/hero.js#L375) | j.might=4+time;break; |
| [web/hero.js:375:24](../web/hero.js#L375) | break; |
| [web/hero.js:376:9](../web/hero.js#L376) | j.counter=2+time;j.cool=0;if(heroLinked(s,0))j.ward=Math.max(j.ward&#124;&#124;0,2);break; |
| [web/hero.js:376:26](../web/hero.js#L376) | j.cool=0;if(heroLinked(s,0))j.ward=Math.max(j.ward&#124;&#124;0,2);break; |
| [web/hero.js:376:35](../web/hero.js#L376) | if(heroLinked(s,0))j.ward=Math.max(j.ward&#124;&#124;0,2);break; |
| [web/hero.js:376:54](../web/hero.js#L376) | j.ward=Math.max(j.ward&#124;&#124;0,2);break; |
| [web/hero.js:376:83](../web/hero.js#L376) | break; |
| [web/hero.js:377:9](../web/hero.js#L377) | j.haste=2+time;break; |
| [web/hero.js:377:24](../web/hero.js#L377) | break; |
| [web/hero.js:378:9](../web/hero.js#L378) | j.ward=5+time;break; |
| [web/hero.js:378:23](../web/hero.js#L378) | break; |
| [web/hero.js:379:9](../web/hero.js#L379) | for(const n of j.nodes)if(enemy(n))n.slow=5+time;break; |
| [web/hero.js:379:13](../web/hero.js#L379) | const n of j.nodes)if(enemy(n))n.slow=5+time;break; |
| [web/hero.js:379:32](../web/hero.js#L379) | if(enemy(n))n.slow=5+time;break; |
| [web/hero.js:379:44](../web/hero.js#L379) | n.slow=5+time;break; |
| [web/hero.js:379:58](../web/hero.js#L379) | break; |
| [web/hero.js:380:9](../web/hero.js#L380) | j.sightBuff=5+time;break; |
| [web/hero.js:380:28](../web/hero.js#L380) | break; |
| [web/hero.js:381:9](../web/hero.js#L381) | j.stamina=Math.min(stats.stamina,j.stamina+45);break; |
| [web/hero.js:381:56](../web/hero.js#L381) | break; |
| [web/hero.js:382:9](../web/hero.js#L382) | j.blaze=4+time;break; |
| [web/hero.js:382:24](../web/hero.js#L382) | break; |
| [web/hero.js:383:10](../web/hero.js#L383) | j.ward=3+time;break; |
| [web/hero.js:383:24](../web/hero.js#L383) | break; |
| [web/hero.js:385:3](../web/hero.js#L385) | j.might=4+time;j.counter=2+time; |
| [web/hero.js:385:18](../web/hero.js#L385) | j.counter=2+time; |
| [web/hero.js:386:3](../web/hero.js#L386) | if(heroLinked(s,2)&amp;&amp;!(j.oath&amp;&amp;j.id===3))j.hp=Math.min(health(s),j.hp+Math.ceil(health(s)*.1)); |
| [web/hero.js:386:43](../web/hero.js#L386) | j.hp=Math.min(health(s),j.hp+Math.ceil(health(s)*.1)); |
| [web/hero.js:387:3](../web/hero.js#L387) | break; |
| [web/hero.js:388:10](../web/hero.js#L388) | j.blaze=j.haste=3+time;break; |
| [web/hero.js:388:33](../web/hero.js#L388) | break; |
| [web/hero.js:426:20](../web/hero.js#L426) | j.stamina=Math.min(stat.stamina,j.stamina+2*heroTraining(s,5,3)); |
| [web/hero.js:471:29](../web/hero.js#L471) | heroPanel(); |
| [web/hero.js:474:37](../web/hero.js#L474) | return false; |
| [web/hero.js:475:55](../web/hero.js#L475) | heroPanel();break; |
| [web/hero.js:476:10](../web/hero.js#L476) | heroPanel(); |
| [web/hero.js:576:7](../web/hero.js#L576) | return; |
| [web/hero.js:580:15](../web/hero.js#L580) | return; |
| [web/hero.js:587:2](../web/hero.js#L587) | const need=heroLocks&#91;p.tier&#93;,price=heroRecipe(p); |
| [web/hero.js:588:2](../web/hero.js#L588) | body+='&lt;div class="hrRecipe"&gt;'+prices(price,true)+'&lt;span class="'+(h.dust&lt;heroEmbers(p)?'lack':'')+' |
| [web/hero.js:610:21](../web/hero.js#L610) | return; |
| [web/hero.js:636:28](../web/hero.js#L636) | return; |
| [web/hero.js:655:21](../web/hero.js#L655) | toast('Art unavailable'); |
| [web/hero.js:659:14](../web/hero.js#L659) | return true; |
| [web/hero.js:661:64](../web/hero.js#L661) | return true; |
| [web/hero.js:662:9](../web/hero.js#L662) | hrPage=hrFresh();heroPanel()} |
| [web/hero.js:662:26](../web/hero.js#L662) | heroPanel()} |
| [web/hero.js:663:35](../web/hero.js#L663) | heroPanel(); |
| [web/hero.js:670:23](../web/hero.js#L670) | hrPage.origin='home';heroInspect(id)} |
| [web/hero.js:670:44](../web/hero.js#L670) | heroInspect(id)} |
| [web/hero.js:676:16](../web/hero.js#L676) | settings(); |
| [web/hero.js:678:23](../web/hero.js#L678) | heroTalents(hrPage.tree); |
| [web/hero.js:679:22](../web/hero.js#L679) | heroArtsPanel(id); |
| [web/hero.js:682:33](../web/hero.js#L682) | modal.querySelector('.card').scrollTop=scroll; |
| [web/hero.js:684:7](../web/hero.js#L684) | if(op==='break'&amp;&amp;hrPage.origin==='browse')heroBrowse(hrPage.slot,hrPage.tier,hrPage.owned,true); |
| [web/hero.js:684:49](../web/hero.js#L684) | heroBrowse(hrPage.slot,hrPage.tier,hrPage.owned,true); |
| [web/hero.js:685:7](../web/hero.js#L685) | heroPanel(); |
| [web/hero.js:686:7](../web/hero.js#L686) | toast('Check requirements'); |
| [web/hero.js:697:12](../web/hero.js#L697) | return ''; |
| [web/horizon.js:70:19](../web/horizon.js#L70) | continue; |
| [web/horizon.js:139:10](../web/horizon.js#L139) | return contract(k); |
| [web/horizon.js:222:14](../web/horizon.js#L222) | return action('leave'); |
| [web/horizon.js:223:34](../web/horizon.js#L223) | return; |
| [web/hunt.js:23:10](../web/hunt.js#L23) | return; |
| [web/hunt.js:31:34](../web/hunt.js#L31) | return 0; |
| [web/hunt.js:39:3](../web/hunt.js#L39) | j.shot=.22;j.mark={index:j.nodes.indexOf(n),room:j.room,x:n.x,z:n.z,damage:dmg,slow:w===5}; |
| [web/hunt.js:39:14](../web/hunt.js#L39) | j.mark={index:j.nodes.indexOf(n),room:j.room,x:n.x,z:n.z,damage:dmg,slow:w===5}; |
| [web/hunt.js:40:3](../web/hunt.js#L40) | return dmg; |
| [web/hunt.js:63:69](../web/hunt.js#L63) | s.alpha=true} |
| [web/hunt.js:74:11](../web/hunt.js#L74) | return; |
| [web/hunt.js:104:64](../web/hunt.js#L104) | return false; |
| [web/landmarks.js:310:10](../web/landmarks.js#L310) | throw new RangeError('Unknown landmark: '+n.t); |
| [web/legends.js:26:16](../web/legends.js#L26) | return; |
| [web/legends.js:41:7](../web/legends.js#L41) | return; |
| [web/marches.js:28:80](../web/marches.js#L28) | return false; |
| [web/marches.js:30:32](../web/marches.js#L30) | return false; |
| [web/marches.js:33:47](../web/marches.js#L33) | return false; |
| [web/marches.js:35:72](../web/marches.js#L35) | return false; |
| [web/marches.js:37:9](../web/marches.js#L37) | m.camp.push(i); |
| [web/marches.js:40:22](../web/marches.js#L40) | m.stores+=3; |
| [web/marches.js:57:117](../web/marches.js#L57) | return false; |
| [web/marches.js:96:39](../web/marches.js#L96) | return false; |
| [web/marches.js:98:47](../web/marches.js#L98) | marchPanel('Change road?','map','&lt;p&gt;Starting a different route abandons this trail.&lt;/p&gt;'+cta('march: |
| [web/marches.js:103:6](../web/marches.js#L103) | if(marchDo(s.march,op.slice(5).toLowerCase(),i)){ |
| [web/marches.js:104:2](../web/marches.js#L104) | if(marchReward(s)){save();screen();marchList();toast('Charter earned · Ingots and steel secured')} |
| [web/marches.js:104:21](../web/marches.js#L104) | save();screen();marchList();toast('Charter earned · Ingots and steel secured')} |
| [web/marches.js:104:28](../web/marches.js#L104) | screen();marchList();toast('Charter earned · Ingots and steel secured')} |
| [web/marches.js:104:37](../web/marches.js#L104) | marchList();toast('Charter earned · Ingots and steel secured')} |
| [web/marches.js:104:49](../web/marches.js#L104) | toast('Charter earned · Ingots and steel secured')} |
| [web/marches.js:105:7](../web/marches.js#L105) | save();marchScreen()} |
| [web/marches.js:105:14](../web/marches.js#L105) | marchScreen()} |
| [web/progress.js:33:62](../web/progress.js#L33) | return false; |
| [web/progress.js:62:88](../web/progress.js#L62) | return false; |
| [web/puzzles.js:34:41](../web/puzzles.js#L34) | return; |
| [web/puzzles.js:113:12](../web/puzzles.js#L113) | return panel('Moonstone','heart','&lt;div class="pzPrize"&gt;'+icon('heart')+'+15 maximum health&lt;/div&gt;'+ct |
| [web/realm.js:94:7](../web/realm.js#L94) | return 'Missing record'; |
| [web/realm.js:97:42](../web/realm.js#L97) | return studies&#91;t.id-1&#93;.name+' first'; |
| [web/realm.js:98:25](../web/realm.js#L98) | return 'Highkeep '+t.rank; |
| [web/realm.js:99:43](../web/realm.js#L99) | return structures&#91;t.site&#93;&#91;0&#93;+' '+Math.ceil(t.rank/2); |
| [web/realm.js:114:1](../web/realm.js#L114) | if(distinctPlans(s)&lt;need)return 'Building types '+distinctPlans(s)+'/'+need; |
| [web/realm.js:114:26](../web/realm.js#L114) | return 'Building types '+distinctPlans(s)+'/'+need; |
| [web/realm.js:115:1](../web/realm.js#L115) | const marks=(l-5)*10; |
| [web/realm.js:116:1](../web/realm.js#L116) | if(s.domain.known.length&lt;marks)return 'Research '+s.domain.known.length+'/'+marks; |
| [web/realm.js:116:32](../web/realm.js#L116) | return 'Research '+s.domain.known.length+'/'+marks; |
| [web/realm.js:117:1](../web/realm.js#L117) | if(s.districts.length&lt;Math.min(8,l-2))return 'Districts '+s.districts.length+'/'+Math.min(8,l-2); |
| [web/realm.js:117:39](../web/realm.js#L117) | return 'Districts '+s.districts.length+'/'+Math.min(8,l-2); |
| [web/realm.js:118:1](../web/realm.js#L118) | return ''; |
| [web/realm.js:125:35](../web/realm.js#L125) | continue;linked.add(k); |
| [web/realm.js:127:98](../web/realm.js#L127) | q.push(n); |
| [web/realm.js:148:20](../web/realm.js#L148) | return false; |
| [web/rules.js:60:66](../web/rules.js#L60) | throw RangeError('Invalid construction rank'); |
| [web/rules.js:89:19](../web/rules.js#L89) | return 'Defeat Orrek'; |
| [web/rules.js:113:58](../web/rules.js#L113) | return false; |
| [web/rules.js:115:24](../web/rules.js#L115) | return false;marks.splice(i,1);return true} |
| [web/rules.js:125:17](../web/rules.js#L125) | return false; |
| [web/rules.js:135:33](../web/rules.js#L135) | return 'Annex '+districts&#91;d&#93;&#91;0&#93;+' first'; |
| [web/rules.js:145:26](../web/rules.js#L145) | return false; |
| [web/rules.js:148:114](../web/rules.js#L148) | return false; |
| [web/rules.js:155:56](../web/rules.js#L155) | return false; |
| [web/rules.js:159:26](../web/rules.js#L159) | delete s.targetPlan; |
| [web/rules.js:254:31](../web/rules.js#L254) | n.done=true; |
| [web/sagas.js:275:24](../web/sagas.js#L275) | return 'Unknown commission'; |
| [web/sagas.js:276:16](../web/sagas.js#L276) | return 'Complete chapter 2'; |
| [web/sagas.js:277:20](../web/sagas.js#L277) | return 'Finish '+sagaBooks&#91;r-1&#93;.name; |
| [web/sagas.js:278:22](../web/sagas.js#L278) | return 'Finish the royal story'; |
| [web/sagas.js:279:26](../web/sagas.js#L279) | return 'Highkeep '+r; |
| [web/sagas.js:283:17](../web/sagas.js#L283) | return 'Finish chapter '+(b.story+1); |
| [web/sagas.js:341:69](../web/sagas.js#L341) | return false; |
| [web/sagas.js:351:4](../web/sagas.js#L351) | b.choice=m.choice; |
| [web/sagas.js:352:4](../web/sagas.js#L352) | if(r===11){ |
| [web/sagas.js:353:5](../web/sagas.js#L353) | a.ending=sagaEnding(s); |
| [web/sagas.js:358:62](../web/sagas.js#L358) | a.followers&#91;a.followers.indexOf(-1)&#93;=r; |
| [web/sagas.js:432:28](../web/sagas.js#L432) | n.normalHit=n.damage;n.damage=Math.ceil(n.damage*1.25)} |
| [web/sagas.js:432:49](../web/sagas.js#L432) | n.damage=Math.ceil(n.damage*1.25)} |
| [web/sagas.js:465:26](../web/sagas.js#L465) | rooms.lair.nodes.push(guard(true,false,2.1,1.6)); |
| [web/sagas.js:497:67](../web/sagas.js#L497) | return false; |
| [web/sagas.js:498:78](../web/sagas.js#L498) | return false; |
| [web/sagas.js:509:72](../web/sagas.js#L509) | return false; |
| [web/sagas.js:540:29](../web/sagas.js#L540) | return 'Open the map to solve the gate'; |
| [web/sagas.js:623:27](../web/sagas.js#L623) | return sagaAtlas(); |
| [web/sagas.js:635:3](../web/sagas.js#L635) | body+='&lt;div class="sagaLead"&gt;'+(b.choice?book.right:book.left)+' · +5 '+&#91;'wood','stone','food','coin |
| [web/sagas.js:636:3](../web/sagas.js#L636) | if(r===11&amp;&amp;a.ending&gt;=0)body+=sagaNote(sagaEndings&#91;a.ending&#93;&#91;0&#93;,sagaEndings&#91;a.ending&#93;&#91;1&#93;); |
| [web/sagas.js:636:26](../web/sagas.js#L636) | body+=sagaNote(sagaEndings&#91;a.ending&#93;&#91;0&#93;,sagaEndings&#91;a.ending&#93;&#91;1&#93;); |
| [web/sagas.js:637:8](../web/sagas.js#L637) | if(r&lt;11)body+=cta(sagaBookDoor(r+1),'Next · '+sagaBooks&#91;r+1&#93;.name); |
| [web/sagas.js:637:16](../web/sagas.js#L637) | body+=cta(sagaBookDoor(r+1),'Next · '+sagaBooks&#91;r+1&#93;.name); |
| [web/sagas.js:681:2](../web/sagas.js#L681) | if(k==='city'&amp;&amp;lock.startsWith('Build '))body+=cta('plan:'+sagaWorkers&#91;r&#93;&#91;i&#93;,lock); |
| [web/sagas.js:681:43](../web/sagas.js#L681) | body+=cta('plan:'+sagaWorkers&#91;r&#93;&#91;i&#93;,lock); |
| [web/sagas.js:682:7](../web/sagas.js#L682) | body+='&lt;div class="sagaLead"&gt;'+lock+'&lt;/div&gt;'; |
| [web/sagas.js:730:7](../web/sagas.js#L730) | return ''; |
| [web/sagas.js:734:1](../web/sagas.js#L734) | return '&lt;div class="sagaLead"&gt;'+(e.option?b:a)&#91;0&#93;+(e.id===3?' · '+(e.complete?'✓':e.lost?'Lost':e.le |
| [web/sagas.js:774:13](../web/sagas.js#L774) | return false; |
| [web/sagas.js:775:42](../web/sagas.js#L775) | sagaSheet('At the crossroads','map',sagaFieldOffer(j)+cta('close','Continue','')); |
| [web/sagas.js:781:54](../web/sagas.js#L781) | sagaPuzzle(j); |
| [web/sagas.js:783:3](../web/sagas.js#L783) | const n=j.saga.floor+2; |
| [web/sagas.js:784:3](../web/sagas.js#L784) | panel('Road ahead','map',sagaBanner(j.saga.region,'Stage '+n+' / '+j.saga.floors)+' '+ |
| [web/sagas.js:788:3](../web/sagas.js#L788) | stick=null;goal=null;buttonHeld=false;recenter();refresh();toast('Map · '+sagaEvents&#91;j.saga.encounte |
| [web/sagas.js:788:14](../web/sagas.js#L788) | goal=null;buttonHeld=false;recenter();refresh();toast('Map · '+sagaEvents&#91;j.saga.encounter.id&#93;&#91;0&#93;); |
| [web/sagas.js:788:24](../web/sagas.js#L788) | buttonHeld=false;recenter();refresh();toast('Map · '+sagaEvents&#91;j.saga.encounter.id&#93;&#91;0&#93;); |
| [web/sagas.js:788:41](../web/sagas.js#L788) | recenter();refresh();toast('Map · '+sagaEvents&#91;j.saga.encounter.id&#93;&#91;0&#93;); |
| [web/sagas.js:788:52](../web/sagas.js#L788) | refresh();toast('Map · '+sagaEvents&#91;j.saga.encounter.id&#93;&#91;0&#93;); |
| [web/sagas.js:788:62](../web/sagas.js#L788) | toast('Map · '+sagaEvents&#91;j.saga.encounter.id&#93;&#91;0&#93;); |
| [web/sagas.js:797:2](../web/sagas.js#L797) | const f=state.saga.followers; |
| [web/sagas.js:798:2](../web/sagas.js#L798) | if(f.includes(r))f&#91;f.indexOf(r)&#93;=-1; |
| [web/sagas.js:798:19](../web/sagas.js#L798) | f&#91;f.indexOf(r)&#93;=-1; |
| [web/sagas.js:799:7](../web/sagas.js#L799) | if(f.includes(-1))f&#91;f.indexOf(-1)&#93;=r; |
| [web/sagas.js:799:25](../web/sagas.js#L799) | f&#91;f.indexOf(-1)&#93;=r; |
| [web/sagas.js:800:7](../web/sagas.js#L800) | toast('Dismiss a companion to free a seat');return true} |
| [web/sagas.js:800:51](../web/sagas.js#L800) | return true} |
| [web/sagas.js:801:2](../web/sagas.js#L801) | save();sagaCrew(); |
| [web/sagas.js:801:9](../web/sagas.js#L801) | sagaCrew(); |
| [web/sagas.js:814:19](../web/sagas.js#L814) | return null; |
| [web/sagas.js:819:26](../web/sagas.js#L819) | continue; |
| [web/sagas.js:912:33](../web/sagas.js#L912) | return; |
| [web/sagas.js:914:25](../web/sagas.js#L914) | e.lost=true; |
| [web/sagas.js:917:7](../web/sagas.js#L917) | if(!e.left)e.lost=true; |
| [web/sagas.js:917:18](../web/sagas.js#L917) | e.lost=true; |
| [web/sagas.js:970:5](../web/sagas.js#L970) | q&#91;camp&#93;.nodes=&#91;chestAt('track',0,0)&#93;;q&#91;camp&#93;.kind='cache'; |
| [web/sagas.js:970:42](../web/sagas.js#L970) | q&#91;camp&#93;.kind='cache'; |
| [web/sagas.js:977:24](../web/sagas.js#L977) | u.nodes.push(chestAt('track',1,0)); |
| [web/sagas.js:986:22](../web/sagas.js#L986) | u.nodes.push(chestAt('track',0,0)); |
| [web/sagas.js:991:10](../web/sagas.js#L991) | return false; |
| [web/sagas.js:993:72](../web/sagas.js#L993) | j.nodes.push(chestAt('track',-2,-2)); |
| [web/town.js:11:30](../web/town.js#L11) | townEditor.undo.shift(); |
| [web/town.js:40:7](../web/town.js#L40) | return; |
| [web/town.js:49:41](../web/town.js#L49) | townEditor.offer='';townEditor.remove=false;screen();return} |
| [web/town.js:49:61](../web/town.js#L49) | townEditor.remove=false;screen();return} |
| [web/town.js:49:85](../web/town.js#L49) | screen();return} |
| [web/town.js:49:94](../web/town.js#L49) | return} |
| [web/town.js:54:9](../web/town.js#L54) | return; |
| [web/town.js:64:20](../web/town.js#L64) | return; |
| [web/town.js:77:18](../web/town.js#L77) | if(state.town&#91;i&#93;)workshopPage('style',i);return true} |
| [web/town.js:77:35](../web/town.js#L77) | workshopPage('style',i);return true} |
| [web/town.js:77:59](../web/town.js#L77) | return true} |
| [web/town.js:82:39](../web/town.js#L82) | return false; |
| [web/town.js:94:47](../web/town.js#L94) | break; |
| [web/town.js:96:4](../web/town.js#L96) | e.offer=t;screen();break; |
| [web/town.js:96:14](../web/town.js#L96) | screen();break; |
| [web/town.js:96:23](../web/town.js#L96) | break; |
| [web/town.js:104:17](../web/town.js#L104) | break; |
| [web/town.js:107:33](../web/town.js#L107) | toast('Cannot build here');break} |
| [web/town.js:107:60](../web/town.js#L107) | break} |
| [web/town.js:115:31](../web/town.js#L115) | break; |
| [web/town.js:118:3](../web/town.js#L118) | if(districts&#91;arg&#93;){ |
| [web/town.js:119:4](../web/town.js#L119) | focus={x:districts&#91;arg&#93;&#91;2&#93;,z:districts&#91;arg&#93;&#91;3&#93;};zoom=.74; |
| [web/town.js:119:52](../web/town.js#L119) | zoom=.74; |
| [web/town.js:120:4](../web/town.js#L120) | updateCam(); |
| [web/town.js:121:4](../web/town.js#L121) | break; |
| [web/town.js:124:51](../web/town.js#L124) | break; |
| [web/town.js:128:43](../web/town.js#L128) | break; |
| [web/town.js:135:62](../web/town.js#L135) | break; |
| [web/town.js:136:60](../web/town.js#L136) | toast('Reassign workers first');break} |
| [web/town.js:136:92](../web/town.js#L136) | break} |
| [web/town.js:140:16](../web/town.js#L140) | delete s.targetPlan;else if(pin&gt;i)s.targetPlan='b:'+(pin-1); |
| [web/town.js:146:13](../web/town.js#L146) | break; |
| [web/town.js:150:10](../web/town.js#L150) | return false; |
| [web/town.js:165:28](../web/town.js#L165) | return {x:a,z:b}; |
| [web/town.js:240:15](../web/town.js#L240) | return; |
| [web/town.js:381:3](../web/town.js#L381) | return null; |
| [web/town.js:385:49](../web/town.js#L385) | delete mark.banner; |
| [web/town.js:402:38](../web/town.js#L402) | return; |
| [web/town.js:404:32](../web/town.js#L404) | return toast('Outside the valley'); |
| [web/town.js:406:29](../web/town.js#L406) | return toast('Start on a clear tile'); |
| [web/town.js:413:13](../web/town.js#L413) | streetScene();screen();return toast(brush==='erase'?'No tiles to erase':'Already placed')} |
| [web/town.js:413:27](../web/town.js#L413) | screen();return toast(brush==='erase'?'No tiles to erase':'Already placed')} |
| [web/town.js:413:36](../web/town.js#L413) | return toast(brush==='erase'?'No tiles to erase':'Already placed')} |
| [web/town.js:424:18](../web/town.js#L424) | council();break; |
| [web/town.js:424:28](../web/town.js#L424) | break; |
| [web/town.js:458:24](../web/town.js#L458) | modelArt.delete(modelArt.keys().next().value); |
| [web/travel.js:84:17](../web/travel.js#L84) | toast(oaths&#91;j.id&#93;&#91;2&#93;); |
| [web/travel.js:85:18](../web/travel.js#L85) | toast('Trial · All rooms + sanctum'); |
| [web/travel.js:102:64](../web/travel.js#L102) | return; |
| [web/travel.js:103:44](../web/travel.js#L103) | return;r.riding=true} |
| [web/travel.js:105:58](../web/travel.js#L105) | return; |
| [web/travel.js:106:8](../web/travel.js#L106) | j.hp-=qty;else state&#91;cost&#93;-=qty; |
| [web/travel.js:139:49](../web/travel.js#L139) | return ''; |
| [web/vaults.js:27:16](../web/vaults.js#L27) | wheel(v,0); |
| [web/vaults.js:48:62](../web/vaults.js#L48) | return false; |
| [web/vaults.js:52:38](../web/vaults.js#L52) | return false; |
| [web/vaults.js:54:7](../web/vaults.js#L54) | if(a&#91;v.focus&#93;===a&#91;i&#93;)v.trail.push(v.focus,i);v.focus=-1} |
| [web/vaults.js:54:28](../web/vaults.js#L54) | v.trail.push(v.focus,i);v.focus=-1} |
| [web/vaults.js:54:52](../web/vaults.js#L54) | v.focus=-1} |
| [web/vaults.js:56:71](../web/vaults.js#L56) | v.trail=&#91;&#93;;break; |
| [web/vaults.js:57:47](../web/vaults.js#L57) | return false;a&#91;p&#93;=a&#91;i&#93;;a&#91;i&#93;=8;break} |
| [web/vaults.js:58:22](../web/vaults.js#L58) | return false;a&#91;i&#93;=1-a&#91;i&#93;;break; |
| [web/vaults.js:92:171](../web/vaults.js#L92) | return false; |
| [web/vaults.js:94:49](../web/vaults.js#L94) | return false; |
| [web/vaults.js:99:23](../web/vaults.js#L99) | return; |
| [web/vaults.js:104:28](../web/vaults.js#L104) | return; |
| [web/vaults.js:105:58](../web/vaults.js#L105) | drawVault(); |
| [web/vaults.js:140:75](../web/vaults.js#L140) | drawVault();else openVault(i);return true} |
| [web/vaults.js:141:35](../web/vaults.js#L141) | return false; |
| [web/vaults.js:142:22](../web/vaults.js#L142) | drawVault(true);return true} |
| [web/vaults.js:142:38](../web/vaults.js#L142) | return true} |
| [web/vaults.js:145:2](../web/vaults.js#L145) | const actions=op==='vaultUndo'?v.actions.slice(0,-1):&#91;&#93;; |
| [web/vaults.js:146:2](../web/vaults.js#L146) | Object.assign(v,makeVault(v.kind,v.seed),{actions});for(const q of actions)vaultStep(v,q); |
| [web/vaults.js:146:54](../web/vaults.js#L146) | for(const q of actions)vaultStep(v,q); |
| [web/vaults.js:146:58](../web/vaults.js#L146) | const q of actions)vaultStep(v,q); |
| [web/vaults.js:146:77](../web/vaults.js#L146) | vaultStep(v,q); |
| [web/vaults.js:152:63](../web/vaults.js#L152) | vaultAction('vaults'); |
| [web/wild.js:117:40](../web/wild.js#L117) | return ''; |
| [web/wild.js:118:63](../web/wild.js#L118) | return 'Water rising · Try at low tide'; |
| [web/wild.js:119:74](../web/wild.js#L119) | return 'Wait for the ferryman'; |
| [web/wild.js:122:36](../web/wild.js#L122) | j.rescued=true; |
| [web/wild.js:183:54](../web/wild.js#L183) | return false; |
| [web/wild.js:237:65](../web/wild.js#L237) | return false; |
| [web/wild.js:240:27](../web/wild.js#L240) | return false; |
| [web/wild.js:360:32](../web/wild.js#L360) | return false; |
| [web/wild.js:362:2](../web/wild.js#L362) | if(huntActive(j)&#124;&#124;j.found!==3&#124;&#124;j.hp&lt;=0)return false; |
| [web/wild.js:362:41](../web/wild.js#L362) | return false; |
| [web/wild.js:363:2](../web/wild.js#L363) | if(j.wild==='wood'&amp;&amp;(!j.led&#124;&#124;dist(j,findNode(j,'treeheart'))&gt;2.15&#124;&#124;dist(findNode(j,'stag'),findNode( |
| [web/wild.js:363:123](../web/wild.js#L363) | return false; |
| [web/wild.js:364:2](../web/wild.js#L364) | if(j.wild==='coast'&amp;&amp;(!j.rescued&#124;&#124;dist(j,findNode(j,'landing'))&gt;2.15&#124;&#124;dist(findNode(j,'survivor'),fi |
| [web/wild.js:364:128](../web/wild.js#L364) | return false; |
| [web/wild.js:365:2](../web/wild.js#L365) | if(j.wild==='dunes'&amp;&amp;!skyAligned(j))return false; |
| [web/wild.js:365:38](../web/wild.js#L365) | return false; |
| [web/wild.js:366:2](../web/wild.js#L366) | j.steelEarned=j.hunt.rushed?5:3; |
| [web/wild.js:367:2](../web/wild.js#L367) | s.steel=(s.steel&#124;&#124;0)+j.steelEarned; |
| [web/wild.js:368:2](../web/wild.js#L368) | if(s.domain&amp;&amp;typeof recordDeed==='function')recordDeed(s,huntName(j)+' · +'+j.steelEarned+' starstee |
| [web/wild.js:368:46](../web/wild.js#L368) | recordDeed(s,huntName(j)+' · +'+j.steelEarned+' starsteel'); |
| [web/wild.js:380:115](../web/wild.js#L380) | return ''; |
| [web/wild.js:383:23](../web/wild.js#L383) | flushQuarry(s);return huntName(j)} |
| [web/wild.js:383:38](../web/wild.js#L383) | return huntName(j)} |
| [web/wild.js:397:37](../web/wild.js#L397) | return 'Lead the stag closer to the heart tree'; |
| [web/wild.js:401:16](../web/wild.js#L401) | return 'Light all three beacons to reach the fisher'; |
| [web/wild.js:402:16](../web/wild.js#L402) | return 'The landing is on the southern shore'; |
| [web/wild.js:405:17](../web/wild.js#L405) | return 'The fisher is still missing'; |
| [web/wild.js:413:10](../web/wild.js#L413) | return ''; |
| [web/wild.js:439:18](../web/wild.js#L439) | return n.t!=='lit'; |
| [web/wild.js:441:16](../web/wild.js#L441) | return false; |
| [web/wild.js:442:78](../web/wild.js#L442) | return false; |
| [web/world.js:170:18](../web/world.js#L170) | return null; |
| [web/world.js:438:2](../web/world.js#L438) | post(p,0x68412a,x,.773,.17,.05,.957); |
| [web/world.js:439:2](../web/world.js#L439) | for(const d of &#91;-1,1&#93;){ |
| [web/world.js:439:6](../web/world.js#L439) | const d of &#91;-1,1&#93;){ |
| [web/world.js:440:3](../web/world.js#L440) | const head=piece3(p,roundGeo,metal,x+d*.118,1.066,.17,.171,.262,.113); |
| [web/world.js:441:3](../web/world.js#L441) | head.rotation.z=-d*.138; |
| [web/world.js:443:2](../web/world.js#L443) | post(p,0xffb02d,x,1.067,.17,.071,.329); |
| [web/world.js:445:2](../web/world.js#L445) | for(const d of &#91;-1,1&#93;)box3(p,0xe1a047,x,.567+d*.243,.289,.086,.573,.083).rotation.x=-d*.475; |
| [web/world.js:445:6](../web/world.js#L445) | const d of &#91;-1,1&#93;)box3(p,0xe1a047,x,.567+d*.243,.289,.086,.573,.083).rotation.x=-d*.475; |
| [web/world.js:445:24](../web/world.js#L445) | box3(p,0xe1a047,x,.567+d*.243,.289,.086,.573,.083).rotation.x=-d*.475; |
| [web/world.js:446:2](../web/world.js#L446) | box3(p,metal,x,.565,.161,.026,.973,.022); |
| [web/world.js:447:2](../web/world.js#L447) | box3(p,c,x,.569,.422,.099,.177,.085); |
| [web/world.js:451:16](../web/world.js#L451) | piece3(p,roundGeo,metal,x,1.521,.175,.138,.337,.088); |
| [web/world.js:462:17](../web/world.js#L462) | c=sagaStyles&#91;region&#93;.cloth; |
| [web/world.js:498:4](../web/world.js#L498) | const sides=3+region%4; |
| [web/world.js:499:4](../web/world.js#L499) | for(let i=0;i&lt;sides;i++){ |
| [web/world.js:499:8](../web/world.js#L499) | let i=0;i&lt;sides;i++){ |
| [web/world.js:500:5](../web/world.js#L500) | const a=2*PI*i/sides; |
| [web/world.js:501:5](../web/world.js#L501) | const h=.278+Math.floor(region/4)*.148; |
| [web/world.js:502:5](../web/world.js#L502) | cone(p,metal,.325*Math.cos(a),1.112+h/2,.325*Math.sin(a),.089,h); |
| [web/world.js:511:3](../web/world.js#L511) | blob(p,0x643e2e,0,.96,-.016,.24,.15,.236);post(p,0xd99336,0,1,0,.3,.057);cone(p,0xeab24b,0,1.1,0,.21 |
| [web/world.js:511:45](../web/world.js#L511) | post(p,0xd99336,0,1,0,.3,.057);cone(p,0xeab24b,0,1.1,0,.21,.21); |
| [web/world.js:511:76](../web/world.js#L511) | cone(p,0xeab24b,0,1.1,0,.21,.21); |
