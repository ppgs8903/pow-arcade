import { W, H, C, clamp, lerp, ease, tierOf, DIRS } from "./constants";
import { LEVELS, THEMES } from "./levels";
import i18next from "../i18n";
const tr = i18next.t.bind(i18next);
const PROP_KEYS = {
  slow: "props.slow", clear: "props.clear",
  double: "props.double", shield: "props.shield",
} as const;

/** Canvas renderer: scene, character, crowd, targets, impact effects.
 *  Chrome UI (home / HUD / result) lives in React components. */
export class Renderer {
  constructor(private g: CanvasRenderingContext2D) {}

  drawHomeScene(s: any) {
    const bob = Math.abs(Math.sin(s.time * 3.4)) * -7;
    this.rect(0, 0, W, H, C.cream);
    this.halftone(0, 0, W, 210, "rgba(255,77,141,.18)", 18, 3.4);
    this.halftone(0, H - 130, W, 130, "rgba(46,196,230,.3)", 18, 3.4);
    this.burst(W / 2, 150, 132, 104, 14, "rgba(255,210,63,.22)", 0.1);
    this.fruit("apple", 52, 272 + bob, 25);
    this.fruit("orange", W - 52, 262 - bob, 24);
    this.fruit("grape", 54, 378 - bob, 21);
    this.fruit("gold", W - 54, 374 + bob, 23);
    this.boxer(W / 2, 468 + bob, 1.02, "idle");
  }

  drawResultScene(s: any) {
    this.rect(0, 0, W, H, C.purple);
    this.halftone(0, 0, W, H, "rgba(255,255,255,.18)", 19, 3);
    this.burst(W / 2, 150, 168, 130, 14, "rgba(255,210,63,.3)", 0.2);
    for (const c of s.confetti) {
      this.g.save(); this.g.translate(c.x, c.y); this.g.rotate(c.rot);
      this.rect(-4, -6, 8, 12, c.c); this.g.restore();
    }
    const bob = Math.abs(Math.sin(s.time * 4)) * -8;
    this.boxer(W / 2, 392 + bob, 0.92, "celebrate");
    this.fruit("apple", 48, 322 + bob, 22);
    this.fruit("gold", W - 48, 318 - bob, 22);
  }

