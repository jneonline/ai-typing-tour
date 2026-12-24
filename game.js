const beginner=[
 ['컴퓨터와 생활',['컴퓨터는 정보를 처리한다.','키보드로 글자를 입력한다.','마우스로 그림을 고른다.','모니터로 결과를 본다.'],'글자를 입력할 때 쓰는 장치는?',['모니터','키보드','스피커'],1],
 ['자료와 정보',['글과 그림은 자료가 된다.','우리 반의 키를 조사한다.','조사한 키를 표로 정리한다.','그래프로 키를 비교한다.'],'여러 사람의 키를 비교하기 좋은 방법은?',['막대그래프로 나타낸다.','이름만 적는다.','키를 모두 지운다.'],0],
 ['알고리즘',['문제를 작은 일로 나눈다.','할 일을 순서대로 적는다.','같은 동작은 반복한다.','잘못된 순서를 고친다.'],'로봇이 같은 동작을 여러 번 하려면?',['멈추기','끝내기','반복하기'],2],
 ['디지털 예절',['친구의 비밀을 지킨다.','사진을 올리기 전에 허락을 받는다.','댓글에는 고운 말을 쓴다.','남의 글을 쓸 때는 출처를 밝힌다.'],'친구 사진을 올리기 전에 할 일은?',['친구에게 허락을 받는다.','먼저 올린다.','모두에게 보낸다.'],0]
];
const intermediate=[
['AI의 시작',['인공지능은 인간의 지적 능력을 컴퓨터로 구현하는 기술이다.','앨런 튜링은 기계가 생각할 수 있는지에 관한 질문을 던졌다.','인공지능은 문제를 해결하고 새로운 상황에 대응할 수 있다.','인간과 인공지능은 서로의 강점을 활용할 수 있다.'],'기계의 지능에 관한 질문을 던진 인물은?',['앨런 튜링','뉴턴','갈릴레이'],0],
['탐색',['탐색은 문제의 해결 방법을 찾는 과정이다.','너비 우선 탐색은 가까운 깊이의 상태부터 살펴본다.','깊이 우선 탐색은 한 경로를 깊게 탐색한다.','휴리스틱은 목표까지의 비용을 추정하는 데 활용된다.'],'목표까지의 비용을 추정하는 것은?',['정규화','휴리스틱','레이블'],1],
['데이터',['데이터의 품질은 인공지능의 성능에 영향을 준다.','결측값은 데이터에서 값이 누락된 부분을 뜻한다.','입력 속성은 모델이 예측에 사용하는 정보이다.','학습 데이터와 테스트 데이터는 구분해야 한다.'],'모델 평가에 사용하는 데이터는?',['테스트 데이터','학습 데이터','결측값'],0],
['기계학습',['지도학습은 정답이 있는 데이터를 활용한다.','비지도학습은 데이터에서 숨겨진 구조를 찾는다.','강화학습은 보상을 통해 행동을 개선한다.','과적합은 학습 데이터에 지나치게 맞춰진 상태이다.'],'보상을 이용하는 학습은?',['지도학습','강화학습','비지도학습'],1],
['예측 모델',['선형 회귀는 연속적인 수치의 예측에 활용된다.','로지스틱 회귀는 분류 문제에 활용할 수 있다.','최근접 이웃 알고리즘은 가까운 데이터의 정보를 이용한다.','랜덤 포레스트는 여러 의사결정나무를 결합한다.'],'여러 의사결정나무를 결합하는 모델은?',['선형 회귀','랜덤 포레스트','최근접 이웃'],1],
['모델 평가',['정확도는 전체 예측 중 맞힌 예측의 비율이다.','재현율은 실제 양성 중 올바르게 찾은 비율이다.','혼동행렬은 실제 정답과 예측 결과를 비교한다.','평균 제곱 오차는 예측 오차를 제곱하여 평균을 구한다.'],'실제 양성 중 맞힌 비율은?',['재현율','정확도','평균 제곱 오차'],0],
['딥러닝과 생성형 AI',['인공 신경망은 여러 계산 단위를 연결한 구조이다.','딥러닝은 여러 층의 신경망을 활용한다.','생성형 인공지능은 글이나 그림을 생성할 수 있다.','생성형 인공지능의 답변은 사실인지 확인해야 한다.'],'생성형 AI의 답변은 어떻게 해야 할까?',['무조건 믿는다','사실을 확인한다','항상 삭제한다'],1],
['AI 윤리와 미래',['인공지능을 활용할 때 개인정보를 보호해야 한다.','편향된 데이터는 불공정한 결과를 만들 수 있다.','인공지능의 결과에 대한 인간의 책임은 중요하다.','인공지능은 지속 가능한 사회를 만드는 데 활용될 수 있다.'],'책임 있는 AI 활용에 필요한 것은?',['개인정보 보호','무조건 자동화','편향 확대'],0]];
const $=id=>document.getElementById(id);let s=0,n=0,done=0,errors=0,attempts=0,penalty=0,start=0,lineStart=0,active=false,practice=false,composing=false,prev='',scope='all',cloud=null;let completedKeys=0;function keys(v){return Array.from(v).reduce((sum,c)=>{let k=c.charCodeAt(0)-0xac00;if(k<0||k>11171)return sum+1;let vowel=Math.floor(k/28)%21,tail=k%28;return sum+2+([9,10,11,14,15,16,19].includes(vowel)?1:0)+(tail?1:0)+([3,5,6,9,10,11,12,13,14,15,18].includes(tail)?1:0)},0)}function correctKeys(v,t){return keys(Array.from(v).filter((c,i)=>c===t[i]).join(""))}
let stages=intermediate,total=0,rankRequest=0;
const level=()=>stages===beginner?'초급':'중급';
function choose(course){
 if(active)return;
 stages=course;
 total=stages.flatMap(x=>x[1]).reduce((a,b)=>a+b.length,0);
 if($('rankLevel'))$('rankLevel').textContent=level();
 for(const [id,c] of [['easy',beginner],['medium',intermediate]]){
   if($(id))$(id).setAttribute('aria-pressed',String(c===course));
 }
 rank();
}
if($('easy')){
 $('easy').onclick=()=>choose(beginner);
 $('medium').onclick=()=>choose(intermediate);
}
let local=()=>{try{return JSON.parse(localStorage.getItem('ai-tour-full-v2')||'[]')}catch{return []}};const fmt=t=>`${Math.floor(t/60)}분 ${t%60}초`;const elapsed=()=>Math.max(1,(performance.now()-start)/1000);function stats(){if(!active)return;let p=done+Math.min($('typing').value.length,stages[s][1][n].length);$('time').textContent=fmt(Math.floor(elapsed()));let current=$('typing').hidden?0:correctKeys($('typing').value,stages[s][1][n]);$('currentSpeed').textContent=Math.round(current*60/Math.max(1,(performance.now()-lineStart)/1000));$('speed').textContent=Math.round((completedKeys+current)*60/elapsed());$('accuracy').textContent=(attempts?Math.round(100*(attempts-errors)/attempts):100)+'%';$('distance').textContent=Math.floor(p/total*stages.length*100)+' m';$('progress').style.width=p/total*100+'%';$('robot').style.left=8+p/total*77+'%';window.tourWorld?.progress(p/total);
let valid=0,v=$('typing').value,t=stages[s][1][n];
while(valid<v.length&&v[valid]===t[valid])valid++;
window.race?.progress((done+valid)/total)}setInterval(stats,250);
function render(){let v=$('typing').value,t=stages[s][1][n];$('target').replaceChildren(...Array.from(t,(c,i)=>{let e=document.createElement('span');e.textContent=c;e.className=i<v.length?(v[i]===c?'ok':'bad'):i===v.length?'next':'';return e}));}
function line(){ $('stage').textContent=`${level()} · ${s+1}/${stages.length} · ${stages[s][0]} · ${n+1}/4`; window.tourWorld?.stage(s);$('typing').hidden=false;$('liveStats').hidden=false;$('target').hidden=false;$('quiz').hidden=true;$('typing').value='';prev='';lineStart=performance.now();render();$('typing').focus() }
function begin(p){if(!p&&(!$('nick').value.trim()||!$('group').value.trim())){alert('닉네임과 학급 코드를 입력하세요.');return}practice=p;window.tourWorld?.begin();completedKeys=0;s=n=done=errors=attempts=penalty=0;active=true;start=performance.now();$('home').hidden=true;$('finish').hidden=true;$('game').hidden=false;line();stats()}
function input(){if(!active||composing||$('typing').hidden)return;let v=$('typing').value,t=stages[s][1][n];let i=0;while(i<prev.length&&i<v.length&&prev[i]===v[i])i++;for(let j=i;j<v.length;j++){attempts++;if(v[j]!==t[j])errors++}prev=v;render();stats();if(v===t){done+=t.length;completedKeys+=keys(t);if(n+1<stages[s][1].length){n++;line()}else quiz()}}
$('typing').addEventListener('input',()=>{if(active&&!$('typing').hidden)window.tourWorld?.step(Number($('currentSpeed').textContent)||0)});$('typing').addEventListener('compositionstart',()=>composing=true);$('typing').addEventListener('compositionend',()=>{composing=false;input()});$('typing').addEventListener('input',e=>{if(!e.isComposing)input()});for(let e of ['paste','drop'])$('typing').addEventListener(e,x=>x.preventDefault());
function quiz(){window.tourWorld?.pause(); $('typing').value='';$('typing').hidden=true;$('liveStats').hidden=true;$('target').hidden=true;let q=$('quiz');q.hidden=false;q.replaceChildren();let h=document.createElement('h2');h.textContent=stages[s][2];q.append(h);stages[s][3].forEach((a,i)=>{let b=document.createElement('button');b.textContent=a;b.onclick=()=>{if(i!==stages[s][4]){penalty+=10;alert('오답입니다. 정답: '+stages[s][3][stages[s][4]]+ (document.body.classList.contains('racing')?'':' (10초 추가)'))}if(s+1===stages.length)finish();else{s++;n=0;line()}};q.append(b)})}
async function finish(){window.tourWorld?.pause();let seconds=Math.ceil(elapsed()),accuracy=attempts?Math.round(100*(attempts-errors)/attempts):100;active=false;$('game').hidden=true;if(window.race?.finish())return;$('finish').hidden=false;let r={level:level(),nick:$('nick').value.trim(),group:$('group').value.trim(),seconds,score:seconds+penalty,accuracy,speed:Math.round(completedKeys/seconds*60),date:Date.now()};$('result').textContent=`${level()} ${stages.length*4}문장 완주 · ${fmt(seconds)} · 정확도 ${accuracy}% · ${r.speed} 타/분 · 순위 기록 ${fmt(r.score)}`;$('saved').textContent=practice?'연습 모드: 기록하지 않음':'저장 중';if(!practice){try{localStorage.setItem('ai-tour-full-v2',JSON.stringify([...local(),r]));$('saved').textContent='이 기기에 저장됨'}catch{$('saved').textContent='기기 저장 실패'}if(cloud){try{await cloud.save(r);$('saved').textContent='공용 랭킹 저장 완료'}catch{$('saved').textContent+=' / 공용 저장 실패'}}}rank()}
async function rank(){const request=++rankRequest;let rows=local();if(cloud){try{rows=await cloud.read()}catch{$('status').textContent='공용 조회 실패 · 기기 기록 표시'}}if(request!==rankRequest)return;rows=rows.filter(r=>(r.level||'중급')===level());let g=$('group').value.trim();if(scope==='class')rows=rows.filter(r=>r.group===g);rows.sort((a,b)=>a.score-b.score||b.accuracy-a.accuracy);$('ranks').replaceChildren();if(!rows.length){$('ranks').textContent='아직 기록이 없습니다.';return}rows.slice(0,20).forEach((r,i)=>{let li=document.createElement('li'),a=document.createElement('span'),b=document.createElement('span');a.textContent=`${i+1}. ${r.nick} (${r.group})`;b.textContent=fmt(r.score);li.append(a,b);$('ranks').append(li)})}
$('start').onclick=()=>begin(false);$('practice').onclick=()=>begin(true);$('quit').onclick=()=>{if(confirm('기록을 저장하지 않고 종료할까요?')){active=false;$('game').hidden=true;$('home').hidden=false;$('robot').style.left='8%';window.tourWorld?.reset()}};$('back').onclick=()=>{$('finish').hidden=true;$('home').hidden=false;$('robot').style.left='8%';window.tourWorld?.reset()};$('all').onclick=()=>{scope='all';rank()};$('class').onclick=()=>{scope='class';rank()};$('refresh').onclick=rank;$('group').onchange=rank;choose($('easy')?beginner:intermediate);
(async()=>{if(!window.firebaseConfig)return;try{const base='https://www.gstatic.com/firebasejs/11.10.0/';const {initializeApp}=await import(base+'firebase-app.js');const {getAuth,signInAnonymously}=await import(base+'firebase-auth.js');const {getDatabase,ref,push,get,set}=await import(base+'firebase-database.js');let app=initializeApp(window.firebaseConfig),auth=getAuth(app);await signInAnonymously(auth);let db=getDatabase(app),root=ref(db,'aiTourV1');cloud={save:({level,...record})=>{
 const path='aiTourV1/'+auth.currentUser.uid;
 const key=push(ref(db,path)).key;
 return set(ref(db,path+'/'+(level==='초급'?'easy_':'')+key),record);
},read:async()=>{let x=(await get(root)).val()||{};return Object.values(x).flatMap(user=>Object.entries(user).map(([key,r])=>({...r,level:key.startsWith('easy_')?'초급':'중급'})))}};$('status').textContent='공용 랭킹 연결됨';rank()}catch(e){$('status').textContent='공용 연결 실패 · 이 기기 모드';console.error(e)}})();

