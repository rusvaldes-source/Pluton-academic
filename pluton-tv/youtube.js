'use strict';
function youtubeSource(url){
  const {hostname,pathname,searchParams}=new URL(url);
  const path=pathname.split('/').filter(Boolean);
  let id;
  if(hostname==='youtu.be')id=path.length===1?path[0]:null;
  else if(['youtube.com','www.youtube.com','m.youtube.com','www.youtube-nocookie.com','youtube-nocookie.com'].includes(hostname)){
    if(pathname==='/watch')id=searchParams.get('v');
    else if(path.length===2&&['embed','shorts','live'].includes(path[0]))id=path[1];
  }else return null;
  return {id:/^[\w-]{11}$/.test(id||'')?id:null};
}

function createYouTubeFrame(id, {api=false, language='es'}={}) {
  const iframe=document.createElement('iframe');
  iframe.title='YouTube · PLUTÓN TV';
  iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
  iframe.allowFullscreen=true;
  iframe.referrerPolicy='strict-origin-when-cross-origin';
  iframe.src='https://www.youtube.com/embed/'+id+'?'+new URLSearchParams({
    enablejsapi:api?'1':'0',origin:location.origin,playsinline:'1',rel:'0',hl:language
  });
  return iframe;
}
