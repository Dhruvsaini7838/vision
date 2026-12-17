// Only fresh tracking samples count. A lost hand cannot complete a click.
export class PinchGate {
  constructor(){this.reset()}
  reset(){this.sample=-Infinity;this.open=0;this.close=0;this.release=0;this.armed=false;this.down=false;this.last=-Infinity}
  update(ratio,stamp,sensitivity=1,debounce=120){
    if(!Number.isFinite(ratio)||!Number.isFinite(stamp)){const was=this.down;this.reset();return was?'cancel':null}
    if(stamp<=this.sample)return null;
    if(stamp-this.sample>300){const was=this.down;this.reset();this.sample=stamp;return was?'cancel':null}
    this.sample=stamp;
    if(this.down){
      this.release=ratio>.49*sensitivity?this.release+1:0;
      if(this.release>=2){this.down=false;this.armed=false;this.open=0;this.close=0;this.last=stamp;return 'up'}
      return null;
    }
    if(ratio>.49*sensitivity){this.open++;this.close=0;if(this.open>=2)this.armed=true}
    else if(ratio<.31*sensitivity&&this.armed){if(++this.close>=2&&stamp-this.last>=debounce){this.down=true;this.release=0;return 'down'}}
    else this.close=0;
    return null;
  }
}