// Race data lives on the host tab only. No classroom codes or typed text are sent.
(()=>{
const el=id=>document.getElementById(id);
if(!el('arena'))return;
const styles=[
 ['민트 탐험가','#60f3cf','<path d="M20 12V4"/><circle cx="20" cy="4" r="3"/>'],
 ['딸기 토끼','#ff91b9','<rect x="9" y="0" width="7" height="17" rx="4"/><rect x="24" y="0" width="7" height="17" rx="4"/>'],
 ['태양 고양이','#ffca63','<path d="M6 16V2l13 11h2L34 2v14"/>'],
 ['하늘 파일럿','#73caff','<path d="M8 14L0 8v13l9 2M32 14l8-6v13l-9 2"/>'],
 ['별빛 왕자','#c4a3ff','<path d="M9 14L6 3l9 5 5-8 5 8 9-5-3 11Z"/>'],
 ['라임 곰','#a7e872','<circle cx="9" cy="10" r="7"/><circle cx="31" cy="10" r="7"/>']
];
const icon=i=>'<svg viewBox="-2 -2 44 49" aria-hidden="true" fill="'+styles[i][1]+'" stroke="#102438" stroke-width="1.6">'+styles[i][2]+'<rect x="12" y="28" width="17" height="11" rx="4"/><path d="M12 31l-6 5m23-5 6 5M16 38l-4 6m12-6 5 6" stroke-width="4" stroke-linecap="round"/><rect x="4" y="11" width="32" height="19" rx="7"/><rect x="8" y="15" width="24" height="11" rx="5" fill="#11223b"/><path d="M15 19v3m10-3v3" stroke="white" stroke-width="3" stroke-linecap="round"/></svg>';
let skin=0,room=null;
function profile(){return {nick:el('nick').value.trim()||styles[skin][0],skin,color:styles[skin][1]}}
window.botProfile=profile;
styles.forEach(([name,color],i)=>{
 const b=document.createElement('button');b.innerHTML=icon(i);b.title=name;b.setAttribute('aria-label',name);
 b.setAttribute('aria-pressed',String(!i));
 b.onclick=()=>{skin=i;for(const item of el('bots').children)item.setAttribute('aria-pressed',String(item===b));el('botName').textContent=name;window.tourWorld?.dress?.()};
 el('bots').append(b);
});
el('nick').addEventListener('input',()=>el('botTag').textContent=profile().nick);
el('botTag').textContent=profile().nick;
const note=t=>el('raceNote').textContent=t;
const send=(c,m)=>{if(c?.open)c.send(m)};
function leave(msg=''){
 const r=room;if(!r)return;
 room=null;clearInterval(r.timer);clearTimeout(r.timeout);r.peer?.destroy();
 active=false;composing=false;window.tourWorld?.reset();
 for(const id of ['arena','finish','game'])el(id).hidden=true;
 el('home').hidden=false;document.body.classList.remove('racing');note(msg);
}
el('leaveRoom').onclick=()=>{if(!room?.host||room.list.length<2||confirm('방을 닫으면 모두의 경주가 종료됩니다. 나갈까요?'))leave()};
function draw(r){
 if(room!==r)return;
 const board=el('lanes');
 const sorted=[...r.list].sort((a,b)=>(a.order||99)-(b.order||99)||b.p-a.p);
 for(const u of r.list){
   let lane=r.nodes.get(u.id);
   if(!lane){
     lane=document.createElement('div');lane.className='lane';
     lane.innerHTML='<b></b><div><span></span>'+icon(u.skin)+'</div><small></small>';
     lane.children[1].firstChild.textContent=u.nick+(u.id===r.me?' · 나':'');
     if(u.id===r.me)lane.classList.add('mine');
     board.append(lane);r.nodes.set(u.id,lane);
   }
   const [place,bot,value]=lane.children;
   place.textContent=u.order?u.order+'위':r.started?String(sorted.indexOf(u)+1):'•';
   bot.style.left=(u.p*100)+'%';
   value.textContent=u.order?'완주':Math.floor(u.p*100)+'%';
 }
 for(const [id,node] of r.nodes)if(!r.list.some(u=>u.id===id)){node.remove();r.nodes.delete(id)}
 el('goRace').disabled=r.list.length<2;
 const count=r.list.length+' / 6';
 el('roomInfo').textContent=r.course+' · '+count+'명';
 if(!r.started)el('raceState').textContent=r.host?'참가자가 모이면 출발하세요':'방장의 출발 신호를 기다려요';
 else if(r.list.every(u=>u.order))el('raceState').textContent='경주 종료 · 최종 순위';
}
function broadcast(r){
 if(room!==r)return;
 for(const c of r.links.values())send(c,{type:'state',list:r.list,course:r.course,at:r.at});
 draw(r);
}
function update(r,id,p,finish){
 const u=r.list.find(x=>x.id===id);
 if(!u||u.order||!r.started||!Number.isFinite(p))return;
 u.p=finish?1:Math.max(0,Math.min(.999,p));
 if(finish)u.order=++r.finished;
 r.dirty=true;
}
function startRace(r,at){
 if(r.at)return;
 r.at=at;el('goRace').hidden=true;
}
function tick(r){
 if(room!==r)return;
 if(r.at&&!r.started){
   const left=r.at-(Date.now()+r.offset);
   el('raceState').textContent='출발까지 '+Math.max(1,Math.ceil(left/1000))+'초';
   if(left<=0){
     r.started=true;el('raceState').textContent='달리는 중';begin(true);
   }
 }
 if(r.host&&r.dirty){r.dirty=false;broadcast(r)}
 else if(!r.host&&r.pending){send(r.conn,r.pending);r.pending=null}
}
function bindHost(r,c){
 const id=c.peer;
 c.on('open',()=>{
   if(room!==r||r.at||r.links.size>=5){send(c,{type:'reject'});setTimeout(()=>c.close(),400);return}
   r.links.set(id,c);
   setTimeout(()=>{if(room===r&&!r.list.some(x=>x.id===id))c.close()},10000);
 });
 c.on('data',m=>{
   if(room!==r||r.links.get(id)!==c||!m)return;
   if(m.type==='hello'&&!r.at&&!r.list.some(x=>x.id===id)){
     if(typeof m.nick!=='string'||!m.nick.trim()||!Number.isInteger(m.skin)||!styles[m.skin])return;
     r.list.push({id,nick:m.nick.trim().slice(0,20),skin:m.skin,p:0});
     send(c,{type:'sync',now:Date.now()});broadcast(r);
   }else if(m.type==='step')update(r,id,m.p,m.finish===true);
 });
 const drop=()=>{
   if(room!==r||r.links.get(id)!==c)return;
   r.links.delete(id);r.list=r.list.filter(u=>u.id!==id||u.order);broadcast(r);
 };
 c.on('close',drop);c.on('error',drop);
}
function bindGuest(r,c){
 r.conn=c;
 c.on('open',()=>{r.sent=Date.now();send(c,{type:'hello',nick:profile().nick,skin})});
 c.on('data',m=>{
   if(room!==r||!m)return;
   if(m.type==='reject')return leave('이미 출발했거나 인원이 가득 찼어요.');
   if(m.type==='sync'){r.offset=m.now-(r.sent+Date.now())/2;return}
   if(m.type!=='state'||!Array.isArray(m.list)||m.list.length>6||!m.list.some(u=>u?.id===r.me))return;
   if(m.list.some(u=>!u||typeof u.nick!=='string'||u.nick.length>20||!Number.isInteger(u.skin)||!styles[u.skin]||!Number.isFinite(u.p)||u.p<0||u.p>1))return;
   clearTimeout(r.timeout);
   if(!r.course){r.course=m.course==='초급'?'초급':'중급';choose(r.course==='초급'?beginner:intermediate)}
   r.list=m.list;if(m.at&&Number.isFinite(m.at))startRace(r,m.at);
   draw(r);
 });
 c.on('close',()=>{if(room===r)leave('방장이 방을 닫았거나 연결이 끊어졌어요.')});
 c.on('error',()=>{if(room===r)leave('방 연결을 확인해 주세요.')});
}
async function enter(host){
 if(room)return;
 if(!el('nick').value.trim()){note('경주에 사용할 닉네임을 입력하세요.');el('nick').focus();return}
 const code=host?String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000):el('roomCode').value.trim();
 if(!/^\d{6}$/.test(code)){note('방 코드 6자리를 입력하세요.');return}
 const r=room={host,list:[],links:new Map(),nodes:new Map(),at:0,offset:0,finished:0};
 document.body.classList.add('racing');el('home').hidden=true;el('arena').hidden=false;
 el('roomNumber').textContent='방 '+code;el('raceState').textContent='연결 중…';el('roomInfo').textContent='';
 el('lanes').replaceChildren();el('goRace').hidden=true;
 r.timeout=setTimeout(()=>{if(room===r)leave('연결 시간 초과 · 방 코드와 네트워크를 확인하세요.')},18000);
 try{
   if(!window.Peer)await new Promise((ok,fail)=>{
     const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js';s.onload=ok;s.onerror=fail;document.head.append(s)
   });
   if(room!==r)return;
   const key='jne-typing-v1-'+code;
   const peer=r.peer=host?new Peer(key):new Peer();
   peer.on('error',e=>{
     if(room!==r)return;
     if(host&&r.list.length&&e.type!=='disconnected'){el('raceState').textContent='참가자 연결을 확인하세요';return}
     leave(e.type==='peer-unavailable'?'방을 찾지 못했어요. 코드를 확인하세요.':'경주 연결 실패 · 네트워크를 확인하고 다시 시도하세요.');
   });
   peer.on('connection',c=>host?bindHost(r,c):c.close());
   peer.on('open',id=>{
     if(room!==r)return;
     r.me=id;
     if(host){
       clearTimeout(r.timeout);r.course=level();r.list.push({id,nick:profile().nick,skin,p:0});
       el('goRace').hidden=false;draw(r);
     }else bindGuest(r,peer.connect(key,{reliable:true}));
     r.timer=setInterval(()=>tick(r),80);
   });
 }catch{if(room===r)leave('경주 서비스를 불러올 수 없어요.')}
}
el('createRoom').onclick=()=>enter(true);el('joinRoom').onclick=()=>enter(false);
el('goRace').onclick=()=>{const r=room;if(r?.host&&r.list.length>=2&&!r.at){startRace(r,Date.now()+3000);broadcast(r)}};
window.race={
 progress(p,finish=false){
   const r=room;if(!r?.started)return;
   if(r.host){update(r,r.me,p,finish);if(finish)broadcast(r)}else if(finish){r.pending=null;send(r.conn,{type:'step',p,finish})}
   else r.pending={type:'step',p,finish};
 },
 finish(){
   if(!room?.started)return false;
   this.progress(1,true);el('raceState').textContent='완주! 다른 주자들의 순위를 확인하세요';
   return true;
 },
 exit(){if(!room)return false;leave();return true}
};
})();