const song=document.getElementById("birthdaySong");
let musicStarted=false;

function startBackgroundSlideshow(){
  const photos=[
    "001.jpg",
    "0G8A2128.JPG",
    "0G8A9104.JPG",
    "0G8A9105.JPG",
    "IMG20240127132442.jpg",
    "IMG20240204060415.jpg",
    "IMG20240206082057.jpg",
    "IMG20240214203252.jpg",
    "IMG20240214210824.jpg",
    "IMG20240322190606.jpg",
    "IMG20240322191309.jpg",
    "IMG20240411161106_01.jpg",
    "IMG20240414184239.jpg",
    "IMG20240414184252.jpg",
    "IMG20240714180658.jpg",
    "IMG20240714180849.jpg",
    "IMG20240721194538.jpg",
    "IMG20240816192409.jpg",
    "IMG20241218174322.jpg",
    "IMG20241218175607.jpg",
    "IMG20250519175019.jpg",
    "IMG20250520134803.jpg",
    "IMG20260125075639.jpg",
    "IMG20260125075815.jpg",
    "IMG20260411230859.jpg",
    "IMG20260411230911.jpg",
    "IMG20260411230932.jpg",
    "IMG20260411231000.jpg",
    "IMG20261108104239.jpg",
    "IMG20261108113534.jpg",
    "IMG20261108113537.jpg",
    "IMG20261108113549.jpg",
    "IMG20261108113725.jpg",
    "IMG20261108113737.jpg",
    "IMG20261108113751.jpg",
    "IMG20261108113753.jpg",
    "IMGL8831.JPG",
    "IMG_20240521_113312.jpg",
    "IMG_20240612_073549.jpg",
    "IMG_20241218_103427665_HDR.jpg",
    "IMG_20241218_103616137_HDR.jpg",
    "IMG_20241218_173024951_AE.jpg",
    "IMG_20250519_200558249_HDR.jpg"
  ];
  const slideshow=document.createElement("div");
  slideshow.id="backgroundSlideshow";
  slideshow.setAttribute("aria-hidden","true");
  const frames=[document.createElement("img"),document.createElement("img")];
  frames.forEach(frame=>slideshow.appendChild(frame));
  document.body.prepend(slideshow);

  let photoIndex=0;
  let activeFrame=0;
  const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const showNextPhoto=()=>{
    photoIndex=(photoIndex+1)%photos.length;
    const nextFrame=1-activeFrame;
    const frame=frames[nextFrame];
    frame.onload=()=>{
      frame.onload=null;
      frame.onerror=null;
      frame.classList.add("active");
      frames[activeFrame].classList.remove("active");
      activeFrame=nextFrame;
      if(!reducedMotion)setTimeout(showNextPhoto,2000);
    };
    frame.onerror=()=>{
      frame.onload=null;
      frame.onerror=null;
      console.error("Could not load background photo:",photos[photoIndex]);
      if(!reducedMotion)setTimeout(showNextPhoto,2000);
    };
    frame.src="./photos/bg/"+photos[photoIndex];
  };

  frames[0].onload=()=>{
    frames[0].classList.add("active");
    if(!reducedMotion)setTimeout(showNextPhoto,2000);
  };
  frames[0].onerror=()=>{
    console.error("Could not load background photo:",photos[0]);
    if(!reducedMotion)showNextPhoto();
  };
  frames[0].src="./photos/bg/"+photos[0];
}

startBackgroundSlideshow();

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
  }catch(error){
    if(error.name!=="NotAllowedError"&&error.name!=="AbortError"){
      console.error("Could not start the birthday music:",error);
    }
  }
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
  if(!document.querySelector(".letter-card")||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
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
  if(document.querySelector(".letter-card")){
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
