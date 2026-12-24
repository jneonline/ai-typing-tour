import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
const loader=new GLTFLoader(), cache=new Map();
function asset(name,x,z,height,rotation=0){const parent=world;const key=name; if(!cache.has(key))cache.set(key,loader.loadAsync('./assets/'+key+'.glb').then(g=>g.scene).catch(e=>{console.warn(key,e);return null}));cache.get(key).then(src=>{if(!src||parent!==world)return;const m=src.clone(true);const b=new T.Box3().setFromObject(m),size=b.getSize(new T.Vector3()),center=b.getCenter(new T.Vector3());const scale=height/Math.max(.01,size.y);const pivot=new T.Group();m.position.set(-center.x,-b.min.y,-center.z);pivot.add(m);pivot.scale.setScalar(scale);pivot.rotation.y=rotation;pivot.position.set(x,0,z);m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});parent.add(pivot)})}

const names=['블레츨리 파크','펜실베이니아 대학교','다트머스 대학교','MIT 인공지능 연구소','스탠퍼드 대학교','IBM 연구소','런던 딥마인드','샌프란시스코','안개 숲길','대나무숲','가을 계곡','노을 능선','안개 산맥','한옥 마을','등대 해안','별밤 설산'];
const host=document.getElementById('scene');let renderer,scene,camera,robot,world,idx=-1,position=0,goal=0,velocity=0,lastInput=0,pace=0,walking=false,limbs=[],phase=0;try{renderer=new T.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;renderer.domElement.style.cssText='position:absolute;inset:0;width:100%;height:100%';host.append(renderer.domElement);const resize=()=>{renderer.setSize(host.clientWidth,host.clientHeight,false);if(camera){camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix()}};new ResizeObserver(resize).observe(host);resize();}catch(e){console.warn(e)}
function mesh(g,c,x,y,z,parent=world){let m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.85}));m.userData.local=true;m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}const box=(w,h,d,c,x,y,z,p)=>mesh(new T.BoxGeometry(w,h,d),c,x,y,z,p);const cone=(r,h,c,x,y,z,p,n=8)=>mesh(new T.ConeGeometry(r,h,n),c,x,y,z,p);function tree(x,z,c,bamboo=false){if(bamboo){mesh(new T.CylinderGeometry(.10,.14,5,7),0x64834a,x,2.5,z);for(let j=0;j<3;j++)mesh(new T.SphereGeometry(.8,6,4),c,x+.5*(j%2?1:-1),3+j*.7,z)}else{box(.35,2,.35,0x654936,x,1,z);cone(1.25,3.8,c,x,3,z)}}
function building(x,z,w,h,d,c,roof){box(w,h,d,c,x,h/2,z);if(roof){let r=cone(w*.72,1.7,roof,x,h+.85,z,undefined,4);r.rotation.y=Math.PI/4;r.scale.z=d/w}for(let j=0;j<Math.floor(h/1.3);j++)for(let k=0;k<Math.floor(w/1.3);k++)box(.65,.8,.08,0x345469,x-w/2+.7+k*1.3,1+j*1.3,z+d/2+.05);box(1.1,1.8,.12,0x58483c,x,.9,z+d/2+.08)}

