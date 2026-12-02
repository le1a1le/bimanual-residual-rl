"use strict";
const taskList = [
 {id:'threading',label:'Threading'},
 {id:'box-cleanup',label:'Box Cleanup'},
 {id:'lift',label:'Two-arm Lift'},
 {id:'peg-in-hole',label:'Peg-in-hole'}
];
const methodList = {
 baseline:[['diffusion','Diffusion Policy'],['dagger','DAgger'],['rlpd','RLPD'],['ours','Ours']],
 ablation:[['residual_td3','Residual TD3'],['residual_td3_vbc','Residual TD3 + VBC'],['ours','Ours']],
 real:[['diffusion','Diffusion Policy'],['dagger','DAgger'],['rlpd','RLPD'],['residual_td3','Residual TD3'],['ours','Ours']]
};
function element(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;}
document.querySelectorAll('[data-video-group]').forEach(group=>{
 const kind=group.dataset.videoGroup;
 const tasks=kind==='real'?[{id:'peg-in-hole',label:'Peg-in-hole insertion'},{id:'tube-cleaning',label:'Tube Cleaning'}]:taskList;
 tasks.forEach(task=>{
  const row=element('section','video-task-row');
  const header=element('div','video-row-header');
  header.append(element('h3','',task.label));
  const actions=element('div','row-actions');
  const play=element('button','row-control','Play row');play.type='button';play.setAttribute('aria-label','Play all '+task.label+' '+kind+' videos');
  const pause=element('button','row-control','Pause row');pause.type='button';pause.setAttribute('aria-label','Pause all '+task.label+' '+kind+' videos');
  actions.append(play,pause);header.append(actions);row.append(header);
  const grid=element('div','video-grid video-grid-'+kind);
  methodList[kind].forEach(([id,label])=>{
   const media=window.PROJECT_VIDEOS?.[kind]?.[task.id]?.[id];
   const card=element('article','video-card'+(id==='ours'?' ours':''));
   const title=element('h4','video-label',label);card.append(title);
   if(media?.src){
    const video=element('video');video.controls=true;video.muted=true;video.loop=true;video.playsInline=true;video.preload='none';video.src=media.src;video.poster=media.poster;
    video.setAttribute('aria-label',task.label+' — '+label+' demonstration');
    const fallback=element('a','', 'Open video');fallback.href=media.src;video.append(fallback);
    video.addEventListener('error',()=>{
     const error=element('p','video-error','This video could not be played. ');const link=element('a','','Open the video file');link.href=media.src;link.target='_blank';link.rel='noopener';error.append(link);card.append(error);
    },{once:true});
    card.append(video);
   }else card.append(element('p','video-error','Video unavailable'));
   grid.append(card);
  });
  row.append(grid);group.append(row);
  play.addEventListener('click',()=>{
   const videos=[...row.querySelectorAll('video')];
   videos.forEach(v=>{v.currentTime=0;v.muted=true;});
   Promise.allSettled(videos.map(v=>v.play())).then(results=>{
    let message=row.querySelector('.playback-message');
    if(results.some(r=>r.status==='rejected')){
     if(!message){message=element('p','playback-message','Use the individual video controls if your browser limits simultaneous playback.');message.setAttribute('role','status');row.append(message);}
    }else if(message)message.remove();
   });
  });
  pause.addEventListener('click',()=>row.querySelectorAll('video').forEach(v=>v.pause()));
 });
});
document.querySelectorAll('[data-tabs]').forEach(group=>{
 const list=group.querySelector('[role="tablist"]');const tabs=[...list.querySelectorAll('[role="tab"]')];
 function activate(index,focus=false){
  group.querySelectorAll('video').forEach(v=>v.pause());
  tabs.forEach((tab,i)=>{const selected=i===index;tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;document.getElementById(tab.getAttribute('aria-controls')).hidden=!selected;});
  if(focus)tabs[index].focus();
 }
 tabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>activate(index));
  tab.addEventListener('keydown',event=>{
   const keys={ArrowRight:(index+1)%tabs.length,ArrowLeft:(index+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1};
   if(event.key in keys){event.preventDefault();activate(keys[event.key],true);}
  });
 });
});
const dialog=document.getElementById('figure-dialog');
document.querySelectorAll('[data-figure]').forEach(button=>button.addEventListener('click',()=>{
 const im=document.getElementById('dialog-image');im.src=button.dataset.figure;im.alt=button.querySelector('img').alt;
 document.getElementById('dialog-caption').textContent=button.dataset.caption;dialog.showModal();
}));
document.getElementById('close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});

// Publication metadata intentionally stays blank until supplied by the authors.
const copyCitation = document.getElementById('copy-citation');
copyCitation.addEventListener('click', async () => {
 const text = document.getElementById('citation-text').textContent;
 const status = document.getElementById('citation-status');
 try {
  await navigator.clipboard.writeText(text);
  status.textContent = 'BibTeX draft copied. Publication details are still to be added.';
 } catch {
  const range = document.createRange();
  range.selectNodeContents(document.getElementById('citation-text'));
  const selection = window.getSelection();
  selection.removeAllRanges(); selection.addRange(range);
  status.textContent = 'Draft selected. Copy it with your keyboard.';
 }
});
