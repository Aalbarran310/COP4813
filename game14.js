const canvas=document.getElementById('game'),ctx=canvas.getContext('2d'),W=1000,H=560,$=id=>document.getElementById(id);
const worlds=[
{title:'☁️ CLOUD CITY',tip:'Networks connect devices so they can share files, printers, and information.',objective:'Collect all 10 crystals, then answer the Cloud City question.',sky:['#69cfff','#e7fbff'],hills:'#93dfa7',ground:'#54bd7c',platform:'#f6c36e',length:2780,spawn:[35,400],checkpoint:1380,portal:2680,
plats:[[0,475,300],[350,420,130],[535,350,125],[720,405,145],[930,315,135],[1125,390,140],[1340,330,150],[1550,420,135],[1745,345,150],[1955,285,135],[2150,380,145],[2360,320,130],[2550,420,230]],
moving:[{x:800,y:255,w:105,h:16,axis:'y',range:55,speed:1.15,phase:0},{x:2240,y:245,w:105,h:16,axis:'x',range:65,speed:1.25,phase:1}],
springs:[[680,385],[1695,325],[2490,400]],
chips:[[105,425],[390,370],[575,300],[775,355],[980,265],[1175,340],[1390,280],[1600,370],[1800,295],[2010,235]],
enemies:[460,860,1270,1660,2070,2450],power:[1480,270],checkpointX:1390,portalY:365},
{title:'🖥️ SERVER CITADEL',tip:'A server provides files or services to other computers on a network.',objective:'Climb the server towers, dodge extra glitches, collect all 10 crystals, and pass the security question.',sky:['#17183f','#55408f'],hills:'#332d70',ground:'#252653',platform:'#54d6d0',length:3100,spawn:[35,400],checkpoint:1580,portal:2980,
plats:[[0,475,185],[225,405,88],[365,325,82],[500,245,88],[645,365,82],[785,285,82],[925,205,88],[1075,330,82],[1215,420,100],[1390,345,82],[1535,255,88],[1680,170,82],[1825,300,82],[1970,390,90],[2120,300,82],[2265,210,82],[2410,125,90],[2570,260,82],[2730,370,90],[2900,445,200]],
moving:[{x:590,y:300,w:82,h:15,axis:'y',range:62,speed:1.8,phase:1},{x:1140,y:245,w:82,h:15,axis:'x',range:75,speed:1.9,phase:2},{x:1740,y:220,w:80,h:15,axis:'y',range:70,speed:1.75,phase:0},{x:2320,y:165,w:82,h:15,axis:'x',range:82,speed:2.0,phase:1}],
springs:[[485,215],[1190,390],[2050,270],[2650,230]],
chips:[[85,425],[255,365],[395,285],[535,205],[675,325],[955,165],[1245,380],[1565,215],[2295,170],[2760,330]],
enemies:[330,700,1040,1370,1640,1920,2200,2490,2810],power:[1850,245],checkpointX:1590,portalY:365},
{title:'🌋 VPN VOLCANO',tip:'A VPN creates an encrypted tunnel that helps protect data between remote devices and a private network.',objective:'Climb the volcanic spires, cross moving lava bridges, collect all 10 crystals, and answer the VPN question.',sky:['#24133f','#a83c49'],hills:'#632b4b',ground:'#391d38',platform:'#ff9c52',length:3260,spawn:[35,400],checkpoint:1650,portal:3140,
plats:[[0,475,175],[220,405,72],[355,315,68],[490,225,72],[635,345,68],[775,250,66],[915,165,70],[1060,295,66],[1200,395,72],[1350,305,66],[1490,215,68],[1640,360,72],[1790,275,66],[1940,185,68],[2090,320,66],[2240,415,72],[2390,320,66],[2540,225,68],[2690,135,70],[2840,280,68],[3000,405,220]],
moving:[{x:565,y:285,w:68,h:15,axis:'y',range:72,speed:2.0,phase:1},{x:1110,y:220,w:70,h:15,axis:'x',range:85,speed:2.2,phase:2},{x:1740,y:215,w:68,h:15,axis:'y',range:78,speed:2.1,phase:0},{x:2350,y:255,w:70,h:15,axis:'x',range:90,speed:2.3,phase:1},{x:2770,y:195,w:68,h:15,axis:'y',range:75,speed:2.0,phase:2}],
springs:[[475,195],[895,135],[1335,275],[1905,155],[2505,195],[2955,385]],
chips:[[85,425],[250,355],[385,265],[520,175],[805,200],[1090,245],[1380,255],[1790,225],[2240,365],[2690,85]],
enemies:[320,590,850,1120,1430,1710,2010,2290,2580,2890],power:[2600,155],checkpointX:1660,portalY:350}
]
const worldLessons=[
[
"Clue 1: Linux uses the ip command to inspect and manage network settings.",
"Clue 2: The route subcommand displays routing information.",
"Clue 3: The get action asks Linux which route it would use for a destination.",
"Clue 4: The destination in this task is the public DNS address 8.8.8.8.",
"Clue 5: The command begins with ip, followed by a space.",
"Clue 6: Place route after ip.",
"Clue 7: Place get after route.",
"Clue 8: Add a space before the destination address.",
"Clue 9: Keep the destination IP address at the end.",
"Clue 10: Assemble the command as ip route get 8.8.8.8."
],
[
"Clue 1: systemctl is used to inspect and manage services that run on Linux.",
"Clue 2: The status action displays whether a service is running or has failed.",
"Clue 3: Checking service status requires the service's unit name.",
"Clue 4: The web server in this task is Apache.",
"Clue 5: On this system, its service unit is named apache2.",
"Clue 6: Use sudo because service administration requires elevated privileges.",
"Clue 7: Put sudo first, followed by systemctl.",
"Clue 8: Put status after systemctl.",
"Clue 9: Put apache2 last as the service name.",
"Clue 10: Assemble the command as sudo systemctl status apache2."
],
[
"Clue 1: UFW is a Linux tool for managing firewall rules.",
"Clue 2: The allow action creates a rule that permits matching traffic.",
"Clue 3: WireGuard commonly listens on UDP port 51820.",
"Clue 4: Include the port number followed by /udp to specify the protocol.",
"Clue 5: Firewall configuration requires administrator privileges.",
"Clue 6: Put sudo before ufw.",
"Clue 7: Put allow after ufw.",
"Clue 8: The final argument must be 51820/udp.",
"Clue 9: Keep the command name, action, and port/protocol in that order.",
"Clue 10: Assemble the command as sudo ufw allow 51820/udp."
]
];
const finalQuestions=[
 {prompt:"BYTE'S TASK: A workstation cannot reach the internet. Use the Linux ip command to display the route the computer would use to reach the public DNS address 8.8.8.8. Enter the complete command.",task:"ip route get 8.8.8.8",explain:"ip route get 8.8.8.8 asks Linux to look up the route it would use to reach that destination. This helps troubleshoot routing and gateway problems."},
 {prompt:"BYTE'S TASK: The school website may be offline. Use systemctl with administrator privileges to check the current status of the Apache web server service. Enter the complete command.",task:"sudo systemctl status apache2",explain:"sudo systemctl status apache2 checks whether the Apache web server service is active, inactive, or failed."},
 {prompt:"BYTE'S TASK: Secure the VPN gateway by adding a UFW firewall rule that allows WireGuard traffic on UDP port 51820. Enter the complete command.",task:"sudo ufw allow 51820/udp",explain:"This adds a UFW rule allowing UDP traffic on port 51820, the default WireGuard listening port."}
];
let clueJournal=[],questionOpen=false,questionRemaining=30,questionAnswered=false,questionRaf=0;