  rect(x: number, y: number, w: number, h: number, c: string) {this.g.fillStyle=c;this.g.fillRect(x,y,w,h);}
  rr(x: number, y: number, w: number, h: number, r: number, c?: string | null, line?: string, lw?: number) {
    this.g.beginPath();this.g.moveTo(x+r,y);this.g.arcTo(x+w,y,x+w,y+h,r);this.g.arcTo(x+w,y+h,x,y+h,r);
    this.g.arcTo(x,y+h,x,y,r);this.g.arcTo(x,y,x+w,y,r);this.g.closePath();
    if(c){this.g.fillStyle=c;this.g.fill();}
    if(line){this.g.strokeStyle=line;this.g.lineWidth=lw||4;this.g.stroke();}
    return{x,y,w,h};
  }
  circ(x: number, y: number, r: number, c?: string, line?: string, lw?: number) {
    this.g.beginPath();this.g.arc(x,y,r,0,Math.PI*2);
    if(c){this.g.fillStyle=c;this.g.fill();}
    if(line){this.g.strokeStyle=line;this.g.lineWidth=lw||4;this.g.stroke();}
  }
  text(str: string, x: number, y: number, size: number, c: string, align?: CanvasTextAlign, stroke?: string, lw?: number, rot?: number) {
    this.g.save();this.g.translate(x,y);if(rot)this.g.rotate(rot);
    this.g.font="900 "+size+"px 'Arial Rounded MT Bold','PingFang SC','Microsoft YaHei',sans-serif";
    this.g.textAlign=align||"center";this.g.textBaseline="middle";this.g.lineJoin="round";
    if(stroke){this.g.strokeStyle=stroke;this.g.lineWidth=lw||size/5;this.g.strokeText(str,0,0);}
    this.g.fillStyle=c;this.g.fillText(str,0,0);this.g.restore();
  }
  textDopamine(str: string, x: number, y: number, size: number, rot?: number) {
    // candy sticker text: fixed colors, no flashing
    this.g.save();this.g.translate(x,y);if(rot)this.g.rotate(rot);
    this.g.font="900 "+size+"px 'Arial Rounded MT Bold','PingFang SC','Microsoft YaHei',sans-serif";
    this.g.textAlign="center";this.g.textBaseline="middle";this.g.lineJoin="round";
    this.g.fillStyle=C.ink;this.g.fillText(str,2.5,2.5);
    this.g.strokeStyle=C.ink;this.g.lineWidth=Math.max(2,size/7);this.g.strokeText(str,0,0);
    const grad=this.g.createLinearGradient(0,-size/2,0,size/2);
    grad.addColorStop(0,"#FF8AC2");grad.addColorStop(0.55,"#FF2E88");grad.addColorStop(1,"#FF8A3D");
    this.g.fillStyle=grad;this.g.fillText(str,0,0);
    this.g.restore();
  }
  halftone(x: number, y: number, w: number, h: number, c: string, gap: number, r: number) {
    this.g.fillStyle=c;
    for(let yy=y;yy<y+h;yy+=gap)for(let xx=x+(((yy/gap)|0)%2?gap/2:0);xx<x+w;xx+=gap){
      this.g.beginPath();this.g.arc(xx,yy,r,0,Math.PI*2);this.g.fill();}
  }
  burst(cx: number, cy: number, r1: number, r2: number, n: number, c: string, rot?: number) {
    this.g.fillStyle=c;this.g.beginPath();
    for(let i=0;i<n*2;i++){const r=i%2?r2:r1,a=(rot||0)+i/(n*2)*Math.PI*2;
      const px=cx+Math.cos(a)*r,py=cy+Math.sin(a)*r;i?this.g.lineTo(px,py):this.g.moveTo(px,py);}
    this.g.closePath();this.g.fill();
  }
  starShape(cx: number, cy: number, r: number, c: string) {
    this.burst(cx,cy,r,r*0.48,5,c,-Math.PI/2);
    this.g.strokeStyle=C.ink;this.g.lineWidth=3;this.g.lineJoin="round";this.g.beginPath();
    for(let i=0;i<10;i++){const rr2=i%2?r*0.48:r,a=-Math.PI/2+i/10*Math.PI*2;
      const px=cx+Math.cos(a)*rr2,py=cy+Math.sin(a)*rr2;i?this.g.lineTo(px,py):this.g.moveTo(px,py);}
    this.g.closePath();this.g.stroke();
  }

  /* ---------- fruits ---------- */
  fruit(kind: string, x: number, y: number, r: number, cracked?: boolean) {
    if(kind==="apple"||kind==="gold"){
      if(kind==="gold")this.burst(x,y,r*1.55,r*1.18,10,C.yellow,0.2);
      this.circ(x,y,r,kind==="gold"?C.yellow:C.red,C.ink,4);
      this.circ(x-r*0.35,y-r*0.35,r*0.27,"rgba(255,255,255,.8)");
      this.rect(x-2.5,y-r-9,5,11,C.ink);
      this.g.fillStyle=C.lime;this.g.beginPath();
      this.g.ellipse(x+r*0.45,y-r-4,r*0.5,r*0.26,-0.5,0,Math.PI*2);this.g.fill();
      this.g.strokeStyle=C.ink;this.g.lineWidth=3;this.g.stroke();
      if(kind==="gold")this.starShape(x,y,r*0.42,C.orange);
      if(cracked){this.g.strokeStyle=C.ink;this.g.lineWidth=3.5;this.g.lineJoin="round";this.g.beginPath();
        this.g.moveTo(x-6,y-r*0.6);this.g.lineTo(x+4,y-4);this.g.lineTo(x-5,y+r*0.3);this.g.lineTo(x+6,y+r*0.7);this.g.stroke();}
    }else if(kind==="orange"){
      this.circ(x,y,r,C.orange,C.ink,4);
      this.circ(x-r*0.35,y-r*0.35,r*0.26,"rgba(255,255,255,.75)");
      this.rect(x-2.5,y-r-7,5,9,C.ink);this.circ(x+r*0.4,y-r-2,r*0.3,C.lime,C.ink,3);
    }else if(kind==="grape"){
      const pts=[[0,-0.55],[-0.55,0],[0.55,0],[-0.3,0.55],[0.3,0.55],[0,1.05]];
      for(const[dx,dy]of pts)this.circ(x+dx*r,y+dy*r,r*0.52,C.purple,C.ink,3);
      this.circ(x-r*0.3,y-r*0.7,r*0.2,"rgba(255,255,255,.75)");
      this.rect(x-2.5,y-r*1.35,5,10,C.ink);
    }else if(kind==="bomb"){
      this.circ(x,y,r,"#2B2440",C.ink,4);
      this.circ(x-r*0.35,y-r*0.35,r*0.26,"rgba(255,255,255,.5)");
      this.rect(x-5,y-r-7,10,8,C.gray);
      this.g.strokeStyle=C.ink;this.g.lineWidth=3;this.g.beginPath();
      this.g.moveTo(x,y-r-7);this.g.quadraticCurveTo(x+10,y-r-16,x+16,y-r-12);this.g.stroke();
      this.burst(x+19,y-r-12,8,4,6,C.yellow,0);
      this.text("!",x,y+1,r*0.95,C.yellow);
    }
  }