// Keep imported GLB resources in the shared cache. Dispose only scene-owned objects.
function releaseScene(){
  if(!scene)return;
  scene.background.dispose();
  scene.userData.sun.shadow.dispose();
  scene.traverse(o=>{
    if(o.isInstancedMesh)o.dispose();
    if(o.userData.local){o.geometry.dispose();o.material.dispose()}
  });
}
function batchScenery(){
  const batches=new Map();
  for(const o of [...world.children]){
    if(!o.isMesh||o.userData.moving)continue;
    const key=JSON.stringify([o.geometry.type,o.geometry.parameters,o.material.color.getHex()]);
    if(!batches.has(key))batches.set(key,[]);
    batches.get(key).push(o);
  }
  for(const group of batches.values()){
    if(group.length<3)continue;
    const first=group[0], b=new T.InstancedMesh(first.geometry,first.material,group.length);
    b.castShadow=b.receiveShadow=b.userData.local=true;
    group.forEach((o,j)=>{
      o.updateMatrix();b.setMatrixAt(j,o.matrix);world.remove(o);
      if(j){o.geometry.dispose();o.material.dispose()}
    });
    world.add(b);
  }
}
function atmosphere(i){
  const palette=[
    '478dc5 fff1cf','63739c ffd4a3','428ecc dcfaff','24518b 8bf0fa',
    '358bcc ffe0a4','0b1538 41588e','191749 e67880','438cc6 ffe4bf',
    '558e97 e2f6dc','39857c f3f5b9','728eca ffd591','633e89 ff995a',
    '647da2 e5f1ee','4988bb ffe7b7','208bd2 d6fff4','091334 4573a5'
  ][i].split(' ').map(s=>new T.Color('#'+s));
  const pixels=new Uint8Array(256*4);
  for(let y=0;y<256;y++){
    const c=palette[1].clone().lerp(palette[0],T.MathUtils.smoothstep(y,105,255)).convertLinearToSRGB();
    pixels.set([255*c.r,255*c.g,255*c.b,255],y*4);
  }
  const tex=new T.DataTexture(pixels,1,256);
  tex.colorSpace=T.SRGBColorSpace;tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
  scene.background=tex;scene.fog.color.copy(palette[1]);
  const actions=[];
  scene.userData.animate=time=>actions.forEach(f=>f(time));
  function move(o,fn){o.userData.moving=true;actions.push(t=>fn(o,t));return o}
  function glow(o,color){
    o.material.emissive.setHex(color);o.material.emissiveIntensity=1.4;
    o.userData.moving=true;return o;
  }
  const night=[5,6,15].includes(i);
  const disc=glow(mesh(new T.SphereGeometry(i===11?4:2.2,32,16),0xffefd3,0,i===11?10:15,-44),night?0xaadfff:0xffd082);
  disc.material.fog=false;
  move(disc,o=>o.position.x=position+18);
  for(let j=0;j<30;j++){
    const x=j*8-105, h=6+Math.sin(j*13.7)*3;
    if([1,3,5,6,7].includes(i)){
      box(7,h+6,6,night?0x243154:0x527793,x,h/2+3,-30);
      for(let r=0;r<5;r++)box(5,.25,.1,night?0xffbc77:0x9ed5e4,x,4+r*1.6,-26.9);
    }else{
      cone(13,h+7,[11,10].includes(i)?0xa45d58:i===15?0x809bd3:0x487c82,x,1,-36,world,7);
    }
  }
  const snow=i===15,fall=i===10;
  if(night||fall||i===8||i===9||i===12){
    const coords=[];
    for(let n=0;n<450;n++)coords.push(Math.random()*64-32,Math.random()*22,Math.random()*-26);
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(coords,3));
    const dots=new T.Points(g,new T.PointsMaterial({color:fall?0xff9d33:night?0xeafaff:0xfff39b,size:fall?.14:.065}));
    dots.userData.local=true;scene.add(dots);
    actions.push(t=>{
      dots.position.x=position+Math.sin(t*.5);
      if(snow||fall){
        const a=g.attributes.position;
        for(let n=0;n<a.count;n++)a.setY(n,(coords[n*3+1]+22-(t*(.6+n%5*.2))%22)%22);
        a.needsUpdate=true;
      }
    });
  }
  return {move,glow};
}