let world=0,score=0,lives=3,player,camera=0,platforms=[],moving=[],springs=[],chips=[],enemies=[],powerup,checkpointX=0,checkpointReached=false,portalOpen=false,active=false,paused=false,last=0,raf=0,keys={},touch={left:false,right:false},particles=[],worldStartScore=0,toastTimer=null,soundOn=true,audioCtx=null,resultAction=null;
function sound(freq=500,duration=.09,type='sine'){if(!soundOn)return;try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();let o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.08,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+duration);o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+duration);}catch(e){}}
// Original looping chiptune music generated with Web Audio (no external audio files).
const musicNotes=[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46,523.25,659.25,783.99,987.77,880,783.99,659.25,587.33];
let musicTimer=null,musicStep=0;
function playMusicNote(freq,duration=.16,volume=.025,wave='triangle'){
 if(!soundOn)return;
 try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();const when=audioCtx.currentTime,osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.type=wave;osc.frequency.setValueAtTime(freq,when);gain.gain.setValueAtTime(.0001,when);gain.gain.exponentialRampToValueAtTime(volume,when+.018);gain.gain.exponentialRampToValueAtTime(.0001,when+duration);osc.connect(gain);gain.connect(audioCtx.destination);osc.start(when);osc.stop(when+duration+.025);}catch(e){}
}
function startMusic(){
 if(!soundOn||musicTimer)return;
 try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();audioCtx.resume();}catch(e){}
 musicStep=0;
 const tick=()=>{if(!soundOn)return;const note=musicNotes[musicStep%musicNotes.length];playMusicNote(note,.19,.018,'triangle');if(musicStep%4===0)playMusicNote(note/2,.32,.025,'sine');if(musicStep%2===1)playMusicNote(note*2,.09,.008,'square');musicStep++;};
 tick();musicTimer=setInterval(tick,190);
}
function stopMusic(){if(musicTimer){clearInterval(musicTimer);musicTimer=null;}}
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),1600);}
function hud(){ $('score').textContent=String(score).padStart(4,'0');$('lives').textContent=lives;}

