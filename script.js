function openPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function unlock(){
  if(password.value==="0202"){
    openPage("home");
    bgm.play();
    startConfetti();
  } else alert("Wrong password");
}

const letterText=`
Dear Meiza,
The world became incredibly lucky on February 2, 2009.
Without even realizing it, you arrived and made everything softer, kinder, and warmer just by existing.

I’m grateful — truly — that you were born.
I’m thankful to your parents for bringing into this world someone as beautiful, kind, and gentle as you.

I’m proud of you for staying, for surviving, for making it this far.
Even on days when it was hard, you kept going — and that alone is something extraordinary.

If the world ever feels too loud or too heavy,
I want you to know this:
you can come home to me.

Just like Osaragi is home to Nagumo,
I want to be your home —
a place where you can rest, feel safe, and be yourself without pretending.

On your birthday, I hope I can be one of the reasons you smile.
And if possible, I hope I can keep being that reason — not just today, but always.

Thank you for being born.
Thank you for being you.

Happy Birthday, Meiza.

— Yours truly, Pascal.
`;

function openLetter(){
  startConfetti();
  let i=0;
  typedText.innerHTML="";
  const t=setInterval(()=>{
    typedText.innerHTML+=letterText[i++];
    if(i>=letterText.length) clearInterval(t);
  },40);
}

function startConfetti(){
  const c=confetti;
  const ctx=c.getContext("2d");
  c.width=innerWidth;
  c.height=innerHeight;
  const p=[...Array(120)].map(()=>({
    x:Math.random()*c.width,
    y:Math.random()*c.height,
    r:Math.random()*6+2,
    d:Math.random()*3+1
  }));
  (function draw(){
    ctx.clearRect(0,0,c.width,c.height);
    p.forEach(e=>{
      ctx.beginPath();
      ctx.arc(e.x,e.y,e.r,0,2*Math.PI);
      ctx.fillStyle=["#ffc0cb","#b983ff","#fff"][Math.random()*3|0];
      ctx.fill();
      e.y+=e.d;
      if(e.y>c.height) e.y=0;
    });
    requestAnimationFrame(draw);
  })();
}

/* PHOTO VIEWER */
const photos = [];
for (let i = 1; i <= 17; i++) {
  photos.push(`img/${i}.jpg`);
}

let currentPhoto = 0;

function openPhoto(index) {
  currentPhoto = index;
  document.getElementById("modalImg").src = photos[currentPhoto];
  document.getElementById("photoModal").style.display = "flex";
}

function closePhoto() {
  document.getElementById("photoModal").style.display = "none";
}

function nextPhoto() {
  currentPhoto = (currentPhoto + 1) % photos.length;
  document.getElementById("modalImg").src = photos[currentPhoto];
}

function prevPhoto() {
  currentPhoto = (currentPhoto - 1 + photos.length) % photos.length;
  document.getElementById("modalImg").src = photos[currentPhoto];
}
