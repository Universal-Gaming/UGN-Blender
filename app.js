const arrow = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>';
const book = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 6Q6 3 2 5v14q5-2 10 1 5-3 10-1V5q-4-2-10 1v14"/></svg>';
const platforms = [
 ['Windows','x64','EXE','Windows-x64-Setup.exe','<path d="M2 2h9v9H2zm11 0h9v9h-9zM2 13h9v9H2zm11 0h9v9h-9z"/>'],
 ['Android','ARM64','APK','Android-arm64.apk','<path fill-rule="evenodd" d="M1 18a11 11 0 0 1 22 0H1m6-4a1 1 0 1 0 2 0 1 1 0 1 0-2 0m8 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0"/><path stroke="currentColor" stroke-width="1.4" stroke-linecap="round" d="M7 9 4.5 5M17 9l2.5-4"/>']
];
const hero = `<section class="hero">
<div><div class="label">UGN Studios <span></span> Preview 1</div>
<h1>Create<br><em>Without Limits.</em></h1>
<p>Model, animate and render in UGN Model Engine, an open-source 3D creation suite for Windows and Android.</p>
<div class="row"><a class="btn primary" href="#download">${arrow} Downloads</a><a class="btn" href="#wiki">${book} Read the wiki</a></div></div>
<img class="art" src="orbit.svg" alt="" fetchpriority="high"></section>`;
const downloads = `<section id="download"><div class="row title"><h2>Preview 1 downloads</h2><span>Total downloads: <b id="total">—</b></span></div>
<div class="grid">${platforms.map(([name,cpu,type,],i)=>`<section class="panel" id="${name}">
<div class="row"><svg width="42" height="42" viewBox="0 0 24 24" fill="currentColor">${platforms[i][4]}</svg>
<div><h3>${name}</h3><small>${cpu} &nbsp;·&nbsp; ${type}</small></div>
<div class="action">${link(docs+'PREVIEW-1-STATUS.md','Build status →','btn')}</div></div>
<div class="row info"><span>Downloads: <b>—</b></span><span class="state">Checking GitHub…</span></div></section>`).join('')}</div>
<p id="notice" role="status">Checking public releases…</p></section>`;
const grid = items => '<div class="grid">'+items.map(([title,body])=>`<section class="panel"><h3>${title}</h3><p>${body}</p></section>`).join('')+'</div>';
const pages = {
 home:()=>hero+downloads+`<section class="row more"><div><h2>Explore the 3D viewport</h2><p>Practice orbiting, transforming objects and setting keyframes in a browser exercise.</p></div>${link('#demo','Try the demo →','btn')}</section>`,
 features:()=>'<h1>Features</h1><p>These tools come from Blender. Availability and performance in Preview 1 vary by platform.</p>'+grid(F)+link('#demo','Try the viewport exercise →','btn'),
 demo:()=>`<h1>Viewport exercise</h1><p>This browser demo runs in memory and cannot save BLEND files. Drag to orbit, scroll or pinch to zoom, and tap an object to select it. Choose Move, Rotate or Scale and drag to transform.</p><iframe title="Interactive 3D exercise" src="demo.html"></iframe>`,
 roadmap:()=>`<h1>Roadmap</h1>${grid([['Windows x64','The native editor passed a background render and project save test. Interactive installer and GPU testing remain.'],['Android ARM64','The renamed APK passed ARM64 and signature checks. Gesture, project and foldable display tests remain.'],['Preview 1','Test project exchange between platforms, verify installation and complete the corresponding-source review.'],['Future tools','Explore Minecraft models, Bedrock geometry and game asset workflows for Godot and Unreal Engine.']])}${link(docs+'PREVIEW-1-STATUS.md','Engineering status →')}`,
 about:()=>`<h1>About UGN Studios</h1><p>UGN Studios develops games, creative software and tools for developers. UGN Model Engine brings the Blender workflow to desktop and mobile with the UGN Cosmic theme.</p><div class="row">${link('https://universal-gaming.github.io/UGN-Links/','UGN Studios projects →','btn')}${link(gh+'/issues','Report an issue →','btn')}${link('#licensing','UGN Studios licensing')}</div><h2>Site statistics</h2><span id="visits" title="Page loads including repeat visits">Visitors: —</span><p>The visitor badge requests an image from hits.sh once per site load, including repeat visits. The service receives your network address. Switching wiki pages does not add a visit. Download counts come from public GitHub Release assets and include repeat downloads.</p>`,
 licensing:()=>`<h1>UGN Studios licensing</h1>
 <p>© 2026 UGN Studios for original contributions to UGN Model Engine. This independent project builds on ${link('https://www.blender.org/','Blender')}. The Blender Foundation and upstream contributors retain their rights.</p>
 <h2>What you can do with the editor</h2>
 <p>Use it for personal or commercial work. UGN Studios provides its original editor code, UGN Cosmic theme and application artwork under the ${link('https://www.gnu.org/licenses/gpl-3.0.html','GNU GPL version 3 or later')}. You can study, modify and share the software under those terms. If you distribute covered binaries, preserve notices and provide corresponding source as the GPL requires.</p>
 <h2>Your projects</h2>
 <p>UGN Studios claims no ownership of your models, animations or renders. Simply using the editor doesn’t put your projects under the GPL. Check the licenses for any assets, fonts or scripts you include.</p>
 <h2>Names and affiliation</h2>
 <p>UGN Model Engine is independently developed by UGN Studios based on Blender. UGN Studios does not claim Blender Foundation endorsement. Branding adds no restrictions to GPL rights.</p>
 <h2>Wiki and demo</h2>
 <p>UGN Studios adapted the ${link('https://docs.blender.org/manual/en/latest/','Blender Manual')} by the Blender Documentation Team with new exercises and platform notes. Wiki lesson text is available under ${link('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0')}. Credit the authors, link the license, identify changes and share adaptations under the same terms. The demo uses ${link('https://github.com/mrdoob/three.js/blob/r128/LICENSE','Three.js under the MIT license')}.</p>
 <div class="row">${link(docs+'UGN-LICENSING.md','UGN Studios notice →','btn')}${link(docs+'THIRD-PARTY-NOTICES.md','Third-party notices →','btn')}</div>`
};
const prefix = 'UGN-Model-Engine-Preview-1-';
const portable = prefix+'Windows-x64-Portable.zip';
// The owner opens a private link. Never accept an arbitrary download host.
// The preview service authenticates downloads. Its address stays out of the repository.
let ownerOrigin;
async function privateDownloads(notice){
 const match=location.hash.match(/^#download~([a-f0-9]{32})$/);
 if(match && globalThis.crypto?.subtle){
  const origin='https://'+match[1]+'--3000--preview.chatgpt.site';
  const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(origin));
  const fingerprint=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
  if(!notice.isConnected)return true;
  if(fingerprint==='e8fd1a13fb500b6f687dacc0c421509611e53d8ae275e623b43cd29f13fc9ad6')ownerOrigin=origin;
 }
 if(!ownerOrigin)return false;
 const file=(name,title,style='')=>link(ownerOrigin+'/'+name,title,style);
 $('#download .title span').textContent='Private owner testing';
 $('#Android .action').innerHTML=file('model/'+prefix+platforms[1][3],arrow+' Download APK','btn primary');
 $('#Android .info').innerHTML='ARM64 · 285 MB '+file('model/UGN-Model-Engine-Android-Test.zip','ZIP fallback')+' '+file('model/SHA256SUMS','SHA-256');
 $('#Windows .action').innerHTML=file('model/'+prefix+platforms[0][3],arrow+' Download EXE','btn primary');
 $('#Windows .info').innerHTML='x64 · 230 MB '+link(gh+'/actions/runs/51790585784','Build log →')+' '+file('model/Windows-SHA256SUMS','SHA-256')+' · '+file('model/'+prefix+'Windows-source.tar.gz','Windows source');
 notice.innerHTML='UGN Model Engine Preview 1 · Internal testing only. Android updates the existing app. Back up projects first. Sign in with the preview owner account. '+file('model/OWNER-TEST.md','Android test instructions')+' · '+file('model/'+prefix+'Android-source.tar.gz','Android source snapshot');
 return true;
}
let pending;
let lastCheck=0;
async function releases(){
 const result=[];
 for(let page=1;;page++){
  const r=await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100&page=${page}`,{signal:AbortSignal.timeout(10000)});
  if(!r.ok) throw Error('GitHub unavailable');
  const list=await r.json();
  result.push(...list.filter(x=>!x.draft));
  if(list.length<100) return result;
 }
}
async function updateDownloads(){
 const notice=$('#notice');
 try{
  if(await privateDownloads(notice))return;
  if(!pending || Date.now()-lastCheck>60000){
   pending=releases();
   lastCheck=Date.now();
  }
  const list=await pending;
  if(!notice.isConnected)return;
  let total=0, available=false;
  for(const [name,,,suffix] of platforms){
   const panel=$('#'+name);
   const names=[prefix+suffix];
   if(name==='Windows')names.push(portable);
   let count=0, active=false;
   for(const release of list){
    const assets=release.assets.filter(a=>a.state==='uploaded'&&a.size>0&&a.browser_download_url.startsWith(gh+'/releases/download/'));
    const packages=assets.filter(a=>names.includes(a.name));
    count+=packages.reduce((n,a)=>n+a.download_count,0);
    const sums=assets.find(a=>a.name==='SHA256SUMS');
    const source=assets.find(a=>a.name===prefix+name+'-source.tar.gz');
    if(active||!sums||!source||!packages.length)continue;
    active=available=true;
    const action=panel.querySelector('.action');
    action.replaceChildren();
    for(const a of packages){
     const btn=document.createElement('a');
     btn.className='btn primary';
     btn.href=a.browser_download_url;
     btn.textContent='Download '+a.name.split('.').pop().toUpperCase();
     action.append(btn);
    }
    const checksum=document.createElement('a');
    checksum.href=sums.browser_download_url;
    checksum.textContent='SHA-256';
    const code=document.createElement('a');
    code.href=source.browser_download_url;
    code.textContent='Source';
    panel.querySelector('.state').replaceChildren(checksum,' · ',code);
   }
   if(!active) panel.querySelector('.state').textContent='No public build yet';
   panel.querySelector('b').textContent=count.toLocaleString();
   total+=count;
  }
  $('#total').textContent=total.toLocaleString();
  notice.innerHTML=available?'Verify the SHA-256 checksum before installing. '+link(gh+'/releases','Release notes →'):
    'Windows and Android builds are currently private. Public packages are awaiting licensing review. '+link('#licensing','UGN Studios licensing →');
 }catch{
  pending=null;
  if(!notice.isConnected)return;
  document.querySelectorAll('.state').forEach(s=>s.textContent='Status unavailable');
  document.querySelectorAll('.action').forEach(el=>el.innerHTML=link(gh+'/releases','Check releases →','btn'));
  notice.innerHTML='Could not load download totals. '+link(gh+'/releases','Check GitHub Releases →');
 }
}
const badge=new Image();
function showVisits(){
 const target=$('#visits');
 if(target && badge.naturalWidth) target.replaceChildren(badge);
}
function route(){
 const k=location.hash.startsWith('#download~')?'download':location.hash.slice(1)||'home', wk=k==='wiki'||k.startsWith('wiki-');
 const page=k==='download'?'home':k;
 if(wk) wiki(k);
 else $('#main').innerHTML=Object.hasOwn(pages,page)?pages[page]():'<h1>Page not found</h1>'+link('#home','Return home');
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+(wk?'wiki':page)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 showVisits();
 if($('#notice'))updateDownloads();
 if(k==='download')$('#download').scrollIntoView();else scrollTo(0,0);
}
addEventListener('hashchange',route);
route();
if(location.hostname==='universal-gaming.github.io'){
 badge.alt='Visitors: —';
 badge.onload=showVisits;
 badge.referrerPolicy='no-referrer';
 badge.src='https://hits.sh/universal-gaming.github.io/UGN-Blender.svg?view=total&style=flat-square&label=Visitors%3A&color=623db6&labelColor=2d3858';
}