  /* ---------- character: same face, NEW outfit ----------
     deep-purple festival jacket open over yellow tee, pink collar,
     cyan shorts, pink sneakers, jacket sleeves on arms */
  boxer(cx: number, baseY: number, s: number, pose: string, gloveR?: [number, number], duck?: number, gloveL?: [number, number]) {
    this.g.save();this.g.translate(cx,baseY+(duck||0));this.g.scale(s,s);
    this.g.fillStyle="rgba(25,20,35,.25)";
    this.g.beginPath();this.g.ellipse(0,2,52,9,0,0,Math.PI*2);this.g.fill();
    this.rr(-31,-40,18,36,6,"#FFD9B3",C.ink,3);this.rr(13,-40,18,36,6,"#FFD9B3",C.ink,3);
    this.rr(-40,-12,32,13,6,C.pink,C.ink,4);this.rr(8,-12,32,13,6,C.pink,C.ink,4);
    this.rect(-40,-5,32,4,C.white);this.rect(8,-5,32,4,C.white);
    // cyan shorts with white stripes
    this.rr(-36,-66,72,34,8,C.cyan,C.ink,4);
    this.rect(-36,-66,72,8,C.yellow);
    this.rect(-30,-56,6,20,C.white);this.rect(24,-56,6,20,C.white);
    const arm = (x1: number, y1: number, x2: number, y2: number, w: number) => {
      // jacket sleeve (purple) on first half, skin forearm after
      const mx=lerp(x1,x2,0.48),my=lerp(y1,y2,0.48);
      const seg=(ax: number,ay: number,bx: number,by: number,c: string,width: number)=>{this.g.strokeStyle=c;this.g.lineWidth=width;this.g.lineCap="round";
        this.g.beginPath();this.g.moveTo(ax,ay);this.g.lineTo(bx,by);this.g.stroke();};
      seg(x1,y1,x2,y2,C.ink,w+8);
      seg(x1,y1,mx,my,C.purpleD,w+2);
      seg(mx,my,x2,y2,"#FFC98F",w);
      // neon cuff
      const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy)||1;
      seg(mx-dx/len*4,my-dy/len*4,mx+dx/len*4,my+dy/len*4,C.yellow,w+3);
    }
    const glove = (x: number, y: number, r: number) => {this.circ(x,y,r,C.pink,C.ink,4);this.circ(x-r*0.35,y-r*0.4,r*0.3,"rgba(255,255,255,.8)");}
    const L=pose==="celebrate"?[-66,-158]:gloveL||[-54,-128];
    const R=pose==="celebrate"?[66,-158]:gloveR||[54,-128];
    if(pose==="celebrate"){
      arm(-32,-110,L[0],L[1],15);glove(L[0]-3,L[1]+2,18);
      arm(32,-110,R[0],R[1],15);glove(R[0]+3,R[1]+2,18);
    }
    this.rr(-13,-114,26,16,4,"#FFD9B3",C.ink,3);
    // jacket body
    this.rr(-37,-122,74,62,16,C.purpleD,C.ink,4);
    // yellow tee triangle in the middle
    this.g.fillStyle=C.yellow;this.g.strokeStyle=C.ink;this.g.lineWidth=3;this.g.lineJoin="round";
    this.g.beginPath();this.g.moveTo(-15,-120);this.g.lineTo(15,-120);this.g.lineTo(11,-62);this.g.lineTo(-11,-62);
    this.g.closePath();this.g.fill();this.g.stroke();
    this.starShape(0,-96,12,C.pink);
    // jacket lapels + hem trim
    this.g.fillStyle=C.purple;
    this.g.beginPath();this.g.moveTo(-37,-122);this.g.lineTo(-15,-120);this.g.lineTo(-24,-92);this.g.lineTo(-37,-100);this.g.closePath();this.g.fill();
    this.g.beginPath();this.g.moveTo(37,-122);this.g.lineTo(15,-120);this.g.lineTo(24,-92);this.g.lineTo(37,-100);this.g.closePath();this.g.fill();
    this.rect(-37,-70,74,7,C.pink);
    // ears + head (reference face unchanged)
    this.g.fillStyle=C.cream;this.g.strokeStyle=C.ink;this.g.lineWidth=4.5;this.g.lineJoin="round";
    this.g.beginPath();this.g.moveTo(-38,-170);this.g.lineTo(-31,-202);this.g.lineTo(-6,-185);this.g.closePath();this.g.fill();this.g.stroke();
    this.g.beginPath();this.g.moveTo(38,-170);this.g.lineTo(31,-202);this.g.lineTo(6,-185);this.g.closePath();this.g.fill();this.g.stroke();
    this.g.fillStyle=C.pink;
    this.g.beginPath();this.g.moveTo(-30,-178);this.g.lineTo(-28,-193);this.g.lineTo(-15,-184);this.g.closePath();this.g.fill();
    this.g.beginPath();this.g.moveTo(30,-178);this.g.lineTo(28,-193);this.g.lineTo(15,-184);this.g.closePath();this.g.fill();
    this.g.beginPath();this.g.ellipse(0,-146,41,39,0,0,Math.PI*2);
    this.g.fillStyle=C.cream;this.g.fill();this.g.strokeStyle=C.ink;this.g.lineWidth=4.5;this.g.stroke();
    this.g.strokeStyle=C.pink;this.g.lineWidth=11;this.g.lineCap="round";
    this.g.beginPath();this.g.moveTo(42,-182);this.g.quadraticCurveTo(60,-172,56,-148);this.g.stroke();
    this.g.beginPath();this.g.moveTo(40,-174);this.g.quadraticCurveTo(54,-160,46,-140);this.g.stroke();
    this.rr(-43,-188,86,20,4,C.pink,C.ink,3.5);this.rect(-43,-171,86,4,C.pinkD);
    this.circ(0,-178,7.5,C.yellow,C.ink,3);this.circ(-2,-181,2.2,"rgba(255,255,255,.8)");
    if(pose==="celebrate"){
      this.g.strokeStyle=C.ink;this.g.lineWidth=5;this.g.lineCap="round";
      this.g.beginPath();this.g.arc(-17,-142,8,Math.PI*1.05,Math.PI*1.95);this.g.stroke();
      this.g.beginPath();this.g.arc(17,-142,8,Math.PI*1.05,Math.PI*1.95);this.g.stroke();
      this.g.beginPath();this.g.arc(0,-126,10,0.15*Math.PI,0.85*Math.PI);this.g.stroke();
    }else{
      this.g.strokeStyle=C.ink;this.g.lineWidth=5.5;this.g.lineCap="round";
      this.g.beginPath();this.g.moveTo(-25,-156);this.g.lineTo(-8,-150);this.g.stroke();
      this.g.beginPath();this.g.moveTo(25,-156);this.g.lineTo(8,-150);this.g.stroke();
      this.circ(-15,-140,4.8,C.ink);this.circ(15,-140,4.8,C.ink);
      this.g.lineWidth=4;
      this.g.beginPath();this.g.arc(-4.5,-124,4.5,0.1*Math.PI,0.95*Math.PI);this.g.stroke();
      this.g.beginPath();this.g.arc(4.5,-124,4.5,0.05*Math.PI,0.9*Math.PI);this.g.stroke();
    }
    this.circ(-29,-128,6,"rgba(255,120,165,.75)");this.circ(29,-128,6,"rgba(255,120,165,.75)");
    if(pose!=="celebrate"){
      // both hands in front, guard pose; punching hand reaches out thinner/smaller
      const lPunch=Math.hypot(L[0]+54,L[1]+128)>26;
      const rPunch=Math.hypot(R[0]-54,R[1]+128)>26;
      arm(-32,-110,L[0],L[1],lPunch?16:14);
      glove(L[0]-(lPunch?6:3),L[1]-(lPunch?5:2),lPunch?21:18);
      arm(32,-110,R[0],R[1],rPunch?16:14);
      glove(R[0]+(rPunch?6:3),R[1]-(rPunch?5:2),rPunch?21:18);
    }
    this.g.restore();
  }

  bgGame(s: any){
    const lv=LEVELS[s.level],tr=tierOf(s.combo,s.fever);
    // fixed theme bands; fever warms the palette once, never flashes/cycles
    const bands=s.fever>0?["#FF8AC2","#FFB03D","#FFD98A"]:THEMES[lv.theme];
    this.rect(0,0,W,200,bands[0]);this.rect(0,200,W,200,bands[1]);this.rect(0,400,W,140,bands[2]);
    // slow-moving diagonal stripes (motion, low alpha, behind targets)
    this.g.save();this.g.beginPath();this.g.rect(0,0,W,540);this.g.clip();
    this.g.fillStyle="rgba(255,255,255,.10)";
    const off=(s.time*26)%72;
    for(let x=-H;x<W+72;x+=72){
      this.g.save();this.g.translate(x+off,0);this.g.rotate(0.5);
      this.g.fillRect(0,-80,26,760);this.g.restore();
    }
    this.g.restore();
    // rising bubbles / fruit dots drifting up
    for(let i=0;i<14;i++){
      const bx=(i*67)%W,by=560-((s.time*(22+i*3)+i*97)%560);
      this.circ(bx,by,4+(i%3)*2,"rgba(255,255,255,.35)");
    }
    this.halftone(0,0,W,120,"rgba(255,255,255,.28)",18,2.6);
    // stage floor
    this.rect(0,540,W,100,tr>=3?"#3B3560":C.lime);
    this.rect(0,540,W,9,tr>=3?C.pink:C.limeL);
    if(tr>=3)this.halftone(0,556,W,80,"rgba(255,255,255,.18)",16,2.4);
    else this.halftone(0,556,W,80,"rgba(25,20,35,.11)",16,2.4);
    this.g.beginPath();this.g.ellipse(W/2,612,124,29,0,0,Math.PI*2);
    this.g.fillStyle=C.purple;this.g.fill();this.g.strokeStyle=C.ink;this.g.lineWidth=4;this.g.stroke();
    this.g.beginPath();this.g.ellipse(W/2,608,92,20,0,0,Math.PI*2);this.g.fillStyle=C.purpleD;this.g.fill();
  }
  /* 气氛组: spectators gather over time — bottom rows + side columns,
     jumping, waving, holding signs. Kept below/beside the hit area. */
  private static CROWD_COLORS =["#FF4D8D","#FFD23F","#2EC4E6","#57CC5E","#FF8A3D","#7B5CFF"];
  spectator(s: any, x: number, y: number, sc: number, i: number, slide: number){
    const jump=Math.abs(Math.sin(s.time*(s.fever>0?8:4.6)+i*1.35))*(s.fever>0?10:6);
    const yy=y-jump+slide;
    this.g.save();this.g.translate(x,yy);this.g.scale(sc,sc);
    const col=Renderer.CROWD_COLORS[i%6];
    // waving arms
    this.g.strokeStyle=C.ink;this.g.lineWidth=7;this.g.lineCap="round";
    const wave=Math.sin(s.time*7+i*2)*7;
    this.g.beginPath();this.g.moveTo(-11,4);this.g.lineTo(-21,-14+wave);this.g.stroke();
    this.g.beginPath();this.g.moveTo(11,4);this.g.lineTo(21,-14-wave);this.g.stroke();
    // body
    this.rr(-14,2,28,26,9,col,C.ink,3);
    // head
    this.circ(0,-12,14,i%3?"#FFF3D6":"#FFD9B3",C.ink,3);
    if(i%3===0){ // cat ears
      this.g.fillStyle="#FFF3D6";this.g.strokeStyle=C.ink;this.g.lineWidth=2.5;this.g.lineJoin="round";
      this.g.beginPath();this.g.moveTo(-12,-20);this.g.lineTo(-10,-31);this.g.lineTo(-3,-23);this.g.closePath();this.g.fill();this.g.stroke();
      this.g.beginPath();this.g.moveTo(12,-20);this.g.lineTo(10,-31);this.g.lineTo(3,-23);this.g.closePath();this.g.fill();this.g.stroke();
    }else if(i%3===1){ // cap
      this.g.fillStyle=col;this.g.beginPath();this.g.arc(0,-14,14,Math.PI,0);this.g.fill();
      this.g.strokeStyle=C.ink;this.g.lineWidth=2.5;this.g.stroke();
      this.rect(-16,-16,32,5,col);
    }else{ // headband
      this.rect(-14,-24,28,7,C.pink);
    }
    this.circ(-5,-11,2,C.ink);this.circ(5,-11,2,C.ink);
    this.g.strokeStyle=C.ink;this.g.lineWidth=2.4;this.g.lineCap="round";
    this.g.beginPath();this.g.arc(0,-6,4.5,0.15*Math.PI,0.85*Math.PI);this.g.stroke();
    this.circ(-10,-6,3.4,"rgba(255,120,165,.7)");this.circ(10,-6,3.4,"rgba(255,120,165,.7)");
    // some hold signs
    if(i%5===2){
      this.rect(-2,-52,4,20,C.ink);
      this.rr(-24,-76,48,26,6,C.white,C.ink,3);
      this.text((tr("signs",{returnObjects:true}) as string[])[((i/5)|0)%4],0,-62,15,C.pinkD);
    }
    if(i%7===3)this.text("♥",16,-34+Math.sin(s.time*5+i)*3,15,C.pink);
    this.g.restore();
  }
  drawCrowd(s: any){
    const el=s.state==="playing"||s.state==="paused"?s.elapsedSec:99;
    const stage=s.crowdStage;
    if(stage<1)return;
    // slide-in progress per stage
    const since=[0,7,15,23][stage];
    const slide=(1-ease(clamp((el-since)/1.2,0,1)))*46;
    // bottom front row (stage1+)
    for(let i=0;i<8;i++){
      if(i===3||i===4)continue; // keep character center clear-ish
      this.spectator(s,26+i*44,586,0.92,i,slide);
    }
    // bottom back row, offset + smaller (stage2+)
    if(stage>=2)for(let i=0;i<9;i++){
      this.spectator(s,14+i*42,548,0.72,i+11,slide);
    }
    // side columns (stage3): below hit spots, hugging edges
    if(stage>=3){
      for(let i=0;i<3;i++){
        this.spectator(s,20,428+i*52,0.66,i+23,slide*0.6);
        this.spectator(s,W-20,428+i*52,0.66,i+29,slide*0.6);
      }
    }
  }
  drawTarget(s: any, t: any){
    const age=s.nowSec-t.born,u=clamp(age/t.life,0,1);
    const pop=ease(clamp(age/0.16,0,1));
    const wob=Math.sin(s.time*6+t.wob)*3;
    const x=t.x,y=t.y+wob;
    const urgent=u>0.72&&t.kind!=="bomb";
    // outer shrinking timing ring
    const ringR=lerp(64,40,u);
    this.g.strokeStyle=urgent?C.red:C.white;this.g.lineWidth=5;
    this.g.beginPath();this.g.arc(x,y,ringR*pop,0,Math.PI*2);this.g.stroke();
    this.g.strokeStyle=C.ink;this.g.lineWidth=2.5;
    this.g.beginPath();this.g.arc(x,y,(ringR+5)*pop,0,Math.PI*2);this.g.stroke();
    // base circle
    this.circ(x,y,40*pop,t.kind==="bomb"?"rgba(25,20,35,.35)":"rgba(255,255,255,.4)",C.ink,3);
    const fr=(t.kind==="mash"?(t.need>=7?38:32):29)*pop*(t.kind==="mash"?1+Math.sin(s.time*10)*0.05:1);
    if(t.kind!=="prop")this.fruit(t.fruit,x,y,fr,t.kind==="mash"&&t.taps>=t.need/2);
    if(t.kind==="mash"){
      this.textDopamine(t.need>=7?tr("game.bigMash"):tr("game.mash"),x,y-58,21,-0.05);
      this.rr(x-34,y+46,68,11,6,"rgba(25,20,35,.5)",C.ink,2.5);
      if(t.taps>0)this.rr(x-34,y+46,68*clamp(t.taps/t.need,0,1),11,6,C.yellow);
      this.text(t.taps+"/"+t.need,x,y+66,15,C.white,"center",C.ink,4);
    }else if(t.kind==="hold"){
      this.textDopamine(tr("game.hold"),x,y-58,21,-0.05);
      this.g.strokeStyle=C.cyan;this.g.lineWidth=8;this.g.lineCap="round";
      this.g.beginPath();this.g.arc(x,y,47,-Math.PI/2,-Math.PI/2+t.holdP*Math.PI*2);this.g.stroke();
      if(t.holdP>0.02)this.burst(x,y,52+t.holdP*22,38,10,"rgba(46,196,230,.35)",s.time*2);
    }else if(t.kind==="swipe"){
      const[dx,dy]=DIRS[t.dir];
      const off=Math.sin(s.time*7)*8;
      this.g.save();this.g.translate(x+dx*(56+off),y+dy*(56+off));this.g.rotate(Math.atan2(dy,dx));
      this.g.fillStyle=C.yellow;this.g.strokeStyle=C.ink;this.g.lineWidth=3;this.g.lineJoin="round";
      this.g.beginPath();this.g.moveTo(16,0);this.g.lineTo(-8,-12);this.g.lineTo(-2,0);this.g.lineTo(-8,12);
      this.g.closePath();this.g.fill();this.g.stroke();this.g.restore();
      this.textDopamine(tr("game.swipe"),x,y-58,21,-0.05);
    }else if(t.kind==="bomb"){
      this.textDopamine(tr("game.dontTap"),x,y-58,21,0.05);
    }else if(t.kind==="drag"){
      // dashed path to destination ring
      this.g.strokeStyle="rgba(255,255,255,.85)";this.g.lineWidth=4;this.g.setLineDash([8,8]);
      this.g.beginPath();this.g.moveTo(t.home.x,t.home.y);this.g.lineTo(t.dest.x,t.dest.y);this.g.stroke();
      this.g.setLineDash([]);
      this.circ(t.dest.x,t.dest.y,36,"rgba(255,210,63,.35)",C.yellow,4);
      this.starShape(t.dest.x,t.dest.y,16,C.yellow);
      this.textDopamine(tr("game.dragIt"),x,y-58,20,-0.05);
    }else if(t.kind==="prop"){
      const cols: Record<string,string>={slow:C.cyan,clear:C.pink,double:C.orange,shield:C.purple};
      this.circ(x,y,30,cols[t.propType],C.ink,4);
      this.circ(x-10,y-12,8,"rgba(255,255,255,.7)");
      if(t.propType==="slow")this.text("◷",x,y+1,30,C.white,"center",C.ink,5);
      else if(t.propType==="clear")this.text("✦",x,y+1,30,C.white,"center",C.ink,5);
      else if(t.propType==="double")this.text("×2",x,y+1,24,C.white,"center",C.ink,5);
      else this.text("⛨",x,y+1,28,C.white,"center",C.ink,5);
      this.textDopamine(tr(PROP_KEYS[t.propType as keyof typeof PROP_KEYS]),x,y-56,19,-0.04);
    }
  }
  drawGame(s: any, gloveL: [number,number], gloveR: [number,number]){
    this.bgGame(s);
    this.drawCrowd(s);
    const t=s.nowSec;
    for(const tg of s.targets)this.drawTarget(s,tg);
    for(const h of s.halves){
      this.g.save();this.g.translate(h.x,h.y);this.g.rotate(h.rot);
      this.g.beginPath();this.g.arc(0,0,24,h.sgn>0?-Math.PI/2:Math.PI/2,h.sgn>0?Math.PI/2:Math.PI*1.5);
      this.g.closePath();
      this.g.fillStyle=h.fruit==="gold"?C.yellow:h.fruit==="orange"?C.orange:
                  h.fruit==="grape"?C.purple:C.red;
      this.g.fill();this.g.strokeStyle=C.ink;this.g.lineWidth=3;this.g.stroke();this.g.restore();
    }
    for(const im of s.impacts){
      const dt=t-im.t;if(dt>0.42)continue;
      const u=dt/0.42,R=im.big?62:48;
      this.burst(im.x,im.y,R*(1-u*0.3),R*0.62,12,"rgba(255,210,63,.9)",dt*2);
      this.burst(im.x,im.y,R*0.68,R*0.44,10,"rgba(255,138,61,.95)",0.5+dt*2);
      this.g.strokeStyle=C.white;this.g.lineWidth=4;this.g.lineCap="round";
      for(let i=0;i<10;i++){const a=i/10*Math.PI*2,rad=36+u*40;
        this.g.beginPath();
        this.g.moveTo(im.x+Math.cos(a)*(rad-24),im.y+Math.sin(a)*(rad-24));
        this.g.lineTo(im.x+Math.cos(a)*rad,im.y+Math.sin(a)*rad);this.g.stroke();}
    }
    for(const p of s.particles)this.circ(p.x,p.y,p.r,p.c,C.ink,2);
    for(const r of s.ripples){
      const dt=t-r.t;if(dt>0.35)continue;
      this.g.strokeStyle="rgba(255,255,255,"+(1-dt/0.35)+")";this.g.lineWidth=4;
      this.g.beginPath();this.g.arc(r.x,r.y,10+dt*90,0,Math.PI*2);this.g.stroke();
    }
    s.ripples=s.ripples.filter((r: any)=>t-r.t<0.4);
    const duck=(t-s.duckT<0.4)?Math.sin((t-s.duckT)/0.4*Math.PI)*9:0;
    const dance=s.fever>0?Math.abs(Math.sin(s.time*9))*-11:Math.abs(Math.sin(s.time*4.4))*-5;
    const punching=t-s.punch.L.t<0.34||t-s.punch.R.t<0.34;
    this.boxer(W/2,614+dance,0.82,punching?"punch":"idle",gloveR,duck,gloveL);
    for(const im of s.impacts){
      const dt=t-im.t;if(dt>0.5)continue;
      const scale=(im.big?1.3:1.05)*(1.35-0.35*ease(clamp(dt/0.16,0,1)));
      this.textDopamine(im.word,im.x-46,im.y-68,50*scale,-0.1);
    }
    s.impacts=s.impacts.filter((im: any)=>t-im.t<0.55);
    for(const f of s.floaters){
      const dt=t-f.t;if(dt>0.8)continue;
      this.textDopamine(f.txt,f.x,f.y-dt*46,f.size||19,-0.04);
    }
    s.floaters=s.floaters.filter((f: any)=>t-f.t<0.85);
    for(const c of s.confetti){
      this.g.save();this.g.translate(c.x,c.y);this.g.rotate(c.rot);this.rect(-4,-6,8,12,c.c);this.g.restore();
    }
      if(s.fever>0){
      this.g.strokeStyle=C.yellow;this.g.lineWidth=4;this.g.strokeRect(3,3,W-6,H-6);
      this.textDopamine("FEVER ×2",W/2,104,24,0);
    }
    // banner
    if(s.banner&&t-s.banner.t<1.05){
      const dt=t-s.banner.t,u=ease(clamp(dt/0.16,0,1));
      const alpha=dt>0.8?1-(dt-0.8)/0.25:1;
      this.g.save();this.g.globalAlpha=alpha;
      this.textDopamine(s.banner.txt,W/2,128,44*u,-0.03);
      this.textDopamine(s.banner.sub,W/2,162,19*u,0);
      this.g.restore();
    }
    if(s.praise&&t-s.praise.t<0.95){
      const dt=t-s.praise.t,u=ease(clamp(dt/0.15,0,1));
      this.g.save();this.g.globalAlpha=dt>0.7?1-(dt-0.7)/0.25:1;
      this.textDopamine(s.praise.txt,W/2,486,40*u,(s.praise.combo/5%2?-1:1)*0.06);
      this.g.restore();
    }
  }

}
