import { W, H, C, clamp, lerp, ease, tierOf, DIRS } from "./constants";
import { LEVELS, SPOTS, FRUITS, PROP_TYPES } from "./levels";
import { difficultyAt } from "./difficulty";
import i18next from "../i18n";
import { getLang, applyPlatformLanguage } from "../i18n";
const tr = i18next.t.bind(i18next);
const LEVEL_SUB_KEYS = [
  "level.1.sub", "level.2.sub", "level.3.sub",
  "level.4.sub", "level.5.sub", "level.6.sub",
] as const;
const PROP_KEYS = {
  slow: "props.slow", clear: "props.clear",
  double: "props.double", shield: "props.shield",
} as const;
import { GameAudio } from "./audio";
import { Renderer } from "./renderer";
import { parseSave, serializeSave, defaultSave } from "./storage";
import type { SaveData, Snapshot, Target } from "./types";
import type { PlatformAdapter } from "@pow-arcade/platform";

/** Game engine: state + rules. Rendering is delegated to Renderer,
 *  sound to GameAudio, persistence/scores/ads to the PlatformAdapter.
 *  React receives throttled Snapshots and renders chrome UI. */
export class GameEngine {
  state: any = {
    state: "home", level: 0, selLevel: 0, time: 0, nowSec: 0, elapsedSec: 0,
    score: 0, combo: 0, maxCombo: 0, feverMeter: 0, fever: 0,
    hits: 0, total: 0, targets: [] as Target[], particles: [], floaters: [], impacts: [],
    ripples: [], halves: [], confetti: [], fireworks: [], banner: null,
    startAt: 0, nextSpawn: 0, nextStep: 0, nextMash: 1e9, nextProp: 1e9, propIdx: 0,
    slow: 0, double: 0, shield: false, praise: null, crowdStage: 0, bigMashUsed: false, mode: "level", peak: 0,
    shake: 0, flash: 0, punch: { L: { t: -9, target: null }, R: { t: -9, target: null } },
    duckT: -9, result: null, pointer: null, pointers: [], milestone: 0,
  };
  save: SaveData = defaultSave();
  readonly audio = new GameAudio();
  private renderer: Renderer;
  private seed = 7;
  private raf = 0;
  private destroyed = false;
  private saveLoaded = false;
  private firstFrameSent = false;
  private lastSnapshotAt = 0;
  private lastSnapshotJson = "";
  private lastInterstitialAt = 0;
  private resultsShown = 0;

  constructor(
    private canvas: HTMLCanvasElement,
    private platform: PlatformAdapter,
    private onSnapshot: (s: Snapshot) => void,
  ) {
    const ctx = canvas.getContext("2d")!;
    this.renderer = new Renderer(ctx);
    this.fit();
    window.addEventListener("resize", this.fit);
    document.addEventListener("visibilitychange", this.onVisibility);
  }

  async init() {
    this.loop();
    const { save, language } = await this.platform.init({
      onPause: () => this.pause(),
      onResume: () => this.resume(),
      onAudioEnabledChange: (enabled) => this.audio.setPlatformEnabled(enabled),
    });
    if (language) applyPlatformLanguage(language);
    this.save = parseSave(save);
    this.saveLoaded = true;
    this.audio.setMuted(this.save.muted);
    this.state.selLevel = Math.min(this.save.unlocked - 1, 5);
    this.pushSnapshot(true);
    this.platform.gameReady();
  }

  destroy() {
    this.destroyed = true;
    cancelAnimationFrame(this.raf);
    window.removeEventListener("resize", this.fit);
    document.removeEventListener("visibilitychange", this.onVisibility);
  }

  private onVisibility = () => {
    if (document.hidden && this.state.state === "playing") this.pause();
  };

