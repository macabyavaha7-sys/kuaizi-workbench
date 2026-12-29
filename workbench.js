const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const res={
  "p4_35": "assets/case-02.webp",
  "p4_25": "assets/case-03.webp",
  "p4_31": "assets/case-04.webp",
  "kl4_4": "assets/case-05.webp",
  "kl4_5": "assets/case-06.webp",
  "kl4_2": "assets/case-07.webp",
  "kl4_3": "assets/case-08.webp",
  "p4_5": "assets/case-09.webp",
  "jim4_53": "assets/case-10.webp",
  "jim4_43": "assets/case-11.webp",
  "jim4_55": "assets/case-12.webp",
  "lv4_1": "assets/case-13.webp",
  "lv4_2": "assets/case-14.webp",
  "jim4_18": "assets/case-15.webp",
  "lv4_7": "assets/case-16.webp",
  "lv4_6": "assets/case-17.webp",
  "hi": "assets/studios.webp",
  "11": "assets/demo-19.webp",
  "14": "assets/demo-20.webp",
  "22": "assets/demo-21.webp",
  "7": "assets/demo-22.webp",
  "41": "assets/demo-23.webp",
  "50": "assets/demo-24.webp",
  "60": "assets/demo-25.webp",
  "29": "assets/demo-26.webp",
  "27": "assets/demo-27.webp",
  "70": "assets/demo-28.webp",
  "75": "assets/demo-29.webp",
  "92": "assets/demo-30.webp",
  "129": "assets/demo-31.webp",
  "124": "assets/demo-32.webp",
  "132": "assets/demo-33.webp",
  "97": "assets/demo-34.webp",
  "117": "assets/demo-35.webp",
  "119": "assets/demo-36.webp",
  "8": "assets/demo-37.webp",
  "15": "assets/demo-38.webp",
  "16": "assets/demo-39.webp",
  "18": "assets/demo-40.webp",
  "23": "assets/demo-41.webp",
  "24": "assets/demo-42.webp",
  "6": "assets/demo-43.webp",
  "47": "assets/demo-44.webp",
  "48": "assets/demo-45.webp",
  "30": "assets/demo-46.webp",
  "31": "assets/demo-47.webp",
  "65": "assets/demo-48.webp",
  "72": "assets/demo-49.webp",
  "91": "assets/demo-50.webp",
  "76": "assets/demo-51.webp",
  "77": "assets/demo-52.webp",
  "78": "assets/demo-53.webp",
  "84": "assets/demo-54.webp",
  "87": "assets/demo-55.webp",
  "25": "assets/demo-56.webp",
  "62": "assets/demo-57.webp",
  "57": "assets/demo-58.webp",
  "96": "assets/demo-59.webp",
  "130": "assets/demo-60.webp",
  "133": "assets/demo-61.webp",
  "134": "assets/demo-62.webp",
  "118": "assets/demo-63.webp",
  "173": "assets/demo-64.webp",
  "176": "assets/demo-65.webp",
  "116": "assets/demo-66.webp",
  "120": "assets/demo-67.webp",
  "126": "assets/demo-68.webp",
  "127": "assets/demo-69.webp",
  "128": "assets/demo-70.webp",
  "114": "assets/partner-seats.webp",
  "201": "assets/international-73.webp",
  "202": "assets/international-74.webp",
  "203": "assets/international-75.webp"
};
const pages=['home','daily','make','send','quality','assets','cost','device','cloud','rig','sites13'];
const nav=['总图','批量日更','单次制作 50 条影片','矩阵账号管理','高质量创作','共享资产库','商业画布月费','本地设备要求','即梦生成预算','本地采购预算','两地采购'];
const seq=['01','02','02A','02B','03','04','04A','04B','05','06','07'];
pages.forEach((id,i)=>{
 let left=i>5?'<a href="#assets">返回资产库 ↑</a>':i?'<a href="#home">返回总图</a>':'<span>点击圆球　/　向下滚动</span>';
 if(id==='send')left='<button data-g="3" data-row="1">扫码领取后自发 ↗</button>';
 if(id==='sites13')left='<a href="#rig">本地采购预算 ↑</a>';
 if(id==='rig')left='<a href="#cloud">即梦生成预算 ↑</a>';
 if(id==='make')left='<a href="#daily">返回批量日更 ↑</a>';
 const next=i<pages.length-1?'<a href="#'+pages[i+1]+'">'+nav[i+1]+'　↓</a>':'<a href="#home">返回总图 ↑</a>';
 const index=pages.map((x,j)=>'<a href="#'+x+'" title="'+nav[j]+'" aria-label="'+nav[j]+'" '+(i===j?'aria-current="page"':'')+'>'+seq[j]+'</a>').join('');
 $('#'+id+' .stage').insertAdjacentHTML('beforeend','<footer>'+left+'<nav class="index" aria-label="页码">'+index+'</nav>'+next+'</footer>');
})
const skills=[
['编导','关键词搜爆款 · 拆解分镜','二次创作 · 重排脚本','产品卖点、目标人群、搜索词或抖音链接。',
'用关键词找同类热门视频，拆出开头、分段时间、画面和台词。保留可借鉴的叙事结构，改写开头、单句或全文，再按产品卖点重新排镜头。',
'多版原创脚本、每段时长、台词与镜头需求。','参考结构，避免照搬素材和文案。解析与部分 AI 操作可能扣积分，规则和金额待核。',
[[11,'03:45','关键词搜索'],[14,'04:30','分镜与台词'],[22,'05:24','改写候选'],[7,'02:15','链接入口']]],
['素材匹配','逐句选画面 · 匹配人声','配乐选择 · 节奏对齐','分镜脚本、云盘实拍或生成素材、已授权音色与配乐。',
'按每句台词挑选对应的产品镜头，缺少的画面单独补拍或生成。按角色选声线并配音，按时长和情绪选背景音乐（BGM）。',
'每一段对应画面、人声、音乐和时长的素材清单。','核对产品外观、音画同步、音色授权及音乐使用范围。配乐是否可商用需逐项确认。',
[[41,'08:00','台词与镜头'],[50,'09:00','音画匹配'],[60,'10:03','BGM 曲库'],[29,'06:03','云盘素材'],[27,'05:51','配音结果']]],
['批量合成','组合画面 · 人声 · 配乐','多版混剪 · 单条精修','已匹配的分镜、配音、配乐，以及允许替换的镜头。',
'固定品牌信息，把开头、展示镜头和结尾按规则组合，批量预览不同版本。需要调整时，单独打开一条视频，在时间线上精修。',
'待审样片与确认过的成片版本。可复用的组合规则留作模板。','时间线展示的是单条精修。合成确认窗口不能证明已完成批量导出，速度、质量和成功率均待实测。',
[[70,'12:15','混剪组合'],[75,'12:51','单条时间线'],[92,'17:00','合成确认']]],
['批量分发','自营矩阵 · 平台 KOC','一键发布 · 扫码领取','审核通过的成片、发布文案与账号授权清单。',
'自营账号按国内和海外分开管理，平台 KOC 作为外部代发补充。按渠道、产品和权限匹配版本。具备发布授权时尝试一键分发，需本人操作时打包二维码，由持有人领取并发布。',
'按账号记录待发布、已领取、已发布或失败等状态，实际结果以平台回执为准。','两套自营团队是管理设想。第三方席位不能证明已签约或已授权。一键发布须核实接口、审核与平台规则，领取不代表发布成功。',
[[129,'38:15','分发渠道'],[124,'31:45','匹配账号'],[132,'39:30','扫码领取'],[97,'17:53','账号授权'],[117,'31:06','风险提示'],[119,'31:18','分发模式']]]
];
$('.skills').innerHTML=skills.map(([title,l1,l2,...other],i)=>{
let pics=other.at(-1);return '<button class="skill" data-open="'+i+'"><span class="k">SKILL　0'+(i+1)+'</span><b class="big">'+title+'</b><span class="desc">'+l1+'<br>'+l2+'</span><span class="stack">'+[2,1,0].map(j=>'<img decoding="async" alt="" src="'+res[pics[j][0]]+'">').join('')+'</span><span class="action">查看步骤与截图　↗</span></button>'}).join('')
const items=[
['品牌与产品','产品图 · 展示视频','M4 10 16 4l12 6-12 6z M4 10v13l12 6 12-6V10M16 16v13M10 7l12 6v6'],
['数字人','角色 · 形象 · 动作','M10 10a6 6 0 1 0 12 0 6 6 0 0 0-12 0M5 28c1-13 21-13 22 0'],
['音色','授权克隆 · 旁白','M4 14v4m4-9v14m4-19v24m4-17v10m4-14v18m4-14v10m4-7v4'],
['配乐曲库','原创音乐 · 授权曲目','M12 23V8l15-4v15M12 12l15-4M12 23a4 3.5 0 1 1-8 0 4 3.5 0 0 1 8 0M27 19a4 3.5 0 1 1-8 0 4 3.5 0 0 1 8 0'],
['动效','转场 · 字幕 · 测评界面','M14 5q1 12 12 13-11 1-12 12Q13 19 2 18 13 17 14 5ZM25 2v9M20.5 6.5h9'],
['工作流模板','种草 · 测评 · 广告分镜','M3 5h10v8H3zM19 19h10v8H19zM13 9h7q4 0 4 4v6M19 23H12q-4 0-4-4v-2']
];
$('.assets').innerHTML=items.map(([t,s,p])=>'<div class="item"><i class="token"><svg viewBox="0 0 32 32"><path d="'+p+'"/></svg></i><b>'+t+'</b>'+s+'</div>').join('')

const source={
lib:'https://www.libtv.com/',libfeatures:'https://www.libtv.com/feature-updates',plugin:'https://www.libtv.com/plugin',
tap:'https://docs.tapnow.ai/en/docs/canvas/use-library-and-templates',
lov:'https://www.lovart.ai/docs/edit-your-design/basic-ai-editing',
jim:'https://jimeng.jianying.com/tutorials/canvas-manual',
kl:'https://lab.klingai.com/global',hi:'https://higgsfield.ai/creator-hub/help-center/tools/which-higgsfield-tool-should-i-use',
mcp:'https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro',
sd:'https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh',
kling:'https://help.aliyun.com/zh/model-studio/kling-video-generation-api-reference/',
wan:'https://help.aliyun.com/zh/model-studio/wan3-video-generation-api-reference',
mini:'https://platform.minimax.io/docs/api-reference/api-overview',
gpt:'https://developers.openai.com/api/docs/models/all',banana:'https://ai.google.dev/gemini-api/docs/image-generation',
mid:'https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version',
midvid:'https://docs.midjourney.com/hc/en-us/articles/37460773864589-Video',
midrule:'https://docs.midjourney.com/hc/en-us/articles/32013696484109-Community-Guidelines',
w22:'https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B',ltx:'https://huggingface.co/Lightricks/LTX-2.5',
h3:'https://huggingface.co/MiniMaxAI/MiniMax-H3',mus:'https://huggingface.co/MiniMaxAI/MiniMax-Music3',
tts:'https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base',ace:'https://github.com/ACE-Music/ACE-Step-1.5',qi:'https://github.com/QwenLM/Qwen-Image'
};
function a(key,txt,extra=''){return '<a target="_blank" rel="noopener noreferrer" href="'+source[key]+extra+'">'+txt+' ↗</a>'}
Object.assign(source,{
 studios:"https://higgsfield.ai/",ads:"https://tapnow.ai/create/ads",store:"https://tapnow.ai/create/ecommerce",templates:"https://app.tapnow.ai/home/workflow",tapHome:"https://tapnow.ai/",
 beauty:"https://www.lovart.ai/features/product-packaging-design",brand:"https://www.lovart.ai/news/brand-design-tools",
 jimGuide:"https://jimeng.jianying.com/tutorials/agent-guide",kHome:"https://lab.klingai.com/"});
