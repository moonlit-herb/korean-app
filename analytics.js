// 利用状況の統計 (GA4)。「許可する」を選んだ人の分だけ集める。
// ほかの分析ツールに替えるときは、このファイルだけを直せばよい。
{
const ID='G-951NR1Y9JM',KEY='ko-nosub-stats',LIVE=location.hostname==='moonlit-herb.github.io';
const $=i=>document.getElementById(i);
let choice='',loaded=false;
try{choice=localStorage.getItem(KEY)||''}catch{}
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments)}
const start=()=>{
  window['ga-disable-'+ID]=false;
  if(loaded||!LIVE)return;loaded=true;
  gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
  gtag('js',new Date());
  gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
  const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(s);
};
const stop=()=>{
  window['ga-disable-'+ID]=true;
  for(const c of document.cookie.split(';')){const n=c.split('=')[0].trim();if(/^_ga/.test(n))for(const d of['',';domain='+location.hostname,';domain=.'+location.hostname])document.cookie=n+'=;max-age=0;path=/'+d}
};
// 送るのは操作の名前だけ。入力した文字や問題の内容は送らない。
window.track=name=>{if(choice==='yes'&&loaded)gtag('event',name)};
const draw=()=>{
  $('ask').hidden=!!choice;
  $('ststate').textContent=choice==='yes'?'いまは許可しています。':'いまは送っていません。';
  $('stbtn').textContent=choice==='yes'?'統計を止める':'統計を許可する';
};
const set=v=>{choice=v;try{localStorage.setItem(KEY,v)}catch{}
  if(v==='yes'){start();track('open_'+(location.hash.slice(1)||'cards'))}else stop();draw()};
$('ayes').onclick=()=>set('yes');$('ano').onclick=()=>set('no');
$('stbtn').onclick=()=>set(choice==='yes'?'no':'yes');
if(choice==='yes')start();
draw();
}