  private fit = () => {
    const s = Math.min(window.innerWidth / W, window.innerHeight / H);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.style.width = Math.floor(W * s) + "px";
    this.canvas.style.height = Math.floor(H * s) + "px";
    this.canvas.width = Math.round(W * s * dpr);
    this.canvas.height = Math.round(H * s * dpr);
    const ctx = this.canvas.getContext("2d")!;
    ctx.setTransform(this.canvas.width / W, 0, 0, this.canvas.height / H, 0, 0);
  };

  private rnd() { this.seed = (this.seed * 16807) % 2147483647; return (this.seed - 1) / 2147483646; }
  now() { return this.audio.now(); }
  elapsed() { return this.now() - this.state.startAt; }
  difficulty() {
    const lv = LEVELS[this.state.level];
    const acc = this.state.total > 8 ? this.state.hits / this.state.total : 0.75;
    return difficultyAt(this.elapsed(), this.state.mode === "endless" ? "endless" : "level",
      clamp(this.elapsed() / lv.dur, 0, 1), acc);
  }

  private persistSave() {
    if (!this.saveLoaded) return; // never save before platform load completes
    void this.platform.save(serializeSave(this.save));
  }

  // ---- public controls (called from React) ----
  selectLevel(i: number) {
    if (i < this.save.unlocked) { this.state.selLevel = i; this.audio.ensure(); this.audio.sfxClick(); this.pushSnapshot(true); }
  }
  toggleMute() {
    this.audio.ensure();
    this.save.muted = !this.save.muted;
    this.audio.setMuted(this.save.muted);
    this.persistSave();
    this.pushSnapshot(true);
  }
  pause() {
    if (this.state.state === "playing") {
      this.state.state = "paused";
      this.platform.gameplayStop?.();
      this.audio.suspend();
      this.persistSave();
      this.pushSnapshot(true);
    }
  }
  resume() {
    if (this.state.state === "paused") {
      this.state.state = "playing";
      this.platform.gameplayStart?.();
      this.audio.resume();
      this.pushSnapshot(true);
    }
  }
  async rewardedShield(): Promise<boolean> {
    const earned = await this.platform.showRewardedAd("shield");
    if (earned) { this.state.shield = true; this.pushSnapshot(true); }
    return earned;
  }
  async interstitial() { await this.platform.showInterstitialAd(); }
  /** Portal interstitial at a natural break (level end / game over).
   *  Skips the first result of a session and caps frequency; portals
   *  apply their own fill/frequency rules on top. No-op without ads. */
  private maybeInterstitial() {
    if (!this.platform.capabilities.ads) return;
    this.resultsShown++;
    const nowMs = performance.now();
    if (this.resultsShown < 2 || nowMs - this.lastInterstitialAt < 75000) return;
    this.lastInterstitialAt = nowMs;
    void this.platform.showInterstitialAd();
  }

  private loop = () => {
    if (this.destroyed) return;
    this.update();
    this.render();
    if (!this.firstFrameSent) { this.firstFrameSent = true; this.platform.firstFrameReady(); }
    this.pushSnapshot(false);
    this.raf = requestAnimationFrame(this.loop);
  };

  private render() {
    const ctx = this.canvas.getContext("2d")!;
    const s = this.state;
    s.nowSec = this.now();
    s.elapsedSec = s.state === "playing" || s.state === "paused" ? this.elapsed() : 0;
    ctx.save();
    if (s.shake > 0.4) ctx.translate((Math.random() - 0.5) * s.shake, (Math.random() - 0.5) * s.shake);
    if (s.state === "home") this.renderer.drawHomeScene(s);
    else if (s.state === "result") this.renderer.drawResultScene(s);
    else this.renderer.drawGame(s, this.gloveLocal("L"), this.gloveLocal("R"));
    ctx.restore();
  }