const cases=[
{who:"导演 · 广告制片",name:"Higgsfield",tasks:"电影 · 动画 · 短剧 · 广告",
 src:"工作室分类",link:"studios",more:"点击封面展开工作室，点播放图标直接看样片。样片按需从官网加载，归原权利人所有。平台演示仅供了解项目形式，实际交付能力需用自己的产品验证。",use:"面膜 TVC，先定广告风格，再试一组人物与产品镜头。",
 pics:[["hi","电影","Cinema Studio",42,288],["hi","动画","Anime Studio",429,288],["hi","短剧","Short Drama",816,288],["hi","广告","Ads Studio",42,600]]},
{who:"编剧 · 短剧团队",name:"LibTV",tasks:"系列短剧 · 动画 · 创意广告",
 src:"创作者精选",link:"lib",more:"作品分别由茶壶方方OwO、少说因为、超然wei、三两不睡了发布。样本来自首页创作精选，作品题材由标题和内容归纳。",use:"宠物系列短剧，先用同一组角色试做相邻两集，检查形象和剧情能否衔接。",
 pics:[["p4_5","系列剧","龙西米的100道菜"],["p4_25","剧情短片","须臾"],["p4_35","国风动画","斗天"],["p4_31","文具广告","我简单讲两点"]]},
{who:"广告导演 · 分镜师",name:"可灵",tasks:"故事分镜 · 多视角 · 产品广告",
 src:"首页项目分类",link:"kHome",more:"首页将故事分镜、多视角分镜、电商素材、营销视频和海报设计并列。遇到同一产品需要多种景别或多个拍摄角度时，可以先看分镜案例。",use:"护肤精华广告，先排人物动作、瓶身特写和使用场景的镜头顺序。",
 pics:[["kl4_2","故事分镜","武侠叙事"],["kl4_3","多视角分镜","人物对戏"],["kl4_4","电商素材","服饰展示"],["kl4_5","营销视频","精华产品"]]},
{who:"品牌视觉设计师",name:"Lovart",tasks:"品牌标识 · 系列包装 · 上市海报",
 src:"品牌与包装案例",link:"beauty",more:"品牌设计资料从标识和视觉规范展开，包装专题展示同系列标签、产品陈列和新品推广图。适合对照一个品牌在不同物料中的一致性。",use:"洗护新品，把瓶身标签、系列包装和首发海报统一成一套视觉。",
 pics:[["lv4_6","系列包装","香氛套装"],["lv4_1","产品陈列","瓶身展示"],["lv4_2","餐饮海报","促销主视觉"],["lv4_7","新品推广","汽车棚拍"]]},
{who:"电商设计 · 内容运营",name:"即梦",tasks:"商品套图 · 促销海报 · 社媒种草",
 src:"官方场景案例",link:"jimGuide",more:"官方技能示例包括电商套图、创意海报及品牌设计。这里选商品主图、生活场景、促销海报和户外宣传四种呈现方式，方便与日常上新任务对照。",use:"防晒新品，把商品白底图、上脸体验图与大促海报放在一起评审。",
 pics:[["jim4_18","商品主图","耳机"],["jim4_43","使用场景","防晒"],["jim4_53","大促海报","手机"],["jim4_55","户外宣传","运动相机"]]},
{who:"投放 · 营销团队",name:"TapNow",tasks:"广告改版 · 多尺寸 · 本地化",
 src:"广告项目分类",link:"ads",more:"官网另列电商、社媒、影视、品牌设计、3D 与游戏。广告项目进一步细分到开头、标题、版式和语言。这里按公开项目名称排版，未使用平台操作截图。",use:"智能设备推广，固定产品演示段，只换开头和标题，比较不同版本。",
 pics:[["","开头测试","Hook Multiplier","同一条广告，换开场片段"],["","标题测试","Headline Multiplier","保留主视觉，换广告标题"],["","尺寸适配","Ad Resizer","方图、竖版与横幅"],["","多语言投放","Ad Localizer","按市场调整文案与排版"]]}
];
const panel=$('#panel'),light=$('#light');
const icon14='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.5Q6 2.8 7.7 3.6L21 11.1Q22.4 12 21 12.9L7.7 20.4Q6 21.2 6 19.5Z"/></svg>';
const site14='https://higgsfield.ai/';
const stations14=[
 ['电影制片厂','Cinema Studio','generate',[
  ['cinedemo2','Zephyr Special','剧情预告'],
  ['cinedemo3','The Cully Hill Boys','人物预告']]],
 ['动画工作室','Anime Studio','anime-studio',[
  ['home2','角色与画风设定','工作室预览','']]],
 ['短剧','Short Drama','short-drama',[
  ['home199','从人物设定到分集制作','工作室预览','']]],
 ['短视频工作室','Shorts Studio','shorts-studio-intro',[
  ['shorts1','竖屏人像与动态字幕','效果预览']]],
 ['广告工作室','Ads Studio','ads-studio',[
  ['adm1','一条广告，多个版本','广告变体','blog/ad-multiplier-ads-studio'],
  ['adrama5','咖啡馆短剧 · 真人版','真人短剧','drama-ads-intro'],
  ['adrama7','咖啡馆短剧 · 毛毡版','毛毡短剧','drama-ads-intro'],
  ['admain23','Bear Proof · 露营故事','动画广告']]],
 ['营销工作室','Marketing Studio','marketing-studio-intro',[
  ['market8','从商品图延展营销素材','商品视觉']]],
 ['音乐卡片','Musical Cards','musical-cards',[]],
 ['编辑室','Editing Room','editing-room',[]],
 ['房产工作室','Property Studio','property-studio',[
  ['realty9','Glass Villa · 玻璃别墅','空间漫游'],
  ['realty2','户型图与立体布局','户型转三维']]],
 ['内容工厂','Content Factory','content-factory',[
  ['home291','同一主题的多种表达','工作室预览','']]],
 ['无面工作室','Faceless Studio','faceless-studio-intro',[
  ['faceless7','热气球与图解动画','知识讲解'],
  ['faceless10','城堡与红宝石','奇幻故事']]]
];
function hfCard14(j,pic,category,desc){
 const i=[0,1,2,4][j],name=stations14[i][0];
 return '<div class="hfCard14"><button class="sample" data-sample="'+j+'" aria-haspopup="dialog" aria-label="'+category+'，展开工作室菜单">'+pic+'<em>'+category+'<span>'+desc+'</span></em></button><button class="hfPlay14" data-play14="'+i+'" aria-haspopup="dialog" title="播放'+name+'样片" aria-label="播放'+name+'样片">'+icon14+'</button></div>';
}
function map14(){
 const host=$('#light .full');
 host.classList.add('origin');
 host.innerHTML='<img decoding="async" alt="Higgsfield 工作室分类" src="'+res.hi+'">';
 host.style.setProperty('--cover14','url("'+res.hi+'")');
 for(const [i,[title,en,path,parts]] of stations14.entries()){
  const active=!!parts.length,el=document.createElement(active?'button':'a');
  let x=[42,429,816,1203][i%4],y=[288,600,912][Math.floor(i/4)];
  el.className='hot14'+(active?'':' link14');
  el.style.cssText='left:'+x/1602*100+'%;top:'+(y-256)/972*100+'%;width:'+346/1602*100+'%;height:'+270/972*100+'%;--bx:'+x/(1602-345)*100+'%;--by:'+y/(1284-267)*100+'%';
  el.setAttribute('aria-label',title+(active?'，播放样片':'，在新窗口打开官网'));
  el.title=active?'播放'+title+'样片':'打开'+title+'官网';
  if(active){el.dataset.play14=i;el.setAttribute('aria-haspopup','dialog')}
  else{el.href=site14+path;el.target='_blank';el.rel='noopener noreferrer'}
  el.innerHTML='<span class="mark14" aria-hidden="true">'+(active?icon14:'↗')+'</span>';
  host.appendChild(el)
 }
 $('#legend').innerHTML='<b>Higgsfield　·　工作室</b><span>▶　播放在线样片　　 ↗　访问官网</span>';
 light.setAttribute('aria-label','Higgsfield 工作室分类与样片');
 light.showModal();light.scrollTop=0;
}
const reelBox14=$('#reel14'),player14=$('#film14'),start14=$('#start14');
let station14=0,pos14=0,src14='',run14=0;
// Third-party previews stay on the original host and load only after a click.
const mediaURLs = {
  "cinedemo2": "https://cdn.higgsfield.ai/card/f60a053b-0878-43c5-9121-d08e2165ad5c.mp4",
  "cinedemo3": "https://cdn.higgsfield.ai/card/86d891a9-a5f1-4aa0-8ca1-4bfb8770e745.mp4",
  "home2": "https://static-public-media.higgsfield.ai/cards/38e411c0-332c-4486-9e51-28ce4bcdffa3.mp4",
  "home199": "https://static-public-media.higgsfield.ai/cards/f6b73b20-17e6-496a-9b85-3033fbf6b219.mp4",
  "shorts1": "https://static.higgsfield.ai/reels-studio-intro/howitworks/item-1.mp4",
  "adm1": "https://cdn.sanity.io/files/s479xw3z/production/eb1f062ea1d7f6f932639790435e8ab5a9222295.mp4",
  "adrama5": "https://static.higgsfield.ai/micro-ads-intro/styles-cafe-live-action.mp4",
  "adrama7": "https://static.higgsfield.ai/micro-ads-intro/styles-cafe-felt.mp4",
  "admain23": "https://static.higgsfield.ai/ads-studio/preset-previews/2c117ce7-8260-4146-a6a3-9730c7d9d3bd.mp4",
  "market8": "https://static.higgsfield.ai/ms-intro/feature-2.mp4",
  "realty9": "https://static.higgsfield.ai/realty-studio/walkthroughs/v1/9/preview.mp4",
  "realty2": "https://static.higgsfield.ai/realty-studio/app-cards/v1/floor-plan-to-3d.mp4",
  "home291": "https://static-public-media.higgsfield.ai/cards/865565e7-e232-45bd-94d2-461150e895d9.mp4",
  "faceless7": "https://static.higgsfield.ai/faceless/landing/feature-4-video.mp4",
  "faceless10": "https://cdn.higgsfield.ai/youtube_faceless_preset_cover/30ea2e7d-076e-4492-8923-7d796e10e0f1.mp4"
};
const meta14={"cinedemo2": [1077, 606, 13.6], "cinedemo3": [1080, 608, 9.8], "home2": [1080, 608, 18.3], "home199": [1080, 608, 19.5], "shorts1": [500, 888, 8.0], "adm1": [1920, 1080, 21.5], "adrama5": [720, 1280, 10.0], "adrama7": [720, 1280, 10.0], "admain23": [480, 854, 8.0], "market8": [720, 720, 20.0], "realty9": [960, 540, 10.0], "realty2": [960, 540, 6.0], "home291": [1080, 608, 13.8], "faceless7": [1200, 676, 30.0], "faceless10": [600, 338, 30.0]};
function dispose14(){
 ++run14;
 player14.pause();player14.removeAttribute('src');player14.load();
 src14='';
}
function play14(i,j=0){
 const [title,en,path,clips]=stations14[i],clip=clips[j];if(!clip)return;
 const [key,label,tab,link=path]=clip, [w,h,d]=meta14[key];
 station14=i;pos14=j;
 dispose14();const myrun=run14;
 $('#r14name').textContent=title;
 $('#r14sub').textContent='Higgsfield　/　'+en;
 $('#r14index').textContent=clips.length>1?(j+1)+'　/　'+clips.length:'';
 $('#r14label').textContent=label;
 $('#r14detail').textContent=w+' × '+h+'　·　'+d+' 秒　·　官网预览';
 $('.source14').href=site14+link;
 const tabs=$('.r14tabs');
 tabs.innerHTML=clips.length>1?clips.map((c,n)=>'<button type="button" data-part14="'+n+'" aria-pressed="'+(n===j)+'">'+c[2]+'</button>').join(''):'';
 reelBox14.classList.toggle('tall14',w<h);
 reelBox14.classList.toggle('square14',w===h);
 player14.setAttribute('aria-label',title+'，'+label);
 player14.muted=true;start14.hidden=true;start14.textContent='播放样片';
 if(!reelBox14.open)reelBox14.showModal();
 reelBox14.scrollTop=0;
 try{
  src14=mediaURLs[key];
  if(!src14)throw new Error('Missing clip URL');
  player14.src=src14;
  player14.play().catch(()=>{if(myrun===run14)start14.hidden=false});
 }catch(e){start14.textContent='重新加载样片';start14.hidden=false}
}
player14.addEventListener('playing',()=>{start14.hidden=true});
player14.addEventListener('ended',()=>{start14.textContent='再看一次';start14.hidden=false});
player14.addEventListener('error',()=>{if(!src14||!reelBox14.open)return;start14.hidden=false;start14.textContent='重新加载样片';$('#r14detail').textContent='当前网络或浏览器无法播放，请重试或查看官网出处'});
start14.onclick=()=>{if(player14.error||!src14){play14(station14,pos14);return}player14.play().catch(()=>{start14.hidden=false})};
document.addEventListener('click',ev=>{
 const hit=ev.target.closest('[data-play14]'),part=ev.target.closest('[data-part14]');
 if(hit)play14(+hit.dataset.play14);
 if(part){play14(station14,+part.dataset.part14);$('.r14tabs [aria-pressed="true"]')?.focus({preventScroll:true})}
 if(ev.target.closest('[data-studios14]'))map14();
});
$('.dismiss14').onclick=()=>reelBox14.close();
reelBox14.addEventListener('click',e=>{if(e.target!==reelBox14)return;let b=reelBox14.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)reelBox14.close()});
reelBox14.addEventListener('close',dispose14);
light.addEventListener('close',()=>{$('#light .full').style.removeProperty('--cover14');light.removeAttribute('aria-label')});
window.addEventListener('pagehide',()=>{if(reelBox14.open)reelBox14.close()});

