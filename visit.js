(()=>{
 const $=id=>document.getElementById(id),icons={
 back:'M20 12H4m7-7-7 7 7 7',cross:'m6 6 12 12M6 18 18 6',
 left:'M15 5 8 12l7 7',right:'m9 5 7 7-7 7',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 users:'M14 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M16 3a4 4 0 0 1 0 8m1 3a6 6 0 0 1 5 6v1',
 coffee:'M3 10h15v3a7 7 0 0 1-7 7h-1a7 7 0 0 1-7-7zM18 11h1a3 3 0 0 1 0 6h-2M7 6c2-2-2-2 0-4m4 4c2-2-2-2 0-4m4 4c2-2-2-2 0-4M3 22h16',
 help:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM9.25 9a2.85 2.85 0 1 1 4 2.61c-1.2.56-1.3 1.11-1.3 2.35M12 17h.01',
 full:'M3 8V4q0-1 1-1h4m8 0h4q1 0 1 1v4m0 8v4q0 1-1 1h-4M8 21H4q-1 0-1-1v-4',
 reset:'M3.4 11A8.4 8.4 0 1 1 5.6 18M3.4 5v6h5.7',mouse:'M12 2a7 7 0 0 0-7 7v6a7 7 0 0 0 14 0V9a7 7 0 0 0-7-7zM12 6v4'};
 const svg=id=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[id]+'"/></svg>';
 document.querySelectorAll('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin',svg(e.dataset.i)));
 const dialog=$('pop'),body=$('content9'),hide=()=>dialog.close(),roster=typeof members!=='undefined'?members:[],mobile=matchMedia('(pointer:coarse)').matches||innerWidth<721;
 const sitting=['1층 큰 테이블','1층 큰 테이블','2층 방석 자리','2층 난간 자리','1층 창가','2층 긴 테이블','2층 난간 자리','1층 카운터','1층 카운터'];
 const phrases=[
 '따끈한 라테 한 잔? 여기 옆자리를 비워 뒀어!',
 '쉿, 이 도토리는 아메리카노랑 먹으려고 아껴 뒀어.',
 '방석 하나 더 꺼내 놨어. 여기 앉자!',
 '손이 여덟 개라서 케이크도 여덟 조각 시켰지!',
 '창밖 좀 봐. 오늘은 햇살이 정말 좋다!',
 '나 지금 안 자. 커피 향 맡느라 눈 감은 거야.',
 '자, 이쪽 봐! 하나, 둘, 셋. 찰칵!',
 '라테에 꿀 한 방울 넣어 줄까? 내가 가져왔어!',
 '오늘은 내가 바리스타야. 하트도 그려 줄게!'
 ];
 const access=window.neuf={roster,step:null,go(i){this.step?.(i)},sitting,phrases,hide,show:hello,open:()=>dialog.open};
 function panel(title,html){$('title9').textContent=title;body.innerHTML=html;if(!dialog.open)dialog.showModal()}
 dialog.querySelector('.exit').onclick=hide;
 dialog.addEventListener('click',e=>{const r=dialog.getBoundingClientRect();if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))hide()});
 $('friendsBtn').onclick=()=>{
  panel('친구 찾기','<div class="opts">'+roster.map(([n],i)=>'<button type="button" class="choose" data-f="'+i+'"><img src="pics/m'+i+'.webp" alt="">'+n+'<small>'+sitting[i]+'</small></button>').join('')+'</div>');
  body.querySelectorAll('.choose').forEach(b=>b.onclick=()=>{hide();access.meet?.(+b.dataset.f)})
 };
 function hello(i){
  if(!roster[i])return;
  const [name,animal]=roster[i];
  panel(name+' · '+animal,'<div class="talk"><img src="pics/m'+i+'.webp" alt="'+name+'"><small>'+sitting[i]+'</small><p>“'+phrases[i]+'”</p><a href="./?member='+i+'#members">'+name+' 소개 보기</a><button id="again">다른 친구 만나기</button></div>');$('again').onclick=$('friendsBtn').onclick
 }
 $('info').hidden=false;
 $('help').onclick=$('info').onclick=()=>panel('카페 둘러보기','<div class="how">'+(access.photos?'<div><b>장면으로 둘러보기</b>이 기기에서는 3D 화면을 사용할 수 없어. 아래 화살표로 자리를 바꿀 수 있어.</div>':'<div><b>주변 둘러보기</b>화면을 누른 채 움직여 봐. 위아래도 볼 수 있어.</div><div><b>걷기</b>왼쪽 아래 스틱을 밀거나 방향키 또는 W A S D 키를 눌러. 계단에서도 그대로 걸으면 돼.</div>')+'<div><b>친구 만나기</b>친구 찾기에서 이름을 누르면 그 자리로 가. 화면 속 친구를 눌러 인사해 봐.</div><div><b>자리 바꾸기</b>상단의 층 버튼이나 하단의 장소 이름을 누르면 바로 이동해.</div></div>');
 access.stops=['큰 테이블','커피 바','통창 자리','계단 앞','2층 테이블','난간 전망','벽돌 자리','방석 자리','유리문 앞'];
 access.index=0;
 access.label=(i,f)=>{access.index=i;$('place').lastElementChild.textContent=access.stops[i];$('f1').setAttribute('aria-pressed',f?'false':'true');$('f2').setAttribute('aria-pressed',f?'true':'false')};
 $('place').onclick=()=>{panel('자리로 이동',access.stops.map((n,i)=>'<button class="spot" data-s="'+i+'"><em>'+(i>=4&&i<8?'2F':'1F')+'</em>'+n+svg('right')+'</button>').join(''));body.querySelectorAll('.spot').forEach(b=>b.onclick=()=>{hide();access.go(+b.dataset.s)})};
 $('f1').onclick=$('reset').onclick=()=>access.go(0);$('f2').onclick=()=>access.go(4);
 $('next').onclick=()=>access.go((access.index+1)%access.stops.length);$('prev').onclick=()=>access.go((access.index+access.stops.length-1)%access.stops.length);
 $('full').onclick=async()=>{try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen()}catch(e){$('full').hidden=true}};
 if(!document.fullscreenEnabled)$('full').hidden=true;
 const tip=$('hint');tip.innerHTML=svg('mouse')+(mobile?'화면을 밀어 둘러보고, 왼쪽 스틱으로 걸어봐':'드래그로 둘러보기　·　W A S D 로 걷기　·　친구를 눌러 인사하기');
 function done(){
  $('load').style.opacity=0;setTimeout(()=>$('load').hidden=true,430);
  const clear=()=>{tip.hidden=true};setTimeout(clear,10500);
  for(let s of ['keydown','pointerdown'])window.addEventListener(s,clear,{once:true})
 }
 access.ready=done;
 access.backup=()=>{
   if(access.loaded)return;access.photos=true;
   $('room').hidden=true;$('pad').hidden=true;$('still').hidden=false;
   let viewNames=['one','bar','front','stairs','two','view','brick','sofa','door'];
   access.step=i=>{access.label(i,i>=4&&i<8);$('still').style.backgroundImage='url("views/'+viewNames[i]+'.webp")'};
   access.meet=i=>{access.step([0,0,7,4,2,6,4,1,1][i]);hello(i)};
   access.go(0);tip.innerHTML='이 브라우저에서는 사진으로 둘러볼 수 있어';done()
 };
 const preview=document.createElement('canvas');
 if(!preview.getContext('webgl2')&&!preview.getContext('webgl'))access.backup();
 window.addEventListener('error',ev=>{if(ev.target?.tagName==='SCRIPT'&&ev.target.src.includes('house.js')||ev.filename?.includes('house.js'))access.backup()},true);
})();