function setup(i){if(!renderer||i===idx)return;releaseScene();idx=i;position=goal=-45;velocity=0;lastInput=0;limbs=[];scene=new T.Scene();world=new T.Group();scene.add(world);let night=[5,6,15].includes(i),sunset=i===11,sea=i===14,snow=i===15;let sky=night?0x152544:sunset?0xe9a178:0x9ac9df;scene.background=new T.Color(sky);scene.fog=new T.FogExp2(sky,[8,12].includes(i)?.035:.012);camera=new T.PerspectiveCamera(55,host.clientWidth/host.clientHeight,.1,180);scene.add(new T.HemisphereLight(night?0x8399d5:0xffffff,0x718060,night?.85:1.4));let sun=new T.DirectionalLight(sunset?0xffbc79:0xfff4db,night?.65:2.5);sun.position.set(-12,25,12);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.5,far:65});sun.shadow.bias=-.0003;sun.shadow.normalBias=.03;scene.add(sun,sun.target);scene.userData.sun=sun;const ground=[0x79934d,0x777c86,0x87a35b,0x667788,0xb7a16b,0x293c50,0x777f88,0x80999a,0x355c46,0x557b37,0x987445,0x9d8954,0x657d83,0x9b9871,0x9caa87,0xe4edf7][i];
box(240,.4,100,ground,0,-.25,0);box(240,.06,4.8,i===15?0xc2d4e5:i===5?0x536578:0xb6a991,0,0,0);
const cyl=(r,h,c,x,y,z,r2=r)=>mesh(new T.CylinderGeometry(r,r2,h,12),c,x,y,z);const ball=(r,c,x,y,z)=>mesh(new T.IcosahedronGeometry(r,1),c,x,y,z);const beam=(a,b,r,c)=>{let A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),m=cyl(r,d.length(),c,...A.clone().add(B).multiplyScalar(.5).toArray());m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m};
const lamp=(x,z)=>{cyl(.09,3.5,0x59646c,x,1.75,z);box(.55,.4,.55,0xffe6a1,x,3.5,z)};
const rack=(x,z,c)=>{box(2.4,3.8,.9,c,x,1.9,z);for(let j=0;j<8;j++){box(2,.28,.06,0x253645,x,.4+j*.42,z+.49);for(let q=0;q<4;q++)box(.09,.09,.08,0x65e9c7,x-.8+q*.22,.4+j*.42,z+.55)}};
const arch=(x,z,c)=>{for(let q of [-1,1])cyl(.25,3,c,x+q*1.3,1.5,z);let m=mesh(new T.TorusGeometry(1.3,.23,8,20,Math.PI),c,x,3,z);};
const board=(x,z,go)=>{box(4,.45,4,0xa87945,x,.8,z);for(let a=0;a<8;a++)for(let b=0;b<8;b++){if(!go)box(.48,.05,.48,(a+b)%2?0x392e29:0xe9d8b5,x-1.75+a*.5,1.05,z-1.75+b*.5);if((a*7+b*3)%5===0)ball(.19,(a+b)%2?0xeeeeee:0x20252b,x-1.75+a*.5,1.23,z-1.75+b*.5)}};
for(let k=0;k<16;k++){let x=-78+k*11;let z=-9-(k%3)*2;
if(i===0||i===2){asset('city/building-type-'+(i===0?'d':'m'),x,z,6+(k%3));asset('nature/tree_simple',x+4,-5,4);if(i===2&&k%3===0)asset('castle/tower-square',x+3,z-4,10);continue;}
if(i===4){asset('castle/wall-doorway',x,z,5);asset('castle/tower-square-top-roof-high',x+4,z-2,6);asset('nature/tree_palmTall',x+3,-5,5);continue;}
if(i===8){for(let q=0;q<5;q++){asset('nature/tree_pineTall'+(q%2?'A':'B'),x+q*2,-5-q%3*3,5+q%3*1.7,q);if(q%2===0)asset('nature/tree_pineTallA',x+q*2,-15-q%3,5+q%3,q)}continue;}
if(i===10){box(12,.12,5,0x4b9fae,x,.02,-7);for(let q=0;q<4;q++)asset('nature/tree_oak_fall',x+q*2.5,-12,4+q%3,q);if(k%3===0)asset('nature/bridge_wood',x,-7,1.4);continue;}
if(i===6){asset('city/building-type-p',x,z,7);board(x,-5,true);continue;}
switch(i){
case 0: building(x,z,8,4,6,0x9d5942,0x473c38);for(let q of [-3,3]){box(1,2,1,0x784936,x+q,5,z);tree(x+q,-5,0x315d38)}box(5,.5,1,0x446c39,x,.25,-4);break;
case 1: rack(x,z,0x626b70);rack(x+2.6,z,0x777b76);box(3,.9,1.5,0x9b7956,x, .45,-5);for(let q=0;q<6;q++)cyl(.13,.55,0xd4a46a,x-1+q*.4,1.2,-5);box(9,.2,6,0xb8b9b0,x,4.6,z);break;
case 2: building(x,z,8,5,6,0xe1d7bd,0x6b584a);if(k%2===0){box(2.5,8,2.5,0xe5dbc4,x,4,z);cyl(.85,.12,0xf4eee0,x,6.8,z+1.3).rotation.x=Math.PI/2;box(.08,.65,.1,0x333333,x,7,z+1.42);cone(1.9,2,0x53636a,x,9,z)}for(let q of [-2,0,2])cyl(.23,3,0xf0e4ce,x+q,1.5,z+3.3);break;
case 3: box(8,.25,6,0x8396a3,x,.1,z);box(8,5,.3,0x9eb4c3,x,2.5,z-3);for(let q of [-2,2]){cyl(.8,.6,0x455667,x+q,.3,z);beam([x+q,.6,z],[x+q,2.7,z],.28,0xe7ad36);ball(.4,0x647787,x+q,2.7,z);beam([x+q,2.7,z],[x+q+1.3,3.6,z+.6],.22,0xe7ad36);ball(.3,0x33495a,x+q+1.3,3.6,z+.6)}break;
case 4: for(let q of [-3,0,3])arch(x+q,z,0xd9b88b);box(10,.45,3,0xd6b38a,x,4.6,z);let roof=cone(6,1.5,0xb05c3e,x,5.5,z,undefined,4);roof.rotation.y=Math.PI/4;roof.scale.z=.4;cyl(.22,5,0x79674b,x+4,2.5,-5);for(let q=0;q<6;q++){let leaf=ball(1,0x4e8241,x+4+Math.cos(q)*1.1,5,-5+Math.sin(q)*1.1);leaf.scale.set(1.6,.3,.7)}break;
case 5: for(let q of [-3,0,3])rack(x+q,z,0x314b66);if(k%2===0)board(x,-5,false);lamp(x+4,-4);break;
case 6: box(9,6,5,0x648b9f,x,3,z);for(let q=-4;q<=4;q++)box(.12,6,.1,0xd2dfe3,x+q,3,z+2.55);board(x,-5,true);break;
case 7: box(8,1,12,0x71818b,x,.5,-12);for(let q of [-3,3]){box(.6,9,.8,0xc34e36,x+q,4.5,z);beam([x+q,8,z],[x,2,z],.09,0xc34e36)}box(7,.6,.6,0xc34e36,x,7,z);box(10,.12,14,0x438ca7,x,-.02,-20);break;
case 8: for(let q=0;q<5;q++){tree(x+q*1.7,-5-q%3*3,0x234b36);tree(x+q*1.7,6+q%3,0x345b40)}break;
case 9: for(let q=0;q<9;q++){let xx=x+q*1.1,zz=q%2?-5-q%3:-10-q%3;cyl(.09,7,0x719c42,xx,3.5,zz);for(let j=1;j<7;j++)cyl(.12,.06,0x3c6631,xx,j,zz);for(let j=0;j<3;j++){let m=ball(.7,0x679d42,xx+.5,4+j,zz);m.scale.set(1.5,.25,.6)}}break;
case 10: box(12,.12,5,0x4b9fae,x,.02,-6);for(let q=0;q<4;q++){cyl(.22,2.6,0x6b4934,x+q*2,1.3,-11);ball(1.8,[0xd56a2e,0xe5ae39,0xb74628][q%3],x+q*2,3.2,-11)}for(let q=0;q<5;q++)box(1.9,.15,.13,0xc6e2d9,x+q*2,.11,-6+q%2);break;
case 11: for(let q=0;q<7;q++){let m=cone(.17,1.1,0xd6bb79,x+q*1.4,.55,-4-q%3,undefined,5);m.rotation.z=.18}cone(12,8,0x9b765a,x,1,-23,undefined,5);break;
case 12: cone(15,22,0x657c83,x,6,-26,undefined,5);cone(10,14,0x9aadb1,x+5,4,-15,undefined,5);ball(2,0x687d80,x,-.1,-4);break;
case 13: building(x,z,8,2.6,5,0xe8d4ad,null);let rr=cone(5.8,2,0x35424b,x,3.5,z,undefined,4);rr.rotation.y=Math.PI/4;rr.scale.z=.65;for(let q=-3;q<=3;q++)box(.14,2.4,.2,0x634833,x+q,1.2,z+2.6);for(let q=0;q<8;q++)box(1,.65,.6,0x85847b,x-4+q, .32,-4);break;
case 14: box(12,.12,30,0x438fae,x,.01,-21);for(let q=0;q<5;q++)box(2,.03,.12,0xc0e1df,x+q*2,.09,-10-q*2);if(k%3===0){cyl(.8,7,0xf6eee0,x,3.5,-8,1.3);cyl(.95,1,0xc64e40,x,5,-8);cyl(1.1,.8,0xffdf83,x,7,-8);cone(1.4,1.2,0xc64e40,x,8,-8)}else ball(2,0x6b7777,x,0,-7);break;
case 15: cone(12,17,0xa6bcd3,x,4,-24,undefined,5);cone(5,7,0xf1f5ff,x,12,-24,undefined,5);tree(x,-6,0x35566c);cone(1.1,2.4,0xe5effa,x,3.7,-6);for(let q=0;q<5;q++)ball(.07,0xffffff,x+q*2,9+q%3*3,-19);break;
}}
for(let k=0;k<110;k++){let x=-85+k*1.65,z=(k%2?-1:1)*(3.1+(k%7)*.55);if(i!==5&&i!==1&&i!==3){asset('nature/'+(k%5===0?'rock_smallA':k%7===0?'plant_bushDetailed':k%11===0?'flower_yellowA':'grass_large'),x,z,k%5===0?.35:k%7===0?.65:.28,k*2.4);}}for(let k=0;k<13;k++){if([8,10,12,14,15].includes(i))asset('nature/rock_largeA',-75+k*13,-5-(k%3)*2,1.1+k%3*.4,k);}

