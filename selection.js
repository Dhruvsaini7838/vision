// A second deliberate tap is required by default. No automatic repeat.
// The first tap arms a stable target, the second must match within the time window.
export class TapSelector{
  constructor(ms=1000){this.ms=ms;this.reset()}
  reset(){this.target=null;this.at=-Infinity}
  tap(target,now=performance.now(),count=2){
    if(target==null){this.reset();return false}
    if(count===1){this.reset();return true}
    if(this.target===target&&now-this.at>=35&&now-this.at<=this.ms){this.reset();return true}
    this.target=target;this.at=now;return false
  }
  pending(target,now=performance.now()){return target!=null&&target===this.target&&now-this.at<=this.ms}
}
