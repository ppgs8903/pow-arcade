/** Synthesized BGM + SFX (Web Audio, no audio files).
 *  BGM is a 16th-note dance loop; layers grow with the combo tier. */
export class GameAudio {
  ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noiseBuf: AudioBuffer | null = null;
  muted = false;
  /** Platform-level audio switch (e.g. YouTube system setting). */
  platformEnabled = true;

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.master) this.master.gain.value = muted || !this.platformEnabled ? 0 : 0.92;
  }
  setPlatformEnabled(enabled: boolean) {
    this.platformEnabled = enabled;
    if (this.master) this.master.gain.value = this.muted || !enabled ? 0 : 0.92;
  }
  resume() { if (this.ctx?.state === "suspended") void this.ctx.resume(); }
  suspend() { if (this.ctx?.state === "running") void this.ctx.suspend(); }
  now() { return this.ctx ? this.ctx.currentTime : performance.now() / 1000; }


  ensure(canResume = true){
    if(this.ctx){if(this.ctx.state==="suspended"&&canResume)this.ctx.resume();return;}
    const Ctx=window.AudioContext||(window as any).webkitAudioContext;if(!Ctx)return;
    this.ctx=new Ctx();this.master=this.ctx.createGain();this.master.gain.value=this.muted?0:0.92;
    this.master.connect(this.ctx.destination);
    this.noiseBuf=this.ctx.createBuffer(1,this.ctx.sampleRate*0.5,this.ctx.sampleRate);
    const d=this.noiseBuf.getChannelData(0);
    for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  }
  tone(freq: number, t0: number, dur: number, type?: OscillatorType, vol = 0.2, slideTo?: number) {
    if(!this.ctx)return;
    const o=this.ctx.createOscillator(),gn=this.ctx.createGain();
    o.type=type||"square";o.frequency.setValueAtTime(freq,t0);
    if(slideTo)o.frequency.exponentialRampToValueAtTime(Math.max(20,slideTo),t0+dur);
    gn.gain.setValueAtTime(vol,t0);gn.gain.exponentialRampToValueAtTime(0.001,t0+dur);
    o.connect(gn);gn.connect(this.master!);o.start(t0);o.stop(t0+dur+0.02);
  }
  noise(t0: number, dur: number, vol: number, freq?: number, type?: BiquadFilterType) {
    if(!this.ctx)return;
    const src=this.ctx.createBufferSource();src.buffer=this.noiseBuf;
    const f=this.ctx.createBiquadFilter();f.type=type||"lowpass";f.frequency.value=freq||3000;
    const gn=this.ctx.createGain();
    gn.gain.setValueAtTime(vol,t0);gn.gain.exponentialRampToValueAtTime(0.001,t0+dur);
    src.connect(f);f.connect(gn);gn.connect(this.master!);src.start(t0);src.stop(t0+dur+0.02);
  }
  private static SCALE =[523.25,587.33,659.25,783.99,880,1046.5,1174.7,1318.5,1568,1760];
  sfxPunch(combo: number, big?: boolean) {
    if(!this.ctx)return;const t=this.ctx.currentTime;
    this.tone(180,t,0.2,"sine",0.9,46);this.noise(t,0.1,0.5,2800);
    this.tone(GameAudio.SCALE[Math.min(combo,9)],t,0.22,"square",0.2);
    if(big){this.tone(1568,t+0.04,0.3,"triangle",0.3);this.tone(2093,t+0.1,0.36,"triangle",0.26);
            this.noise(t,0.3,0.3,5000,"highpass");}
  }
  sfxSlash(){if(!this.ctx)return;const t=this.ctx.currentTime;
    this.noise(t,0.16,0.5,6000,"highpass");this.tone(1200,t,0.14,"sawtooth",0.1,2400);}
  sfxMiss(){if(!this.ctx)return;this.tone(150,this.ctx.currentTime,0.22,"sawtooth",0.2,70);}
  sfxBoom(){if(!this.ctx)return;const t=this.ctx.currentTime;
    this.noise(t,0.55,0.95,650);this.tone(92,t,0.55,"sine",0.95,32);}
  sfxSafe(){if(!this.ctx)return;const t=this.ctx.currentTime;
    this.tone(784,t,0.18,"triangle",0.26);this.tone(1047,t+0.08,0.24,"triangle",0.22);}
  sfxClick(){if(!this.ctx)return;this.tone(880,this.ctx.currentTime,0.09,"square",0.16);}
  sfxFever(){if(!this.ctx)return;const t=this.ctx.currentTime;
    this.tone(220,t,0.7,"sawtooth",0.16,1760);this.noise(t,0.7,0.14,9000,"highpass");
    [1047,1319,1568,2093].forEach((f,i)=>this.tone(f,t+0.55+i*0.09,0.4,"square",0.24));}
  sfxCheer(big?: boolean) {
    if(!this.ctx)return;const t=this.ctx.currentTime;
    this.noise(t,big?1.1:0.7,big?0.34:0.22,1400,"bandpass");
    for(let i=0;i<(big?10:6);i++)
      this.noise(t+Math.random()*0.6,0.07,0.16,2000,"bandpass");
    this.tone(880,t+0.1,0.2,"triangle",0.1,1320);
  }
  sfxClear(){if(!this.ctx)return;const t=this.ctx.currentTime;
    [659,784,880,1047,1319,1568].forEach((f,i)=>this.tone(f,t+i*0.1,0.38,"square",0.22));}
  /* 16th-note scheduler: four-on-floor kick, clap, offbeat hats, driving bass,
     arp + extra percussion as combo tier / fever rises */
  // (bass roots are inlined in schedule16th)
  private static BASSLINE =[55,55,82.41,55,65.41,55,98,73.42];
  private static ARP =[440,523.25,659.25,880,659.25,523.25,587.33,783.99];
  schedule16th(step: number, t0: number, tier: number){
    const bar=Math.floor(step/16)%4,s16=((step%16)+16)%16;
      if(s16%4===0)this.tone(150,t0,0.16,"sine",0.95,42);                 // kick
    if(s16===4||s16===12){this.noise(t0,0.13,0.4,1800,"bandpass");}     // clap
    if(s16%4===2)this.noise(t0,0.05,0.22,8000,"highpass");              // offbeat hat
    if(tier>=1&&s16%2===1)this.noise(t0,0.03,0.1,9000,"highpass");     // 16th hats
    if(s16%2===0){                                                  // driving bass 8ths
      const root=[55,43.65,65.41,49][bar];
      this.tone(root*(s16===6||s16===14?1.5:1),t0,0.14,"sawtooth",0.3);
      this.tone(root*2,t0,0.1,"square",0.12);
    }
    if(tier>=2)this.tone(GameAudio.ARP[s16%8]*(bar===3?1.189:1),t0,0.11,"square",0.09);
    if(tier>=3&&s16%2===0)this.tone(GameAudio.ARP[(s16+4)%8]*2,t0,0.09,"triangle",0.08);
    if(bar===3&&s16>=12&&tier>=1)this.noise(t0,0.05,0.16,3000);         // fill
  }

}