let current=0;
$('.roles').innerHTML='<div class="col"><span>适用人群</span><span>平台</span><span>代表项目</span></div>'+cases.map((c,i)=>'<button class="choose" data-tab="'+i+'" aria-controls="case"><strong>'+c.who+'</strong><span>'+c.name+'</span><small>'+c.tasks+'</small></button>').join('');
function render(i){
 current=i;
 $$('.choose').forEach((el,n)=>el.setAttribute("aria-pressed",i===n));
 const c=cases[i];
 const media=c.pics.map(([file,category,desc,x,y],j)=>{
 let pic='';
 if(file==='hi')pic='<span class="view hi" style="--x:'+(-x/345*100)+'%;--y:'+(-(y+23)/345*205)+'%"><img alt="'+desc+'" src="'+res[file]+'"></span>';
 else if(file)pic='<span class="view"><img alt="'+desc+'" src="'+res[file]+'"></span>';
 else pic='<span class="view typographic"><b>'+desc+'</b><small>'+x+'</small></span>';
 if(file==='hi')return hfCard14(j,pic,category,desc);
 return '<button class="sample" data-sample="'+j+'">'+pic+'<em>'+category+(file?'<span>'+desc+'</span>':'')+'</em></button>'
 }).join('');
 const f=$('#case');f.classList.remove('fresh');
 f.innerHTML='<div class="caseIntro"><b>'+c.name+'</b>'+(i===0?'<button class="all14" data-studios14 aria-haspopup="dialog">全部工作室　↗</button>':a(c.link,c.src))+'</div><div class="photos">'+media+'</div><div class="use"><i>项目设想</i>'+c.use+'</div>';
 void f.offsetWidth;f.classList.add('fresh')
}
render(0);
function showImage(key,cap){
 const el=$('.full');el.classList.toggle('origin',key==='hi');
 el.innerHTML='<img decoding="async" alt="'+cap+'" src="'+res[key]+'">';$('#legend').textContent=cap;light.showModal()
}
function viewSample(j){
 const c=cases[current], [key,t,d]=c.pics[j];
 if(!key){openInfo('evidence');return}
 if(key==='hi'){map14();return}
 showImage(key,c.name+'　/　'+t+'　·　'+d+(current===1?'　/　'+['茶壶方方OwO','少说因为','超然wei','三两不睡了'][j]:''))
}

function table(rows){return '<div class="rows">'+rows.map(([t,d,k,n])=>'<div><b>'+(k?a(k,t):t)+'</b><span>'+d+(n?'<em>'+n+'</em>':'')+'</span></div>').join('')+'</div>'}
const head=t=>'<h2>'+t+'</h2>',p=t=>'<p>'+t+'</p>',h=t=>'<h3>'+t+'</h3>';
function skill(i){
 let [t,,,inp,process,out,note,pics]=skills[i];
 return head('0'+(i+1)+'　'+t)+h('Skill 设计')+table([['输入',inp],['处理',process],['输出',out]])+h('录屏依据　·　筷子科技国内端')+p(note)+'<div class="gallery">'+pics.map(([num,ts,label])=>{
 const s=String(num).padStart(3,'0')+'　'+ts+'　'+label;
 return '<button data-shot="'+num+'" data-label="'+s+'"><img alt="'+label+'" src="'+res[num]+'">'+s+'　↗</button>'}).join('')+'</div>'
}
const price5=[
["Higgsfield","US$19","Starter","US$375","Ultra · 9,000 积分","美国官网价","美国个人方案。Starter 每月 270 积分，最高档 Ultra 每月 9,000 积分，首月 US$225，之后每月 US$375。区域和账户可能影响报价。","https://higgsfield.ai/pricing.md","Higgsfield 官方月付价目表"],
["LibTV","¥66","标准版","¥2,599","至尊版 · 66,000 积分","第三方续费记录","国内网页创作会员。标准版每月 1,500 积分，最高档按至尊版 66,000 积分计算。第三方记录首期 ¥2,299，续费 ¥2,599。官网当前价格卡未完整加载，订阅前需核对。","https://tiangongkaiwuai.cn/plans/libtv","天工开物 · LibTV 会员记录","https://www.libtv.com/"],
["可灵","¥58","黄金会员","¥1,149","黑金会员","国内版 · 第三方记录","国内版连续包月。2026 年 10 月 13 日会员页记录显示，黄金与黑金的正常续费分别为 ¥58 与 ¥1,149。新客试用、首月、单月购买和应用商店价格另计。","https://tiangongkaiwuai.cn/plans/kling-cn","天工开物 · 可灵国内会员记录","https://klingai.com/app/"],
["Lovart","US$19","Starter","US$199","Ultimate","官网月付续费","在中文定价页切换至月付。Starter 每月 US$19，Ultimate 优惠首月 US$169，之后每月 US$199。团队按席位报价另计。","https://www.lovart.ai/zh/pricing","Lovart 官网 · 月付"],
["即梦","¥69","基础会员","¥4,299","超级会员","官网连续包月","官网连续包月页面显示，基础首月 ¥33、次月 ¥69，超级首月 ¥1,706、次月 ¥4,299。按次月计算持续使用的月成本。","https://jimeng.jianying.com/tools/jimeng-monthly-membership","即梦官网 · 连续包月"],
["TapNow","US$15","Basic","US$1,000","Max · 100,000 Tapies","官网标价 · 续费待核","定价页在年付优惠旁列出的常规月标价。Basic 每月 1,500 Tapies，Max 选 100,000 Tapies。月付活动与实际续费额尚未核实，暂按标价做预算。","https://app.tapnow.ai/pricing","TapNow 官方价目表"]
];
const device5=[];
const hdr5=arr=>'<div class="tier label">'+arr.map(t=>'<span>'+t+'</span>').join('')+'</div>';
const cost5=$('#cost .catalog');
const pair5=(v,t,cl='',label='')=>'<span class="'+cl+'" '+(label?'data-title="'+label+'"':'')+'><strong>'+v+'</strong><small>'+t+'</small></span>';
cost5.innerHTML=hdr5(['商业画布','适用人群','入门档 / 月','最高档 / 月','价格依据'])+price5.map(([name,low,lowLabel,high,highLabel,ref],i)=>{
 const c=cases.find(x=>x.name===name);
 return '<button class="tier" data-detail="cost-'+i+'"><span class="platform">'+name+'</span><span>'+c.who+'</span>'+pair5(low,lowLabel,'','入门 / 月')+pair5(high,highLabel,'high','最高 / 月')+'<span class="note5">'+ref+'</span></button>'
}).join('');
const moreLink5=(url,label)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+label+' ↗</a>';
function details5(code){
 const [which,idx]=code.split('-'),price=which==='cost',d=(price?price5:device5)[+idx],k=price?6:9;
 const rows=price?[['适用人群',cases.find(x=>x.name===d[0]).who],['入门档',d[2]+'　'+d[1]+' / 月'],['最高档',d[4]+'　'+d[3]+' / 月']]:[['运行方式',d[1]+'　·　'+d[8]],['显存',d[2]+'　·　'+d[3]],['系统内存',d[4]+'　·　'+d[5]],['容量匹配示例',d[6]+'　'+d[7]]];
 $('#panel article').innerHTML=head(d[0])+table(rows)+p(d[k])+p(price?'单个个人账号的订阅成本，未含额外积分、税费、团队席位或汇兑成本。':'显卡只按容量举例，需核对驱动与软件兼容性。试机预算为预留值，未验证最低内存。')+'<div class="supplement">'+moreLink5(d[k+1],d[k+2])+(d[k+3]?moreLink5(d[k+3],d[k+4]||'平台官网'):'')+'</div>';
 panel.showModal();panel.scrollTop=0
}