const {move,glow}=atmosphere(i);
for(let k=0;k<16;k++){
  const x=-78+k*11,z=-9-k%3*2;
  const light=(a,h,b,c)=>glow(ball(.16,c,a,h,b),c);
  if([0,2,4,13].includes(i)){
    for(let side of [-1,1]){
      const a=x+side*3.8;
      box(2.4,.45,.9,0x386947,a,.22,-3.6);
      for(let n=-2;n<=2;n++)ball(.14,n%2?0xffb29c:0xffdd72,a+n*.42,.49,-3.6);
    }
    if(k%2===0)lamp(x+2,-3.6);
  }
  if(i===0&&k%3===0){
    building(x,-5.8,3.6,4,2,0x934935,0x44364b);
    cyl(.7,1.6,0x95614d,x+1,5,-6);
  }
  if(i===2&&k%3===0){
    box(2,7,1.5,0xeed9a8,x,3.5,-5.8);
    cone(1.65,2.2,0x304258,x,8,-5.8,world,4).rotation.y=.785;
    cyl(.72,.12,0xfff6ce,x,6,-4.98).rotation.x=Math.PI/2;
    box(.07,.5,.08,0x293744,x,6.22,-4.87);
    box(.35,.07,.08,0x293744,x+.16,6,-4.87);
  }
  if(i===4){
    for(let n=-1;n<=1;n++)arch(x+n*2.9,-5,0xe7c899);
    box(9.4,.55,1.8,0xbf5534,x,4.5,-5);
  }
  if([1,3,5].includes(i)){
    const c=[0,0xffb452,0,0x39eeff,0,0x469bff][i];
    box(10.95,9,.5,0x192d4a,x,4.5,-17);
    for(let j=0;j<4;j++)box(.09,8,.3,c,x-4+j*2.6,4,-16.6);
    for(let side of [-1,1])box(11,.03,.08,c,x,.05,side*2.28);
    move(light(x,3.4,-4,c),(o,t)=>o.position.y=3.4+.35*Math.sin(t*2+k));
  }
  if(i===6){
    const ring=glow(mesh(new T.TorusGeometry(1.35,.043,6,32),0x54ffff,x,3.2,-5),0x40dfff);
    move(ring,(o,t)=>o.rotation.y=t*.6);
    lamp(x+3,-4);
  }
  if(i===7&&k%3===0){
    const car=new T.Group();world.add(car);
    box(2,.48,.93,0xffb52b,0,.44,0,car);box(1.15,.43,.8,0x275473,0,.85,0,car);
    for(let a of [-.65,.65])mesh(new T.CylinderGeometry(.24,.24,1,10),0x1a2434,a,.24,0,car).rotation.x=1.57;
    move(car,(o,t)=>o.position.set((x+90+t*4)%180-90,.04,-3.4));
  }
  if([8,9,10,12].includes(i)){
    for(let n=0;n<5;n++)tree(x+n*2.3,-19-n%3,i===10?0xbb4f25:0x225756,i===9);
  }
  if(i===11||i===12||i===8){
    const mist=ball(1,i===11?0xffc49b:0xd5efee,x,4,-17);
    mist.scale.set(8,.7,2);mist.material.transparent=true;mist.material.opacity=.27;mist.material.depthWrite=false;
    move(mist,(o,t)=>o.position.x=x+3*Math.sin(t*.12+k));
  }
  if(i===13){
    for(const a of [-3,3]){
      cyl(.32,.6,0xcf3926,x+a,2.05,z+3);
      light(x+a,1.76,z+3,0xff9734);
      beam([x+a,2.65,z+3],[x+a*1.55,3.1,z+3],.13,0x304257);
    }
  }
  if([10,14,7].includes(i)){
    if(i===7)box(11,.1,18,0x286b99,x,.02,-13);
    for(let n=0;n<6;n++){
      const wave=box(1+n%3,.025,.07,0xb2edef,x+n,.105,-5.3-n*(i===10?.65:1.7));
      move(wave,(o,t)=>o.position.x=x+n+Math.sin(t+n+k));
    }
    if(i===14&&k%3===0){
      const ray=cone(1.7,12,0xffefac,x,7,-8);
      ray.geometry.rotateZ(Math.PI/2);ray.geometry.translate(6,0,0);
      ray.material.transparent=true;ray.material.opacity=.22;ray.material.depthWrite=false;ray.castShadow=false;
      move(ray,(o,t)=>o.rotation.y=t*.85);
    }
  }
  if(i===15){
    for(let n=0;n<10;n++){
      const a=x+n*1.1, curtain=box(1.12,6,.1,n%3?0x51ffc9:0x72dbff,a,12,-29);
      curtain.material.transparent=true;curtain.material.opacity=.29;curtain.material.depthWrite=false;
      move(curtain,(o,t)=>o.position.y=13+2*Math.sin(a*.19+t*.55)+Math.cos(a*.55+t));
    }
  }
}
batchScenery();