  private pushSnapshot(force: boolean) {
    const nowMs = performance.now();
    if (!force && nowMs - this.lastSnapshotAt < 120) return;
    const s = this.state;
    const snap: Snapshot = {
      screen: s.state, level: s.level, selLevel: s.selLevel,
      score: s.score, combo: s.combo, fever: s.fever, feverMeter: s.feverMeter,
      progress: s.mode === "endless" ? clamp(s.score / 6000, 0, 1)
        : s.state === "playing" || s.state === "paused"
          ? clamp(this.elapsed() / LEVELS[s.level].dur, 0, 1) : 0,
      mode: s.mode,
      elapsed: s.state === "playing" || s.state === "paused" ? this.elapsed() : 0,
      slow: s.slow, double: s.double, shield: s.shield,
      save: this.save, result: s.result,
      platform: this.platform.id, adsSupported: this.platform.capabilities.rewarded ?? this.platform.capabilities.ads, lang: getLang(),
    };
    const json = JSON.stringify(snap);
    if (!force && json === this.lastSnapshotJson) return;
    this.lastSnapshotAt = nowMs;
    this.lastSnapshotJson = json;
    this.onSnapshot(snap);
  }

  /** Test hook: current targets (used by simulation tests). */
  getTargets(): Target[] { return this.state.targets; }

