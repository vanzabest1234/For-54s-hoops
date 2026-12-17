/* HOOPS CUSTOM BUNDLE — Riftbreaker, Hollow Purple, Archangel + Super Saiyan celebration.
   No Practice Game. No Full Court modifications. Paste ONCE at bottom of existing script.js. */
(function () {
  if (window.__HOOPS_CUSTOM_BUNDLE_INSTALLED) return;
  if (![EFFS, FXS, CUTDUR, WFX, CELS, CEL2D, CELMOVE].every(x => x && typeof x === 'object')) {
    throw new Error('Custom bundle loaded before Hoops systems. Paste it at the very bottom of script.js.');
  }
  window.__HOOPS_CUSTOM_BUNDLE_INSTALLED = true;

  Object.assign(EFFS, {
    riftbreaker: ['Riftbreaker', 42000, 'Cutscene · Dimensional portal and energy shockwave'],
    hollowpurple: ['Hollow Purple', 65000, 'Cutscene · Blue and Red converge into imaginary mass'],
    archangel: ['Archangel', 75000, 'Cutscene · Celestial guardian descends over the court']
  });
  Object.assign(FXS, {
    riftbreaker: {c:[0x72f7ff,0x9b5cff,0xff4fd8,0xffffff],s:6,up:8,g:-1,life:2.1,sz:.18},
    hollowpurple: {c:[0x8b35ff,0x6e20ef,0x9bbcff,0xffffff],s:6,up:8,g:-1,life:2,sz:.18},
    archangel: {c:[0xffffff,0xffe5a5,0xffc75c,0xd9c4ff],s:5,up:8,g:1,life:2.4,sz:.16}
  });
  Object.assign(CUTDUR, {riftbreaker:8.2,hollowpurple:7.8,archangel:9.2});

  const mat=(color,opacity=.7,add=true)=>new THREE.MeshBasicMaterial({color,transparent:true,opacity,side:THREE.DoubleSide,blending:add?THREE.AdditiveBlending:THREE.NormalBlending,depthWrite:false,fog:false});
  function title(C,main,sub,color,glow){
    C.title=wOverlay(C,'position:fixed;inset:0;z-index:30;pointer-events:none;opacity:0;display:flex;align-items:center;justify-content:center;flex-direction:column;text-align:center;font:900 clamp(38px,8vw,100px) Impact,system-ui,sans-serif;letter-spacing:7px;color:'+color+';text-shadow:0 0 14px '+glow+',0 0 36px '+glow+',0 5px 18px #000');
    C.title.innerHTML='<div>'+main+'</div><div style="font:800 clamp(10px,1.8vw,17px) system-ui;letter-spacing:7px;color:#fff;margin-top:12px">'+sub+'</div>';
  }
  function arc(C,color){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(21),3));const l=new THREE.Line(geo,new THREE.LineBasicMaterial({color,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false}));l.frustumCulled=false;C.g.add(l);return l}
  function arcTick(l,x,y,z,a,r,t){const p=l.geometry.attributes.position;for(let j=0;j<=6;j++){const u=j/6,v=a+Math.sin(t*17+j*1.8)*.12,rr=r*(.35+u*.72);p.setXYZ(j,x+Math.cos(v)*rr,y+Math.sin(v)*rr,z+Math.sin(t*9+j)*.08)}p.needsUpdate=true}

  function setupGoal(C,id){
    const dur=CUTDUR[id];wInit(C,dur);const g=C.g,x=H.x,y=RIM+.9,z=H.z-.45;
    C.kind=id;C.root=new THREE.Group();C.root.position.set(x,y,z);g.add(C.root);
    C.parts=[];C.rings=[];C.arcs=[];C.shards=[];C.wings=[];

    if(id==='riftbreaker'){
      C.root.add(new THREE.Mesh(new THREE.CircleGeometry(1.35,56),mat(0x090516,.9,false)));
      C.core=new THREE.Mesh(new THREE.SphereGeometry(.72,28,20),mat(0x7830ff,.55));C.root.add(C.core);
      [2.15,1.8,1.4].forEach((r,i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r,.025+i*.008,8,72),mat([0x70edff,0xa15cff,0xff70db][i],.68-i*.1));C.root.add(m);C.rings.push(m)});
      for(let i=0;i<24;i++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.07+Math.random()*.07,0),mat([0x73edff,0x9c59ff,0xff6cdd][i%3],.85));C.root.add(m);C.shards.push({m,a:Math.random()*6.28,r:2.3+Math.random()*.7,v:.5+Math.random()})}
      for(let i=0;i<5;i++)C.arcs.push(arc(C,i%2?0x9d6aff:0x78efff));
      title(C,'RIFTBREAKER','REALITY JUST BROKE','#c9fbff','#8e4dff');
    } else if(id==='hollowpurple'){
      C.blue=new THREE.Mesh(new THREE.SphereGeometry(.48,24,18),mat(0x398dff,.9));C.blue.position.x=-1.35;C.root.add(C.blue);
      C.red=new THREE.Mesh(new THREE.SphereGeometry(.48,24,18),mat(0xff3f6a,.9));C.red.position.x=1.35;C.root.add(C.red);
      C.proj=new THREE.Group();C.root.add(C.proj);
      C.proj.add(new THREE.Mesh(new THREE.SphereGeometry(.92,32,24),mat(0x8d35ff,.35)));
      C.proj.add(new THREE.Mesh(new THREE.SphereGeometry(.62,28,20),mat(0x7020ee,.7)));
      C.proj.add(new THREE.Mesh(new THREE.SphereGeometry(.3,24,18),mat(0xf4eaff,.98)));
      [1,.77,1.16].forEach((r,i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r,.018,8,56),mat([0xb76aff,0x93baff,0xf0ddff][i],.7));m.rotation.set(.4+i*.4,.2,i*.7);C.proj.add(m);C.rings.push(m)});
      const trail=new THREE.Mesh(new THREE.CylinderGeometry(.08,.36,3.4,24,1,true),mat(0x8b35ff,.24));trail.rotation.x=Math.PI/2;trail.position.z=-2;C.proj.add(trail);C.trail=trail;
      for(let i=0;i<5;i++)C.arcs.push(arc(C,i%2?0xc39aff:0x95bbff));
      title(C,'HOLLOW PURPLE','IMAGINARY MASS','#f2e7ff','#873cff');
    } else {
      const ivory=new THREE.MeshStandardMaterial({color:0xfff3d6,emissive:0xffd77a,emissiveIntensity:.35,roughness:.45});
      const gold=new THREE.MeshStandardMaterial({color:0xffd77c,emissive:0xffa928,emissiveIntensity:.55,metalness:.7,roughness:.28});
      const robe=new THREE.Mesh(new THREE.ConeGeometry(.39,1.15,20),ivory);robe.position.y=-.42;robe.scale.z=.55;C.root.add(robe);
      const chest=new THREE.Mesh(new THREE.SphereGeometry(.25,20,16),ivory);chest.position.y=.18;chest.scale.set(.82,1.1,.55);C.root.add(chest);
      const head=new THREE.Mesh(new THREE.SphereGeometry(.18,20,16),mat(0xfff8e8,.98));head.position.y=.78;C.root.add(head);
      [-1,1].forEach(side=>{const w=new THREE.Group();w.position.set(side*.2,.28,-.05);C.root.add(w);for(let i=0;i<12;i++){const u=i/11,f=new THREE.Mesh(new THREE.SphereGeometry(.5,12,10),i%3===0?gold:ivory);f.scale.set(.12,.48+Math.sin(u*Math.PI)*.34,.055);f.position.set(side*(.15+u*.92),u*.24,-u*.035);f.rotation.z=side*-.48;w.add(f)}C.wings.push({w,side})});
      C.halo=new THREE.Group();C.halo.position.set(0,1.12,-.05);C.root.add(C.halo);C.halo.add(new THREE.Mesh(new THREE.TorusGeometry(.68,.035,10,64),gold));
      C.beam=new THREE.Mesh(new THREE.CylinderGeometry(.22,1.15,12,28,1,true),mat(0xffedc1,0));C.beam.position.set(0,3.05,-.25);C.root.add(C.beam);
      C.sig=new THREE.Group();C.sig.position.set(0,-y+.04,1.0);C.root.add(C.sig);
      [1,1.45,1.95,2.35].forEach((r,i)=>{const m=new THREE.Mesh(new THREE.RingGeometry(r,r+.018,72),mat(i%2?0xffd47a:0xfff0c7,0));m.rotation.x=-Math.PI/2;C.sig.add(m);C.parts.push(m)});
      title(C,'ARCHANGEL','THE HEAVENS HAVE ANSWERED','#fff3d2','#ffc45b');
    }

    C.waves=[];for(let i=0;i<3;i++){const w=new THREE.Mesh(new THREE.RingGeometry(.58,.68,64),mat(id==='archangel'?0xffe3a0:0x9b72ff,0));w.rotation.x=-Math.PI/2;w.position.set(x,.045+i*.003,H.z+.55);g.add(w);C.waves.push({m:w,delay:(id==='archangel'?4:2)+i*.35})}
    C.particles=wPool(C,420,.17,true);C.light=new THREE.PointLight(id==='archangel'?0xffdf9b:id==='hollowpurple'?0x963cff:0x8b4dff,0,18,2);C.light.position.set(x,y,z+1);g.add(C.light);C.acc=0;C.arcAcc=0;C.hit=false;
    wCam(C,t=>[H.x+1.5,y+2.5,H.z+11.5,H.x,y,H.z,52,wBl(t,0,dur-.2,.8,.9)]);
  }

  function tickGoal(C,dt){
    const t=C.t,id=C.kind,dur=C.dur,fade=1-sm(cl((t-(dur-.95))/.95,0,1));
    if(id==='riftbreaker'){
      C.root.scale.setScalar(.12+sm(cl(t/.9,0,1))*.88);C.root.rotation.z+=dt*.12;C.core.scale.setScalar(.8+Math.sin(t*7)*.08);
      C.rings.forEach((r,i)=>{r.rotation.z+=dt*(i%2?-1.2:1.5);r.material.opacity=fade*(.2+sm(cl(t/.9,0,1))*(.6-i*.1))});
      C.shards.forEach(s=>{s.a+=dt*s.v;s.m.position.set(Math.cos(s.a)*s.r,Math.sin(s.a)*s.r*.76,Math.sin(s.a*1.5)*.16);s.m.rotation.x+=dt*1.5;s.m.rotation.y+=dt*1.8;s.m.material.opacity=fade*.82});
    } else if(id==='hollowpurple'){
      const merge=sm(cl((t-.2)/1.25,0,1)),launch=sm(cl((t-1.75)/.38,0,1)),travel=sm(cl((t-1.95)/2.35,0,1));
      C.blue.position.x=-1.35+merge*1.35;C.red.position.x=1.35-merge*1.35;C.blue.scale.setScalar(1-merge*.45);C.red.scale.setScalar(1-merge*.45);
      C.blue.material.opacity=fade*(.9-merge*.35);C.red.material.opacity=fade*(.9-merge*.35);
      C.proj.visible=t>1.15&&t<6.85;C.proj.position.set(0,0,.25+travel*5);C.proj.scale.setScalar(.22+launch*.9);C.proj.rotation.z+=dt*.48;C.trail.material.opacity=fade*launch*(.1+.14*(.5+.5*Math.sin(t*10)));
      C.rings.forEach((r,i)=>{r.rotation.z+=dt*(i%2?-1.7:1.4);r.rotation.y+=dt*(i%2?.9:-.8);r.material.opacity=fade*(.25+launch*.45)});
    } else {
      const open=sm(cl((t-1)/2,0,1)),descend=sm(cl((t-2.05)/1.1,0,1));
      C.root.scale.setScalar(.08+sm(cl(t/1.55,0,1))*.92);C.wings.forEach(o=>{o.w.scale.set(open,open,1);o.w.rotation.z=-o.side*(1-open)*.28});
      C.halo.rotation.z+=dt*.24;C.beam.material.opacity=fade*descend*.16;C.sig.scale.setScalar(.15+sm(cl(t/1.55,0,1))*.85);
      C.parts.forEach((r,i)=>{r.material.opacity=fade*(.1+sm(cl(t/1.55,0,1))*.46);r.rotation.z+=dt*(i%2?-.045:.06)});
    }
    C.arcAcc+=dt;if(C.arcAcc>.065){C.arcAcc=0;C.arcs.forEach((l,i)=>{arcTick(l,H.x,RIM+.9,H.z-.4,t*(i%2?-1.8:1.8)+i*1.1,id==='hollowpurple'?.85:1.8,t);l.material.opacity=fade*(id==='hollowpurple'?.18+Math.random()*.45:.15+Math.random()*.4)})}
    C.waves.forEach(o=>{const age=t-o.delay,p=cl(age/2.1,0,1);o.m.scale.setScalar(age<0?.001:.001+p*8.5);o.m.material.opacity=age<0?0:fade*.32*(1-p)});
    C.particles.tick(dt,-.25,1.2);C.acc+=dt;if(C.acc>.06&&t<dur-.5){C.acc=0;C.particles.burst(H.x,RIM+.85,H.z-.3,10,3,2.8,1.6,FXS[id].c,1.3)}
    C.light.intensity=fade*(.7+sm(cl(t/1.5,0,1))*5+Math.sin(t*5)*.25);const titleIn=sm(cl((t-(id==='archangel'?3.8:id==='hollowpurple'?2.35:3))/.45,0,1));const titleOut=1-sm(cl((t-(dur-1.4))/.6,0,1));C.title.style.opacity=String(titleIn*titleOut);
    if(!C.hit&&t>(id==='archangel'?4.08:id==='hollowpurple'?4.08:2.05)){C.hit=true;SHK=id==='hollowpurple'?.82:.65;flashScreen('nv')}
  }
  ['riftbreaker','hollowpurple','archangel'].forEach(id=>WFX[id]={setup:C=>setupGoal(C,id),tick:tickGoal});

  // GOKU-INSPIRED SUPER SAIYAN POWER-UP CELEBRATION
  Object.assign(CELS,{saiyan:['Super Saiyan Power-Up',2500]});
  Object.assign(CEL2D,{saiyan:4.6});CELMOVE.saiyan=1;
  const baseArm=celArm;
  celArm=function(q,i,side){
    if(q&&q.cel&&q.cel.id==='saiyan'){const u=cl(q.cel.t/(q.cel.D||4.6),0,1),lift=sm(cl((u-.12)/.58,0,1)),pulse=Math.sin(q.cel.t*8+i*Math.PI)*.035;return[side*(.28-lift*.12),.48+lift*.72+pulse,.22+lift*.2]}
    return baseArm(q,i,side);
  };
  function makeSaiyanFx(q){
    const g=new THREE.Group();q.g.add(g);
    const aura=new THREE.Mesh(new THREE.CylinderGeometry(.28,.76,2.55,28,1,true),mat(0xffc52e,.12));aura.position.y=1.22;g.add(aura);
    const core=new THREE.Mesh(new THREE.SphereGeometry(.54,24,18),mat(0xfff0a0,.1));core.position.y=1.12;core.scale.set(.9,1.55,.72);g.add(core);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.75,.022,8,64),mat(0xffdf55,.4));ring.rotation.x=Math.PI/2;ring.position.y=.09;g.add(ring);
    const flames=[];for(let i=0;i<12;i++){const a=i/12*6.283,m=new THREE.Mesh(new THREE.ConeGeometry(.105,.72+(i%3)*.13,7),mat(i%3?0xffc02f:0xfff4a5,.4));m.position.set(Math.cos(a)*.52,.55+(i%4)*.28,Math.sin(a)*.48);g.add(m);flames.push({m,a,p:i*.72})}
    const sparks=[];for(let i=0;i<12;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.035,8,8),mat(i%3?0xffd94d:0xffffff,.9));g.add(m);sparks.push({m,a:i/12*6.283,p:i*.9})}
    const wave=new THREE.Mesh(new THREE.RingGeometry(.55,.67,64),mat(0xffe58a,0));wave.rotation.x=-Math.PI/2;wave.position.y=.045;g.add(wave);
    return{g,aura,core,ring,flames,sparks,wave};
  }
  const basePose=poseBody;
  poseBody=function(q,dt,o){
    basePose(q,dt,o);const c=q&&q.cel,active=!!(c&&c.id==='saiyan');
    if(!active){if(q&&q._saiyanFx)q._saiyanFx.g.visible=false;return}
    if(!q._saiyanFx)q._saiyanFx=makeSaiyanFx(q);const f=q._saiyanFx;f.g.visible=true;
    const u=cl(c.t/(c.D||4.6),0,1),charge=sm(cl(u/.68,0,1)),release=sm(cl((u-.62)/.18,0,1)),fade=1-sm(cl((u-.88)/.12,0,1)),pulse=.5+.5*Math.sin(c.t*12);
    f.aura.material.opacity=fade*(.035+charge*.1+release*.04);f.core.material.opacity=fade*(.035+charge*.11+release*.08);f.aura.scale.set( .9+charge*.14,1,.9+charge*.14);f.core.scale.set(.9+pulse*.08,1.55+charge*.12,.72+pulse*.06);f.ring.rotation.z+=dt*1.3;f.ring.material.opacity=fade*(.12+charge*.45);
    if(q.hips&&typeof q.hy==='number')q.hips.position.y=q.hy-(1-charge)*.07;if(q.torso)q.torso.rotation.x+=(1-charge)*.08-release*.04;
    f.flames.forEach(s=>{const flick=.75+.25*Math.sin(c.t*13+s.p);s.m.position.x=Math.cos(s.a+c.t*.3)*(.5+charge*.09);s.m.position.z=Math.sin(s.a+c.t*.3)*(.46+charge*.09);s.m.scale.y=(.28+charge*.9)*flick;s.m.material.opacity=fade*(.1+charge*.42+release*.12)});
    f.sparks.forEach(s=>{const a=s.a+c.t*(s.p%2?1.7:-1.45),r=.58+.16*Math.sin(c.t*5+s.p);s.m.position.set(Math.cos(a)*r,.25+(s.p%4)*.38+Math.sin(c.t*6+s.p)*.1,Math.sin(a)*r);s.m.material.opacity=fade*(.15+charge*.72)});
    const wp=sm(cl((u-.64)/.22,0,1));f.wave.scale.setScalar(.1+wp*3.7);f.wave.material.opacity=u<.64?0:fade*.65*(1-wp);
  };
  const baseMake=onMake;
  onMake=function(f){baseMake.apply(this,arguments);if(f&&f.by&&f.by.cel&&f.by.cel.id==='saiyan')f.by.cel.D=4.6};

  console.info('Hoops custom bundle installed: Riftbreaker, Hollow Purple, Archangel, Super Saiyan.');
})();
