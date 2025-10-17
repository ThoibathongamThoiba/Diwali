 window.onload = () => {

  document.querySelectorAll('.flame').forEach(f => setTimeout(()=>f.style.opacity='1',1000));

  createSparkles(70);

  createDiscoLights(25);

  startFireworks();

  speakGreeting();
};

function speakGreeting() {
  const msg = new SpeechSynthesisUtterance("Happy Diwali 2025! Wishing you peace, joy, and light.");
  msg.rate = 1; msg.pitch = 1.1; msg.lang = "en-IN";
  speechSynthesis.speak(msg);
}

function createSparkles(count = 50) {
  for(let i=0;i<count;i++){
    const sparkle=document.createElement('div');
    sparkle.classList.add('sparkle');
    sparkle.style.left=Math.random()*window.innerWidth+'px';
    sparkle.style.top=Math.random()*window.innerHeight+'px';
    sparkle.style.animationDuration=(3+Math.random()*3)+'s';
    document.body.appendChild(sparkle);
  }
}

function createDiscoLights(count=25){
  const colors = ["#ff0000","#02ff02ff","#ff16d4ff","#ffff00","#ff00ff","#00ffff"];
  for(let i=0;i<count;i++){
    const light = document.createElement("div");
    light.classList.add("disco-light");
    light.style.backgroundColor = colors[Math.floor(Math.random()*colors.length)];
    light.style.left = Math.random()*window.innerWidth+"px";
    light.style.top = Math.random()*window.innerHeight+"px";
    light.style.animationDuration = (2+Math.random()*3)+"s";
    document.body.appendChild(light);
  }
}

const canvas = document.getElementById("fireworks");
if(canvas){
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  let fireworks = [];

  function random(min,max){ return Math.random()*(max-min)+min; }

  class SparkleTrail {
    constructor(x,y,color){
      this.x = x; this.y = y; this.color = color;
      this.size = random(1,2);
      this.life = 30;
      this.angle = random(-0.1,0.1);
      this.speed = random(2,4);
    }
    update(){ this.x += Math.sin(this.angle)*this.speed; this.y -= this.speed; this.size*=0.95; this.life--; }
    draw(){ ctx.beginPath(); ctx.arc(this.x,this.y,this.size,0,2*Math.PI); ctx.fillStyle=this.color; ctx.fill(); }
  }

  class Sparkle {
    constructor(x,y,color){
      this.x=x; this.y=y; this.color=color; this.size=random(1,3);
      this.life=40; this.angle=random(0,2*Math.PI); this.speed=random(1,3);
    }
    update(){ this.x+=Math.cos(this.angle)*this.speed; this.y+=Math.sin(this.angle)*this.speed; this.size*=0.95; this.life--; }
    draw(){ ctx.beginPath(); ctx.arc(this.x,this.y,this.size,0,2*Math.PI); ctx.fillStyle=this.color; ctx.fill(); }
  }

  class Firework {
    constructor(){
      this.x = random(50,canvas.width-50);
      this.y = canvas.height;
      this.color = "#f8d50cf8";
      this.size = 4;
      this.speedY = random(6,10);
      this.trail = [];
      this.sparkles = [];
      this.dead = false;
    }
    update(){
      this.trail.push(new SparkleTrail(this.x,this.y,this.color));
      if(this.trail.length>20) this.trail.shift();
      this.y -= this.speedY;

      if(this.y < canvas.height/3 && !this.dead){
        this.dead = true;
        for(let i=0;i<30;i++){
          this.sparkles.push(new Sparkle(this.x,this.y,this.color));
        }
      }

      this.sparkles.forEach((s,i)=>{ s.update(); if(s.life<=0) this.sparkles.splice(i,1); });
      this.trail.forEach((t,i)=>{ t.update(); if(t.life<=0) this.trail.splice(i,1); });
    }
    draw(){
      this.trail.forEach(t=>t.draw());
      if(!this.dead){
        ctx.beginPath();
        ctx.arc(this.x,this.y,this.size,0,2*Math.PI);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
      this.sparkles.forEach(s=>s.draw());
    }
  }

  function startFireworks(){
    function animate(){
      ctx.fillStyle="rgba(10,31,68,0.2)"; 
      ctx.fillRect(0,0,canvas.width,canvas.height);
      while(fireworks.length<40){ fireworks.push(new Firework()); }
      fireworks.forEach((fw,i)=>{
        fw.update(); fw.draw(); if(fw.dead && fw.sparkles.length===0) fireworks.splice(i,1);
      });
      requestAnimationFrame(animate);
    }
    animate();
  }
}
