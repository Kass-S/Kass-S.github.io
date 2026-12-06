
var t = document.getElementById('bootLogtext');
var lines = [
  'BIOS v2.04 ... OK',
  'Memory test: 640K ... OK',
  'Mounting /dev/disk0 ... OK',
  'Loading kernel modules',
  'Starting network ... OK',
  'Welcome back, user.',
  '> '
];

function bootLogAnimation(){
  var li = 0, ci = 0, out = '';

  (function step(){
    if (li >= lines.length){  
      setTimeout(function (){ t.innerHTML = ''; bootLogAnimation(); }, 2500);
      return;
    }

    var l = lines[li];
    out += l.charAt(ci++);
    t.innerHTML = out + '<span class="cur"></span>';

    if (ci >= l.length){
      li++; 
      ci = 0; 
      out += '\n';
      setTimeout(step, 800);
    } else {
      setTimeout(step, 35);
    }
  })();
}
bootLogAnimation();


const c = document.getElementById("myCanvas");
const ctx = c.getContext("2d");
let radius = c.height / 2;

ctx.translate(radius, radius);
      
radius = radius * 0.9;
      
setInterval(drawClock, 1000);

function drawClock(){
    ctx.beginPath()
    ctx.arc(0, 0, radius, 0, 2 * Math.PI);
    ctx.fillStyle = "black";
    ctx.fill();
    drawFace(ctx, radius);
    drawNumbers(ctx, radius);
    drawTime(ctx, radius);
}

function drawFace(ctx, radius){
    const grad = ctx.createRadialGradient(
        0,
        0,
        radius * 0.95,
        0,
        0,
        radius * 1.05,
    );
    grad.addColorStop(0, "#33ff66"); 
    grad.addColorStop(0.5, "black");
    grad.addColorStop(1, "gray");

    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, 2 * Math.PI);
    var grd = ctx.createRadialGradient(0, 0, 1.5 * radius, 0, 0, 2 * Math.PI);
    grd.addColorStop(0, "gray");
    grd.addColorStop(1, "#2bbf50");
    ctx.fillStyle = grd;
    ctx.fill();

    ctx.strokeStyle = grad;
    ctx.lineWidth = radius * 0.1;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.05, 0, 2 * Math.PI);
    ctx.fillStyle = "black";
    ctx.fill();

    ctx.font = "12px eurostile Extended Bold";
    ctx.textAlign = "center";
    ctx.fillText("Kassandra Spacek", 0, 80);
}

function drawNumbers(ctx, radius){
    ctx.font = radius * 0.15 + "px eurostile Extended Bold";
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";

    for (let num = 1; num < 13; num++) {
        let ang = (num * Math.PI) / 6;
        ctx.rotate(ang);
        ctx.translate(0, -radius * 0.85);
        ctx.rotate(-ang);
        ctx.fillText(num.toString(), 0, 0);
        ctx.rotate(ang);
        ctx.translate(0, radius * 0.85);
        ctx.rotate(-ang);
    }
}

function drawTime(ctx, radius){
    const now = new Date();
    let hour = now.getHours();
    let minute = now.getMinutes();
    let second = now.getSeconds();

    //hour
    ctx.strokeStyle = "#ffb23e";        
    hour = hour % 12;
    hour = (hour * Math.PI) / 6 + (minute * Math.PI) / (6 * 60) + (second * Math.PI) / (360 * 60);
    drawHand(ctx, hour, radius * 0.5, radius * 0.07);

    //minute
    ctx.strokeStyle = "#ffb23e";
     minute = (minute * Math.PI) / 30 + (second * Math.PI) / (30 * 60);
    drawHand(ctx, minute, radius * 0.8, radius * 0.07);

    // second
    ctx.strokeStyle = "#ffb23e)";
    second = (second * Math.PI) / 30;
    drawHand(ctx, second, radius * 0.9, radius * 0.02);
}

function drawHand(ctx, pos, length, width) {
    ctx.beginPath();
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.moveTo(0, 0);
    ctx.rotate(pos);
    ctx.lineTo(0, -length);
    ctx.stroke();
    ctx.rotate(-pos);
}