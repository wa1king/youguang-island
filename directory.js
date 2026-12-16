'use strict';
// 专题引用相同的公开来源。旧版 ?topic=腾讯决赛 指向 2026 年。
const tx26='https://gameinstitute.qq.com/awards2026',tx25='https://gameinstitute.qq.com/awards2025';
const results26=[['赛事官网',tx26],['决赛公告','https://mp.weixin.qq.com/s/htQDffbqc5-jRjDinEY37Q'],['赛后报道','https://www.geekpark.net/news/374686']];
const results25=[['赛事官网',tx25],['入围公告','https://mp.weixin.qq.com/s/Pzniq47eNR0rM2ruQfs47Q'],['获奖公告','https://mp.weixin.qq.com/s/HW69yIKRvXk2r6hLp6MdXQ']];
const space='https://space.playkit.ai/games',lab='https://agentlandlab.com/',pod='https://www.xiaoyuzhoufm.com/';
const collections=[['作品库',space],['第 5 期',space+'?agentland_collection=vol5'],['第 6 期',space+'?agentland_collection=vol6']];
const shURL='https://mp.weixin.qq.com/s/Rih6zRBIbcH0GpCYI9a1NA',jamURL='https://itch.io/jam/tryll-engine/entries';
const eventsData={
 '腾讯 2026':{title:'腾讯游戏创作大赛 · AI 游戏赛道',topics:['腾讯决赛','腾讯获奖','腾讯参赛自述'],links:results26,
 desc:'360 份投稿中，已收录公开决赛名单的 25 款。8 款获奖作品按游戏去重。',self:'《人格牌》作者在视频中提及参赛，未注明赛道，单独列出。'},
 '腾讯 2025':{title:'腾讯游戏创作大赛 · AI 创作赛道',topics:['腾讯 2025 决赛','腾讯 2025 获奖'],links:results25,
 desc:'首届 AI 创作赛道共有 80 款投稿，收录决赛 10 款。其中 5 款获奖，《诡秘推理》获两项奖。'},
 '上海 2026':{title:'第四届上海国际 AIGC 创新大赛',topics:['上海入围'],links:[['赛事官网','https://aigc.futuremeta.cn/'],['入围公告',shURL]],desc:'收录 AI 游戏赛道的 18 款入围作品。部分仅有名单，实际玩法待核。'},
 Agentland:{title:'Agentland · Fortnight 作品集',topics:['Agentland','Vol.5','Vol.6'],links:collections,desc:'按创作期次浏览实验原型。全部作品也包含未标明期次的项目。'},
 'Tryll Jam':{title:'Tryll AI Companion Jam',topics:['Tryll Jam'],links:[['参赛作品',jamURL]],desc:'围绕 AI 同伴创作的游戏原型。安装前请确认本地模型和设备要求。'}
};
const topicNames={'腾讯决赛':'腾讯 2026 决赛','腾讯获奖':'腾讯 2026 获奖','腾讯参赛自述':'腾讯 2026 参赛自述','上海入围':'上海 2026 入围','Vol.5':'Agentland 第 5 期','Vol.6':'Agentland 第 6 期','B站视频':'B 站视频','B站主页':'B 站主页'};
const shelves=['推荐','机构与社区','赛事与作品库','访谈与观察','游戏与团队官网'];
// 分类、标题、阅读提示、出处、站内联动
const directory=[
 [1,'铼三实验室 · Re³ Lab','关注早期游戏团队的孵化与投资。可从孵化流程了解一个创意如何走到可玩样片。',[['实验室官网','https://www.re3lab.com/index.html'],['405 游局专访','https://podcasts.apple.com/us/podcast/id1823866201?i=1000733890696']]],
 [1,'405 游局','跟着制作人和研究者的访谈，了解 AI 游戏设计、开发与团队选择。',[['小宇宙主页',pod+'podcast/682b082a7a18085b07730038'],['2026 年度关键词',pod+'episode/696cfb84109824f9e12e587b']]],
 [1,'Agentland 实验室','从实验室的作品和活动认识 AI 智能体，再去 Space 找学生作品和可玩原型。',[['实验室官网',lab],['小红书主页','https://www.xiaohongshu.com/user/profile/65d9e729000000000503293c']], 'Agentland'],
 [2,'腾讯游戏创作大赛 · 2026','查 AI 原生玩法、智能 NPC 与沙盒叙事获奖作品，另列作者自述参赛项目。',results26,'腾讯决赛'],
 [2,'腾讯游戏创作大赛 · 2025','首届 AI 创作赛道。可对照官方决赛名单和获奖公告查找作品。',results25,'腾讯 2025 决赛'],
 [2,'Agentland Space','按 Fortnight 期次逛作品库。部分原型提供免下载试玩，部分需要下载。',collections,'Agentland'],
 [2,'上海国际 AIGC 创新大赛','第四届 AI 游戏赛道入围作品公示，可用于核对参赛名和入围状态。',[['赛事官网','https://aigc.futuremeta.cn/'],['入围公告',shURL]],'上海入围'],
 [2,'Tryll AI Companion Jam','从同伴协作、语音指令到本地推理，浏览 itch.io 上的参赛项目。',[['Jam 主页','https://itch.io/jam/tryll-engine'],['参赛名单',jamURL]],'Tryll Jam'],
 [1,'腾讯游戏学堂','AI 游戏专区收录开发工具和教学内容，可按语音、角色交互等方向了解开发方式。',[['AI 游戏专区','https://gameinstitute.qq.com/ai'],['游戏学堂','https://gameinstitute.qq.com/']]],
 [3,'405 游局 × 铼三实验室','第 19 期访谈。沈黎谈怎样判断创意、选择团队和孵化游戏。',[['听访谈','https://podcasts.apple.com/us/podcast/id1823866201?i=1000733890696']]],
 [3,'从第一款 AI 游戏开始','405 游局第 32 期对话《青椒模拟器》主创，回顾第一次用 AI 做游戏的实践。',[['小宇宙收听',pod+'episode/6978e2b93cf2b0c01cebda69']]],
 [3,'AI 互动娱乐季度观察','405 游局 2026 年第三季度回顾，讨论 Astra、AI 陪伴和应用分化。',[['小宇宙收听',pod+'episode/6ac5ee37195d838e2aee1eb2']]],
 [3,'AI 原生游戏的玩法变了什么','行业圆桌从教学、叙事和角色互动出发，讨论如何把模型能力变成游戏规则。',[['阅读圆桌','https://cloud.tencent.com/developer/article/2710199']]],
 [3,'清华深圳国际研究生院 · IMDT 毕业展','2026 年毕业展里可以找到《像素梦工厂》和《我的恋综超失控！》的后续展示。',[['院校报道','https://www.sigs.tsinghua.edu.cn/2026/0519/c7687a290906/page.htm']]],
 [3,'腾讯 2025 · 创作者现场','从《出师表》到《1001夜》，了解团队如何控制生成成本、降低输入门槛。',[['现场报道','https://www.sohu.com/a/954490343_628730']],'腾讯 2025 决赛']
];
const aiFacets='自由对话 自主角色 生成技能 语音互动 动态剧情 规则变化 记忆养成 指令协作 语义判定 图像创作 内容生成 社交推演 机制待核'.split(' ');
const genres=[...new Set(games.flatMap(g=>g.facets))].filter(t=>!aiFacets.includes(t));
const socialFilters=['B站视频','B站主页','小红书主页','官网'];
const sourceTitles=Object.fromEntries([['2025 腾讯决赛公告',results25[1][1]],['2025 腾讯获奖公告',results25[2][1]],...results26.slice(1),['参赛列表',jamURL],['入围公告',shURL]].map(([s,u])=>[u,s]));
const eventFor=t=>Object.keys(eventsData).find(k=>eventsData[k].topics.includes(t));
const label=t=>topicNames[t]||t;
const profile=(x,n)=>x.acc.find(([t])=>t.startsWith(n))?.[1];
const searchFor=(x,bili)=> (bili?'https://search.bilibili.com/all?keyword=':'https://www.xiaohongshu.com/search_result?keyword=')+encodeURIComponent(x.n+' 游戏');
const hasMedia=(x,m)=>m==='B站视频'?x.vid.length>0:m==='官网'?!!x.home:m==='B站主页'?!!profile(x,'B站'):m==='小红书主页'?!!profile(x,'小红书'):false;
const resources=directory.concat(games.filter(g=>g.home).map(g=>[4,g.n,[g.dev,g.homeType].filter(Boolean).join(' · '),[[new URL(g.home).hostname.replace(/^www\./,''),g.home]],'',g.id]));
