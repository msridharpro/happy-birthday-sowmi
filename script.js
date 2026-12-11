const song=document.getElementById("birthdaySong");
let musicStarted=false;

function restoreMusicPosition(){
  if(!song)return;
  const savedPosition=Number(sessionStorage.getItem("bgSongPosition"));
  if(savedPosition>0){
    const applyPosition=()=>{if(savedPosition<song.duration)song.currentTime=savedPosition};
    if(song.readyState>=1)applyPosition();
    else song.addEventListener("loadedmetadata",applyPosition,{once:true});
  }
}

async function startMusic(){
  if(!song)return;
  restoreMusicPosition();
  try{
    await song.play();
    musicStarted=true;
  }catch(error){}
}

if(song){
  song.volume=1;
  window.addEventListener("load",startMusic,{once:true});
  song.addEventListener("playing",()=>{
    musicStarted=true;
  });
  window.addEventListener("pagehide",()=>{
    if(Number.isFinite(song.currentTime)&&song.currentTime>0){
      sessionStorage.setItem("bgSongPosition",String(song.currentTime));
    }
  });
  window.addEventListener("beforeunload",()=>{
    if(Number.isFinite(song.currentTime)&&song.currentTime>0){
      sessionStorage.setItem("bgSongPosition",String(song.currentTime));
    }
  });
}

["pointerdown","keydown","touchstart"].forEach(type=>{
  document.addEventListener(type,()=>{
    if(!musicStarted&&song)startMusic();
  },{once:true,passive:true});
});

function celebrate(count=65){
  const box=document.getElementById("confetti");
  if(!box)return;
  const palette=["#ff6f9f","#ffd36e","#9b8cff","#72c9c0","#ff9671","#ffffff"];
  for(let i=0;i<count;i++){
    const bit=document.createElement("i");
    bit.className="confetti-bit";
    bit.style.left=Math.random()*100+"%";
    bit.style.background=palette[Math.floor(Math.random()*palette.length)];
    bit.style.animationDelay=Math.random()*0.8+"s";
    bit.style.animationDuration=(2.3+Math.random()*2)+"s";
    box.appendChild(bit);
    setTimeout(()=>bit.remove(),5000);
  }
}

function launchFirework(x,y){
  const box=document.getElementById("confetti");
  if(!box)return;
  const palette=["#ff4d8d","#ffd36e","#76d7c4","#a78bfa","#70b7ff","#ffffff"];
  const firework=document.createElement("span");
  firework.className="firework";
  firework.style.left=x+"px";
  firework.style.top=y+"px";
  box.appendChild(firework);
  for(let i=0;i<24;i++){
    const angle=(Math.PI*2*i)/24;
    const distance=38+Math.random()*58;
    const particle=document.createElement("i");
    particle.className="firework-particle";
    particle.style.setProperty("--spark",palette[Math.floor(Math.random()*palette.length)]);
    particle.style.setProperty("--x",Math.cos(angle)*distance+"px");
    particle.style.setProperty("--y",Math.sin(angle)*distance+"px");
    particle.style.animationDelay=(Math.random()*0.08)+"s";
    firework.appendChild(particle);
  }
  setTimeout(()=>firework.remove(),1500);
}

function startWelcomeCelebration(){
  if(!document.querySelector(".hero")||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const box=document.getElementById("confetti");
  if(!box)return;

  celebrate(160);

  const glow=document.createElement("div");
  glow.className="celebration-glow";
  box.appendChild(glow);
  setTimeout(()=>glow.remove(),2200);

  const burstPositions=[
    [0.18,0.28],[0.82,0.24],[0.5,0.18],
    [0.28,0.42],[0.72,0.38],[0.5,0.30]
  ];
  burstPositions.forEach((position,index)=>{
    setTimeout(()=>{
      launchFirework(window.innerWidth*position[0],window.innerHeight*position[1]);
    },350+index*280);
  });
}

window.addEventListener("load",()=>{
  if(document.querySelector(".hero")){
    startWelcomeCelebration();
  }else{
    startPageConfettiRain();
  }
});

function startPageConfettiRain(){
  const box=document.getElementById("confetti");
  if(!box||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;

  for(let wave=0;wave<3;wave++){
    setTimeout(()=>celebrate(wave===0?100:55),wave*900);
  }

  let rainInterval=setInterval(()=>{
    if(document.visibilityState==="visible")celebrate(18);
  },1800);

  setTimeout(()=>clearInterval(rainInterval),12000);
}