function renderJournal(){
 const list=$('journalList');$('journalCount').textContent=clueJournal.length+' / 10 CLUES';
 if(!clueJournal.length){list.innerHTML='<li class="journal-empty">Clues will appear here as you collect crystals.</li>';return;}
 list.innerHTML=clueJournal.map(c=>'<li>'+c+'</li>').join('');
}
function showQuestion(){
 questionOpen=true;questionAnswered=false;questionRemaining=30;active=false;cancelAnimationFrame(raf);
 const q=finalQuestions[world];$('questionWorld').textContent='WORLD '+(world+1)+' PRACTICAL CHALLENGE';
 $('questionTitle').textContent='Use the clues to solve the task!';
 $('questionPrompt').textContent=q.prompt;
 $('questionTimer').textContent='30';
 $('questionFeedback').textContent='You have 30 seconds. Use the clues in your journal and type the complete command.';
 $('questionFeedback').className='question-feedback';
 $('questionContinue').hidden=true;$('questionRetry').hidden=true;
 $('answerChoices').innerHTML='<label class="command-label" for="commandAnswer">LINUX COMMAND</label><input id="commandAnswer" class="command-answer" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the complete command"><button id="submitCommand" class="answer-choice command-submit" type="button">SUBMIT COMMAND</button>';
 $('submitCommand').addEventListener('click',answerCommand);
 $('commandAnswer').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();answerCommand();}});
 $('questionScreen').hidden=false;
 setTimeout(()=>$('commandAnswer')?.focus(),50);
 last=performance.now();questionRaf=requestAnimationFrame(questionLoop);
}
function questionLoop(now){
 if(!questionOpen||questionAnswered)return;
 const dt=Math.min((now-last)/1000,.1);last=now;questionRemaining=Math.max(0,questionRemaining-dt);
 $('questionTimer').textContent=Math.ceil(questionRemaining);
 if(questionRemaining<=0){questionOpen=false;$('questionFeedback').textContent='Time is up! Review your clues and try the command again.';$('questionFeedback').className='question-feedback wrong';$('submitCommand').disabled=true;$('questionRetry').hidden=false;return;}
 questionRaf=requestAnimationFrame(questionLoop);
}
function answerCommand(){
 if(!questionOpen||questionAnswered)return;
 const q=finalQuestions[world],typed=$('commandAnswer').value.trim().replace(/\\s+/g,' ');
 if(typed===q.task){
  questionAnswered=true;questionOpen=false;cancelAnimationFrame(questionRaf);
  $('questionFeedback').textContent='Correct! '+q.explain;
  $('questionFeedback').className='question-feedback correct';
  $('commandAnswer').disabled=true;$('submitCommand').disabled=true;
  $('questionContinue').hidden=false;sound(900,.2,'triangle');
 }else{
  $('questionFeedback').textContent='Not quite. Check the command, its arguments, and their order in your clue journal. Try again before time runs out.';
  $('questionFeedback').className='question-feedback wrong';sound(180,.1,'square');
  $('commandAnswer').focus();$('commandAnswer').select();
 }
}
function retryQuestion(){
 $('questionScreen').hidden=true;showQuestion();
}
function continueAfterQuestion(){
 $('questionScreen').hidden=true;
 if(world===2){completeWorld();return;}
 world++;loadWorld();active=true;last=performance.now();raf=requestAnimationFrame(loop);
}
function loadWorld(){let d=worlds[world];clueJournal=[];renderJournal();questionOpen=false;questionAnswered=false;$('questionScreen').hidden=true;platforms=d.plats.map(a=>({x:a[0],y:a[1],w:a[2],h:18,baseY:a[1]}));moving=d.moving.map(m=>({...m,baseX:m.x,baseY:m.y,delta:0,prev:0}));springs=d.springs.map(a=>({x:a[0],y:a[1],used:false}));chips=d.chips.map((a,i)=>({x:a[0],y:a[1],got:false,phase:i*.9}));enemies=d.enemies.map((x,i)=>({x,home:x,y:450,dir:i%2?1:-1,dead:false,phase:i,stun:0}));powerup={x:d.power[0],y:d.power[1],got:false};checkpointX=d.checkpointX;checkpointReached=false;portalOpen=false;camera=0;particles=[];player={x:d.spawn[0],y:d.spawn[1],w:36,h:46,vx:0,vy:0,ground:false,inv:0,shield:0,face:1,run:0};$('worldHud').textContent=`WORLD ${world+1}/3`;$('worldNameHud').textContent=d.title.replace(/[^\w ]/g,'');$('missionLabel').textContent=`WORLD ${world+1} · ${d.title.replace(/[^\w ]/g,'')}`;$('techTip').textContent=d.tip;$('objective').textContent=d.objective;$('chips').textContent='0/10';$('progressFill').style.width='0%';$('progressText').textContent='0%';}
function start(){stopMusic();if(soundOn)startMusic();cancelAnimationFrame(raf);cancelAnimationFrame(questionRaf);questionOpen=false;questionAnswered=false;questionRemaining=30;clueJournal=[];$('questionScreen').hidden=true;$('resultScreen').hidden=true;$('titleScreen').hidden=true;$('pauseScreen').hidden=true;$('pauseBtn').textContent='Ⅱ';$('questionContinue').hidden=true;$('questionRetry').hidden=true;keys={};touch={left:false,right:false};world=0;score=0;lives=3;hud();active=true;paused=false;resultAction=null;loadWorld();last=performance.now();draw();raf=requestAnimationFrame(loop);}
function restartGame(){cancelAnimationFrame(raf);cancelAnimationFrame(questionRaf);$('resultScreen').hidden=true;$('questionScreen').hidden=true;$('pauseScreen').hidden=true;start();}
function rounded(x,y,w,h,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();}
function background(){let d=worlds[world],g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,d.sky[0]);g.addColorStop(1,d.sky[1]);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 if(world===1){
  // Server Citadel has a dark digital skyline instead of Cloud City's clouds.
  ctx.save();ctx.translate(-camera*.2,0);
  for(let i=0;i<11;i++){let x=i*310-30,w=105+(i%3)*22,h=170+(i%4)*55,y=470-h;
   rounded(x,y,w,h,10,'#171c50');ctx.fillStyle='#55d9d4';ctx.fillRect(x+10,y+12,w-20,5);
   for(let row=0;row<5;row++)for(let col=0;col<3;col++){ctx.fillStyle=(row+col+i)%3===0?'#ffe17a':'#4c9de2';ctx.globalAlpha=.75;ctx.fillRect(x+13+col*25,y+34+row*24,12,12);}
   ctx.globalAlpha=1;ctx.fillStyle='#b4a7ff';ctx.fillRect(x+w/2-3,y-18,6,18);ctx.beginPath();ctx.arc(x+w/2,y-20,8,0,Math.PI*2);ctx.fill();
  }ctx.restore();
 }else if(world===2){
  // VPN Volcano: jagged volcanic silhouettes, glowing lavafalls and drifting embers.
  ctx.save();ctx.translate(-camera*.24,0);
  for(let i=0;i<9;i++){let x=i*390-40,h=155+(i%4)*42;
   ctx.fillStyle=i%2?'#6d294d':'#4a244d';ctx.beginPath();ctx.moveTo(x,470);ctx.lineTo(x+65,470-h*.65);ctx.lineTo(x+130,470-h);ctx.lineTo(x+195,470-h*.55);ctx.lineTo(x+280,470);ctx.closePath();ctx.fill();
   ctx.fillStyle='#ff784f';ctx.beginPath();ctx.moveTo(x+115,470-h+22);ctx.lineTo(x+130,470-h);ctx.lineTo(x+146,470-h+24);ctx.closePath();ctx.fill();
   ctx.fillStyle='#ffb35c';ctx.globalAlpha=.55;ctx.fillRect(x+180,330,8,105);ctx.globalAlpha=1;
  }ctx.restore();
  ctx.save();ctx.translate(-camera*.55,0);
  for(let i=0;i<42;i++){let x=(i*97)%3600,y=90+(i*67)%330;ctx.fillStyle=i%3?'#ffb35c':'#ffe28a';ctx.globalAlpha=.35+(i%4)*.12;ctx.beginPath();ctx.arc(x,y,2+(i%3),0,Math.PI*2);ctx.fill();}
  ctx.globalAlpha=1;ctx.restore();
 }else{
  ctx.save();ctx.translate(-camera*.18,0);for(let i=-1;i<10;i++){let x=i*330;ctx.fillStyle=d.hills;ctx.globalAlpha=.38;ctx.beginPath();ctx.ellipse(x+140,440,210,105,0,Math.PI,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;
  for(let i=0;i<9;i++){let x=i*270+30,y=70+(i%3)*40;ctx.fillStyle='#ffffffb8';ctx.beginPath();ctx.arc(x,y,22,0,7);ctx.arc(x+28,y-8,28,0,7);ctx.arc(x+58,y,20,0,7);ctx.fill();}ctx.restore();
  // parallax city silhouettes
  ctx.save();ctx.translate(-camera*.48,0);for(let i=0;i<6;i++){let x=i*490+100;rounded(x,350,110,105,'#ffffff42',8);ctx.fillStyle='#ffffff6b';ctx.beginPath();ctx.moveTo(x-12,350);ctx.lineTo(x+55,300);ctx.lineTo(x+122,350);ctx.fill();for(let j=0;j<3;j++)rounded(x+13+j*31,372,17,25,4,'#8bc9ed');}ctx.restore();
 }
 ctx.fillStyle=d.ground;ctx.fillRect(0,485,W,75);ctx.fillStyle='#ffffff36';for(let i=0;i<30;i++){let x=((i*47-camera*.9)%W+W)%W;ctx.beginPath();ctx.arc(x,493+(i%3)*13,3,0,7);ctx.fill();}
}
function drawPlatforms(){let all=platforms.concat(moving);all.forEach(p=>{let x=p.x-camera;if(x<-p.w||x>W)return;rounded(x,p.y,p.w,p.h,8,worlds[world].platform);rounded(x,p.y,p.w,6,5,'#ffffff88');ctx.fillStyle='#956b4355';for(let j=15;j<p.w-8;j+=30){ctx.beginPath();ctx.arc(x+j,p.y+13,3,0,7);ctx.fill();}});}
function drawChip(c){if(c.got)return;let x=c.x-camera,y=c.y+Math.sin(performance.now()/260+c.phase)*5;ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(performance.now()/430+c.phase)*.16);ctx.shadowColor='#ffe15b';ctx.shadowBlur=17;ctx.fillStyle='#ffdc4d';ctx.strokeStyle='#e5a52b';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,-15);ctx.lineTo(13,-7);ctx.lineTo(13,7);ctx.lineTo(0,15);ctx.lineTo(-13,7);ctx.lineTo(-13,-7);ctx.closePath();ctx.fill();ctx.stroke();ctx.shadowBlur=0;ctx.fillStyle='#986714';ctx.font='bold 13px Arial';ctx.textAlign='center';ctx.fillText('✦',0,5);ctx.restore();}
function drawEnemy(e){if(e.dead)return;let x=e.x-camera,y=e.y+Math.sin(performance.now()/170+e.phase)*3;ctx.save();ctx.translate(x,y);ctx.fillStyle='#7650a8';ctx.beginPath();ctx.roundRect(-18,-18,36,30,10);ctx.fill();ctx.fillStyle='#ff8d9c';ctx.beginPath();ctx.arc(-7,-6,4,0,7);ctx.arc(7,-6,4,0,7);ctx.fill();ctx.strokeStyle='#4b3371';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-6,5);ctx.lineTo(6,5);ctx.stroke();ctx.strokeStyle='#563d80';ctx.beginPath();ctx.moveTo(-11,11);ctx.lineTo(-17,19);ctx.moveTo(11,11);ctx.lineTo(17,19);ctx.stroke();ctx.restore();}
function drawSprings(){springs.forEach(s=>{let x=s.x-camera;rounded(x-15,s.y+8,30,8,4,'#3d8fca');ctx.strokeStyle='#d4f5ff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-10,s.y+8);ctx.lineTo(x-5,s.y);ctx.lineTo(x,s.y+8);ctx.lineTo(x+5,s.y);ctx.lineTo(x+10,s.y+8);ctx.stroke();});}
function drawPower(){if(powerup.got)return;let x=powerup.x-camera,y=powerup.y+Math.sin(performance.now()/230)*6;ctx.save();ctx.shadowColor='#5ceaff';ctx.shadowBlur=20;ctx.fillStyle='#54e7f2';ctx.beginPath();ctx.arc(x,y,16,0,7);ctx.fill();ctx.shadowBlur=0;ctx.font='20px Arial';ctx.textAlign='center';ctx.fillText('⚡',x,y+7);ctx.restore();}
function drawCheckpoint(){let x=checkpointX-camera;ctx.fillStyle='#e8f4ff';ctx.fillRect(x,410,5,65);ctx.fillStyle=checkpointReached?'#59d69b':'#ffb84b';ctx.beginPath();ctx.moveTo(x+5,411);ctx.lineTo(x+40,423);ctx.lineTo(x+5,436);ctx.fill();if(checkpointReached){ctx.fillStyle='#287c5a';ctx.font='bold 10px Nunito';ctx.fillText('SAVED',x-14,400);}}
function drawPortal(){let d=worlds[world],x=d.portal-camera;ctx.save();ctx.shadowColor=portalOpen?'#ba68ff':'#7f8d9e';ctx.shadowBlur=portalOpen?28:7;ctx.strokeStyle=portalOpen?'#a84dff':'#8597a8';ctx.lineWidth=10;ctx.beginPath();ctx.ellipse(x,d.portalY+48,29,48,0,0,Math.PI*2);ctx.stroke();ctx.fillStyle=portalOpen?'#e8caff99':'#a8b4c155';ctx.beginPath();ctx.ellipse(x,d.portalY+48,18,37,0,0,Math.PI*2);ctx.fill();ctx.restore();if(!portalOpen&&x>0&&x<W){ctx.fillStyle='#506887';ctx.font='bold 10px Nunito';ctx.textAlign='center';ctx.fillText('LOCKED',x,d.portalY-12);}}
function drawByte(){let x=player.x-camera,y=player.y;if(player.inv>0&&Math.floor(player.inv/5)%2===0)return;ctx.save();ctx.translate(x+18,y+22);ctx.scale(player.face,1);
 if(player.shield>0){ctx.strokeStyle='#58eaff';ctx.lineWidth=4;ctx.shadowColor='#58eaff';ctx.shadowBlur=18;ctx.beginPath();ctx.arc(0,0,33,0,7);ctx.stroke();ctx.shadowBlur=0;}
 ctx.strokeStyle='#496eaa';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,-19);ctx.lineTo(0,-28);ctx.stroke();ctx.fillStyle='#ffcf59';ctx.beginPath();ctx.arc(0,-30,4,0,7);ctx.fill();
 rounded(-23,-11,7,18,3,'#477fc2');rounded(16,-11,7,18,3,'#477fc2');rounded(-18,-20,36,37,10,'#f5fbff');rounded(-13,-15,26,21,7,'#4e92ce');
 ctx.fillStyle='#9df5ff';ctx.beginPath();ctx.arc(-6,-7,3.2,0,7);ctx.arc(6,-7,3.2,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,5,.2,2.9);ctx.stroke();
 rounded(-14,17,28,12,4,'#3f72b5');rounded(-12,27,9,8,3,'#314f85');rounded(3,27,9,8,3,'#314f85');ctx.restore();}
function drawParticles(){particles.forEach(p=>{ctx.globalAlpha=Math.max(0,p.life/38);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x-camera,p.y,p.r,0,7);ctx.fill();ctx.globalAlpha=1;});}
function draw(){background();drawPlatforms();drawSprings();chips.forEach(drawChip);enemies.forEach(drawEnemy);drawPower();drawCheckpoint();drawPortal();drawParticles();drawByte();rounded(16,16,170,9,5,'#ffffffa8');rounded(16,16,170*chips.filter(c=>c.got).length/10,9,5,'#ffdb4f');ctx.fillStyle='#3b5c7d';ctx.font='bold 11px Nunito';ctx.textAlign='left';ctx.fillText('DATA RECOVERY',16,12);}
function burst(x,y,color){for(let i=0;i<12;i++)particles.push({x,y,vx:(Math.random()-.5)*210,vy:(Math.random()-.75)*190,life:38,r:2+Math.random()*4,color});}
function update(dt){let d=worlds[world],left=keys.ArrowLeft||keys.a||touch.left,right=keys.ArrowRight||keys.d||touch.right;player.vx=(right?280:0)-(left?280:0);if(player.vx){player.face=Math.sign(player.vx);player.run+=dt*13;}let oldX=player.x,oldY=player.y;player.x=Math.max(0,Math.min(d.length-player.w,player.x+player.vx*dt));player.vy+=1500*dt;player.y+=player.vy*dt;player.ground=false;
 // moving platforms
 moving.forEach(p=>{p.prev=p.axis==='x'?p.x:p.y;let v=Math.sin(performance.now()/1000*p.speed+p.phase)*p.range; if(p.axis==='x')p.x=p.baseX+v;else p.y=p.baseY+v;p.delta=(p.axis==='x'?p.x:p.y)-p.prev;});
 let all=platforms.concat(moving);
 if(player.vy>=0){for(let p of all){if(oldY+player.h<=p.y+8&&player.y+player.h>=p.y&&player.x+player.w>p.x&&player.x<p.x+p.w){player.y=p.y-player.h;player.vy=0;player.ground=true;if(moving.includes(p))player.x+=p.delta;}}}
 // Decorative green ground is not a landing surface; only platforms are solid.
 if(player.y>H+80){loseLife();return;}
 // spring bounce
 springs.forEach(s=>{if(player.vy>=0&&player.x+player.w>s.x-14&&player.x<s.x+14&&player.y+player.h>=s.y&&player.y+player.h<s.y+20){player.y=s.y-player.h;player.vy=-850;player.ground=false;sound(760,.13,'triangle');toast('SUPER SPRING! BOING!');burst(s.x,s.y,'#62e9ed');}});
 chips.forEach(c=>{if(!c.got&&Math.hypot(player.x+18-c.x,player.y+22-c.y)<31){c.got=true;score+=10;sound(920,.07);burst(c.x,c.y,'#ffdc4d');let count=chips.filter(x=>x.got).length;let clue=worldLessons[world][count-1];clueJournal.push(clue);renderJournal();$('chips').textContent=count+'/10';$('progressFill').style.width=(count/10*100)+'%';$('progressText').textContent=Math.round(count/10*100)+'%';toast('CLUE '+count+'/10 COLLECTED!');if(count>=10){portalOpen=true;sound(650,.25,'triangle');toast('ALL CLUES FOUND! REACH THE PORTAL!');}}});
 if(!powerup.got&&Math.hypot(player.x+18-powerup.x,player.y+22-powerup.y)<34){powerup.got=true;player.shield=900;score+=30;sound(500,.2,'sine');burst(powerup.x,powerup.y,'#57eaff');hud();toast('SHIELD POWER-UP! +30 POINTS');}
 if(player.shield>0)player.shield--;if(player.inv>0)player.inv--;
 enemies.forEach(e=>{if(e.dead)return;e.x+=e.dir*(world===2?124:world===1?112:82)*dt;if(Math.abs(e.x-e.home)>(world===2?100:world===1?92:76))e.dir*=-1;let stomp=player.vy>0&&player.x+player.w-6>e.x-17&&player.x+6<e.x+17&&oldY+player.h<=e.y-5&&player.y+player.h>=e.y-8;if(stomp){e.dead=true;player.vy=-430;score+=25;burst(e.x,e.y,'#cba2ff');sound(240,.1,'square');hud();return;}let hit=player.x+player.w-6>e.x-16&&player.x+6<e.x+16&&player.y+player.h-5>e.y-18&&player.y+5<e.y+8;if(hit&&player.inv===0){if(player.shield>0){player.shield=0;e.dead=true;burst(e.x,e.y,'#56eaff');toast('SHIELD BLOCKED A GLITCH!');}else{loseLife();return;}}});
 if(!checkpointReached&&player.x>checkpointX){checkpointReached=true;burst(checkpointX,405,'#5bdc9d');sound(680,.15,'triangle');toast('CHECKPOINT SAVED!');}
 let target=player.x-W*.43;camera=Math.max(0,Math.min(d.length-W,target));
 particles.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=280*dt;p.life--;});particles=particles.filter(p=>p.life>0);
 if(portalOpen&&Math.abs(player.x+18-d.portal)<38&&player.y+player.h>d.portalY&&player.y<d.portalY+90)showQuestion();
}
function jump(){if(active&&!paused&&player.ground){player.vy=-610;player.ground=false;sound(350,.07,'triangle');}}
function getCheckpointRespawn(){
 const d=worlds[world];
 // Find the platform nearest the checkpoint marker and respawn directly above it.
 // Byte then falls onto the same kind of floating platform shown in the reference image.
 const landing=platforms
   .filter(p=>p.y<470)
   .sort((a,b)=>Math.abs((a.x+a.w/2)-checkpointX)-Math.abs((b.x+b.w/2)-checkpointX))[0];
 if(!landing)return {x:d.spawn[0],y:d.spawn[1]};
 const x=Math.max(0,Math.min(d.length-player.w,landing.x+(landing.w-player.w)/2));
 return {x,y:Math.max(40,landing.y-player.h-135)};
}
function loseLife(){
 if(player.inv>0)return;
 lives--;hud();sound(130,.2,'sawtooth');
 if(lives<=0){
  active=false;
  result('💫','ADVENTURE OVER','Byte ran out of energy! Your best score this run was '+score+'. Try again and help restore the Network Core.','TRY AGAIN',restartGame,'KEEP PRACTICING');
  return;
 }
 const respawn=checkpointReached?getCheckpointRespawn():{x:worlds[world].spawn[0],y:worlds[world].spawn[1]};
 player.x=respawn.x;player.y=respawn.y;player.vx=0;player.vy=0;player.ground=false;
 player.inv=150;player.shield=0;
 camera=Math.max(0,Math.min(worlds[world].length-W,player.x-220));
 keys={};touch={left:false,right:false};
 toast(checkpointReached?'CHECKPOINT RESPAWN! BYTE IS BACK IN THE GAME.':'OOPS! BYTE LOST AN ENERGY HEART.');
}
function completeWorld(){active=false;score+=100;hud();sound(800,.3,'triangle');if(world===2){result('🏆','NETWORK HERO!','You restored the Network Core, explored all three worlds and earned '+score+' points. Happyville School is back online because of you!','PLAY AGAIN',restartGame,'MISSION COMPLETE');}else{result('🌟','WORLD CLEARED!','You found all 10 data crystals and reached the gateway. +100 bonus points! A new world is waiting.','NEXT WORLD ➜',()=>{world++;loadWorld();active=true;last=performance.now();raf=requestAnimationFrame(loop);},'LEVEL COMPLETE');}}
function result(emoji,title,msg,btn,fn,eyebrow){active=false;paused=false;cancelAnimationFrame(raf);keys={};touch={left:false,right:false};$('pauseScreen').hidden=true;$('resultEmoji').textContent=emoji;$('resultTitle').textContent=title;$('resultText').textContent=msg;$('resultBtn').textContent=btn;$('resultEyebrow').textContent=eyebrow;$('resultScore').textContent=score;$('resultCrystals').textContent=chips.filter(c=>c.got).length+'/10';resultAction=fn;$('resultScreen').hidden=false;}
function togglePause(){if(!active)return;paused=!paused;$('pauseScreen').hidden=!paused;$('pauseBtn').textContent=paused?'▶':'Ⅱ';if(!paused){last=performance.now();raf=requestAnimationFrame(loop);}}
function loop(now){if(!active||paused)return;let dt=Math.min((now-last)/1000,.03);last=now;update(dt);draw();if(active&&!paused)raf=requestAnimationFrame(loop);}
window.addEventListener('keydown',e=>{if(questionOpen){return;}if(['ArrowLeft','ArrowRight','ArrowUp',' '].includes(e.key))e.preventDefault();if(!$('resultScreen').hidden&&(e.key==='Enter'||e.key==='r'||e.key==='R')){$('resultBtn').click();return;}keys[e.key]=true;if(e.key==='ArrowUp'||e.key===' ')jump();if(e.key==='Escape'||e.key==='p'||e.key==='P')togglePause();});
window.addEventListener('keyup',e=>keys[e.key]=false);
function hold(id,prop){let b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();touch[prop]=true;b.setPointerCapture(e.pointerId);});['pointerup','pointercancel','lostpointercapture'].forEach(ev=>b.addEventListener(ev,()=>touch[prop]=false));}
hold('leftBtn','left');hold('rightBtn','right');$('jumpBtn').addEventListener('pointerdown',e=>{e.preventDefault();jump();});
$('playBtn').onclick=start;$('questionContinue').onclick=continueAfterQuestion;$('questionRetry').onclick=retryQuestion;$('resultBtn').addEventListener('click',()=>{if(!resultAction)return;const action=resultAction;$('resultScreen').hidden=true;resultAction=null;action();});$('pauseBtn').onclick=togglePause;$('restartBtn').onclick=()=>{if(confirm('Restart this adventure from World 1?'))restartGame();};$('resumeBtn').onclick=togglePause;$('soundBtn').onclick=()=>{soundOn=!soundOn;$('soundBtn').textContent=soundOn?'🔊 Sound On':'🔇 Sound Off';$('soundBtn').title=soundOn?'Turn sound off':'Turn sound on';$('soundBtn').setAttribute('aria-label',soundOn?'Turn sound off':'Turn sound on');$('soundBtn').setAttribute('aria-pressed',String(soundOn));if(soundOn){startMusic();sound(600,.08);}else{stopMusic();}};
loadWorld();draw();