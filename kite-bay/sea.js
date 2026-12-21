// Animated ink layer. The three foundations align with the eddies in the print.
'use strict';
window.KiteBay = (() => {
  const canvas = document.querySelector('#bay canvas');
  const c = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const wheels = [
    { x: 180, y: 600, size: .66, angle: .30 },
    { x: 635, y: 642, size: 1, angle: .72 },
    { x: 1063, y: 600, size: .69, angle: .09 }
  ];
  const ink = '#192135';
  const tau = Math.PI * 2;
  const blade = new Path2D('M-7 -10 C-8 -62 -24 -91 -10 -149 Q0 -213 10 -248 Q16 -207 10 -103 L6 -10 Z');
  const shaft = new Path2D('M-11 -385 L-22 -4 Q-2 2 22 -4 L10 -385 Z');
  const boot = new Path2D('M-21 -43 Q0 -39 21 -43 L24 0 Q2 6 -24 0 Z');
  const highlight = new Path2D('M-10 -133 Q-5 -184 9 -244 L4 -116 Q-4 -61 0 -29 Z');
  const coast = new Path2D('M-11 -371 L-19 -45 -5 -44 -3 -378 Z');
  const bolt = new Path2D('M825 -15 L737 67 766 65 680 141 716 126 635 255 697 118 659 139 744 76 717 84 Z');
  let wind = 0, flash = 0, elapsed = 0, last = 0, frame = 0;
  function print(path, fill, width = 4) {
    c.fillStyle = fill;
    c.fill(path);
    if (width) {
      c.strokeStyle = ink;
      c.lineWidth = width;
      c.stroke(path);
    }
  }
  function resize() {
    const scale = Math.min(devicePixelRatio || 1, 3);
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
    draw();
  }
  function turbine(w, i) {
    const paper = w.off ? '#b3b5af' : '#ffe7b6';
    c.save();
    c.translate(w.x, w.y);
    c.scale(w.size,w.size);
    print(shaft, paper, 5);
    print(coast, '#8a76685c', 0);
    if (i === 1) {
      c.fillStyle = '#b92f25';
      c.fillRect(-16,-186,31,21);
      c.fillRect(-16,-155,32,5);
    }
    print(boot,'#e69b35');
    c.fillStyle = '#422d2580';
    c.fillRect(-19,-39,12,38);
    c.translate(0,-384);
    print(new Path2D('M5 -18 H42 Q51 -10 46 12 L38 17 H0Z'),paper);
    c.fillStyle = w.off ? '#da5a37' : '#f8cd68';
    c.fillRect(30,-23,8,6);
    c.save();
    c.scale(.95,1);
    c.rotate(w.angle);
    for(let j=0;j<3;j++) {
      print(blade, paper,4);
      print(highlight,'#8a694543',0);
      c.rotate(tau/3);
    }
    c.restore();
    c.beginPath();
    c.arc(0,0,18,0,tau);
    c.fillStyle=paper;
    c.fill();
    c.lineWidth=4;
    c.strokeStyle=ink;
    c.stroke();
    c.beginPath();
    c.arc(1,0,12,.1,2.3);
    c.strokeStyle='#916d59';
    c.stroke();
    c.restore();
    // Expanding curves and broken glints on water, separate from the machines.
    for(let j=0;j<3;j++) {
      const p = (elapsed * .46 + j/3 + i/5) % 1;
      c.globalAlpha=(1-p)*.85;
      c.strokeStyle='#ffe6b4';
      c.lineWidth=2.6;
      c.beginPath();
      c.ellipse(w.x,w.y+1,24+p*107,3+p*17,0,.15,3.04);
      c.stroke();
    }
    c.globalAlpha=1;
  }

  function draw() {
    c.setTransform(canvas.width/1280,0,0,canvas.height/853,0,0);
    c.clearRect(0,0,1280,853);
    c.lineJoin='round';
    if (wind) {
      c.fillStyle='rgba(9,22,52,'+(.51*wind)+')';
      c.fillRect(0,0,1280,853);
    }
    if(flash>0) {
      c.globalAlpha=flash;
      print(bolt, '#fff7c6',0);
      c.fillStyle='#fff0bb47';
      c.fillRect(0,0,1280,853);
      c.globalAlpha=1;
    }
    wheels.forEach(turbine);
    if (reduced.matches) return;
    c.lineWidth=1.8;
    for(let j=0;j<65;j++) {
      const x=(j*129.4+Math.sin(elapsed*1.7+j)*9)%1280;
      const y=543+(j*91.2)%184;
      c.globalAlpha=.5*Math.max(0,Math.sin(elapsed*3+j*5));
      c.strokeStyle=x>295 && x<424 ? '#ff883e' : '#fff2cc';
      c.beginPath();
      c.moveTo(x,y);c.lineTo(x+13+j%11,y-1);c.stroke();
    }
    c.globalAlpha=1;
    for(let layer=0;layer<2;layer++) {
      c.lineWidth=layer ? 2.4 : 1.5;
      c.strokeStyle=layer ? '#fbeaca82':'#f9eef358';
      c.beginPath();
      for (let i=0;i<23+145*wind;i++) {
        const seed=(i+layer*37)*147.37;
        const t=elapsed*(850+370*layer+seed%420);
        const x=(seed*13-t*.56%1420+1420)%1420-40;
        const y=(seed*47+t)%970-75;
        const length=14+layer*9+wind*39;
        c.moveTo(x,y);c.lineTo(x-length*.56,y+length);
      }
      c.stroke();
    }
  }

  function animate(now) {
    frame=0;
    if(document.hidden||reduced.matches) return;
    frame=requestAnimationFrame(animate);
    if(now-last<30) return;
    const dt=Math.min(.08,(now-last)/1000);
    last=now;
    elapsed+=dt;
    flash=Math.max(0,flash-dt*2.9);
    wheels.forEach((w,i)=>{
      const speed=w.off ? 0 : (1.17 + .97*wind + .08*i);
      w.speed+=(speed-w.speed)*(1-Math.exp(-dt*(w.off ? 5.7 : 2.1)));
      if(w.off && w.speed<.01) w.speed=0;
      w.angle=(w.angle+dt*w.speed)%tau;
    });
    draw();
  }
  function resume(){
    if (reduced.matches) flash=0;
    draw();
    if(!frame&&!document.hidden&&!reduced.matches) frame=requestAnimationFrame(animate);
  }
  wheels.forEach((w,i)=>w.speed=1.17+i*.08);
  new ResizeObserver(resize).observe(canvas);
  reduced.addEventListener('change',resume);
  document.addEventListener('visibilitychange',resume);
  resize();
  resume();
  return {
    update(level, mask, strike=false) {
      wind=level;
      wheels.forEach((w,i)=>w.off=!!(mask & (1<<i)));
      document.querySelectorAll('.turbine').forEach((b,i)=>b.classList.toggle('down',wheels[i].off));
      if(strike&&!reduced.matches) flash=1;
      draw();
    }
  };
})();
