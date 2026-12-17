export const ENVIRONMENTS=[['room','Camera passthrough'],['space','Starfield'],['cinema','Midnight cinema'],['station','Orbital station'],['mountain','Alpine retreat'],['underwater','Ocean sanctuary']];
export function createEnvironments(T,scene){
  const roots=new Map(),animations=[];
  let seed=41; const rnd=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
  function root(id,sky,floor){
    const g=new T.Group();g.visible=false;scene.add(g);roots.set(id,g);
    const bg=new T.Mesh(new T.SphereGeometry(14000,32,20),new T.MeshBasicMaterial({color:sky,side:T.BackSide}));g.add(bg);
    if(floor!==null)box(g,22000,100,22000,0,-1300,0,floor);
    return g;
  }
  function mesh(g,geo,c,x,y,z){const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.82,flatShading:true}));m.position.set(x,y,z);g.add(m);return m}
  function box(g,w,h,d,x,y,z,c){return mesh(g,new T.BoxGeometry(w,h,d),c,x,y,z)}
  function sphere(g,r,x,y,z,c){return mesh(g,new T.SphereGeometry(r,20,12),c,x,y,z)}
  function cone(g,r,h,x,y,z,c){return mesh(g,new T.ConeGeometry(r,h,7),c,x,y,z)}
  function glow(g,w,h,d,x,y,z,color){const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color}));m.position.set(x,y,z);g.add(m)}
  function stars(g,count=220){const p=[];for(let i=0;i<count;i++){const a=rnd()*Math.PI*2,b=rnd()*2-1,r=11000;p.push(r*Math.sqrt(1-b*b)*Math.cos(a),r*b,r*Math.sqrt(1-b*b)*Math.sin(a))}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));g.add(new T.Points(geo,new T.PointsMaterial({color:0xdbeafe,size:19,sizeAttenuation:true})))}
  const c=root('cinema',0x0b101b,0x29151d);
  box(c,10000,6000,120,0,900,-6000,0x171a29);
  box(c,6800,3550,100,0,650,-5860,0x303e54);
  for(const side of [-1,1]){box(c,100,6000,20000,side*4900,900,0,0x201323);for(let i=0;i<8;i++)glow(c,100,12,1400,side*4400,-1170,-5000+i*1400,0xc06b35)}
  for(let row=0;row<4;row++)for(let i=-4;i<=4;i++){const x=i*950,z=1400+row*1050;box(c,720,630,650,x,-1050,z,0x5a2034);box(c,720,900,160,x,-710,z+310,0x7c2944)}
  const s=root('station',0x02050e,0x3b485a);stars(s,400);
  for(let i=0;i<10;i++){const z=-9000+i*1900;for(const side of [-1,1]){box(s,230,4600,240,side*3100,900,z,0x8597ab);glow(s,90,50,1400,side*2800,2400,z,0xa8e7ff)}box(s,6400,200,260,0,3150,z,0x536779)}
  sphere(s,2500,-3500,450,-9300,0x2861ac);
  for(let i=0;i<22;i++){const a=rnd()*Math.PI*2,b=rnd()*Math.PI;const m=sphere(s,200+rnd()*300,-3500+2320*Math.sin(b)*Math.cos(a),450+2320*Math.cos(b),-9300+2320*Math.sin(b)*Math.sin(a),0x5f9c72);m.scale.set(1.4,.5,1)}
  for(const x of [-2700,2700]){box(s,600,600,6000,x,-1000,-4000,0x263544);glow(s,500,20,5500,x,-680,-4000,0x4ee7e1)}
  const m=root('mountain',0x99c8df,0xd5e4ea);
  for(let i=0;i<24;i++){const a=i/24*Math.PI*2, r=7000+rnd()*2200,h=2700+rnd()*5000,x=Math.sin(a)*r,z=Math.cos(a)*r;cone(m,1700+rnd()*2100,h,x,h/2-1250,z,0x78919d);cone(m,850,h*.43,x,h*.78-1250,z,0xf0f6f6)}
  for(let i=0;i<46;i++){ const a=rnd()*6.28,r=3000+rnd()*3200,x=Math.sin(a)*r,z=Math.cos(a)*r;box(m,120,850,120,x,-850,z,0x6c4d37);for(let j=0;j<3;j++)cone(m,400-j*60,1000,x,-450+j*480,z,0x28564c)}
  box(m,4600,130,3700,0,-1130,1000,0x82634b);
  const o=root('underwater',0x0a4159,0x477b80);
  for(let i=0;i<60;i++){const a=rnd()*6.28,r=2500+rnd()*6000,x=Math.sin(a)*r,z=Math.cos(a)*r;const rock=sphere(o,140+rnd()*520,x,-1150,z,[0x376f75,0x8a606f,0x667b83][i%3]);rock.scale.y=.6}
  for(let i=0;i<16;i++){const fish=new T.Group();o.add(fish);const body=sphere(fish,90,0,0,0,[0xf9a147,0x67dbd8,0xf6d770][i%3]);body.scale.set(1.7,.65,.45);const tail=cone(fish,65,120,-180,0,0,0xffad61);tail.rotation.z=-Math.PI/2;animations.push({fish,phase:rnd()*6.28,r:3000+rnd()*3500,y:-600+rnd()*3000,speed:.10+rnd()*.12})}
  for(let i=0;i<10;i++)glow(o,25,20,1300,-2300+i*510,2100,-3000,0x91def2);
  let selected='room';return {set(id){selected=id;for(const [key,group] of roots)group.visible=key===id},update(t){if(selected!=='underwater')return;for(const a of animations){let p=t*a.speed+a.phase;a.fish.position.set(Math.cos(p)*a.r,a.y+Math.sin(p*2)*140,Math.sin(p)*a.r);a.fish.rotation.y=-p-Math.PI/2}}};
}
