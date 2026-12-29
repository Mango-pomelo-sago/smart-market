import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

export function makeScale(area) {
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
  renderer.setSize(1280,1192,false);
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  const scene=new T.Scene(), model=new T.Group();
  scene.add(model);
  const camera=new T.PerspectiveCamera(32,1280/1192,.1,60);
  camera.position.set(0,4.5,9.4);
  camera.lookAt(0,1.58,0);
  const light=new T.DirectionalLight(0xffefcf,2.35);
  light.position.set(-3,8,5);
  light.castShadow=true;
  light.shadow.mapSize.set(1024,1024);
  light.shadow.bias=-.0003;
  light.shadow.normalBias=.012;
  scene.add(light,new T.HemisphereLight(0xfffcf0,0xffdec4,1.78));
  const rim=new T.DirectionalLight(0xd9eadb,1.95);
  rim.position.set(3,4,-3);scene.add(rim);
  const material=(color,roughness=.54,metalness=.08)=>new T.MeshStandardMaterial({color,roughness,metalness});
  const ivory=material(0xf4ecdb),dark=material(0x173e38),rubber=material(0x172a29),silver=material(0xcbcecd,.28,.5),steel=material(0x828d8b,.32,.48),gold=material(0xe7a640),mint=material(0x98b7a5);
  function mesh(parent,geo,mat,x,y,z){
    const m=new T.Mesh(geo,mat);
    m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
  }
  function box(x,y,z,w,h,d,mat,r=.045,parent=model){
    return mesh(parent,new RoundedBoxGeometry(w,h,d,3,r),mat,x,y,z);
  }
  function texture(w,h,paint){
    const c=document.createElement('canvas');c.width=w;c.height=h;
    paint(c.getContext('2d'),w,h);
    const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;
    return new T.MeshBasicMaterial({map:tx});
  }
  // Countertop housing and the stainless weighing pan.
  for(const x of [-1.17,1.17])for(const z of [-.81,.81])box(x,.09,z,.34,.18,.32,rubber);
  box(0,.24,0,2.98,.25,2.13,dark,.1);
  box(0,.47,0,3.04,.46,2.18,ivory,.13);
  box(0,.71,0,2.61,.13,1.76,rubber);
  box(0,.816,.08,3.15,.17,2.07,steel,.07);
  box(0,.867,.08,3.19,.11,2.11,silver,.055);
  for(const z of [-.94,1.10])box(0,.94,z,3.17,.085,.067,silver,.03);
  for(const x of [-1.557,1.557])box(x,.94,.08,.067,.085,2.05,silver,.03);
  for(let i=0;i<12;i++)for(const x of [-1.52,1.52])box(x,.46,-.72+i*.082,.01,.16,.032,rubber,.004);
  box(-.8,.47,1.09,.92,.16,.03,dark);
  box(.69,.46,1.09,.77,.066,.025,rubber);
  box(1.21,.46,1.09,.085,.085,.025,gold);
  const logo=texture(512,90,ctx=>{
    ctx.fillStyle='#13382f';ctx.fillRect(0,0,512,90);
    ctx.fillStyle='#ffedcd';ctx.textAlign='center';ctx.font='bold 54px sans-serif';ctx.fillText('智慧菜场   014',256,65);
  });
  mesh(model,new T.PlaneGeometry(.88,.15),logo,-.8,.47,1.109);
  // Display mast, adjustment joint and both faces of the terminal.
  box(0,.63,-1.08,.62,.48,.5,dark,.08);
  box(0,1.72,-1.14,.28,2.15,.22,steel);
  box(0,1.65,-1.03,.16,1.98,.02,silver);
  box(0,2.35,-1.14,.52,.33,.34,rubber);
  const monitor=new T.Group();monitor.position.set(0,2.95,-1.14);model.add(monitor);
  box(0,0,0,2.65,1.42,.24,dark,.105,monitor);
  box(0,0,.112,2.56,1.33,.071,rubber,.07,monitor);
  box(0,0,-.112,2.56,1.33,.071,ivory,.07,monitor);
  for(const x of [-1.33,1.33])box(x,-.27,0,.02,.19,.075,gold,.01,monitor);
  const front=texture(1000,500,(c,w,h)=>{
    c.fillStyle='#0b2f2a';c.fillRect(0,0,w,h);
    c.fillStyle='#214b41';c.fillRect(0,0,w,103);
    c.fillStyle='#fff4d6';c.font='bold 56px sans-serif';c.fillText('番茄',40,72);
    c.font='38px sans-serif';c.fillStyle='#c3deca';c.fillText('蔬菜区   /   014',673,67);
    c.fillStyle='#b8d7c9';c.font='42px sans-serif';c.fillText('重量  kg',40,172);c.fillText('单价  元/kg',535,172);
    c.fillStyle='#fff7d3';c.font='bold 106px monospace';c.fillText('0.750',38,289);c.fillText('8.00',530,289);
    c.fillStyle='#568076';c.fillRect(36,326,928,3);
    c.fillStyle='#ffd27a';c.font='bold 52px sans-serif';c.fillText('合计  ￥',40,437);
    c.textAlign='right';c.font='bold 148px monospace';c.fillText('6.00',952,467);
  });
  mesh(monitor,new T.PlaneGeometry(2.39,1.19),front,0,0,.15);
  const back=texture(1000,500,(c,w,h)=>{
    c.fillStyle='#0d322e';c.fillRect(0,0,w,h);
    c.fillStyle='#ffdc89';c.font='bold 56px sans-serif';c.fillText('番茄     0.750 kg       ￥6.00',40,83);
    const keys=['青菜','番茄','黄瓜','7','8','9','去皮','萝卜','豆角','南瓜','4','5','6','置零','洋葱','土豆','冬瓜','1','2','3','清除','水果','蔬菜','其他','0','.','00','结算'];
    keys.forEach((label,i)=>{
      const x=28+i%7*136,y=123+Math.floor(i/7)*92;
      c.fillStyle=i===1||i===27?'#eab358':i%7<3?'#b5d7be':'#f2eddb';
      c.fillRect(x,y,125,78);c.fillStyle='#153c35';c.font='bold 40px sans-serif';c.textAlign='center';c.fillText(label,x+62,y+54);
    });
  });
  mesh(monitor,new T.PlaneGeometry(2.39,1.19),back,0,0,-.15).rotation.y=Math.PI;
  // Lobed fruit with individually angled calyx leaves.
  const leaf=material(0x46702c),stem=material(0x729039);
  function fruit(x,y,z,r,rot,col){
    const group=new T.Group();model.add(group);group.position.set(x,y,z);group.rotation.set(.2*Math.sin(rot),rot,.3*Math.cos(rot));
    const geo=new T.SphereGeometry(r,44,30),pos=geo.attributes.position;
    for(let i=0;i<pos.count;i++){
      const u=pos.getX(i),v=pos.getY(i),w=pos.getZ(i);
      const radius=Math.hypot(u,w)/r;
      const ripple=1+.035*Math.cos(6*Math.atan2(u,w))*(1.4-radius);
      pos.setXYZ(i,u*ripple,v*(.85-.19*Math.exp(-radius*radius*10)),w*ripple);
    }
    geo.computeVertexNormals();mesh(group,geo,material(col,.34,0),0,0,0);
    for(let j=0;j<6;j++){
      const turn=new T.Group();turn.rotation.y=j*1.047;group.add(turn);
      const blade=mesh(turn,new T.ConeGeometry(.093*r,.58*r,5),leaf,.25*r,.762*r,0);
      blade.rotation.z=-1.57+(j%2?.13:-.12);blade.scale.z=1.22;
    }
    mesh(group,new T.CylinderGeometry(.038*r,.055*r,.32*r,7),stem,0,.87*r,0).rotation.z=.32;
  }
  fruit(-.74,1.30,-.28,.48,1,0xd73715);
  fruit(.17,1.28,-.39,.46,3,0xe74117);
  fruit(.91,1.27,-.04,.43,5,0xc92d14);
  fruit(-.34,1.30,.57,.49,2,0xe94318);
  fruit(.51,1.25,.50,.42,4,0xf25b1f);
  fruit(-.10,1.93,.05,.45,.1,0xcc3010);
  const floor=mesh(scene,new T.PlaneGeometry(10,10),new T.ShadowMaterial({opacity:.22}),0,.01,0);
  floor.rotation.x=-Math.PI/2;floor.castShadow=false;
  area.append(renderer.domElement);
  const tags=area.parentElement.querySelector('.counter-tags');
  tags.removeAttribute('hidden');
  const marker=tags.querySelector('circle'),path=tags.querySelector('path'),label=tags.querySelector('g'),text=tags.querySelector('text');
  const point=new T.Vector3();
  return (deg,mode)=>{
    model.rotation.y=deg*Math.PI/180;
    monitor.rotation.x=-.11*Math.cos(model.rotation.y);
    renderer.render(scene,camera);
    const sign=Math.sin(model.rotation.y)>0 ? -1 : 1;
    point.set(mode===0?0:-sign*1.16,.47,mode===2?-.16:.16);
    monitor.localToWorld(point).project(camera);
    const x=(point.x+1)*640, y=(1-point.y)*596;
    const left=sign>0 ? 103 : 902, end=left+116, top=86;
    marker.setAttribute('cx',x);marker.setAttribute('cy',y);
    label.setAttribute('transform','translate('+left+' '+top+')');
    path.setAttribute('d','M'+x+' '+y+' L'+(x-sign*60)+' '+(top+33)+' H'+end);
    text.textContent=['屏幕侧放','顾客读数屏','摊主操作面板','转动看读数'][mode];
    tags.style.opacity=(mode===0||mode===3) && sign>0 ? 1 : 0;
  };
}