const info={
fees:()=>head('月费口径')+p('取每个平台最低与最高的公开个人付费档，按一个账号连续订阅一个月比较，保留页面币种。矩阵的发布账号数量不能直接换算成创作工具的付费席位。')+p('即梦、Lovart 和 Higgsfield 采用官网续费或常规月费。可灵与 LibTV 引用第三方整理的国内会员价格。TapNow 用官方月标价作暂估，实际续费待核。')+p('点击每个平台可查看单项说明与来源。订阅时需再次核对地区、登录账户、积分消耗和商用条件。')+table(price5.map(row=>[row[0],moreLink5(row[7],row[8])])),
canvas:()=>head('商业画布 · 项目选择')+p('先看要交付的作品，再选适合的画布。人群按公开案例归纳，点击平台可查来源。')+table(cases.map(c=>[c.name,c.who+'　·　'+c.tasks,c.link]))+h('入库规则')+p('保留原始文件、可编辑版本与通过审核的成片，记录来源、使用授权和可替换的部分。')+'<button class="textlink" data-jump>查看项目案例 ↓</button>',
evidence:()=>head(cases[current].name+' · '+cases[current].src)+p(cases[current].more)+p(a(cases[current].link,'查看来源'))+h('六个平台的取样范围')+table([
['Higgsfield','工作室分类来自官网截图。电影和广告等 9 个入口附有官网预告、效果示例或操作演示，联网后可点开预览。音乐卡片和编辑室保留官网入口。每段样片下方均可查出处。','studios'],
['LibTV','创作精选中的系列剧、短片、国风动画与广告。点击封面可查看作品和作者。','lib'],
['可灵','首页故事分镜、多视角分镜、电商素材和营销视频分类封面。','kHome'],
['Lovart','包装专题的产品场景图，另参考'+a('brand','品牌设计专题')+'。','beauty'],
['即梦','官方技能指南中商品套图、创意海报的成品示例。','jimGuide'],
['TapNow','项目名称取自广告专题，另可对照'+a('store','电商专题')+'与'+a('templates','模板分类')+'。未使用界面截图。','ads']
])+p('适用人群是根据上述公开样本做的选型判断。未统计全部模板数量、用户占比或平台效果。右侧项目设想均需用自有产品试做。'),
api:()=>head('自建画布 + 模型 API')+p('拟由自建画布接收素材和参数，向模型发送任务，取回结果后人工筛选入库。以下为公开文档中的候选型号，点名称可核对。国内可用区、账户权限、费用及商用条款需另查。')+
h('视频')+table([
['豆包 Seedance','2.6、2.5 系列。支持参考素材创作、编辑与续写。','sd','按发音将“C站”暂按 Seedance 理解。'],
['可灵 Kling','4.5 Preview、4.0 Flash。可试做文字或图片驱动的视频。','kling','可灵 4.6 未核到发布依据，暂不列入可用版本。'],
['万相 Wan','Wan 3.0。参考图、文字或视频生成，按具体端点确认。','wan','已查到云端接口。不能据此推定有同版可下载权重。'],
['MiniMax 视频','MiniMax-H3、H3-Highspeed、H3-Lite、H3-Max、H3-Max-Turbo。另有 MG、NC 托管版本。','mini']
])+h('图片')+table([
['GPT Image','GPT-Image-2.6、GPT-Image-2.5，各有 Sunburst 和 Flare。','gpt','Image 2.5 / 2.6 暂按 OpenAI 产品理解。'],
['Nano Banana','Gemini Nano Banana 3、2.1、Nano Banana Pro（Gemini 3 Pro Image）。','banana'],
['MiniMax 图片','MiniMax-H3-Image、MiniMax-H3-Image-Highspeed。旧版 image-01 与 image-01-live 需确认存续状态。','mini']
])+h('语音与配乐')+table([
['MiniMax 语音','speech-2.8-hd、speech-2.8-turbo、speech-2.6-hd、speech-2.6-turbo。克隆前须确认本人授权。','mini'],
['MiniMax 音乐','music-3.0。国际站文档注明该付费接口限已有付费用户使用，国内账户资格另核。','mini']
])+h('单独评估')+p(a('mid','Midjourney V9')+' 可作图片创作参考，另有'+a('midvid','图生视频')+'。其'+a('midrule','社区规则')+'限制未经授权的自动化，未按通用公开 API 纳入自建画布。'),
scenes:()=>head('推广场景 · 拟用工作流')+p('以下用自己的产品举例，需先做样片。平台示例只用于理解操作方式。')+table([
['TVC 广告','例如面膜。先画分镜，定人物、场景和光线，多轮试镜头，再剪辑、调色、配音。高端定制可另做实拍、动捕或 3D 白模预演，组合传统后期。'],
['Vlog','例如宠物日常。选角色和音色，固定一天的叙事顺序，插入使用场景与真实反馈。'],
['好物种草','例如洗发产品。以具体需求开场，展示使用步骤与产品细节，分别试口播和数字人版本。'],
['产品测评','例如智能监测设备。规划测试动作、真实数据、界面动效与对比镜头，逐项核对结论。']
])+h('从单片到日更')+p('以 Vlog 为例，固定人物、音色和分镜顺序，把开场、产品和场景设成可替换项。多次试做后，若质量稳定且授权清楚，就把模板存入共享资产库，供批量日更调用。'),
protocol:()=>head('项目、工作流与 MCP')+table([
['项目场景','要交付什么。例如给护肤新品做一支 15 秒广告。'],
['工作流','怎样完成项目。例如从脚本、分镜开始，制作人物与产品镜头，剪辑后交付多个时长的版本。'],
['MCP','AI 应用连接外部工具或数据的一种协议。官网展示工作室和项目分类，无法据此判断其底层是否采用 MCP。','mcp']
])+p('选型可先看同类成品，再核对授权、样片质量、制作成本和交付时间。')
};
function openInfo(id){$('#panel article').innerHTML=info[id]?info[id]():skill(+id);panel.showModal();panel.scrollTop=0}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn)return;
 const d=btn.dataset;
 if(btn.classList.contains('close'))btn.closest('dialog').close();
 else if('detail'in d)details5(d.detail);
 else if('tab'in d)render(+d.tab);
 else if('open'in d)openInfo(d.open);
 else if('shot'in d)showImage(d.shot,d.label);
 else if('sample'in d)viewSample(+d.sample);
 else if('jump'in d){panel.close();location.hash='quality'}
});
[panel,light].forEach(el=>el.addEventListener('click',e=>{if(e.target!==el)return;let b=el.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)el.close()}));
light.onclose=()=>$('.full').replaceChildren();
document.addEventListener('keydown',e=>{
 if(document.querySelector("dialog[open]")||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
 if(matchMedia('(max-aspect-ratio:1/1)').matches&&['ArrowUp','ArrowDown','PageUp','PageDown'].includes(e.key))return;
 let i=$$('section').findIndex(el=>el.getBoundingClientRect().bottom>innerHeight/2),t;
 if(e.key==='Home')t=0;else if(e.key==='End')t=pages.length-1;
 else if(['ArrowDown','PageDown','ArrowRight'].includes(e.key))t=i+1;
 else if(['ArrowUp','PageUp','ArrowLeft'].includes(e.key))t=i-1;
 if(t>=0&&t<pages.length){e.preventDefault();location.hash=pages[t]}
})

;(()=>{
const groups=[
  [
    "SKILL　01",
    "编导",
    [
      11,
      14,
      22
    ],
    [
      [
        "粘贴抖音链接，或用关键词找参考视频",
        [
          7
        ],
        "提供视频链接，或搜索关键词、筛选结果，再选定要解析的视频。"
      ],
      [
        "检索参考视频",
        [
          8,
          11
        ],
        "按品类或产品关键词搜索。筛选参考片后再拆解，不能直接照搬。"
      ],
      [
        "按时间点拆解分镜与台词",
        [
          14,
          16,
          18
        ],
        "对照每一段的时间点、画面描述与台词，提取开场、卖点和结尾结构。"
      ],
      [
        "二次创作，重排成多版脚本与台词",
        [
          22,
          15,
          23,
          24
        ],
        "保留可借鉴的结构，换成自家产品与卖点，试写不同开头和台词，再调整镜头顺序。"
      ]
    ]
  ],
  [
    "SKILL　02",
    "素材库",
    [
      29,
      41,
      48
    ],
    [
      [
        "从云盘批量选取产品图与视频",
        [
          29,
          6,
          30
        ],
        "从已有文件夹中选片，或上传已拍摄、已生成的素材。"
      ],
      [
        "按台词匹配画面，分组排列镜头",
        [
          41,
          31,
          47,
          48
        ],
        "按开场、卖点、结尾排好镜头组。每组可放多段备选画面，供后续混剪。"
      ],
      [
        "素材库只存取，不生产素材",
        [
          30,
          29
        ],
        "素材库负责存储、查找和调用。缺少的镜头需另行实拍或通过生成工具补齐，再放入库中。"
      ]
    ]
  ],
  [
    "SKILL　03",
    "批量合成",
    [
      87,
      70,
      60
    ],
    [
      [
        "台词转旁白、配字幕，对齐产品镜头",
        [
          27,
          25,
          50,
          72,
          78
        ],
        "配音可在脚本阶段先生成。进入混剪后匹配旁白与镜头时长，设置字幕版式。"
      ],
      [
        "从曲库选配乐，搭配转场动效与音效",
        [
          60,
          62,
          65,
          57,
          75,
          76,
          77
        ],
        "录屏可见 BGM 曲库、转场与转场音效设置，滤镜和贴纸出现在单条精修中。未确认有独立的特效库、动效库或自动批量套用功能。"
      ],
      [
        "预览多个组合，勾选后批量合成",
        [
          87,
          70,
          84,
          91,
          92
        ],
        "先看不同版本的镜头和台词，再勾选合成。时间线精修需逐条操作，录屏未展示整批导出完成。"
      ]
    ]
  ],
  [
    "SKILL　04",
    "批量分发",
    [
      118,
      96,
      87
    ],
    [
      [
        "选成片，建发布计划",
        [
          118,
          96,
          134
        ],
        "选定视频和封面，按账号来源走自营或外部代发。图中两条路径按账号归属划分。"
      ],
      [
        "也可扫码领取后自行发布",
        [
          132,
          130,
          133
        ],
        "扫码是派发方式。持有人领取视频后需按设置完成发布，已领取不代表已发布。"
      ]
    ]
  ],
  [
    "矩阵宝",
    "自营矩阵号",
    [
      116,
      119,
      124
    ],
    [
      [
        "授权绑定自有账号，按渠道分组",
        [
          116,
          97
        ],
        "矩阵宝查看账号授权状态。投放分发页另有新增绑定与分组入口，两处界面不能据此认定自动同步。"
      ],
      [
        "匹配账号与视频，设置标题和排期",
        [
          124,
          119,
          120,
          173,
          176
        ],
        "可设置一号一条或一号多条，配置标题和发布时段。实际可用模式取决于平台与账号授权。"
      ],
      [
        "按计划发布，按账号查看状态与数据",
        [
          127,
          126,
          117
        ],
        "可按发布计划、账号和日期查看明细。自动分发可能失败，需核对状态并处理异常。"
      ]
    ]
  ],
  [
    "推你",
    "平台 KOC",
    [
      114,
      129,
      128
    ],
    [
      [
        "查看平台分配的外部代发账号",
        [
          114
        ],
        "推你展示第三方 KOC 席位。公开版已隐去账号与主页链接。席位数不计入公司自营授权账号。"
      ],
      [
        "选择投放渠道，由筷子 KOC 代发",
        [
          129,
          128
        ],
        "创建投放时选择渠道与分发方式。录屏的一键分发提示中区分“我的 KOC”和“筷子 KOC”，这里只讲平台提供的后者。"
      ],
      [
        "一键分发，按计划核对发布结果",
        [
          128,
          96,
          129
        ],
        "录屏展示计划列表和发布成功后的扣费提示。发布结果、账号可用性和实际结算需逐项核实。"
      ]
    ]
  ],
  [
    "国际站",
    "海外矩阵",
    [
      201,
      202,
      203
    ],
    [
      [
        "TikTok",
        [
          201
        ],
        "国际站写明 TikTok 官方 API 对接与多账号运营。截图为公开介绍，未登录海外工作台实测。"
      ],
      [
        "YouTube",
        [
          202
        ],
        "国际站配图出现 YouTube，旧版官方说明也曾列出接口。当前页面正文只明确 TikTok，未确认美区账号能否向 YouTube 批量发布。"
      ],
      [
        "套餐与授权",
        [
          203
        ],
        "进阶版列出 50 个可绑定发布账号、2 个席位。可绑定账号数与单次制作 50 条是两个指标，不能据此推定能同时发布 50 条。美区权限、排期和回传均待验证。"
      ]
    ]
  ]
];
const pics={
  "7": [
    "007　02:15",
    "复刻爆款脚本 · 视频链接与本地上传"
  ],
  "8": [
    "008　02:45",
    "全网爆款搜索 · 关键词输入"
  ],
  "11": [
    "011　03:45",
    "猫粮参考视频 · 结果排序、筛选与预览"
  ],
  "14": [
    "014　04:30",
    "视频解析 · 产品、受众、画面与分镜描述"
  ],
  "15": [
    "015　04:36",
    "仿写脚本 · 产品、卖点与语言设置"
  ],
  "16": [
    "016　04:49",
    "视频解析 · 中段台词与分镜对应"
  ],
  "18": [
    "018　05:00",
    "脚本编辑 · 分组、台词、拍摄参考与视频素材"
  ],
  "22": [
    "022　05:24",
    "台词改写 · 候选文本与批量生成"
  ],
  "23": [
    "023　05:26",
    "改写结果 · 多条台词加入镜头组"
  ],
  "24": [
    "024　05:34",
    "脚本编辑 · 后续镜头组与参考画面"
  ],
  "6": [
    "006　01:45",
    "筷子云盘 · 全部文件与类型筛选"
  ],
  "41": [
    "041　08:00",
    "跑鞋脚本 · 各组台词与实拍素材"
  ],
  "47": [
    "047　08:30",
    "镜头组菜单 · 增行、移动与删除"
  ],
  "48": [
    "048　08:39",
    "混剪工程 · 各组镜头与配音排列"
  ],
  "29": [
    "029　06:03",
    "筷子云盘 · 选择视频素材"
  ],
  "30": [
    "030　06:06",
    "本地上传 · 保存位置与文件选择"
  ],
  "31": [
    "031　06:19",
    "拍摄参考 · 悬停预览分镜"
  ],
  "65": [
    "065　10:45",
    "BGM 参数 · 音量、速度与起始位置"
  ],
  "70": [
    "070　12:15",
    "剪辑组合 · 镜头编号、台词与分页"
  ],
  "72": [
    "072　12:30",
    "新建视频版式 · 字幕样式与画布"
  ],
  "91": [
    "091　16:45",
    "批量选择 · 已选两条视频"
  ],
  "75": [
    "075　12:51",
    "单条精修 · 媒体库、多轨时间线与预览"
  ],
  "76": [
    "076　12:52",
    "单条精修 · 滤镜面板"
  ],
  "77": [
    "077　13:00",
    "单条精修 · 贴纸素材面板"
  ],
  "78": [
    "078　13:30",
    "字幕编辑 · 文字、字体与对齐设置"
  ],
  "92": [
    "092　17:00",
    "合成确认 · 数量、保存位置与 KP 单价"
  ],
  "50": [
    "050　09:00",
    "分组设置 · 音画时长匹配方式"
  ],
  "84": [
    "084　15:15",
    "切换组合 · 不同开场与文案"
  ],
  "87": [
    "087　16:15",
    "合成预览 · 竖屏候选、筛选和审核状态"
  ],
  "25": [
    "025　05:44",
    "文本生成语音 · 音色分类与选择"
  ],
  "27": [
    "027　05:51",
    "配音结果 · 波形、时长与批量操作"
  ],
  "60": [
    "060　10:03",
    "BGM 曲库 · 分类与曲目卡片"
  ],
  "62": [
    "062　10:09",
    "BGM 曲库 · 批量选曲与确认"
  ],
  "57": [
    "057　09:45",
    "复制当前设置 · 选择参数和目标分组"
  ],
  "96": [
    "096　17:45",
    "投放分发 · 计划列表与创建投放"
  ],
  "130": [
    "130　38:36",
    "创建投放 · 扫码派发无需登录"
  ],
  "132": [
    "132　39:30",
    "扫码派发 · 领取有效期与超时回收"
  ],
  "133": [
    "133　39:36",
    "扫码派发 · 位置匹配、扫码即发布和预览"
  ],
  "134": [
    "134　39:48",
    "派发计划 · 添加视频与素材来源"
  ],
  "118": [
    "118　31:15",
    "发布视频 · 添加素材与上传入口"
  ],
  "97": [
    "097　17:53",
    "授权管理 · 按平台查看账号与新增授权"
  ],
  "173": [
    "173　51:30",
    "发布标题 · 多条标题输入框"
  ],
  "176": [
    "176　52:45",
    "发布计划 · 账号、位置与发布时间设置"
  ],
  "116": [
    "116　24:00",
    "矩阵宝首页 · 授权账号、发布数据与互动"
  ],
  "117": [
    "117　31:06",
    "发布前提示 · 自动分发风险"
  ],
  "119": [
    "119　31:18",
    "发布模式 · 三种分发路径与平台选择"
  ],
  "120": [
    "120　31:24",
    "抖音发布 · 标题、话题和账号"
  ],
  "124": [
    "124　31:45",
    "发布设置 · 匹配方式、分发规则和时间"
  ],
  "126": [
    "126　33:00",
    "数据明细 · 视频指标与导出操作"
  ],
  "127": [
    "127　33:15",
    "数据中心 · 平台、计划、日期与账号筛选"
  ],
  "128": [
    "128　37:48",
    "投放分发 · 授权状态与计划筛选"
  ],
  "129": [
    "129　38:15",
    "创建投放 · 一键分发与 KOC 扣费"
  ],
  "114": [
    "114　22:30",
    "推你 · 已分配 KOC 席位与账号卡片"
  ],
  "201": [
    "官网公开资料",
    "TikTok 多账号运营"
  ],
  "202": [
    "官网公开资料",
    "多平台分发示意"
  ],
  "203": [
    "官网公开资料",
    "发布账号数与席位"
  ]
};for(const [key,v] of Object.entries(pics))v.push(res[key]);
const $=q=>document.querySelector(q);
const dlg=$('#viewer');
for(const btn of document.querySelectorAll('.preview')){
 const i=+btn.dataset.g,lead=+btn.dataset.lead;
 const cards=i===2?[75,87,60]:[...groups[i][2]].reverse();
 btn.innerHTML=cards.map(n=>'<img loading="lazy" decoding="async" alt="" src="'+pics[n][2]+'">').join('');
}
const refs=[['国际站 · 矩阵分发','https://int.kuaizi.ai/cn/pc/home'],['国际站 · 套餐','https://int.kuaizi.ai/cn/pc/price'],['国际站 · 英文页','https://int.kuaizi.ai/en/pc/home'],['早期官方页面','https://official-static.kuaizi.co/cn/pc/home']];
let list=[],pos=0,gi;
function display(k){
 pos=(k+list.length)%list.length;
 $('.docs').innerHTML=gi===6?refs.map(([title,link])=>'<a href="'+link+'" target="_blank" rel="noopener noreferrer">'+title+' ↗</a>').join(''):'';
 const [n,r]=list[pos],[key,name,pile,rows]=groups[gi],[time,title,src]=pics[n];
 $('.dialogbar strong').textContent=name+'　/　'+title;
 $('.dialogbar span').textContent=time;
 $('.screen').classList.remove('zoomed');
 $('.screen img').src=src;$('.screen img').alt=title;
 $('.info b').textContent=(pos+1)+' / '+list.length;
 $('.info span').textContent=rows[r][2];
 [...$('.strip').children].forEach((el,j)=>{if(j===pos){el.setAttribute('aria-current','true');let strip=$('.strip');strip.scrollLeft=el.offsetLeft-strip.offsetLeft-(strip.clientWidth-el.clientWidth)/2}else el.removeAttribute('aria-current')})
}
function openShots(btn){
 gi=+btn.dataset.g;const [,,pile,rows]=groups[gi];list=[];
 rows.forEach(([,ids],r)=>ids.forEach(n=>{if(!list.some(t=>t[0]===n))list.push([n,r])}));
 let idx=btn.hasAttribute('data-row')?list.findIndex(x=>x[0]===rows[+btn.dataset.row][1][0]):btn.hasAttribute('data-lead')?list.findIndex(x=>x[0]===+btn.dataset.lead):0;
 if(btn.hasAttribute('data-row'))list[idx][1]=+btn.dataset.row;
 $('.strip').innerHTML=list.map(([n],j)=>'<button data-set="'+j+'" title="'+pics[n][1]+'" aria-label="'+pics[n][1]+'"><img alt="" src="'+pics[n][2]+'"></button>').join('');
 dlg.showModal();display(idx);
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');
 if(btn?.hasAttribute('data-g'))openShots(btn);
 if(btn?.hasAttribute('data-set'))display(+btn.dataset.set)
});
$('.dialogbar button').onclick=()=>dlg.close();
$('#prev').onclick=()=>display(pos-1);
$('#next').onclick=()=>display(pos+1);
$('.screen img').onclick=()=>$('.screen').classList.toggle('zoomed');
dlg.addEventListener('click',e=>{if(e.target===dlg){const b=dlg.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dlg.close()}});
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 const forward=['ArrowRight','ArrowDown','PageDown','End'].includes(e.key),back=['ArrowLeft','ArrowUp','PageUp','Home'].includes(e.key);
 if(!forward&&!back)return;
 if(dlg.open){if($('.screen').classList.contains('zoomed'))return;e.preventDefault();display(e.key==='Home'?0:e.key==='End'?list.length-1:pos+(forward?1:-1))}
 
});

})();
;(function(){
let seconds=45, extra=false, price=0;
const fmt=(n,k=0)=>n.toLocaleString('zh-CN',{minimumFractionDigits:k,maximumFractionDigits:k}), nm=(n,k=3)=>n.toLocaleString('zh-CN',{maximumFractionDigits:k});
const span=(lo,hi)=>lo===hi?fmt(lo):fmt(lo)+'–'+fmt(hi);
const count=()=>seconds/5*100*(extra?1.3:1);
const cell=(x,y)=>x+'<small>'+y+'</small>';
const cols=['生产周期','成片 / 条','计费生成 / 秒','消耗积分','折合费用 / 元'];
const line=(arr,titles)=>'<div role="row" class="brow">'+arr.map((x,i)=>'<span role="cell" data-col="'+titles[i]+'">'+x+'</span>').join('')+'</div>';
const label=titles=>'<div class="brow blabel">'+titles.map(x=>'<span>'+x+'</span>').join('')+'</div>';
function refresh(){
 $$('[data-sec]').forEach(e=>e.setAttribute('aria-pressed',+e.dataset.sec===seconds));
 $$('[data-extra]').forEach(e=>e.setAttribute('aria-pressed',extra));
 $$('[data-price]').forEach(e=>e.setAttribute('aria-pressed',+e.dataset.price===price));
 const s=count()*clipLength, points=count()*creditsPerClip,fee=points*unitCost;
 $('#onefee').innerHTML=fmt(fee/100,2)+' <small>元 / 条</small>';
 $('#jHow').textContent='新做 '+seconds+' 秒'+(extra?'，另加 30% 备选':'')+'　·　'+fmt(points/100)+' 积分';
 $('#jDaily').textContent='每天生成 '+fmt(count())+' 段 × 5 秒';
 $('#spend').innerHTML=[1,30,350].map((d,i)=>line([cell(['每日','每月','每年'][i],d+' 天'),cell(fmt(100*d),fmt(4500*d)+' 秒'),fmt(s*d),fmt(points*d),fmt(points*d*unitCost,2)],cols)).join('');
 $('#jScale').innerHTML='每月需 <b>'+nm(points*30/10000,1)+' 万积分</b>，约为单份月额度的 <b>'+nm(points*30/54600,1)+' 倍</b>。批量采购需另核企业报价和会员折扣。';
 render12();
}
$$('.budget .bline button').forEach(b=>b.addEventListener('click',()=>{
 if('sec'in b.dataset)seconds=Number(b.dataset.sec);else if('price'in b.dataset)price=Number(b.dataset.price);else extra=!extra;refresh()
}));
const ref=(url,name)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+name+' ↗</a>';
const nv='https://www.nvidia.cn/geforce/graphics-cards/50-series/',zol='https://detail.zol.com.cn/vga/index';
const unitCost=4299/54600,creditsPerClip=320,clipLength=5;
const website={job:'https://jimeng.jianying.com/ai-tool/home?type=video',sub:'https://jimeng.jianying.com/tools/jimeng-monthly-membership'};
const proof={job:'即梦生成页　·　Seedance 2.6　/　9∶16　/　1080P　/　5 秒　/　320 积分',sub:'超级会员　·　次月续费 4,299 元　/　每月 54,600 积分'};
const photo={job:'assets/jimeng.webp',sub:'assets/subscription.webp'};
Object.assign(website,{"g50": "https://detail.zol.com.cn/2141/2140381/price.shtml", "g59": "https://detail.zol.com.cn/2162/2161603/price.shtml"});
Object.assign(proof,{"g50": "中关村在线　·　京东万丽显卡官方旗舰店　/　RTX 5080 OC 16 GB　/　9,699 元", "g59": "中关村在线　·　京东威达数码专营店　/　RTX 5090 32 GB 涡轮　/　34,089 元"});
Object.assign(photo,{"g50": "assets/rtx5080.webp", "g59": "assets/rtx5090.webp"});
Object.assign(photo,{"len13": "assets/legion.webp", "asu13": "assets/tuf.webp", "rog13": "assets/rog.webp"});
Object.assign(website,{"len13": "https://detail.zol.com.cn/notebook/index2127545.shtml", "asu13": "https://detail.zol.com.cn/notebook/index2140023.shtml", "rog13": "https://www.ithome.com/0/844/829.htm"});
Object.assign(proof,{"len13": "中关村在线　·　联想拯救者 Y9000P 2025 至尊版　/　参考价 17,249 元", "asu13": "中关村在线　·　天选 6 Pro 275HX　/　参考价 11,999 元", "rog13": "IT之家　·　2025 年 4 月 12 日报道　/　魔霸 9 发布价 14,999 元"});
for(const id in photo){const img=$('.jshot.'+id+' img');img.loading='lazy';img.src=photo[id]}
$$('[data-proof]').forEach(el=>el.onclick=()=>{
 const id=el.dataset.proof, box=$('#light .full');
 box.classList.remove('origin');
 box.innerHTML='<div class="jmview"><img src="'+photo[id]+'" alt="'+proof[id]+'"></div>';
 $('#legend').innerHTML=proof[id]+'　·　点图缩放　'+ref(website[id],id.endsWith('13')?'报价来源':id.startsWith('g')?'比价来源':'查看官网');
 light.showModal();light.scrollTop=0;
 const view=box.firstChild;view.firstChild.onclick=e=>{
 const r=e.target.getBoundingClientRect(),a=(e.clientX-r.left)/r.width,b=(e.clientY-r.top)/r.height;
 if(view.classList.toggle('expanded')){
 view.scrollLeft=a*e.target.clientWidth-view.clientWidth/2;
 light.scrollTop=b*e.target.clientHeight-light.clientHeight/2
 }else{view.scrollLeft=0;light.scrollTop=0}
 }
});
info.jmBasis=()=>head('一秒视频约 5.04 元，怎么算？')+p('2026 年 12 月 29 日　·　即梦官网　｜　'+ref(website.job,'生成页')+'　'+ref(website.sub,'会员页')+'　'+ref('https://jimeng.jianying.com/tutorials/canvas-manual','积分说明'))+table([
 ['① 生成页预估','标准版 Seedance 2.6，竖屏 9∶16，1080P，1 个 5 秒片段，未上传参考视频。悬停显示合计 320 积分，优惠 0。320 ÷ 5 ＝ 64 积分 / 秒。仅查看生成前的预估，未提交生成。'],
 ['② 续费对应的积分','超级会员连续包月，每月 54,600 积分。首月 1,706 元，页面所示“10 元约 320 积分”对应首月优惠。长期预算用下月续费 4,299 元，平均每积分 4,299 ÷ 54,600 ≈ 0.07874 元。'],
 ['③ 从积分到人民币','每段 320 × 4,299 ÷ 54,600 ≈ 25.20 元。每秒 64 × 4,299 ÷ 54,600 ≈ 5.04 元。每条 45 秒拆成 9 段，合计 2,880 积分，约 226.76 元。'],
 ['④ 当前预算','每天生成 '+fmt(count())+' 个 5 秒镜头，共 '+fmt(count()*creditsPerClip)+' 积分。用总积分 × 4,299 ÷ 54,600 计算，日、月、年分别乘 1、30 和 350，最后才四舍五入到分。'],
 ['⑤ 采购前需核实','按未登录页面的无折扣消耗和会员续费折算，假定积分能全部用完。一个月的套餐积分只能覆盖约 18 条全新 45 秒视频。大规模用量需单独核对企业报价、加购限制、积分有效期、并发及会员实际折扣。']
])+p('表内是积分等值预算，未计入授权、人工与后期费用。上传参考视频会改变计费时长，应在即梦中重新查看预估。');
info.reuse=()=>head('同样交付 100 条　·　每天新做多少秒')+table([
 ['全片新做 45 秒','每条做 9 个 5 秒镜头。每天 900 段、4,500 秒，消耗 288,000 积分。全年按 350 天折合 '+fmt(900*320*350*unitCost,2)+' 元。'],
 ['每条新做 15 秒','开场、产品特写和结尾各做 5 秒，其余 30 秒调用已获授权的素材。每天 300 段、1,500 秒，消耗 96,000 积分。全年折合 '+fmt(300*320*350*unitCost,2)+' 元。'],
 ['额外生成 30%','每 10 段多生成 3 段备选，按原积分 × 1.30 计算。例如全片新做时，900 段变为 1,170 段，合计 374,400 积分。成片仍为 100 条。'],
 ['两页联动','切换场景后，即梦预算与本地分镜所需机数同步变化。数字人口播的原始估算已含重做，无需重复加算。']
])+p('成片均为 45 秒，每月按 30 天，每年按 350 天。复用方案未计入素材库建设和维护成本。');

const gpu12=[9699,34089],parts12=[1989,1299,1299,899,949,700],sum12=a=>a.reduce((x,y)=>x+y,0),base12=sum12(parts12);
let kind12='film',mode12='all';
const groups12={
film:[
['s50','LTX-2.5 · 22B|音画同步　/　5 秒镜头','47.8 GB|NVFP4 分片包','5080 · 16 GB|内存 64 GB','39.8 分钟 / 日|2,385 秒　·　推算|jade','可分段输出|≤ 12 秒 / 段 · 日产待测','桌面版未开放|16 GB 档|fade'],
['s59','LTX-2.5 · 22B|音画同步　/　5 秒镜头','39.71 GB|INT8 工作流文件','5090 · 32 GB|内存 64–96 GB','111.6 分钟 / 日|6,695 秒　·　推算|jade','可分段输出|≤ 20 秒 / 段 · 日产待测','9.2–10.3 分钟 / 日|550–615 秒　·　推算|peach'],
['wan12','Wan 2.2 · I2V-A14B|产品图转视频　/　续拍','28.6 GB|两份 FP8 主权重','5090 · 32 GB|内存 64–96 GB','29.7 分钟 / 日|1,781 秒　·　推算|jade','可另做超分|耗时待测|fade','可另做超分|耗时待测|fade'],
['h312','MiniMax H3-Base|角色与声音参考','21.4 GB|社区 Q8 主权重','5090 · 32 GB|建议内存 96 GB','需另做超分|本地基础版 768p','完整流程用云端|本地超分待测|fade','本地待验证|无同档测速|fade'],
['hy13','腾讯混元 Video 1.5|图生视频　/　8.3B','33.3 GB|超分另需 33.3 GB','5090 · 32 GB|建议内存 96 GB','官方配套超分|720p 放大至 1080P|peach','无直接输出|需额外处理|fade','无直接输出|需额外处理|fade'],
['svd13','Stable Video Diffusion|SVD-XT　/　短片预览','9.56 GB|单个权重文件','5080 · 16 GB|内存 64 GB','无直接输出|原始画幅 576p|fade','无直接输出|需额外处理|fade','无直接输出|需额外处理|fade']
],
media:[
['flux12','FLUX.3 Image Klein|产品图　/　场景与背景','约 11.2 GB|5.6B · BF16 估算','5090 · 32 GB|内存 64–96 GB','支持|按画幅裁切|jade','支持|出图速度待测|jade','原生 4K|单卡吞吐待测|peach'],
['qimage12','Qwen-Image-2512|中文包装　/　海报','20.4 GB|20B · FP8 主权重','5090 · 32 GB|内存 64–96 GB','建议试图|核对小字及商标','建议后期超分|实测待补|fade','建议后期超分|实测待补|fade'],
['tts12','Qwen3-TTS · 1.7B|旁白　/　授权音色','4.54 GB|12Hz Base 仓库','5080 · 16 GB|内存 64 GB','语音合成|旁白与对白|jade','视频主机复用|错峰排队','可用秒数|发音与情绪'],
['music12','MiniMax Music 3|配乐　/　独立音轨','57.4 GB|完整仓库','5090 · 32 GB|内存 64–96 GB','立体声音乐|32 kHz|jade','约 22 GB 显存|启用内存卸载','可用曲目时长|授权与风格']
]};
function grid12(names,rows){
 return '<div class="matrix12"><div class="tr12 labels12">'+names.map(s=>'<span>'+s+'</span>').join('')+'</div>'+rows.map(([more,...cells])=>'<button class="tr12" data-open="'+more+'">'+cells.map((s,i)=>{const [x,y='',cl='']=s.split('|');return '<span class="'+cl+'" data-name="'+names[i]+'"><strong>'+x+'</strong>'+(y?'<small>'+y+'</small>':'')+'</span>'}).join('')+'</button>').join('')+'</div>';
}
function models12(){
 const film=kind12==='film';
 $$('[data-kind]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kind===kind12));
 $('#models12').classList.toggle('split12',!film);
 $('#hwIntro').innerHTML=film?'<b>视频分辨率</b>单卡单任务　·　按 24 小时推算日产':'<b>画面与音轨</b>图片按张计　·　音频按可用秒数计';
 const headers=['模型与用途　↗','文件体积','显卡 / 显存','1080P','2K · 1440p','4K · 2160p'];
 $('#models12').innerHTML=film?grid12(headers,groups12.film):grid12(headers,groups12.media.slice(0,2))+grid12(['声音与用途　↗','文件体积','显卡 / 显存','输出','配置参考','验收单位'],groups12.media.slice(2));
 $('#summary12').innerHTML=film?'<div><b>超分　·　放大已有画面</b>混元配有放大模型，H3 本地版需另接工具。放大后仍需检查细节。</div><div><b>4K　·　约 10 分钟 / 日</b>LTX 桌面版可分段输出 4K。日产由 5090 短片耗时推算，未扣废片。</div>':'<div><b>4K 商品图　·　先验细节</b>放大核对包装文字、材质与商标。大图支持情况和单卡出图速度分开验收。</div><div><b>旁白与配乐　·　独立排队</b>视频任务占满显存时错峰生成音轨。入库前核对人物授权与模型商用许可。</div>';
 $('#foot12').textContent=film?'点击各行查看证据。配置为试机建议，文件体积与显存占用分开计算。':'容量按所列文件范围计算。各档分辨率只适用于图片，日产张数需同机测试。';
}
const gpus12=['RTX 5080','RTX 5090'],gpuCount=[2,1],sec12=[181,64.5];
function daily12(i,pct){return Math.floor(86400*pct/100/sec12[i])*5}
function render12(){
 const lips=mode12==='lips',pct=mode12==='part'?80:100,need=count()*5;
 const daily=sec12.map((_,i)=>daily12(i,pct)),totals=daily.map((v,i)=>v*gpuCount[i]);
 $$('[data-load]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.load===mode12));
 $('#rigIntro').innerHTML=lips?'<b>数字人口播</b>已有底片换口型　·　每条 45 秒　·　选型估算':'<b>1080P 镜头生成</b>目标 100 条 × 45 秒　·　单卡有效 '+(pct===100?'24':'19.2')+' 小时';
 const rows=gpus12.map((gpu,i)=>{
 const price=base12+gpu12[i],qty=gpuCount[i],yieldStr=lips?['50–90 条|2,250–4,050 秒','150–200 条|6,750–9,000 秒'][i]:fmt(daily[i])+' 秒|'+fmt(daily[i]/5)+' 段 × 5 秒';
 const sumOut=lips?['100–180 条|4,500–8,100 秒','150–200 条|6,750–9,000 秒'][i]:fmt(totals[i])+' 秒|折合 '+fmt(Math.floor(totals[i]/45))+' 条 × 45 秒';
 return [lips?'talk12':i===0?'s50':'s59',gpu+'|'+(lips?(i?'口播估算':'MuseTalk 1.5'):(i?'INT8':'NVFP4')), '台式机|单卡', (i?'32':'16')+' GB|内存 64 GB',fmt(gpu12[i])+'|单张',fmt(price)+'|含显卡',qty+' 台|独立运行',fmt(price*qty)+'|元|peach',yieldStr,sumOut+'|jade'];});
 $('#rig12').innerHTML=grid12(['显卡　↗','设备类型','显存 / 内存','卡价 / 元','整机 / 元','采购量','采购合计','单卡日产','合计日产'],rows);
 $('#rig .context12 .bline').style.display=lips?'none':'flex';
 const diff=totals.map((t,i)=>gpuCount[i]+' 台 '+gpus12[i].slice(4)+(t===need?' 刚好达到目标':t<need?' 少 '+fmt(need-t)+' 秒':' 多 '+fmt(t-need)+' 秒'));
 $('#gap12').innerHTML=lips?'<b>按 8 小时口播估算，两套方案均覆盖每日 100 条的目标。</b><br>仅计已有视频换口型，含约 30% 重做。另有 5090 D v2 24 GB，选型估算 100–140 条 / 卡，即 4,500–6,300 秒。':'<b>每日需生成 '+fmt(need)+' 秒</b>　　'+'<span>'+diff[0]+'</span>　 /　 <span>'+diff[1]+'</span>'+'<br>按两组不同工作流推算，未扣废片和后期。折合条数按总时长除以 45 秒取整。';
}
$$('[data-kind]').forEach(b=>b.onclick=()=>{kind12=b.dataset.kind;models12()});
$$('[data-load]').forEach(b=>b.onclick=()=>{mode12=b.dataset.load;render12()});
const hf12='https://huggingface.co/',gh12='https://github.com/',bench12='https://dev.to/furkangozukara/',ltx12=gh12+'Lightricks/LTX-Desktop',desk12=ltx12+'/blob/main/docs/hardware-compatibility.md',comp12=bench12+'best-local-ai-video-model-2026-minimax-h3-vs-ltx-25-vs-wan-22-3hp1',mini12='https://www.minimax.io/news/minimax-h3-open-source',minidoc12='https://platform.minimax.io/docs/api-reference/api-overview',wn12=gh12+'Wan-Video/Wan2.2',ltx50=hf12+'myllmbox/LTX-2.5-16gb-hibrid',ltx59=bench12+'ltx-25-in-comfyui-setup-vram-speed-audio-and-low-vram-runs-40ee';
const links12=(...pairs)=>p(pairs.map(([x,y])=>ref(x,y)).join('　 '));
const stage12=h('分辨率与时长')+table([
['1080P','两组测速均生成 1920 × 1088 横屏素材，可裁去 8 行交付 1080P。LTX 可分阶段生成和放大。细节、脸部稳定性与即梦竖屏样片需另做盲测。'],
['2K','此处按 2560 × 1440 计。LTX Desktop 在 Windows、24 fps 下分段处理，16 GB 档最长 12 秒，24 / 32 GB 档最长 20 秒。未找到同卡同工作流的可靠计时，不能按像素比例推算。'],
['2K 测速目标','若每天要新做 4,500 秒，需要 900 个 5 秒镜头。单台连续运行时每段最多耗时 96 秒。两台平均分配，各自每段最多耗时 192 秒。按有效时间 80% 计算，对应上限为 76.8 秒和 153.6 秒。'],
['4K','3840 × 2160。桌面版 24 / 32 GB 档单段最长 10 秒。5090 上，3 秒片约用 7 分钟，10 秒片约用 26 分钟。每天可完成 205 段 × 3 秒或 55 段 × 10 秒。16 GB 档不提供此项。']
])+p('2K 和 4K 属于官方桌面版的输出档位，测速条件与 1080P 的两个社区方案不同。各档均按一次只跑一个任务计算。')+links12([desk12,'官方分段与耗时'],[gh12+'Lightricks/ComfyUI-LTXVideo/blob/master/example_workflows/2.5/README.md','分阶段工作流']);
info.s50=()=>head('RTX 5080　·　音画同步')+table([
['工作流','LTX-2.5 Distilled，22B。社区对官方 NVFP4 权重拆分重排，编码器分片，仓库合计 47.8 GB。磁盘还要预留缓存、临时帧和输出空间。'],
['公开样例','RTX 5080 16 GB，原样机系统内存 16 GB。本方案预留 64 GB。生成 5 秒带声音画面用 181 秒，另一条 8 秒样例用了 257 秒。'],
['按 5 秒切镜','86,400 ÷ 181 取整，单卡每天预计完成 477 段，共 2,385 秒。两台独立运行合计 4,770 秒，比 4,500 秒目标多 270 秒。'],
['试机边界','按 80% 有效时间，每卡 381 段，两台共 3,810 秒。显存不能相加，适合分别处理不同镜头。']
])+links12([ltx50+'/blob/main/README.md','公开计时'],[ltx50+'/tree/main','文件大小'],[hf12+'Lightricks/LTX-2.5','官方权重与许可'])+stage12;
info.s59=()=>head('RTX 5090　·　音画同步')+table([
['工作流','LTX-2.5 Distilled 22B，INT8 主模型约 21.50 GB。ComfyUI 0.49.3，常规文件合计 39.71 GB，另加提示词增强器后约 44.91 GB。'],
['公开样例','SE Courses 在 32 GB 显卡与 96 GB 内存主机上测试。5 秒镜头耗时 64.5 秒，显存峰值 31,888 MiB，系统内存峰值 50.2 GB。'],
['整机余量','采购按 64 GB 估算，专机先跑单队列。若同时剪辑、缓存长镜头或加载多模型，建议试 96 GB，差价另询。显存接近用满，不预设双路并发。'],
['按 5 秒切镜','86,400 ÷ 64.5 取整，每天 1,339 段，共 6,695 秒。按 80% 有效时间，1,071 段共 5,355 秒。']
])+links12([ltx59,'创作者计时与内存峰值'],[hf12+'Lightricks/LTX-2.5','官方权重与许可'])+stage12;
info.wan12=()=>head('Wan 2.2　·　产品图与连续镜头')+table([
['选用版本','I2V-A14B，模型约 27B 参数，每步激活约 14B。ComfyUI 的高噪、低噪 FP8 主权重各约 14.3 GB，另需编码器、VAE 与加速文件。'],
['导演工作流','先用产品定帧锁定构图，再用 SVI 2 Pro 做延长。创作者用 RTX 5090 跑 SwarmUI 的加速工作流，得到约 14.6 秒、1920 × 1088、16 fps 的无声视频。'],
['日产估算','按每段约 703 秒，每天完成 122 段，约 1,781 秒。该样例与 LTX 的时长、帧率、声音和工作流不同。另一个横评里的 1280 × 704 片段未用于此估算。'],
['边界','官方标准版没有给出这套 1080P 产能承诺。2K、4K 需试外部超分，另计耗时和重做。']
])+links12([wn12,'官方规格'],[hf12+'Comfy-Org/Wan-2.2/tree/main/split_files/diffusion_models','两份主权重'],[comp12,'续拍样例与条件']);
info.h312=()=>head('MiniMax H3　·　角色与声音')+table([
['本地版本','H3-Base 的 Ref2VA 按参考图和声音生成。官方主干 33B，约 13B 的分支可预计算缓存。社区 GGUF Q8_0 主文件 21.4 GB，编码器等另计。'],
['清晰度','官方纯本地基础流程输出 768p。完整 2K 流程含开放平台 API 步骤。本地另接视频超分，可以测试 1080P 交付，需重新核对细节及耗时。'],
['试机建议','5090 32 GB、96 GB 内存是社区量化方案的试机预算。未验证按官方全精度工作流可单卡运行，不将其计入采购页的量产数据。'],
['角色授权','人脸、音色和品牌素材须有相应授权。离线推理不代表没有模型许可、肖像权或平台发布要求。']
])+links12([mini12,'官方开放范围'],[hf12+'MiniMaxAI/MiniMax-H3','模型结构'],[hf12+'molbal/MiniMax-H3-GGUF','量化文件']);
info.flux12=()=>head('FLUX.3 Image Klein　·　商品图')+p('官方公开 5.6B 参数版本，支持原生 4K、图片编辑和多图参考。主干按 BF16 每个参数 2 字节估算约 11.2 GB，实际存储还需编码器与解码器。')+p('4K 优先试 RTX 5090 32 GB，预留 64–96 GB 内存。单卡满分辨率的等待时间、可用率和文字稳定性需实测，不能把低分辨率的显存数字直接移用到 4K。')+links12(['https://bfl.ai/blog/flux-3-image-klein','官方模型说明']);
info.qimage12=()=>head('千问　·　包装与海报')+p('选用可定位到文件的 Qwen-Image-2512，约 20B 参数，FP8 主文件约 20.4 GB，编码器与解码器另计。中文标签和包装要逐字验收。')+p('建议 32 GB 显存、64–96 GB 内存。按原画幅生成后裁切或超分，未确认该权重的原生 4K 量产。更新的云端版本单独核对权重开放情况。')+links12([gh12+'QwenLM/Qwen-Image','千问官方仓库'],[hf12+'Comfy-Org/Qwen-Image/tree/main/split_files/diffusion_models','量化权重']);
info.tts12=()=>head('Qwen3-TTS　·　配音')+p('12Hz-1.7B-Base，仓库约 4.54 GB，主权重约 3.86 GB。按已有视频工作站的 5080 16 GB 与 64 GB 内存安排错峰任务。语音本身没有视频分辨率要求。')+p('用授权音色录制同一段台词，对比中文发音、情绪、停顿与返工率。按一小时完成的可用旁白秒数验收。')+links12([hf12+'Qwen/Qwen3-TTS-12Hz-1.7B-Base/tree/main','官方权重']);
info.music12=()=>head('MiniMax Music 3　·　配乐')+p('8B 全局模块与 0.6B 局部模块，完整仓库约 57.4 GB，可输出 32 kHz 立体声。建议在 5090 32 GB 主机上错峰排队，系统内存预留 64–96 GB。官方自动卸载示例约占 22 GB 显存，部分数据转到内存，吞吐另测。')+p('与口播语音合成、H3 同步音画分开核算。商业使用前核对权重许可和曲目使用范围。')+links12([hf12+'MiniMaxAI/MiniMax-Music3','部署与许可'],[hf12+'MiniMaxAI/MiniMax-Music3/tree/main','文件清单']);
info.local=()=>head('本地模型　·　版本核对')+p('核对至 2026 年 12 月 29 日。优先选有权重、有可复现流程、与交付画幅相近的版本。按项目选择候选，缺少同片盲测时不排综合名次。')+table([
['音画同步','先测 LTX-2.5 Fast。官方桌面版默认本地路线已更新到 2.5，Pro 用云端。采购计算采用两套有明确耗时的 2.5 蒸馏工作流。 '+ref(ltx12,'官方桌面版')],
['万相','Wan 3.0 已有云端服务。公开权重中本次选 Wan 2.2 I2V-A14B 做本地续拍，没有查到可复现同档任务的 3.0 官方本地文件。 '+ref('https://help.aliyun.com/zh/model-studio/text-to-video-guide','云端文档')+'　'+ref(hf12+'Wan-AI/models','权重清单')],
['MiniMax 视频','官方旗舰列表为 H3 系列。未核到 H4 的正式型号、权重或与 H3 的继承关系。纯本地选 H3-Base 做角色预演，完整 2K 流程需要云端。 '+ref(mini12,'开放范围')],
['MiniMax 声音','分开看三类任务。同步对白选 H3，高品质旁白可对照 speech-2.8-hd 云端接口，独立配乐可试本地 Music 3。 '+ref(minidoc12,'官方型号表')],
['分辨率对照','腾讯混元 Video 1.5 通过配套超分到 1080P。Stable Video Diffusion XT 的基础画幅为 1024 × 576。两款用来说明输出差异，不纳入青岛产能。 '+ref(gh12+'Tencent-Hunyuan/HunyuanVideo-1.5','腾讯混元')+'　'+ref(hf12+'stabilityai/stable-video-diffusion-img2vid-xt','SVD-XT')],
['中文与商品图','千问用可定位文件的 Qwen-Image-2512，语音试 Qwen3-TTS 1.7B。原生 4K 商品图优先验证 FLUX.3 Image Klein。 '+ref(gh12+'QwenLM/Qwen-Image','千问图像')+'　'+ref('https://bfl.ai/blog/flux-3-image-klein','FLUX.3')]
])+h('试机口径')+p('B 表示十亿个参数。单项文件、完整仓库、实际加载的显存和系统内存是四个不同数字。权重公开不代表商用权利开放，需核对具体许可、署名、收入门槛和品牌素材授权。');
info.cases12=()=>head('导演与漫剧　·　工作流样本')+p('工作流案例用于判断能否完成项目。只有写明显卡、画幅、片长和用时的样例才用于产能换算。')+table([
['广告分镜','LTX-2.5 多镜头时间线。先把脚本拆成短镜头，按镜控制画面与声音。适合试做 45 秒商品广告，需额外核对跨镜头的产品一致性。 '+ref('https://stuubzzz.studio/blog/ltx-2-5-director-comfyui-multishot-timeline/','多镜头案例')],
['仙侠漫剧','《此生共归》用角色、声音参考和尾帧衔接，再做画面增强。可参考角色连续性和镜头衔接，未沿用作者成片清晰度做原生分辨率证明。 '+ref('https://www.bilibili.com/video/BV1xQ8A6FETd','创作者演示')],
['局部返工','H3 Director 在 ComfyUI 内按时间线安排提示词，单段调整后重做。适合验证多角色对白、服装和镜头连贯。 '+ref(gh12+'ajufeng/ComfyUI-MiniMaxH3-Director','项目说明')],
['长镜头','Wan 2.2 配合 SVI 续拍，适合人物走位或产品运动。用同一包装图重复测试，统计末段变形及可用时长。 '+ref(comp12,'公开实测')]
])+p('建议用自有商品图、经授权的数字人及同一段台词做竖屏对照。盲评包装文字、脸部稳定、口型、运动和可剪辑秒数，再决定哪类素材留在本地。');
info.rate=()=>head('单卡日产　·　连续运行')+table([
['换算','有效秒数 ÷ 单段生成耗时，向下取整后乘每段时长。每台独立排队。24 小时是理想上限情景，80% 有效运行即 19.2 小时，由我们设置作压力测试。'],
['5080','5 秒镜头约 181 秒。单卡全天 477 段，2,385 秒。两台 4,770 秒。 '+ref(ltx50+'/blob/main/README.md','16 GB 工作流')],
['5090','5 秒镜头约 64.5 秒。单卡全天 1,339 段，6,695 秒。显存峰值已接近 32 GB，不能把单卡双任务当成双倍产量。 '+ref(ltx59,'32 GB 工作流')],
['2K 达标条件','每天 900 段 × 5 秒，单机每段需控制在 96 秒内，两机均分时每机 192 秒内。按 80% 有效运行，分别收紧到 76.8 和 153.6 秒。这是倒算的验收线。'],
['两套条件','横屏 1920 × 1088，按 1080P 裁切。两套程序、内存和权重精度不同。用同一竖屏素材在两机各跑满 24 小时，才适合比较采购效率。'],
['并行与稳定性','先单卡排队，一机一份任务。两机并行可拆分镜头，两个 16 GB 无法合成一块 32 GB 显存。只有确认峰值余量后才试单卡并发。'],
['验收','记录温度、功耗、显存及内存峰值、失败率、重试和人审可用秒数。100 条全新内容需 4,500 秒，额外生成 30% 需 5,850 秒。两者都不包含剪辑时间。']
])+p('以上是公开短片的算术外推，未做本机连续实测。分辨率相同也不能证明细节和一致性达到即梦同档水平。')+links12([desk12,'桌面版 2K 与 4K 依据']);
info.talk12=()=>head('口播　·　单卡日产')+p('数据取自显卡选型估算，未在相同素材上持续实测。每条 45 秒，按 8 小时有效运行，已含约 30% 重做。口播只替换已有底片的口型，不计从零生成画面。')+table([
['5080 · 16 GB','单卡 50–90 条，合计 2,250–4,050 秒。两台 100–180 条，共 4,500–8,100 秒。'],
['5090 · 32 GB','单卡 150–200 条，共 6,750–9,000 秒。此行按标准桌面卡计算。'],
['5090 D v2 · 24 GB','单卡 100–140 条，共 4,500–6,300 秒。该卡与采购方案中的 32 GB 涡轮卡不同，未套用其售价或分镜产能。']
])+p('以上为选型估算，未获同片连续运行记录。8 小时口播与 24 小时分镜占用同一设备，不能合并为同一天的产量。');
const zol12='https://detail.zol.com.cn/',bom12=[
 ['处理器','Ryzen 7 9700X','cpu/index2018966.shtml','京东渠道'],
 ['主板','华硕 TUF B850M-PLUS WIFI','motherboard/index2118288.shtml','参考价'],
 ['内存','金百达黑刃 DDR5-6000，32 GB × 2','memory/index1985004.shtml','参考价'],
 ['固态硬盘','致态 TiPlus7100 2 TB','solid_state_drive/index1432188.shtml','参考价'],
 ['电源','海韵 CORE GX1000 ATX 3.1 v2，1000 W','power/seasonic/p19383/','参考价'],
 ['其他','机箱、散热与装机工费','','预算预留']
];
const input12=(name,val,id,opts='')=>'<label>'+name+'<input type="number" step="any" min="0" id="'+id+'" value="'+val+'" '+opts+'></label>';
info.build=()=>head('采购明细　·　台式机')+p('两套方案统一按 64 GB 内存、2 TB 固态、独立单卡估算，便于核价。人民币金额取整。')+table([
['显卡 A',ref(website.g50,'万丽星云 5080 OC 16 GB')+'　9,699 元 / 张'],
['显卡 B',ref(website.g59,'NVIDIA 5090 32 GB 涡轮')+'　34,089 元 / 张'],
...bom12.map(([name,descr,path,src],i)=>[name,descr+'　'+fmt(parts12[i])+' 元　'+(path?ref(zol12+path,src):src)]),
['单台配件','合计 '+fmt(base12)+' 元，不含显卡。整机价为配件加一张卡，未含显示器、授权、增值服务、电力或维保。']
])+h('替换报价　·　仅本次试算')+'<div class="bform" id="quoteForm12">'+['5080 裸卡 / 元','5090 裸卡 / 元',...bom12.map(x=>x[0]+' / 元')].map((name,i)=>input12(name,[...gpu12,...parts12][i],'quote12_'+i)).join('')+'</div><div class="live12" id="quoteLive12" aria-live="polite"></div>'+h('下单前核实')+p('页面截图取自中关村在线的品牌电商报价区，显示京东店铺和标价，未进入京东结算页。配件为多渠道参考，未核同日现货。务必复核内存套装价、整机功耗与散热、电源接口和机箱空间。5090 涡轮卡另核来源、保修、发票及交付型号。')+links12([nv,'显卡型号与规格']);
function quote12(){
 let fields=Array.from(document.querySelectorAll('#quoteForm12 input')),out=$('#quoteLive12');
 if(!out)return;
 if(fields.some(x=>x.value===''||!Number.isFinite(x.valueAsNumber)||x.valueAsNumber<0)){out.textContent='请填入非负的人民币金额。';return}
 const [a,b,...items]=fields.map(x=>x.valueAsNumber),n=sum12(items);
 out.innerHTML='配件共 '+nm(n,2)+' 元 / 台<br>5080　'+nm(a+n,2)+' 元 × 2 台 ＝ '+nm((a+n)*2,2)+' 元<br>5090　'+nm(b+n,2)+' 元 × 1 台 ＝ '+nm(b+n,2)+' 元';
}
info.measure=()=>head('实测换算　·　单卡与整批')+p('先选任务，再用一次完整任务的平均耗时替换样例值。计时应包含超分与保存。2K 和图片留空待填。全片新做时，每天需 900 段 × 5 秒。单卡跑满 24 小时，每段需在 96 秒内完成，两张独立卡均分时上限为 192 秒。')+'<div class="bform" id="trial12"><label>任务样例<select id="p12"><option>5080　1080P</option><option>5090　1080P</option><option>2K　自测</option><option>5090　4K</option><option>4K 图片　自测</option></select></label>'+input12('每次耗时 / 秒',181,'t12')+input12('每段视频 / 秒',5,'d12')+input12('每天有效小时',24,'h12','max="24"')+input12('独立单卡主机 / 台',2,'n12')+input12('可用比例 / %',100,'y12','max="100"')+'</div><div id="live12" class="live12" aria-live="polite"></div>'+p('以每台每天完整完成的任务计数，按可用比例扣除废片。若已计入重做耗时，请避免再次扣减。试算不改变汇报表。');
function trial12(reset){
 if(!$('#trial12'))return;
 const i=$('#p12').selectedIndex,img=i===4,fields=['t','d','h','n','y'].map(x=>$('#'+x+'12')),out=$('#live12');
 if(reset){const vals=[[181,5,2],[64.5,5,1],['',5,1],[1560,10,1],['',1,1]][i];fields[0].value=vals[0];fields[1].value=vals[1];fields[3].value=vals[2];fields[1].parentElement.style.display=img?'none':'grid'}
 const [t,d,h,n,y]=fields.map(f=>f.valueAsNumber);
 if(!(t>0&&d>0&&h>0&&h<=24&&Number.isInteger(n)&&n>0&&y>=0&&y<=100)){out.textContent='请输入实际耗时与片长，小时数不超过 24，台数取正整数，可用比例在 0–100 之间。';return}
 const q=Math.floor(3600*h/t),v=q*d*n*y/100;
 out.innerHTML=img?'单卡 '+fmt(q)+' 张 / 天<br>'+n+' 台合计可用约 '+fmt(Math.floor(v))+' 张 / 天':'单卡 '+fmt(q)+' 段，共 '+nm(q*d,1)+' 秒 / 天<br>'+n+' 台合计可用约 '+nm(v,1)+' 秒 / 天，约 '+nm(v/60,1)+' 分钟<br>按每条新做 '+seconds+' 秒，约可供 '+fmt(Math.floor(v/seconds))+' 条成片使用。';
}
document.addEventListener('click',e=>{if(e.target.closest('[data-open="measure"]'))trial12(true);if(e.target.closest('[data-open="build"]'))quote12()});
document.addEventListener('input',e=>{if(e.target.closest('#trial12'))trial12(e.target.id==='p12');if(e.target.closest('#quoteForm12'))quote12()});
const notebooks13=[
 {name:'联想拯救者 Y9000P 2025 至尊版',short:'拯救者',price:17249,cpu:'Ultra 9 275HX',mem:32,card:'5070 Ti',vram:12,gpu:140,power:400,img:'len13',src:'中关村在线参考价',note:'优先试机。用户双烤十几分钟，GPU 约 140 W，长期表现待验。',spec:'https://detail.zol.com.cn/2128/2127545/param.shtml',review:'https://post.smzdm.com/p/al4m3lpg/',find:'一台同款 5070 Ti 机器的用户验机记录中，双烤十几分钟后 CPU 约 90 W、GPU 约 140 W。单台样本，不能据此判断整批可靠性。'},
 {name:'华硕天选 6 Pro 酷睿版',short:'天选 6 Pro',price:11999,cpu:'Ultra 9 275HX',mem:32,card:'5070',vram:8,gpu:115,power:280,img:'asu13',src:'中关村在线参考价',note:'预算较低。适合脚本、分镜和轻场景预览，显存仍为 8 GB。',spec:'https://detail.zol.com.cn/2141/2140023/param.shtml',review:'https://www.asus.com.cn/laptops/for-gaming/tuf-gaming/asus-tuf-gaming-f16-2025/techspec/',find:'华硕列明 5070 笔记本显卡为 100 W 加 15 W 动态加速。未核到这款 275HX 与 5070 组合的持续双烤数据，现场验证后再定。'},
 {name:'ROG 魔霸 9　·　锐龙版',short:'魔霸 9',price:14999,cpu:'锐龙 9 9955HX',mem:16,card:'5070 Ti',vram:12,gpu:140,power:280,img:'rog13',src:'2025 年发布价',note:'公开双烤 20 分钟，GPU 约 132 W。建议升至 32 GB，升级费另询。',spec:'https://rog.asus.com.cn/laptops/rog-strix/rog-strix-g16-2025-g614/spec/',review:'https://m.ithome.com/mip/html/860648.htm',find:'按 G614FR9955-0EAGXHBBX21 规格。IT之家双烤 20 分钟测得 CPU 约 85 W、GPU 约 132 W。GPU 单烤约 139 W、84°C。原价为 16 GB 内存版的历史发布价，升级费用与现货待询。'}
];
const desktops13=gpu12.map((price,i)=>(price+base12)*gpuCount[i]);
let chosen13=0;
const machine13=i=>gpus12[i]+' × '+gpuCount[i]+' 台';
function paint13(){
 const x=notebooks13[chosen13];
 $$('[data-lap]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.lap===chosen13));
 $$('.product13 .jshot').forEach(el=>el.hidden=el.dataset.proof!==x.img);
 $('#laptop13').innerHTML='<strong>'+x.name+'</strong><div>'+x.cpu+'　·　'+x.mem+' GB 内存　·　1 TB</div><div>RTX '+x.card+' 笔记本版　·　'+x.vram+' GB 显存</div><div>显卡最高 '+x.gpu+' W　·　适配器 '+x.power+' W</div><div class="lapCost13"><b>¥ '+fmt(x.price)+'</b><small>'+x.src+'</small></div>';
 $('#load13').textContent=x.note;
 $('#total13').innerHTML=desktops13.map((d,i)=>'<div class="bill13"><span><b>方案 '+(i?'B':'A')+'　·　'+machine13(i)+' ＋ '+x.short+'</b><small>青岛 '+fmt(d)+' 元　＋　北京 '+fmt(x.price)+' 元'+(chosen13===2?'　·　未含升级':'')+'</small></span><strong>'+fmt(d+x.price)+' <small>元</small></strong></div>').join('');
}
$('#qdRows13').innerHTML=desktops13.map((d,i)=>{
 const secs=daily12(i,80)*gpuCount[i],gap=secs-4500;
 return '<button class="gpu13" data-open="'+(i?'s59':'s50')+'"><span><b>'+machine13(i)+'</b><small>台式机　·　每卡 '+(i?32:16)+' GB</small></span><span><b>'+fmt(secs)+' 秒 / 日</b><small class="'+(gap>0?'pass13':'slow13')+'">'+(gap>0?'高于目标 ':'低于目标 ')+fmt(Math.abs(gap))+' 秒</small></span><span><b>¥ '+fmt(d)+'</b><small>'+fmt(base12+gpu12[i])+' 元 / 台</small></span></button>';
}).join('');
$$('[data-lap]').forEach(el=>el.onclick=()=>{chosen13=+el.dataset.lap;paint13()});
$('#big13').onclick=()=>$('.product13 .jshot:not([hidden])').click();
info.hy13=()=>head('腾讯混元　·　从 720p 到 1080P')+p('选用 HunyuanVideo-1.5 的 720p 图生视频版本做对照。先从商品图生成 720p 镜头，再由官方配套的超分模型放大到 1080P。两步均占用时间，产能需按完整流程测试。')+table([
['文件大小','基础模型为 8.3B 参数，720p_i2v 主文件 33.3 GB。1080p_sr_distilled 另需 33.3 GB，两项共约 66.6 GB，另有编码器及缓存。'],
['试机配置','官方列出启用卸载时最低 14 GB 显存。建议用 5090 32 GB、64–96 GB 内存测试两阶段流程。不能从磁盘体积直接推算显存用量。'],
['输出上限','所列官方流程以 1080P 为目标。没有该工作流直接交付 2K 或 4K 的证据。另做放大时，需重新检验包装小字与运动边缘。']
])+links12([gh12+'Tencent-Hunyuan/HunyuanVideo-1.5','混元官方说明'],[hf12+'tencent/HunyuanVideo-1.5/tree/main/transformer/720p_i2v','基础权重'],[hf12+'tencent/HunyuanVideo-1.5/tree/main/transformer/1080p_sr_distilled','超分权重']);
info.svd13=()=>head('Stable Video Diffusion　·　低分辨率对照')+p('Stability AI 的 SVD-XT 用一张图片生成 25 帧，训练画幅为 1024 × 576。适合预览镜头运动，单独处理分辨率和帧数后才能考虑交付。')+table([
['文件与配置','svd_xt.safetensors 单文件约 9.56 GB。按本次备选主机中较低的一档，即 5080 16 GB 显存、64 GB 内存做对照。该配置是试机建议。'],
['1080P 以上','原始工作流没有对应的高清档。可以另接外部超分，放大后包装文字与细节仍需逐帧检查。没有把超分像素当作原始生成细节。'],
['用途边界','仅展示历史模型的能力差异，未用于产能或预算。商用前核对模型许可。']
])+links12([hf12+'stabilityai/stable-video-diffusion-img2vid-xt','官方说明'],[hf12+'stabilityai/stable-video-diffusion-img2vid-xt/blob/main/svd_xt.safetensors','主文件']);
info.stock13=()=>head('现有设备　·　保留与分工')+p('本例按现有设备 RTX 4060 和 RTX 2080 各一张。按标准桌面版各 8 GB 估算。实际型号、显存、系统内存及散热状态尚未现场核对。')+table([
['RTX 4060 × 1','优先安排小模型推理、脚本联调、素材整理与轻量三维预览。可按软件支持情况试低显存工作流。'],
['RTX 2080 × 1','安排素材检查、分镜预览、低复杂度渲染或备用。先核对驱动与所用版本的兼容情况。'],
['为何增购','本次 1080P 产能估算采用 16 GB 和 32 GB 单卡流程。两张独立 8 GB 卡不能直接合并为一张 16 GB 卡来跑同一任务。当前也没有验证它们能持续交付每天 4,500 秒可用素材。'],
['保留价值','低显存优化、卸载与分段可能运行部分模型。现有卡的试验产量暂不计入每日交付。北京新购笔记本用于移动创作，也不计入青岛批量产能。']
])+links12(['https://www.nvidia.cn/geforce/graphics-cards/40-series/rtx-4060-4060ti/','4060 规格'],['https://www.nvidia.com/content/nvidiaGDC/zz/en_ZZ/geforce/graphics-cards/rtx-2080.html','2080 规格'],[desk12,'分辨率与显存'],[ltx50,'5080 工作流'],[ltx59,'5090 工作流']);
info.compare13=()=>head('北京新媒体　·　三款游戏本')+p('只采购一台。先看显存能否装下常用场景，再看插电持续性能。显卡最高功耗含动态加速。适配器额定功率覆盖整机，不能作为显卡持续功率。')+notebooks13.map((x,i)=>h((i===0?'优先试机':i===1?'控制预算':'升级备选')+'　·　'+x.name)+table([
 ['参考价格','¥ '+fmt(x.price)+'　·　'+x.src+'　'+ref(website[x.img],'原始页面')],
 ['整机',x.cpu+'，'+x.mem+' GB 内存、1 TB 固态。RTX '+x.card+' 笔记本版、'+x.vram+' GB 显存，显卡最高 '+x.gpu+' W，适配器 '+x.power+' W。 '+ref(x.spec,'型号参数')],
 ['持续表现',x.find+'　'+ref(x.review,['用户验机记录','厂商配置表','IT之家评测'][i])]
])).join('')+h('选择依据')+p('优先试拯救者的 12 GB 显存与 32 GB 原配内存组合。若主要写脚本、做预览且重任务都回传青岛，可先试天选。魔霸的同配置有较完整的散热评测，升级前先核总价。')+p('两款中关村在线价格按页面主参考价计，不采用未验证的优惠。魔霸按 2025 年发布价占位。三款均需核实同型号现货、原装电源、含税价格及本地保修。没有同批故障率数据，短时测试只能说明样机表现。');
info.task13=()=>head('两地分工　·　采购验收')+table([
['北京策划','使用自有或已授权的脚本，整理编导结构、选题和品牌语气。先用小模型推理与样稿对比，再试 Qwen3-4B 等量化模型的小批量 LoRA 微调。上下文长度和批次从小开始，记录峰值显存。全模型训练不纳入笔记本预算。'],
['三维预演','由 Codex 辅助编写 Blender Python 脚本，布置产品、相机、灯光和动画。北京在 Blender 内做低采样预览、少量静帧和短镜头，复杂工程转青岛排队。脚本编写与场景渲染分别计时。'],
['青岛工程','搭建任务队列、版本管理和素材库。北京提交分镜及参考资产，青岛批量推理、重试和回传，北京确认合格片段并记录可用秒数。渲染与视频任务错峰。'],
['批量目标','按每天 100 条 × 45 秒全新生成估算，主表固定使用 80% 有效时间。两套工作流的短片计时不同，未扣废片、后期及共享时段。加做 30% 时需 5,850 秒，两案都需复用或扩容。'],
['北京试机','接原装适配器，用同一 Blender 场景循环渲染 30 分钟，再跑一组代表性文案任务。记录头尾用时、持续功耗、温度、噪声、显存和错误。确认无明显降速或崩溃，再判断是否适合办公室。'],
['青岛试机','对两套方案各做 24 小时同片验收，记录成功率、返工和实际可用秒数。达标标准是每日可用 4,500 秒。没有同条件实测前，不把公开样例当作交付承诺。']
])+links12(['https://docs.blender.org/manual/en/5.1/render/cycles/gpu_rendering.html','Blender GPU 渲染'],[hf12+'Qwen/Qwen3-4B','小模型示例'],[hf12+'docs/peft/developer_guides/quantization','量化微调说明']);
info.quote13=()=>head('两地合计　·　报价试算')+p('默认引用第 06 页的整机预算和当前所选游戏本。修改单价或填入内存升级费即可试算。仅本次有效，主表保留有出处的报价。')+'<div class="bform" id="cityCalc13">'+['5080 台式机单价 / 元','5090 台式机单价 / 元',notebooks13[chosen13].short+'整机 / 元','游戏本升级 / 元'].map((name,i)=>input12(name,[base12+gpu12[0],base12+gpu12[1],notebooks13[chosen13].price,0][i],'pc13_'+i)).join('')+'</div><div class="live12" id="result13" aria-live="polite"></div>'+p('两套方案任选其一。现有两张显卡继续使用，不重复计价。电费、维护、网络存储、人员和软件许可需另行核算。');
function quote13(){
 if(!$('#result13'))return;
 const list=Array.from(document.querySelectorAll('#cityCalc13 input'),el=>el.valueAsNumber);
 if(list.some(n=>!(n>=0&&Number.isFinite(n)))){$('#result13').textContent='请填写非负金额。';return}
 const [a,b,c,d]=list;
 $('#result13').innerHTML='方案 A　'+nm(a,2)+' × 2 ＋ '+nm(c+d,2)+' ＝ '+nm(2*a+c+d,2)+' 元<br>方案 B　'+nm(b,2)+' ＋ '+nm(c+d,2)+' ＝ '+nm(b+c+d,2)+' 元';
}
document.addEventListener('click',e=>{if(e.target.closest('[data-open="quote13"]'))quote13()});
document.addEventListener('input',e=>{if(e.target.closest('#cityCalc13'))quote13()});
paint13();

models12();refresh();
})();