robot=new T.Group();scene.add(robot);box(.65,.65,.42,0x91c6dc,0,.85,0,robot);box(.92,.64,.55,0xeaf6ff,0,1.48,0,robot);box(.72,.39,.04,0x18364c,0,1.48,.295,robot);for(let x of [-.2,.2])mesh(new T.SphereGeometry(.08,12,8),0x64f0ce,x,1.49,.33,robot);for(let x of [-.43,.43]){let g=new T.Group();g.position.set(x,1.08,0);robot.add(g);box(.15,.53,.16,0xeaf6ff,0,-.25,0,g);limbs.push(g)}for(let x of [-.2,.2]){let g=new T.Group();g.position.set(x,.58,0);robot.add(g);box(.19,.45,.22,0xeaf6ff,0,-.22,0,g);box(.22,.12,.34,0x9cc6d8,0,-.47,.07,g);limbs.push(g)}box(.05,.25,.05,0x92c8dc,0,1.91,0,robot);mesh(new T.SphereGeometry(.09,10,8),0xffcc65,0,2.08,0,robot);dress();document.getElementById('placeName').textContent=names[i];}
const labelPoint=new T.Vector3();
function dress(){
 if(!robot||!window.botProfile)return;
 const {skin,color}=window.botProfile();
 const old=robot.getObjectByName('gear');
 if(old){robot.remove(old);old.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})}
 const gear=new T.Group();gear.name='gear';robot.add(gear);
 robot.children[0].material.color.set(color);robot.children[1].material.color.set(color);
 for(const o of robot.children.slice(-3,-1))o.visible=!skin;
 for(const side of [-1,1]){
   const x=side*.32;
   if(skin===1){const ear=mesh(new T.SphereGeometry(.12,12,8),color,x,2,.01,gear);ear.scale.y=2.7;ear.rotation.z=-side*.16}
   if(skin===2)cone(.21,.38,color,x,1.92,0,gear,4);
   if(skin===3){const wing=box(.17,.56,.32,color,side*.53,1.62,0,gear);wing.rotation.z=-side*.42}
   if(skin===4)cone(.14,.32,0xffd856,x,1.94,0,gear,6);
   if(skin===5)mesh(new T.SphereGeometry(.2,12,8),color,x,1.82,0,gear);
 }
 if(skin===4){box(.85,.13,.48,0xffcf56,0,1.84,0,gear);cone(.16,.42,0xffd856,0,2,0,gear,6)}
}
function tagRobot(){
 const tag=document.getElementById('botTag');if(!tag||!window.botProfile)return;
 labelPoint.set(0,2.42,0);robot.localToWorld(labelPoint);labelPoint.project(camera);
 tag.hidden=false;tag.style.left=(labelPoint.x+1)*50+'%';tag.style.top=(1-labelPoint.y)*50+'%';
}
let last=0;function frame(t){requestAnimationFrame(frame);if(!renderer||!scene)return;let dt=Math.min(.05,(t-last)/1000||.016);last=t;let target=walking&&t-lastInput<950?Math.min(4.5,1.1+pace/150):0;velocity+=(target-velocity)*Math.min(1,dt*5);position+=velocity*dt;if(position>80){position-=125;camera.position.x-=125;}phase+=velocity*dt*5;let swing=Math.min(1,velocity)*Math.sin(phase)*.65;limbs.forEach((g,j)=>g.rotation.x=swing*([1,-1,-1,1][j]));robot.position.set(position,Math.abs(Math.sin(phase))*Math.min(.09,velocity*.04),0);robot.rotation.y=1.05;camera.position.set(position-1,3.6,8.5);camera.lookAt(position+Math.min(2,camera.aspect*1.5),.65,-2);let sun=scene.userData.sun;sun.position.set(position-12,22,12);sun.target.position.set(position,0,0);scene.userData.animate(t*.001);renderer.render(scene,camera);tagRobot()}requestAnimationFrame(frame);
let mode='stage',random=0;const select=document.getElementById('background');function pick(){mode=select.value;random=Math.floor(Math.random()*16);setup(mode==='stage'?0:mode==='random'?random:Number(mode))}select.addEventListener('change',pick);window.tourWorld={dress,begin(){random=Math.floor(Math.random()*16);idx=-1;setup(mode==='stage'?0:mode==='random'?random:Number(mode));walking=true},stage(s){if(mode==='stage')setup(s%8);walking=true},progress(p){},step(speed){lastInput=performance.now();pace=speed;walking=true},pause(){walking=false;lastInput=0},reset(){walking=false;velocity=0;position=-45}};pick();window.tourWorld.reset();