  startLevel(idx: number){
    this.state.mode="level";
    this.audio.ensure(this.state.state!=="paused");this.audio.resume();
    this.state.level=idx;this.state.selLevel=idx;this.seed=1000+idx*777;
    this.state.score=0;this.state.combo=0;this.state.maxCombo=0;this.state.feverMeter=0;this.state.fever=0;this.state.milestone=0;
    this.state.hits=0;this.state.total=0;this.state.targets=[];this.state.particles=[];this.state.floaters=[];this.state.impacts=[];
    this.state.halves=[];this.state.fireworks=[];this.state.result=null;this.state.pointer=null;this.state.pointers=[];
    this.state.startAt=this.now()+0.05;this.state.nextStep=0;this.state.slow=0;this.state.double=0;this.state.shield=false;this.state.praise=null;this.state.crowdStage=0;
    this.state.nextMash=LEVELS[idx].mashEvery?4:1e9;this.state.bigMashUsed=false;
    this.state.nextProp=idx>=1?6:1e9;this.state.propIdx=idx;
    // first 3 seconds: instant action — three circles right away + banner
    this.state.banner={txt:tr("game.popThem"),sub:tr(LEVEL_SUB_KEYS[idx]),t:this.now()};
    this.spawnTarget("tap",0);this.spawnTarget("tap",2);this.spawnTarget("tap",5);
    this.state.nextSpawn=0.55;
    this.state.state="playing";
    this.platform.gameplayStart?.();
    this.burstConfetti(14);
    void this.platform.logEvent("LEVEL_STARTED",{level_index:idx});
    this.pushSnapshot(true);
  }
  goHome(){if(this.state.state==="playing"||this.state.state==="paused")this.platform.gameplayStop?.();this.state.state="home";this.state.targets=[];this.pushSnapshot(true);}
  pickKind(){
    // endless: mostly taps — hold/drag are seasoning, not the main course
    const mix=this.state.mode==="endless"
      ? this.difficulty().mix
      : LEVELS[this.state.level].mix;
    let r=this.rnd(),acc=0;
    for(const k in mix){acc+=(mix as any)[k];if(r<=acc)return k;}
    return "tap";
  }
  spawnTarget(forceKind?: any, forceSpot?: number){
    const lv=LEVELS[this.state.level];
    let kind=forceKind||this.pickKind();
    if(kind==="hold"&&this.state.targets.some((t: any)=>t.kind==="hold"&&!t.done))kind="tap";
    const used=new Set(this.state.targets.map((t: any)=>t.spot));
    let spot=forceSpot;
    if(spot===undefined||used.has(spot)){
      const free=SPOTS.map((_,i)=>i).filter((i: any)=>!used.has(i));
      if(!free.length)return;
      spot=free[Math.floor(this.rnd()*free.length)];
    }
    const[x,y]=SPOTS[spot];
    const diff=this.difficulty();
    const t: any={kind,spot,x,y,born:this.now(),life:lv.life*diff.lifeScale,done:false,holdNeed:diff.holdNeed(() => this.rnd()),
      fruit:kind==="mash"?"gold":kind==="bomb"?"bomb":FRUITS[Math.floor(this.rnd()*3)],
      taps:0,need:1,holdP:0,
      dir:Math.floor(this.rnd()*4),wob:this.rnd()*6.28};
    if(kind==="mash"){
      // usually 2-3 taps; at most ONE big 7-11 tap mash per level (may not appear)
      if(!this.state.bigMashUsed&&this.rnd()<0.22){t.need=7+Math.floor(this.rnd()*5);this.state.bigMashUsed=true;t.life=3.2;}
      else{t.need=diff.mashNeed(() => this.rnd());t.life=2.6*diff.lifeScale;}
    }
    if(kind==="hold")t.life=Math.max(2.2,t.holdNeed+1.9);
    if(kind==="bomb")t.life=1.5;
    if(kind==="drag"){
      t.life=3.2;
      const dx=x<W/2?118:-118;
      t.dest={x:clamp(x+dx,56,W-56),y:clamp(y+(this.rnd()<0.5?-64:64),140,430)};
      t.home={x,y};
    }
    if(kind==="prop"){t.life=3.4;t.propType=forceSpot!==undefined&&forceSpot<0?["slow","clear","double","shield"][(-forceSpot-1)%4]:"slow";}
    this.state.targets.push(t);this.state.total++;
  }
  spawnProp(){
    const used=new Set(this.state.targets.map((t: any)=>t.spot));
    const free=SPOTS.map((_,i)=>i).filter((i: any)=>!used.has(i));
    if(!free.length)return;
    const spot=free[Math.floor(this.rnd()*free.length)];
    const[x,y]=SPOTS[spot];
    this.state.targets.push({kind:"prop",spot,x,y,born:this.now(),life:3.4,done:false,
      fruit:"gold",taps:0,need:1,holdP:0,dir:0,wob:this.rnd()*6.28,
      propType:PROP_TYPES[this.state.propIdx++%4]});
    this.state.total++;
  }
  activateProp(t: any){
    t.done=true;this.state.hits++;this.state.combo++;this.state.maxCombo=Math.max(this.state.maxCombo,this.state.combo);
    this.setPunch(t);
    const label=tr(PROP_KEYS[t.propType as keyof typeof PROP_KEYS]);
    this.state.banner={txt:label+"!",sub:tr("game.powerUp"),t:this.now()};
    this.impactAt(t,label+"!",C.cyan,true);
    if(t.propType==="slow")this.state.slow=5;
    else if(t.propType==="double")this.state.double=8;
    else if(t.propType==="shield")this.state.shield=true;
    else if(t.propType==="clear"){
      for(const o of[...this.state.targets]){
        if(o.done||o===t)continue;
        if(o.kind==="bomb"){o.done=true;this.state.hits++;}
        else this.succeed(o,tr("game.pow"),200,false);
      }
      this.firework(90,200);this.firework(270,180);
    }
    this.addScore(200,t.x,t.y);this.gainFever(10);this.audio.sfxFever();
  }
  burstConfetti(n: number){
    for(let i=0;i<n;i++)this.state.confetti.push({x:Math.random()*W,y:-16-Math.random()*160,
      vy:110+Math.random()*150,vx:-40+Math.random()*80,rot:Math.random()*6,
      c:[C.pink,C.yellow,C.cyan,C.lime,C.purple,C.orange][i%6]});
  }
  firework(x: number, y: number){
    const c=[C.pink,C.yellow,C.cyan,C.lime,C.orange][Math.floor(Math.random()*5)];
    for(let i=0;i<34;i++){const a=i/34*Math.PI*2,v=120+Math.random()*130;
      this.state.particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:0.8,t:0,
        r:3+Math.random()*3,c,grav:180});}
  }
  addScore(base: number, x: number, y: number, label?: string){
    const mult=(this.state.fever>0?2:1)*(this.state.double>0?2:1);
    const pts=(base+Math.min(this.state.combo,20)*5)*mult;
    this.state.score+=pts;
    if(this.state.mode==="endless")this.state.score=Math.min(this.state.score,12000);
    this.state.floaters.push({txt:(label||"")+"+"+pts,x:x+44,y:y-46,t:this.now(),
      c:this.state.fever>0?C.yellow:C.white,size:this.state.fever>0?23:19});
    const ms=Math.floor(this.state.score/5000);
    if(ms>this.state.milestone){this.state.milestone=ms;
      this.state.banner={txt:tr("game.points",{points:(ms*5000).toLocaleString()}),sub:tr("game.hypeMax"),t:this.now()};
      this.burstConfetti(16);this.firework(80,180);this.firework(280,160);}
  }
  gainFever(amount: number){
    if(this.state.fever>0)return;
    this.state.feverMeter=clamp(this.state.feverMeter+amount,0,100);
    if(this.state.feverMeter>=100){
      this.state.fever=6;this.state.feverMeter=0;
      this.state.banner={txt:"FEVER!",sub:tr("game.feverSub"),t:this.now()};
      this.audio.sfxFever();this.burstConfetti(24);this.firework(180,200);
      if(navigator.vibrate)navigator.vibrate([40,40,80]);
    }
  }
  impactAt(t: any, word: string, color: string, big?: boolean){
    this.state.impacts.push({x:t.x,y:t.y,word,color,t:this.now(),big:!!big});
    this.state.shake=big?6:3.5;
    const n=big?18:11;
    for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=100+Math.random()*220;
      this.state.particles.push({x:t.x,y:t.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-50,
        life:0.55+Math.random()*0.35,t:0,r:3+Math.random()*5,grav:560,
        c:[C.pink,C.yellow,C.cyan,C.lime,C.red,C.orange][i%6]});}
    // fruit halves fly apart
    for(const sgn of[-1,1])this.state.halves.push({x:t.x,y:t.y,vx:sgn*(90+Math.random()*70),
      vy:-160-Math.random()*80,rot:0,vr:sgn*7,t:0,fruit:t.fruit,sgn});
    if(navigator.vibrate)navigator.vibrate(big?36:16);
  }
  setPunch(t: any){
    const side=t.x<W/2?"L":"R";   // left hand hits left, right hand hits right
    this.state.punch[side]={t:this.now(),target:{x:t.x,y:t.y}};
  }
  succeed(t: any, word?: string, base?: number, big?: boolean){
    t.done=true;this.state.hits++;this.state.combo++;this.state.maxCombo=Math.max(this.state.maxCombo,this.state.combo);
    this.setPunch(t);
    this.impactAt(t,word||tr("game.pow"),big?C.orange:C.yellow,big);
    this.addScore(base||300,t.x,t.y);
    this.gainFever(big?16:9);
    if(this.state.combo>0&&this.state.combo%5===0)
      this.state.praise={txt:(tr("praise",{returnObjects:true}) as string[])[(this.state.combo/5-1)%10],t:this.now(),combo:this.state.combo};
    this.audio.sfxPunch(this.state.combo,big);
  }
  fail(t: any, boom?: boolean){
    t.done=true;
    if(this.state.shield&&!boom){this.state.shield=false;
      this.state.floaters.push({txt:tr("game.shieldSaved"),x:t.x,y:t.y-50,t:this.now(),c:C.cyan,size:19});
      return;}
    this.state.combo=0;this.state.feverMeter=clamp(this.state.feverMeter-18,0,100);
    this.state.impacts.push({x:t.x,y:t.y,word:boom?tr("game.boom"):"MISS",color:boom?C.red:C.gray,t:this.now(),big:boom});
    this.state.shake=boom?14:5;
    if(this.state.mode==="endless"){
      const pen=boom?700:300;this.state.score-=pen;
      this.state.floaters.push({txt:"-"+pen,x:t.x+44,y:t.y-46,t:this.now(),c:C.red,size:21});
    }
    if(boom){this.audio.sfxBoom();if(navigator.vibrate)navigator.vibrate(100);}else this.audio.sfxMiss();
  }
  finishLevel(){
    const acc=this.state.total?this.state.hits/this.state.total:0;
    const stars=acc>=0.88?3:acc>=0.68?2:1;
    this.state.result={score:this.state.score,acc,stars,maxCombo:this.state.maxCombo,level:this.state.level};
    if(stars>(this.save.stars[this.state.level]||0))this.save.stars[this.state.level]=stars;
    if(this.state.score>(this.save.best[this.state.level]||0))this.save.best[this.state.level]=this.state.score;
    this.save.unlocked=Math.max(this.save.unlocked,Math.min(6,this.state.level+2));
    this.persistSave();this.state.state="result";this.audio.sfxClear();this.burstConfetti(44);
    this.platform.gameplayStop?.();this.maybeInterstitial();
    void this.platform.submitScore(this.state.score);
    void this.platform.logEvent("LEVEL_COMPLETED",{level_index:this.state.level,score:this.state.score});
    this.pushSnapshot(true);
    this.firework(90,190);this.firework(270,170);this.firework(180,130);
  }

  /* ---------- input: tap circles / mash / hold / swipe ---------- */
  startEndless(){
    this.startLevel(5);
    this.state.mode="endless";this.state.score=5000;this.state.peak=5000;this.state.milestone=0;
    this.state.nextMash=5;this.state.nextProp=6;
    this.state.banner={txt:tr("game.endlessMode"),sub:tr("game.endlessSub"),t:this.now()};
    this.pushSnapshot(true);
  }
  finishEndless(){
    const acc=this.state.total?this.state.hits/this.state.total:0;
    this.state.result={score:this.state.peak,acc,stars:0,maxCombo:this.state.maxCombo,level:5,
      endless:true,time:Math.floor(this.elapsed())};
    if(this.state.result.time>(this.save.endlessBest||0))
      this.save.endlessBest=this.state.result.time;
    this.persistSave();this.state.state="result";this.audio.sfxBoom();
    this.platform.gameplayStop?.();this.maybeInterstitial();
    void this.platform.submitScore(this.state.peak);
    void this.platform.logEvent("ENDLESS_COMPLETED",{time:this.state.result.time,score:this.state.peak});
    this.pushSnapshot(true);
  }
  targetAt(x: number, y: number, pad?: number){
    let best=null,bd=1e9;
    for(const t of this.state.targets){
      if(t.done)continue;
      const d=Math.hypot(x-t.x,y-t.y);
      if(d<58+(pad||0)&&d<bd){best=t;bd=d;}
    }
    return best;
  }
  pointerDown(x: number, y: number, id?: number){
    if(this.state.state!=="playing")return;
    this.audio.ensure(this.state.state!=="paused");
    this.state.pointer={x,y,sx:x,sy:y,t:this.now(),id:id||0};
    this.state.pointers=this.state.pointers.filter((p: any)=>p.id!==(id||0));
    this.state.pointers.push(this.state.pointer);
    this.state.ripples.push({x,y,t:this.now()});
    const t=this.targetAt(x,y,18);
    if(!t)return;
    if(t.kind==="prop"){this.activateProp(t);return;}
    if(t.kind==="drag"){t.dragging=true;return;}
    if(t.kind==="bomb"){this.fail(t,true);return;}
    if(t.kind==="tap"){
      const age=this.now()-t.born,u=age/t.life;
      const perfect=u>0.45&&u<0.95;
      this.succeed(t,perfect?tr("game.pow"):tr("game.wham"),perfect?400:250,perfect);
    }else if(t.kind==="mash"){
      t.taps++;this.setPunch(t);
      this.state.shake=Math.max(this.state.shake,3);
      for(let i=0;i<7;i++){const a=Math.random()*Math.PI*2,v=70+Math.random()*130;
        this.state.particles.push({x:t.x,y:t.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,
          life:0.4,t:0,r:3+Math.random()*4,grav:520,c:[C.yellow,C.orange,C.pink][i%3]});}
      this.addScore(15,t.x,t.y);this.gainFever(2);this.audio.sfxPunch(this.state.combo+t.taps,false);
      if(t.taps>=t.need)this.succeed(t,tr("game.smash"),300+t.need*40,t.need>=7);
    }
    // hold & swipe handled in move/update
  }
  pointerMove(x: number, y: number, id?: number){
    if(this.state.state!=="playing")return;
    const p=this.state.pointers.find((q: any)=>q.id===(id||0))||this.state.pointer;
    if(!p)return;this.state.pointer=p;
    for(const t of this.state.targets){
      if(t.done||t.kind!=="drag"||!t.dragging)continue;
      t.x=clamp(x,36,W-36);t.y=clamp(y,120,470);
      if(Math.hypot(t.x-t.dest.x,t.y-t.dest.y)<38){
        t.dragging=false;this.audio.sfxSlash();this.succeed(t,tr("game.gotIt"),450,true);
      }
    }
    const dx=x-this.state.pointer.sx,dy=y-this.state.pointer.sy,dist=Math.hypot(dx,dy);
    if(dist>42){
      for(const t of this.state.targets){
        if(t.done||t.kind!=="swipe")continue;
        const near=Math.hypot(this.state.pointer.sx-t.x,this.state.pointer.sy-t.y)<76||
                   Math.hypot(x-t.x,y-t.y)<76;
        const[ddx,ddy]=DIRS[t.dir];
        if(near&&(dx*ddx+dy*ddy)/dist>0.45){
          this.audio.sfxSlash();this.succeed(t,tr("game.slash"),400,true);
          this.state.pointer.sx=x;this.state.pointer.sy=y;
          break;
        }
      }
    }
    this.state.pointer.x=x;this.state.pointer.y=y;
  }
  pointerUp(id?: number){
    for(const t of this.state.targets)if(t.kind==="drag")t.dragging=false;
    this.state.pointers=this.state.pointers.filter((p: any)=>p.id!==(id||0));
    if(this.state.pointer&&this.state.pointer.id===(id||0))this.state.pointer=this.state.pointers[this.state.pointers.length-1]||null;
  }

  update(){
    const dt=1/60;this.state.time+=dt;
    this.state.shake*=0.86;this.state.flash*=0.82;
    for(const p of this.state.particles){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.grav||520)*dt;}
    this.state.particles=this.state.particles.filter((p: any)=>p.t<p.life);
    for(const h of this.state.halves){h.t+=dt;h.x+=h.vx*dt;h.y+=h.vy*dt;h.vy+=700*dt;h.rot+=h.vr*dt;}
    this.state.halves=this.state.halves.filter((h: any)=>h.t<0.9);
    for(const c of this.state.confetti){c.y+=c.vy*dt;c.x+=c.vx*dt;c.rot+=dt*4;}
    this.state.confetti=this.state.confetti.filter((c: any)=>c.y<H+24);
    if(this.state.state!=="playing")return;
    const lv=LEVELS[this.state.level],t=this.now(),el=this.elapsed();
    const stage=el>=23?3:el>=15?2:el>=7?1:0;
    if(stage>this.state.crowdStage){
      this.state.crowdStage=stage;
      this.state.banner={txt:stage===1?tr("game.crowd1"):stage===2?tr("game.crowd2"):tr("game.crowd3"),
                sub:stage===3?tr("game.crowdSub3"):tr("game.crowdSub"),t:this.now()};
      this.audio.sfxCheer(stage===3);this.burstConfetti(stage===3?26:14);
    }
    if(this.state.fever>0)this.state.fever=Math.max(0,this.state.fever-dt);
    if(this.state.slow>0){this.state.slow=Math.max(0,this.state.slow-dt);
      for(const tg of this.state.targets)tg.born+=dt*0.55;}
    if(this.state.double>0)this.state.double=Math.max(0,this.state.double-dt);
    // BGM 16ths
    if(this.audio.ctx){
      const stepSec=60/lv.bpm/4;
      while(this.state.startAt+this.state.nextStep*stepSec<t+0.14){
        this.audio.schedule16th(this.state.nextStep,this.state.startAt+this.state.nextStep*stepSec,tierOf(this.state.combo,this.state.fever));
        this.state.nextStep++;
      }
    }
    const endless=this.state.mode==="endless";
    if(endless){
      // score constantly drains, faster over time; zero = fail
      this.state.score-=this.difficulty().drainPerSec*dt;
      this.state.peak=Math.max(this.state.peak,Math.floor(this.state.score));
      if(this.state.score<=0){this.state.score=0;this.finishEndless();return;}
    }
    // spawning: density ramps up, finale barrage in last 5s
    const diff=this.difficulty();
    const interval=(endless?diff.spawnInterval:lv.spawn*(1-0.35*diff.d))*(!endless&&el>lv.dur-5?0.62:1)*(this.state.slow>0?1.7:1);
    // mash: evenly scheduled, never more than one at a time
    if(el>=this.state.nextMash&&(endless||el<lv.dur-3)&&!this.state.targets.some((t: any)=>t.kind==="mash"&&!t.done)){
      this.spawnTarget("mash");this.state.nextMash=el+(endless?diff.mashInterval:lv.mashEvery!);
    }
    if(el>=this.state.nextProp&&(endless||el<lv.dur-3)){this.spawnProp();this.state.nextProp=el+9;}
    if(el>=this.state.nextSpawn&&(endless||el<lv.dur-1.2)){
      this.spawnTarget();
      if(this.rnd()<diff.doubleSpawnChance)this.spawnTarget();
      this.state.nextSpawn=el+interval*(0.8+this.rnd()*0.45);
    }
    // hold progress
    for(const tg of this.state.targets){
      if(tg.done)continue;
      if(tg.kind==="hold"){
        const held=this.state.pointers.some((p: any)=>Math.hypot(p.x-tg.x,p.y-tg.y)<64);
        if(held){tg.holdP+=dt/(tg.holdNeed||0.45);
          if(Math.random()<0.5)this.state.particles.push({x:tg.x+(Math.random()-0.5)*70,
            y:tg.y+40,vx:0,vy:-140,life:0.4,t:0,r:3,grav:-60,c:C.cyan});
          if(tg.holdP>=1)this.succeed(tg,tr("game.fullPower"),500,true);
        }else tg.holdP=Math.max(0,tg.holdP-dt*0.45);
      }
      if(!tg.done&&t-tg.born>tg.life){
        if(tg.kind==="prop"){tg.done=true;this.state.total--;}
        else if(tg.kind==="bomb"){
          tg.done=true;this.state.hits++;this.state.combo++;this.state.maxCombo=Math.max(this.state.maxCombo,this.state.combo);
          this.state.duckT=t;this.addScore(300,tg.x,tg.y,"SAFE ");this.gainFever(8);this.audio.sfxSafe();
        }else this.fail(tg,false);
      }
    }
    this.state.targets=this.state.targets.filter((tg: any)=>!tg.done);
    if(!endless&&el>lv.dur&&this.state.targets.length===0)this.finishLevel();
  }

  gloveLocal(side: "L" | "R"): [number, number]{
    const p=this.state.punch[side],t=this.now(),dt=t-p.t;
    const idle=side==="L"?[-54,-128]:[54,-128];
    if(!p.target||dt>0.34)return idle as [number, number];
    const hit=[(p.target.x-W/2)/0.82,(p.target.y-614)/0.82+8];
    if(dt<0.07){const u=ease(dt/0.07);return[lerp(idle[0],hit[0],u),lerp(idle[1],hit[1],u)];}
    if(dt<0.13)return hit as [number, number];
    const u=ease((dt-0.13)/0.21);return[lerp(hit[0],idle[0],u),lerp(hit[1],idle[1],u)];
  }
}
