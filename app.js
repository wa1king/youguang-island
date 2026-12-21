'use strict';
// 仅置顶核实过的团队或作者介绍，其他视频保留编辑顺序。
for(const game of games){
 if(!game.introBV)continue;
 const index=game.vid.findIndex(v=>v[3]==='https://www.bilibili.com/video/'+game.introBV+'/');
 if(index>0)game.vid.unshift(...game.vid.splice(index,1));
}

const $=q=>document.querySelector(q), html=(q,s)=>$(q).innerHTML=s;
const shapes={
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>',
 moon:'<path d="M20.6 14.8A9 9 0 0 1 9.2 3.4a9 9 0 1 0 11.4 11.4Z"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 heart:'<path d="M12 21 4 13C-2 6 6-1 12 6c6-7 14 0 8 7Z"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.5"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 dice:'<rect x="3" y="3" width="18" height="18" rx="4"/><path stroke-width="3" d="M8 8h.01M16 8h.01M8 16h.01M16 16h.01M12 12h.01"/>',
 filter:'<path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2.4"/><circle cx="15" cy="17" r="2.4"/>',
 close:'<path d="M5 5l14 14M19 5 5 19"/>',arrow:'<path d="M6 18 18 6M6 6h12v12"/>',
 copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M15 5V3H3v12h2"/>',
};
const icon=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shapes[n]+'</svg>';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const link=(u,n,c='source')=>'<a class="'+c+'" href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+n+' '+icon('arrow')+'</a>';
const name=x=>x.n==='森林热搜 Forest Trending'?'森林热搜':x.n;
const find=id=>games.find(x=>x.id===id);
const modes=['全部','网页试玩','试玩版','下载','Steam','测试申请','资讯'];
const topics=['全部专题',...Object.values(eventsData).flatMap(e=>e.topics),...socialFilters];
const cats=['全部','模拟经营','角色扮演','推理解谜','策略卡牌','陪伴养成','社交派对','创意实验','其他'];
const tabs=['游戏库','网页试玩','赛事专题','资料站'];
const defaults={tab:'游戏库',cat:'全部',topic:'全部专题',mode:'全部',kind:'全部',ai:'全部',genre:'全部',shelf:'推荐',media:'',q:'',sort:''};
const kinds=['全部','核心','交互','扩展','待核'];
const options={tab:[...tabs,'我的收藏'],cat:cats,topic:topics,mode:modes,kind:kinds,sort:['','name','date'],ai:['全部',...aiFacets],genre:['全部',...genres],shelf:shelves};
const resourceTab=()=>state.tab==='资料站';
const eventTab=()=>state.tab==='赛事专题';
const mediaSet=s=>s.media.split(',').filter(Boolean);
function toggleMedia(s,t){
 const a=new Set(mediaSet(s));if(a.has(t))a.delete(t);else a.add(t);s.media=[...a].join(',');
}
function resetTopic(s){
 if(s.tab==='赛事专题'&&!eventFor(s.topic))s.topic='腾讯决赛';
}
function entries(x){
 const bv=x.vid[0]?.[3],b=profile(x,'B站'),r=profile(x,'小红书');
 const item=(u,txt,cls,desc)=>'<a target="_blank" rel="noopener noreferrer" class="'+cls+'" href="'+esc(u)+'" title="'+esc(desc)+'" aria-label="'+esc(x.n+' · '+desc)+'">'+txt+'</a>';
 return '<div class="media"><span>'+esc(x.cat)+'</span>'+
 (bv?item(bv,'B站 '+x.vid.length,'bv','观看'+x.vid[0][1]+' · '+x.vid[0][4]):b?item(b,'B站主页','bv','打开 B 站主页'):'')+
 (r?item(r,'小红书','red','打开小红书作者主页'):'')+'</div>';
}
const dlg=$('#panel'), favkey='isle-favs-v1';
let saved=new Set(),memoryOnly=false;
try{saved=new Set(JSON.parse(localStorage.getItem(favkey)||'[]').filter(find))}catch{memoryOnly=true}
let state={...defaults},matches=[],shown=16,openId='',timer,previousFocus;
function syncInputs(){
 $('#q').value=state.q;
}
function readUrl(){
 const p=new URLSearchParams(location.search);state={...defaults};
 for(const k in options)if(options[k].includes(p.get(k)))state[k]=p.get(k);
 state.media=(p.get('media')||'').split(',').filter(m=>socialFilters.includes(m)).join(',');
 if(socialFilters.includes(state.topic)){state.media=[...new Set([...mediaSet(state),state.topic])].join(',');state.topic=defaults.topic}
 resetTopic(state);
 state.q=(p.get('q')||'').slice(0,100);syncInputs();
}
function makeUrl(game=''){
 const url=new URL(location.href);url.hash='';url.search='';
 if(game)url.searchParams.set('game',game);
 else for(const [k,v] of Object.entries(state))if(v!==defaults[k])url.searchParams.set(k,v);
 return url.href;
}
function announce(msg){
 const node=$('#toast');(dlg.open?dlg:document.body).append(node);
 node.textContent=msg;clearTimeout(timer);timer=setTimeout(()=>node.textContent='',2300);
}
function resetNav(tab,topic=defaults.topic){
 state={...defaults,tab,topic};resetTopic(state);$('#cats').scrollLeft=0;syncInputs();update();window.scrollTo(0,0);
}
function matchTopic(x,t){
 if(t==='全部专题')return true;
 if(t==='腾讯 2025 获奖')return x.tag.includes('2025 AI 玩法创作奖');
 if(t==='腾讯获奖')return x.tag.some(a=>a.startsWith('获奖'));
 if(socialFilters.includes(t))return hasMedia(x,t);
 return x.tag.includes(t);
}
function selectList(s){
 let z=games.filter(x=>{
  if(s.tab==='我的收藏'&&!saved.has(x.id))return false;
  if(s.tab==='网页试玩'&&x.mode!=='网页试玩')return false;
  if(!mediaSet(s).every(m=>hasMedia(x,m)))return false;
  if([s.ai,s.genre].some(t=>t!=='全部'&&!x.facets.includes(t)))return false;
  if(s.mode!=='全部'&&s.mode!==x.channel||s.kind!=='全部'&&s.kind!==x.kind||s.cat!=='全部'&&s.cat!==x.cat||!matchTopic(x,s.topic))return false;
  if(s.q.trim()){
   let hay=[x.n,x.alias,x.dev,x.desc,x.keywords,x.cat,x.short,x.mode,x.kind,x.home,...x.facets,...x.tag,...x.tag.map(label),...x.vid.flat(),...x.acc.flat(),...socialFilters.filter(t=>hasMedia(x,t))].join(' ').toLowerCase();
   if(!s.q.trim().toLowerCase().split(/\s+/).every(q=>hay.includes(q)))return false;
  }
  return true;
 });
 if(s.sort==='date')z.sort((x,y)=>y.date.localeCompare(x.date));
 if(s.sort==='name')z.sort((x,y)=>x.n.localeCompare(y.n,'zh-CN'));
 return z;
}
function bookmark(x){return '<button class="save '+(saved.has(x.id)?'on':'')+'" aria-label="'+(saved.has(x.id)?'取消收藏':'收藏')+esc(x.n)+'" aria-pressed="'+saved.has(x.id)+'" data-save="'+x.id+'">'+icon('heart')+'</button>'}
const thumb=x=>'thumbs/'+x.id+(x.ext||'.webp');
function card(x){
 const title='<h3><a href="'+esc(makeUrl(x.id))+'" data-game="'+x.id+'">'+esc(name(x))+'</a></h3>';
 const image=x.pic?'<img loading="lazy" decoding="async" src="'+thumb(x)+'" alt="'+esc(name(x))+' 画面">':'<img class="empty" src="assets/walking.png" alt="暂无画面">';
 const mode=esc(x.mode)+(x.play?icon('arrow'):'');
 const action=x.play?'<a class="mode" target="_blank" rel="noopener noreferrer" href="'+esc(x.play)+'" aria-label="'+esc(name(x)+' '+x.mode)+'">'+mode+'</a>':'<span class="mode view">'+mode+'</span>';
 return '<article data-id="'+x.id+'"><figure>'+image+'</figure><div class="info"><div class="game-title">'+title+bookmark(x)+'</div>'+
 '<p>'+esc(x.short)+'</p><div class="cardfoot">'+entries(x)+action+'</div></div></article>';
}
function renderCards(){
 html('#cards',matches.slice(0,shown).map(card).join('')||'<div class="noresults"><img src="assets/walking.png" alt=""><h3>'+(state.tab==='我的收藏'&&!saved.size?'还没有收藏游戏':'没有找到匹配的游戏')+'</h3>'+(state.tab==='我的收藏'&&!saved.size?'点击游戏名旁的爱心，把想玩的游戏留在这台设备上。':'试试其他关键词，或清除当前筛选。')+'<button class="outline" data-tab="游戏库">返回游戏库</button></div>');
 html('#more',matches.length>shown?'<button class="outline" data-more>加载更多　'+shown+' / '+matches.length+'</button>':'');
}
function pill(k,t,labelText=t,on=state[k]===t){
 const total=k==='cat'&&on?'<span class="count">'+matches.length+'</span>':'';
 const shortName={'机构与社区':'机构','赛事与作品库':'赛事与作品','访谈与观察':'访谈','游戏与团队官网':'官网'}[labelText];
 const text=shortName?'<span class="full">'+esc(labelText)+'</span><span class="brief" aria-hidden="true">'+shortName+'</span>':esc(labelText);
 return '<button aria-label="'+esc(labelText)+'" data-choice="'+k+'" data-value="'+esc(t)+'" class="pill '+(on?'on':'')+'" aria-pressed="'+on+'">'+text+total+'</button>';
}
function renderEvent(){
 const e=eventsData[eventFor(state.topic)];
 const labels=['决赛作品','获奖作品','参赛自述'];
 const choices=e.topics.length===1?'':'<div class="subtopics">'+e.topics.map((t,i)=>pill('topic',t,(t==='Agentland'?'全部作品':t.startsWith('Vol.')?t:labels[i])+' '+games.filter(x=>matchTopic(x,t)).length)).join('')+'</div>';
 return '<section class="eventbox"><div><h3>'+e.title+'</h3><p>'+(state.topic==='腾讯参赛自述'?e.self:e.desc)+'</p></div><div class="refs">'+e.links.map(([l,u])=>link(u,l,'link')).join('')+'</div>'+choices+'</section>';
}
const marks={'铼三实验室 · Re³ Lab':'lab','405 游局':'radio','Agentland 实验室':'bot','腾讯游戏学堂':'book'};
function renderResources(){
 const words=state.q.trim().toLowerCase().split(/\s+/);
 matches=resources.filter(([i,n,d,links,t,id])=>(!state.q.trim()&&state.shelf==='推荐'?i!==4:state.shelf==='推荐'||shelves[i]===state.shelf)&&words.every(w=>[n,d,shelves[i],...links.flat(),t,id?find(id).alias:''].join(' ').toLowerCase().includes(w)));
 const pos=$('#cats').scrollLeft;
 html('#cats',shelves.map(t=>pill('shelf',t,t==='推荐'&&state.q?'全部资料':t)).join(''));
 $('#cats').scrollLeft=pos;
 html('#context','');html('#more','');html('#active','');
 const group=i=>{
  const rows=matches.filter(a=>a[0]===i);
  if(!rows.length)return '';
  return '<section class="group group'+i+'"><h2>'+shelves[i]+'<small>'+rows.length+'</small></h2><div class="rows">'+rows.map(row=>{
   const [,n,d,links,t,id]=row,g=find(id);
   const mark=marks[n];
   const art=mark?'<img class="mark" src="assets/'+mark+'.svg" alt="">':
            g?.pic?'<img class="mini" loading="lazy" src="'+thumb(g)+'" alt="">':'';
   const jump=t?'<button data-event="'+esc(t)+'">'+games.filter(x=>matchTopic(x,t)).length+' 款作品</button>':g?'<button data-game="'+id+'">游戏详情</button>':'';
   return '<section class="resource">'+art+'<div class="intro"><h3>'+esc(n)+'</h3><p>'+esc(d)+'</p></div><div class="refs">'+links.map(([l,u])=>link(u,esc(l),'link')).join('')+jump+'</div></section>';
  }).join('')+'</div></section>';
 };
 html('#cards',[1,2,3,4].map(group).join('')||'<div class="noresults">此栏目下没有相关资料。<button class="outline" data-tab="资料站">查看推荐</button></div>');
 $('#status').textContent=matches.length+' 条资料';
}
function render(){
 const res=resourceTab(),ev=eventTab();
 $('#saved').setAttribute('aria-pressed',String(state.tab==='我的收藏'));
 $('#saved').setAttribute('aria-label','我的收藏');
 document.body.classList.toggle('resources',res);document.body.classList.toggle('events',ev);
 $('#q').placeholder=res?'搜索机构、赛事、访谈、官网…':'搜索游戏、玩法…';
 $('#q').setAttribute('aria-label',$('#q').placeholder);
 html('#nav',tabs.map(x=>'<button data-tab="'+x+'" aria-current="'+(state.tab===x?'page':'false')+'" class="'+(state.tab===x?'on':'')+'">'+x+'</button>').join(''));
 html('#saved',icon('heart')+'<span>我的收藏'+(saved.size?' '+saved.size:'')+'</span>');$('#saved').classList.toggle('on',state.tab==='我的收藏');
 $('#title').textContent=state.q?(res?'资料搜索':'游戏搜索'):state.tab==='游戏库'?'AI 游戏图鉴':state.tab;
 if(res)return renderResources();
 matches=selectList(state);
 const pos=$('#cats').scrollLeft;
 html('#cats',ev?Object.entries(eventsData).map(([group,e])=>pill('topic',e.topics[0],group,e.topics.includes(state.topic))).join(''):cats.map(t=>pill('cat',t)).join(''));
 $('#cats').scrollLeft=pos;
 const current=mediaSet(state);
 html('#context',ev?renderEvent():'');
 const applied=['mode','kind','ai','genre',ev?'cat':'topic'].filter(k=>state[k]!==defaults[k]);
 const amount=applied.length+current.length+Number(!!state.sort);
 html('#filter',icon('filter')+'筛选'+(amount?' '+amount:''));
 $('#filter').classList.toggle('on',Boolean(amount));
 const chip=(key,text)=>'<button data-clear="'+key+'">'+esc(text)+' ×</button>';
 let notes=applied.map(k=>chip(k,label(state[k]))).join('');
 notes+=current.map(t=>'<button data-choice="media" data-value="'+t+'">'+label(t)+' ×</button>').join('');
 if(state.sort)notes+=chip('sort',sortNames[state.sort]);
 if(amount>1)notes+='<button data-reset>全部清除</button>';
 html('#active',notes);
 $('#status').textContent=matches.length+' 款游戏';
 renderCards();
}
function update(){
 const focus=document.activeElement?.dataset;
 shown=16;render();history.replaceState({},'',makeUrl());
 if(focus?.choice){
  const selected=Array.from(document.querySelectorAll('[data-choice]')).find(b=>b.dataset.choice===focus.choice&&b.dataset.value===focus.value);
  selected?.focus({preventScroll:true});
  if(selected?.parentElement.id==='cats')selected.scrollIntoView({block:'nearest',inline:'nearest'});
 }
}
function save(id,btn){
 const removing=saved.has(id);if(removing)saved.delete(id);else saved.add(id);
 try{localStorage.setItem(favkey,JSON.stringify([...saved]))}catch{memoryOnly=true}
 document.querySelectorAll('[data-save="'+id+'"]').forEach(b=>b.outerHTML=bookmark(find(id)));
 if(state.tab==='我的收藏'&&removing)render();
 html('#saved',icon('heart')+'<span>我的收藏'+(saved.size?' '+saved.size:'')+'</span>');
 announce((removing?'已取消收藏':'已收藏 '+name(find(id)))+(memoryOnly?' · 仅本次有效':''));
}
function panel(title,body,x,foot=''){
 if(!dlg.open)previousFocus=document.activeElement;
 if(dlg.contains($('#toast')))document.body.append($('#toast'));
 dlg.setAttribute('aria-label',title);
 dlg.innerHTML='<div class="dialogbar"><strong>'+title+'</strong>'+(x?bookmark(x):'')+'<button class="close" aria-label="关闭" data-close>'+icon('close')+'</button></div><div class="panelbody">'+body+'</div>'+foot;
 if(!dlg.open)dlg.showModal();
 dlg.scrollTop=0;dlg.querySelector('.close').focus({preventScroll:true});
}
function dismiss(){
 if(openId){
  if(history.state?.internal){history.back();return}
  history.replaceState({},'',makeUrl());openId='';
 }
 dlg.close();previousFocus?.focus?.({preventScroll:true});
}
function sourceName(u){
 if(u.includes('/moment/727243'))return 'TapTap 旧名公告';
 if(u.includes("sohu.com/a/954490343"))return "赛场报道";
 if(sourceTitles[u])return sourceTitles[u];
 const host=new URL(u).hostname;
 return host.includes('steampowered')?'Steam 商店':host.includes('taptap')?'TapTap 作品页':host.includes('playkit')?(u.includes('collection')?'Agentland 本期作品':u.endsWith('/games')?'Agentland 作品库':'Agentland 作品页'):host.includes('zjideas')?'赛事入围公示':host.includes('geekpark')?'获奖报道':host.includes('donews')?'获奖名单':host.includes('yystv')?'游研社现场报道':host==='itch.io'?'Jam 参赛名单':host.endsWith('.itch.io')?'itch.io 作品页':host.replace('www.','');
}
function guide(x){
 if(x.id==='g161')return '官网可能要求登录或邀请码，开放状态以项目方公告为准。';
 if(x.mode==='网页试玩')return (x.play.includes('playkit')?'在作品页选择「免下载试玩」，部分作品需登录 PlayKit 账号。':'将前往作者提供的网页。')+'网页试玩不一定支持触控，微信内无法运行时，可点「复制链接」选择「网页试玩地址」，再用电脑浏览器打开。';
 if(x.channel==='Steam'||x.mode==='Steam Demo')return '在电脑上用 Steam 打开。'+(x.mode==='Steam 免费'?'本体免费，游戏内可能有付费内容。':x.mode==='Steam Demo'?'这是试玩版入口。':'价格、设备与地区支持以商店为准。');
 if(x.mode==='TapTap Demo')return '前往 TapTap 查看支持的设备与客户端。部分 Demo 只支持电脑。';
 if(x.channel==='下载')return '前往作者作品页查看系统要求与下载方式。'+(x.tag.includes('Tryll Jam')?'本地模型可能需要独立显卡和较大内存。':'');
 if(x.channel==='测试申请')return '前往 Steam 关注测试状态。测试申请未必即时获批。';
 if(!x.play)return '暂未找到公开试玩入口。可查看原始资料，了解作品进展。';
 return '版本和设备要求以作者页面为准。';
}
function videoList(videos){
 const more=videos.length>2?'展开全部':'展开详情';
 const rows=videos.map(([day,kind,who,url,title])=>{
  const meta=[day,who].filter(Boolean).join('　');
  return '<a class="videoRow" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'" title="'+esc([title,meta].join('　'))+'">'+
   '<span class="videoKind">'+esc(kind)+'</span><span class="videoName">'+esc(title)+'</span>'+icon('arrow')+'<small>'+esc(meta)+'</small></a>';
 }).join('');
 return '<section class="videos"><div class="videoHead"><h3>B 站视频 <small>'+videos.length+'</small></h3>'+
  '<button data-videos="'+more+'" aria-controls="videoRows" aria-expanded="false">'+more+'</button></div><div id="videoRows">'+rows+'</div></section>';
}
function copyControl(x){
 if(!x.play)return '<button class="outline" data-copy="game">'+icon('copy')+' 复制介绍页链接</button>';
 const address=x.play.includes('steampowered.com')?'Steam 商店':x.mode==='网页试玩'?'网页试玩地址':x.mode.includes('下载')?'作品下载页':x.mode+'页面';
 return '<details class="copyChoice"><summary class="outline">'+icon('copy')+'复制链接</summary>'+
  '<div class="copyOptions"><button data-copy="game">游戏介绍页</button><button data-copy="play">'+esc(address)+'</button></div></details>';
}
function detail(id,push=true){
 const x=find(id);if(!x)return;
 openId=id;
 if(push)history.pushState({internal:true},'',makeUrl(id));
 document.title=x.n+' · walking游戏站';
 let body='<h2>'+esc(x.n)+'</h2><small>'+esc([x.dev,x.date,x.stage].filter(Boolean).join('　·　'))+'</small>';
 if(x.alias)body+='<p class="caption">参赛名或别名　'+esc(x.alias)+'</p>';
 const refs=x.refs||[[sourceName(x.links[0]),x.links[0]]];
 const cited=new Set(refs.map(([,url])=>url));
 const sameSource=x.pic&&cited.has(x.links[0]);
 if(x.pic){
  body+='<img class="detailpic" src="'+thumb(x)+'" alt="'+esc(x.n)+'">';
  const credit=sameSource?'':link(x.links[0],esc(sourceName(x.links[0])),'link');
  const caption=[esc(x.note||''),credit].filter(Boolean).join(' · ');
  if(caption)body+='<div class="caption">'+caption+'</div>';
  cited.add(x.links[0]);
 }
 body+=x.desc.split('\n').map(p=>'<p>'+esc(p)+'</p>').join('');
 const labelText=x.refType||(sameSource?'图文来源':'玩法来源');
 body+='<div class="credits"><span>'+labelText+'</span>'+refs.map(([title,u])=>link(u,esc(title),'link')).join('')+'</div><dl class="facts">';
 const meta=[['玩法',[x.cat,...x.facets]],['AI 参与',[x.kind]],['收录',x.tag.map(label)]];
 for(const [k,values] of meta)if(values.length)body+='<dt>'+k+'</dt><dd>'+values.map(esc).join('、')+'</dd>';
 body+='</dl><div class="hint">'+guide(x)+'</div>';
 if(x.home)body+='<h3>'+x.homeType+'</h3>'+link(x.home,esc(new URL(x.home).hostname));
 if(x.acc.length)body+='<section class="authorLine"><h3>作者动态</h3><div class="chips">'+x.acc.map(([label,u])=>link(u,esc(label),'link')).join('')+'</div></section>';
 if(x.vid.length)body+=videoList(x.vid);
 body+='<h3>继续搜索</h3><div class="chips">'+link(searchFor(x,true),'搜 B 站','outline')+link(searchFor(x,false),'搜小红书','outline')+'</div><p><small>搜索结果可能含同名内容。作者主页不代表发布过本作笔记，部分平台需要登录。</small></p>';
 const extra=x.links.filter(u=>!cited.has(u)&&u!==x.home);
 if(extra.length)body+='<h3>相关资料</h3><div class="chips">'+extra.map(u=>link(u,esc(sourceName(u)),'outline')).join('')+'</div>';
 body+='<input id="copyurl" readonly hidden aria-label="长按复制网址">';
 const url=x.play||(x.mode==='愿望单'?x.links[0]:x.vid[0]?.[3])||refs[0][1];
 const action=x.play?(x.mode==='网页试玩'?'去网页试玩':x.mode==='作品下载'||x.mode==='itch 下载'?'前往下载页':x.mode):x.mode==='愿望单'?'前往商店':x.vid.length?'观看视频':x.mode==='预约'?'查看预约':'查看来源';
 panel('游戏详情',body,x,'<div class="entry">'+copyControl(x)+link(url,action,'primary')+'</div>');
}
function about(){
 panel('关于本站','<h2>AI 游戏图鉴</h2><p>这里以 2026 年有公开进展的游戏、测试版本和参赛原型为主，另收录腾讯 2025 年 AI 创作赛道决赛档案。日期对应页面标明的发行、测试、展示或入围节点，不一定是游戏首次曝光的时间。</p><h3>如何挑选</h3><p>「核心」指 AI 的判断、生成或自主行动直接参与玩法。「交互」包括语音输入和评分。「扩展」包含陪伴、可选功能和创作工具。「待核」收录赛事及其他线索，尚不足以确认 AI 机制。</p><p>腾讯 2025 年 AI 创作赛道的 10 款决赛作品已收录。腾讯 2026 年 AI 游戏赛道共收到 360 份作品，本站收录了公开决赛名单中的 25 款，另将《人格牌》单列为作者自述参赛项目。'+link('https://www.geekpark.net/news/374686','查看赛后报道','link')+'</p><h3>资料标记</h3><p>卡片上的 B 站数字代表已收录的视频数。游戏详情里可以看作者动态、访问官网或继续搜索。玩法标签由编辑根据公开资料归纳。</p><h3>使用提示</h3><p>本站提供介绍和外部入口，不提供游戏安装包。部分游戏需登录、购买、申请测试权限或自行承担模型费用。收藏只存于当前浏览器。点击外部链接后由目标平台提供服务。</p><h3>图片与反馈</h3><p>游戏名称和画面归各权利人所有。缩略图供介绍和评论，出处见每款游戏详情。发现链接失效、资料错误或图片授权问题，请在 GitHub 留言。</p>'+link('https://github.com/wa1king/youguang-island/issues/new','提交游戏、纠错或联系移除','outline'));
}
const sortNames={'':'推荐排序',date:'最近公开',name:'名称排序'};
function filters(){
 const draft={...state};
 const fields=[
  ['sort','排序',options.sort],
  ['mode','体验方式',modes],
  ['cat','玩法类型',cats],
  ['ai','AI 玩法',options.ai],
  ['genre','细分玩法',options.genre],
  ['kind','AI 参与',kinds],
  ['topic','赛事与作品集',topics.filter(t=>!socialFilters.includes(t)&&(!eventTab()||eventFor(t)))]
 ].filter(([k])=>!(state.tab==='网页试玩'&&k==='mode'));
 const rows=fields.map(([key,title,values])=>'<label>'+title+'<select name="'+key+'">'+values.map(value=>
  '<option value="'+esc(value)+'">'+esc(key==='sort'?sortNames[value]:label(value))+'</option>'
 ).join('')+'</select></label>').join('');
 const media=socialFilters.map(t=>'<label><input type="checkbox" name="media" value="'+t+'">'+label(t)+'</label>').join('');
 panel('筛选与排序','<div class="filterForm">'+rows+'<fieldset><legend>资料入口 <small>可多选</small></legend>'+media+'</fieldset></div>',null,
  '<div class="entry"><button class="outline" id="clearAll">重置</button><button class="primary" id="apply"></button></div>');
 const form=dlg.querySelector('.filterForm');
 function refresh(){
  for(const el of form.querySelectorAll('select'))el.value=draft[el.name];
  for(const el of form.querySelectorAll('input'))el.checked=mediaSet(draft).includes(el.value);
  $('#apply').textContent='查看 '+selectList(draft).length+' 款游戏';
 }
 form.onchange=({target:t})=>{
  if(t.name==='media')toggleMedia(draft,t.value);
  else draft[t.name]=t.value;
  refresh();
 };
 $('#clearAll').onclick=()=>{
  for(const [k] of fields)draft[k]=defaults[k];
  if(eventTab())draft.topic=state.topic;
  draft.media='';
  refresh();
 };
 $('#apply').onclick=()=>{state=draft;dismiss();update();revealChoice()};
 refresh();
}
function fromLocation(){
 const back=!!openId,oldShown=shown;
 readUrl();openId='';if(dlg.open)dlg.close();shown=back?oldShown:16;document.title='walking游戏站 · AI 游戏图鉴';render();revealChoice();
 const id=new URLSearchParams(location.search).get('game');if(find(id))detail(id,false);
 else if(back&&previousFocus?.dataset?.game)document.querySelector('[data-game="'+previousFocus.dataset.game+'"]')?.focus({preventScroll:true});
}
function revealChoice(){for(const sel of ['#cats','.subtopics']){
 const el=$(sel+' .on');
 if(el && el.parentElement.scrollWidth>el.parentElement.clientWidth)el.parentElement.scrollLeft=el.offsetLeft-15;
}}
$('#q').oninput=e=>{state.q=e.target.value;update()};
$('#home').onclick=e=>{e.preventDefault();resetNav('游戏库')};
$('#saved').onclick=()=>resetNav(state.tab==='我的收藏'?'游戏库':'我的收藏');
function setTheme(day){
 document.documentElement.dataset.theme=day?'day':'night';
 $('meta[name="theme-color"]').content=day?'#ffffff':'#15121f';
 const text=day?'切换深色':'切换浅色';
 const btn=$('#theme');
 btn.title=text;btn.setAttribute('aria-label',text+'模式');btn.innerHTML=icon(day?'moon':'sun')+text+'模式';
}
setTheme(document.documentElement.dataset.theme==='day');
$('#theme').onclick=()=>{
 setTheme(document.documentElement.dataset.theme!=='day');
 try{localStorage.setItem('walking-appearance',document.documentElement.dataset.theme)}catch{}
};
const moreMenu=$('#options');
function closeMenu(){
 moreMenu.open=false;
 moreMenu.querySelector('summary').focus({preventScroll:true});
}
document.addEventListener('click',e=>{
 if(!moreMenu.open)return;
 if(e.target.closest('.optionsList button'))closeMenu();
 else if(!moreMenu.contains(e.target))moreMenu.open=false;
},true);
document.addEventListener('focusin',e=>{if(!moreMenu.contains(e.target))moreMenu.open=false});
moreMenu.onkeydown=e=>{if(e.key==='Escape')closeMenu()};
$('#about').onclick=about;$('#filter').onclick=filters;
$('#random').onclick=()=>{
 const pool=matches.filter(x=>x.play&&x.channel!=='测试申请');
 if(!pool.length)return announce('当前结果没有直接体验入口，请调整筛选');
 detail(pool[Math.floor(Math.random()*pool.length)].id);
};
document.addEventListener('click',async e=>{
 const menu=dlg.querySelector('.copyChoice[open]');
 if(menu&&!menu.contains(e.target))menu.open=false;
 let b=e.target.closest('button,a,article');if(!b)return;let d=b.dataset;
 if(d.tab)resetNav(d.tab);
 if(d.event)resetNav('赛事专题',d.event);
 if('reset' in d){state={...defaults,tab:state.tab,q:state.q,topic:eventTab()?state.topic:defaults.topic};update()}
 if(d.choice){
  if(d.choice==='media')toggleMedia(state,d.value);
  else state[d.choice]=d.value;
  update();
 }
 if(d.clear){state[d.clear]=defaults[d.clear];update();revealChoice()}
 if(d.save)save(d.save,b);
 if(d.id||d.game){
  if(e.metaKey||e.ctrlKey||e.shiftKey)return;
  e.preventDefault();detail(d.id||d.game);
 }
 if('more' in d){shown+=16;renderCards()}
 if('close' in d)dismiss();
 if(d.videos){
  const expanded=b.getAttribute('aria-expanded')!=='true';
  b.setAttribute('aria-expanded',String(expanded));
  b.textContent=expanded?'收起':d.videos;
  b.closest('.videos').classList.toggle('expanded',expanded);
 }
 if(d.copy){
  if(menu){menu.open=false;menu.querySelector('summary').focus({preventScroll:true})}
  const url=d.copy==='play'?find(openId).play:location.protocol==='file:'?'https://wa1king.github.io/youguang-island/?game='+openId:makeUrl(openId);
  try{await navigator.clipboard.writeText(url);announce(d.copy==='play'?'外部链接已复制':'介绍页链接已复制')}
  catch{let input=$('#copyurl');input.hidden=false;input.value=url;input.focus();input.select();announce('请长按或按 Ctrl+C 复制')}
 }
});
dlg.addEventListener('cancel',e=>{
 e.preventDefault();
 const menu=dlg.querySelector('.copyChoice[open]');
 if(menu){menu.open=false;menu.querySelector('summary').focus();return}
 dismiss();
});
dlg.addEventListener('focusin',e=>{
 const menu=dlg.querySelector('.copyChoice[open]');
 if(menu&&!menu.contains(e.target))menu.open=false;
});
dlg.addEventListener('close',()=>{const n=$('#toast');if(dlg.contains(n)){document.body.append(n);n.textContent=''}if(!openId)document.title='walking游戏站 · AI 游戏图鉴'});
dlg.onclick=e=>{if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)dismiss()}};
window.addEventListener('popstate',fromLocation);
document.onkeydown=e=>{if(e.key==='/'&&!dlg.open&&document.activeElement!==$('#q')){e.preventDefault();$('#q').focus()}};
html('#mag',icon('search'));html('#random',icon('dice')+'随机玩');html('#about',icon('info')+'关于本站');
fromLocation();
