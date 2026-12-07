(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(){let e=null,t=null,n=!1,r=!1;function i(){let e=globalThis.navigator?.audioSession;if(e)try{e.type=r?`playback`:`ambient`}catch{}}function a(){if(!e){let r=globalThis.AudioContext??globalThis.webkitAudioContext;if(!r)return!1;i(),e=new r({latencyHint:`interactive`}),t=e.createGain(),t.gain.value=+!n;let a=e.createDynamicsCompressor();a.threshold.value=-10,a.knee.value=12,a.ratio.value=6,a.attack.value=.004,a.release.value=.2,t.connect(a).connect(e.destination)}return e.state!==`running`&&e.resume().catch(()=>{}),!0}return{unlock:a,get context(){return e},get output(){return t},get muted(){return n},setMuted(r){n=!!r,t&&t.gain.setTargetAtTime(+!n,e.currentTime,.03)},setAlwaysAudible(e){r!==!!e&&(r=!!e,i())}}}var t=e=>440*2**(e/12),n=[t(5),t(9),t(12)],r=t(-7),i=t(0),a=t(17),o=[[1,1,1],[2,.32,.6],[3.01,.14,.38],[4.2,.07,.25]],s=1e-4;function c(e){function t(t,{delay:n=0,level:r=.3,ring:i=1.8}={}){let{context:a,output:c}=e;if(!a||!c)return;let l=a.currentTime+.01+n;for(let[e,n,u]of o){let o=a.createOscillator(),d=a.createGain(),f=l+i*u;o.type=`sine`,o.frequency.value=t*e,d.gain.setValueAtTime(s,l),d.gain.exponentialRampToValueAtTime(r*n,l+.012),d.gain.exponentialRampToValueAtTime(s,f),o.connect(d).connect(c),o.start(l),o.stop(f+.05)}}return{lantern(e){let r=n[e];r&&t(r,{level:.34})},fullGlow(){[...n,a].forEach((e,n)=>t(e,{delay:n*.11,level:.26,ring:2.4}))},home(){[i,n[0]].forEach((e,n)=>t(e,{delay:n*.18,level:.2,ring:2}))},stage(){[r,i,n[0],n[1]].forEach((e,n)=>t(e,{delay:n*.16,level:.24,ring:3.2}))}}}var l=new URL(`ambience-day-Bhv_-4F_.mp3`,import.meta.url).href,u=new URL(`ambience-night-_Dnry8dM.mp3`,import.meta.url).href,d=new URL(`murmur-calm-1-CvXmjAst.mp3`,import.meta.url).href,f=new URL(`murmur-calm-2-C7kIJ6Q6.mp3`,import.meta.url).href,p=new URL(`murmur-calm-3-CBzOCMTt.mp3`,import.meta.url).href,m=new URL(`murmur-curious-1-shqOz8cP.mp3`,import.meta.url).href,h=new URL(`murmur-curious-2-Dlc82-LF.mp3`,import.meta.url).href,g=new URL(`murmur-curious-3-D1rsTIFn.mp3`,import.meta.url).href,_=new URL(`murmur-fox-calm-1-BJf_tlDI.mp3`,import.meta.url).href,v=new URL(`murmur-fox-calm-2-V9jYj1tW.mp3`,import.meta.url).href,y=new URL(`murmur-fox-calm-3-qV6QxXMH.mp3`,import.meta.url).href,b=new URL(`murmur-fox-curious-1-CitNaIlX.mp3`,import.meta.url).href,x=new URL(`murmur-fox-curious-2-D9EYkh1B.mp3`,import.meta.url).href,S=new URL(`murmur-fox-curious-3-CfAWlzT3.mp3`,import.meta.url).href,C=new URL(`murmur-fox-happy-1-Bs1ETbxv.mp3`,import.meta.url).href,w=new URL(`murmur-fox-happy-2-D1mwH11Y.mp3`,import.meta.url).href,T=new URL(`murmur-fox-happy-3-BeJaUW7_.mp3`,import.meta.url).href,E=new URL(`murmur-fox-proud-1-CZWsV8-h.mp3`,import.meta.url).href,D=new URL(`murmur-fox-proud-2-B_TUPdm6.mp3`,import.meta.url).href,O=new URL(`murmur-fox-proud-3-Djrgmcq2.mp3`,import.meta.url).href,k=new URL(`murmur-fox-sleepy-1-CqQ6kmu_.mp3`,import.meta.url).href,A=new URL(`murmur-fox-sleepy-2-D05Wdo1K.mp3`,import.meta.url).href,j=new URL(`murmur-fox-sleepy-3-BnXufGHX.mp3`,import.meta.url).href,M=new URL(`murmur-happy-1-Ceu9YvdN.mp3`,import.meta.url).href,N=new URL(`murmur-happy-2-g5RZETyZ.mp3`,import.meta.url).href,P=new URL(`murmur-happy-3-mqahYsrn.mp3`,import.meta.url).href,F=new URL(`murmur-owl-calm-1-DWGa3mZy.mp3`,import.meta.url).href,I=new URL(`murmur-owl-calm-2-C4tTrS1A.mp3`,import.meta.url).href,ee=new URL(`murmur-owl-calm-3-DUDIYpz6.mp3`,import.meta.url).href,te=new URL(`murmur-owl-curious-1-C4w19d7d.mp3`,import.meta.url).href,ne=new URL(`murmur-owl-curious-2-CPKWEt8H.mp3`,import.meta.url).href,re=new URL(`murmur-owl-curious-3-s1kDx7Nk.mp3`,import.meta.url).href,ie=new URL(`murmur-owl-happy-1-KiYN1OJH.mp3`,import.meta.url).href,ae=new URL(`murmur-owl-happy-2-7RqQGf8b.mp3`,import.meta.url).href,oe=new URL(`murmur-owl-happy-3-C5QQ0xyE.mp3`,import.meta.url).href,se=new URL(`murmur-owl-proud-1-B6d0Jwbk.mp3`,import.meta.url).href,ce=new URL(`murmur-owl-proud-2-BWeuAekr.mp3`,import.meta.url).href,le=new URL(`murmur-owl-proud-3-CZL4oWtM.mp3`,import.meta.url).href,ue=new URL(`murmur-owl-sleepy-1-B41qKWMD.mp3`,import.meta.url).href,de=new URL(`murmur-owl-sleepy-2-DBCf-Qld.mp3`,import.meta.url).href,fe=new URL(`murmur-owl-sleepy-3-BXi-nyES.mp3`,import.meta.url).href,pe=new URL(`murmur-proud-1-C39G7yHm.mp3`,import.meta.url).href,me=new URL(`murmur-proud-2-BafrY3IV.mp3`,import.meta.url).href,he=new URL(`murmur-proud-3-BxZX51cZ.mp3`,import.meta.url).href,ge=new URL(`murmur-sleepy-1-CW4qIYal.mp3`,import.meta.url).href,_e=new URL(`murmur-sleepy-2-Bvlja8KF.mp3`,import.meta.url).href,ve=new URL(`murmur-sleepy-3-BOzUTB87.mp3`,import.meta.url).href,ye=new URL(`music-bed-BHdq9eyw.mp3`,import.meta.url).href,be=Object.fromEntries(Object.entries(Object.assign({"../assets/sound/ambience-day.mp3":l,"../assets/sound/ambience-night.mp3":u,"../assets/sound/murmur-calm-1.mp3":d,"../assets/sound/murmur-calm-2.mp3":f,"../assets/sound/murmur-calm-3.mp3":p,"../assets/sound/murmur-curious-1.mp3":m,"../assets/sound/murmur-curious-2.mp3":h,"../assets/sound/murmur-curious-3.mp3":g,"../assets/sound/murmur-fox-calm-1.mp3":_,"../assets/sound/murmur-fox-calm-2.mp3":v,"../assets/sound/murmur-fox-calm-3.mp3":y,"../assets/sound/murmur-fox-curious-1.mp3":b,"../assets/sound/murmur-fox-curious-2.mp3":x,"../assets/sound/murmur-fox-curious-3.mp3":S,"../assets/sound/murmur-fox-happy-1.mp3":C,"../assets/sound/murmur-fox-happy-2.mp3":w,"../assets/sound/murmur-fox-happy-3.mp3":T,"../assets/sound/murmur-fox-proud-1.mp3":E,"../assets/sound/murmur-fox-proud-2.mp3":D,"../assets/sound/murmur-fox-proud-3.mp3":O,"../assets/sound/murmur-fox-sleepy-1.mp3":k,"../assets/sound/murmur-fox-sleepy-2.mp3":A,"../assets/sound/murmur-fox-sleepy-3.mp3":j,"../assets/sound/murmur-happy-1.mp3":M,"../assets/sound/murmur-happy-2.mp3":N,"../assets/sound/murmur-happy-3.mp3":P,"../assets/sound/murmur-owl-calm-1.mp3":F,"../assets/sound/murmur-owl-calm-2.mp3":I,"../assets/sound/murmur-owl-calm-3.mp3":ee,"../assets/sound/murmur-owl-curious-1.mp3":te,"../assets/sound/murmur-owl-curious-2.mp3":ne,"../assets/sound/murmur-owl-curious-3.mp3":re,"../assets/sound/murmur-owl-happy-1.mp3":ie,"../assets/sound/murmur-owl-happy-2.mp3":ae,"../assets/sound/murmur-owl-happy-3.mp3":oe,"../assets/sound/murmur-owl-proud-1.mp3":se,"../assets/sound/murmur-owl-proud-2.mp3":ce,"../assets/sound/murmur-owl-proud-3.mp3":le,"../assets/sound/murmur-owl-sleepy-1.mp3":ue,"../assets/sound/murmur-owl-sleepy-2.mp3":de,"../assets/sound/murmur-owl-sleepy-3.mp3":fe,"../assets/sound/murmur-proud-1.mp3":pe,"../assets/sound/murmur-proud-2.mp3":me,"../assets/sound/murmur-proud-3.mp3":he,"../assets/sound/murmur-sleepy-1.mp3":ge,"../assets/sound/murmur-sleepy-2.mp3":_e,"../assets/sound/murmur-sleepy-3.mp3":ve,"../assets/sound/music-bed.mp3":ye})).map(([e,t])=>[e.split(`/`).pop().replace(/\.mp3$/,``),t])),xe=[`calm`,`happy`,`curious`,`proud`,`sleepy`],L={keepsake:`happy`},Se=3,Ce={moth:`murmur-`,fox:`murmur-fox-`,owl:`murmur-owl-`};function we(e,t,n=Math.random,r=`moth`){let i=Ce[r]??Ce.moth,a=xe.includes(e)?e:L[e]??`calm`,o=Array.from({length:Se},(e,t)=>`${i}${a}-${t+1}`).filter(e=>e!==t);return o[Math.min(o.length-1,Math.floor(n()*o.length))]}var R=.55,Te=.32;function z({night:e,visible:t}){if(!t)return{day:0,night:0,music:0};let n=Math.min(1,Math.max(0,e));return{day:R*(1-n),night:R*n,music:Te}}var B=.06,Ee=.8;function De(e){let t=new Map,n={},r=null,i={night:0,visible:!0},a=!1;function o(n){if(!t.has(n)){let r=be[n],{context:i}=e;t.set(n,!r||!i?Promise.resolve(null):fetch(r).then(e=>e.arrayBuffer()).then(e=>i.decodeAudioData(e)).catch(()=>null))}return t.get(n)}function s(t=1.5){let{context:r}=e;if(!r)return;let a=z(i);for(let[e,i]of Object.entries(n))i.gain.gain.setTargetAtTime(a[e],r.currentTime,t/3)}async function c(t,r){let i=await o(r),{context:a,output:c}=e;if(!i||!a||!c)return;let l=a.createGain();l.gain.value=0;let u=a.createBufferSource();u.buffer=i,u.loop=!0,u.loopStart=B,u.loopEnd=i.duration-B,u.connect(l).connect(c),u.start(a.currentTime+.05,B),n[t]={gain:l},s(4)}function l(t=`moth`){if(!a&&e.context){a=!0,c(`day`,`ambience-day`),c(`night`,`ambience-night`),c(`music`,`music-bed`);for(let e of xe)for(let n=1;n<=Se;n++)o(`${Ce[t]??Ce.moth}${e}-${n}`)}}return{start:l,async murmur(t,n=`moth`){let i=we(t,r,Math.random,n);r=i;let a=await o(i),{context:s,output:c}=e;if(!a||!s||!c||s.state!==`running`)return;let l=s.createGain();l.gain.value=Ee;let u=s.createBufferSource();u.buffer=a,u.connect(l).connect(c),u.start()},setScene(e){i={...i,...e},s(e.visible===!1?.4:1.5)}}}function Oe(e){let t=Number.parseInt(e.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}var ke={dawn:{ambient:Oe(`#ffd9c2`),fog:Oe(`#e3c3b8`),skyTop:Oe(`#8fa6cf`),skyBottom:Oe(`#ffd6b3`),glow:.8,night:.25},day:{ambient:Oe(`#ffffff`),fog:Oe(`#b7c9cf`),skyTop:Oe(`#7fb2d6`),skyBottom:Oe(`#dcebe6`),glow:.55,night:0},dusk:{ambient:Oe(`#ffc59a`),fog:Oe(`#d9a889`),skyTop:Oe(`#5d6aa8`),skyBottom:Oe(`#ffb37a`),glow:.95,night:.4},night:{ambient:Oe(`#6f83b3`),fog:Oe(`#1f2a44`),skyTop:Oe(`#0e1530`),skyBottom:Oe(`#2b3a63`),glow:1.25,night:1}},Ae=[[0,`night`],[4.5,`night`],[6.25,`dawn`],[8.5,`day`],[16.25,`day`],[18.5,`dusk`],[20.5,`night`],[24,`night`]],je=e=>e*e*(3-2*e),Me=(e,t,n)=>e+(t-e)*n,Ne=(e,t,n)=>[Me(e[0],t[0],n),Me(e[1],t[1],n),Me(e[2],t[2],n)];function Pe(e){let t=(e%24+24)%24,n=0;for(;n<Ae.length-2&&t>=Ae[n+1][0];)n++;let[r,i]=Ae[n],[a,o]=Ae[n+1],s=ke[i],c=ke[o];if(s===c)return s;let l=je((t-r)/(a-r));return{ambient:Ne(s.ambient,c.ambient,l),fog:Ne(s.fog,c.fog,l),skyTop:Ne(s.skyTop,c.skyTop,l),skyBottom:Ne(s.skyBottom,c.skyBottom,l),glow:Me(s.glow,c.glow,l),night:Me(s.night,c.night,l)}}var Fe=new URL(`lantern-a-BieHue9r.webp`,import.meta.url).href,Ie=new URL(`lantern-a-moss-BtuPtwFC.webp`,import.meta.url).href,Le=new URL(`lantern-b-BLsv1J7-.webp`,import.meta.url).href,Re=new URL(`lantern-b-moss-orCG73_P.webp`,import.meta.url).href,ze=new URL(`lantern-c-o5WfK7lb.webp`,import.meta.url).href,Be=new URL(`lantern-c-moss-DEcghnBY.webp`,import.meta.url).href,Ve=new URL(`old-lantern-Vu0ivRbM.webp`,import.meta.url).href,He=new URL(`great-trunk-BZAiiQie.webp`,import.meta.url).href,Ue=new URL(`great-tree-leaf-DJ9b_Vhy.webp`,import.meta.url).href,We=new URL(`broadleaf-Dx69271H.webp`,import.meta.url).href,Ge=new URL(`broadleaf-2-BI5aRMOE.webp`,import.meta.url).href,Ke=new URL(`broadleaf-3-DdWt5lYY.webp`,import.meta.url).href,qe=new URL(`pine-CteCcFaq.webp`,import.meta.url).href,Je=new URL(`pine-2-Dyd9cFnh.webp`,import.meta.url).href,Ye=new URL(`pine-3-CooTlNlj.webp`,import.meta.url).href,Xe=new URL(`ferns-D4s0UVuu.webp`,import.meta.url).href,Ze=new URL(`bush-1-BHyZ5Omf.webp`,import.meta.url).href,Qe=new URL(`bush-2-xM7pyDOX.webp`,import.meta.url).href,$e=new URL(`tuft-38f7mWWi.webp`,import.meta.url).href,et=new URL(`flower-pink-DqM1orzf.webp`,import.meta.url).href,tt=new URL(`flower-cream-BMwp_2A9.webp`,import.meta.url).href,nt=new URL(`flower-lilac-BUWPc76g.webp`,import.meta.url).href,rt=new URL(`flower-yellow-DEJ1Ux5O.webp`,import.meta.url).href,it=new URL(`rock-1-HYHpRbs3.webp`,import.meta.url).href,at=new URL(`rock-2-BnMlo5Ja.webp`,import.meta.url).href,ot=new URL(`rock-3-C_7l1jtW.webp`,import.meta.url).href,st=new URL(`hills-1-adAl6dVX.webp`,import.meta.url).href,ct=new URL(`hills-2-B4b3zMXK.webp`,import.meta.url).href,lt=new URL(`pebble-BVrWC93L.webp`,import.meta.url).href,ut=new URL(`feather-CTU6TBBk.webp`,import.meta.url).href,dt=new URL(`acorn-OC1O2yye.webp`,import.meta.url).href,ft=new URL(`shell-DMt0cRZM.webp`,import.meta.url).href,pt=new URL(`ribbon-DO2Jd9YN.webp`,import.meta.url).href,mt=new URL(`bell-CVaP9Nvu.webp`,import.meta.url).href,ht=new URL(`friend-blue-Dx-2HtiI.webp`,import.meta.url).href,gt=new URL(`friend-peach-K1dk03jX.webp`,import.meta.url).href,_t=new URL(`moth-idle-BTwOumat.webp`,import.meta.url).href,vt=new URL(`moth-happy-C5CIPFRp.webp`,import.meta.url).href,yt=new URL(`moth-curious-Bh-Hm58M.webp`,import.meta.url).href,bt=new URL(`moth-proud-DexD_OUn.webp`,import.meta.url).href,xt=new URL(`moth-sleepy-BgD-pZYd.webp`,import.meta.url).href,St=new URL(`moth-hop-BuGpG5OX.webp`,import.meta.url).href,Ct=new URL(`moth-keepsake-BUrVIqjw.webp`,import.meta.url).href,wt=new URL(`moth-blink-DJJoVJPS.webp`,import.meta.url).href,Tt=new URL(`grown-calm-Dia84ip5.webp`,import.meta.url).href,Et=new URL(`grown-happy-DKqIU-Yd.webp`,import.meta.url).href,Dt=new URL(`grown-sleepy-K0eG0aN5.webp`,import.meta.url).href,Ot=new URL(`grown-blink-3sv_pVri.webp`,import.meta.url).href,kt=new URL(`fox-idle-CPqqmkQn.webp`,import.meta.url).href,At=new URL(`fox-blink-qm1ORHmM.webp`,import.meta.url).href,jt=new URL(`fox-happy-CG-BwFuG.webp`,import.meta.url).href,Mt=new URL(`fox-curious-CWjELVOc.webp`,import.meta.url).href,Nt=new URL(`fox-proud-CyZe2Q8w.webp`,import.meta.url).href,Pt=new URL(`fox-sleepy-BAHsgN8H.webp`,import.meta.url).href,Ft=new URL(`fox-hop-Pygz4rw9.webp`,import.meta.url).href,It=new URL(`fox-keepsake-48BuPoaA.webp`,import.meta.url).href,Lt=new URL(`fox-grown-calm-CKsgKjVs.webp`,import.meta.url).href,Rt=new URL(`fox-grown-blink-pwoLwY9v.webp`,import.meta.url).href,zt=new URL(`fox-grown-happy-CrcK_7cO.webp`,import.meta.url).href,Bt=new URL(`fox-grown-sleepy-BuloszPU.webp`,import.meta.url).href,Vt=new URL(`owl-idle-CRPWtW09.webp`,import.meta.url).href,Ht=new URL(`owl-blink-DlXHW8Ad.webp`,import.meta.url).href,Ut=new URL(`owl-happy-Cmz3ctTg.webp`,import.meta.url).href,Wt=new URL(`owl-curious-D6nBSdph.webp`,import.meta.url).href,Gt=new URL(`owl-proud-CKOa6VHd.webp`,import.meta.url).href,Kt=new URL(`owl-sleepy-DyF_ljNU.webp`,import.meta.url).href,qt=new URL(`owl-hop-8b8Jb4sn.webp`,import.meta.url).href,Jt=new URL(`owl-keepsake-CqD-GLfu.webp`,import.meta.url).href,Yt=new URL(`owl-grown-calm-CDlTn5iv.webp`,import.meta.url).href,Xt=new URL(`owl-grown-blink-U4kOKONO.webp`,import.meta.url).href,Zt=new URL(`owl-grown-happy-S_mHpHZV.webp`,import.meta.url).href,Qt=new URL(`owl-grown-sleepy-D2RAMo4P.webp`,import.meta.url).href,$t=new URL(`satchel-lDyFPbTm.webp`,import.meta.url).href,en={"lantern-a":{url:Fe,aspect:.516},"lantern-a-moss":{url:Ie,aspect:.516},"lantern-b":{url:Le,aspect:.521},"lantern-b-moss":{url:Re,aspect:.521},"lantern-c":{url:ze,aspect:.555},"lantern-c-moss":{url:Be,aspect:.555},"old-lantern":{url:Ve,aspect:.42},"great-trunk":{url:He,aspect:.742},"great-tree-leaf":{url:Ue,aspect:.722},broadleaf:{url:We,aspect:.91},"broadleaf-2":{url:Ge,aspect:.469},"broadleaf-3":{url:Ke,aspect:1.481},pine:{url:qe,aspect:.411},"pine-2":{url:Je,aspect:.661},"pine-3":{url:Ye,aspect:.236},ferns:{url:Xe,aspect:1.971},"bush-1":{url:Ze,aspect:1.367},"bush-2":{url:Qe,aspect:2.594},tuft:{url:$e,aspect:1.654},"flower-pink":{url:et,aspect:1.188},"flower-cream":{url:tt,aspect:1.224},"flower-lilac":{url:nt,aspect:.938},"flower-yellow":{url:rt,aspect:1.02},"rock-1":{url:it,aspect:1.482},"rock-2":{url:at,aspect:2.749},"rock-3":{url:ot,aspect:1.928},"hills-1":{url:st,aspect:5.894},"hills-2":{url:ct,aspect:4.163},pebble:{url:lt,aspect:.664},feather:{url:ut,aspect:.359},acorn:{url:dt,aspect:.734},shell:{url:ft,aspect:.984},ribbon:{url:pt,aspect:.766},bell:{url:mt,aspect:.719},"friend-blue":{url:ht,aspect:.992},"friend-peach":{url:gt,aspect:.677},"moth-idle":{url:_t,aspect:1.041},"moth-happy":{url:vt,aspect:1.041},"moth-curious":{url:yt,aspect:1.041},"moth-proud":{url:bt,aspect:1.041},"moth-sleepy":{url:xt,aspect:1.041},"moth-hop":{url:St,aspect:1.041},"moth-keepsake":{url:Ct,aspect:1.041},"moth-blink":{url:wt,aspect:1.041},"grown-calm":{url:Tt,aspect:1.049},"grown-happy":{url:Et,aspect:1.049},"grown-sleepy":{url:Dt,aspect:1.049},"grown-blink":{url:Ot,aspect:1.049},"fox-idle":{url:kt,aspect:.852},"fox-blink":{url:At,aspect:.852},"fox-happy":{url:jt,aspect:.852},"fox-curious":{url:Mt,aspect:.852},"fox-proud":{url:Nt,aspect:.852},"fox-sleepy":{url:Pt,aspect:.852},"fox-hop":{url:Ft,aspect:.852},"fox-keepsake":{url:It,aspect:.852},"fox-grown-calm":{url:Lt,aspect:.91},"fox-grown-blink":{url:Rt,aspect:.91},"fox-grown-happy":{url:zt,aspect:.91},"fox-grown-sleepy":{url:Bt,aspect:.91},"owl-idle":{url:Vt,aspect:.943},"owl-blink":{url:Ht,aspect:.943},"owl-happy":{url:Ut,aspect:.943},"owl-curious":{url:Wt,aspect:.943},"owl-proud":{url:Gt,aspect:.943},"owl-sleepy":{url:Kt,aspect:.943},"owl-hop":{url:qt,aspect:.943},"owl-keepsake":{url:Jt,aspect:.943},"owl-grown-calm":{url:Yt,aspect:.975},"owl-grown-blink":{url:Xt,aspect:.975},"owl-grown-happy":{url:Zt,aspect:.975},"owl-grown-sleepy":{url:Qt,aspect:.975},satchel:{url:$t,aspect:.879}},tn={tree:[`broadleaf`,`broadleaf-2`,`broadleaf-3`],pine:[`pine`,`pine-2`,`pine-3`],bush:[`bush-1`,`bush-2`,`ferns`],grass:[`tuft`,`tuft`,`ferns`],rock:[`rock-1`,`rock-2`,`rock-3`],hill:[`hills-1`,`hills-2`],trunk:[`great-trunk`],canopy:[`great-tree-leaf`],friend:[`friend-blue`,`friend-peach`],"old-lantern":[`old-lantern`]},nn={"#f2a7b8":`flower-pink`,"#fff3d6":`flower-cream`,"#b9a2e6":`flower-lilac`,"#ffd766":`flower-yellow`};function rn(e,t){let n=e.kind===`flower`?nn[e.color]??`flower-pink`:tn[e.kind]?.[t%tn[e.kind].length];return n?{name:n,mirror:t%2==1&&e.kind!==`trunk`&&e.kind!==`canopy`,fit:e.kind===`hill`?`width`:`height`}:null}var an=[{clean:`lantern-a`,moss:`lantern-a-moss`,window:{x:.5,y:.605,w:.265,h:.145}},{clean:`lantern-b`,moss:`lantern-b-moss`,window:{x:.498,y:.615,w:.18,h:.094}},{clean:`lantern-c`,moss:`lantern-c-moss`,window:{x:.512,y:.617,w:.222,h:.129}}];function on(e){return an[e%an.length]}var sn=e=>e,cn={moth:{small:`moth`,grown:`grown`},fox:{small:`fox`,grown:`fox-grown`},owl:{small:`owl`,grown:`owl-grown`}};function ln({kind:e=`moth`,pose:t,form:n,awake:r,blinking:i,inAir:a}){let{small:o,grown:s}=cn[e]??cn.moth,c=!r||t===`sleepy`;return n===2?c?`${s}-sleepy`:a||t===`happy`||t===`proud`?`${s}-happy`:`${s}-${i?`blink`:`calm`}`:c?`${o}-sleepy`:a?`${o}-hop`:[`happy`,`curious`,`proud`,`keepsake`].includes(t)?`${o}-${t}`:`${o}-${i?`blink`:`idle`}`}function un(e,t,n){return en[ln({kind:e,pose:t,form:n,awake:!0,blinking:!1,inAir:!1})]?.url??null}function dn({now:e=()=>Date.now(),offsetMs:t=0}={}){let n=t;return{now:()=>e()+n,advance(e){n+=e},setOffset(e){n=e},getOffset:()=>n}}var fn=[{id:0,at:0,name:`Before first light`,radius:0},{id:1,at:1,name:`First light`,radius:2.4},{id:2,at:6,name:`Moss and water`,radius:4.2},{id:3,at:15,name:`Fireflies`,radius:7.5},{id:4,at:30,name:`Homecoming`,radius:14},{id:5,at:60,name:`The grove remembers`,radius:45}],pn=fn.length-1;function mn(e){let t=0;for(let n of fn)e>=n.at&&(t=n.id);return t}function hn(e){let t=fn[e+1];return t?t.at:null}function gn(e,t){let n=hn(t);if(n===null)return 1;let r=fn[t].at;return Math.min(1,Math.max(0,(e-r)/(n-r)))}function _n(e){let t=String(e??``).replace(/\s+/g,` `).trim();return Array.from(t).slice(0,24).join(``).trim()}var vn=(e,t)=>e.toLocaleLowerCase()===t.toLocaleLowerCase(),yn=new Map([{id:`stepping-stones`,name:`the stepping stones`,title:`The stepping stones`,ring:1,holds:`page`,page:1,strand:`water`,firstFind:`satchel`},{id:`fern-bank`,name:`the fern bank lantern`,title:`The fern bank lantern`,ring:1,holds:`sleeper`,strand:`moss`},{id:`bramble-arch`,name:`the bramble arch`,title:`The bramble arch`,ring:1,holds:`finds`,strand:`flame`},{id:`mill-pond`,name:`the mill pond`,title:`The mill pond`,ring:2,holds:`page`,page:2,strand:`water`},{id:`mossy-stair`,name:`the mossy stair`,title:`The mossy stair`,ring:2,holds:`page`,page:3,strand:`moss`},{id:`glow-worm-hollow`,name:`the glow-worm hollow`,title:`The glow-worm hollow`,ring:2,holds:`finds`,strand:`flame`},{id:`windy-ridge`,name:`the windy ridge`,title:`The windy ridge`,ring:3,holds:`page`,page:4,strand:`flame`},{id:`leaning-pine`,name:`the leaning pine lantern`,title:`The leaning pine lantern`,ring:3,holds:`sleeper`,strand:`moss`,asks:`leaf-cloak`},{id:`deep-wood`,name:`the deep wood`,title:`The deep wood`,ring:4,holds:`page`,page:5,strand:`moss`,asks:`brass-lantern`,firstFind:`compass`},{id:`reed-pool`,name:`the reed pool lantern`,title:`The reed pool lantern`,ring:4,holds:`sleeper`,strand:`water`},{id:`far-shore`,name:`the far shore`,title:`The far shore`,ring:5,holds:`page`,page:6,strand:`water`,asks:`compass`},{id:`high-meadow`,name:`the high meadow`,title:`The high meadow`,ring:5,holds:`finds`,strand:`flame`}].map(e=>[e.id,e])),bn=e=>yn.get(e)??null,xn=`lantern-grove`,Sn={real:`lantern-grove:v1`,sandbox:`lantern-grove:v1:sandbox`,backup:`lantern-grove:v1:unreadable`},Cn=[`story`,`spirit`,`name`,`glow`,`rituals`,`lantern`,`journey`,`install`,`done`],wn=[`moth`,`fox`,`owl`],Tn=[`ember`,`honey`,`dew`,`leaf`,`petal`],En=[`water`,`moss`,`flame`],Dn=`leaf`,On=/^\d{4}-\d{2}-\d{2}$/;function kn(e){return{version:2,createdAt:e,spiritName:``,spirit:wn[0],glow:Tn[0],firstStep:Cn[0],onboarded:!1,rituals:[],nextRitualId:1,days:{},light:0,stage:0,dew:0,journeys:{waiting:0,away:null,home:null,visits:{},firstMade:!1},gear:[],reached:[],shown:[],lastSeenDay:null,keepsakes:[],seen:{chapters:[],lines:{},lineSeq:0},settings:{sound:!0,music:!0,alwaysAudible:!1,reducedMotion:null}}}var An=e=>typeof e==`object`&&!!e&&!Array.isArray(e),jn=(e,t=0)=>Math.max(t,Math.floor(Number(e))||0),Mn=e=>Array.isArray(e)?e.filter(e=>typeof e==`string`):[],Nn=e=>[...new Set(e)],Pn=(e,t)=>t.includes(e)?e:t[0];function Fn(e){let t=[],n=new Set,r=new Set;for(let i of Array.isArray(e)?e:[]){if(!An(i)||typeof i.id!=`string`||typeof i.name!=`string`)continue;let e=_n(i.name);if(!(e===``||r.has(i.id)||t.some(t=>vn(t.name,e)))&&!(!Number.isInteger(i.lantern)||i.lantern<0||i.lantern>=3)&&!n.has(i.lantern)&&(n.add(i.lantern),r.add(i.id),t.push({id:i.id,name:e,lantern:i.lantern,strand:En.includes(i.strand)?i.strand:En[i.lantern],icon:typeof i.icon==`string`&&i.icon!==``?i.icon:Dn}),t.length===3))break}return t}function In(e){let t={};if(!An(e))return t;for(let[n,r]of Object.entries(e))On.test(n)&&An(r)&&(t[n]={done:Mn(r.done),full:r.full===!0});return t}function Ln(e){let t={waiting:0,away:null,home:null,visits:{},firstMade:!1};if(!An(e))return t;t.waiting=jn(e.waiting),t.firstMade=e.firstMade===!0;let{away:n,home:r}=e;An(n)&&bn(n.to)&&Number.isFinite(n.leftAt)&&Number.isFinite(n.endsAt)?t.away={to:n.to,leftAt:n.leftAt,endsAt:n.endsAt,first:n.first===!0}:An(r)&&bn(r.from)&&(t.home={from:r.from,first:r.first===!0});for(let[n,r]of Object.entries(An(e.visits)?e.visits:{}))bn(n)&&Number.isInteger(r)&&r>0&&(t.visits[n]=r);return t}function Rn(e){return Cn.includes(e.firstStep)?e.firstStep:e.onboarded===!0?`done`:Cn[0]}function zn(e){let t=kn(jn(e?.createdAt));if(!An(e))return t;let n=Fn(e.rituals),r=jn(e.light),i=Math.min(pn,jn(e.stage)),a=n.reduce((e,t)=>Math.max(e,Number(t.id.slice(1))||0),0),o=An(e.seen)?e.seen:{},s={};for(let[e,t]of Object.entries(An(o.lines)?o.lines:{}))Number.isFinite(t)&&(s[e]=t);let c=Rn(e),l=e=>Nn(Mn(e)).filter(e=>bn(e)),u={...t.settings};if(An(e.settings)){for(let t of[`sound`,`music`,`alwaysAudible`])typeof e.settings[t]==`boolean`&&(u[t]=e.settings[t]);typeof e.settings.reducedMotion==`boolean`&&(u.reducedMotion=e.settings.reducedMotion)}return{...t,spiritName:_n(typeof e.spiritName==`string`?e.spiritName:``),spirit:Pn(e.spirit,wn),glow:Pn(e.glow,Tn),firstStep:c,onboarded:c===`done`,rituals:n,nextRitualId:Math.max(jn(e.nextRitualId,1),a+1),days:In(e.days),light:r,stage:Math.max(i,mn(r)),dew:jn(e.dew),journeys:Ln(e.journeys),gear:Nn(Mn(e.gear)),reached:l(e.reached),shown:l(e.shown),lastSeenDay:typeof e.lastSeenDay==`string`&&On.test(e.lastSeenDay)?e.lastSeenDay:null,keepsakes:(Array.isArray(e.keepsakes)?e.keepsakes:[]).filter(e=>An(e)&&typeof e.id==`string`&&typeof e.day==`string`).map(e=>({id:e.id,day:e.day})),seen:{chapters:Mn(o.chapters),lines:s,lineSeq:jn(o.lineSeq)},settings:u}}function Bn(e,t){try{e.setItem(Sn.backup,t)}catch{}}function Vn(e,t=`real`){let n;try{n=e.getItem(Sn[t])}catch{return{state:null,problem:`unavailable`}}if(n==null)return{state:null,problem:null};let r;try{r=JSON.parse(n)}catch{r=null}return!An(r)||typeof r.version!=`number`?(Bn(e,n),{state:null,problem:`unreadable`}):r.version>2?{state:null,problem:`newer`}:{state:zn(r),problem:null}}function Hn(e,t,n=`real`){try{return e.setItem(Sn[n],JSON.stringify(t)),!0}catch{return!1}}function Un(e,t){try{e.removeItem(Sn[t])}catch{}}function Wn(e){return JSON.stringify({app:xn,version:2,state:e},null,2)}function Gn(e){let t;try{t=JSON.parse(e)}catch{t=null}if(!An(t)||t.app!==`lantern-grove`||!An(t.state))throw Error(`not-a-grove-file`);if(typeof t.version!=`number`||t.version>2)throw Error(`newer-version`);return zn(t.state)}function Kn(e,t){let n=structuredClone(t);return Hn(e,n,`sandbox`),n}var qn=864e5,Jn=e=>String(e).padStart(2,`0`),Yn=(e,t,n)=>`${e}-${Jn(t)}-${Jn(n)}`;function Xn(e){let[t,n,r]=e.split(`-`).map(Number);return Date.UTC(t,n-1,r)}function Zn(e){let t=new Date(e);return Yn(t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate())}function Qn(e){let t=new Date(e),n=Yn(t.getFullYear(),t.getMonth()+1,t.getDate());return t.getHours()<4?er(n,-1):n}function $n(e,t){return Math.round((Xn(t)-Xn(e))/qn)}function er(e,t){return Zn(Xn(e)+t*qn)}function tr(e){let t=er(e,-((new Date(Xn(e)).getUTCDay()+6)%7));return Array.from({length:7},(e,n)=>er(t,n))}function nr(e){let t=new Date(e);return t.getHours()+t.getMinutes()/60+t.getSeconds()/3600}function rr(e){let t=new Date(e).getHours();return t>=5&&t<8?`dawn`:t>=8&&t<17?`day`:t>=17&&t<20?`dusk`:`night`}var ir=[{name:`Drank a glass of water`,group:`done`,strand:`water`,icon:`glass-full`},{name:`Got out of bed`,group:`done`,strand:`flame`,icon:`sunrise`},{name:`Opened a window`,group:`done`,strand:`moss`,icon:`window`},{name:`Ate something`,group:`done`,strand:`moss`,icon:`bowl-spoon`},{name:`Stretch for a minute`,group:`morning`,strand:`flame`,icon:`stretching`},{name:`Make the bed`,group:`morning`,strand:`moss`,icon:`bed`},{name:`Step outside`,group:`morning`,strand:`moss`,icon:`door-exit`},{name:`Take my medicine`,group:`morning`,strand:`water`,icon:`pill`},{name:`Tidy one small thing`,group:`evening`,strand:`moss`,icon:`sparkles`},{name:`Read a page`,group:`evening`,strand:`flame`,icon:`book`},{name:`Wash my face`,group:`evening`,strand:`water`,icon:`wash`},{name:`Put the phone down`,group:`evening`,strand:`flame`,icon:`device-mobile-off`}];function ar(e){return e<=0?0:e*10+10}var or=3,sr=ir,cr=[`done`,`morning`,`evening`],lr=sr.map(e=>e.name),ur=e=>({state:e,events:[]}),dr={done:[],full:!1};function fr(e,t,n=null){let r=_n(t);if(r===``)throw Error(`empty-name`);if(e.rituals.some(e=>e.id!==n&&vn(e.name,r)))throw Error(`duplicate-name`);return r}var pr=(e,t)=>e.length>0&&e.every(e=>t.includes(e.id));function mr(e,t,n){let r=Qn(t),i=e.days[r];return i?{...e.days,[r]:{...i,full:n(i)}}:e.days}function hr(e,t,n){if(e.rituals.length>=or)throw Error(`max-rituals`);let r=typeof t==`string`?{name:t}:t??{},i=fr(e,r.name);if(r.strand!==void 0&&!En.includes(r.strand))throw Error(`unknown-strand`);let a=new Set(e.rituals.map(e=>e.lantern)),o=0;for(;a.has(o);)o++;let s=sr.find(e=>vn(e.name,i)),c={id:`r${e.nextRitualId}`,name:i,lantern:o,strand:r.strand??s?.strand??En[o],icon:typeof r.icon==`string`&&r.icon!==``?r.icon:s?.icon??`leaf`},l=[...e.rituals,c].sort((e,t)=>e.lantern-t.lantern),u=mr(e,n,e=>pr(l,e.done));return{state:{...e,rituals:l,nextRitualId:e.nextRitualId+1,days:u},events:[{type:`ritualAdded`,ritualId:c.id,lantern:o}]}}function gr(e,t,n){if(!e.rituals.some(e=>e.id===t))return ur(e);let r=fr(e,n,t),i=e.rituals.map(e=>e.id===t?{...e,name:r}:e);return{state:{...e,rituals:i},events:[{type:`ritualRenamed`,ritualId:t}]}}function _r(e,t,n){let r=e.rituals.find(e=>e.id===t);if(!r)return ur(e);let i=e.rituals.filter(e=>e.id!==t),a=mr(e,n,e=>e.full||pr(i,e.done));return{state:{...e,rituals:i,days:a},events:[{type:`ritualRemoved`,ritualId:t,lantern:r.lantern}]}}function vr(e,t,n){let r=e.rituals.find(e=>e.id===t),i=Qn(n),a=e.days[i]??dr;if(!r||a.done.includes(t))return ur(e);let o=[...a.done,t],s=pr(e.rituals,o),c=e.light+1,l=Math.max(e.stage,mn(c)),u=ar(o.length)-ar(a.done.length),d=[{type:`ritualDone`,ritualId:t,lantern:r.lantern,light:c,dew:u,firstOfDay:a.done.length===0}];l>e.stage&&d.push({type:`stageUp`,from:e.stage,to:l}),s&&d.push({type:`fullGlow`});let f={...e.journeys,waiting:e.journeys.waiting+1};return{state:{...e,light:c,stage:l,dew:e.dew+u,journeys:f,days:{...e.days,[i]:{done:o,full:s}}},events:d}}function yr(e,t,n){let r=e.rituals.find(e=>e.id===t),i=Qn(n),a=e.days[i];if(!r||!a||!a.done.includes(t))return ur(e);let o=a.done.filter(e=>e!==t),s={...e.days};o.length===0?delete s[i]:s[i]={done:o,full:!1};let c=Math.max(0,e.light-1),l=Math.max(0,e.dew-(ar(a.done.length)-ar(o.length))),u=e.journeys.waiting>0?{...e.journeys,waiting:e.journeys.waiting-1}:e.journeys;return{state:{...e,light:c,dew:l,journeys:u,days:s},events:[{type:`ritualUndone`,ritualId:t,lantern:r.lantern,light:c}]}}function br(e,t,n){return e.days[Qn(n)]?.done.includes(t)??!1}function xr({inTab:e=!1,installFirst:t=!1}={}){let n=Cn.filter(e=>e!==`install`);if(!e)return n;let r=t?1:n.length-1;return[...n.slice(0,r),`install`,...n.slice(r)]}function Sr(e,t={}){let n=xr(t),r=n.indexOf(e);if(r!==-1)return n[Math.min(r+1,n.length-1)];let i=xr({inTab:!0,installFirst:t.installFirst===!0}),a=i.indexOf(e);return a===-1?n[0]:i.slice(a+1).find(e=>n.includes(e))}function Cr(e,t={}){return xr(t).includes(e)?e:Sr(e,t)}function wr(e){return e.rituals.find(e=>sr.some(t=>t.group===`done`&&vn(t.name,e.name)))??e.rituals[0]??null}var Tr=[`story`,`spirit`,`name`,`glow`,`rituals`],Er=e=>!Tr.includes(e);function Dr(e,t){return t?{...e,spirit:t.spirit??e.spirit,lanterns:t.ember?e.lanterns.map(e=>e.index===0?{...e,state:`ember`}:e):e.lanterns}:e}function Or(e,t){let n=_n(t?.name??``);return n===``?{chosen:e,problem:`empty-name`}:e.some(e=>vn(e.name,n))?{chosen:e,problem:`duplicate-name`}:e.length>=or?{chosen:e,problem:`max-rituals`}:{chosen:[...e,{...t,name:n}],problem:null}}var kr=(e,t)=>e.filter(e=>!vn(e.name,t)),Ar=/^[A-Za-z0-9_-]+$/;function jr(e){let t=``;for(let n of new TextEncoder().encode(e))t+=String.fromCharCode(n);return btoa(t).replaceAll(`+`,`-`).replaceAll(`/`,`_`).replace(/=+$/,``)}function Mr(e){let t=e.replaceAll(`-`,`+`).replaceAll(`_`,`/`)+`=`.repeat((4-e.length%4)%4),n=atob(t);return new TextDecoder(`utf-8`,{fatal:!0}).decode(Uint8Array.from(n,e=>e.charCodeAt(0)))}function Nr(e){let t=jr(JSON.stringify({app:xn,version:2,state:e}));return t.length>6e3?null:t}function Pr(e){if(typeof e!=`string`||!Ar.test(e))return null;try{return Gn(Mr(e))}catch{return null}}function Fr(e){if(typeof e!=`string`||!e.startsWith(`#g=`))return null;let t=e.slice(3);return Ar.test(t)?t:null}function Ir(e){return!e.onboarded&&e.light===0}var Lr=[{id:`moth`,kind:`moth`,label:`The lantern moth.`,line:`Quick to notice, soft to land.`},{id:`fox`,kind:`fox`,label:`The ember fox.`,line:`Warm, curious, first through the door.`},{id:`owl`,kind:`owl`,label:`The moon owl.`,line:`Quiet, patient, sees far.`}],Rr={ember:{lantern:`#ffb45e`,aura:`#ffe2a8`},honey:{lantern:`#ffd27a`,aura:`#fff0c9`},dew:{lantern:`#8fcdf7`,aura:`#d5ecfb`},leaf:{lantern:`#a9dc8f`,aura:`#dff3d2`},petal:{lantern:`#f7a8c4`,aura:`#fbdde8`}},zr=[`Pip`,`Ember`,`Moss`,`Wren`,`Fig`,`Juniper`,`Pebble`,`Sorrel`,`Tansy`,`Clove`,`Nettle`,`Hazel`,`Thistle`,`Bo`,`Nori`,`Quill`];function Br(e,t){if(!wn.includes(t))throw Error(`unknown-spirit`);if(e.onboarded)throw Error(`already-chosen`);return e.spirit===t?{state:e,events:[]}:{state:{...e,spirit:t},events:[]}}function Vr(e,t){if(!Tn.includes(t))throw Error(`unknown-glow`);return e.glow===t?{state:e,events:[]}:{state:{...e,glow:t},events:[]}}function Hr(e,t=Math.random){let n=zr.filter(t=>t!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}var Ur=12e4,Wr=`stepping-stones`,Gr=`fern-bank`,Kr=6e4,qr=e=>({state:e,events:[]});function Jr(e){let{journeys:t}=e;return!t.firstMade&&t.waiting>0&&t.away===null&&t.home===null}function Yr(e,t){if(!Jr(e))return qr(e);let n={to:Wr,leftAt:t,endsAt:t+Ur,first:!0},r={...e.journeys,waiting:e.journeys.waiting-1,firstMade:!0,away:n};return{state:{...e,journeys:r},events:[{type:`spiritLeft`,to:n.to,endsAt:n.endsAt}]}}function Xr(e,t){let{away:n}=e.journeys;if(n===null||t<n.endsAt&&t>=n.leftAt)return qr(e);let r={...e.journeys,away:null,home:{from:n.to,first:n.first}};return{state:{...e,journeys:r},events:[{type:`spiritHome`,from:n.to}]}}function Zr(e,t){let n=bn(t.from)?.firstFind??null;return{gear:n!==null&&!e.gear.includes(n)?n:null,cleared:e.reached.includes(t.from)?null:t.from,shows:t.first&&!e.shown.includes(`fern-bank`)?Gr:null}}function Qr(e){let{home:t}=e.journeys;if(t===null)return qr(e);let n=Zr(e,t),r={...e.journeys.visits,[t.from]:(e.journeys.visits[t.from]??0)+1};return{state:{...e,gear:n.gear?[...e.gear,n.gear]:e.gear,reached:n.cleared?[...e.reached,n.cleared]:e.reached,shown:n.shows?[...e.shown,n.shows]:e.shown,journeys:{...e.journeys,home:null,visits:r}},events:[{type:`brought`,from:t.from,...n}]}}function $r(e,t){let n=e-t;if(n<=10*Kr)return`backSoon`;if(n<=90*Kr)return`backInAnHour`;let r=new Date(e).getHours();return r<12?`backByMorning`:r<17?`backThisAfternoon`:`backByEvening`}function ei(e,t){return e.journeys.home===null?Jr(e)?`send`:e.rituals.some(n=>!br(e,n.id,t))?`light`:null:`found`}var ti=[`pebble`,`feather`,`acorn`,`shell`,`ribbon`,`bell`],ni=2,ri=14;function ii(e,t){let n=Qn(t);if(e.lastSeenDay===null)return{state:{...e,lastSeenDay:n},events:[]};let r=$n(e.lastSeenDay,n);if(r<=0)return{state:e,events:[]};let i=[{type:`newDay`,day:n}],a=e.keepsakes,o=r-1;if(o>=ni){let e=new Set(a.map(e=>e.id)),t=ti.find(t=>!e.has(t))??null;t&&(a=[...a,{id:t,day:n}]),i.push({type:`welcomeBack`,long:o>=ri,keepsake:t})}return{state:{...e,lastSeenDay:n,keepsakes:a},events:i}}var ai=[{id:`prologue`,trigger:{type:`firstRun`},title:`The grove between`,pages:[`Between the everyday world and the spirit world there is a grove most people walk past. When its lanterns went quiet, the spirits who lived there curled up inside them to wait. One stayed awake, keeping the last ember warm, in case someone came by.`]},{id:`chapter1`,trigger:{type:`stage`,at:3},title:`Why the lanterns glow`,pages:[`The fireflies are back. The spirit watches them drift for a while, then begins to talk.`,`“Every lantern here was lit by someone doing a small thing they cared about. Not a grand thing. A small one, done again.”`,`“When the visitors stopped coming, the lanterns went to rest. I stayed, because an ember keeps if someone remembers where it is.”`,`“And you remembered. Look how far the light reaches now.”`]},{id:`chapter2`,trigger:{type:`stage`,at:5},title:`What the grove remembers`,pages:[`Tonight every lantern in the grove is glowing, even the old ones deep among the trees.`,`“I should tell you something,” the spirit says. “The grove keeps every light you have ever made. They do not go out.”`,`“Some days you will come, and some days you will not. The grove does not count those. It only keeps what you bring.”`,`“So come when you can. I will keep an ember warm. That is my part, and I like it.”`]}];function oi(e,t){return e.trigger.type===`firstRun`||e.trigger.type===`stage`&&t.stage>=e.trigger.at}function si(e){return ai.filter(t=>!e.seen.chapters.includes(t.id)&&oi(t,e)).map(e=>e.id)}function ci(e,t){return!ai.some(e=>e.id===t)||e.seen.chapters.includes(t)?e:{...e,seen:{...e.seen,chapters:[...e.seen.chapters,t]}}}var li=[{id:`wake-1`,when:`wake`,text:`Oh! It's awake, and looking right at you.`,mood:`curious`},{id:`wake-2`,when:`wake`,text:`It kept an ember warm, in case someone came by. Someone did.`,mood:`happy`},{id:`greetDawn-1`,when:`greetDawn`,text:`Good morning. The mist is still deciding what to do.`,mood:`sleepy`},{id:`greetDawn-2`,when:`greetDawn`,text:`You're up with the birds. So is {spirit}, nearly.`,mood:`sleepy`},{id:`greetDawn-3`,when:`greetDawn`,text:`First light. {spirit} likes it best, after all the other lights.`,mood:`calm`},{id:`greetDay-1`,when:`greetDay`,text:`There you are. {spirit} and the moss were keeping each other company.`,mood:`happy`},{id:`greetDay-2`,when:`greetDay`,text:`A good hour for small things.`,mood:`calm`},{id:`greetDay-3`,when:`greetDay`,text:`Hello again. The grove is listening.`,mood:`calm`},{id:`greetDusk-1`,when:`greetDusk`,text:`The light is turning to honey. {spirit} has saved you a seat.`,mood:`calm`},{id:`greetDusk-2`,when:`greetDusk`,text:`Evening already. The lanterns like this hour.`,mood:`calm`},{id:`greetNight-1`,when:`greetNight`,text:`Night owl hour. {spirit} and the stars are keeping watch.`,mood:`sleepy`},{id:`greetNight-2`,when:`greetNight`,text:`Night is soft here. Stay as long as you like.`,mood:`sleepy`},{id:`ritualDone-1`,when:`ritualDone`,text:`There. {spirit} saw the colour move.`,mood:`happy`},{id:`ritualDone-2`,when:`ritualDone`,text:`{spirit} hums. One more light, and the grove felt it.`,mood:`happy`},{id:`ritualDone-3`,when:`ritualDone`,text:`That one was yours. {spirit} is proud of you.`,mood:`proud`},{id:`ritualDone-4`,when:`ritualDone`,text:`Warm! {spirit} leans into the glow.`,mood:`happy`},{id:`ritualDone-5`,when:`ritualDone`,text:`The stone remembers how to glow.`,mood:`calm`},{id:`ritualDone-6`,when:`ritualDone`,text:`Little by little. That's how groves grow.`,mood:`calm`},{id:`fullGlow-1`,when:`fullGlow`,text:`All of them! {spirit} is glowing too.`,mood:`proud`},{id:`fullGlow-2`,when:`fullGlow`,text:`Every lantern lit. {spirit} could hum all night.`,mood:`happy`},{id:`fullGlow-3`,when:`fullGlow`,text:`A full glow. The whole grove is smiling.`,mood:`proud`},{id:`stage1-1`,when:`stage1`,text:`Colour! {spirit} had almost forgotten that green.`,mood:`happy`},{id:`stage1-2`,when:`stage1`,text:`First light. It begins with one.`,mood:`proud`},{id:`stage2-1`,when:`stage2`,text:`Listen. The pond is filling.`,mood:`curious`},{id:`stage2-2`,when:`stage2`,text:`Moss, water, flowers. You're bringing it all back.`,mood:`happy`},{id:`stage3-1`,when:`stage3`,text:`Fireflies! They only come where it feels safe.`,mood:`happy`},{id:`stage3-2`,when:`stage3`,text:`The great tree has leaves again. {spirit} is looking up.`,mood:`curious`},{id:`stage4-1`,when:`stage4`,text:`Homecoming. {spirit} always knew the grove could feel like this.`,mood:`happy`},{id:`stage4-2`,when:`stage4`,text:`{spirit} has grown, and the grove has room for everyone.`,mood:`proud`},{id:`stage5-1`,when:`stage5`,text:`The whole grove remembers now. So does {spirit}.`,mood:`proud`},{id:`stage5-2`,when:`stage5`,text:`Look at it. You did this, one light at a time.`,mood:`proud`},{id:`welcomeBack-1`,when:`welcomeBack`,text:`You're here. {spirit} kept a little light on for you.`,mood:`happy`},{id:`welcomeBack-2`,when:`welcomeBack`,text:`Oh, hello! Good timing. The embers are still warm.`,mood:`happy`},{id:`welcomeBack-3`,when:`welcomeBack`,text:`There you are. Everything is where it should be.`,mood:`calm`},{id:`welcomeBackLong-1`,when:`welcomeBackLong`,text:`It's you! {spirit} hops. Everything is right where it was.`,mood:`happy`},{id:`welcomeBackLong-2`,when:`welcomeBackLong`,text:`Welcome back. Nothing here went anywhere.`,mood:`calm`},{id:`keepsake-1`,when:`keepsake`,text:`{spirit} found this while wandering. It's yours now.`,mood:`curious`},{id:`keepsake-2`,when:`keepsake`,text:`Look what turned up. {spirit} saved it for you.`,mood:`happy`},{id:`undo-1`,when:`undo`,text:`No trouble. {spirit} tucks that light away again.`,mood:`calm`},{id:`undo-2`,when:`undo`,text:`Easily done. It'll be here when you want it.`,mood:`calm`},{id:`tap-1`,when:`tap`,text:`Hm? {spirit} looks up.`,mood:`curious`},{id:`tap-2`,when:`tap`,text:`{spirit} wriggles. That tickled.`,mood:`happy`},{id:`tap-3`,when:`tap`,text:`{spirit} is here.`,mood:`calm`},{id:`tap-4`,when:`tap`,text:`Listen. The trees are saying something.`,mood:`curious`},{id:`sentOut-1`,when:`sentOut`,text:`Off it goes. {spirit} likes a path it has not walked.`,mood:`curious`},{id:`sentOut-2`,when:`sentOut`,text:`{spirit} sets out, with one look back at the lanterns.`,mood:`calm`},{id:`homeAgain-1`,when:`homeAgain`,text:`{spirit} saw the lanterns from the path, and hurried.`,mood:`happy`},{id:`homeAgain-2`,when:`homeAgain`,text:`Home again. {spirit} has that pleased look.`,mood:`proud`}];[`streak`,`miss`,`fail`,`lost`,`lose`,`losing`,`broke`,`behind`].map(e=>[e,RegExp(`\\b${e}\\w*`,`i`)]);var ui=String.raw`\d+|an?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|few|several|many|couple of`;new RegExp(String.raw`\b(?:${ui})\s+(?:(?:long|short|whole|full|entire|more)\s+)?(?:day|night|week|month|year)s?\b`,`i`),[`XP`,`level up`,`quest`,`hero`,`trapped`,`alone`,`waiting for you`].map(e=>[e,RegExp(`\\b${e.replace(/ /g,`\\s+`)}\\b`,`i`)]);function di(e,t){return t?e.replaceAll(`{spirit}`,t):e.replace(/\{spirit\}/g,(t,n)=>n===0||/[.!?]\s+$/.test(e.slice(0,n))?`The spirit`:`the spirit`)}function fi(e,t,n){let{lines:r,lineSeq:i}=n.seen,a=null;for(let n of e)n.when===t&&(a===null||(r[n.id]??0)<(r[a.id]??0))&&(a=n);if(a===null)return{line:a,state:n};let o=i+1;return{line:a,state:{...n,seen:{...n.seen,lines:{...r,[a.id]:o},lineSeq:o}}}}var pi=[`sound`,`music`,`alwaysAudible`];function mi({clock:e,storage:t,env:n={inTab:!1,installFirst:!1}}){let r=new Map,i=()=>e.now();function a(e){let t=Cr(e.firstStep,n);return t===e.firstStep?e:{...e,firstStep:t,onboarded:t===`done`}}let o=Vn(t,`real`),s=a(o.state??kn(i())),c=o.problem!==`newer`&&o.problem!==`unavailable`,l=o.problem===`unavailable`?`off`:o.problem,u=!1,d=`real`,f=null,p=new Set;Un(t,`sandbox`);function m(e,t){return r.has(e)||r.set(e,new Set),r.get(e).add(t),()=>r.get(e).delete(t)}function h(e){for(let t of[...r.get(e.type)??[]])try{t(e)}catch(e){queueMicrotask(()=>{throw e})}}function g(){(d!==`real`||c)&&(Hn(t,s,d)?u=!1:u||(u=!0,h({type:`storageProblem`,problem:`off`})))}function _(){let e=[];for(let t of si(s))ai.find(e=>e.id===t).trigger.type===`firstRun`||p.has(t)||(p.add(t),e.push({type:`chapter`,id:t}));return e}function v(e){let t=e.state!==s;s=e.state,t&&g();let n=[...e.events,..._()];return n.forEach(h),t&&h({type:`changed`}),n}function y(e,t){return e?t.includes(e.id)?`lit`:s.stage===0?`dark`:`ember`:`mossy`}function b(e){return!e||e.done.length===0?`hollow`:e.full?`glow`:`filled`}function x(){let e=i(),t=Qn(e),n=s.days[t],r=n?n.done:[];return{dayKey:t,timeOfDay:rr(e),hour:nr(e),spiritName:s.spiritName,spirit:s.spirit,glow:s.glow,glowColors:Rr[s.glow],onboarded:s.onboarded,firstStep:s.firstStep,firstLanternRitualId:wr(s)?.id??null,rituals:s.rituals.map(e=>({id:e.id,name:e.name,lantern:e.lantern,strand:e.strand,icon:e.icon,doneToday:r.includes(e.id)})),lanterns:Array.from({length:3},(e,t)=>{let n=s.rituals.find(e=>e.lantern===t);return{index:t,ritualId:n?n.id:null,name:n?n.name:null,strand:n?n.strand:null,icon:n?n.icon:null,state:y(n,r)}}),light:s.light,dew:s.dew,stage:s.stage,stageName:fn[s.stage].name,nextStageAt:hn(s.stage),stageFraction:gn(s.light,s.stage),daysTended:Object.values(s.days).filter(e=>e.done.length>0).length,week:tr(t).map(e=>({key:e,status:b(s.days[e]),isToday:e===t,isFuture:$n(t,e)>0})),keepsakes:s.keepsakes.map(e=>({...e})),gear:[...s.gear],next:ei(s,e),journey:{waiting:s.journeys.waiting,away:s.journeys.away&&{to:s.journeys.away.to,name:bn(s.journeys.away.to).name,returnKey:$r(s.journeys.away.endsAt,e)},home:s.journeys.home!==null,canSendFirst:Jr(s)},fullGlowToday:n?n.full:!1,inSandbox:d===`sandbox`,storageProblem:u?`off`:l,dueChapters:si(s),settings:{...s.settings}}}function S(){let e=Xr(s,i()),t=e.state,n;if(t.onboarded)n=ii(t,i());else{let e=Qn(i());n={state:t.lastSeenDay===e?t:{...t,lastSeenDay:e},events:[]}}return v({state:n.state,events:[...e.events,...n.events]})}function C(e){if(e!==s.firstStep||e===`done`)throw Error(`not-this-step`);if(e===`name`&&s.spiritName===``)throw Error(`empty-name`);if(e===`rituals`&&s.rituals.length===0)throw Error(`no-rituals`);let t=Sr(e,n),r={...s,firstStep:t,onboarded:t===`done`};return e===`story`&&(r=ci(r,`prologue`)),v({state:r,events:[]})}function w(e){let t=fi(li,e,s);return t.line?(s=t.state,g(),{...t.line,text:di(t.line.text,s.spiritName)}):null}function T(e){let t=_n(e);if(t===``)throw Error(`empty-name`);return t===s.spiritName?[]:v({state:{...s,spiritName:t},events:[]})}function E(e={}){let t={...s.settings};for(let n of pi)typeof e[n]==`boolean`&&(t[n]=e[n]);return(e.reducedMotion===null||typeof e.reducedMotion==`boolean`)&&(t.reducedMotion=e.reducedMotion),v({state:{...s,settings:t},events:[]})}function D(){if(d!==`real`)throw Error(`real-only`)}function O(e){return p=new Set,v({state:a(e),events:[]})}function k(){d!==`sandbox`&&(f={state:s,announced:p,offset:e.getOffset()},s=Kn(t,s),p=new Set(p),d=`sandbox`,h({type:`changed`}))}function A(){d===`sandbox`&&(Un(t,`sandbox`),e.setOffset(f.offset),{state:s,announced:p}=f,f=null,d=`real`,h({type:`changed`}))}function j(){if(d!==`sandbox`)throw Error(`sandbox-only`)}function M(e,t){let n=t>s.stage?[{type:`stageUp`,from:s.stage,to:t}]:[];return{state:{...s,light:e,stage:t},events:n}}return{view:x,on:m,open:S,finishStep:C,complete:e=>v(vr(s,e,i())),undo:e=>v(yr(s,e,i())),addRitual:e=>v(hr(s,e,i())),renameRitual:(e,t)=>v(gr(s,e,t)),removeRitual:e=>v(_r(s,e,i())),markChapterSeen:e=>v({state:ci(s,e),events:[]}),say:w,renameSpirit:T,chooseSpirit:e=>v(Br(s,e)),sendFirstJourney:()=>v(Yr(s,i())),receive:()=>v(Qr(s)),setGlow:e=>v(Vr(s,e)),updateSettings:E,exportJSON(){return D(),Wn(s)},importJSON(e){return D(),O(Gn(e))},reset(){return D(),O(kn(i()))},exportCarry(){return d===`real`?Nr(s):null},importCarried(e){if(d!==`real`||!Ir(s))return!1;let t=Pr(e);return t?(O(t),!0):!1},enterSandbox:k,exitSandbox:A,debug:{advanceDays(t){j();let n=new Date(i()),r=new Date(n);return r.setDate(r.getDate()+t),e.advance(r.getTime()-n.getTime()),S()},bringHome(){j();let{away:t}=s.journeys;return t===null?[]:(e.advance(Math.max(0,t.endsAt-i())),S())},setHour(t){j();let[n,r,a]=Qn(i()).split(`-`).map(Number),o=Math.floor(t),s=+(o<4),c=new Date(n,r-1,a+s,o,0,Math.round((t-o)*3600));e.advance(c.getTime()-i()),h({type:`changed`})},addLights(e){j();let t=Math.max(0,s.light+Math.floor(e));return v(M(t,Math.max(s.stage,mn(t))))},jumpToStage(e){j();let t=Math.min(pn,Math.max(0,Math.floor(e)));return v(M(fn[t].at,t))}}}}var hi={center:[0,.3],lanterns:[{x:-1.5,z:.5},{x:0,z:-.6},{x:1.5,z:.5}],spirit:{x:.85,z:2.2},farLight:{x:-.85,y:3.2,z:-9.5},pond:{x:-.25,z:1.25,rx:1,rz:.55},keepsakeSpots:[{x:-1.4,z:2.2},{x:-.7,z:2.65},{x:.05,z:2.5},{x:1.5,z:2.8},{x:1.6,z:1.7},{x:-1.65,z:1.4}],pieces:[{id:`hill-a`,kind:`hill`,color:`#93b3a0`,x:-10,z:-36,w:34,h:10},{id:`hill-b`,kind:`hill`,color:`#a3bfa8`,x:12,z:-32,w:30,h:8},{id:`hill-c`,kind:`hill`,color:`#84a98c`,x:2,z:-24,w:40,h:6},{id:`line-1`,kind:`pine`,color:`#4f8263`,x:-11,z:-13.5,w:3.4,h:7,sway:.03},{id:`line-2`,kind:`pine`,color:`#588a68`,x:-7.4,z:-12.5,w:3.2,h:6.4,sway:.03},{id:`line-3`,kind:`tree`,color:`#5f9468`,x:-4.2,z:-13.2,w:5,h:7.2,sway:.03},{id:`line-4`,kind:`pine`,color:`#4f8263`,x:-1.2,z:-12.2,w:3,h:6.2,sway:.03},{id:`line-5`,kind:`tree`,color:`#6a9c6c`,x:2.6,z:-13,w:5.2,h:7.6,sway:.03},{id:`line-6`,kind:`pine`,color:`#588a68`,x:6,z:-12.4,w:3.4,h:6.8,sway:.03},{id:`line-7`,kind:`pine`,color:`#4f8263`,x:9.2,z:-13.4,w:3.2,h:6.6,sway:.03},{id:`line-8`,kind:`tree`,color:`#5f9468`,x:12.5,z:-12.8,w:5,h:7,sway:.03},{id:`great-trunk`,kind:`trunk`,color:`#7a5c46`,x:.35,z:-3.4,w:3.7,h:6.5},{id:`great-canopy`,kind:`canopy`,color:`#6fae5e`,x:.35,z:-3.38,w:7.6,h:5.2,y:2.9,appearAt:3,sway:.05},{id:`mid-l1`,kind:`tree`,color:`#5f9a58`,x:-3.4,z:-5.6,w:3.8,h:5.6,sway:.05},{id:`mid-r1`,kind:`tree`,color:`#66a05c`,x:3.7,z:-5.1,w:4,h:5.9,sway:.05},{id:`mid-l2`,kind:`pine`,color:`#4d8a5e`,x:-5.6,z:-4.2,w:3,h:6,sway:.05},{id:`mid-r2`,kind:`pine`,color:`#4d8a5e`,x:6,z:-4.6,w:3.2,h:6.2,sway:.05},{id:`near-l`,kind:`tree`,color:`#6aa85e`,x:-2.85,z:-2,w:2.7,h:4.1,sway:.05},{id:`near-r`,kind:`tree`,color:`#72ad62`,x:3,z:-2.5,w:2.9,h:4.4,sway:.05},{id:`wide-l1`,kind:`tree`,color:`#66a05c`,x:-6.2,z:-1.2,w:3.2,h:4.8,sway:.05},{id:`wide-r1`,kind:`tree`,color:`#5f9a58`,x:6.4,z:-1.6,w:3.4,h:5,sway:.05},{id:`wide-l2`,kind:`pine`,color:`#4d8a5e`,x:-8.6,z:-3,w:3,h:6,sway:.05},{id:`wide-r2`,kind:`pine`,color:`#4d8a5e`,x:8.9,z:-3.4,w:3.1,h:6.2,sway:.05},{id:`bush-l`,kind:`bush`,color:`#5c9453`,x:-2.05,z:-.95,w:1.5,h:.9,sway:.02},{id:`bush-r`,kind:`bush`,color:`#64995a`,x:2.15,z:-1.75,w:1.6,h:1,sway:.02},{id:`bush-c`,kind:`bush`,color:`#5c9453`,x:-1.15,z:-2.7,w:1.4,h:.85,sway:.02},{id:`bush-wl`,kind:`bush`,color:`#64995a`,x:-4.3,z:.2,w:1.8,h:1.1,sway:.02},{id:`bush-wr`,kind:`bush`,color:`#5c9453`,x:4.5,z:-.2,w:1.9,h:1.15,sway:.02},{id:`rock-a`,kind:`rock`,color:`#8f918a`,x:-.85,z:-.95,w:.9,h:.6},{id:`rock-b`,kind:`rock`,color:`#9a9b93`,x:2,z:1.35,w:.7,h:.46},{id:`rock-c`,kind:`rock`,color:`#8f918a`,x:.95,z:1.62,w:.5,h:.32},{id:`rock-d`,kind:`rock`,color:`#9a9b93`,x:-2.2,z:2.6,w:.6,h:.4},{id:`tuft-1`,kind:`grass`,color:`#6fa25a`,x:-2.7,z:-1.95,w:.62,h:.42,sway:.04},{id:`tuft-2`,kind:`grass`,color:`#7bab60`,x:2.85,z:-2.45,w:.62,h:.42,sway:.04},{id:`tuft-3`,kind:`grass`,color:`#6fa25a`,x:.2,z:-3.3,w:1.2,h:.42,sway:.04},{id:`tuft-4`,kind:`grass`,color:`#7bab60`,x:-1.85,z:.45,w:.62,h:.42,sway:.04},{id:`tuft-5`,kind:`grass`,color:`#6fa25a`,x:1.9,z:.4,w:.62,h:.42,sway:.04},{id:`tuft-6`,kind:`grass`,color:`#7bab60`,x:-.5,z:-.5,w:.62,h:.42,sway:.04},{id:`tuft-7`,kind:`grass`,color:`#6fa25a`,x:.45,z:-.52,w:.62,h:.42,sway:.04},{id:`tuft-8`,kind:`grass`,color:`#7bab60`,x:-1.9,z:1.95,w:.62,h:.42,sway:.04},{id:`tuft-9`,kind:`grass`,color:`#6fa25a`,x:2.15,z:2.25,w:.62,h:.42,sway:.04},{id:`tuft-10`,kind:`grass`,color:`#7bab60`,x:-3.2,z:1.2,w:.62,h:.42,sway:.04},{id:`tuft-11`,kind:`grass`,color:`#6fa25a`,x:3.3,z:1,w:.62,h:.42,sway:.04},{id:`tuft-12`,kind:`grass`,color:`#7bab60`,x:-3.5,z:-5.55,w:.62,h:.42,sway:.04},{id:`tuft-13`,kind:`grass`,color:`#6fa25a`,x:3.8,z:-5.05,w:.62,h:.42,sway:.04},{id:`tuft-14`,kind:`grass`,color:`#7bab60`,x:-5,z:.6,w:.62,h:.42,sway:.04},{id:`tuft-15`,kind:`grass`,color:`#6fa25a`,x:5.2,z:.3,w:.62,h:.42,sway:.04},{id:`flower-1`,kind:`flower`,color:`#f2a7b8`,x:-1.15,z:2,w:.5,h:.5,appearAt:2,sway:.03},{id:`flower-2`,kind:`flower`,color:`#fff3d6`,x:1.3,z:1.15,w:.5,h:.5,appearAt:2,sway:.03},{id:`flower-3`,kind:`flower`,color:`#b9a2e6`,x:-1.95,z:.95,w:.5,h:.5,appearAt:2,sway:.03},{id:`flower-4`,kind:`flower`,color:`#ffd766`,x:.4,z:-.15,w:.5,h:.5,appearAt:2,sway:.03},{id:`flower-5`,kind:`flower`,color:`#f2a7b8`,x:2.05,z:2.35,w:.5,h:.5,appearAt:2,sway:.03},{id:`flower-6`,kind:`flower`,color:`#fff3d6`,x:-.55,z:2.95,w:.5,h:.5,appearAt:2,sway:.03},{id:`flower-7`,kind:`flower`,color:`#ffd766`,x:-2.6,z:-.4,w:.5,h:.5,appearAt:2,sway:.03},{id:`flower-8`,kind:`flower`,color:`#b9a2e6`,x:2.6,z:-.7,w:.5,h:.5,appearAt:2,sway:.03},{id:`flower-9`,kind:`flower`,color:`#f2a7b8`,x:-4,z:1.6,w:.5,h:.5,appearAt:2,sway:.03},{id:`flower-10`,kind:`flower`,color:`#ffd766`,x:4.2,z:1.3,w:.5,h:.5,appearAt:2,sway:.03},{id:`front-bush-l`,kind:`bush`,color:`#4f8a4e`,x:-2.7,z:3.8,w:2,h:1.3,sway:.05},{id:`front-bush-r`,kind:`bush`,color:`#558f52`,x:2.8,z:4,w:2.1,h:1.35,sway:.05},{id:`front-grass-1`,kind:`grass`,color:`#5f9450`,x:-1.9,z:4.3,w:.95,h:.62,sway:.05},{id:`front-grass-2`,kind:`grass`,color:`#659a54`,x:-1.25,z:4.9,w:.8,h:.52,sway:.05},{id:`front-grass-3`,kind:`grass`,color:`#659a54`,x:1.55,z:4.6,w:.95,h:.62,sway:.05},{id:`front-grass-4`,kind:`grass`,color:`#5f9450`,x:2.2,z:5,w:.85,h:.56,sway:.05},{id:`front-grass-5`,kind:`grass`,color:`#659a54`,x:-3.4,z:4.8,w:.9,h:.6,sway:.05},{id:`front-grass-6`,kind:`grass`,color:`#5f9450`,x:3.6,z:5.1,w:.9,h:.6,sway:.05},{id:`front-bush-wl`,kind:`bush`,color:`#558f52`,x:-4.7,z:4.2,w:2.2,h:1.4,sway:.05},{id:`front-bush-wr`,kind:`bush`,color:`#4f8a4e`,x:4.9,z:4.4,w:2.3,h:1.45,sway:.05},{id:`friend-1`,kind:`friend`,color:`#bfe3ff`,x:-.78,z:.2,w:.46,h:.46,appearAt:4,spirit:!0},{id:`friend-2`,kind:`friend`,color:`#ffd9a8`,x:2.25,z:.95,w:.42,h:.42,appearAt:5,spirit:!0},{id:`old-lantern-1`,kind:`glow`,color:`#ffc27a`,x:-4.3,z:-7.6,w:1.7,h:1.7,y:.35,appearAt:5},{id:`old-lantern-2`,kind:`glow`,color:`#ffc27a`,x:4.9,z:-8.2,w:1.7,h:1.7,y:.35,appearAt:5},{id:`old-lantern-3`,kind:`glow`,color:`#ffc27a`,x:-1.9,z:-9.6,w:1.7,h:1.7,y:.35,appearAt:5},{id:`old-lantern-4`,kind:`glow`,color:`#ffc27a`,x:2.3,z:-6.4,w:1.7,h:1.7,y:.35,appearAt:5}]},gi=1e3,_i=1001,vi=1002,yi=1003,bi=1004,xi=1005,Si=1006,Ci=1007,wi=1008,Ti=1009,Ei=1010,Di=1011,Oi=1012,ki=1013,Ai=1014,ji=1015,Mi=1016,Ni=1017,Pi=1018,Fi=1020,Ii=35902,Li=35899,Ri=1021,zi=1022,Bi=1023,Vi=1026,Hi=1027,Ui=1028,Wi=1029,Gi=1030,Ki=1031,qi=1033,Ji=33776,Yi=33777,Xi=33778,Zi=33779,Qi=35840,$i=35841,ea=35842,ta=35843,na=36196,ra=37492,ia=37496,aa=37488,oa=37489,sa=37490,ca=37491,la=37808,ua=37809,da=37810,fa=37811,pa=37812,ma=37813,ha=37814,ga=37815,_a=37816,va=37817,ya=37818,ba=37819,xa=37820,Sa=37821,Ca=36492,wa=36494,Ta=36495,Ea=36283,Da=36284,Oa=36285,ka=36286,Aa=2300,ja=2301,Ma=2302,Na=2303,Pa=2400,Fa=2401,Ia=2402,La=3200,Ra=`srgb`,za=`srgb-linear`,Ba=`linear`,Va=`srgb`,Ha=7680,Ua=35044,Wa=2e3;function Ga(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ka(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function qa(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ja(){let e=qa(`canvas`);return e.style.display=`block`,e}var Ya={};function Xa(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Za(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=Za(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=Za(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Qa(...e){let t=e.join(` `);t in Ya||(Ya[t]=!0,V(...e))}function $a(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var eo={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},to=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},no=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ro=Math.PI/180,io=180/Math.PI;function ao(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(no[e&255]+no[e>>8&255]+no[e>>16&255]+no[e>>24&255]+`-`+no[t&255]+no[t>>8&255]+`-`+no[t>>16&15|64]+no[t>>24&255]+`-`+no[n&63|128]+no[n>>8&255]+`-`+no[n>>16&255]+no[n>>24&255]+no[r&255]+no[r>>8&255]+no[r>>16&255]+no[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function oo(e,t){return(e%t+t)%t}function so(e,t,n){return(1-n)*e+n*t}function co(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function lo(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uo(e,t){if(t.constructor===Float32Array)return e;let n=lo(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function fo(e,t){if(t.constructor===Float32Array)return e;let n=lo(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var po=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mo=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(go.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(go.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ho.copy(this).projectOnVector(e),this.sub(ho)}reflect(e){return this.sub(ho.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ho=new W,go=new mo,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Qa(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_o.makeScale(e,t)),this}rotate(e){return Qa(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_o.makeRotation(-e)),this}translate(e,t){return Qa(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_o.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_o=new G,vo=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yo=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bo(){let e={enabled:!0,workingColorSpace:za,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xo(e.r),e.g=xo(e.g),e.b=xo(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=So(e.r),e.g=So(e.g),e.b=So(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ba:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[za]:{primaries:t,whitePoint:r,transfer:Ba,toXYZ:vo,fromXYZ:yo,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ra},outputColorSpaceConfig:{drawingBufferColorSpace:Ra}},[Ra]:{primaries:t,whitePoint:r,transfer:Va,toXYZ:vo,fromXYZ:yo,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ra}}}),e}var K=bo();function xo(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function So(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Co,wo=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Co===void 0&&(Co=qa(`canvas`)),Co.width=e.width,Co.height=e.height;let t=Co.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Co}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=qa(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xo(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xo(t[e]/255)*255):t[e]=xo(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},To=0,Eo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=ao(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Do(r[t].image)):e.push(Do(r[t]))}else e=Do(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Do(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wo.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var Oo=0,ko=new W,Ao=class e extends to{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=_i,i=_i,a=Si,o=wi,s=Bi,c=Ti,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Oo++}),this.uuid=ao(),this.name=``,this.source=new Eo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new po(0,0),this.repeat=new po(1,1),this.center=new po(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ko).x}get height(){return this.source.getSize(ko).y}get depth(){return this.source.getSize(ko).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x-=Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case vi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y-=Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case vi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ao.DEFAULT_IMAGE=null,Ao.DEFAULT_MAPPING=300,Ao.DEFAULT_ANISOTROPY=1;var jo=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mo=class extends to{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new jo(0,0,e,t),this.scissorTest=!1,this.viewport=new jo(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Ao({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Eo(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},No=class extends Mo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Po=class extends Ao{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=yi,this.minFilter=yi,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Fo=class extends Ao{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=yi,this.minFilter=yi,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Io=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Lo.setFromMatrixColumn(e,0).length(),i=1/Lo.setFromMatrixColumn(e,1).length(),a=1/Lo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zo,e,Bo)}lookAt(e,t,n){let r=this.elements;return Uo.subVectors(e,t),Uo.lengthSq()===0&&(Uo.z=1),Uo.normalize(),Vo.crossVectors(n,Uo),Vo.lengthSq()===0&&(Math.abs(n.z)===1?Uo.x+=1e-4:Uo.z+=1e-4,Uo.normalize(),Vo.crossVectors(n,Uo)),Vo.normalize(),Ho.crossVectors(Uo,Vo),r[0]=Vo.x,r[4]=Ho.x,r[8]=Uo.x,r[1]=Vo.y,r[5]=Ho.y,r[9]=Uo.y,r[2]=Vo.z,r[6]=Ho.z,r[10]=Uo.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Lo.set(r[0],r[1],r[2]).length(),o=Lo.set(r[4],r[5],r[6]).length(),s=Lo.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Ro.copy(this);let c=1/a,l=1/o,u=1/s;return Ro.elements[0]*=c,Ro.elements[1]*=c,Ro.elements[2]*=c,Ro.elements[4]*=l,Ro.elements[5]*=l,Ro.elements[6]*=l,Ro.elements[8]*=u,Ro.elements[9]*=u,Ro.elements[10]*=u,t.setFromRotationMatrix(Ro),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Wa,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Wa,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Lo=new W,Ro=new Io,zo=new W(0,0,0),Bo=new W(1,1,1),Vo=new W,Ho=new W,Uo=new W,Wo=new Io,Go=new mo,Ko=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Go.setFromEuler(this),this.setFromQuaternion(Go,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ko.DEFAULT_ORDER=`XYZ`;var qo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Jo=0,Yo=new W,Xo=new mo,Zo=new Io,Qo=new W,$o=new W,es=new W,ts=new mo,ns=new W(1,0,0),rs=new W(0,1,0),is=new W(0,0,1),as={type:`added`},os={type:`removed`},ss={type:`childadded`,child:null},cs={type:`childremoved`,child:null},ls=class e extends to{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jo++}),this.uuid=ao(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new Ko,r=new mo,i=new W(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Io},normalMatrix:{value:new G}}),this.matrix=new Io,this.matrixWorld=new Io,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xo.setFromAxisAngle(e,t),this.quaternion.multiply(Xo),this}rotateOnWorldAxis(e,t){return Xo.setFromAxisAngle(e,t),this.quaternion.premultiply(Xo),this}rotateX(e){return this.rotateOnAxis(ns,e)}rotateY(e){return this.rotateOnAxis(rs,e)}rotateZ(e){return this.rotateOnAxis(is,e)}translateOnAxis(e,t){return Yo.copy(e).applyQuaternion(this.quaternion),this.position.add(Yo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ns,e)}translateY(e){return this.translateOnAxis(rs,e)}translateZ(e){return this.translateOnAxis(is,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zo.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qo.copy(e):Qo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zo.lookAt($o,Qo,this.up):Zo.lookAt(Qo,$o,this.up),this.quaternion.setFromRotationMatrix(Zo),r&&(Zo.extractRotation(r.matrixWorld),Xo.setFromRotationMatrix(Zo),this.quaternion.premultiply(Xo.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(as),ss.child=e,this.dispatchEvent(ss),ss.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(os),cs.child=e,this.dispatchEvent(cs),cs.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zo.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zo.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zo),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(as),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,e,es),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,ts,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ls.DEFAULT_UP=new W(0,1,0),ls.DEFAULT_MATRIX_AUTO_UPDATE=!0,ls.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var us=class extends ls{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ds={type:`move`},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new us,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new us,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new us,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ds)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new us;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ps={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ms={h:0,s:0,l:0},hs={h:0,s:0,l:0};function gs(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ra){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,K.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=K.workingColorSpace){return this.r=e,this.g=t,this.b=n,K.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=K.workingColorSpace){if(e=oo(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=gs(i,r,e+1/3),this.g=gs(i,r,e),this.b=gs(i,r,e-1/3)}return K.colorSpaceToWorking(this,r),this}setStyle(e,t=Ra){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ra){let n=ps[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xo(e.r),this.g=xo(e.g),this.b=xo(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ra){return K.workingToColorSpace(_s.copy(this),e),Math.round(U(_s.r*255,0,255))*65536+Math.round(U(_s.g*255,0,255))*256+Math.round(U(_s.b*255,0,255))}getHexString(e=Ra){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=K.workingColorSpace){K.workingToColorSpace(_s.copy(this),t);let n=_s.r,r=_s.g,i=_s.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=K.workingColorSpace){return K.workingToColorSpace(_s.copy(this),t),e.r=_s.r,e.g=_s.g,e.b=_s.b,e}getStyle(e=Ra){K.workingToColorSpace(_s.copy(this),e);let t=_s.r,n=_s.g,r=_s.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(hs);let n=so(ms.h,hs.h,t),r=so(ms.s,hs.s,t),i=so(ms.l,hs.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_s=new q;q.NAMES=ps;var vs=class extends ls{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ko,this.environmentIntensity=1,this.environmentRotation=new Ko,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ys=new W,bs=new W,xs=new W,Ss=new W,Cs=new W,ws=new W,Ts=new W,Es=new W,Ds=new W,Os=new W,ks=new jo,As=new jo,js=new jo,Ms=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ys.subVectors(e,t),r.cross(ys);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ys.subVectors(r,t),bs.subVectors(n,t),xs.subVectors(e,t);let a=ys.dot(ys),o=ys.dot(bs),s=ys.dot(xs),c=bs.dot(bs),l=bs.dot(xs),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ss)!==null&&Ss.x>=0&&Ss.y>=0&&Ss.x+Ss.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ss)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ss.x),s.addScaledVector(a,Ss.y),s.addScaledVector(o,Ss.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ks.setScalar(0),As.setScalar(0),js.setScalar(0),ks.fromBufferAttribute(e,t),As.fromBufferAttribute(e,n),js.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ks,i.x),a.addScaledVector(As,i.y),a.addScaledVector(js,i.z),a}static isFrontFacing(e,t,n,r){return ys.subVectors(n,t),bs.subVectors(e,t),ys.cross(bs).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ys.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),ys.cross(bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Cs.subVectors(r,n),ws.subVectors(i,n),Es.subVectors(e,n);let s=Cs.dot(Es),c=ws.dot(Es);if(s<=0&&c<=0)return t.copy(n);Ds.subVectors(e,r);let l=Cs.dot(Ds),u=ws.dot(Ds);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Cs,a);Os.subVectors(e,i);let f=Cs.dot(Os),p=ws.dot(Os);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ws,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ts.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ts,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Cs,a).addScaledVector(ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ns=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Fs):Fs.fromBufferAttribute(r,t),Fs.applyMatrix4(e.matrixWorld),this.expandByPoint(Fs);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Is.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Is.copy(e.boundingBox)),Is.applyMatrix4(e.matrixWorld),this.union(Is)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fs),Fs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Us),Ws.subVectors(this.max,Us),Ls.subVectors(e.a,Us),Rs.subVectors(e.b,Us),zs.subVectors(e.c,Us),Bs.subVectors(Rs,Ls),Vs.subVectors(zs,Rs),Hs.subVectors(Ls,zs);let t=[0,-Bs.z,Bs.y,0,-Vs.z,Vs.y,0,-Hs.z,Hs.y,Bs.z,0,-Bs.x,Vs.z,0,-Vs.x,Hs.z,0,-Hs.x,-Bs.y,Bs.x,0,-Vs.y,Vs.x,0,-Hs.y,Hs.x,0];return!qs(t,Ls,Rs,zs,Ws)||(t=[1,0,0,0,1,0,0,0,1],!qs(t,Ls,Rs,zs,Ws))?!1:(Gs.crossVectors(Bs,Vs),t=[Gs.x,Gs.y,Gs.z],qs(t,Ls,Rs,zs,Ws))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ps)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ps=[new W,new W,new W,new W,new W,new W,new W,new W],Fs=new W,Is=new Ns,Ls=new W,Rs=new W,zs=new W,Bs=new W,Vs=new W,Hs=new W,Us=new W,Ws=new W,Gs=new W,Ks=new W;function qs(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ks.fromArray(e,a);let o=i.x*Math.abs(Ks.x)+i.y*Math.abs(Ks.y)+i.z*Math.abs(Ks.z),s=t.dot(Ks),c=n.dot(Ks),l=r.dot(Ks);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Js=new W,Ys=new po,Xs=0,Zs=class extends to{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xs++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ua,this.updateRanges=[],this.gpuType=ji,this.version=0,this._normalizationScale=e===void 0?void 0:lo(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ys.fromBufferAttribute(this,t),Ys.applyMatrix3(e),this.setXY(t,Ys.x,Ys.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Js.fromBufferAttribute(this,t),Js.applyMatrix3(e),this.setXYZ(t,Js.x,Js.y,Js.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Js.fromBufferAttribute(this,t),Js.applyMatrix4(e),this.setXYZ(t,Js.x,Js.y,Js.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Js.fromBufferAttribute(this,t),Js.applyNormalMatrix(e),this.setXYZ(t,Js.x,Js.y,Js.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Js.fromBufferAttribute(this,t),Js.transformDirection(e),this.setXYZ(t,Js.x,Js.y,Js.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?uo(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fo(e,this.array):Math.round(e*t)}},Qs=class extends Zs{constructor(e,t,n){super(new Uint16Array(e),t,n)}},$s=class extends Zs{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ec=class extends Zs{constructor(e,t,n){super(new Float32Array(e),t,n)}},tc=new Ns,nc=new W,rc=new W,ic=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?tc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nc.subVectors(e,this.center);let t=nc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(nc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nc.copy(e.center).add(rc)),this.expandByPoint(nc.copy(e.center).sub(rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ac=0,oc=new Io,sc=new ls,cc=new W,lc=new Ns,uc=new Ns,dc=new W,fc=class e extends to{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ac++}),this.uuid=ao(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ga(e)?$s:Qs)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oc.makeRotationFromQuaternion(e),this.applyMatrix4(oc),this}rotateX(e){return oc.makeRotationX(e),this.applyMatrix4(oc),this}rotateY(e){return oc.makeRotationY(e),this.applyMatrix4(oc),this}rotateZ(e){return oc.makeRotationZ(e),this.applyMatrix4(oc),this}translate(e,t,n){return oc.makeTranslation(e,t,n),this.applyMatrix4(oc),this}scale(e,t,n){return oc.makeScale(e,t,n),this.applyMatrix4(oc),this}lookAt(e){return sc.lookAt(e),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cc).negate(),this.translate(cc.x,cc.y,cc.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ec(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lc.setFromBufferAttribute(n),this.morphTargetsRelative?(dc.addVectors(this.boundingBox.min,lc.min),this.boundingBox.expandByPoint(dc),dc.addVectors(this.boundingBox.max,lc.max),this.boundingBox.expandByPoint(dc)):(this.boundingBox.expandByPoint(lc.min),this.boundingBox.expandByPoint(lc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ic);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(lc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uc.setFromBufferAttribute(n),this.morphTargetsRelative?(dc.addVectors(lc.min,uc.min),lc.expandByPoint(dc),dc.addVectors(lc.max,uc.max),lc.expandByPoint(dc)):(lc.expandByPoint(uc.min),lc.expandByPoint(uc.max))}lc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)dc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(dc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)dc.fromBufferAttribute(a,t),o&&(cc.fromBufferAttribute(e,t),dc.add(cc)),r=Math.max(r,n.distanceToSquared(dc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Zs(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new po,p=new po,m=new po,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Zs(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dc.fromBufferAttribute(e,t),dc.normalize(),e.setXYZ(t,dc.x,dc.y,dc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Zs(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},pc=new W,mc=new W,hc=new G,gc=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=pc.subVectors(n,t).cross(mc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(pc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hc.getNormalMatrix(e),r=this.coplanarPoint(pc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_c=0,vc=class extends to{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_c++}),this.uuid=ao(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new gc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new po().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new po().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},yc=new W,bc=new W,xc=new W,Sc=new W,Cc=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yc.copy(this.origin).addScaledVector(this.direction,t),yc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){bc.copy(e).add(t).multiplyScalar(.5),xc.copy(t).sub(e).normalize(),Sc.copy(this.origin).sub(bc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(xc),o=Sc.dot(this.direction),s=-Sc.dot(xc),c=Sc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(bc).addScaledVector(xc,d),f}intersectSphere(e,t){if(e.radius<0)return null;yc.subVectors(e.center,this.origin);let n=yc.dot(this.direction),r=yc.dot(yc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,yc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,te=E-F*D,ne=O-P*A,re=k-F*A,ie=j-P*N,ae=M-F*N,oe=ie*re-ae*ne,se=ee*ae-te*ie,ce=ne*te-re*ee;if(r){if(oe<0||se<0||ce<0)return null}else if((oe<0||se<0||ce<0)&&(oe>0||se>0||ce>0))return null;let le=oe+se+ce;if(le===0)return null;let ue=I*(oe*D+se*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wc=class extends vc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ko,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tc=new Io,Ec=new Cc,Dc=new ic,Oc=new W,kc=new W,Ac=new W,jc=new W,Mc=new W,Nc=new W,Pc=new W,Fc=new W,Ic=class extends ls{constructor(e=new fc,t=new wc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Nc.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Mc.fromBufferAttribute(s,e),a?Nc.addScaledVector(Mc,r):Nc.addScaledVector(Mc.sub(t),r))}t.add(Nc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dc.copy(n.boundingSphere),Dc.applyMatrix4(i),Ec.copy(e.ray).recast(e.near),Dc.containsPoint(Ec.origin)===!1&&(Ec.intersectSphere(Dc,Oc)===null||Ec.origin.distanceToSquared(Oc)>(e.far-e.near)**2)||(Tc.copy(i).invert(),Ec.copy(e.ray).applyMatrix4(Tc),(n.boundingBox===null||Ec.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ec)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Rc(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Rc(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Rc(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Rc(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Lc(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Fc.copy(s),Fc.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Fc);return l<n.near||l>n.far?null:{distance:l,point:Fc.clone(),object:e}}function Rc(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,kc),e.getVertexPosition(c,Ac),e.getVertexPosition(l,jc);let u=Lc(e,t,n,r,kc,Ac,jc,Pc);if(u){let e=new W;Ms.getBarycoord(Pc,kc,Ac,jc,e),i&&(u.uv=Ms.getInterpolatedAttribute(i,s,c,l,e,new po)),a&&(u.uv1=Ms.getInterpolatedAttribute(a,s,c,l,e,new po)),o&&(u.normal=Ms.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};Ms.getNormal(kc,Ac,jc,t.normal),u.face=t,u.barycoord=e}return u}var zc=class extends Ao{constructor(e=null,t=1,n=1,r,i,a,o,s,c=yi,l=yi,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bc=new ic,Vc=new po(.5,.5),Hc=new W,Uc=class{constructor(e=new gc,t=new gc,n=new gc,r=new gc,i=new gc,a=new gc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wa,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bc)}intersectsSprite(e){return Bc.center.set(0,0,0),Bc.radius=.7071067811865476+Vc.distanceTo(e.center),Bc.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Hc.x=r.normal.x>0?e.max.x:e.min.x,Hc.y=r.normal.y>0?e.max.y:e.min.y,Hc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Hc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wc=new Io,Gc=class e{constructor(){this.coordinateSystem=Wa,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Wc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Uc),n[e].setFromProjectionMatrix(Wc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Uc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Kc=class extends vc{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qc=new Io,Jc=new Cc,Yc=new ic,Xc=new W,Zc=class extends ls{constructor(e=new fc,t=new Kc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yc.copy(n.boundingSphere),Yc.applyMatrix4(r),Yc.radius+=i,e.ray.intersectsSphere(Yc)===!1)return;qc.copy(r).invert(),Jc.copy(e.ray).applyMatrix4(qc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Xc.fromBufferAttribute(l,n),Qc(Xc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Xc.fromBufferAttribute(l,a),Qc(Xc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Qc(e,t,n,r,i,a,o){let s=Jc.distanceSqToPoint(e);if(s<n){let n=new W;Jc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var $c=class extends Ao{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},el=class extends Ao{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},tl=class extends Ao{constructor(e,t,n=Ai,r,i,a,o=yi,s=yi,c,l=Vi,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Eo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nl=class extends tl{constructor(e,t=Ai,n=301,r,i,a=yi,o=yi,s,c=Vi){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},rl=class extends Ao{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},il=class e extends fc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ec(c,3)),this.setAttribute(`normal`,new ec(l,3)),this.setAttribute(`uv`,new ec(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},al=class e extends fc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ec(p,3)),this.setAttribute(`normal`,new ec(m,3)),this.setAttribute(`uv`,new ec(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ol=class e extends fc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ec(p,3)),this.setAttribute(`normal`,new ec(m,3)),this.setAttribute(`uv`,new ec(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function sl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ll(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ll(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function cl(e){let t={};for(let n=0;n<e.length;n++){let r=sl(e[n]);for(let e in r)t[e]=r[e]}return t}function ll(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ul(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function dl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:K.workingColorSpace}var fl={clone:sl,merge:cl},pl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ml=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hl=class extends vc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pl,this.fragmentShader=ml,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sl(e.uniforms),this.uniformsGroups=ul(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new po().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new jo().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Io().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gl=class extends hl{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},_l=class extends vc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=La,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vl=class extends vc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function bl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var xl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Sl=class extends xl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pa,endingEnd:Pa}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fa:i=e,o=2*t-n;break;case Ia:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Fa:a=e,s=2*n-t;break;case Ia:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Cl=class extends xl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wl=class extends xl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Tl=class extends xl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ol(n,t,g,y,r);i[p]=El(x,o,_,b,m)}return i}};function El(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Dl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ol(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=El(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Dl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var kl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=yl(t,this.TimeBufferType),this.values=yl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yl(e.times,Array),values:yl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),bl(e.settings)&&(n.settings={inTangents:yl(e.settings.inTangents,Array),outTangents:yl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Aa:t=this.InterpolantFactoryMethodDiscrete;break;case ja:t=this.InterpolantFactoryMethodLinear;break;case Ma:t=this.InterpolantFactoryMethodSmooth;break;case Na:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Aa;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return Ma;case this.InterpolantFactoryMethodBezier:return Na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;bl(this.settings)&&(Al(this.settings.inTangents,e),Al(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;bl(this.settings)&&(jl(this.settings.inTangents,e),jl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ka(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ma,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,bl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Al(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function jl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}kl.prototype.ValueTypeName=``,kl.prototype.TimeBufferType=Float32Array,kl.prototype.ValueBufferType=Float32Array,kl.prototype.DefaultInterpolation=ja;var Ml=class extends kl{constructor(e,t,n){super(e,t,n)}};Ml.prototype.ValueTypeName=`bool`,Ml.prototype.ValueBufferType=Array,Ml.prototype.DefaultInterpolation=Aa,Ml.prototype.InterpolantFactoryMethodLinear=void 0,Ml.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends kl{constructor(e,t,n,r){super(e,t,n,r)}};Nl.prototype.ValueTypeName=`color`;var Pl=class extends kl{constructor(e,t,n,r){super(e,t,n,r)}};Pl.prototype.ValueTypeName=`number`;var Fl=class extends xl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mo.slerpFlat(i,0,a,c-o,a,c,s);return i}},Il=class extends kl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}};Il.prototype.ValueTypeName=`quaternion`,Il.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends kl{constructor(e,t,n){super(e,t,n)}};Ll.prototype.ValueTypeName=`string`,Ll.prototype.ValueBufferType=Array,Ll.prototype.DefaultInterpolation=Aa,Ll.prototype.InterpolantFactoryMethodLinear=void 0,Ll.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends kl{constructor(e,t,n,r){super(e,t,n,r)}};Rl.prototype.ValueTypeName=`vector`;var zl={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Bl(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Bl(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Bl(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Vl=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Hl=class{constructor(e){this.manager=e===void 0?Vl:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Hl.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Ul=new WeakMap,Wl=class extends Hl{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=zl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Ul.get(a);e===void 0&&(e=[],Ul.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=qa(`img`);function s(){l(),t&&t(this);let n=Ul.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Ul.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),zl.remove(`image:${e}`);let n=Ul.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Ul.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zl.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Gl=class extends Hl{constructor(e){super(e)}load(e,t,n,r){let i=new Ao,a=new Wl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Kl=new W,ql=new mo,Jl=new W,Yl=class extends ls{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Io,this.projectionMatrix=new Io,this.projectionMatrixInverse=new Io,this.coordinateSystem=Wa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kl,ql,Jl),Jl.x===1&&Jl.y===1&&Jl.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,ql,Jl.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Kl,ql,Jl),Jl.x===1&&Jl.y===1&&Jl.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,ql,Jl.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xl=new W,Zl=new po,Ql=new po,$l=class extends Yl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return io*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xl.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xl.x,Xl.y).multiplyScalar(-e/Xl.z),Xl.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xl.x,Xl.y).multiplyScalar(-e/Xl.z)}getViewSize(e,t){return this.getViewBounds(e,Zl,Ql),t.subVectors(Ql,Zl)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ro*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},eu=class extends Yl{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tu=-90,nu=1,ru=class extends ls{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new $l(tu,nu,e,t);r.layers=this.layers,this.add(r);let i=new $l(tu,nu,e,t);i.layers=this.layers,this.add(i);let a=new $l(tu,nu,e,t);a.layers=this.layers,this.add(a);let o=new $l(tu,nu,e,t);o.layers=this.layers,this.add(o);let s=new $l(tu,nu,e,t);s.layers=this.layers,this.add(s);let c=new $l(tu,nu,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},iu=class extends $l{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},au=`\\[\\]\\.:\\/`,ou=RegExp(`[\\[\\]\\.:\\/]`,`g`),su=`[^\\[\\]\\.:\\/]`,cu=`[^`+au.replace(`\\.`,``)+`]`,lu=`((?:WC+[\\/:])*)`.replace(`WC`,su),uu=`(WCOD+)?`.replace(`WCOD`,cu),du=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,su),fu=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,su),pu=RegExp(`^`+lu+uu+du+fu+`$`),mu=[`material`,`materials`,`bones`,`map`],hu=class{constructor(e,t,n){let r=n||gu.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gu=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ou,``)}static parseTrackName(e){let t=pu.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);mu.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gu.Composite=hu,gu.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gu.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gu.prototype.GetterByBindingType=[gu.prototype._getValue_direct,gu.prototype._getValue_array,gu.prototype._getValue_arrayElement,gu.prototype._getValue_toArray],gu.prototype.SetterByBindingTypeAndVersioning=[[gu.prototype._setValue_direct,gu.prototype._setValue_direct_setNeedsUpdate,gu.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gu.prototype._setValue_array,gu.prototype._setValue_array_setNeedsUpdate,gu.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gu.prototype._setValue_arrayElement,gu.prototype._setValue_arrayElement_setNeedsUpdate,gu.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gu.prototype._setValue_fromArray,gu.prototype._setValue_fromArray_setNeedsUpdate,gu.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function _u(e,t,n,r){let i=vu(r);switch(n){case Ri:return e*t;case Ui:case Wi:return e*t/i.components*i.byteLength;case Gi:case Ki:return e*t*2/i.components*i.byteLength;case zi:return e*t*3/i.components*i.byteLength;case Bi:case qi:return e*t*4/i.components*i.byteLength;case Ji:case Yi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Xi:case Zi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case $i:case ta:return Math.max(e,16)*Math.max(t,8)/4;case Qi:case ea:return Math.max(e,8)*Math.max(t,8)/2;case na:case ra:case aa:case oa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:case ca:case la:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ua:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case da:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fa:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pa:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ma:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ha:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ga:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _a:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case va:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ya:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ba:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xa:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Sa:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ca:case wa:case Ta:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ea:case Da:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Oa:case ka:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function vu(e){switch(e){case Ti:case Ei:return{byteLength:1,components:1};case Oi:case Di:case Mi:return{byteLength:2,components:1};case Ni:case Pi:return{byteLength:2,components:4};case Ai:case ki:case ji:return{byteLength:4,components:1};case Ii:case Li:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function yu(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function bu(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Y={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new po(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new po(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},xu={basic:{uniforms:cl([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:cl([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:cl([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:cl([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:cl([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new q(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:cl([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:cl([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:cl([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:cl([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:cl([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:cl([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:cl([Y.common,Y.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:cl([Y.lights,Y.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};xu.physical={uniforms:cl([xu.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new po(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new po},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new po},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var Su={r:0,b:0,g:0},Cu=new Io,wu=new G;wu.set(-1,0,0,0,1,0,0,0,1);function Tu(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ic(new il(1,1,1),new hl({name:`BackgroundCubeMaterial`,uniforms:sl(xu.backgroundCube.uniforms),vertexShader:xu.backgroundCube.vertexShader,fragmentShader:xu.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Cu.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wu),l.material.toneMapped=K.getTransfer(i.colorSpace)!==Va,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ic(new al(2,2),new hl({name:`BackgroundMaterial`,uniforms:sl(xu.background.uniforms),vertexShader:xu.background.vertexShader,fragmentShader:xu.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=K.getTransfer(i.colorSpace)!==Va,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Su,dl(e)),n.buffers.color.setClear(Su.r,Su.g,Su.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Eu(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Du(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ou(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(V(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function ku(e){let t=this,n=null,r=0,i=!1,a=!1,o=new gc,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Au=class extends No{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new $c(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new il(5,5,5),i=new hl({name:`CubemapFromEquirect`,uniforms:sl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ic(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Si),new ru(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ju=256,Mu=3,Nu=20,Pu=256,Fu=16,Iu=3,Lu=new W,Ru=new q,zu=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ru(1,10,null),this._boxMesh=new Ic(new il(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Lu}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Ru));let h=new ru(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ju,co(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ju:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bu(e,!1,!1),n=Math.log2(e)-Mu;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Hu(),this._integrationMaterial=Uu());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Fu);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Iu)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Pu*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wu());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Bu(e,t,n){return new Au(e,{minFilter:wi,generateMipmaps:t,type:Mi,colorSpace:za,depthBuffer:n})}function Vu(e,t,n){return new hl({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Hu(){return Vu(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Uu(){return Vu(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Wu(){return Vu(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nu}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Gu(){return Vu(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ku(){return Vu(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qu(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Au(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new zu(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new zu(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Ju(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Qa(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Yu(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?$s:Qs)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Xu(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Zu(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Qu(e,t,n){let r=new WeakMap,i=new jo;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Po(h,p,m,u);g.type=ji,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new po(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function $u(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var ed={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function td(e,t,n,r,i,a){let o=new No(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new fc;u.setAttribute(`position`,new ec([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ec([0,2,0,0,2,0],2));let d=new gl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ic(u,d),p=new eu(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new No(t,n,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),c=new No(t,n,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new tl(t,n),a===!0&&(l.format=Hi,l.type=Fi)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},K.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ed[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var nd=new Ao,rd=new tl(1,1),id=new nl(1),ad=new Po,od=new Fo,sd=new $c,cd=[],ld=[],ud=new Float32Array(16),dd=new Float32Array(9),fd=new Float32Array(4);function pd(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=cd[i];if(a===void 0&&(a=new Float32Array(i),cd[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function md(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function hd(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function gd(e,t){let n=ld[t];n===void 0&&(n=new Int32Array(t),ld[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function _d(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function vd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(md(n,t))return;e.uniform2fv(this.addr,t),hd(n,t)}}function yd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(md(n,t))return;e.uniform3fv(this.addr,t),hd(n,t)}}function bd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(md(n,t))return;e.uniform4fv(this.addr,t),hd(n,t)}}function xd(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(md(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hd(n,t)}else{if(md(n,r))return;fd.set(r),e.uniformMatrix2fv(this.addr,!1,fd),hd(n,r)}}function Sd(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(md(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hd(n,t)}else{if(md(n,r))return;dd.set(r),e.uniformMatrix3fv(this.addr,!1,dd),hd(n,r)}}function Cd(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(md(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hd(n,t)}else{if(md(n,r))return;ud.set(r),e.uniformMatrix4fv(this.addr,!1,ud),hd(n,r)}}function wd(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Td(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(md(n,t))return;e.uniform2iv(this.addr,t),hd(n,t)}}function Ed(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(md(n,t))return;e.uniform3iv(this.addr,t),hd(n,t)}}function Dd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(md(n,t))return;e.uniform4iv(this.addr,t),hd(n,t)}}function Od(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function kd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(md(n,t))return;e.uniform2uiv(this.addr,t),hd(n,t)}}function Ad(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(md(n,t))return;e.uniform3uiv(this.addr,t),hd(n,t)}}function jd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(md(n,t))return;e.uniform4uiv(this.addr,t),hd(n,t)}}function Md(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Nd(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Md(rd):nd,n.setTexture2D(t||a,i)}function Pd(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||od,i)}function Fd(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Md(id):sd,n.setTextureCube(t||a,i)}function Id(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ad,i)}function Ld(e){switch(e){case 5126:return _d;case 35664:return vd;case 35665:return yd;case 35666:return bd;case 35674:return xd;case 35675:return Sd;case 35676:return Cd;case 5124:case 35670:return wd;case 35667:case 35671:return Td;case 35668:case 35672:return Ed;case 35669:case 35673:return Dd;case 5125:return Od;case 36294:return kd;case 36295:return Ad;case 36296:return jd;case 35678:case 36198:case 36298:case 36306:case 35682:return Nd;case 35679:case 36299:case 36307:return Pd;case 35680:case 36300:case 36308:case 36293:return Fd;case 36289:case 36303:case 36311:case 36292:return Id}}function Rd(e,t){e.uniform1fv(this.addr,t)}function zd(e,t){let n=pd(t,this.size,2);e.uniform2fv(this.addr,n)}function Bd(e,t){let n=pd(t,this.size,3);e.uniform3fv(this.addr,n)}function Vd(e,t){let n=pd(t,this.size,4);e.uniform4fv(this.addr,n)}function Hd(e,t){let n=pd(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ud(e,t){let n=pd(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Wd(e,t){let n=pd(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Gd(e,t){e.uniform1iv(this.addr,t)}function Kd(e,t){e.uniform2iv(this.addr,t)}function qd(e,t){e.uniform3iv(this.addr,t)}function Jd(e,t){e.uniform4iv(this.addr,t)}function Yd(e,t){e.uniform1uiv(this.addr,t)}function Xd(e,t){e.uniform2uiv(this.addr,t)}function Zd(e,t){e.uniform3uiv(this.addr,t)}function Qd(e,t){e.uniform4uiv(this.addr,t)}function $d(e,t,n){let r=this.cache,i=t.length,a=gd(n,i);md(r,a)||(e.uniform1iv(this.addr,a),hd(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Md(rd):nd;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ef(e,t,n){let r=this.cache,i=t.length,a=gd(n,i);md(r,a)||(e.uniform1iv(this.addr,a),hd(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||od,a[e])}function tf(e,t,n){let r=this.cache,i=t.length,a=gd(n,i);md(r,a)||(e.uniform1iv(this.addr,a),hd(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Md(id):sd;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function nf(e,t,n){let r=this.cache,i=t.length,a=gd(n,i);md(r,a)||(e.uniform1iv(this.addr,a),hd(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ad,a[e])}function rf(e){switch(e){case 5126:return Rd;case 35664:return zd;case 35665:return Bd;case 35666:return Vd;case 35674:return Hd;case 35675:return Ud;case 35676:return Wd;case 5124:case 35670:return Gd;case 35667:case 35671:return Kd;case 35668:case 35672:return qd;case 35669:case 35673:return Jd;case 5125:return Yd;case 36294:return Xd;case 36295:return Zd;case 36296:return Qd;case 35678:case 36198:case 36298:case 36306:case 35682:return $d;case 35679:case 36299:case 36307:return ef;case 35680:case 36300:case 36308:case 36293:return tf;case 36289:case 36303:case 36311:case 36292:return nf}}var af=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ld(t.type)}},of=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rf(t.type)}},sf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},cf=/(\w+)(\])?(\[|\.)?/g;function lf(e,t){e.seq.push(t),e.map[t.id]=t}function uf(e,t,n){let r=e.name,i=r.length;for(cf.lastIndex=0;;){let a=cf.exec(r),o=cf.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){lf(n,l===void 0?new af(s,e,t):new of(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new sf(s),lf(n,e)),n=e}}}var df=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);uf(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ff(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var pf=37297,mf=0;function hf(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var gf=new G;function _f(e){K._getMatrix(gf,K.workingColorSpace,e);let t=`mat3( ${gf.elements.map(e=>e.toFixed(4))} )`;switch(K.getTransfer(e)){case Ba:return[t,`LinearTransferOETF`];case Va:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function vf(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+hf(e.getShaderSource(t),r)}return i}function yf(e,t){let n=_f(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var bf={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function xf(e,t){let n=bf[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Sf=new W;function Cf(){return K.getLuminanceCoefficients(Sf),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Sf.x.toFixed(4)}, ${Sf.y.toFixed(4)}, ${Sf.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function wf(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Df).join(`
`)}function Tf(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ef(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Df(e){return e!==``}function Of(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function kf(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Af=/^[ \t]*#include +<([\w\d./]+)>/gm;function jf(e){return e.replace(Af,Mf)}function Mf(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return jf(n)}var Nf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(e){return e.replace(Nf,Ff)}function Ff(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function If(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Lf={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Rf(e){return Lf[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var zf={302:`ENVMAP_MODE_REFRACTION`};function Bf(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:zf[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Vf={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Hf(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Vf[e.combine]||`ENVMAP_BLENDING_NONE`}function Uf(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Rf(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Bf(n),d=Hf(n),f=wf(n),p=Tf(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Df).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Df).join(`
`),g.length>0&&(g+=`
`)):(h=[If(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Df).join(`
`),g=[If(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:xf(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,yf(`linearToOutputTexel`,n.outputColorSpace),Cf(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Df).join(`
`)),o=jf(o),o=Of(o,n),o=kf(o,n),s=jf(s),s=Of(s,n),s=kf(s,n),o=Pf(o),s=Pf(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ff(i,i.VERTEX_SHADER,v),x=ff(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=vf(i,b,`vertex`),n=vf(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new df(i,m),w=Ef(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,pf)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mf++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Wf=0,Gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kf(e),t.set(e,n)),n}},Kf=class{constructor(e){this.id=Wf++,this.code=e,this.usedTimes=0}};function qf(e){return e===1030||e===37490||e===36285}function Jf(e,t,n,r,i,a){let o=new qo,s=new Gf,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=xu[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,ee=I&&b.isPMREMTexture===!0,te=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,L=me&&!!i.iridescenceMap,Se=me&&!!i.iridescenceThicknessMap,Ce=he&&!!i.sheenColorMap,we=he&&!!i.sheenRoughnessMap,R=!!i.specularMap,Te=!!i.specularColorMap,z=!!i.specularIntensityMap,B=ge&&!!i.transmissionMap,Ee=ge&&!!i.thicknessMap,De=!!i.gradientMap,Oe=!!i.alphaMap,ke=i.alphaTest>0,Ae=!!i.alphaHash,je=!!i.extensions,Me=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Me=e.toneMapping);let Ne=ee?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Pe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:K.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:ee,envMapMaxLod:ee?Ne.length-1:null,envMapSize:ee?Ne[0].width:null,aoMap:te,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&qf(i.normalMap.format),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:L,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:R,specularColorMap:Te,specularIntensityMap:z,transmission:ge,transmissionMap:B,thicknessMap:Ee,gradientMap:De,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Oe,alphaTest:ke,alphaHash:Ae,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:L&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:R&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:z&&p(i.specularIntensityMap.channel),transmissionMapUv:B&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:Oe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ie||le),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Oe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&K.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&K.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:je&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=xu[t];n=fl.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Uf(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Yf(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Xf(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Zf(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Qf(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Xf),r.length>1&&r.sort(t||Zf),i.length>1&&i.sort(t||Zf)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function $f(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Qf,e.set(t,[i])):n>=r.length?(i=new Qf,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ep(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new q};break;case`SpotLight`:n={position:new W,direction:new W,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function tp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new po};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new po,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var np=0;function rp(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ip(e){let t=new ep,n=tp(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new Io,o=new Io;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(rp);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=np++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ap(e){let t=new ip(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function op(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ap(e),t.set(n,[a])):r>=i.length?(a=new ap(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var sp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,lp=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],up=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],dp=new Io,fp=new W,pp=new W;function mp(e,t,n){let r=new Uc,i=new po,a=new po,o=new jo,s=new _l,c=new vl,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new hl({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new po},radius:{value:4}},vertexShader:sp,fragmentShader:cp}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new fc;m.setAttribute(`position`,new Zs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Ic(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new No(i.x,i.y,{format:Gi,type:Mi,minFilter:Si,magFilter:Si,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new tl(i.x,i.y,ji),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Vi,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=yi,d.map.depthTexture.magFilter=yi}else l.isPointLight?(d.map=new Au(i.x),d.map.depthTexture=new nl(i.x,Ai)):(d.map=new No(i.x,i.y),d.map.depthTexture=new tl(i.x,i.y,Ai)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Vi,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Si,d.map.depthTexture.magFilter=Si):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=yi,d.map.depthTexture.magFilter=yi);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),fp.setFromMatrixPosition(l.matrixWorld),e.position.copy(fp),pp.copy(e.position),pp.add(lp[t]),e.up.copy(up[t]),e.lookAt(pp),e.updateMatrixWorld(),n.makeTranslation(-fp.x,-fp.y,-fp.z),dp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(dp,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new No(i.x,i.y,{format:Gi,type:Mi}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function hp(e,t){function n(){let t=!1,n=new jo,r=null,i=new jo(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=eo[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new jo().fromArray(te),ie=new jo().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),se(e.DEPTH_TEST),o.setFunc(3),ge(!1),_e(1),se(e.CULL_FACE),me(0);function se(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ce(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ce(e.BLEND),g=!1);else if(g===!1&&(se(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(fe[n],fe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function he(t,n){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ge(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function _e(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ve(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ye(t,n,r){t?(se(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function be(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function L(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function Se(){let t=ee[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function R(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function z(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function B(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ee(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function De(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Oe(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function ke(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ae(t){return d[t]===void 0?e.getParameter(t):d[t]}function je(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Me(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function Ne(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Pe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Fe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,ee={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:se,disable:ce,bindFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:me,setMaterial:he,setFlipSided:ge,setCullFace:_e,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:be,activeTexture:xe,bindTexture:L,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:Oe,texImage3D:ke,pixelStorei:je,getParameter:Ae,updateUBOMapping:Pe,uniformBlockBinding:Fe,texStorage2D:Ee,texStorage3D:De,texSubImage2D:R,texSubImage3D:Te,compressedTexSubImage2D:z,compressedTexSubImage3D:B,scissor:Me,viewport:Ne,reset:Ie}}function gp(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new po,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):qa(`canvas`)}function v(e,t,n){let r=1,i=ye(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ba:K.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,i){let a=r.get(t);if(t.isVideoTexture&&_e(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let te={[gi]:e.REPEAT,[_i]:e.CLAMP_TO_EDGE,[vi]:e.MIRRORED_REPEAT},ne={[yi]:e.NEAREST,[bi]:e.NEAREST_MIPMAP_NEAREST,[xi]:e.NEAREST_MIPMAP_LINEAR,[Si]:e.LINEAR,[Ci]:e.LINEAR_MIPMAP_NEAREST,[wi]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=K.getPrimaries(K.workingColorSpace),r=o.colorSpace===``?null:K.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=ve(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Hi,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&se(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=_u(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=_u(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=ye(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=ye(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,o,s){if(o.image.length!==6)return;let c=ae(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=K.getPrimaries(K.workingColorSpace),r=o.colorSpace===``?null:K.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ve(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);ie(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Hi,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ye(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,he(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):I(i.depthTexture,0);let u=c.__webglTexture,d=he(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(i.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function ve(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(K.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function ye(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ge(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),de(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),ue(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function _p(e,t){function n(n,r=``){let i,a=K.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var vp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yp=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,bp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new rl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hl({vertexShader:vp,fragmentShader:yp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ic(new al(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xp=class extends to{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new bp,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new po,C=null,w=null,T=new $l;T.viewport=new jo;let E=new $l;E.viewport=new jo;let D=[T,E],O=new iu,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new fs,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new fs,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new fs,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Hi:Vi,a=_.stencil?Fi:Ai);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new No(d.textureWidth,d.textureHeight,{format:Bi,type:Ti,depthTexture:new tl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new No(f.framebufferWidth,f.framebufferHeight,{format:Bi,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=io*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null;function ee(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new $l,o.layers.enable(n),o.viewport=new jo,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new rl,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let te=new yu;te.setAnimationLoop(ee),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},Sp=new Io,Cp=new G;Cp.set(-1,0,0,0,1,0,0,0,1);function wp(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,dl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Sp.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Cp),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Tp(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Ep=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Dp=null;function Op(){return Dp===null&&(Dp=new zc(Ep,16,16,Gi,Mi),Dp.name=`DFG_LUT`,Dp.minFilter=Si,Dp.magFilter=Si,Dp.wrapS=_i,Dp.wrapT=_i,Dp.generateMipmaps=!1,Dp.needsUpdate=!0),Dp}var kp=class{constructor(e={}){let{canvas:t=Ja(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ti}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([qi,Ki,Wi]),g=new Set([Ti,Ai,Oi,Fi,Ni,Pi]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Ra;let j=0,M=0,N=null,P=-1,F=null,I=new jo,ee=new jo,te=null,ne=new q(0),re=0,ie=t.width,ae=t.height,oe=1,se=null,ce=null,le=new jo(0,0,ie,ae),ue=new jo(0,0,ie,ae),de=!1,fe=new Uc,pe=new Gc,me=!1,he=!1,ge=new Io,_e=new W,ve=new jo,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function xe(){return N===null?oe:1}let L=n;function Se(e,n){return t.getContext(e,n)}let Ce,we,R,Te,z,B,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Ge,!1),t.addEventListener(`webglcontextrestored`,Ke,!1),t.addEventListener(`webglcontextcreationerror`,qe,!1),L===null){let t=`webgl2`;if(L=Se(t,e),L===null)throw Se(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ue()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ge,!1),t.removeEventListener(`webglcontextrestored`,Ke,!1),t.removeEventListener(`webglcontextcreationerror`,qe,!1),H(`WebGLRenderer: `+e.message),e}function Ue(){Ce=new Ju(L),Ce.init(),Be=new _p(L,Ce),we=new Ou(L,Ce,e,Be),R=new hp(L,Ce),we.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),A=L.createFramebuffer(),Te=new Zu(L),z=new Yf,B=new gp(L,Ce,R,z,we,Be,Te),Ee=new qu(T),De=new bu(L),Ve=new Eu(L,De),Oe=new Yu(L,De,Te,Ve),ke=new $u(L,Oe,De,Ve,Te),Le=new Qu(L,we,B),Pe=new ku(z),Ae=new Jf(T,Ee,Ce,we,Ve,Pe),je=new wp(T,z),Me=new $f,Ne=new op(Ce),Ie=new Tu(T,Ee,R,ke,p,s),Fe=new mp(T,ke,we),He=new Tp(L,Te,we,R),Re=new Du(L,Ce,Te),ze=new Xu(L,Ce,Te),Te.programs=Ae.programs,T.capabilities=we,T.extensions=Ce,T.properties=z,T.renderLists=Me,T.shadowMap=Fe,T.state=R,T.info=Te}m!==1009&&(w=new td(m,t.width,t.height,o,r,i));let We=new xp(T,L);this.xr=We,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(e){e!==void 0&&(oe=e,this.setSize(ie,ae,!1))},this.getSize=function(e){return e.set(ie,ae)},this.setSize=function(e,n,r=!0){We.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(ie=e,ae=n,t.width=Math.floor(e*oe),t.height=Math.floor(n*oe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ie*oe,ae*oe).floor()},this.setDrawingBufferSize=function(e,n,r){ie=e,ae=n,oe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),R.viewport(I.copy(le).multiplyScalar(xe()).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),R.scissor(ee.copy(ue).multiplyScalar(xe()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){R.setScissorTest(de=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Ie.getClearColor(),r=Ie.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ge,!1),t.removeEventListener(`webglcontextrestored`,Ke,!1),t.removeEventListener(`webglcontextcreationerror`,qe,!1),Ie.dispose(),Me.dispose(),Ne.dispose(),B.dispose(),z.dispose(),Ee.dispose(),ke.dispose(),Oe.dispose(),Ve.dispose(),He.dispose(),Ae.dispose(),We.dispose(),We.removeEventListener(`sessionstart`,et),We.removeEventListener(`sessionend`,tt),nt.stop()};function Ge(e){e.preventDefault(),Xa(`WebGLRenderer: Context Lost.`),E=!0}function Ke(){Xa(`WebGLRenderer: Context Restored.`),E=!1;let e=Te.autoReset,t=Fe.enabled,n=Fe.autoUpdate,r=Fe.needsUpdate,i=Fe.type;Ue(),Te.autoReset=e,Fe.enabled=t,Fe.autoUpdate=n,Fe.needsUpdate=r,Fe.type=i}function qe(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Je(e){let t=e.target;t.removeEventListener(`dispose`,Je),Ye(t)}function Ye(e){Xe(e),z.remove(e)}function Xe(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){Ae.releaseProgram(e)}),e.isShaderMaterial&&Ae.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ye);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=pt(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Oe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ve.setup(i,r,s,n,c);let h,g=Re;if(c!==null&&(h=De.get(c),g=ze,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*xe()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*xe()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Ce.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?De.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ze(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),me===!0&&Pe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,lt(e,t,r),e.side=0,e.needsUpdate=!0,lt(e,t,r),e.side=2):lt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ne.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),he=this.localClippingEnabled,me=Pe.init(this.clippingPlanes,he),me===!0&&Pe.setGlobalState(this.clippingPlanes,t),D!==null&&Fe.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ze(o,n,t,e),r.add(o)}else Ze(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ce.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Qe=null;function $e(e){Qe&&Qe(e)}function et(){nt.stop()}function tt(){nt.start()}let nt=new yu;nt.setAnimationLoop($e),typeof self<`u`&&nt.setContext(self),this.setAnimationLoop=function(e){Qe=e,We.setAnimationLoop(e),e===null?nt.stop():nt.start()},We.addEventListener(`sessionstart`,et),We.addEventListener(`sessionend`,tt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=We.enabled===!0&&We.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(We.cameraAutoUpdate===!0&&We.updateCamera(t),t=We.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Ne.get(e,C.length),x.init(t),x.state.textureUnits=B.getTextureUnits(),C.push(x),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):fe.setFromProjectionMatrix(ge,Wa,t.reversedDepth),he=this.localClippingEnabled,me=Pe.init(this.clippingPlanes,he),b=Me.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,We.enabled===!0&&We.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&rt(e,t,-1/0,T.sortObjects)}rt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(se,ce),be=We.enabled===!1||We.isPresenting===!1||We.hasDepthSensing()===!1,be&&Ie.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),me===!0&&Pe.beginShadows();let i=x.state.shadowsArray;if(Fe.render(i,e,t),me===!0&&Pe.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)at(n,r,e,i[t]);be&&Ie.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];it(b,e,n,n.viewport)}}else r.length>0&&at(n,r,e,t),be&&Ie.render(e),it(b,e,t)}N!==null&&M===0&&(B.updateMultisampleRenderTarget(N),B.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ve.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],B.setTextureUnits(x.state.textureUnits),me===!0&&Pe.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function rt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ve.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=ke.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ve.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ke.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ve.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ve.copy(e.boundingSphere.center)),ve.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ve.z,s,t)}}else a.visible&&b.push(e,i,a,n,ve.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)rt(i[e],t,n,r)}function it(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),me===!0&&Pe.setGlobalState(T.clippingPlanes,n),r&&R.viewport(I.copy(r)),i.length>0&&ot(i,t,n),a.length>0&&ot(a,t,n),o.length>0&&ot(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function at(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ce.has(`EXT_color_buffer_half_float`)||Ce.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new No(1,1,{generateMipmaps:!0,type:e?Mi:Ti,minFilter:wi,samples:Math.max(4,we.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:K.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ne),re=T.getClearAlpha(),re<1&&T.setClearColor(0xffffff,.5),T.clear(),be&&Ie.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),me===!0&&Pe.setGlobalState(T.clippingPlanes,r),ot(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),Ce.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,st(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ne,re),d!==void 0&&(r.viewport=d),T.toneMapping=u}function ot(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&st(o,t,n,s,l,c)}}function st(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function lt(e,t,n){t.isScene!==!0&&(t=ye);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ae.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ae.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ee.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Je),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ft(e,s),d}else s.uniforms=Ae.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ae.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Pe.uniform),ft(e,s),r.needsLights=ht(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ct(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ut(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=lt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=df.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ft(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pt(e,t,n,r,i){t.isScene!==!0&&(t=ye),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:K.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ee.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(me===!0&&(he===!0||e!==F)){let t=e===F&&r.id===P;Pe.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Pe.numPlanes||v.numIntersection!==Pe.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ct(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?ut(r,t,i,s,h):lt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,_e.setFromMatrixPosition(e.matrixWorld)),we.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,b.state.sunShadowMap,B),b.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,B),b.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,b.state.spotShadowMap,B),b.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,b.state.pointShadowMap,B)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,B),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,B),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Le.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Op()),O){if(A.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&mt(j,k),a&&r.fog===!0&&je.refreshFogUniforms(j,a),je.refreshMaterialUniforms(j,r,oe,ae,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}df.upload(L,dt(v),j,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(df.upload(L,dt(v),j,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];He.update(n,w),He.bind(n,w)}}return w}function mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ht(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),ee.copy(e.scissor),te=e.scissorTest,R.viewport(I),R.scissor(ee),R.setScissorTest(te),P=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),ee.copy(e.scissor),te=e.scissorTest}else I.copy(le).multiplyScalar(oe).floor(),ee.copy(ue).multiplyScalar(oe).floor(),te=de;if(n!==0&&(r=O),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(I),R.scissor(ee),R.setScissorTest(te),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}P=-1};function gt(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=we.textureFormatReadable(e.format),t.__typeReadable=we.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=gt(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,Be.convert(c),Be.convert(l),a)}finally{let e=N===null?null:z.get(N).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=gt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,Be.convert(l),Be.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=N===null?null:z.get(N).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await $a(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Be.convert(t.format),_=Be.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,k),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,R.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Wa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=K._getDrawingBufferColorSpace(e),t.unpackColorSpace=K._getUnpackColorSpace()}};function Ap(){return{uTime:{value:0},uRestoreCenter:{value:new W(0,0,0)},uRestoreRadius:{value:0},uLanternPos:{value:[new W,new W,new W]},uLanternLit:{value:[0,0,0]},uLanternColor:{value:new q(`#ffb45e`)},uAmbient:{value:new q(`#ffffff`)},uFogColor:{value:new q(`#a9b7bd`)},uFogRange:{value:new po(16,70)},uMist:{value:1},uGlowScale:{value:1},uMotion:{value:1},uPxPerUnit:{value:600}}}var jp=[`uTime`,`uRestoreCenter`,`uRestoreRadius`,`uLanternPos`,`uLanternLit`,`uLanternColor`,`uAmbient`,`uFogColor`,`uFogRange`,`uMist`,`uGlowScale`,`uMotion`];function Mp(e,t){let n={...t};for(let t of jp)n[t]=e[t];return n}var Np=`
uniform float uTime;
uniform vec3 uRestoreCenter;
uniform float uRestoreRadius;
uniform vec3 uLanternPos[3];
uniform float uLanternLit[3];
uniform vec3 uLanternColor;
uniform vec3 uAmbient;
uniform vec3 uFogColor;
uniform vec2 uFogRange;
uniform float uMist;
uniform float uGlowScale;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

// 1 where the grove has its colour back, 0 where it is still asleep.
float restoreMask(vec3 world) {
  // Ground between the centre and the viewer counts as nearer than it is,
  // so the part of the grove closest to the eye is not the last to wake.
  vec2 away = world.xz - uRestoreCenter.xz;
  away.y *= away.y > 0.0 ? 0.45 : 1.0;
  float d = length(away);
  float wobble = (vnoise(world.xz * 0.9) - 0.5) * 1.3 + (vnoise(world.xz * 3.1) - 0.5) * 0.4;
  float edge = 1.0 - smoothstep(uRestoreRadius - 0.8, uRestoreRadius + 0.2, d + wobble);
  return edge * smoothstep(0.0, 0.6, uRestoreRadius);
}

vec3 lanternLight(vec3 world) {
  vec3 warm = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    vec3 delta = world - uLanternPos[i];
    float fall = 1.0 / (1.0 + dot(delta, delta) * 0.42);
    warm += uLanternColor * (fall * uLanternLit[i] * uGlowScale);
  }
  return warm;
}

// restore: how much this piece joins the grey-to-colour wipe (0 for the spirit).
vec3 groveShade(vec3 color, vec3 world, float restore) {
  float awake = mix(1.0, restoreMask(world), restore);

  float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
  vec3 asleep = mix(vec3(luma), color, 0.14) * 0.8;
  asleep = mix(asleep, uFogColor, 0.18 * uMist);
  vec3 c = mix(asleep, color, awake) * uAmbient;

  // Lantern light mostly brightens what is there, with a little glow of its own.
  vec3 warm = lanternLight(world);
  c += (c * 1.5 + 0.04) * warm;

  float fog = smoothstep(uFogRange.x, uFogRange.y, distance(world, cameraPosition));
  float mist = uMist * (1.0 - awake) * exp(-max(world.y, 0.0) * 0.7) * 0.3;
  return mix(c, uFogColor * uAmbient, clamp(fog + mist, 0.0, 1.0));
}
`,Pp=`
uniform float uTime;
uniform float uMotion;
uniform float uSway;
varying vec2 vUv;
varying vec3 vWorld;

void main() {
  vUv = uv;
  vec4 world = modelMatrix * vec4(position, 1.0);
  // Wind: the top of a piece moves, its foot stays planted.
  float lean = uv.y * uv.y * uSway * uMotion;
  world.x += sin(uTime * 0.9 + world.x * 0.7 + world.z * 1.3) * lean;
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,Fp=`
${Np}
uniform sampler2D map;
uniform vec3 uTint;
uniform float uOpacity;
uniform float uRestore;
uniform float uGlow;
varying vec2 vUv;
varying vec3 vWorld;

void main() {
  vec4 tex = texture2D(map, vUv);
  float alpha = tex.a * uOpacity;
  if (alpha < 0.004) discard;
  vec3 color = groveShade(tex.rgb * uTint, vWorld, uRestore);
  color += tex.rgb * uGlow;
  gl_FragColor = vec4(color, alpha);
}
`;function Ip(e,{uniforms:t,tint:n=`#ffffff`,sway:r=0,restore:i=1,opacity:a=1,glow:o=0}={}){return new hl({uniforms:Mp(t,{map:{value:e},uTint:{value:new q(n)},uOpacity:{value:a},uRestore:{value:i},uGlow:{value:o},uSway:{value:r}}),vertexShader:Pp,fragmentShader:Fp,transparent:!0,depthWrite:!1,side:2,blending:1})}function Lp(e,t={}){return Ip(e,{restore:0,sway:0,...t})}var Rp=`
varying vec2 vUv;
varying vec3 vWorld;

void main() {
  vUv = uv;
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,zp=`
${Np}
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uPathColor;
uniform float uFadeFrom;
uniform float uFadeTo;
#ifdef USE_GROUND_MAP
uniform sampler2D map;
uniform float uMapSize;
#endif
varying vec2 vUv;
varying vec3 vWorld;

void main() {
  #ifdef USE_GROUND_MAP
    vec3 base = texture2D(map, vWorld.xz / uMapSize + 0.5).rgb;
  #else
    float n = vnoise(vWorld.xz * 0.8) * 0.6 + vnoise(vWorld.xz * 2.7) * 0.4;
    vec3 base = mix(uColorA, uColorB, n);
    // A worn path from the front of the grove to its centre.
    float wander = sin(vWorld.z * 0.6) * 0.35;
    float path = smoothstep(0.95, 0.25, abs(vWorld.x + wander)) * smoothstep(-0.6, 1.6, vWorld.z);
    base = mix(base, uPathColor, path * 0.75);
  #endif
  vec3 color = groveShade(base, vWorld, 1.0);
  // Far from the centre the ground dissolves into the fog.
  float far = smoothstep(uFadeFrom, uFadeTo, length(vWorld.xz));
  gl_FragColor = vec4(mix(color, uFogColor * uAmbient, far), 1.0);
}
`;function Bp({uniforms:e,colorA:t=`#5f7150`,colorB:n=`#7d8c64`,path:r=`#a89a7c`,map:i=null,mapSize:a=24,fadeFrom:o=26,fadeTo:s=48}={}){let c={uColorA:{value:new q(t)},uColorB:{value:new q(n)},uPathColor:{value:new q(r)},uFadeFrom:{value:o},uFadeTo:{value:s}};return i&&(c.map={value:i},c.uMapSize={value:a}),new hl({uniforms:Mp(e,c),defines:i?{USE_GROUND_MAP:``}:{},vertexShader:Rp,fragmentShader:zp})}var Vp=`
${Np}
uniform vec3 uBed;
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform float uFill;
varying vec2 vUv;
varying vec3 vWorld;

void main() {
  float r = length(vUv - 0.5) * 2.0;
  float shore = (vnoise(vWorld.xz * 2.2) - 0.5) * 0.14;
  float inside = 1.0 - smoothstep(0.84, 0.98, r + shore);
  if (inside < 0.004) discard;

  float ripple = sin(r * 22.0 - uTime * 1.1) * 0.5 + 0.5;
  float sparkle = pow(vnoise(vWorld.xz * 6.0 + vec2(uTime * 0.22, -uTime * 0.13)), 5.0);
  vec3 water = mix(uDeep, uShallow, smoothstep(0.1, 1.0, r)) + ripple * 0.03 + sparkle * 0.35;
  // The pond fills from its middle outwards.
  float wet = smoothstep(r - 0.25, r + 0.05, uFill * 1.3);
  vec3 base = mix(uBed, water, wet);

  vec3 color = groveShade(base, vWorld, 1.0);
  // Still water throws lantern light back.
  color += lanternLight(vWorld) * wet * 0.25;
  gl_FragColor = vec4(color, inside);
}
`;function Hp({uniforms:e,bed:t=`#8a8474`,deep:n=`#2f6f7c`,shallow:r=`#7fc4c0`,fill:i=0}={}){return new hl({uniforms:Mp(e,{uBed:{value:new q(t)},uDeep:{value:new q(n)},uShallow:{value:new q(r)},uFill:{value:i}}),vertexShader:Rp,fragmentShader:Vp,transparent:!0,depthWrite:!1})}var Up=`
uniform float uTime;
uniform float uMotion;
uniform float uGlowScale;
uniform vec3 uColor;
uniform float uIntensity;
uniform float uPhase;
varying vec2 vUv;

void main() {
  float d = length(vUv - 0.5) * 2.0;
  float soft = pow(max(0.0, 1.0 - d), 2.4);
  float waver = sin(uTime * 6.3 + uPhase) * 0.035 + sin(uTime * 2.1 + uPhase * 1.7) * 0.05;
  gl_FragColor = vec4(uColor * uIntensity * uGlowScale * (1.0 + waver * uMotion), soft);
}
`;function Wp(e=`#ffb45e`,{uniforms:t,intensity:n=1,phase:r=0}={}){return new hl({uniforms:{uTime:t.uTime,uMotion:t.uMotion,uGlowScale:t.uGlowScale,uColor:{value:new q(e)},uIntensity:{value:n},uPhase:{value:r}},vertexShader:Rp,fragmentShader:Up,transparent:!0,depthWrite:!1,depthTest:!1,blending:2})}var Gp=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 world = modelMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,Kp=`
uniform float uTime;
uniform float uMotion;
uniform vec3 uAmbient;
uniform vec3 uFogColor;
uniform vec3 uSkyTop;
uniform vec3 uSkyBottom;
uniform float uNight;
varying vec3 vDir;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec3 dir = normalize(vDir);
  float up = dir.y;
  // The sky meets the ground in the same haze the ground fades into.
  vec3 color = mix(uFogColor * uAmbient, uSkyBottom, smoothstep(-0.02, 0.09, up));
  color = mix(color, uSkyTop, smoothstep(0.06, 0.55, up));

  vec2 cell = vec2(atan(dir.x, -dir.z), up) * 150.0;
  float seed = hash21(floor(cell));
  float star = step(0.985, seed) * (1.0 - smoothstep(0.1, 0.42, length(fract(cell) - 0.5)));
  float twinkle = 0.7 + 0.3 * sin(uTime * (1.0 + seed * 2.0) * uMotion + seed * 90.0);
  color += vec3(1.0, 0.96, 0.86) * star * twinkle * uNight * smoothstep(0.08, 0.3, up);
  gl_FragColor = vec4(color, 1.0);
}
`;function qp({uniforms:e}){return new hl({uniforms:{uTime:e.uTime,uMotion:e.uMotion,uAmbient:e.uAmbient,uFogColor:e.uFogColor,uSkyTop:{value:new q(`#7fb2d6`)},uSkyBottom:{value:new q(`#dcebe6`)},uNight:{value:0}},vertexShader:Gp,fragmentShader:Kp,side:1,depthWrite:!1,depthTest:!1})}var Jp=`
attribute float aSeed;
uniform float uTime;
uniform float uMotion;
uniform float uSize;
uniform float uDrift;
uniform float uPxPerUnit;
varying float vSeed;

void main() {
  vec3 p = position;
  float t = uTime * uMotion;
  p.x += sin(t * 0.21 + aSeed * 31.0) * uDrift;
  p.y += sin(t * 0.17 + aSeed * 57.0) * uDrift * 0.6;
  p.z += cos(t * 0.13 + aSeed * 13.0) * uDrift * 0.5;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * uPxPerUnit / -mv.z;
  vSeed = aSeed;
}
`,Yp=`
uniform float uTime;
uniform float uMotion;
uniform vec3 uColor;
uniform float uOpacity;
uniform float uBlink;
varying float vSeed;

void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float soft = pow(max(0.0, 1.0 - d), 2.0);
  // Fireflies come and go; dust just hangs in the light.
  float pulse = 0.5 + 0.5 * sin(uTime * uMotion * (0.7 + vSeed) + vSeed * 40.0);
  float lit = mix(1.0, smoothstep(0.25, 0.9, pulse), uBlink);
  gl_FragColor = vec4(uColor, soft * uOpacity * lit);
}
`;function Xp({uniforms:e,color:t=`#fff6d8`,size:n=.04,drift:r=.3,opacity:i=.5,blink:a=0}){return new hl({uniforms:{uTime:e.uTime,uMotion:e.uMotion,uPxPerUnit:e.uPxPerUnit,uColor:{value:new q(t)},uSize:{value:n},uDrift:{value:r},uOpacity:{value:i},uBlink:{value:a}},vertexShader:Jp,fragmentShader:Yp,transparent:!0,depthWrite:!1,depthTest:!1,blending:2})}var Zp=`
attribute vec3 aDir;
attribute float aSeed;
uniform float uProgress;
uniform float uSize;
uniform float uPxPerUnit;
varying float vFade;

void main() {
  float out_ = 1.0 - pow(1.0 - uProgress, 2.6);
  vec3 p = position + aDir * out_ * (0.5 + aSeed * 0.9);
  p.y += out_ * 0.35 - uProgress * uProgress * 0.45;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  vFade = (1.0 - uProgress) * step(0.0001, uProgress);
  gl_PointSize = uSize * (0.6 + aSeed * 0.8) * uPxPerUnit / -mv.z;
}
`,Qp=`
uniform vec3 uColor;
varying float vFade;

void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  gl_FragColor = vec4(uColor, pow(max(0.0, 1.0 - d), 1.6) * vFade);
}
`;function $p({uniforms:e,color:t=`#ffd28a`,size:n=.11}){return new hl({uniforms:{uPxPerUnit:e.uPxPerUnit,uColor:{value:new q(t)},uSize:{value:n},uProgress:{value:0}},vertexShader:Zp,fragmentShader:Qp,transparent:!0,depthWrite:!1,depthTest:!1,blending:2})}function em(e,t){let n=new q(e),r={h:0,s:0,l:0};return n.getHSL(r,Ra),n.setHSL(r.h,r.s,Math.min(1,Math.max(0,r.l+t)),Ra),`#${n.getHexString(Ra)}`}function tm(e,t,n,r,i){e.fillStyle=i,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill()}function nm(e,t,n,r,i,a,o){e.fillStyle=o,e.beginPath(),e.roundRect(t,n,r,i,a),e.fill()}var rm={tree:[256,384,(e,t)=>{nm(e,112,190,32,194,10,`#6b5240`),tm(e,128,150,104,em(t,-.06)),tm(e,84,120,70,t),tm(e,170,110,76,t),tm(e,120,78,66,em(t,.08)),tm(e,96,70,30,em(t,.16))}],trunk:[256,448,(e,t)=>{e.strokeStyle=t,e.lineCap=`round`,e.lineWidth=46,e.beginPath(),e.moveTo(128,448),e.quadraticCurveTo(120,300,128,200),e.stroke();for(let[t,n,r]of[[40,70,20],[92,40,18],[170,36,18],[222,84,20]])e.lineWidth=r,e.beginPath(),e.moveTo(128,230),e.quadraticCurveTo((128+t)/2,170,t,n),e.stroke();e.strokeStyle=em(t,.08),e.lineWidth=8,e.beginPath(),e.moveTo(116,420),e.quadraticCurveTo(110,320,118,240),e.stroke()}],canopy:[512,352,(e,t)=>{let n=[[110,200,96],[210,150,120],[330,150,124],[420,210,90],[256,230,120],[160,110,76],[370,100,80],[262,84,80]];for(let[r,i,a]of n)tm(e,r,i+14,a,em(t,-.07));for(let[r,i,a]of n)tm(e,r,i,a*.92,t);for(let[r,i,a]of n.slice(5))tm(e,r-12,i-10,a*.5,em(t,.1))}],pine:[192,384,(e,t)=>{nm(e,84,300,24,84,6,`#6b5240`);for(let[n,r,i]of[[30,56,.06],[110,76,0],[190,92,-.06]])e.fillStyle=em(t,i),e.beginPath(),e.moveTo(96,n),e.lineTo(96+r,n+140),e.lineTo(96-r,n+140),e.closePath(),e.fill()}],bush:[256,160,(e,t)=>{tm(e,74,104,58,em(t,-.05)),tm(e,182,106,56,em(t,-.05)),tm(e,128,84,70,t),tm(e,110,64,26,em(t,.12)),e.clearRect(0,150,256,10)}],rock:[224,160,(e,t)=>{e.fillStyle=t,e.beginPath(),e.moveTo(18,156),e.lineTo(40,70),e.lineTo(104,22),e.lineTo(176,48),e.lineTo(208,156),e.closePath(),e.fill(),e.fillStyle=em(t,.1),e.beginPath(),e.moveTo(52,76),e.lineTo(104,32),e.lineTo(140,60),e.lineTo(90,96),e.closePath(),e.fill()}],hill:[512,192,(e,t)=>{let n=e.createLinearGradient(0,20,0,192);n.addColorStop(0,em(t,.06)),n.addColorStop(1,em(t,-.04)),e.fillStyle=n,e.beginPath(),e.moveTo(0,192),e.bezierCurveTo(60,70,170,20,260,60),e.bezierCurveTo(340,10,450,60,512,192),e.closePath(),e.fill()}],grass:[128,96,(e,t)=>{e.lineCap=`round`,e.lineWidth=7;for(let[n,r,i]of[[30,-16,-.04],[48,-4,.04],[66,6,0],[84,14,.08],[100,24,-.04]])e.strokeStyle=em(t,i),e.beginPath(),e.moveTo(n,96),e.quadraticCurveTo(n,50,n+r,14+Math.abs(r)),e.stroke()}],flower:[128,128,(e,t)=>{e.strokeStyle=`#5d8a4e`,e.lineWidth=5;for(let[n,r]of[[40,50],[74,30],[98,62]]){e.beginPath(),e.moveTo(64,128),e.quadraticCurveTo(64,90,n,r),e.stroke();for(let i=0;i<5;i++){let a=i/5*Math.PI*2;tm(e,n+Math.cos(a)*10,r+Math.sin(a)*10,8,t)}tm(e,n,r,6,`#ffe9a8`)}}],lantern:[160,320,(e,t)=>{let n=em(t,-.1);nm(e,30,284,100,36,6,n),nm(e,62,170,36,120,6,t),nm(e,40,150,80,26,6,n),nm(e,46,78,68,76,8,t),nm(e,60,92,40,46,6,`#3a3630`),e.fillStyle=n,e.beginPath(),e.moveTo(14,82),e.quadraticCurveTo(80,20,146,82),e.closePath(),e.fill(),tm(e,80,30,12,t)}],lanternWindow:[160,320,e=>{nm(e,60,92,40,46,6,`#fff1c9`)}],moss:[160,320,(e,t)=>{tm(e,46,86,22,t),tm(e,104,66,26,em(t,.05)),tm(e,76,172,20,t),tm(e,44,292,24,em(t,-.04)),tm(e,116,300,20,t)}],spirit:[256,256,(e,t)=>{e.fillStyle=em(t,-.06);for(let t of[78,178])e.beginPath(),e.moveTo(t-30,96),e.lineTo(t,22),e.lineTo(t+30,96),e.closePath(),e.fill();e.fillStyle=t,e.beginPath(),e.ellipse(128,156,92,88,0,0,Math.PI*2),e.fill(),e.fillStyle=em(t,.12),e.beginPath(),e.ellipse(128,186,54,46,0,0,Math.PI*2),e.fill(),tm(e,128,92,9,`#ffd98a`)}],spiritEyes:[256,256,e=>{tm(e,96,140,13,`#2c2a33`),tm(e,160,140,13,`#2c2a33`),tm(e,100,135,4,`#ffffff`),tm(e,164,135,4,`#ffffff`)}],spiritBlink:[256,256,e=>{e.strokeStyle=`#2c2a33`,e.lineWidth=6,e.lineCap=`round`;for(let t of[96,160])e.beginPath(),e.arc(t,136,12,.15*Math.PI,.85*Math.PI),e.stroke()}],friend:[128,128,(e,t)=>{e.fillStyle=t,e.beginPath(),e.ellipse(64,76,44,46,0,0,Math.PI*2),e.fill(),tm(e,50,68,6,`#2c2a33`),tm(e,78,68,6,`#2c2a33`),tm(e,64,26,10,em(t,.14))}],keepsake:[96,96,(e,t)=>{tm(e,48,56,30,t),tm(e,40,46,9,em(t,.18))}],shadow:[128,64,e=>{let t=e.createRadialGradient(64,32,2,64,32,60);t.addColorStop(0,`rgba(18, 24, 30, 0.55)`),t.addColorStop(1,`rgba(18, 24, 30, 0)`),e.setTransform(1,0,0,.5,0,16),e.fillStyle=t,e.fillRect(0,-32,128,128)}]};function im(e,t=`#8aa07a`){let[n,r,i]=rm[e]??rm.rock,a=document.createElement(`canvas`);a.width=n,a.height=r,i(a.getContext(`2d`),t);let o=new el(a);return o.colorSpace=Ra,o.minFilter=Si,o.generateMipmaps=!1,o.userData.aspect=n/r,o}var am=[0,8,12],om=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,sm=`
uniform sampler2D tScene;
uniform vec2 uResolution;
uniform float uBlur;       // blur radius at the very top and bottom, in device pixels
uniform float uFocusBand;  // half-height of the sharp band, as a share of the screen
uniform float uVignette;
uniform float uGrain;
varying vec2 vUv;

#if TAPS > 0
const vec2 POISSON[12] = vec2[12](
  vec2(-0.326, -0.406), vec2(-0.840, -0.074), vec2(-0.696, 0.457), vec2(-0.203, 0.621),
  vec2(0.962, -0.195), vec2(0.473, -0.480), vec2(0.519, 0.767), vec2(0.185, -0.893),
  vec2(0.507, 0.064), vec2(0.896, 0.412), vec2(-0.322, -0.933), vec2(-0.792, -0.598)
);
#endif

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec3 color = texture2D(tScene, vUv).rgb;

  #if TAPS > 0
    float amount = smoothstep(uFocusBand, 0.5, abs(vUv.y - 0.5)) * uBlur;
    if (amount > 0.3) {
      // Turning the pattern per pixel trades banding for grain.
      float angle = hash12(gl_FragCoord.xy) * 6.2831853;
      float s = sin(angle);
      float c = cos(angle);
      mat2 turn = mat2(c, -s, s, c);
      for (int i = 0; i < TAPS; i++) {
        color += texture2D(tScene, vUv + turn * POISSON[i] * amount / uResolution).rgb;
      }
      color /= float(TAPS + 1);
    }
  #endif

  // Above 0.8 the curve bends towards 1 and never reaches it.
  color = color / (1.0 + max(color - 0.8, 0.0));

  float corner = smoothstep(0.38, 0.98, length(vUv - 0.5) * 1.22);
  color *= 1.0 - uVignette * corner;
  color *= 1.0 + (hash12(gl_FragCoord.xy * 0.7071) - 0.5) * uGrain;

  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
`;function cm(e,{quality:t=2}={}){let n=new No(4,4,{type:e.extensions.has(`EXT_color_buffer_half_float`)||e.extensions.has(`EXT_color_buffer_float`)?Mi:Ti,colorSpace:``,minFilter:Si,magFilter:Si,depthBuffer:!0,stencilBuffer:!1,samples:0}),r=new hl({uniforms:{tScene:{value:n.texture},uResolution:{value:new po(4,4)},uBlur:{value:0},uFocusBand:{value:.27},uVignette:{value:.34},uGrain:{value:.05}},defines:{TAPS:am[t]},vertexShader:om,fragmentShader:sm,depthTest:!1,depthWrite:!1}),i=new Ic(new al(2,2),r);i.frustumCulled=!1;let a=new vs;a.add(i);let o=new eu(-1,1,1,-1,0,1),s=1;return{target:n,material:r,render(t,r){e.setRenderTarget(n),e.render(t,r),e.setRenderTarget(null),e.render(a,o)},setSize(e,t,i){s=i;let a=Math.max(1,Math.round(e*i)),o=Math.max(1,Math.round(t*i));n.setSize(a,o),r.uniforms.uResolution.value.set(a,o),r.uniforms.uBlur.value=Math.min(6*i,o*.006)},setQuality(e){let t=am[e];r.defines.TAPS!==t&&(r.defines.TAPS=t,r.needsUpdate=!0)},get pixelRatio(){return s},dispose(){n.dispose(),r.dispose(),i.geometry.dispose()}}}var lm=180/Math.PI;function um({width:e,height:t,top:n=0,bottom:r=0,distance:i,safeWidth:a,safeHeight:o}){let s=Math.max(0,n)+Math.max(0,r),c=t*.6,l=s>c?c/s:1,u=Math.max(0,n)*l,d=Math.max(0,r)*l,f=t-u-d,p=2*Math.atan(o/2*(t/f)/i),m=2*Math.atan(a/2/(e/t*i));return{fov:Math.max(p,m)*lm,shiftY:(u-d)/2}}var dm=6;function fm(e,t,n){let r=t-e;return Math.abs(r)<.5?t:e+r*(1-Math.exp(-n*dm))}var pm=[1,1.5,2];function mm(e,t){return e>22&&t>0?t-1:t}function hm(e,t){return Math.min(e,pm[t])}function gm(e,t=0){let n=fn[fn.length-1].radius;for(let t=0;t<fn.length-1;t++){let r=fn[t],i=fn[t+1];if(e<i.at){let t=Math.max(0,(e-r.at)/(i.at-r.at));n=r.radius+(i.radius-r.radius)*t;break}}return Math.max(n,fn[t].radius)}function _m(e){return 1e3+e*10}function vm({dx:e,dy:t,ms:n}){return Math.hypot(e,t)<8&&n<400}var ym=22;function bm(e,t){let n=null;for(let r of t){let t=Math.max(r.hw,ym),i=Math.max(r.hh,ym);Math.abs(e.x-r.x)>t||Math.abs(e.y-r.y)>i||(n===null||r.depth<n.depth)&&(n=r)}return n?n.id:null}function xm(e,t,n){let r=1-n;return{x:e.x*r+t.x*n,y:e.y*r+t.y*n,z:e.z*r+t.z*n}}var Sm={position:new W(0,3.4,11.5),target:new W(0,1.6,0),safeWidth:4.6,safeHeight:5.2,maxYaw:12*Math.PI/180,maxPitch:4*Math.PI/180},Cm=120,wm=90,Tm=250;function Em(e,{reducedMotion:t=!1,quality:n=2,autoQuality:r=!0}={}){let i=new kp({canvas:e,antialias:!1,alpha:!1,powerPreference:`high-performance`});i.outputColorSpace=Ra,i.toneMapping=0,i.setClearColor(new q(`#a9b7bd`),1);let a=new vs,o=new $l(40,1,.5,220),s=Ap();s.uMotion.value=+!t;let c=cm(i,{quality:n}),l=Sm.position.clone().sub(Sm.target),u=l.length(),d=Math.asin(l.y/u),f={yaw:0,pitch:0,targetYaw:0,targetPitch:0},p={top:0,bottom:0},m={top:0,bottom:0},h=new Set,g=new Set,_=1,v=1,y=0,b=0,x=wm,S=performance.now(),C={scene:a,camera:o,renderer:i,uniforms:s,post:c,quality:n,autoQuality:r,reducedMotion:t,frameMs:null,get framed(){return p.top===m.top&&p.bottom===m.bottom},onFrame(e){return h.add(e),()=>h.delete(e)},onQuality(e){return g.add(e),()=>g.delete(e)},resize:T,setInsets:D,setQuality:A,setReducedMotion:k,setSway:j,worldToScreen:I,capture:ee,snapshot:te,dispose:ae};function w(){_=Math.max(1,e.clientWidth),v=Math.max(1,e.clientHeight);let t=hm(window.devicePixelRatio||1,C.quality);i.setPixelRatio(t),i.setSize(_,v,!1),c.setSize(_,v,t)}function T(){w(),Object.assign(p,m),E()}function E(e=_,t=v,n=p){let r=um({width:e,height:t,...n,distance:u,safeWidth:Sm.safeWidth,safeHeight:Sm.safeHeight});o.aspect=e/t,o.fov=r.fov,r.shiftY===0?o.clearViewOffset():o.setViewOffset(e,t,0,-r.shiftY,e,t),o.updateProjectionMatrix(),s.uPxPerUnit.value=t*i.getPixelRatio()/(2*Math.tan(o.fov*Math.PI/360))}function D({top:e=0,bottom:t=0}={},{animate:n=!0}={}){m.top=e,m.bottom=t,(!n||C.reducedMotion)&&O(1/0)}function O(e){(p.top!==m.top||p.bottom!==m.bottom)&&(p.top=e===1/0?m.top:fm(p.top,m.top,e),p.bottom=e===1/0?m.bottom:fm(p.bottom,m.bottom,e),E())}function k(e){C.reducedMotion=e,s.uMotion.value=+!e}function A(e){C.quality=Math.min(2,Math.max(0,e)),c.setQuality(C.quality),T();for(let e of g)e(C.quality)}function j(e,t){f.targetYaw=Math.max(-1,Math.min(1,e))*Sm.maxYaw,f.targetPitch=Math.max(-1,Math.min(1,t))*Sm.maxPitch}function M(e,t){let n=C.reducedMotion?1:1-Math.exp(-e*5);f.yaw+=(f.targetYaw-f.yaw)*n,f.pitch+=(f.targetPitch-f.pitch)*n;let r=+!C.reducedMotion,i=f.yaw+Math.sin(t*.13)*.016*r,a=d+f.pitch+Math.sin(t*.09+1.3)*.005*r;o.position.set(Sm.target.x+Math.sin(i)*Math.cos(a)*u,Sm.target.y+Math.sin(a)*u,Sm.target.z+Math.cos(i)*Math.cos(a)*u),o.lookAt(Sm.target),o.updateMatrixWorld()}function N(e){if(e>Tm)return;if(x>0){x--;return}if(b+=e,y++,y<Cm||(C.frameMs=b/y,b=0,y=0,!C.autoQuality))return;let t=mm(C.frameMs,C.quality);t!==C.quality&&(A(t),x=wm)}function P(e){let t=e-S;S=e,N(t);let n=Math.min(t,100)/1e3;s.uTime.value+=n;let r=s.uTime.value;O(C.reducedMotion?1/0:n),M(n,r);for(let e of h)e(n,r);c.render(a,o)}let F=new W;function I(e){return F.copy(e).project(o),{x:(F.x*.5+.5)*_,y:(-F.y*.5+.5)*v,visible:F.z>-1&&F.z<1}}function ee(t=`image/png`,n){return c.render(a,o),new Promise(r=>e.toBlob(r,t,n))}function te({width:t,height:n}){i.setPixelRatio(1),i.setSize(t,n,!1),c.setSize(t,n,1),E(t,n,{top:0,bottom:0}),o.position.set(Sm.target.x,Sm.target.y+Math.sin(d)*u,Sm.target.z+Math.cos(d)*u),o.lookAt(Sm.target),o.updateMatrixWorld(),c.render(a,o);let r=document.createElement(`canvas`);return r.width=t,r.height=n,r.getContext(`2d`).drawImage(e,0,0,t,n),w(),E(),M(0,s.uTime.value),c.render(a,o),r}let ne=e=>{e.preventDefault(),i.setAnimationLoop(null)},re=()=>{T(),S=performance.now(),x=wm,i.setAnimationLoop(P)};e.addEventListener(`webglcontextlost`,ne),e.addEventListener(`webglcontextrestored`,re);let ie=new ResizeObserver(T);ie.observe(e),window.addEventListener(`resize`,T);function ae(){i.setAnimationLoop(null),ie.disconnect(),window.removeEventListener(`resize`,T),e.removeEventListener(`webglcontextlost`,ne),e.removeEventListener(`webglcontextrestored`,re),c.dispose(),i.dispose()}return T(),M(0,0),i.setAnimationLoop(P),C}var Dm=class{constructor(e){this.stop=()=>{for(let e of this.animations)e.stop()};let t=new Set;for(let n of e)n&&t.add(n.grouped||n);this.animations=[...t]}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}attachTimeline(e){let t=this.animations.map(t=>t.attachTimeline(e));return()=>{t.forEach((e,t)=>{e&&e(),this.animations[t].stop()})}}get time(){return this.getAll(`time`)}set time(e){for(let t of this.animations)t.time=e}get speed(){return this.getAll(`speed`)}set speed(e){for(let t of this.animations)t.speed=e}get state(){return this.getAll(`state`)}get startTime(){return this.getAll(`startTime`)}get duration(){return Om(this.animations,`duration`)}get iterationDuration(){return Om(this.animations,`iterationDuration`)}play(){for(let e of this.animations)e.play()}pause(){for(let e of this.animations)e.pause()}cancel(){for(let e of this.animations)e.cancel()}complete(){for(let e of this.animations)e.complete()}};function Om(e,t){let n=0;for(let r=0;r<e.length;r++){let i=e[r][t];i!==null&&i>n&&(n=i)}return n}var km=class extends Dm{then(e,t){return this.finished.finally(e).then(()=>{})}};function Am(e,t){e.indexOf(t)===-1&&e.push(t)}function jm(e,t){let n=e.indexOf(t);n>-1&&e.splice(n,1)}var Mm=(e,t,n)=>n>t?t:n<e?e:n,Nm={},Pm=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(e),Fm=e=>typeof e==`object`&&!!e,Im=e=>/^0[^.\s]+$/u.test(e);function Lm(e){let t;return()=>(t===void 0&&(t=e()),t)}var Rm=e=>e,zm=(...e)=>e.reduce((e,t)=>n=>t(e(n))),Bm=(e,t,n)=>{let r=t-e;return r?(n-e)/r:1},Vm=class{constructor(){this.subscriptions=[]}add(e){return Am(this.subscriptions,e),()=>this.remove(e)}remove(e){jm(this.subscriptions,e)}notify(e,t,n){let r=this.subscriptions.length;if(r){if(r===1)this.subscriptions[0](e,t,n);else for(let i=0;i<r;i++){let r=this.subscriptions[i];r&&r(e,t,n)}}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}},Hm=e=>e*1e3,Um=e=>e/1e3,Wm=(e,t)=>t?1e3/t*e:0,Gm=(e,t,n)=>{let r=t-e;return((n-e)%r+r)%r+e},Km=(e,t,n)=>e*(3*(1-e)*((1-e)*t+e*n)+e*e);function qm(e,t,n,r){return e===t&&n===r?Rm:i=>{let a=0,o=1,s=i;for(let t=0;;t++){s>=a&&s<=o||(s=(a+o)/2);let r=Km(s,e,n)-i;if(r*r<1e-28||t===40)break;r>0?o=s:a=s,s-=r*1e-7/(Km(s+1e-7,e,n)-i-r)}return Km(s,t,r)}}var Jm=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,Ym=e=>t=>1-e(1-t),Xm=qm(.33,1.53,.69,.99),Zm=Ym(Xm),Qm=Jm(Zm),$m=e=>e>=1?1:(e*=2)<1?.5*Zm(e):.5*(2-2**(-10*(e-1))),eh=e=>1-Math.sin(Math.acos(e)),th=Ym(eh),nh=Jm(eh),rh=qm(.42,0,1,1),ih=qm(0,0,.58,1),ah=qm(.42,0,.58,1),oh=e=>Array.isArray(e)&&typeof e[0]!=`number`;function sh(e,t){return oh(e)?e[Gm(0,e.length,t)]:e}var ch=e=>Array.isArray(e)&&typeof e[0]==`number`,lh={linear:Rm,easeIn:rh,easeInOut:ah,easeOut:ih,circIn:eh,circInOut:nh,circOut:th,backIn:Zm,backInOut:Qm,backOut:Xm,anticipate:$m},uh=e=>typeof e==`string`,dh=e=>{if(ch(e)){let[t,n,r,i]=e;return qm(t,n,r,i)}return uh(e)?lh[e]:e},fh={delta:0,timestamp:0,isProcessing:!1},ph;function mh(){ph=void 0}var hh={now:()=>(ph===void 0&&hh.set(fh.isProcessing||Nm.useManualTiming?fh.timestamp:performance.now()),ph),set:e=>{ph=e,queueMicrotask(mh)}},gh=e=>e.startsWith(`--`);function _h(e,t,n){gh(t)?e.style.setProperty(t,n):e.style[t]=n}var vh=(e,t,n)=>e.animate(t,n),yh=(e,t,n)=>new Animation(new KeyframeEffect(e,t,n));function bh(e,{repeat:t,repeatType:n=`loop`},r,i=1){let a,o,s=0;for(let t=0;t<e.length;t++){let n=e[t];n!==null&&(s++||(a=n),o=n)}let c=i<0||t&&n!==`loop`&&t%2==1?0:s-1;return!c||r===void 0?c?o:a:r}var xh=(e,t,n=10)=>{let r=``,i=Math.max(Math.round(t/n),2);for(let t=0;t<i;t++)r+=Math.round(e(t/(i-1))*1e4)/1e4+`, `;return`linear(${r.substring(0,r.length-2)})`},Sh=2e4;function Ch(e,t=50,n=Sh,r){let i=0,a=e.next(i);for(r?.push(a.value);!a.done&&i<n;)i+=t,a=e.next(i),r?.push(a.value);return i>=n?1/0:i}function wh(e,t=100,n){let{keyframes:r,velocity:i}=e,a=r&&r[r.length-1]-r[0],o=n({...e,velocity:i&&a?i*t/a:i,keyframes:[0,t]}),s=Math.min(Ch(o),Sh);return{type:`keyframes`,ease:e=>o.next(s*e).value/t,duration:Um(s)}}var Th=100,Eh=10,Dh=1,Oh=800,kh=.3,Ah=.3,jh=.01,Mh=2,Nh=.005,Ph=.5,Fh=.01,Ih=10,Lh=.05,Rh=e=>e<0?1/Math.max(1+e,Lh):Math.max(1-e,Lh);function zh(e,t){if(!(e>1))return 1;let n=Math.sqrt(e*e-1),r=e-n,i=e+n,a=2*n*Math.exp(-t)*(1+t);return Hh(e=>i*Math.exp(-r*e)-r*Math.exp(-i*e)-a,e=>Math.exp(-i*e)-Math.exp(-r*e),t)/t}function Bh(e,t){return e*Math.sqrt(1-t*t)}var Vh=12;function Hh(e,t,n){let r=n;for(let n=1;n<Vh;n++)r-=e(r)/t(r);return r}var Uh=.001;function Wh({duration:e=Oh,bounce:t=kh}){let n,r,i=Rh(t);e=Mm(Fh,Ih,Um(e)),i<1?(n=t=>{let n=t*i,r=n*e,a=Bh(t,i),o=Math.exp(-r);return Uh-n/a*o},r=t=>{let r=t*i*e,a=i*i*t*t*e,o=Math.exp(-r),s=Bh(t*t,i);return(-n(t)+Uh>0?-1:1)*-a*o/s}):(n=t=>-.001+Math.exp(-t*e)*(t*e+1),r=t=>Math.exp(-t*e)*(-t*(e*e)));let a=5/e,o=Hh(n,r,a),s=o*zh(i,o*e),c=s*s;return{stiffness:c,damping:i*2*Math.sqrt(c),duration:Hm(e)}}var Gh=(e,t)=>(t?e>=0:e>0)&&e<1/0;function Kh(e,t){if(Gh(e,t))return e}function qh(e){let t=Kh(e.stiffness),n=Kh(e.damping,!0),r=Kh(e.mass),i={...e,stiffness:t??Th,damping:n??Eh,mass:r??Dh,isResolvedFromDuration:!1,isTimeDefined:(t??n??r)===void 0&&(e.duration!==void 0||e.bounce!==void 0)};if(i.isTimeDefined){if(e.visualDuration){let t=Rh(e.bounce||0),n=2*Math.PI/(e.visualDuration*1.2)*zh(t,2*Math.PI/1.2);i.stiffness=n*n,i.damping=2*t*Math.sqrt(i.stiffness)}else Object.assign(i,Wh(i)),i.isResolvedFromDuration=!0;Gh(i.stiffness)&&Gh(i.damping,!0)||(i.stiffness=Th,i.damping=Eh)}return i}function Jh(e=Ah,t=kh){let n=typeof e==`object`?e:{visualDuration:e,keyframes:[0,1],bounce:t},r=n.keyframes[0],i=n.keyframes[n.keyframes.length-1],a={done:!1,value:r},{stiffness:o,damping:s,mass:c,duration:l,isResolvedFromDuration:u,isTimeDefined:d}=qh(n),f=e=>u?0:-Um(e),p=s/(2*Math.sqrt(o*c)),m=Um(Math.sqrt(o/c)),h=p*m,g={target:i,delta:i-r,velocity:f(n.velocity)||0,restSpeed:0,restDelta:0},_=()=>{let e=Math.abs(g.delta)<5;g.restSpeed=n.restSpeed||(e?jh:Mh),g.restDelta=n.restDelta||(e?Nh:Ph)};_();let v,y,b;if(p<1){let e=Bh(m,p),t={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};b=()=>{t.A=(g.velocity+h*g.delta)/e,t.sinC=h*t.A+g.delta*e,t.cosC=h*g.delta-t.A*e};let n=n=>{n!==t.t&&(t.t=n,t.env=Math.exp(-h*n),t.sin=Math.sin(e*n),t.cos=Math.cos(e*n))};v=e=>(n(e),g.target-t.env*(t.A*t.sin+g.delta*t.cos)),y=e=>(n(e),t.env*(t.sinC*t.sin+t.cosC*t.cos))}else if(p===1){let e={C:0};b=()=>{e.C=g.velocity+m*g.delta},v=t=>g.target-Math.exp(-m*t)*(g.delta+e.C*t),y=t=>Math.exp(-m*t)*(m*e.C*t-g.velocity)}else{let e=m*Math.sqrt(p*p-1),t=h-e,n=h+e,r=e<1||d?1/0:300/e,i=(e,t)=>Math.exp(t>r?(h-e)*r-h*t:-e*t),a={S:0,F:0};b=()=>{let t=(g.velocity+h*g.delta)/e;a.S=(g.delta+t)/2,a.F=(g.delta-t)/2},v=e=>g.target-a.S*i(t,e)-a.F*i(n,e),y=e=>t*a.S*i(t,e)+n*a.F*i(n,e)}b();let x=u&&l||null,S={calculatedDuration:x,retarget:(e,t)=>{g.target=e[e.length-1],g.delta=g.target-e[0],g.velocity=f(t),n.restSpeed&&n.restDelta||_(),S.calculatedDuration=x,a.done=!1,b()},velocity:e=>Hm(y(e)),next:e=>{let t=v(e);if(u)a.done=e>=l;else{let n=Hm(y(e));a.done=Math.abs(n)<=g.restSpeed&&Math.abs(g.target-t)<=g.restDelta}return a.value=a.done?g.target:t,a},toString:()=>{let e=Math.min(Ch(S),Sh),t=xh(t=>S.next(e*t).value,e,30);return e+`ms `+t}};return S}var Yh=Object.assign(Jh,{applyToOptions:e=>{let t=wh(e,100,Jh);return e.ease=t.ease,e.duration=Hm(t.duration),e.type=`keyframes`,e}});function Xh({keyframes:e,velocity:t=0,power:n=.8,timeConstant:r=325,bounceDamping:i=10,bounceStiffness:a=500,modifyTarget:o,min:s,max:c,restDelta:l=.5,restSpeed:u}){let d=e[0],f={done:!1,value:d},p=e=>e<s||e>c,m=e=>s===void 0?c:c===void 0||Math.abs(s-e)<Math.abs(c-e)?s:c,h=n*t,g=d+h,_=o?o(g):g;_!==g&&(h=_-d);let v=e=>-h*Math.exp(-e/r),y=e=>{let t=v(e);f.done=Math.abs(t)<=l,f.value=f.done?_:e?_+t:d},b,x,S=e=>{p(f.value)&&(b=e,x=Yh({keyframes:[f.value,m(f.value)],velocity:-v(e)/r*1e3,damping:i,stiffness:a,restDelta:l,restSpeed:u}))};return S(0),{calculatedDuration:null,next:e=>{let t=!1;return!x&&b===void 0&&(t=!0,y(e),S(e)),b!==void 0&&e>=b?x.next(e-b):(!t&&y(e),f)}}}var Zh=[`setup`,`read`,`resolveKeyframes`,`preUpdate`,`update`,`preRender`,`render`,`postRender`];function Qh(e){let t=new Set,n=new Set,r=!1,i=!1,a,o=new Set,s;function c(t){o.has(t)&&(n.add(t),e()),(a=t)(s)}let l={schedule:(e,i=!1,s=!1)=>{let c=s&&r,l=c?t:n;return i&&o.add(e),c&&e!==a&&l.delete(e),l.add(e),e},cancel:e=>{n.delete(e),o.delete(e)},process:e=>{if(s=e,r){i=!0;return}r=!0;let o=t;t=n,n=o,t.forEach(c),t.clear(),a=void 0,r=!1,i&&(i=!1,l.process(e))}};return l}var $h=40;function eg(e,t,n={delta:0,timestamp:0,isProcessing:!1}){let r=!1,i=!0,a=()=>r=!0,o={},s={};for(let e of Zh){let t=o[e]=Qh(a);s[e]=(e,n=!1,i=!1)=>(r||_(),t.schedule(e,n,i))}let{setup:c,read:l,resolveKeyframes:u,preUpdate:d,update:f,preRender:p,render:m,postRender:h}=o,g=()=>{let a=Nm.useManualTiming,o=a?n.timestamp:performance.now();r=!1,a||(n.delta=i?1e3/60:Math.max(Math.min(o-n.timestamp,$h),1)),n.timestamp=o,n.isProcessing=!0,c.process(n),l.process(n),u.process(n),d.process(n),f.process(n),p.process(n),m.process(n),h.process(n),n.isProcessing=!1,r&&t&&(i=!1,e(g))},_=()=>{r=!0,i=!0,n.isProcessing||e(g)};return{schedule:s,cancel:e=>{for(let t=0;t<Zh.length;t++)o[Zh[t]].cancel(e)},state:n,steps:o}}var tg=eg(typeof requestAnimationFrame<`u`?requestAnimationFrame:Rm,!0,fh),ng=tg.schedule,rg=tg.cancel,ig=e=>{let t=({timestamp:t})=>e(t);return{start:(e=!0)=>ng.update(t,e),stop:()=>rg(t),now:()=>fh.isProcessing?fh.timestamp:hh.now()}},ag=e=>Math.round(e*1e5)/1e5,og=(e=>t=>typeof t==`string`&&t.startsWith(e))(`var(--`),sg=e=>og(e)?cg.test(e.split(`/*`)[0].trim()):!1,cg=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function lg(e){return typeof e==`string`&&e.split(`/*`)[0].includes(`var(--`)}var ug=e=>typeof e==`number`,dg={test:ug,parse:parseFloat,transform:e=>e},fg={test:ug,parse:parseFloat,transform:e=>Mm(0,1,e)},pg={test:ug,parse:parseFloat,transform:e=>e,default:1},mg=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu,hg=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu,gg=(e,t)=>n=>!!(typeof n==`string`&&hg.test(n)&&n.startsWith(e)||t&&n!=null&&Object.prototype.hasOwnProperty.call(n,t)),_g=(e,t,n)=>r=>{if(typeof r!=`string`)return r;let[i,a,o,s]=r.match(mg);return{[e]:parseFloat(i),[t]:parseFloat(a),[n]:parseFloat(o),alpha:s===void 0?1:parseFloat(s)}},vg={test:e=>typeof e==`number`,parse:parseFloat,transform:e=>Math.round(Mm(0,255,e))},yg=({red:e,green:t,blue:n,alpha:r=1})=>`rgba(`+vg.transform(e)+`, `+vg.transform(t)+`, `+vg.transform(n)+`, `+ag(fg.transform(r))+`)`,bg={test:gg(`rgb`,`red`),parse:_g(`red`,`green`,`blue`),transform:yg},xg=(e,t,n)=>{let r=e.substring(1+t*n,1+(t+1)*n);return n>1?r:r+r};function Sg(e){let t=e.length>5?2:1,n=xg(e,3,t);return{red:parseInt(xg(e,0,t),16),green:parseInt(xg(e,1,t),16),blue:parseInt(xg(e,2,t),16),alpha:n?parseInt(n,16)/255:1}}var Cg={test:gg(`#`),parse:Sg,transform:yg},wg=e=>({test:t=>typeof t==`string`&&t.endsWith(e)&&t.split(` `).length===1,parse:parseFloat,transform:t=>`${t}${e}`}),Tg=wg(`deg`),Eg=wg(`%`),X=wg(`px`),Dg=wg(`vh`),Og=wg(`vw`),kg={...Eg,parse:e=>Eg.parse(e)/100,transform:e=>Eg.transform(e*100)},Ag={test:gg(`hsl`,`hue`),parse:_g(`hue`,`saturation`,`lightness`),transform:({hue:e,saturation:t,lightness:n,alpha:r=1})=>`hsla(`+Math.round(e)+`, `+Eg.transform(ag(t))+`, `+Eg.transform(ag(n))+`, `+ag(fg.transform(r))+`)`},jg={test:e=>bg.test(e)||Cg.test(e)||Ag.test(e),parse:e=>bg.test(e)?bg.parse(e):Ag.test(e)?Ag.parse(e):Cg.parse(e),transform:e=>typeof e==`string`?e:e.hasOwnProperty(`red`)?bg.transform(e):Ag.transform(e),getAnimatableNone:e=>{let t=jg.parse(e);return t.alpha=0,jg.transform(t)}},Mg=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/,Ng=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;function Pg(e){return isNaN(e)&&typeof e==`string`&&Vg(e)}var Fg=`number`,Ig=`color`,Lg=`var`,Rg=`var(`,zg="${}",Bg=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;function Vg(e){let t=e.toString();return Mg.test(t)||Ng.test(t)}function Hg(e){let t=e.toString(),n=[],r={color:[],number:[],var:[]},i=[],a=0;return{values:n,split:t.replace(Bg,e=>(jg.test(e)?(r.color.push(a),i.push(Ig),n.push(jg.parse(e))):e.startsWith(Rg)?(r.var.push(a),i.push(Lg),n.push(e)):(r.number.push(a),i.push(Fg),n.push(parseFloat(e))),++a,zg)).split(zg),indexes:r,types:i}}function Ug(e){return Hg(e).values}function Wg({split:e,types:t}){let n=e.length;return r=>{let i=``;for(let a=0;a<n;a++)if(i+=e[a],r[a]!==void 0){let e=t[a];i+=e===Fg?ag(r[a]):e===Ig?jg.transform(r[a]):r[a]}return i}}function Gg(e){return Wg(Hg(e))}var Kg=(e,t)=>typeof e==`number`?t?.trim().endsWith(`/`)?e:0:jg.test(e)?jg.getAnimatableNone(e):e;function qg(e){let t=Hg(e);return Wg(t)(t.values.map((e,n)=>Kg(e,t.split[n])))}var Jg={test:Pg,parse:Ug,createTransformer:Gg,getAnimatableNone:qg};function Yg(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function Xg({hue:e,saturation:t,lightness:n,alpha:r}){e/=360,t/=100,n/=100;let i=0,a=0,o=0;if(!t)i=a=o=n;else{let r=n<.5?n*(1+t):n+t-n*t,s=2*n-r;i=Yg(s,r,e+1/3),a=Yg(s,r,e),o=Yg(s,r,e-1/3)}return{red:Math.round(i*255),green:Math.round(a*255),blue:Math.round(o*255),alpha:r}}function Zg(e,t){return n=>n>0?t:e}var Qg=(e,t,n)=>e+(t-e)*n,$g=(e,t,n)=>{let r=e*e,i=n*(t*t-r)+r;return i<0?0:Math.sqrt(i)},e_=[Cg,bg,Ag],t_=e=>e_.find(t=>t.test(e));function n_(e){let t=t_(e);if(!t)return!1;let n=t.parse(e);return t===Ag&&(n=Xg(n)),n}var r_=(e,t)=>{let n=n_(e),r=n_(t);if(!n||!r)return Zg(e,t);let i={...n};return e=>(i.red=$g(n.red,r.red,e),i.green=$g(n.green,r.green,e),i.blue=$g(n.blue,r.blue,e),i.alpha=Qg(n.alpha,r.alpha,e),bg.transform(i))},i_=new Set([`none`,`hidden`]);function a_(e,t){return i_.has(e)?n=>n<=0?e:t:n=>n>=1?t:e}function o_(e,t){return n=>Qg(e,t,n)}function s_(e){return typeof e==`number`?o_:typeof e==`string`?sg(e)?Zg:jg.test(e)?r_:d_:Array.isArray(e)?c_:typeof e==`object`?jg.test(e)?r_:l_:Zg}function c_(e,t){let n=[...e],r=n.length,i=e.map((e,n)=>s_(e)(e,t[n]));return e=>{for(let t=0;t<r;t++)n[t]=i[t](e);return n}}function l_(e,t){let n={...e,...t},r={};for(let i in n)e[i]!==void 0&&t[i]!==void 0&&(r[i]=s_(e[i])(e[i],t[i]));return e=>{for(let t in r)n[t]=r[t](e);return n}}function u_(e,t){let n=[],r={color:0,var:0,number:0};for(let i=0;i<t.values.length;i++){let a=t.types[i],o=e.indexes[a][r[a]],s=e.values[o]??0;n[i]=s,r[a]++}return n}var d_=(e,t)=>{let n=Hg(e),r=Hg(t);return n.indexes.var.length===r.indexes.var.length&&n.indexes.color.length===r.indexes.color.length&&n.indexes.number.length>=r.indexes.number.length?i_.has(e)&&!r.values.length||i_.has(t)&&!n.values.length?a_(e,t):zm(c_(u_(n,r),r.values),Wg(r)):Zg(e,t)},f_=/^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;function p_(e,t){let n=f_.exec(e);if(!n)return;let r=f_.exec(t);if(!r||n[2]!==r[2])return;let i=n[2],a=parseFloat(n[1]),o=parseFloat(r[1]);return e=>ag(Qg(a,o,e))+i}function m_(e,t,n){if(typeof e==`number`&&typeof t==`number`&&typeof n==`number`)return Qg(e,t,n);if(typeof e==`string`&&typeof t==`string`){let n=p_(e,t);if(n)return n}return s_(e)(e,t)}function h_(e,t,n){let r=[],i=Nm.mix||m_,a=e.length-1;for(let o=0;o<a;o++){let a=n?.(e[o],e[o+1])||i(e[o],e[o+1]);t&&(a=zm(Array.isArray(t)?t[o]||Rm:t,a)),r.push(a)}return r}function g_(e,t,{clamp:n=!0,ease:r,mixer:i}={}){let a=e.length;if(a===1)return()=>t[0];if(a===2&&t[0]===t[1])return()=>t[1];let o=e[0]===e[1];e[0]>e[a-1]&&(e=[...e].reverse(),t=[...t].reverse());let s=h_(t,r,i),c=s.length,l=n=>{if(o&&n<e[0])return t[0];let r=0;if(c>1)for(;r<e.length-2&&!(n<e[r+1]);r++);let i=Bm(e[r],e[r+1],n);return s[r](i)};return n?t=>l(Mm(e[0],e[a-1],t)):l}function __(e){let t=[0],n=e.length-1;for(let e=1;e<=n;e++)t.push(e/n);return t}function v_(e,t){return e.map(e=>e*t)}function y_(e,t){return e.map(()=>t||ah).splice(0,e.length-1)}function b_({duration:e=300,keyframes:t,times:n,ease:r=`easeInOut`,mixer:i}){let a=typeof t[0]==`number`?void 0:i,o=oh(r)?r.map(dh):dh(r)||ah,s={done:!1,value:t[0]},c=-1;if(!a){for(let e=1;e<t.length;e++)if(t[e]!==t[e-1]){if(c>=0){c=-2;break}c=e-1}}let l=n&&n.length===t.length?n:__(t);if(c>=0){let n=l[c]*e,r=l[c+1]*e,i=t[c],a=t[c+1],u=Array.isArray(o)?o[c]:o,d=(Nm.mix||m_)(i,a),f=t.length-2;return{calculatedDuration:e,next:t=>(s.value=c&&t<n?d(0):c<f&&(t>=r||!e)?typeof a==`number`?a:d(1):d(u(t>=r||!e?1:t<=n?0:(t-n)/(r-n))),s.done=t>=e,s)}}let u=g_(v_(l,e),t,{ease:Array.isArray(o)?o:y_(t,o),mixer:a});return{calculatedDuration:e,next:t=>(s.value=u(t),s.done=t>=e,s)}}var x_={decay:Xh,inertia:Xh,tween:b_,keyframes:b_,spring:Yh};function S_(e){typeof e.type==`string`&&(e.type=x_[e.type])}function C_(e){let{options:t}=e;S_(t);let{type:n,repeat:r=0,repeatDelay:i=0,repeatType:a,velocity:o=0}=t,{keyframes:s}=t,c=n||b_;if(e.mixKeyframes=void 0,c!==b_&&typeof s[0]!=`number`){let n=t.mixer?.(s[0],s[1])||m_(s[0],s[1]);e.mixKeyframes=e=>n(e/100),s=[0,100]}let l=c(s===t.keyframes?t:{...t,keyframes:s});a===`mirror`&&(e.mirroredGenerator=c({...t,keyframes:[...s].reverse(),velocity:-o})),l.calculatedDuration===null&&(l.calculatedDuration=Ch(l));let{calculatedDuration:u}=l;e.calculatedDuration=u,e.resolvedDuration=u+i,e.totalDuration=e.resolvedDuration*(r+1)-i,e.generator=l}function w_(e,t,n){let{generator:r,totalDuration:i,mixKeyframes:a,mirroredGenerator:o,resolvedDuration:s}=e,{keyframes:c,repeat:l,repeatType:u,repeatDelay:d}=e.options;if(n){let t=e.delayState||={done:!1,value:void 0};return t.value=c[0],t}let f=t,p=r;if(l){let e=Math.min(t,i)/s,n=Math.floor(e),r=e%1;!r&&e>=1&&(r=1),r===1&&n--,n=Math.min(n,l+1),n%2&&(u===`reverse`?(r=1-r,d&&(r-=d/s)):u===`mirror`&&(p=o)),f=Mm(0,1,r)*s}let m=p.next(f);return a&&(m.value=a(m.value)),m}var T_=40,E_=(e,t)=>t-e>T_&&!Nm.useManualTiming?t:e;function D_(e,t){return{kind:e,animation:t,timestamp:hh.now(),frameTimestamp:fh.timestamp,frameIsProcessing:fh.isProcessing}}function O_(e,t,n){let r=globalThis.__MOTION_INSPECT__;if(r)try{r({...D_(`animation-start`,e),options:n?{...t,...n}:t})}catch{}}var k_=class{constructor(){this.isResolved=!1}get finished(){return this._finished||=this.isResolved?Promise.resolve():new Promise(e=>{this._resolve=e})}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){this.isResolved=!0,this._resolve?.()}then(e,t){return this.finished.then(e,t)}},A_=(e,t)=>t&&typeof e==`number`?t.transform(e):e,j_={test:e=>typeof e==`number`,parse:parseFloat,transform:Math.round},M_={rotate:Tg,pathRotation:Tg,rotateX:Tg,rotateY:Tg,rotateZ:Tg,scale:pg,scaleX:pg,scaleY:pg,scaleZ:pg,skew:Tg,skewX:Tg,skewY:Tg,distance:X,translateX:X,translateY:X,translateZ:X,x:X,y:X,z:X,perspective:X,transformPerspective:X,opacity:fg,originX:kg,originY:kg,originZ:X},N_=Object.assign({borderWidth:X,borderTopWidth:X,borderRightWidth:X,borderBottomWidth:X,borderLeftWidth:X,borderRadius:X,borderTopLeftRadius:X,borderTopRightRadius:X,borderBottomRightRadius:X,borderBottomLeftRadius:X,width:X,maxWidth:X,height:X,maxHeight:X,top:X,right:X,bottom:X,left:X,inset:X,insetBlock:X,insetBlockStart:X,insetBlockEnd:X,insetInline:X,insetInlineStart:X,insetInlineEnd:X,padding:X,paddingTop:X,paddingRight:X,paddingBottom:X,paddingLeft:X,paddingBlock:X,paddingBlockStart:X,paddingBlockEnd:X,paddingInline:X,paddingInlineStart:X,paddingInlineEnd:X,margin:X,marginTop:X,marginRight:X,marginBottom:X,marginLeft:X,marginBlock:X,marginBlockStart:X,marginBlockEnd:X,marginInline:X,marginInlineStart:X,marginInlineEnd:X,fontSize:X,backgroundPositionX:X,backgroundPositionY:X},M_,{zIndex:j_,fillOpacity:fg,strokeOpacity:fg,numOctaves:j_}),P_=[`transformPerspective`,`x`,`y`,`z`,`translateX`,`translateY`,`translateZ`,`scale`,`scaleX`,`scaleY`,`scaleZ`,`rotate`,`rotateX`,`rotateY`,`rotateZ`,`skew`,`skewX`,`skewY`],F_=new Set([...P_,`pathRotation`]),I_={x:`translateX`,y:`translateY`,z:`translateZ`,transformPerspective:`perspective`},L_={},R_=(e,t,n=A_(t,M_[e]))=>(L_[e]||(L_[e]=(I_[e]||e)+`(`))+n+`)`,z_=(e,t)=>(typeof t==`number`?t:parseFloat(t))===+!!e.startsWith(`scale`);function B_(e,t,n,r=P_){let i=``;for(let a=0;a<r.length;a++){let o=r[a],s=e[o];if(s===void 0)continue;let c=n&&(t[o]=A_(s,N_[o]));z_(o,s)||(i+=(i&&` `)+R_(o,s,c||void 0))}let a=e.pathRotation;return a&&(i+=(i&&` `)+R_(`rotate`,a)),n?n(t,i):i||`none`}var V_=([e,t,n,r])=>`cubic-bezier(${e}, ${t}, ${n}, ${r})`,H_={linear:`linear`,ease:`ease`,easeIn:`ease-in`,easeOut:`ease-out`,easeInOut:`ease-in-out`,circIn:V_([0,.65,.55,1]),circOut:V_([.55,0,1,.45]),backIn:V_([.31,.01,.66,-.59]),backOut:V_([.33,1.53,.69,.99])},U_=new Set([`opacity`,`clipPath`,`filter`,`transform`]),W_=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,G_=e=>e.some(e=>typeof e==`string`&&W_.test(e)),K_=({mixer:e,keyframes:t})=>e&&typeof t[0]!=`number`&&t.some((n,r)=>r&&e(t[r-1],n)),q_=new Set([`color`,`backgroundColor`,`outlineColor`,`fill`,`stroke`,`borderColor`,`borderTopColor`,`borderRightColor`,`borderBottomColor`,`borderLeftColor`]),J_=()=>!Nm.useManualTiming&&Object.hasOwnProperty.call(Element.prototype,`animate`);function Y_(e,t){let{onUpdate:n,transformTemplate:r}=e.motionValue.owner.getProps();return!n&&!e.hasOnUpdate&&(!t||!r)&&e.type!==`inertia`&&!K_(e)}function X_(e){let{motionValue:t,name:n,repeatDelay:r,repeatType:i,damping:a,keyframes:o}=e,s=!!(n&&U_.has(n));if(!s&&!(n&&q_.has(n)))return!1;let c=t?.owner?.current;return!(c instanceof HTMLElement)&&!(c instanceof SVGElement)?!1:J_()&&(s||G_(o))&&!r&&i!==`mirror`&&a!==0&&Y_(e,n===`transform`)}var Z_={};function Q_(e,t){let n=Lm(e);return()=>Z_[t]??n()}var $_=Q_(()=>{try{document.createElement(`div`).animate({opacity:0},{easing:`linear(0, 1)`})}catch{return!1}return!0},`linearEasing`),e1=new WeakMap,t1={},n1=new Set,r1=(e,t)=>{t?n1.add(e):n1.delete(e),n1.size},i1=new Map,a1=new Map,o1=e=>e.size>=6,s1=()=>o1(a1)||o1(i1),c1=new Set,l1=1e3/60,u1=l1,d1=0,f1=0,p1=0,m1=0,h1=0,g1=0,_1=0,v1,y1=()=>m1=performance.now(),b1=4,x1=()=>{let e=performance.now();if(!p1||e-m1>500)return _1=0;g1+=Math.max(e-_1-b1-1,0),_1=e,setTimeout(x1,b1)},S1={computer:2e3,touch:100,max:500},C1,w1=()=>typeof matchMedia<`u`&&(C1||=matchMedia(`(pointer:coarse)`)).matches,T1=e=>Math.max(a1.size,i1.size)>e,E1=()=>T1(w1()?S1.touch:S1.computer),D1=e=>u1>l1*e&&d1>(T1(S1.max)&&w1()?T1(S1.max*2)?1/0:l1:Math.max(l1,f1)/4),O1=!1,k1=0,A1=0,j1=30,M1=e=>e.schedule(!0),N1=e=>{O1=e,k1=12,A1=0,e?(c1.forEach(M1),c1.clear()):n1.forEach(I1)},P1=()=>{let{timestamp:e}=fh;if(p1&&e-p1<500&&(u1+=(Math.min(e-p1,100)-u1)*.1,d1+=(Math.max(g1-h1,0)-d1)*.1,f1+=(h1-f1)*.1,l1=Math.max(4,Math.min(l1,u1))),p1=e,g1=0,h1=(m1=performance.now())-e,!v1&&typeof MessageChannel<`u`&&typeof requestAnimationFrame<`u`){let e=new MessageChannel;v1=e.port2,e.port1.onmessage=()=>{h1+=performance.now()-m1,requestAnimationFrame(y1)}}_1||(_1=m1,setTimeout(x1,b1)),v1?.postMessage(0),k1&&--k1||(O1?D1(1.1)?A1=0:++A1>=j1&&(j1*=2,N1(!1)):D1(1.25)?N1(!0):n1.forEach(I1))},F1=e=>!!(t1.mark=z1)&&s1()&&!O1&&E1()&&!!c1.add(e),I1=e=>e.isScrolling||F1(e)&&e.demote(!0),L1=e=>c1.delete(e),R1=()=>{i1=a1,a1=new Map,i1.forEach((e,t)=>e?.animation?.state===`running`&&a1.set(t,e)),s1()&&E1()?P1():(N1(!0),O1=!1,k1=p1=d1=f1=0,u1=l1=1e3/60,j1=30),i1.size?ng.postRender(R1):p1=0},z1=(e,t)=>{a1.has(e)?t&&a1.set(e,t):(a1.size||ng.postRender(R1),a1.set(e,t))},B1={},V1=50,H1=16,U1=100,W1=new WeakMap,G1=(e,t)=>{let n=W1.get(e);return n?.[0]!==t&&W1.set(e,n=[t,xh(e,t+1,1)]),n[1]},K1=(e,t)=>{if(ch(e))return V_(e);let n=typeof e==`string`&&H_[e];return n&&n[0]!==`c`?n:G1(dh(e),t)},q1=(e,t)=>e-t,J1=e=>e.motionValue.owner,Y1=e=>e1.get(e),X1=({state:e})=>e===`idle`||e===`finished`,Z1=e=>!e.scrollTimeline&&(e.parent.holdTime!==null||!e.speed),Q1=e=>e.startTime+((e.options.delay||0)+e.totalDuration)/e.speed,$1=(e,t)=>{let n=e.getValue(t);return n?n.get():e.latestValues?.[t]},e0=e=>{let t=``;for(let n in e)t+=R_(n,e[n])+` `;return t||`none`},t0=(e,t,n)=>!!((e!==`pathRotation`&&F_.has(e)||n&&e!==`transform`&&U_.has(e))&&t?.owner?.current instanceof HTMLElement&&J_()&&$_());function n0(e){let t=J1(e);return($1(t,`transform`)||`none`)===`none`&&!$1(t,`pathRotation`)&&!t.projection?.isProjecting()&&Y_(e,!0)}function r0(e,t){let{startTime:n,calculatedDuration:r,resolvedDuration:i,totalDuration:a,options:o}=e,{speed:s}=e,{keyframes:c,repeat:l,repeatType:u,repeatDelay:d,type:f,delay:p}=o,m=Mm(2,V1,Math.ceil(r/10)),{ease:h,times:g}=o,_=g||__(c),v;if(!(i<1/0)||!s||u===`mirror`||t&&l||_.length!==c.length||_[0]||_[_.length-1]!==1||_.some((e,t)=>t&&e<=_[t-1]))return;if(f===b_)h??=`easeInOut`,v=_.slice(1).map((e,t)=>K1(oh(h)?h[t]||`linear`:h,m));else{let t=parseFloat(c[0]),n=parseFloat(c[1])-t;if(!(Math.abs(n)>0))return;_=[0,1],v=[xh(i=>(parseFloat(e.sampleTime(p+i*r,!0))-t)/n,m+1,1)]}let y=c,b=n+p/s,x=l?i:a,S=l+1,C=u===`reverse`,w=()=>{_.unshift(0),y=[y[0],...y],v.unshift(`linear`)};if(t){if(p){let e=a/(p+a);_=_.map(t=>1-e+t*e),w()}b=x=0,S=s=1}else if(l&&d){let e=r/i,t=C?(1-e)/2:0;_=[..._.map(n=>t+n*e),1],y=[...y,y[y.length-1]],v.push(`linear`),C&&(w(),b-=t*i/s),S-=1-e-t}return[b,x,S,l&&C?`alternate`:`normal`,s,_,y,v]}var i0,a0=100,o0=e=>{i0||queueMicrotask(()=>{let e=i0;i0=void 0,e.forEach(e=>e())}),(i0||=[]).push(e)};function s0(e){let t=J1(e.options),n=Y1(t.current)||c0(t);return n.tracks.add(e),n}function c0(e){let t=e.current,n=new Set,r={},i=[],a=[],o=new Set,s=new Map,c,l=()=>N(!0),u=e=>{clearTimeout(c),e===void 0||(c=setTimeout(l,e))},d,f,p,m=0,h=0,g=!1,_=!1,v=!1,y=!1,b=-1/0,x=e=>{for(let t of n)if(t.name===e)return!0},S=()=>{let n={},r;for(let t of P_){let i=$1(e,t);i!==void 0&&(r=n[t]=i)}o.forEach(n=>{let r=$1(e,n);r!==void 0&&_h(t,n,r)}),r!==void 0&&_h(t,`transform`,B_(n,{}))},C=(e=!0)=>{e&&S(),clearTimeout(c),d=void 0,f&&(f.onfinish=f.oncancel=null,f.cancel(),f=p=void 0,F.isScrolling=!1,r1(F,!1))},w=t=>{let s={};r={},a=[];for(let e of n){let{name:n}=e;s[n]=e,F_.has(n)||(a.push(n),o.add(n),Z1(e)&&(r[n]=e.sampleAt(t)))}return i=P_.filter(n=>{let i=s[n];if(i&&!Z1(i))return!0;let a=r[n]=i?i.sampleAt(t):$1(e,n);return a!==void 0&&!z_(n,a)}),s},T=()=>{let e=i.length?{transform:[]}:{};for(let t of a)e[t]=[];return e},E=(e,n)=>{let r=yh(t,e,n);return r.oncancel=()=>f===r&&P(),f||r1(F,!0),f=r},D=(e,t)=>{let n={},o,s=[],c=i.concat(a),l={};for(let r of c){let i=e[r];if(!i||Z1(i))continue;let a=r0(i,t);if(!a)return;n[r]=a;let{curve:o}=i.options;o&&!(l[o]?.[1]>=a[1])&&(l[o]=a)}for(let t in n){let r=n[t],i=l[e[t].options.curve];if(i&&(r[1]=i[1],r[7]=i[7]),o&&(Math.abs(r[0]-o[0])>1||Math.abs(r[1]-o[1])>1||r[2]!==o[2]||r[3]!==o[3]||r[4]!==o[4]))return;o||=r;for(let e of r[5])s.includes(e)||s.push(e)}if(!o)return null;s.sort(q1);let u=[],d=T();for(let e=0;e<s.length;e++){let t={},i;for(let a of c){let o=n[a],c=r[a];if(o){let t=o[5],n=o[6],r=t.indexOf(s[e]),a=r>=0;a||(r=t.findIndex(t=>t>s[e])-1),c=n[r];let l=c!==n[r+1];if(!a&&l)return;if(a&&l&&e<s.length-1&&t[r+1]===s[e+1]){let e=o[7][r];if(i&&i!==e)return;i=e}}d[a]?d[a].push(c):t[a]=c}d.transform?.push(e0(t)),e<s.length-1&&u.push(i||`linear`)}return[o[0],o[1],o[2],o[3],o[4],s,d,u]},O=(e,t)=>{let o=1/0,s=[],c=[];for(let e of n){if(e.speed<0)return;Z1(e)||(c.push(e),o=Math.min(o,Q1(e)))}if(!(o<1/0))return;let l=o-t,u=Math.max(H1,l/V1);for(let e=t;e<o;e+=u)s.push(e);s.push(o);for(let e of c){let{startTime:n,speed:r,resolvedDuration:i,options:a}=e,{delay:c,repeat:l,repeatType:u}=a;if(!l||u!==`loop`)continue;let d=n+c/r,f=i/r;for(let e=d+f*Math.ceil((t-d)/f);e<o;e+=f)e>t&&s.push(e,e+.01)}s.sort(q1);let d=(t,n)=>{let i=e[t];return i&&!Z1(i)?i.sampleAt(n):r[t]},f=T();for(let e of s){let t={};for(let n of i)t[n]=d(n,e);f.transform?.push(e0(t));for(let t of a)f[t].push(d(t,e))}return[t,l,1,`normal`,1,s.map(e=>(e-t)/l),f]},k=e=>{s.clear();for(let t of n)s.set(t,[t.at(e),t.speed,Z1(t)]);let t=w(e),r=D(t);if(r===void 0&&(r=O(t,e)),C(!1),r===null)return S(),!0;if(!r)return;let[i,a,o,c,f,p,g,_]=r,v=0;if(o===1&&f>0){let t=Object.values(g),r=e=>t.map(t=>t[e])+``,o=0,s=p.length-1;for(;o<s&&r(o+1)===r(o);)o++;for(;s>o&&r(s-1)===r(s);)s--;if(o<s){let t=p[o],r=p[s]-t;i+=t*a/f,v=(1-p[s])*a,a*=r,p=p.slice(o,s+1).map(e=>(e-t)/r);for(let e in g)g[e]=g[e].slice(o,s+1);_&&=_.slice(o,s);let c=Math.floor((i-a0)/a0)*a0-e;if(c>0)return n.forEach(e=>e.sync()),u(d=c),!0}}let y=null,b=!1;for(let e in g){let t=g[e];t.some(e=>e!==t[0])?(y||={})[e]=t:b=!0}b&&S(),y&&p.length>2&&(y.offset=p,_?.some(e=>e!==`linear`)&&(y.easing=_)),m=i-e,h=a*o+v;let x=E(y,{duration:a,iterations:o,direction:c,endDelay:v,easing:p.length>2?`linear`:_?.[0]||`linear`,fill:`both`});return f!==1&&(x.playbackRate=f),x.startTime=hh.now()+m,o<1/0&&(x.onfinish=l),!0},A=e=>{s.clear();let t=D(w(hh.now()),!0);if(C(!1),!t)return t===null?S():P(!0);let n=t[6];n.offset=t[5],n.easing=t[7];let r=E(n,{duration:1e3,fill:`both`});r.timeline=e.timeline,e.onAttach?e.onAttach(r):r.play(),p=r,F.isScrolling=!0,L1(F)},j=()=>!n.size&&(v=!0,L1(F),Y1(t)===F&&e1.delete(t),F.isJS||C(),!0),M=()=>{let t=hh.now();if(F.isJS||(F.isFinishing=!0,n.forEach(n=>{if(n.state!==`running`||n.scrollTimeline)return;let{speed:i}=n;(i>0?Q1(n)<=t+1:i<0&&n.at(t)<=1)&&(n.complete(),r[n.name]=$1(e,n.name),s.has(n)||(g=!0))}),F.isFinishing=!1),_=!1,v||(n.forEach(e=>X1(e)&&n.delete(e)),j()))return;let i=!1;for(let e of n){let{scrollTimeline:t}=e;if(!e.canAccelerate||i!==!1&&t!==i)return P(!0);i=t}if(!i&&F1(F))return P(!0);F.isJS&&(F.isJS=!1,g=!0);let a=g,o=y;if(g=y=!1,i)return A(i);if(a||!B1.retime?.(n,s,f,d,m,h,u,t,o)){if(o){if(t-b<U1)return P();b=t}if(!k(t))return P(!0)}else if(d!==void 0&&!o)return;n.forEach(e=>Z1(e)&&e.sync())},N=(e,t)=>{v||(g||=e,y||=!!t,_||(_=!0,fh.isProcessing?ng.render(M,!1,!0):o0(M)))},P=e=>{if(!(F.isJS||v))return n.forEach(t=>{t.isAccelerated()&&t.sync(),e||(t.canAccelerate=!1)}),F.isJS=!0,s.clear(),C(),n.forEach(e=>X1(e)||e.parent.js?.start()),n.forEach(e=>e.scrollTimeline&&e.observe()),!0},F={tracks:n,isJS:!1,isFinishing:!1,schedule:N,demote:P,scrollTime(e){let t=!F.isJS&&p?.effect?.getComputedTiming().progress;return typeof t==`number`?t*e.iterationDuration*1e3:void 0},release(e){X1(e)&&n.delete(e),j()||N(!0)},check(){if(!F.isJS){for(let t in r)if($1(e,t)!==r[t]&&!x(t))return N(!0,!0)}}};return e1.set(t,F),F}var l0=class extends k_{constructor(e,t,n,r,i){super(),this.parent=e,this.options=t,this.value=n,this.plan=r,this.onDone=i,this.name=t.name,this.calculatedDuration=this.resolvedDuration=this.totalDuration=0,this.stop=()=>p0(this)}update(e){this.value.set(e),this.plan.transition.onUpdate?.(e)}init(){this.resolver=void 0,this.isStopped||(this.isReady=!0,this.isTransform&&(this.canAccelerate=n0(this.options)),C_(this),this.parent.onTrackReady(this),this.isTransform&&this.parent.state===`running`&&u0(this))}at(e){return(this.scrollTimeline&&this.group?.scrollTime(this))??C0(this.parent,this,g0(this.parent,e))}sampleAt(e,t){return this.sampleTime(this.at(e),t)}sampleTime(e,t,n){this.generator||C_(this);let{options:r,totalDuration:i}=this;return e-=r.delay||0,!n&&e>=i&&r.type!==Xh?bh(r.keyframes,r,t?void 0:r.finalKeyframe):w_(this,Math.max(e,0),e<0).value}isAccelerated(){let{group:e}=this;return e&&!e.isJS&&this.canAccelerate&&!this.isDone&&e.tracks.has(this)}demote(){let{parent:e}=this;this.native&&(T0(e,this),this.generator||C_(this),e.state===`running`&&e.driver?.start())}schedule(){let{parent:e,pooled:t}=this;if(!(this.native||this.isDone||this.isStopped||e.isStopped||e.isCancelled||e.unfollow||!t))try{let n=v0(this,...t);n.playbackRate=e.playbackSpeed,y0(e,n)}catch{}}sync(){let e=hh.now(),t=this.sampleAt(e,!0);this.value.setWithVelocity(this.parent.holdTime===null?this.sampleAt(e-10,!0):t,t,10)}get grouped(){return this.parent}liveValue(){return this.native&&!this.isDone||this.isAccelerated()?this.sampleAt(hh.now()):void 0}get state(){return this.isDone?`finished`:this.isStopped?`idle`:this.parent.state}get startTime(){return this.parent.startTime}get speed(){return this.parent.playbackSpeed}set speed(e){this.parent.speed=e}complete(){this.isDone||(this.update(this.options.type===Xh?this.sampleAt(hh.now()):f0(this)),d0(this))}};function u0(e){b0(e.parent,hh.now());let t=e.group=s0(e);t.isJS||t.schedule(!1)}function d0(e){let{parent:t,group:n}=e;e.isDone||t.numDone++,e.isDone=!0,e.notifyFinished(),e.onDone(),e.pooled&&L1(e),e.plan.transition.onComplete?.(),n&&!n.isFinishing&&n.release(e),(e.native||n)&&E0(t)}function f0(e){let{options:t}=e;return bh(t.keyframes,t,t.finalKeyframe,e.parent.playbackSpeed)}function p0(e){e.isStopped||(e.parent.state===`idle`||e.options.onStop?.(),e.isStopped=!0,e.resolver?.cancel(),A0(e),F0(e.parent,e))}var m0={},h0=class extends k_{constructor(e){super(),this.state=`idle`,this.playbackSpeed=1,this.tracks=[],this.startTime=this.holdTime=null,this.calculatedDuration=this.totalDuration=this.currentTime=this.numPending=this.numDone=this.numOut=0,this.options={driver:e},this.stop=()=>this.stopAnimation()}updateTime(e){this.currentTime=this.holdTime??Math.round(e-this.startTime)*this.playbackSpeed}add(e,t,n,r){let i=new l0(this,e,t,n,r);return this.tracks.push(i),this.numPending++,i}onTrackReady(e,t=e){O_(t,e.options),this.numPending--,this.js?.start();let{calculatedDuration:n,totalDuration:r,options:i}=e;n>this.calculatedDuration&&(this.calculatedDuration=n);let a=r+(i.delay||0);a>this.totalDuration&&(this.totalDuration=a)}start(){D0(this),this.options.autoplay===!1?O0(this):k0(this,!1,!0),x0(this,e=>y0(this,e))}pool(e,t,n){if(e.name===`transform`&&!n[0].pseudoElement&&(e.pooled=[t,n],F1(e)))return e.init();let r=v0(e,t,n),{duration:i,iterations:a}=n[0];e.calculatedDuration=e.resolvedDuration=i,e.totalDuration=i*a,e.isReady=!0,e.resolver=void 0,this.onTrackReady(e),y0(this,r)}get js(){return this.isOffloaded?this.driver:void 0}tick(e){if(this.startTime===null)return;b0(this,e);let{playbackSpeed:t,holdTime:n,totalDuration:r,tracks:i}=this;t&&(this.startTime=Math.min(this.startTime,t>0?e:e-r/t)),this.updateTime(e);let a=this.currentTime,o=t>=0,s=n===null,c=this.state===`finished`&&s,l=this.state===`running`&&s,u=w0(this),d=this.numPending,f=0,p=!1;for(let e=0;e<i.length;e++){let t=i[e];if(t.isDone||t.isStopped||!t.isReady)continue;let{options:n}=t,r=n.delay||0,s=t.totalDuration,m=C0(this,t,a,u)-(o?r:-r),h=o?m<0:m>s,g=c?s:Math.max(m,0);if(p||(p=!0,this.currentTime=g),t.native||!c&&!this.isCancelling&&t.isAccelerated()){d++,f++;continue}if(h&&!c&&t.value.get?.()===n.keyframes[0]&&!t.plan.transition.onUpdate&&!t.value.passiveEffect){d++;continue}let _=w_(t,g,h),{value:v}=_,y=!h&&(o?t.calculatedDuration<1/0?g>=s:_.done:g<=0),b=c||l&&y;b&&n.type!==Xh&&(v=f0(t)),t.update(v),b?d0(t):d++}this.numOut&&=(this.tracks=i.filter(e=>!e.isStopped),0),this.isOffloaded=d>0&&d===f,!d&&(l||c)&&this.finish()}finish(){N0(this,`finished`),E0(this)}stopAnimation(){for(let e of this.tracks)e.isStopped||P0(this,e);this.isStopped=!0,j0(this),this.state!==`idle`&&(N0(this),_0(this,`onStop`)),M0(this)}};function g0(e,t){return e.holdTime??Math.round((t-e.startTime)*e.playbackSpeed*1e4)/1e4}function _0(e,t){for(let n of e.tracks)n.isStopped||n.options[t]?.()}function v0(e,t,[n,r]){let{name:i,keyframes:a,times:o,delay:s}=e.options,c={[i]:a};o&&(c.offset=o),r&&(c.easing=r);let l=vh(t,c,{...n,delay:s});return R0(e.native=l,e),l}function y0(e,t){if(e.isCancelled)return t.cancel();e.startTime!==null&&(e.state===`paused`?(t.pause(),t.currentTime=e.holdTime??0):(t.startTime=b0(e,hh.now()),e.holdTime===null||(t.currentTime=e.holdTime)))}function b0(e,t){return e.startTime===e.pendingStartTime&&(e.startTime=E_(e.startTime,t)),e.pendingStartTime=void 0,e.startTime}function x0(e,t,n){for(let r of e.tracks){let{native:e}=r;e&&!r.isStopped&&(n||!r.isScrolling)&&t(e,r)}}var S0=(e,t)=>e.sampleTime(e.at(t),!1,!0);function C0(e,{calculatedDuration:t,options:n},r,i=w0(e)){return i?r*(t+(n.delay||0))/i:r}function w0(e){return e.unfollow&&Hm(e.iterationDuration)}function T0(e,t){let n=t.native,r=t.options.pseudoElement;if(t.native=void 0,R0(n),!t.isDone&&e.startTime!==null){let n=hh.now(),i=e.playbackSpeed,a=e.state===`running`&&i?10:0,o=S0(t,n);r||L0(t,o),t.value.setWithVelocity(S0(t,n-a*Math.sign(i)),o,a/Math.abs(i||1))}r||n.cancel()}function E0(e){e.numDone<e.tracks.length-e.numOut||(e.startTime!==null&&(e.currentTime=e.playbackSpeed<0?0:e.totalDuration,N0(e,`finished`)),e.isInterrupted||e.notifyFinished())}function D0(e){let{driver:t=ig,startTime:n}=e.options;e.driver||=t(t=>{e.tick(t),e.isOffloaded&&e.driver?.stop()}),_0(e,`onPlay`);let r=e.driver.now();e.state===`finished`?(e.updateFinished(),e.startTime=r+(e.playbackSpeed<0?e.calculatedDuration:0)):e.holdTime===null?e.startTime||=n??(e.pendingStartTime=r):e.startTime=r-e.holdTime/(e.playbackSpeed||1),e.holdTime=null,e.state=`running`,e.driver.start()}function O0(e){e.state=`paused`,e.updateTime(hh.now()),e.holdTime=e.currentTime}function k0(e,t,n){for(let r of e.tracks){let{group:e}=r;!r.isTransform||!r.isReady||r.isStopped||r.isDone||r.scrollTimeline||(n?u0(r):e&&!e.isJS&&e.schedule(!1,t))}}function A0(e){let{value:t}=e;t.animation===e&&(t.animation=void 0)}function j0(e){e.tracks.forEach(A0)}function M0(e){for(let t of e.tracks)t.group?.release(t)}function N0(e,t=`idle`){e.state=t,e.driver?.stop(),e.driver=void 0,e.startTime=e.holdTime=null}function P0(e,t){if(t.pooled&&L1(t),t.native)T0(e,t);else if(t.isAccelerated())t.sync();else{let n=hh.now();t.isReady&&!t.isDone&&e.startTime!==null&&t.value.updatedAt!==n&&(t.value.updatedAt=n,t.update(S0(t,n)))}}function F0(e,t){P0(e,t),t.group?.release(t),t.isReady||e.numPending--,t.isDone&&(t.isDone=!1,e.numDone--),e.isInterrupted=!0,e.numOut++,e.numOut===e.tracks.length&&N0(e)}function I0(){let e=this.track,t=f0(e);R0(this),e.options.pseudoElement||(e.update(t),L0(e,t),this.cancel()),d0(e)}var L0=(e,t)=>{let n=e.value.owner.current;n&&_h(n,e.name,t)};function R0(e,t){let n=e.track;n?.pooled&&r1(n,!1),t?.pooled&&r1(t,!0),e.track=t,e.onfinish=t?I0:null}var z0=Q_(()=>window.ScrollTimeline!==void 0,`scrollTimeline`),B0=e=>e*180/Math.PI,V0=e=>U0(B0(Math.atan2(e[1],e[0]))),H0={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scaleZ:()=>1,scale:e=>(Math.abs(e[0])+Math.abs(e[3]))/2,rotate:V0,rotateZ:V0,skewX:e=>B0(Math.atan(e[1])),skewY:e=>B0(Math.atan(e[2])),skew:e=>(Math.abs(e[1])+Math.abs(e[2]))/2},U0=e=>(e%=360,e<0&&(e+=360),e),W0=V0,G0=e=>Math.hypot(e[0],e[1]),K0=e=>Math.hypot(e[4],e[5]),q0={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:G0,scaleY:K0,scaleZ:e=>Math.hypot(e[8],e[9],e[10]),scale:e=>(G0(e)+K0(e))/2,rotateX:e=>U0(B0(Math.atan2(e[6],e[5]))),rotateY:e=>U0(B0(Math.atan2(-e[2],e[0]))),rotateZ:W0,rotate:W0,skewX:e=>B0(Math.atan(e[4])),skewY:e=>B0(Math.atan(e[1])),skew:e=>(Math.abs(e[1])+Math.abs(e[4]))/2};function J0(e){return+!!e.includes(`scale`)}function Y0(e,t){if(!e||e===`none`)return J0(t);let n=e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);if(!n)return J0(t);let r=(n[1]?q0:H0)[t],i=n[2].split(`,`).map(e=>parseFloat(e));return typeof r==`function`?r(i):i[r]}var X0=!1,Z0,Q0;function $0(e){X0=!0;try{e()}finally{X0=!1,Z0=Q0=void 0}}var ev=(e,t)=>(X0&&e===Z0||(Z0=e,Q0=getComputedStyle(e).transform||`none`),Y0(Q0,t)),tv=new Set([`brightness`,`contrast`,`saturate`,`opacity`]);function nv(e){let[t,n]=e.slice(0,-1).split(`(`);if(t===`drop-shadow`)return e;let[r]=n.match(mg)||[];if(!r)return e;let i=n.replace(r,``),a=+!!tv.has(t);return r!==n&&(a*=100),t+`(`+a+i+`)`}var rv=/\b([a-z-]*)\(.*?\)/gu,iv=Object.assign({},Jg,{getAnimatableNone:e=>{let t=e.match(rv);return t?t.map(nv).join(` `):e}}),av=Object.assign({},Jg,{getAnimatableNone:e=>{let t=Jg.parse(e);return Jg.createTransformer(e)(t.map(e=>typeof e==`number`?0:typeof e==`object`?{...e,alpha:1}:e))}}),ov,sv,cv;function lv(e,t){return e===ov&&t===sv||(cv=(e===`filter`||e===`WebkitFilter`?iv:e===`mask`||e===`WebkitMask`?av:Jg).getAnimatableNone(t),ov=e,sv=t),cv}function uv(e){for(let t=1;t<e.length;t++)e[t]??(e[t]=e[t-1])}var dv=e=>e===dg||e===X,fv=new Set([`x`,`y`,`z`]),pv=P_.filter(e=>!fv.has(e));function mv(e){let t=[];return pv.forEach(n=>{let r=e.getValue(n);if(r!==void 0){let e=r.get(),i=J0(n);if(e===i)return;t.push([n,e]),r.set(i)}}),t}var hv=new Set([`bottom`,`right`]);function gv(e,t,n,r,i,a){let o=parseFloat(e);if(!isNaN(o))return o;let{min:s,max:c}=t()[n],l=c-s;return a===`border-box`?l:l-parseFloat(r)-parseFloat(i)}var _v=({transform:e})=>Y0(e,`x`),vv=({transform:e})=>Y0(e,`y`),yv={width:({width:e,paddingLeft:t=`0`,paddingRight:n=`0`,boxSizing:r},i)=>gv(e,i,`x`,t,n,r),height:({height:e,paddingTop:t=`0`,paddingBottom:n=`0`,boxSizing:r},i)=>gv(e,i,`y`,t,n,r),top:({top:e})=>parseFloat(e),left:({left:e})=>parseFloat(e),bottom:({top:e},t)=>{let{y:n}=t();return parseFloat(e)+(n.max-n.min)},right:({left:e},t)=>{let{x:n}=t();return parseFloat(e)+(n.max-n.min)},x:_v,y:vv,translateX:_v,translateY:vv},bv=new Set,xv=!1,Sv=!1,Cv=!1;function wv(){if(Sv){let e=[],t=new Set,n=new Set;bv.forEach(r=>{r.needsMeasurement&&(e.push(r),t.add(r.element),hv.has(r.name)&&n.add(r.element))});let r=new Map;n.forEach(e=>{let t=mv(e);t.length&&(r.set(e,t),e.render())}),e.forEach(e=>e.measureInitialState()),t.forEach(e=>{e.render();let t=r.get(e);t&&t.forEach(([t,n])=>{e.getValue(t)?.set(n)})}),e.forEach(e=>e.measureEndState()),e.forEach(e=>{e.suspendedScrollY!==void 0&&window.scrollTo(0,e.suspendedScrollY)})}Sv=!1,xv=!1,bv.forEach(e=>e.complete(Cv)),bv.clear()}function Tv(){$0(()=>bv.forEach(e=>{e.readKeyframes(),e.needsMeasurement&&(Sv=!0)}))}function Ev(){Cv=!0,Tv(),wv(),Cv=!1}function Dv(e,t,n){if(typeof e==`string`){if(Pm(e)||Im(e))return parseFloat(e);if(!Jg.test(e)&&Jg.test(n))return lv(t,n)}return e??void 0}function Ov(e,t,n,r){e.setCurrent(t),r&&n?.latestValues&&(n.latestValues[r]=t)}var kv=class{constructor(e,t,n,r,i,a=!1){this.state=`pending`,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=n,this.motionValue=r,this.element=i,this.isAsync=a}scheduleResolve(){this.state=`scheduled`,this.isAsync?(bv.add(this),xv||(xv=!0,ng.read(Tv),ng.resolveKeyframes(wv))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:n,motionValue:r}=this;if(e[0]===null){let i=r?.get(),a=e[e.length-1];if(i!==void 0)e[0]=i;else if(n&&t){let r=Dv(n.readValue(t,a),t,a);r!==void 0&&(e[0]=r)}if(e[0]===void 0&&(e[0]=a),r&&i===void 0){let i=e[0];e.some(e=>e!==null&&e!==i)?Ov(r,i,n,t):r.set(i)}}uv(e)}measureInitialState(){}measureEndState(){}complete(e=!1){this.state=`complete`,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),bv.delete(this)}cancel(){this.state===`scheduled`&&(bv.delete(this),this.state=`pending`)}resume(){this.state===`pending`&&this.scheduleResolve()}};function Av(e,t){e.numPending&&Ev();let n=t.timeline&&z0(),r=!1;for(let i of e.tracks){let{options:e}=i;if(i.isStopped)continue;n&&i.schedule();let{native:a}=i;i.plan.base.allowFlatten&&(a?a.effect?.updateTiming({easing:`linear`}):(e.type=`keyframes`,e.ease=`linear`,e.duration=i.plan.base.duration,i.isReady&&C_(i))),a&&n&&(R0(a),a.timeline=t.timeline,i.isScrolling=!0,t.onAttach?.(a)),i.isTransform&&(n&&i.canAccelerate?i.scrollTimeline=t:i.observe(),i.group?.schedule(!0)),!i.isScrolling&&!i.scrollTimeline&&(r=!0)}return r&&e.follow(t),()=>e.unfollow?.()}var jv=()=>{m0.attach=Av},Mv=(e,t,n,r,i,a,o,s,c)=>{let l,u=0,d;for(let r of e){d=r;let e=t.get(r);if(!e)return!1;let[i,a,o]=e,c=r.at(s),f=Z1(r);if(o){if(f&&(c===i||!n))continue;return!1}let p=(c-i)/a,m=f?0:r.speed/a;if(l===void 0)l=p,u=m;else if(Math.abs(p-l)>1||m!==u)return!1}if(r!==void 0){if(l===void 0||c&&u)return!1;if(o(),u<0)o(d.at(s)/-d.speed+16);else if(u){let e=(r-l)/u;if(e<1)return!1;o(e)}return!0}if(l===void 0||!n)return!0;let f=l-i;return f<0&&(c||i<=0)||f>=a?!1:(u?n.updatePlaybackRate&&n.playState===`running`&&Math.abs(Number(n.currentTime)-f)<20?n.playbackRate!==u&&n.updatePlaybackRate(u):(n.playbackRate!==u&&(n.playbackRate=u),n.startTime=s-f/u):(n.startTime=null,n.currentTime=f),!0)};function Nv(e){for(let t of e.tracks)t.isDone&&(t.isDone=!1,e.numDone--,t.updateFinished())}function Pv(e,t,n){Nv(e),e.state===`finished`&&e.updateFinished(),e.currentTime=t;let{driver:r,playbackSpeed:i}=e;r?(e.startTime===null||e.holdTime!==null||!i?e.holdTime=t:e.startTime=r.now()-t/i,r.start(!1)):(e.startTime=0,e.state=`paused`,e.holdTime=t,e.tick(t)),x0(e,(n,r)=>{R0(n,r),n.currentTime=t,e.holdTime===null&&n.play()}),n&&k0(e,!0)}var Fv={get duration(){return this.numPending&&Ev(),Um(this.calculatedDuration)},get iterationDuration(){this.numPending&&Ev();let e=0;for(let{calculatedDuration:t,options:n}of this.tracks)e=Math.max(e,t+(n.delay||0));return Um(e)},play(){this.isStopped||(this.state===`finished`&&Nv(this),this.isCancelled=!1,D0(this),x0(this,(e,t)=>{R0(e,t),e.play()}),k0(this,!1,!0))},pause(){O0(this),x0(this,e=>y0(this,e)),k0(this)},complete(){this.state!==`running`&&this.play(),this.state=`finished`,this.holdTime=null,this.js?.start(),x0(this,e=>e.finish())},cancel(){this.isCancelling=this.isCancelled=!0,this.holdTime=null,this.startTime=0,this.tick(0),N0(this),_0(this,`onCancel`),j0(this),this.isCancelling=!1,x0(this,e=>{R0(e),e.cancel()},!0),M0(this)},get time(){return this.isOffloaded&&this.tick(hh.now()),Um(this.currentTime)},set time(e){Pv(this,Hm(e),!0)},get speed(){return this.playbackSpeed},set speed(e){let t=this.playbackSpeed!==e&&this.driver;t&&this.updateTime(hh.now()),this.playbackSpeed=e,t&&Pv(this,this.currentTime),x0(this,t=>t.playbackRate=e),k0(this)},attachTimeline(e){return m0.attach(this,e)},follow(e){this.unfollow||=(this.driver?.stop(),e.observe(this))}},Iv={observe(){let e=this.scrollTimeline;this.scrollTimeline=void 0,this.canAccelerate=!1,e&&this.parent.follow(e)},get duration(){return this.isReady||Ev(),Um(this.calculatedDuration)},get iterationDuration(){return this.duration+Um(this.options.delay||0)},get time(){return this.parent.time},set time(e){this.parent.time=e},play(){this.parent.play()},pause(){this.parent.pause()},cancel(){this.parent.cancel()},attachTimeline(e){return this.parent.attachTimeline(e)}},Lv=(e,t)=>{let n=Object.getOwnPropertyDescriptors(t);for(let e in n)n[e].enumerable=!1;Object.defineProperties(e,n)},Rv,zv=()=>{Rv||(Rv=!0,Lv(h0.prototype,Fv),Lv(l0.prototype,Iv),B1.retime=Mv)};function Bv(e,t){if(e)return typeof e==`function`?$_()?xh(e,t):`ease-out`:ch(e)?V_(e):Array.isArray(e)?e.map(e=>Bv(e,t)||H_.easeOut):H_[e]}function Vv(e){return typeof e==`function`&&`applyToOptions`in e}var Hv=30,Uv=e=>!isNaN(parseFloat(e)),Wv={current:void 0},Gv=class{constructor(e,t={}){this.canTrackVelocity=null,this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=hh.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=Uv(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on(`change`,e)}on(e,t){var n;return e===`change`?(this.addChangeSubscriber(t),()=>this.removeChangeSubscriber(t)):((n=this.events||={})[e]||(n[e]=new Vm)).add(t)}addChangeSubscriber(e){var t;if(!this.events?.change&&!this.changeSubscriber)this.changeSubscriber=e;else{let n=(t=this.events||={}).change||(t.change=new Vm);this.changeSubscriber&&=(n.add(this.changeSubscriber),void 0),n.add(e)}}removeChangeSubscriber(e){this.changeSubscriber===e?this.changeSubscriber=void 0:this.events?.change?.remove(e),this.stopIfUnobserved()}stopIfUnobserved(){ng.read(()=>{!this.changeSubscriber&&!this.events?.change?.getSize()&&this.stop()})}clearListeners(){this.changeSubscriber=void 0;for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.boundUpdateAndNotify||=e=>this.updateAndNotify(e)):this.updateAndNotify(e)}setWithVelocity(e,t,n){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-n}jump(e,t=!0){t&&(this.updatedAt=hh.now(),this.stop()),this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,this.stopPassiveEffect?.()}dirty(){let{current:e,changeSubscriber:t}=this;t?t(e):this.events?.change?.notify(e)}addDependent(e){(this.dependents||=new Set).add(e)}removeDependent(e){this.dependents?.delete(e)}updateAndNotify(e){let t=hh.now(),n=this.prev=this.current;if(this.updatedAt!==t&&(this.prevFrameValue=n,this.prevUpdatedAt=this.updatedAt),this.current=e,this.updatedAt=t,this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=Uv(e)),e!==n&&(this.dirty(),this.dependents))for(let e of this.dependents)e.dirty()}get(){Wv.current?.push(this);let e=this.animation?.liveValue?.();return e===void 0?this.current:e}getCurrent(){return this.current}getPrevious(){return this.prev}getVelocity(){let e=hh.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>Hv)return 0;let t=Math.min(this.updatedAt-this.prevUpdatedAt,Hv),{current:n,prevFrameValue:r}=this;return Wm(typeof n==`number`&&typeof r==`number`?n-r:parseFloat(n)-parseFloat(r),t)}start(e){return new Promise(t=>this.run(e,t))}run(e,t){this.stop(),this.hasAnimated=!0;let n=!1,r;r=e(()=>{n=!0,this.events?.animationComplete?.notify(),this.animation===r&&(this.animation=void 0),t?.()}),n||(this.animation=r),this.events?.animationStart?.notify()}stop(){this.animation&&(this.animation.stop(),this.events?.animationCancel?.notify()),this.animation=void 0}isAnimating(){return!!this.animation}destroy(){this.dependents?.clear(),this.events?.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect?.()}};function Kv(e,t){return new Gv(e,t)}var qv=(e,t)=>t!==`zIndex`&&!!(typeof e==`number`||Array.isArray(e)||typeof e==`string`&&(Jg.test(e)||e===`0`)&&!e.startsWith(`url(`));function Jv(e){let t=e[0];if(e.length===1)return!0;for(let n=0;n<e.length;n++)if(e[n]!==t)return!0}function Yv(e,t,n,r){let i=e[0];if(i===null)return!1;if(t===`display`||t===`visibility`)return!0;let a=e[e.length-1],o=qv(i,t),s=qv(a,t);return!o||!s?!1:Jv(e)||(n===`spring`||Vv(n))&&r}var Xv={type:`spring`,stiffness:500,damping:25,restSpeed:10},Zv=e=>({type:`spring`,stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10}),Qv={type:`keyframes`,duration:.8},$v={type:`keyframes`,ease:[.25,.1,.35,1],duration:.3},ey=(e,{keyframes:t})=>t.length>2?Qv:F_.has(e)?e.startsWith(`scale`)?Zv(t[1]):Xv:$v;function ty(e,t){if(e?.inherit&&t){let{inherit:n,...r}=e;return{...t,...r}}return e}function ny(e,t){let n=e?.[t]??e?.default??e;return n===e?n:ty(n,e)}var ry=new Set([`when`,`delay`,`delayChildren`,`staggerChildren`,`staggerDirection`,`repeat`,`repeatType`,`repeatDelay`,`from`,`elapsed`,`out`,`mixer`]);function iy(e){for(let t in e)if(!ry.has(t))return!0;return!1}function ay(e){e.duration=0,e.type=`keyframes`}function oy(e){e.autoplay??=!0,e.delay??=0,e.type??=`keyframes`,e.repeat??=0,e.repeatDelay??=0,e.repeatType??=`loop`}function sy(e,t){if(e===t)return!0;let n=0;for(let r in e){if(r!==`delay`&&r!==`times`&&!cy(e[r],t[r]))return!1;n++}for(let e in t)n--;return n===0}var cy=(e,t)=>e===t||Array.isArray(e)&&Array.isArray(t)&&e.length===t.length&&e.every((e,n)=>e===t[n]);function ly(e,t,n,r){let i={ease:`easeOut`,...t,name:e,element:r,hasOnUpdate:!!t.onUpdate};i.onUpdate=i.onComplete=i.velocity=void 0,iy(t)||Object.assign(i,ey(e,{keyframes:n})),i.duration&&=Hm(i.duration),i.repeatDelay&&=Hm(i.repeatDelay);let a=i.type===!1||i.duration===0&&!i.repeatDelay,o=!!(Nm.instantAnimations||Nm.skipAnimations||r?.shouldSkipAnimations||t.skipAnimations);return(a||o)&&ay(i),i.allowFlatten=!t.type&&!t.ease,oy(i),{transition:t,base:i,isInstant:a,isSkipped:o,isLong:n.length>2,target:n[1]}}function uy(e){if(!(`ease`in e)){let{ease:t}=e.base;e.ease=oh(t)?t:dh(t)}return e.ease}function dy(e,t,n,r,i){let a=e.plans||={},o=a[t];return o&&sy(o.transition,n)&&o.isLong===r.length>2&&(o.target===r[1]||o.target!==0&&r[1]!==0)&&o.base.element?.shouldSkipAnimations===i?.shouldSkipAnimations||(o=a[t]=ly(t,n,r,i)),o}function fy(e,t){let{type:n,repeat:r=0,repeatType:i,pseudoElement:a}=e,{duration:o=300}=e;if(Vv(n))$_()&&({duration:o,ease:t}=n.applyToOptions({...e}));else if(n!==b_)return!1;let s=Bv(t===`anticipate`||t===`backInOut`||t===`circInOut`?dh(t):t,o),c=Array.isArray(s);return[{duration:o,easing:c?`linear`:s,fill:`both`,iterations:r+1,direction:i===`reverse`?`alternate`:`normal`,pseudoElement:a},c?s:void 0]}function py(e,t){let n=[...e];if(n[0]===null){let e=t.get();n[0]=e??n[n.length-1],e===void 0&&t.set(n[0])}return uv(n),n}function my(e,t){let{keyframes:n}=e,r=Math.abs(parseFloat(n[1])-parseFloat(n[0]))||100,i=[e.stiffness,e.damping,e.mass,e.duration,e.bounce,e.visualDuration,e.restDelta,e.restSpeed]+``,a=i+r;if(!t[a]){let n=wh(e,r,Yh);t[a]={ease:n.ease,duration:Hm(n.duration),type:b_,curve:i}}Object.assign(e,t[a])}function hy(e,t,n,r,i){let{options:a}=e,o=(r,o)=>{let{name:s,type:c,velocity:l,delay:u}=a,d=Yv(r,s,c,l);if(d||((Nm.instantAnimations||!u)&&e.update(bh(r,a,o)),r[0]=r[r.length-1],ay(a),a.repeat=0),a.finalKeyframe=o,a.keyframes=r,i&&d&&my(a,i),d&&!e.isTransform&&X_(a)){S_(a);let{plan:r}=e,i=a.type===b_?r.waapi??=fy(a,r.base.ease):fy(a,r.base.ease);if(e.isStopped||t.isStopped)return;if(i)try{return t.pool(e,n.owner.current,i)}catch{}}e.init()},s=r&&(r.KeyframeResolver||kv);if(s){let t=new s(a.keyframes,o,a.name,n,r);e.resolver=t,t.scheduleResolve()}else o(py(a.keyframes,n))}var gy=(e,t,n,r,i,a,o,s)=>c=>{let l=ny(i,t)||{},u=Array.isArray(r)?r:[null,r],d=dy(e,t,l,u,a),{base:f}=d,p=d.isSkipped?0:-((i.elapsed||0)-Hm(l.delay||i.delay||0));if(f.from!==void 0&&(u[0]=f.from),(d.isSkipped||d.isInstant&&!p)&&!s&&n.get()!==void 0){let e=bh(u,l);if(e!==void 0){ng.update(()=>{n.set(e),l.onUpdate?.(e),c(),l.onComplete?.()});return}}let m=`velocity`in l?l.velocity:n.getVelocity(),h=t0(t,n,o),g=e.animation||=new h0(f.driver),_=g.options;f.autoplay===!1&&(_.autoplay=!1),_.startTime??=f.startTime,(s||f.isSync)&&(a=void 0);let v={...f,element:a,ease:h?f.ease:uy(d),keyframes:u,times:l.times,delay:p,velocity:m,motionValue:n},{type:y}=v,b=h&&(y===`spring`||y===Yh)&&!m&&(e.springs||={}),x=g.add(v,n,d,c);return x.isTransform=h,hy(x,g,n,a,b),x},_y=(e,t,n,r={},i,a)=>o=>{let s={},c=gy(s,e,t,n,r,i,!1,a)(o);return s.animation?.start(),c},vy=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function yy(e){let t=vy.exec(e);if(!t)return[,];let[,n,r,i]=t;return[`--${n??r}`,i]}function by(e,t,n=1){let[r,i]=yy(e);if(!r)return;let a=window.getComputedStyle(t).getPropertyValue(r);if(a){let e=a.trim();return Pm(e)?parseFloat(e):e}return sg(i)?by(i,t,n+1):i}var xy=new Set([`width`,`height`,`top`,`left`,`right`,`bottom`,...P_]),Sy=e=>!!(e&&e.getVelocity),Cy={test:e=>e===`auto`,parse:e=>e},wy=e=>t=>t.test(e),Ty=[dg,X,Eg,Tg,Og,Dg,Cy],Ey=e=>Ty.find(wy(e));function Dy(e){return typeof e==`number`?e===0:e===null||e===`none`||e===`0`||Im(e)}var Oy=new Set([`auto`,`none`,`0`]);function ky(e,t,n){let r=0,i;for(;r<e.length&&!i;){let t=e[r];typeof t==`string`&&!Oy.has(t)&&Vg(t)&&(i=e[r]),r++}if(i&&n)for(let r of t)e[r]!==i&&(e[r]=lv(n,i))}var Ay=class extends kv{constructor(e,t,n,r,i){super(e,t,n,r,i,!0)}scheduleResolve(){if(this.canReadNow()&&(this.readKeyframes(),!this.needsMeasurement))return this.complete();super.scheduleResolve()}canReadNow(){let{unresolvedKeyframes:e,element:t,motionValue:n}=this,r=e[0]??n?.get();if(!t?.current||r===void 0)return!1;for(let t=0;t<e.length;t++)if(lg(t?e[t]:r))return!1;return!0}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:n}=this;if(!t?.current)return;super.readKeyframes();for(let n=0;n<e.length;n++){let r=e[n];if(typeof r==`string`&&(r=r.trim(),sg(r))){let i=by(r,t.current);i!==void 0&&(e[n]=i),n===e.length-1&&(this.finalKeyframe=r)}}if(this.resolveNoneKeyframes(),!xy.has(n)||e.length!==2)return;let[r,i]=e;if(typeof r==`number`&&typeof i==`number`)return;let a=Ey(r),o=Ey(i);if(lg(r)!==lg(i)&&yv[n])this.needsMeasurement=!0;else if(a!==o){if(dv(a)&&dv(o))for(let t=0;t<e.length;t++){let n=e[t];typeof n==`string`&&(e[t]=parseFloat(n))}else yv[n]&&(this.needsMeasurement=!0)}}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,n=[];for(let t=0;t<e.length;t++)(e[t]===null||Dy(e[t]))&&n.push(t);n.length&&ky(e,n,t)}measure(){let{element:e,name:t}=this;return yv[t](window.getComputedStyle(e.current),()=>e.measureViewportBox())}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:n}=this;if(!e?.current)return;n===`height`&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=this.measure(),t[0]=this.measuredOrigin;let r=t[t.length-1];r!==void 0&&this.motionValue?.jump(r,!1)}measureEndState(){let{element:e,unresolvedKeyframes:t}=this;if(!e?.current)return;this.motionValue?.jump(this.measuredOrigin,!1);let n=t.length-1,r=t[n];t[n]=this.measure(),r!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=r),this.resolveNoneKeyframes()}};function jy(e,t){let n=e[e.length-1];for(let r=1;r<=t;r++){let i=Bm(0,t,r);e.push(Qg(n,1,i))}}var My=[];function Ny(e){Py(e),My.unshift(e)}function Py(e){jm(My,e)}function Fy(e){return My.find(t=>t.test(e))}function Iy(e,t,n={},r,i){zv();let a=[],{velocity:o,path:s}=n,c=i||{},l=n.reduceMotion??r?.shouldReduceMotion;s?.animateValues&&r&&(t={...t},s.animateValues(e,t,n,0,a));let u=!1,d=r?.current instanceof HTMLElement;if(d)for(let e in t)u||=F_.has(e);for(let i in t){if(i===`transition`||i===`transitionEnd`)continue;let s=t[i];if(s===void 0)continue;let f=e(i),p=f.get();p!==void 0&&!f.isAnimating()&&!Array.isArray(s)&&s===p&&!o?ng.update(()=>f.set(s)):(f.run(gy(c,i,f,s,l&&xy.has(i)?{type:!1}:n,r,u)),f.animation&&a.push(f.animation),d&&!(F_.has(i)||U_.has(i)||i.startsWith(`origin`)||i.startsWith(`transition`))&&z1(r.current,f))}i||c.animation?.start();let{transitionEnd:f}=t;if(f){let t=()=>ng.update(()=>{for(let t in f)e(t).set(f[t])});a.length?Promise.all(a).then(t):t()}return a}function Ly(e,t,n,r,i){return Iy(n=>{let r=e.getValue(n);if(!r){let i=t[n],a=zy(i)??e.readValue(n,i);r=e.getValue(n,a)}return r},t,n,r,i)}var Ry=(e,t,n,r,i,a)=>Ly(e.node(t),n,r,i,a);function zy(e){let t=Array.isArray(e)?e[0]:void 0;return t===null?void 0:t}var By=new WeakMap;function Vy(e){return Fm(e)&&`offsetHeight`in e&&!(`ownerSVGElement`in e)}function Hy(e){return Fm(e)&&`ownerSVGElement`in e}var Uy={};function Wy(e,t,n){if(e==null)return[];if(e instanceof EventTarget)return[e];if(typeof e==`string`){let r=t?t.current:Uy.current?.root||document,i=n?.[e]??r.querySelectorAll(e);return i?Array.from(i):[]}return Array.from(e).filter(e=>e!=null)}var Gy=()=>({min:0,max:0}),Ky=()=>({x:Gy(),y:Gy()}),qy={},Jy=new Map;function Yy(e){let t=Jy.get(e);if(!t){let n={nodes:[],flush:()=>{let{nodes:t}=n;n.nodes=[];for(let e=0;e<t.length;e++)t[e].flush();n.nodes.length&&e(n.flush)}};Jy.set(e,t=n)}return t}var Xy=class{constructor(e=ng.render,t){this.step=e,this.isSync=t,this.current=null,this.latestValues={},this.values=new Map,this.bindings={},this.pending=[],this.numPending=0,this.batch=Yy(e)}set(e,t,n){this.unbind(e);let{latestValues:r,isSync:i,onChange:a}=this,o={render:n,value:t,onChange:void 0};if(this.bindings[e]=o,t){this.values.set(e,t);let s=t.get();s!==void 0&&(r[e]=s,n&&!this.isSilent&&this.schedule(n)),t.addChangeSubscriber(o.onChange=t=>{i&&fh.isProcessing?n?.(t):(r[e]=t,a?.call(this,e),n&&this.schedule(n))})}else n&&this.schedule(n);return()=>{this.bindings[e]===o&&(this.unbind(e),this.values.delete(e))}}unbind(e){let t=this.bindings[e];if(!t)return;let{render:n}=t;if(this.stop(t),n){if(n.shared)this.schedule(n);else{let{pending:e}=this;for(let t=0;t<this.numPending;t++)e[t]===n&&(e[t]=e[--this.numPending])}}this.bindings[e]=void 0}stop({value:e,onChange:t,stop:n}){t&&e.removeChangeSubscriber(t),n?.()}bindValue(e,t){this.bind?this.bind(this.current,this,e,t):this.set(e,t)}addValue(e,t){if(t===this.values.get(e))return;if(this.current)return this.bindValue(e,t);this.unbind(e),this.values.set(e,t);let n=t.get();n!==void 0&&(this.latestValues[e]=n)}removeValue(e){this.unbind(e),this.values.delete(e),delete this.latestValues[e]}getValue(e,t){let n=this.values.get(e);return!n&&t!==void 0&&(n=Kv(t??this.getDefaultValue?.(e),{owner:this}),this.addValue(e,n)),n}readValue(e,t){return this.latestValues[e]??(this.current&&this.read?.(this.current,e,t))}queue(e){let{pending:t,numPending:n}=this;for(let r=0;r<n;r++)if(t[r]===e)return;t[this.numPending++]=e}requestFlush(){if(this.isScheduled)return;this.isScheduled=!0;let{batch:e}=this;e.nodes.length||this.step(e.flush,!1,!0),e.nodes.push(this)}schedule(e){this.requestFlush(),this.queue(e)}flush(){this.isScheduled=!1,this.isAllPending&&(this.isAllPending=!1,this.queueAll());let{pending:e,numPending:t}=this;this.numPending=0;for(let n=0;n<t;n++)e[n]()}queueAll(e){let{bindings:t,latestValues:n}=this;for(let r in t){let i=t[r]?.render;i&&n[r]!==void 0&&(!e||e(r))&&this.queue(i)}}render(){this.current&&(this.isAllPending=!0,this.flush())}measureViewportBox(){return Ky()}getProps(){return qy}};function Zy(e,{step:t,sync:n,nodes:r,...i}={}){let a=new WeakMap,o=t=>{let n=r?.get(t);return n?.bind===e?n:a.get(t)},s=s=>{let c=o(s);return c||(c=new Xy(t,n),c.current=s,c.bind=e,c.read=i.read,(r&&!r.has(s)?r:a).set(s,c)),c};return Object.assign((t,n)=>{let r=s(t),i=[];for(let a in n)i.push(e(t,r,a,n[a]));return()=>{for(let e of i)e()}},i,{get:(e,t)=>o(e)?.getValue(t),flush:e=>o(e)?.flush(),state:o,node:s})}var Qy=(e,t,n)=>{let r=e.shared||={};return r[t]||(r[t]=Object.assign(n(),{shared:!0}))},$y=(e,t)=>A_(e.latestValues[t],N_[t]),e2={},t2=(e,t,n)=>{let r=Qy(t,`transform`,()=>{let n=[],r=e=>t.values?.get(e)?.isAnimating(),i=t.scheduleRender?void 0:n,{style:a}=e,o=e.ownerSVGElement!==void 0&&e.tagName!==`svg`,s=()=>{e1.get(e)?.check();let{latestValues:c}=t;if(c.transform)return;let{transformTemplate:l}=t.getProps(),u=B_(c,l?{}:e2,l,i),d=u===`none`&&a.transform&&a.transform!==`none`&&n.some(r);a.transform=d?`translateX(0px)`:u,d&&t.schedule?.(s),o&&(a.transformOrigin||=`50% 50%`,a.transformBox||=c.transformBox||t.getProps().style?.transformBox||`fill-box`)};return Object.assign(s,{keys:n})}),{keys:i}=r;return n&&!i.includes(n)&&i.splice(0,i.length,...P_.filter(e=>e===n||i.includes(e))),r},n2=(e,t,n)=>F_.has(n)?t2(e,t,n):n.startsWith(`origin`)?Qy(t,`origin`,()=>()=>{e.style.transformOrigin=`${$y(t,`originX`)??`50%`} ${$y(t,`originY`)??`50%`} ${$y(t,`originZ`)??0}`}):r2(e,t,n),r2=(e,t,n)=>{let r=U_.has(n);return()=>{if(!r){let r=t.values?.get(n);r?.isAnimating()&&t1.mark?.(e,r)}_h(e,n,$y(t,n))}},i2=(e,t,n,r)=>t.set(n,r,n2(e,t,n)),a2=e=>Vy(e)||Hy(e),o2=(e,t)=>{if(F_.has(t))return ev(e,t);let n=getComputedStyle(e),r=gh(t)?n.getPropertyValue(t):n[t];return typeof r==`string`&&r.trim()||0},s2=Zy(i2,{nodes:By});function c2(e){return e.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var l2=[`transform`,`opacity`,`clipPath`,`filter`,`offsetDistance`,`offsetPath`,`offsetRotate`,`offsetAnchor`];function u2(e,t){if(!(t in e))return!1;let n=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e),t)||Object.getOwnPropertyDescriptor(e,t);return n&&typeof n.set==`function`}var d2=(e,{latestValues:t},n,r=n)=>{let i=u2(e,r);!i&&(r.startsWith(`data`)||r.startsWith(`aria`))&&(r=c2(r));let a=N_[n]||N_[r];return i?()=>{e[r]=A_(t[n],N_[n])}:()=>{let i=A_(t[n],a);i==null?e.removeAttribute(r):e.setAttribute(r,String(i))}},f2=e=>F_.has(e)||e.startsWith(`origin`)||gh(e),p2=(e,t,n)=>{let{latestValues:r}=t;return n.startsWith(`path`)&&!F_.has(n)?n===`pathOffset`?()=>{e.setAttribute(`pathLength`,`1`),e.setAttribute(`stroke-dashoffset`,`${-r.pathOffset}`)}:Qy(t,`dash`,()=>()=>{let{pathLength:t=1,pathSpacing:n}=r;e.setAttribute(`pathLength`,`1`),e.setAttribute(`stroke-dasharray`,`${t} ${n??1-Number(t)}`)}):n.startsWith(`attr`)?d2(e,t,n,_2(n)):n===`d`?()=>{let t=r.d?.replace(/path\(|["')]/g,``);t===void 0?e.removeAttribute(n):e.setAttribute(n,t)}:(f2(n)||n in e.style&&(n!==`offset`||e.tagName!==`stop`)?n2:d2)(e,t,n)},m2=(e,t,n,r)=>t.set(n,r,p2(e,t,n)),h2=(e,t)=>F_.has(t)?N_[t]?.default||0:gh(t)||l2.includes(t)?o2(e,t)||e.getAttribute(c2(t))||0:(t=_2(t),e.getAttribute(c2(t))??e.getAttribute(t)??void 0),g2=Zy(m2,{nodes:By});function _2(e){return e.replace(/^attr([A-Z])/,(e,t)=>t.toLowerCase())}function v2({top:e,left:t,right:n,bottom:r}){return{x:{min:t,max:n},y:{min:e,max:r}}}function y2(e,t){if(!t)return e;let n=t({x:e.left,y:e.top}),r=t({x:e.right,y:e.bottom});return{top:n.y,left:n.x,bottom:r.y,right:r.x}}function b2(e,t){return v2(y2(e.getBoundingClientRect(),t))}var x2=(Object.assign(s2,{test:a2,read:o2}),Object.assign(g2,{test:Hy,read:h2}),[s2,g2]);function S2(){return b2(this.current)}function C2(e){let t=x2[+!!Hy(e)],n=By.get(e)||t.node(e);return n.KeyframeResolver||(n.KeyframeResolver=Ay,n.measureViewportBox=S2,n.read||=t.read),n}function w2(e,t,n,r=C2(e),i){return Uy.current?.track(e),Iy(e=>r.getValue(e,null),t,n,r,i)}var T2=Zy((e,t,n,r)=>t.set(n,r,(t=r.get())=>{e[n]=t}),{test:e=>Fm(e),read:(e,t)=>{let n=e[t];return typeof n==`string`||typeof n==`number`?n:void 0},sync:!0});function E2(e,t,n){zv();let r=Sy(e)?e:Kv(e);return r.run(_y(``,r,t,n)),r.animation}function D2(e){return typeof e==`object`&&!Array.isArray(e)}function O2(e,t,n,r){return e==null?[]:typeof e==`string`&&D2(t)?Wy(e,n,r):e instanceof NodeList?Array.from(e):Array.isArray(e)?e.filter(e=>e!=null):[e]}function k2(e,t,n){return e*(t+1)+n*t}function A2(e,t){if(t.has(e))return t.get(e);let[,n,r]=e.match(/^(.+?)([+-][\d.]+)$/)||[];return t.has(n)?Math.max(0,t.get(n)+parseFloat(r)):void 0}function j2(e,t,n,r){return typeof t==`number`?t:t.startsWith(`-`)||t.startsWith(`+`)?Math.max(0,e+parseFloat(t)):t===`<`?n:t.startsWith(`<`)?Math.max(0,n+parseFloat(t.slice(1))):A2(t,r)??e}function M2(e,t,n){for(let r=0;r<e.length;r++){let i=e[r];i.at>t&&i.at<n&&(jm(e,i),r--)}}function N2(e,t,n,r,i,a){let o=P2.get(e);if(o===void 0){o=-1/0;for(let{at:t}of e)t>o&&(o=t)}o>i&&M2(e,i,a);for(let s=0;s<t.length;s++){let c=Qg(i,a,r[s]);c>o&&(o=c),e.push({value:t[s],at:c,easing:sh(n,s)})}P2.set(e,o)}var P2=new WeakMap;function F2(e,t,n=0){let r=t+1+t*n;for(let t=0;t<e.length;t++)e[t]=e[t]/r}function I2(e,t){return e.at===t.at?e.value===null?1:t.value===null?-1:0:e.at-t.at}var L2=`easeInOut`,R2=20;function z2(e,{defaultTransition:t={},...n}={},r,i,a){let o=t.duration||.3,s=new Map,c=new Map,l={},u=new Map,d=0,f=0,p=0,m=(e,n)=>{let a=n,s=e=>typeof e==`number`?n+e:j2(f,e,d,u);for(let n=0;n<e.length;n++){let h=e[n];if(typeof h==`string`){u.set(h,f);continue}if(!Array.isArray(h)){let e=h.at===void 0?f:s(h.at);`sequence`in h?(d=f=e,f=m(h.sequence,e),d=e,a=Math.max(a,f)):u.set(h.name,e);continue}let[g,_,v={}]=h;v.at!==void 0&&(f=s(v.at));let y=0,b=(e,n,r,a=0,s=0)=>{let c=H2(e),{delay:l=0,times:u=__(c),type:d=t.type||`keyframes`,repeat:m,repeatType:h,repeatDelay:g=0,..._}=n,{ease:v=t.ease||`easeOut`,duration:b}=n;r.mixer||=n.mixer;let x=typeof l==`function`?l(a,s):l,S=c.length,C=Vv(d)?d:i?.[d||`keyframes`];if(S<=2&&C){let e=100;if(S===2&&G2(c)){let t=c[1]-c[0];e=Math.abs(t)}let n={...t,..._};b!==void 0&&(n.duration=Hm(b));let r=wh(n,e,C);v=r.ease,b=r.duration}b??=o;let w=f+x;u.length===1&&u[0]===0&&(u[1]=1);let T=u.length-c.length;if(T>0&&jy(u,T),c.length===1&&c.unshift(null),m&&m<R2){let e=b>0?g/b:0;b=k2(b,m,g);let t=[...c],n=[...u];v=Array.isArray(v)?[...v]:[v];let r=[...v],i=h===`reverse`||h===`mirror`,a=t,o=r;i&&(a=[...t].reverse(),h===`reverse`&&(o=[...r].reverse().map(e=>typeof e==`function`?Ym(e):e)));for(let s=0;s<m;s++){let l=i&&s%2==0,d=l?a:t,f=l?o:r,p=(s+1)*(1+e);e>0&&(c.push(c[c.length-1]),u.push(p),v.push(`linear`)),c.push(...d);for(let e=0;e<d.length;e++)u.push(n[e]+p),v.push(e===0?`linear`:sh(f,e-1))}F2(u,m,e)}let E=w+b;N2(r,c,v,u,w,E),y=Math.max(x+b,y),p=Math.max(E,p)};if(Sy(g)){let e=B2(g,c);b(_,v,V2(`default`,e))}else{let e=O2(g,_,r,l),t=e.length;for(let n=0;n<t;n++){_=_,v=v;let r=B2(e[n],c);for(let e in _)b(_[e],U2(v,e),V2(e,r),n,t)}}d=f,f+=y,a=Math.max(a,f)}return a};m(e,0),a&&(a.duration=p,a.labels=u);let{type:h,...g}=t;return c.forEach((e,r)=>{for(let i in e){let a=e[i];a.sort(I2);let o=[],c=[],l=[];for(let e=0;e<a.length;e++){let{at:t,value:n,easing:r}=a[e];o.push(n),c.push(Bm(0,p,t)),l.push(r||`easeOut`)}c[0]!==0&&(c.unshift(0),o.unshift(o[0]),l.unshift(L2)),c[c.length-1]!==1&&(c.push(1),o.push(null)),s.has(r)||s.set(r,{keyframes:{},transition:{}});let u=s.get(r);u.keyframes[i]=o,u.transition[i]={...g,duration:p,ease:l,times:c,mixer:a.mixer||t.mixer,...n}}}),s}function B2(e,t){return!t.has(e)&&t.set(e,{}),t.get(e)}function V2(e,t){return t[e]||(t[e]=[]),t[e]}function H2(e){return Array.isArray(e)?e:[e]}function U2(e,t){return e&&e[t]?{...e,...e[t]}:{...e}}var W2=e=>typeof e==`number`,G2=e=>e.every(W2);function K2(e,t){return Sy(e)||typeof e==`number`||typeof e==`string`&&!D2(t)}function q2(e,t,n,r,i){let a=[];if(K2(e,t))a.push(E2(e,D2(t)&&t.default||t,n&&(n.default||n)));else{if(e==null)return a;let o=O2(e,t,r),s=o.length,c=i||{};for(let e=0;e<s;e++){let r=o[e],i=typeof n?.delay==`function`?{...n,delay:n.delay(e,s)}:n;r instanceof Element?a.push(...w2(r,t,i,void 0,c)):a.push(...Ry(Fy(r)??T2,r,t,i,void 0,c))}i||c.animation?.start()}return a}function J2(e,t,n,r){let i=[],a=z2(e.map(e=>{if(Array.isArray(e)&&typeof e[0]==`function`){let t=e[0],n=Kv(0);return n.on(`change`,t),e.length===1?[n,[0,1]]:e.length===2?[n,[0,1],e[1]]:[n,e[1],e[2]]}return e}),t,n,{spring:Yh},r),o=t?.reduceMotion??t?.defaultTransition?.reduceMotion,s={};return a.forEach(({keyframes:e,transition:t},n)=>{i.push(...q2(n,e,{...t,reduceMotion:o},void 0,s))}),s.animation?.start(),i}var Y2=0;function X2({repeat:e=0,repeatDelay:t=0,repeatType:n=`loop`,delay:r=0},i,a,o){let s=i+t,c=o===void 0;if(c){let t=Math.max(0,a-r);o=s&&t>0?Math.min(e,Math.ceil(t/s-1e-9)-1):0,a=Math.min(t-o*s,i)}return n!==`loop`&&o%2&&(a=i-a),[o,c?a:r+o*s+a]}function Z2(e,t){let n=[...e],r=typeof n[0]==`function`?Math.max(1,n.length-1):2;return n[r]={...n[r],at:t},n}var Q2=(e,t)=>t===void 0?e:{name:e,at:t};function $2(e){e.pause(),e.time=0,e.stop()}var e4=class e{constructor(e=[],t={},n){this.options=t,this.entries=[],this.repeatIndex=0,this.prevTime=0,this.markers=[],this.labels=new Map,this.totalDuration=0,this.isDirty=!1,this.isDone=!1,this.isRebuilding=!1,this.playbackSpeed=1,this.motionScope=Uy.current,this.isKilled=!1,this.isWrapped=!1,this.stop=()=>{this.flush(),this.group?.stop()},zv(),this.isPaused=t.autoplay===!1,this.newFinished(),e.forEach(e=>this.add(e)),n?(this.isDirty=!1,this.isWrapped=!0,this.group=new km(n),this.watch()):(this.invalidate(),this.flush())}add(t,n){return t instanceof e&&t.adopt(this),this.push({item:t,at:n})}call(e,t){return this.push({item:e,at:t,marker:{name:`_m`+Y2++,time:0,callback:e}})}addPause(e,t){return this.push({item:t||{},at:e,marker:{name:`_m`+Y2++,time:0,callback:t,pause:!0}})}move(e,t){return this.entries.forEach(n=>{n.item===e&&(n.at=t)}),this.invalidate()}remove(t){return t instanceof e&&(t.parent=void 0),this.entries=this.entries.filter(e=>e.item!==t),this.invalidate()}clear(){return this.entries=[],this.invalidate()}getLabelTime(e){return this.flush(),this.labels.get(e)}seek(e){return this.time=this.resolve(e),this}playTo(e){let t=this.resolve(e),n=this.iterationDuration,r=this.time,[i]=X2(this.options,n,r),a=X2(this.options,n,t,i)[1],o=Math.abs(this.speed);return this.speed=a<r?-o:o,this.stopAt=t,this.clock||this.invalidate(),this.play(),this}reverse(){return this.speed=-this.speed,this.play(),this}get progress(){return this.duration?this.time/this.duration:0}set progress(e){this.time=e*this.duration}get time(){return this.active()?.time??0}set time(e){this.flush(),this.prevTime=e,this.group&&(this.group.time=e),this.repeatIndex=this.currentRepeat()}get speed(){return this.playbackSpeed}set speed(e){this.playbackSpeed=e,this.group&&(this.group.speed=e)}get duration(){return this.flush(),this.isWrapped?this.group.duration:this.totalDuration}get iterationDuration(){return this.flush(),this.isWrapped?this.group.iterationDuration:this.totalDuration}get state(){return this.active()?.state??`idle`}get startTime(){return this.active()?.startTime??null}play(){this.flush(),this.isPaused=!1,this.group?.play(),this.isDone&&(this.newFinished(),this.watch())}pause(){this.flush(),this.isPaused=!0,this.group?.pause()}cancel(){this.flush(),this.group?.cancel()}complete(){this.flush(),this.group?.complete()}attachTimeline(e){return jv(),this.flush(),this.scrollTimeline=e,this.detachScroll=this.group?.attachTimeline(e),()=>{this.scrollTimeline=void 0,this.detachScroll?.()}}then(e,t){return this.finished.then(e,t)}active(){return this.flush(),this.group?.animations.length?this.group:void 0}push(e){return this.entries.push(e),this.invalidate()}invalidate(){return this.parent?this.parent.invalidate():this.isDirty||(this.isDirty=!0,queueMicrotask(()=>this.flush())),this}flush(){this.isDirty&&!this.parent&&!this.isKilled&&this.build()}adopt(e){this.group&&=($2(this.group),void 0),this.isDirty=!1,this.parent=e}build(){let e=this.isWrapped?this.group.iterationDuration:this.totalDuration;this.isDirty=!1,this.isWrapped=!1;let t=this.group,n=0;t&&(this.isRebuilding=!0,this.scrollTimeline?(this.detachScroll?.(),t.cancel()):(n=t.animations.length?t.time:0,$2(t)),this.isRebuilding=!1);let{defaultTransition:r,onComplete:i,onUpdate:a,onRepeat:o,onReverseComplete:s,autoplay:c,scope:l,...u}=this.options,d={};l?.reduceMotion!==void 0&&(d.reduceMotion=l.reduceMotion),l?.skipAnimations!==void 0&&(d.skipAnimations=l.skipAnimations),Object.assign(d,u);let f=new Map,p={},m=Uy.current;Uy.current=this.motionScope;let h;try{h=J2(this.toSequence(f),{defaultTransition:r,...d},l,p)}finally{Uy.current=m}let g=p.labels,_=d.duration??p.duration,v=p.duration?_/p.duration:1;if(g.forEach((e,t)=>g.set(t,e*v)),this.markers=[],f.forEach((e,t)=>{e.time=g.get(t),g.delete(t),_=Math.max(_,e.time),this.markers.push(e)}),this.markers.sort((e,t)=>e.time-t.time),this.labels=g,this.totalDuration=_,this.clock=this.clockAnimation=void 0,this.markers.length||this.stopAt!==void 0||a||o){let e=this.clock=Kv(0);e.on(`change`,t=>e===this.clock&&this.onClock(t)),h.unshift(this.clockAnimation=E2(e,[0,_],{...d,duration:_,ease:`linear`}))}let y=this.group=new km(h),{delay:b=0,repeat:x=0,repeatDelay:S=0}=this.options,[C,w]=X2(this.options,e,n);n>b&&(n=X2(this.options,_,Math.min(w,_),C)[1]),this.isDone&&n<b+(x+1)*(_+S)-S&&this.newFinished(),this.scrollTimeline?this.detachScroll=y.attachTimeline(this.scrollTimeline):(y.speed=this.playbackSpeed,this.isPaused&&y.pause(),n&&(y.time=n)),this.repeatIndex=this.currentRepeat(),this.prevTime=n||-1,this.watch()}toSequence(t){return this.entries.map(({item:n,at:r,marker:i})=>i?(t.set(i.name,i),Q2(i.name,r)):n instanceof e?{sequence:n.toSequence(t),at:r}:typeof n==`string`?Q2(n,r):r===void 0?n:Array.isArray(n)?Z2(n,r):{...n,at:r})}resolve(e){return this.flush(),typeof e==`number`?e:A2(e,this.labels)??this.time}currentRepeat(){return X2(this.options,this.totalDuration,this.clockAnimation?.time??0)[0]}onClock(e){let t=this.prevTime;if(this.prevTime=e,this.isRebuilding)return;let{onUpdate:n,onRepeat:r,repeatType:i=`loop`}=this.options;n?.(e);let a=this.currentRepeat(),o=a>this.repeatIndex?1:-1;for(;a!==this.repeatIndex;){let e=this.speed>0==(i===`loop`||!(this.repeatIndex%2)),n=e?this.totalDuration:0;if(this.cross(t,n))return;this.repeatIndex+=o,r?.(),t=i===`loop`?e?-1:1/0:n}this.cross(t,e)}cross(e,t){if(e===t)return;let n=t>e,r=r=>n?r>e&&r<=t:r<e&&r>=t,i=n?this.markers:[...this.markers].reverse();for(let e of i)if(r(e.time)&&(e.callback?.(n?1:-1),e.pause))return this.pauseAt(e.time);if(this.stopAt!==void 0&&r(this.stopAt))return this.pauseAt(this.stopAt),this.stopAt=void 0,!0}pauseAt(e){return this.pause(),this.time=X2(this.options,this.totalDuration,e,this.repeatIndex)[1],!0}watch(){let e=this.group;e.finished.then(()=>{if(e!==this.group||this.isDone)return;this.isDone=!0;let{onComplete:t,onReverseComplete:n}=this.options,r=this.speed<0&&n||t,i=this.resolveFinished;r?.(),i()})}newFinished(){this.isDone=!1,this.finished=new Promise(e=>{this.resolveFinished=e});let{scope:e}=this.options,t=this.motionScope?.add(()=>{this.isKilled=!0,this.stop()});e?.animations.push(this),this.finished.then(()=>{t?.(),e&&jm(e.animations,this)})}};function t4(e){return Array.isArray(e)&&e.some(e=>Array.isArray(e)||e?.sequence)}function n4(e={}){let{scope:t,reduceMotion:n,skipAnimations:r}=e;function i(e,i,a){let o=Uy.current?.transition,s={};n!==void 0&&(s.reduceMotion=n),r!==void 0&&(s.skipAnimations=r);let c;if(t4(e)){let r={...s,...i,scope:t};o&&(r.defaultTransition={...o,...r.defaultTransition}),r.reduceMotion=i?.reduceMotion??r.defaultTransition?.reduceMotion??n,c=new e4(e,r)}else{let{onComplete:n,...r}=a||{},l={...s,...o,...r},{onUpdate:u}=r;c=new e4([typeof e==`number`||typeof e==`string`&&(typeof i==`string`||Array.isArray(i))?[u||(()=>{}),Array.isArray(i)?i:[e,i],{...l,onUpdate:void 0}]:[e,i,l]],{...s,onComplete:n,scope:t},q2(e,i,l,t))}return c}return i}var r4=Object.assign(n4(),{addEffect:Ny,removeEffect:Py}),i4=()=>new URLSearchParams(globalThis.location?.search??``).get(`art`)===`0`,a4=new Gl,o4=new Map;function s4(e){if(!e||!en[e]||i4())return null;if(!o4.has(e)){let t=a4.load(en[e].url);t.colorSpace=Ra,t.anisotropy=4,o4.set(e,t)}return{texture:o4.get(e),aspect:en[e].aspect}}var c4=new al(1,1).translate(0,.5,0),l4=new al(1,1).rotateX(-Math.PI/2),u4=new al(1,1),d4=null;function f4(e,t,n){d4??=im(`shadow`);let r=new Ic(l4,Ip(d4,{uniforms:e,restore:0,opacity:.85}));return r.scale.set(t,1,n),r.position.y=.02,r.renderOrder=2,r}function p4(e,t){e.rotation.y=Math.atan2(t.position.x-e.position.x,t.position.z-e.position.z)}var m4={pebble:`#b9b4a8`,feather:`#dfe6ee`,acorn:`#b98a52`,shell:`#f1d9c4`,ribbon:`#d9534f`,bell:`#f0c75e`},h4=.7,g4=1.3,_4=.34;function v4(e){let t=e.find(e=>e.kind===`trunk`),n=e.find(e=>e.kind===`canopy`),r=t&&n&&s4(rn(n,0).name),i=s4(`old-lantern`)?e.filter(e=>e.kind===`glow`).map(e=>({id:`${e.id}-stone`,kind:`old-lantern`,x:e.x,z:e.z-.05,h:g4,appearAt:e.appearAt})):[];return[...e.map(e=>r&&e===n?{...e,x:t.x,y:0,h:t.h,sway:.015}:r&&e===t?{...e,goneAt:n.appearAt}:e),...i]}function y4(e,t){let{scene:n,uniforms:r,camera:i}=e;r.uRestoreCenter.value.set(t.center[0],0,t.center[1]);let a=new Ic(new al(160,160).rotateX(-Math.PI/2),Bp({uniforms:r}));a.renderOrder=0,n.add(a);let o=new Ic(l4,Hp({uniforms:r}));o.scale.set(t.pond.rx*2,1,t.pond.rz*2),o.position.set(t.pond.x,.015,t.pond.z),o.renderOrder=1,n.add(o);let s=new Map;function c(e){let t=e.kind===`glow`,i=e.y??0,a,o=e.w,c=e.h;if(t)a=new Ic(u4,Wp(e.color,{uniforms:r,intensity:h4,phase:e.x*3.1})),a.position.set(e.x,i+e.h/2,e.z);else{let t=s.get(e.kind)??0;s.set(e.kind,t+1);let n=rn(e,t),l=s4(n?.name),u=l?.texture??im(e.kind,e.color);a=new Ic(c4,e.spirit?Lp(u,{uniforms:r}):Ip(u,{uniforms:r,sway:e.sway??0})),a.position.set(e.x,i,e.z),l&&n.fit===`width`?c=e.w/l.aspect:l&&(o=e.h*l.aspect),l&&n.mirror&&(o=-o)}a.scale.set(o,c,1),a.renderOrder=_m(e.z)+(t?.5:0),a.name=e.id,n.add(a);let l={spec:e,mesh:a,appearAt:e.appearAt??0,goneAt:e.goneAt??1/0,shown:null,restY:a.position.y,fade:{value:1},setFade(e){l.fade.value=e,t?a.material.uniforms.uIntensity.value=h4*e:a.material.uniforms.uOpacity.value=e}};return l}let l=v4(t.pieces).map(c),u=l.filter(e=>e.spec.spirit);function d(t,{animate:n=!0}={}){for(let r of l){let i=t>=r.appearAt&&t<r.goneAt;if(i===r.shown)continue;let a=r.shown===null;r.shown=i,i?(r.mesh.visible=!0,a||!n?(r.setFade(1),r.mesh.position.y=r.restY):(r.setFade(0),r4(0,1,{duration:1.6,ease:`easeOut`,onUpdate:e=>r.setFade(e)}),e.reducedMotion||(r.mesh.position.y=r.restY-.3,r4(r.mesh.position,{y:r.restY},{duration:1.6,ease:`easeOut`})))):a||!n?r.mesh.visible=!1:r4(1,0,{duration:1.6,ease:`easeOut`,onUpdate:e=>r.setFade(e),onComplete:()=>{r.mesh.visible=r.shown}})}let r=+(t>=2),i=o.material.uniforms.uFill;n&&i.value!==r?r4(i,{value:r},{duration:3.2,ease:`easeInOut`}):i.value=r}let f=null;function p(e){r.uRestoreRadius.value=e,r.uMist.value=Math.max(.12,1-e/16)}function m(e,t,{animate:n=!0}={}){let i=gm(e,t);if(f?.stop(),!n){p(i);return}let a=r.uRestoreRadius.value;a!==i&&(f=r4(a,i,{duration:1.8,ease:`easeOut`,onUpdate:p}))}let h=new Map;function g(i,{animate:a=!0}={}){for(let[e,t]of h)t.mesh.visible=t.shadow.visible=i.includes(e);for(let o of i){if(h.has(o))continue;let i=t.keepsakeSpots[ti.indexOf(o)];if(!i)continue;let s=s4(sn(o)),c=new Ic(c4,Lp(s?.texture??im(`keepsake`,m4[o]),{uniforms:r}));c.position.set(i.x,0,i.z),c.renderOrder=_m(i.z);let l=f4(r,.4,.2);l.position.set(i.x,.02,i.z),n.add(c,l),h.set(o,{mesh:c,shadow:l});let u=_4*(s?.aspect??1);a&&!e.reducedMotion?(c.scale.set(.001,.001,1),r4(c.scale,{x:u,y:_4},{type:`spring`,stiffness:260,damping:14})):c.scale.set(u,_4,1)}}return e.onFrame((t,n)=>{for(let t of u)t.shown&&(p4(t.mesh,i),!e.reducedMotion&&t.fade.value===1&&(t.mesh.position.y=t.restY+.05+Math.sin(n*1.7+t.spec.x*5)*.035));for(let e of h.values())p4(e.mesh,i)}),{pieces:l,pond:o,setStage:d,setLight:m,setKeepsakes:g}}var b4={mossy:{moss:1,window:0,glow:0,light:0},dark:{moss:0,window:0,glow:0,light:0},ember:{moss:0,window:.3,glow:.2,light:.13},lit:{moss:0,window:1,glow:1,light:1}},x4=1.6,S4=.8,C4=1.02;function w4(e,t){let{scene:n,uniforms:r,camera:i}=e,a=im(`lanternWindow`),o=t.lanterns.map((e,t)=>{let i=_m(e.z),o=new us;o.position.set(e.x,0,e.z);let s=on(t),c=s4(s.clean),l=s4(s.moss),u=c&&l,d=u?x4*c.aspect:S4,f=u?c.texture:im(`lantern`,`#9a968c`),p=u?l.texture:im(`moss`,`#6f9c5a`),m=new Ic(c4,Ip(f,{uniforms:r})),h=new Ic(c4,Ip(a,{uniforms:r,restore:0,tint:`#ffb267`,opacity:0})),g=new Ic(c4,Ip(p,{uniforms:r}));for(let[e,t]of[[m,0],[h,.01],[g,.02]])e.scale.set(d,x4,1),e.renderOrder=i+t;if(u){let{window:e}=s,t=d*e.w*1.15/.25,n=x4*e.h*1.25/.144;h.scale.set(t,n,1),h.position.set(d*(e.x-.5),x4*e.y-n*.64,-.01),h.renderOrder=i-.01}let _=new Ic(u4,Wp(`#ffb45e`,{uniforms:r,intensity:0,phase:t*2.1}));_.position.set(0,C4,.02),_.renderOrder=i+.5,o.add(m,h,g,_);let v=f4(r,1,.46);v.position.set(e.x,.02,e.z),n.add(o,v);let y=new W(e.x,C4,e.z);return r.uLanternPos.value[t].copy(y),{index:t,group:o,body:m,pane:h,moss:g,glow:_,position:y,state:null,level:{...b4.mossy},flare:{boost:1},changing:null}});function s(e,t,{animate:n=!0}={}){let r=o[e];r&&r.state!==t&&(r.state=t,r.changing?.stop(),n?r.changing=r4(r.level,b4[t],{duration:.9,ease:`easeOut`}):Object.assign(r.level,b4[t]))}function c(e){let t=o[e];t&&r4(t.flare,{boost:[1,2.6,1]},{duration:1.2,times:[0,.16,1],ease:`easeOut`})}e.onFrame(()=>{for(let e of o){let{level:t,flare:n}=e;p4(e.group,i),e.moss.visible=t.moss>.01,e.moss.material.uniforms.uOpacity.value=t.moss,e.pane.visible=t.window>.01,e.pane.material.uniforms.uOpacity.value=Math.min(1,t.window*1.3),e.pane.material.uniforms.uGlow.value=t.window*.9*n.boost,e.glow.visible=t.glow>.005,e.glow.material.uniforms.uIntensity.value=t.glow*n.boost;let a=2.6+t.glow*.6+(n.boost-1)*.9;e.glow.scale.set(a,a,1),r.uLanternLit.value[e.index]=t.light*n.boost}});function l(e){for(let t of o)t.pane.material.uniforms.uTint.value.set(e),t.glow.material.uniforms.uColor.value.set(e);r.uLanternColor.value.set(e)}return{set:s,flare:c,setGlow:l,positions:o.map(e=>e.position),hitTargets:o.map(e=>({id:`lantern-${e.index}`,center:new W(e.position.x,x4*.53,e.position.z),halfWidth:.5,halfHeight:.95}))}}var T4=1,E4=1.14;function D4(e,t){let{scene:n,uniforms:r,camera:i}=e,{x:a,z:o}=t.spirit,s=_m(o),c=new us;c.position.set(a,0,o);let l=new us,u=s4(`moth-idle`),d=new Ic(c4,Lp(u?.texture??im(`spirit`,`#f3e9d2`),{uniforms:r})),f=`moth-idle`,p=new Ic(c4,Lp(im(`spiritEyes`),{uniforms:r})),m=new Ic(c4,Lp(im(`spiritBlink`),{uniforms:r}));for(let[e,t]of[[d,0],[p,.01],[m,.01]])e.scale.set(T4,T4,1),e.renderOrder=s+t,l.add(e);u&&(d.scale.set(T4*u.aspect,T4,1),p.scale.set(0,0,1),m.scale.set(0,0,1));let h=new Ic(u4,Wp(`#ffe2a8`,{uniforms:r,intensity:.2,phase:1.3}));h.scale.set(2.1,2.1,1),h.position.set(0,.5,-.02),h.renderOrder=s-.01,c.add(h,l);let g=f4(r,.95,.42);g.position.set(a,.02,o),n.add(c,g);let _={hop:0,stretch:0,lean:0,leanTarget:0,form:1,formScale:1,pose:`calm`,awake:!0,kind:`moth`,holding:!1,present:1,blinkUntil:0,nextBlink:2.5},v=null,y=null,b=null,x=!1;e.onFrame((t,n)=>{p4(c,i);let r=+!e.reducedMotion,a=Math.sin(n*(_.awake?1.9:1.1))*(_.awake?.02:.012)*r,o=_.present;c.visible=o>.01,g.visible=o>.01;let s=e.reducedMotion?1:o;for(let t of[d,p,m])t.material.uniforms.uOpacity.value=e.reducedMotion?o:1;l.scale.set((1-a*.6-_.stretch*.55)*_.formScale*s,(1+a+_.stretch)*_.formScale*s,1),l.position.y=_.hop,_.lean+=(_.leanTarget-_.lean)*(1-Math.exp(-t*6)),l.rotation.z=-_.lean,n>_.nextBlink&&(_.blinkUntil=n+.13,_.nextBlink=n+2.4+Math.random()*3.6);let v=n<_.blinkUntil,y=!_.awake||_.pose===`sleepy`||v;if(p.visible=!y,m.visible=y,u){let e=_.pose===`calm`&&_.holding?`keepsake`:_.pose,t=ln({..._,pose:e,blinking:v,inAir:_.hop>.12}),n=t!==f&&s4(t);n&&(f=t,d.material.uniforms.map.value=n.texture,d.scale.x=T4*n.aspect)}let b=1-Math.min(1,_.hop/.6)*.45;g.scale.set(.95*b*_.formScale*s,1,.42*b*_.formScale*s),g.material.uniforms.uOpacity.value=.85*(e.reducedMotion?o:1);let x=o<1?(1-o)*1.4:0;h.material.uniforms.uIntensity.value=(_.awake?.2:.06)*(_.form===2?1.9:1)+_.hop*.5+x});function S(){v?.stop(),y?.stop(),e.reducedMotion?(_.hop=0,y=r4(_,{stretch:[0,.05,0]},{duration:.5,ease:`easeInOut`})):(v=r4(_,{hop:[0,.45,0]},{duration:.56,times:[0,.45,1],ease:[`easeOut`,`easeIn`]}),y=r4(_,{stretch:[-.12,.12,-.08,0]},{duration:.78,times:[0,.3,.72,1],ease:`easeInOut`}))}return{object:c,hop:S,lookAt(e){_.leanTarget=Math.max(-1,Math.min(1,(e-a)/2))*.14},setPose(e){_.pose=e},setAwake(e){_.awake=e},setKind(e){_.kind=e},setGlow(e){h.material.uniforms.uColor.value.set(e)},setHolding(e){_.holding=!!e},setAway(t,{animate:n=!0}={}){if(x===t&&!b)return Promise.resolve();x=t,b?.stop(),b=null;let r=+!t;if(!n)return _.present=r,Promise.resolve();b=r4(_,{present:r},{duration:e.reducedMotion?.3:.55,ease:t?`easeIn`:`easeOut`});let i=b;return i.then(()=>{b===i&&(b=null)})},get away(){return x},heart:()=>({x:a,y:T4*.5*_.formScale,z:o}),setForm(e){_.form!==e&&(_.form=e,r4(_,{formScale:e===2?E4:1},{duration:.9,ease:`easeOut`}))},anchor(e=`head`){let t=T4*_.formScale;return e===`feet`?new W(a,-.08,o):e===`side`?new W(a+t*.56,t*.5,o):new W(a,t*1.02+_.hop,o)},hitTarget:{id:`spirit`,center:new W(a,T4*.5,o),halfWidth:.56,halfHeight:.58}}}var O4=2,k4=.7,A4=2.1;function j4(e,t){let{scene:n,uniforms:r,camera:i}=e,a=t.farLight,o=new Ic(u4,Wp(`#ffe2a8`,{uniforms:r,intensity:0,phase:.7}));o.position.set(a.x,a.y,a.z),o.scale.set(O4,O4,1),o.renderOrder=_m(a.z)+.5,o.visible=!1;let s=new Ic(u4,Wp(`#ffe2a8`,{uniforms:r,intensity:0,phase:.7}));s.position.copy(o.position),s.scale.set(k4,k4,1),s.renderOrder=o.renderOrder+.01,s.visible=!1;let c=new Ic(u4,Wp(`#ffe2a8`,{uniforms:r,intensity:0,phase:2.9}));c.renderOrder=_m(8),c.visible=!1,n.add(o,s,c);let l={far:0,flight:0,t:0},u=null,d=null,f=null;e.onFrame((t,n)=>{if(o.visible=l.far>.005,s.visible=o.visible,o.visible){p4(o,i),p4(s,i);let t=e.reducedMotion?1:.8+.2*Math.sin(n*.9);o.material.uniforms.uIntensity.value=l.far*.7*t,s.material.uniforms.uIntensity.value=l.far*2.6*t}if(c.visible=l.flight>.005&&u!==null,c.visible){let e=xm(u,a,l.t);c.position.set(e.x,e.y+Math.sin(l.t*Math.PI)*.7,e.z);let t=1.5-l.t*.3;c.scale.set(t,t,1),p4(c,i),c.material.uniforms.uIntensity.value=l.flight}});function p(e,{animate:t=!0}={}){let n=+!!e;d?.stop(),t?d=r4(l,{far:n},{duration:1.2,ease:`easeOut`}):l.far=n}async function m(t){f?.stop(),e.reducedMotion||(u={...t},l.t=0,l.flight=1,f=r4(l,{t:[0,1],flight:[1,1,.5]},{duration:A4,ease:`easeInOut`}),await f,l.flight=0,u=null),p(!0)}function h(e){o.material.uniforms.uColor.value.set(e),s.material.uniforms.uColor.value.set(e),c.material.uniforms.uColor.value.set(e)}return{set:p,fly:m,setGlow:h}}var M4=[{halfWidth:6,y:[.4,4.2],z:[-8.5,-6.5],share:.4},{halfWidth:2.6,y:[.25,2.6],z:[1.55,1.95],share:.35},{halfWidth:2.2,y:[.3,2.4],z:[3,3.5],share:.25}],N4=[24,48,80],P4=[10,18,28],F4=3,I4=28;function L4(e){let t=e;return()=>(t=(t*1664525+0x3c6ef35f)%4294967296,t/4294967296)}function R4(e,t,n){let r=new Float32Array(t*3),i=new Float32Array(t);for(let a=0;a<t;a++)r[a*3]=(n()*2-1)*e.halfWidth,r[a*3+1]=e.y[0]+n()*(e.y[1]-e.y[0]),r[a*3+2]=e.z[0]+n()*(e.z[1]-e.z[0]),i[a]=n();let a=new fc;return a.setAttribute(`position`,new Zs(r,3)),a.setAttribute(`aSeed`,new Zs(i,1)),a}function z4(e){let{scene:t,uniforms:n,renderer:r}=e,i=new Ic(new ol(180,32,16),qp({uniforms:n}));i.renderOrder=-10,i.frustumCulled=!1,t.add(i);let a=Xp({uniforms:n,color:`#fff6d8`,size:.045,drift:.35,opacity:.5}),o=Xp({uniforms:n,color:`#e6ff9c`,size:.11,drift:.7,opacity:0,blink:1}),s=[];function c(e){for(let e of s)t.remove(e),e.geometry.dispose();s=[];let n=L4(7);for(let r of M4){let i=_m(r.z[1])+.3,c=[[a,N4[e]],[o,P4[e]]];for(let[e,a]of c){let o=new Zc(R4(r,Math.max(1,Math.round(a*r.share)),n),e);o.renderOrder=i,o.frustumCulled=!1,t.add(o),s.push(o)}}}c(e.quality),e.onQuality(c);let l=L4(23),u=new Float32Array(84),d=new Float32Array(I4);for(let e=0;e<I4;e++){let t=l()*Math.PI*2,n=l()*.9-.15,r=Math.sqrt(Math.max(0,1-n*n));u.set([Math.cos(t)*r,n,Math.sin(t)*r*.6],e*3),d[e]=l()}let f=new fc;f.setAttribute(`position`,new Zs(new Float32Array(84),3)),f.setAttribute(`aDir`,new Zs(u,3)),f.setAttribute(`aSeed`,new Zs(d,1));let p=new Zc(f,$p({uniforms:n}));p.frustumCulled=!1,p.visible=!1,t.add(p);let m=null,h=new q,g=0,_=0;function v(){o.uniforms.uOpacity.value=g>=F4?.25+_*.75:0,a.uniforms.uOpacity.value=.5*(1-_*.7)}return{sky:i,setHour(e){let t=Pe(e);n.uAmbient.value.setRGB(...t.ambient,Ra),n.uFogColor.value.setRGB(...t.fog,Ra),n.uGlowScale.value=t.glow,i.material.uniforms.uSkyTop.value.setRGB(...t.skyTop,Ra),i.material.uniforms.uSkyBottom.value.setRGB(...t.skyBottom,Ra),i.material.uniforms.uNight.value=t.night,r.setClearColor(h.setRGB(...t.fog,Ra),1),_=t.night,v()},setStage(e){g=e,v()},burst(t){if(e.reducedMotion)return;m?.stop(),p.position.copy(t),p.renderOrder=_m(t.z)+.7,p.visible=!0;let n=p.material.uniforms.uProgress;n.value=0;let r=r4(n,{value:1},{duration:1,ease:`linear`});m=r,r.then(()=>{m===r&&(p.visible=!1)})}}}function B4(e,t,{targets:n,onTap:r,onDrag:i,onRelease:a,onHover:o}){let s=new W,c=new W(0,1,0),l=new W,u=null;function d(){return s.setFromMatrixColumn(t.camera.matrixWorld,0),n().map(e=>{let n=t.worldToScreen(e.center),r=t.worldToScreen(l.copy(e.center).addScaledVector(s,e.halfWidth)),i=t.worldToScreen(l.copy(e.center).addScaledVector(c,e.halfHeight));return{id:e.id,x:n.x,y:n.y,hw:Math.abs(r.x-n.x),hh:Math.abs(i.y-n.y),depth:t.camera.position.distanceTo(e.center)}})}function f(t){let n=e.getBoundingClientRect();return{x:t.clientX-n.left,y:t.clientY-n.top,width:n.width,height:n.height}}function p(t){if(u)return;let n=f(t);u={id:t.pointerId,x:n.x,y:n.y,at:performance.now(),dragging:!1},e.setPointerCapture?.(t.pointerId)}function m(t){let n=f(t);if(!u){if(t.pointerType!==`mouse`)return;o?.(n.x/n.width-.5,n.y/n.height-.5),e.style.cursor=bm(n,d())?`pointer`:``;return}if(t.pointerId!==u.id)return;let r=n.x-u.x,a=n.y-u.y;(u.dragging||!vm({dx:r,dy:a,ms:0}))&&(u.dragging=!0,i?.(r/n.width,a/n.height))}function h(e,t){if(!u||e.pointerId!==u.id)return;let n=f(e),i=!t&&!u.dragging&&vm({dx:n.x-u.x,dy:n.y-u.y,ms:performance.now()-u.at});u=null,i?r?.(bm(n,d()),n):a?.()}let g=e=>h(e,!1),_=e=>h(e,!0);return e.addEventListener(`pointerdown`,p),e.addEventListener(`pointermove`,m),e.addEventListener(`pointerup`,g),e.addEventListener(`pointercancel`,_),{boxes:d,dispose(){e.removeEventListener(`pointerdown`,p),e.removeEventListener(`pointermove`,m),e.removeEventListener(`pointerup`,g),e.removeEventListener(`pointercancel`,_)}}}function V4(e,{reducedMotion:t=!1,quality:n,autoQuality:r,onTap:i}={}){let a=Em(e,{reducedMotion:t,quality:n,autoQuality:r}),o=z4(a),s=y4(a,hi),c=w4(a,hi),l=D4(a,hi),u=j4(a,hi),d=!1,f=null;function p(){return f||(l.away?Promise.resolve():(f=(async()=>{await l.setAway(!0),await u.fly(l.heart())})().finally(()=>{f=null,l.setAway(d),u.set(d)}),f))}return{stage:a,layout:hi,atmosphere:o,diorama:s,lanterns:c,companion:l,farLight:u,picking:B4(e,a,{targets:()=>l.away?c.hitTargets:[...c.hitTargets,l.hitTarget],onTap:(e,t)=>i?.(e,t),onDrag:(e,t)=>a.setSway(-e*2.4,t*1.8),onRelease:()=>a.setSway(0,0),onHover:(e,t)=>a.setSway(e*1.1,t*.9)}),sync(e,{animate:t=!0}={}){for(let n of e.lanterns)c.set(n.index,n.state,{animate:t});s.setStage(e.stage,{animate:t}),s.setLight(e.light,e.stage,{animate:t}),s.setKeepsakes(e.keepsakes.map(e=>e.id),{animate:t}),o.setStage(e.stage),o.setHour(e.hour),l.setForm(e.stage>=4?2:1),l.setKind(e.spirit??`moth`),e.glowColors&&(c.setGlow(e.glowColors.lantern),l.setGlow(e.glowColors.aura),u.setGlow(e.glowColors.aura)),l.setHolding(!!e.journey?.home),d=!!e.journey?.away,d&&t?p():f||(l.setAway(d,{animate:t}),u.set(d,{animate:t}))},sendOff:p,flare(e){c.flare(e),o.burst(c.positions[e]),l.lookAt(c.positions[e].x)},setReducedMotion(e){a.setReducedMotion(e)}}}var H4=!1;function U4(e){H4=e}var W4=()=>H4;function Z(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))n!=null&&n!==!1&&(e===`class`?r.className=n:e===`text`?r.textContent=n:e.startsWith(`on`)?r.addEventListener(e.slice(2),n):r.setAttribute(e,n===!0?``:String(n)));return r.append(...n.flat().filter(e=>e!=null&&e!==!1)),r}function G4(e,{rise:t=10}={}){return H4?r4(e,{opacity:[0,1]},{duration:.15}):r4(e,{opacity:[0,1],y:[t,0],scale:[.97,1]},{type:`spring`,bounce:.3,visualDuration:.32})}function K4(e){H4||r4(e,{scale:[.94,1]},{type:`spring`,bounce:.45,visualDuration:.3})}function q4(e){let t=()=>e.remove();r4(e,{opacity:0},{duration:H4?.08:.18}).then(t),setTimeout(t,450)}function J4(e){let t=document.activeElement,n=[...e.parentElement.children].filter(t=>t!==e&&!t.inert);for(let e of n)e.inert=!0;return()=>{for(let e of n)e.inert=!1;t instanceof HTMLElement&&t.isConnected&&t.focus({preventScroll:!0})}}var Y4=e=>new Promise(t=>setTimeout(t,e));function X4(e,t=.4){return r4(e,{opacity:[0,1]},{duration:H4?.1:t})}var Z4=12,Q4=10,$4=(e,t,n)=>Math.min(Math.max(e,t),Math.max(t,n));function e3(e,{floor:t=()=>window.innerHeight}={}){let n=Z(`p`,{class:`bubble-text`}),r=Z(`div`,{class:`bubble-card`},n),i=Z(`div`,{class:`bubble`,role:`status`,"aria-live":`polite`,hidden:!0},r);e.append(i);let a=null,o=0,s=0,c=null;function l(){clearTimeout(a),i.hidden=!0}function u(e,{ms:t=3200}={}){clearTimeout(a),n.textContent=e,i.hidden=!1,o=r.offsetWidth,s=r.offsetHeight,c=null,G4(r,{rise:W4()?0:6}),a=setTimeout(l,t)}function d({feet:e,side:n}){return e.y+Q4+s<=t()-Z4?`below`:n.x+Q4+o<=window.innerWidth-Z4?`side`:`above`}function f(e){if(i.hidden)return;if(c===null&&(c=d(e),i.dataset.mode=c),c===`side`){let t=$4(e.side.y-s/2,Z4,window.innerHeight-Z4-s);i.style.transform=`translate(${Math.round(e.side.x+Q4)}px, ${Math.round(t)}px)`;return}let t=c===`below`?e.feet:e.head,n=o/2,a=$4(t.x,Z4+n,window.innerWidth-Z4-n),l=c===`below`?t.y+Q4:t.y-Q4-s;i.style.transform=`translate(${Math.round(a-n)}px, ${Math.round(l)}px)`;let u=Math.max(0,n-18);r.style.setProperty(`--tail`,`${Math.round($4(t.x-a,-u,u))}px`)}return{show:u,hide:l,place:f,get showing(){return!i.hidden}}}var t3={"menu-2":`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-menu-2"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M4 6l16 0" />
  <path d="M4 12l16 0" />
  <path d="M4 18l16 0" />
</svg>`,x:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-x"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M18 6l-12 12" />
  <path d="M6 6l12 12" />
</svg>`,plus:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-plus"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M12 5l0 14" />
  <path d="M5 12l14 0" />
</svg>`,check:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-check"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M5 12l5 5l10 -10" />
</svg>`,volume:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-volume"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M15 8a5 5 0 0 1 0 8" />
  <path d="M17.7 5a9 9 0 0 1 0 14" />
  <path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5" />
</svg>`,"volume-off":`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-volume-off"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M15 8a5 5 0 0 1 1.912 4.934m-1.377 2.602a5 5 0 0 1 -.535 .464" />
  <path d="M17.7 5a9 9 0 0 1 2.362 11.086m-1.676 2.299a9 9 0 0 1 -.686 .615" />
  <path d="M9.069 5.054l.431 -.554a.8 .8 0 0 1 1.5 .5v2m0 4v8a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l1.294 -1.664" />
  <path d="M3 3l18 18" />
</svg>`,droplet:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-droplet"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M7.502 19.423c2.602 2.105 6.395 2.105 8.996 0c2.602 -2.105 3.262 -5.708 1.566 -8.546l-4.89 -7.26c-.42 -.625 -1.287 -.803 -1.936 -.397a1.376 1.376 0 0 0 -.41 .397l-4.893 7.26c-1.695 2.838 -1.035 6.441 1.567 8.546" />
</svg>`,leaf:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-leaf"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M5 21c.5 -4.5 2.5 -8 7 -10" />
  <path d="M9 18c6.218 0 10.5 -3.288 11 -12v-2h-4.014c-9 0 -11.986 4 -12 9c0 1 0 3 2 5h3l.014 0" />
</svg>`,flame:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-flame"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M12 10.941c2.333 -3.308 .167 -7.823 -1 -8.941c0 3.395 -2.235 5.299 -3.667 6.706c-1.43 1.408 -2.333 3.294 -2.333 5.588c0 3.704 3.134 6.706 7 6.706c3.866 0 7 -3.002 7 -6.706c0 -1.712 -1.232 -4.403 -2.333 -5.588c-2.084 3.353 -3.257 3.353 -4.667 2.235" />
</svg>`,trees:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-trees"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M16 5l3 3l-2 1l4 4l-3 1l4 4h-9" />
  <path d="M15 21l0 -3" />
  <path d="M8 13l-2 -2" />
  <path d="M8 12l2 -2" />
  <path d="M8 21v-13" />
  <path d="M5.824 16a3 3 0 0 1 -2.743 -3.69a3 3 0 0 1 .304 -4.833a3 3 0 0 1 4.615 -3.707a3 3 0 0 1 4.614 3.707a3 3 0 0 1 .305 4.833a3 3 0 0 1 -2.919 3.695h-4l-.176 -.005" />
</svg>`,map:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-map"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 7l6 -3l6 3l6 -3v13l-6 3l-6 -3l-6 3v-13" />
  <path d="M9 4v13" />
  <path d="M15 7v13" />
</svg>`,"building-store":`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-building-store"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 21l18 0" />
  <path d="M3 7v1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1h-18l2 -4h14l2 4" />
  <path d="M5 21l0 -10.15" />
  <path d="M19 21l0 -10.15" />
  <path d="M9 21v-4a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v4" />
</svg>`,book:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-book"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0" />
  <path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0" />
  <path d="M3 6l0 13" />
  <path d="M12 6l0 13" />
  <path d="M21 6l0 13" />
</svg>`,backpack:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-backpack"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M5 18v-6a6 6 0 0 1 6 -6h2a6 6 0 0 1 6 6v6a3 3 0 0 1 -3 3h-8a3 3 0 0 1 -3 -3" />
  <path d="M10 6v-1a2 2 0 1 1 4 0v1" />
  <path d="M9 21v-4a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v4" />
  <path d="M11 10h2" />
</svg>`,"share-2":`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-share-2"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M8 9h-1a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-8a2 2 0 0 0 -2 -2h-1" />
  <path d="M12 14v-11" />
  <path d="M9 6l3 -3l3 3" />
</svg>`,"square-plus":`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-square-plus"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M9 12h6" />
  <path d="M12 9v6" />
  <path d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14" />
</svg>`,home:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-home"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M5 12l-2 0l9 -9l9 9l-2 0" />
  <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7" />
  <path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6" />
</svg>`,paw:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-paw"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M14.7 13.5c-1.1 -2 -1.441 -2.5 -2.7 -2.5c-1.259 0 -1.736 .755 -2.836 2.747c-.942 1.703 -2.846 1.845 -3.321 3.291c-.097 .265 -.145 .677 -.143 .962c0 1.176 .787 2 1.8 2c1.259 0 3 -1 4.5 -1s3.241 1 4.5 1c1.013 0 1.8 -.823 1.8 -2c0 -.285 -.049 -.697 -.146 -.962c-.475 -1.451 -2.512 -1.835 -3.454 -3.538" />
  <path d="M20.188 8.082a1.039 1.039 0 0 0 -.406 -.082h-.015c-.735 .012 -1.56 .75 -1.993 1.866c-.519 1.335 -.28 2.7 .538 3.052c.129 .055 .267 .082 .406 .082c.739 0 1.575 -.742 2.011 -1.866c.516 -1.335 .273 -2.7 -.54 -3.052l-.001 0" />
  <path d="M9.474 9c.055 0 .109 0 .163 -.011c.944 -.128 1.533 -1.346 1.32 -2.722c-.203 -1.297 -1.047 -2.267 -1.932 -2.267c-.055 0 -.109 0 -.163 .011c-.944 .128 -1.533 1.346 -1.32 2.722c.204 1.293 1.048 2.267 1.933 2.267" />
  <path d="M16.456 6.733c.214 -1.376 -.375 -2.594 -1.32 -2.722a1.164 1.164 0 0 0 -.162 -.011c-.885 0 -1.728 .97 -1.93 2.267c-.214 1.376 .375 2.594 1.32 2.722c.054 .007 .108 .011 .162 .011c.885 0 1.73 -.974 1.93 -2.267" />
  <path d="M5.69 12.918c.816 -.352 1.054 -1.719 .536 -3.052c-.436 -1.124 -1.271 -1.866 -2.009 -1.866c-.14 0 -.277 .027 -.407 .082c-.816 .352 -1.054 1.719 -.536 3.052c.436 1.124 1.271 1.866 2.009 1.866c.14 0 .277 -.027 .407 -.082" />
</svg>`,"glass-full":`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-glass-full"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M8 21l8 0" />
  <path d="M12 15l0 6" />
  <path d="M17 3l1 7c0 3.012 -2.686 5 -6 5s-6 -1.988 -6 -5l1 -7h10" />
  <path d="M6 10a5 5 0 0 1 6 0a5 5 0 0 0 6 0" />
</svg>`,sunrise:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-sunrise"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 17h1m16 0h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7m-9.7 5.7a4 4 0 0 1 8 0" />
  <path d="M3 21l18 0" />
  <path d="M12 9v-6l3 3m-6 0l3 -3" />
</svg>`,window:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-window"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M12 3c-3.866 0 -7 3.272 -7 7v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1 -1v-10c0 -3.728 -3.134 -7 -7 -7" />
  <path d="M5 13l14 0" />
  <path d="M12 3l0 18" />
</svg>`,"bowl-spoon":`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-bowl-spoon"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M4 11h16a1 1 0 0 1 1 1v.5c0 1.5 -2.517 5.573 -4 6.5v1a1 1 0 0 1 -1 1h-8a1 1 0 0 1 -1 -1v-1c-1.687 -1.054 -4 -5 -4 -6.5v-.5a1 1 0 0 1 1 -1" />
  <path d="M8 7c1.657 0 3 -.895 3 -2s-1.343 -2 -3 -2s-3 .895 -3 2s1.343 2 3 2" />
  <path d="M11 5h9" />
</svg>`,stretching:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-stretching"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M14 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
  <path d="M5 20l5 -.5l1 -2" />
  <path d="M18 20v-5h-5.5l2.5 -6.5l-5.5 1l1.5 2" />
</svg>`,bed:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-bed"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M5 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
  <path d="M22 17v-3h-20" />
  <path d="M2 8v9" />
  <path d="M12 14h10v-2a3 3 0 0 0 -3 -3h-7v5" />
</svg>`,"door-exit":`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-door-exit"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M13 12v.01" />
  <path d="M3 21h18" />
  <path d="M5 21v-16a2 2 0 0 1 2 -2h7.5m2.5 10.5v7.5" />
  <path d="M14 7h7m-3 -3l3 3l-3 3" />
</svg>`,pill:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-pill"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M4.5 12.5l8 -8a4.94 4.94 0 0 1 7 7l-8 8a4.94 4.94 0 0 1 -7 -7" />
  <path d="M8.5 8.5l7 7" />
</svg>`,sparkles:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-sparkles"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6" />
</svg>`,wash:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-wash"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3.486 8.965c.168 .02 .34 .033 .514 .035c.79 .009 1.539 -.178 2 -.5c.461 -.32 1.21 -.507 2 -.5c.79 -.007 1.539 .18 2 .5c.461 .322 1.21 .509 2 .5c.79 .009 1.539 -.178 2 -.5c.461 -.32 1.21 -.507 2 -.5c.79 -.007 1.539 .18 2 .5c.461 .322 1.21 .509 2 .5c.17 0 .339 -.014 .503 -.034" />
  <path d="M3 6l1.721 10.329a2 2 0 0 0 1.973 1.671h10.612a2 2 0 0 0 1.973 -1.671l1.721 -10.329" />
</svg>`,"device-mobile-off":`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-device-mobile-off"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M7.159 3.185c.256 -.119 .54 -.185 .841 -.185h8a2 2 0 0 1 2 2v9m0 4v1a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-13" />
  <path d="M11 4h2" />
  <path d="M3 3l18 18" />
  <path d="M12 17v.01" />
</svg>`},n3=`leaf`,r3=e=>Object.hasOwn(t3,e);function i3(e){let t=t3[r3(e)?e:n3],n=new DOMParser().parseFromString(t,`image/svg+xml`).documentElement;return n.setAttribute(`class`,`icon`),n.setAttribute(`data-icon`,r3(e)?e:n3),n.setAttribute(`aria-hidden`,`true`),n.removeAttribute(`width`),n.removeAttribute(`height`),document.importNode(n,!0)}var a3={water:`droplet`,moss:`leaf`,flame:`flame`},o3={satchel:`backpack`};function s3({title:e,lines:t,earned:n=[],button:r,secondary:i},a){let o=Z(`button`,{class:`button card-button`,type:`button`,text:r,onclick:()=>a(`button`)});return{main:o,children:[Z(`h2`,{class:`card-title`,text:e}),...t.map(e=>Z(`p`,{class:`card-line`,text:e})),n.length>0&&Z(`ul`,{class:`card-earned`},n.map(e=>Z(`li`,{},e.icon&&i3(e.icon),Z(`span`,{text:e.text})))),o,i&&Z(`button`,{class:`button is-ghost card-secondary`,type:`button`,text:i,onclick:()=>a(`secondary`)})]}}function c3(e,t){return new Promise(n=>{let r=!1,i=()=>{},a=null;function o(e){r||(r=!0,i(),q4(a),n(e))}let s=t(o);a=s.node,e.append(a),i=J4(a),X4(a,.3),G4(s.panel,{rise:s.rise}),s.focus.focus({preventScroll:!0})})}function l3(e,{picture:t=null,title:n,lines:r=[],earned:i=[],button:a,secondary:o=null}){return c3(e,e=>{let{main:s,children:c}=s3({title:n,lines:r,earned:i,button:a,secondary:o},e),l=Z(`div`,{class:`cele-card`},c);return{node:Z(`section`,{class:`cele`,role:`dialog`,"aria-modal":`true`,"aria-label":n},Z(`div`,{class:`cele-column`},t&&Z(`img`,{class:`cele-picture`,src:t,alt:``,draggable:`false`}),l)),panel:l,focus:s,rise:14}})}var u3={appName:`Lantern Grove`,daysTendedNone:`A new grove`,daysTendedOne:`1 day tended`,daysTendedMany:`{n} days tended`,lightsOne:`1 light`,lightsMany:`{n} lights`,weekLabel:`This week`,dotResting:`{day}: resting`,dotTended:`{day}: tended`,dotFull:`{day}: full glow`,soundOn:`Sound is on. Tap to mute.`,soundOff:`Sound is off. Tap to unmute.`,menu:`Menu`,close:`Close`,trayLabel:`Today's rituals`,lanternLight:`Light the lantern for {name}`,lanternLit:`{name}, lit today`,lanternAdd:`Add a ritual`,undoPrompt:`Take this light back for today?`,undoConfirm:`Take it back`,undoCancel:`Keep it`,fullGlow:`Full glow`,next:`Next`,skip:`Skip`,backToGrove:`Back to the grove`,namePrompt:`What will you call it?`,namePlaceholder:`Ember, Pip, Moss…`,nameConfirm:`That's its name`,ritualsPrompt:`What small things would you like to tend? Pick up to three. Small is good.`,ritualCustomPlaceholder:`Or write your own`,ritualAdd:`Add`,ritualRemove:`Remove {name}`,begin:`Begin`,errorEmptyName:`Give it a few letters first.`,errorDuplicateName:`That one already has a lantern.`,errorMaxRituals:`All three lanterns are taken.`,keepsakeFound:`{spirit} found something for you`,keepsakePebble:`A smooth river pebble`,keepsakeFeather:`A soft grey feather`,keepsakeAcorn:`An acorn cap`,keepsakeShell:`A spiral shell`,keepsakeRibbon:`A red ribbon`,keepsakeBell:`A tiny bell`,storageOff:`This browser is not saving right now. The grove will work until you close it.`,storageNewer:`This grove was saved by a newer version. It is safe and has been left untouched.`,storageUnreadable:`The saved grove could not be read, so a new one was started. The old data has been kept.`,tmTitle:`Time machine`,tmNote:`A practice copy. Your real days are untouched.`,tmOpen:`Open the time machine`,tmNextDay:`Next day`,tmSkipThree:`Skip 3 days`,tmSkipFourteen:`Skip 14 days`,tmHour:`Hour`,tmAddLights:`+5 lights`,tmStage:`Stage`,tmExit:`Return to my grove`,tmFrame:`Frame time`,tmQuality:`Quality`,tmAuto:`Auto`,tmBeforeRollover:`Just before 4 am`,tmGroveDay:`Grove day`,tmSound:`Sound`,tmSoundWaiting:`waiting for a tap`,groveOf:`{spirit}'s grove`,menuPostcard:`Make a postcard`,menuSound:`Sound`,menuSoundSilent:`Play sound in silent mode`,menuMotion:`Motion`,motionDevice:`Follow my device`,motionCalm:`Calm`,motionFull:`Full`,menuSpirit:`Your spirit's name`,saved:`Saved`,menuRituals:`Rituals`,ritualName:`Name of the ritual {name}`,ritualLetGo:`Let go`,ritualLetGoAsk:`Let go of {name}? The light it earned stays.`,ritualLetGoYes:`Let it go`,menuBackup:`Backup`,backupNote:`Your grove lives on this device only. A backup file keeps a copy, or moves it to another device.`,backupSave:`Save a backup file`,backupOpen:`Bring back a backup`,backupAsk:`This replaces the grove on this device with the one in the file.`,backupChoose:`Choose the file`,backupKeepMine:`Keep mine`,backupNotGrove:`That file is not a Lantern Grove backup.`,backupNewer:`That backup was made by a newer version of the app.`,menuStartOver:`Start a new grove`,startOverAsk:`This clears every day and every light on this device. It cannot be undone.`,startOverNo:`Keep my grove`,menuAbout:`About`,aboutWhat:`Lantern Grove is a prototype of a forgiving habit companion. Light only adds up, and nothing is ever taken away.`,aboutPrivate:`Your days stay on this device. There are no accounts, and nothing is sent anywhere.`,aboutMadeNone:`Everything you see and hear right now is drawn and played by the app's own code. Painted art, a voice and sound made with AI tools come next, and this page will say so when they arrive.`,aboutMadeAi:`Made with AI tools: the {things} in this app.`,aboutInstall:`On an iPhone: open this page in Safari, tap Share, then Add to Home Screen.`,menuInstall:`Add to Home Screen`,menuInstallBackup:`This grove is too large to carry across. Save a backup here first, then bring it in from the menu on the Home Screen.`,aboutVersion:`Version {version}`,kindArt:`art`,kindVoice:`voice`,kindSound:`sound`,kindMusic:`music`,listAnd:`and`,postcardTitle:`A postcard from the grove`,postcardCaption:`Day {n} in the grove, {lights}`,postcardNew:`A new grove, just waking`,postcardMaking:`Painting your postcard…`,postcardProblem:`The postcard could not be made this time.`,postcardShare:`Share or save`,postcardSave:`Save the picture`,postcardHold:`Or press and hold the picture to save it.`,sceneUnavailable:`This browser could not draw the grove. The latest Safari or Chrome should manage it.`,stepIn:`Step in`,spiritPrompt:`Three small lights. Which one stayed awake?`,spiritOthers:`The other two are asleep nearby. You will find them.`,wakeKind:`Wake the {kind}`,kindMoth:`moth`,kindFox:`fox`,kindOwl:`owl`,nameHint:`You can change this later.`,nameShuffle:`Shuffle`,glowPrompt:`What colour is its glow?`,glowConfirm:`Keep this glow`,glowEmber:`Ember`,glowHoney:`Honey`,glowDew:`Dew`,glowLeaf:`Leaf`,glowPetal:`Petal`,groupDone:`Probably done already today`,groupMorning:`Morning`,groupEvening:`Evening`,groupOwn:`Write my own`,strandPrompt:`Which strand does it feed?`,strandWater:`Water`,strandMoss:`Moss`,strandFlame:`Flame`,firstLanternBefore:`You may have done this one already. Tap it to light its lantern.`,firstLight:`First light.`,dewAmount:`{n} dew`,dewLabel:`{n} dew in all`,carryOn:`Carry on`,journeyOffer:`Every lantern you light gives {spirit} a journey. There is mist all around the grove. Shall it go and look?`,sendOut:`Send {spirit} out`,goneTo:`{spirit} has gone to {place}. {back}`,backSoon:`Back in a couple of minutes.`,backInAnHour:`Back in about an hour.`,backByMorning:`Back by morning.`,backThisAfternoon:`Back this afternoon.`,backByEvening:`Back by evening.`,installTitle:`Keep the grove on your Home Screen.`,installShow:`Show me how`,notNow:`Not now`,installIos1:`Tap Share, at the bottom of Safari.`,installIos2:`Choose Add to Home Screen.`,installIos3:`Open Grove from your Home Screen.`,installOther1:`Open the browser's menu.`,installOther2:`Choose Add to Home screen, or Install app.`,installOther3:`Open Grove from your Home screen.`,installDone:`Done`,stageCount:`{n} of {m}`,journeysWaitingOne:`1 journey waiting`,journeysWaitingMany:`{n} journeys waiting`,lightIt:`Light it`,seeFound:`See what it found`,journeyFor:`A journey for {spirit}`,homeFrom:`{spirit} is back from {place}.`,foundSatchel:`It found a woven satchel, to carry things home in.`,mistCleared:`The mist has cleared over {place}.`,darkLanternNear:`Close by, a lantern has gone dark, and someone is asleep inside.`,lookAtMap:`Look at the map`,keepIt:`Keep it`,dockLabel:`Places`,dockGrove:`Grove`,dockMap:`Map`,dockShop:`Shop`,dockBook:`Book`,mapTitle:`The land around the grove.`,mapSoon:`The mist is thick out here still. The map is being drawn.`,shopTitle:`Shop`,shopSoon:`The shelves are being filled.`,bookTitle:`Book`,bookSoon:`The first pages are being bound.`,menuGlow:`Its glow`,gearSatchel:`The woven satchel`,tmBringHome:`Bring the spirit home`};function Q(e,t={}){if(!Object.hasOwn(u3,e))throw Error(`No label called "${e}"`);return u3[e].replace(/\{(\w+)\}/g,(n,r)=>{if(!Object.hasOwn(t,r))throw Error(`Label "${e}" needs "${r}"`);return String(t[r])})}var d3=e=>e===1?Q(`lightsOne`):Q(`lightsMany`,{n:e}),f3={hollow:`dotResting`,filled:`dotTended`,glow:`dotFull`},p3=(e,t)=>Q(f3[e],{day:t}),m3=e=>Q(`keepsake${e[0].toUpperCase()}${e.slice(1)}`),h3={off:`storageOff`,newer:`storageNewer`,unreadable:`storageUnreadable`},g3=e=>Object.hasOwn(h3,e??``)?Q(h3[e]):null,_3={"empty-name":`errorEmptyName`,"duplicate-name":`errorDuplicateName`,"max-rituals":`errorMaxRituals`},v3=e=>Object.hasOwn(_3,e??``)?Q(_3[e]):null;function y3({daysTended:e,light:t}){return e<=0?Q(`postcardNew`):Q(`postcardCaption`,{n:e,lights:d3(t)})}var b3=e=>`lantern-grove-${e}.jpg`,x3=e=>`lantern-grove-backup-${e}.json`,S3={"not-a-grove-file":`backupNotGrove`,"newer-version":`backupNewer`},C3=e=>Object.hasOwn(S3,e??``)?Q(S3[e]):null,w3=e=>Q(`groveOf`,{spirit:e});function T3(e){return e.length<=1?e.join(``):`${e.slice(0,-1).join(`, `)} ${Q(`listAnd`)} ${e[e.length-1]}`}function E3(e){return e<=0?``:e===1?Q(`journeysWaitingOne`):Q(`journeysWaitingMany`,{n:e})}var D3=[`backSoon`,`backInAnHour`,`backByMorning`,`backThisAfternoon`,`backByEvening`],O3=e=>Q(D3.includes(e)?e:`backSoon`),k3=({spirit:e,place:t,returnKey:n})=>Q(`goneTo`,{spirit:e,place:t,back:O3(n)}),A3={moth:`kindMoth`,fox:`kindFox`,owl:`kindOwl`},j3=e=>Q(`wakeKind`,{kind:Q(A3[e]??`kindMoth`)}),M3=e=>e[0].toUpperCase()+e.slice(1),N3=(e,t)=>n=>Q(`${e}${M3(t.includes(n)?n:t[0])}`),P3=N3(`glow`,[`ember`,`honey`,`dew`,`leaf`,`petal`]),F3=N3(`strand`,[`water`,`moss`,`flame`]),I3=N3(`group`,[`done`,`morning`,`evening`]),L3=e=>e[0].toUpperCase()+e.slice(1),R3=e=>`greet${L3(e)}`;function z3(e,t){let n=t=>e.filter(e=>e.type===t),r=n(`stageUp`).at(-1),i=n(`fullGlow`).length>0,a=n(`welcomeBack`).at(-1),o=[],s=n(`ritualDone`);s.forEach((e,t)=>{let n=t===s.length-1&&!r&&!i;o.push({kind:`lit`,lantern:e.lantern,line:n?`ritualDone`:null,detail:{dew:e.dew,journey:!0}})}),r&&o.push({kind:`stage`,to:r.to,line:`stage${r.to}`}),i&&o.push({kind:`fullGlow`,line:r?null:`fullGlow`}),n(`ritualUndone`).length>0&&o.push({kind:`undo`,line:`undo`}),n(`spiritHome`).length>0&&o.push({kind:`home`});for(let{from:e,gear:t,cleared:r,shows:i}of n(`brought`))o.push({kind:`brought`,from:e,gear:t,cleared:r,shows:i,line:`homeAgain`});a?(o.push({kind:`welcome`,line:a.long?`welcomeBackLong`:`welcomeBack`}),a.keepsake&&o.push({kind:`keepsake`,keepsake:a.keepsake,line:`keepsake`})):n(`newDay`).length>0&&o.push({kind:`greet`,line:R3(t.timeOfDay)});for(let e of n(`chapter`))o.push({kind:`chapter`,id:e.id});return o}var B3={satchel:{found:`foundSatchel`,label:`gearSatchel`}},V3=e=>bn(e)?.name??``;function H3(e,t){let n=Object.hasOwn(B3,e.gear??``)?B3[e.gear]:null,r=[];n&&r.push(Q(n.found)),e.cleared&&r.push(Q(`mistCleared`,{place:V3(e.cleared)})),e.shows&&r.push(Q(`darkLanternNear`));let i=!!(e.cleared||e.shows);return{title:Q(`homeFrom`,{spirit:t.spiritName,place:V3(e.from)}),lines:r,earned:n?[{icon:o3[e.gear],text:Q(n.label)}]:[],button:Q(i?`lookAtMap`:`keepIt`),secondary:i?Q(`keepIt`):null}}var U3=2600,W3=6500;function G3(e){return Math.min(W3,Math.max(U3,1400+e.length*60))}var K3=[`grove`,`map`,`shop`,`book`],q3={grove:{label:`dockGrove`,icon:`trees`},map:{label:`dockMap`,icon:`map`},shop:{label:`dockShop`,icon:`building-store`},book:{label:`dockBook`,icon:`book`}};function J3(e){return K3.map(t=>({id:t,label:Q(q3[t].label),icon:q3[t].icon,current:t===e}))}function Y3(e,{onPlace:t}={}){let n=new Map,r=Z(`nav`,{class:`dock`,"aria-label":Q(`dockLabel`)},J3(`grove`).map(e=>{let r=Z(`button`,{class:`dock-place`,type:`button`,"aria-label":e.label,onclick:()=>t?.(e.id)},i3(e.icon),Z(`span`,{class:`dock-label`,text:e.label}));return n.set(e.id,r),r}));e.append(r),e.classList.add(`has-dock`);function i(e){for(let t of J3(e)){let e=n.get(t.id);e.classList.toggle(`is-current`,t.current),t.current?e.setAttribute(`aria-current`,`page`):e.removeAttribute(`aria-current`)}}function a(t){r.hidden=!!t,e.classList.toggle(`has-dock`,!t)}return i(`grove`),{setPlace:i,setHidden:a}}var X3=`modulepreload`,Z3=function(e,t){return new URL(e,t).href},Q3={},$3={},e6=function(e){return e.pathname.endsWith(`.css`)},t6=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},n6=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Z3(t,n);let r=s(t),i=e6(r);return t6(Q3,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?$3[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:X3,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete $3[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?($3[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},r6=`true`,i6=`false`,a6=r6===`true`,o6=i6===`true`;function s6(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u,d=async(e=!0)=>{await l,a6||u?.()};async function f(){if(`serviceWorker`in navigator){if(c=await n6(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)}),!c)return;if(u=()=>{c?.messageSkipWaiting()},!o6){if(a6)c.addEventListener(`activated`,e=>{(e.isUpdate||e.isExternal)&&(n?n():window.location.reload())}),c.addEventListener(`installed`,e=>{e.isUpdate||i?.()});else{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}return l=f(),d}var c6=18e5;function l6(){if(!(`serviceWorker`in navigator))return;let e=Date.now();s6({immediate:!0,onRegisteredSW(t,n){n&&document.addEventListener(`visibilitychange`,()=>{document.visibilityState!==`visible`||Date.now()-e<c6||(e=Date.now(),n.update().catch(()=>{}))})}})}var u6=`lantern-grove:v1:carried`,d6=!1,f6=()=>window.matchMedia?.(`(display-mode: standalone)`).matches===!0||navigator.standalone===!0;function p6(){let e=navigator.userAgent??``;return(/iPhone|iPad|iPod/.test(e)||/Macintosh/.test(e)&&navigator.maxTouchPoints>1)&&!f6()}var m6=()=>window.location.pathname+window.location.search;function h6(e){window.history.replaceState(window.history.state,``,m6()+`#g=`+e)}function g6(){Fr(window.location.hash)!==null&&window.history.replaceState(window.history.state,``,m6())}function _6(e){if(!p6())return!1;let t=e.exportCarry();if(!t)return d6=!1,g6(),!1;for(let e of document.querySelectorAll(`link[rel="manifest"]`))e.remove();return h6(t),d6=!0,!0}function v6(e){d6&&_6(e)}function y6(e,t,n={}){let{hash:r=window.location.hash,clear:i=g6}=n,a=Fr(r);if(a===null||(i(),!(n.standalone??f6())))return!1;let o=null;try{o=t.getItem(u6)}catch{}if(o===a)return!1;try{t.setItem(u6,a)}catch{}return e.importCarried(a)}function b6({needed:e=5,withinMs:t=2500}={}){let n=[];return{tap(r){return n=n.filter(e=>r-e<t),n.push(r),n.length<e?!1:(n=[],!0)}}}var x6=3+59.5/60,S6=e=>String(e).padStart(2,`0`);function C6(e){let t=Math.floor(e*60+1e-6)%1440;return`${S6(Math.floor(t/60))}:${S6(t%60)}`}function w6(e){let[t,n,r]=e.split(`-`).map(Number);return new Intl.DateTimeFormat(void 0,{weekday:`short`,day:`numeric`,month:`short`,timeZone:`UTC`}).format(new Date(Date.UTC(t,n-1,r)))}function T6(e,t,n,{onToggle:r,audio:i}={}){let a=null,o=null,s=null,c=(e,t,n=`chip is-small`)=>Z(`button`,{class:n,type:`button`,text:e,onclick:t}),l=(e,t)=>Z(`span`,{class:`tm-reading`},Z(`span`,{text:e}),t);function u(){let e=Z(`p`,{class:`tm-clock`}),n=Z(`input`,{class:`tm-slider`,type:`range`,min:0,max:23.75,step:.25,"aria-label":Q(`tmHour`)}),r=Z(`output`,{class:`tm-value`});n.addEventListener(`input`,()=>{r.textContent=C6(Number(n.value))}),n.addEventListener(`change`,()=>t.debug.setHour(Number(n.value)));let i=fn.map(e=>{let n=c(String(e.id),()=>t.debug.jumpToStage(e.id));return n.setAttribute(`aria-label`,`${Q(`tmStage`)} ${e.id}, ${e.name}`),n}),a=c(Q(`tmBringHome`),()=>t.debug.bringHome()),s=Z(`span`,{class:`tm-value`}),u=c(``,d),f=Z(`span`,{class:`tm-value`});return o={clock:e,hour:n,hourText:r,stages:i,bringHome:a,frame:s,quality:u,sound:f},Z(`section`,{class:`tm card`,"aria-label":Q(`tmTitle`)},Z(`div`,{class:`tm-head`},Z(`h2`,{class:`tm-title`,text:Q(`tmTitle`)}),e),Z(`p`,{class:`tm-note`,text:Q(`tmNote`)}),Z(`div`,{class:`tm-row`},c(Q(`tmNextDay`),()=>t.debug.advanceDays(1)),c(Q(`tmSkipThree`),()=>t.debug.advanceDays(4)),c(Q(`tmSkipFourteen`),()=>t.debug.advanceDays(15))),Z(`label`,{class:`tm-row`},Z(`span`,{text:Q(`tmHour`)}),n,r),Z(`div`,{class:`tm-row`},c(Q(`tmBeforeRollover`),()=>t.debug.setHour(x6)),c(Q(`tmAddLights`),()=>t.debug.addLights(5)),a),Z(`div`,{class:`tm-row`,role:`group`,"aria-label":Q(`tmStage`)},Z(`span`,{text:Q(`tmStage`)}),i),Z(`div`,{class:`tm-row tm-readings`},l(Q(`tmFrame`),s),u,l(Q(`tmSound`),f)),c(Q(`tmExit`),v,`button is-wide`))}function d(){n.autoQuality?(n.autoQuality=!1,n.setQuality(2)):n.quality>0?n.setQuality(n.quality-1):(n.autoQuality=!0,n.setQuality(2)),f()}function f(){if(!o)return;o.frame.textContent=n.frameMs===null?`…`:`${n.frameMs.toFixed(1)} ms`;let e=n.autoQuality?`${Q(`tmAuto`)} (${n.quality})`:String(n.quality);o.quality.textContent=`${Q(`tmQuality`)}: ${e}`}function p(){if(!o)return;let e=i?.context;o.sound.textContent=e?e.state:Q(`tmSoundWaiting`)}function m(){if(!o)return;let e=t.view();o.clock.textContent=`${Q(`tmGroveDay`)} ${w6(e.dayKey)}`,document.activeElement!==o.hour&&(o.hour.value=String(Math.floor(e.hour*4)/4)),o.hourText.textContent=C6(e.hour)}function h(){m(),f(),p()}function g(){if(!o)return;let e=t.view();o.stages.forEach((t,n)=>t.setAttribute(`aria-pressed`,String(n===e.stage))),o.bringHome.disabled=!e.journey?.away,h()}function _(){a||(t.enterSandbox(),a=u(),e.append(a),G4(a,{rise:-8}),g(),s=setInterval(h,500),r?.(!0))}function v(){a&&(clearInterval(s),a.remove(),a=null,o=null,t.exitSandbox(),r?.(!1))}return t.on(`changed`,g),{open:_,close:v,toggle:()=>a?v():_(),update:g,band(){if(!a||getComputedStyle(a).visibility===`hidden`)return 0;let e=window.innerWidth/2;return a.offsetLeft<e&&a.offsetLeft+a.offsetWidth>e?a.offsetTop+a.offsetHeight:0},get isOpen(){return a!==null}}}var E6=2800;function D6(e){let[t,n,r]=e.split(`-`).map(Number);return new Intl.DateTimeFormat(void 0,{weekday:`long`,timeZone:`UTC`}).format(new Date(Date.UTC(t,n-1,r)))}function O6(e){return{stage:e.stageName,count:e.nextStageAt==null?``:Q(`stageCount`,{n:e.light,m:e.nextStageAt}),fraction:Math.max(0,Math.min(1,e.stageFraction??0)),dew:e.dew??0,week:e.week??[]}}function k6(e,t,{onSecret:n,onMenu:r}={}){let i=b6(),a=Z(`span`,{class:`hud-stage`,onclick:()=>{i.tap(performance.now())&&n?.()}}),o=Z(`span`,{class:`hud-count`}),s=Z(`i`),c=Z(`span`,{"aria-hidden":`true`}),l=Z(`span`,{class:`sr-only`}),u=Array.from({length:7},()=>{let e=Z(`span`,{class:`sr-only`});return{node:Z(`li`,{class:`dot`},e),label:e}}),d=Z(`button`,{class:`icon-button hud-sound`,type:`button`,onclick:()=>t.updateSettings({sound:!t.view().settings.sound})}),f=Z(`header`,{class:`hud`},Z(`div`,{class:`hud-bar`},Z(`div`,{class:`hud-main`},Z(`p`,{class:`hud-line`},a,o),Z(`div`,{class:`hud-track`,"aria-hidden":`true`},s),Z(`ol`,{class:`week`,"aria-label":Q(`weekLabel`)},u.map(e=>e.node))),Z(`p`,{class:`hud-dew`},i3(`droplet`),c,l),d,Z(`button`,{class:`icon-button hud-menu`,type:`button`,"aria-label":Q(`menu`),onclick:()=>r?.()},i3(`menu-2`)))),p=Z(`div`,{class:`banner`,role:`status`,"aria-live":`polite`});e.append(f,p);let m=null;function h(){let e=t.view(),n=O6(e);a.textContent=n.stage,o.textContent=n.count,s.style.width=`${Math.round(n.fraction*100)}%`,c.textContent=String(n.dew),l.textContent=Q(`dewLabel`,{n:n.dew}),n.week.forEach((e,t)=>{let{node:n,label:r}=u[t];n.className=`dot is-${e.status}${e.isToday?` is-today`:``}${e.isFuture?` is-future`:``}`;let i=D6(e.key);r.textContent=e.isFuture?i:p3(e.status,i)});let r=e.settings.sound;r!==m&&(m=r,d.replaceChildren(i3(r?`volume`:`volume-off`)),d.setAttribute(`aria-label`,Q(r?`soundOn`:`soundOff`)))}let g=null;function _(e,t=``){clearTimeout(g);let n=Z(`div`,{class:`banner-card`},Z(`span`,{class:`banner-title`,text:e}),t&&Z(`span`,{class:`banner-detail`,text:t}));p.replaceChildren(n),G4(n,{rise:14}),g=setTimeout(()=>q4(n),E6)}let v=new Set;function y(t){if(!t||v.has(t))return;v.add(t);let n=Z(`div`,{class:`notice card`,role:`status`},Z(`p`,{class:`notice-text`,text:t}),Z(`button`,{class:`icon-button`,type:`button`,"aria-label":Q(`close`),onclick:()=>q4(n)},i3(`x`)));e.append(n),G4(n,{rise:-8})}return t.on(`changed`,h),h(),{update:h,announce:_,notice:y}}var A6={files:[{file:`src/assets/grove/lantern-a.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/lantern-a-moss.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from its clean lantern, moss added; background removed with bria/rmbg-3`},{file:`src/assets/grove/lantern-b.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/lantern-b-moss.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from its clean lantern, moss added; background removed with bria/rmbg-3`},{file:`src/assets/grove/lantern-c.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/lantern-c-moss.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from its clean lantern, moss added; background removed with bria/rmbg-3`},{file:`src/assets/grove/old-lantern.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/great-trunk.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/great-tree-leaf.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the bare great tree, in leaf; background removed with bria/rmbg-3`},{file:`src/assets/grove/broadleaf.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/broadleaf-2.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/broadleaf-3.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/pine.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/pine-2.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/pine-3.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/ferns.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/bush-1.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/bush-2.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/tuft.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/flower-pink.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/flower-cream.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/flower-lilac.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/flower-yellow.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/rock-1.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/rock-2.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/rock-3.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/hills-1.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/grove/hills-2.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/keepsakes/pebble.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/keepsakes/feather.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/keepsakes/acorn.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/keepsakes/shell.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/keepsakes/ribbon.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/keepsakes/bell.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/spirit/friend-blue.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/spirit/friend-peach.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/spirit/moth-idle.webp`,kind:`art`,made:`ai`,with:`The approved lantern-moth spirit, repainted in gouache with google/nano-banana-2.1/edit; background removed with bria/rmbg-3`},{file:`src/assets/spirit/moth-happy.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the approved gouache moth; background removed with bria/rmbg-3`},{file:`src/assets/spirit/moth-curious.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the approved gouache moth; background removed with bria/rmbg-3`},{file:`src/assets/spirit/moth-proud.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the approved gouache moth; background removed with bria/rmbg-3`},{file:`src/assets/spirit/moth-sleepy.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the approved gouache moth; background removed with bria/rmbg-3`},{file:`src/assets/spirit/moth-hop.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the approved gouache moth; background removed with bria/rmbg-3`},{file:`src/assets/spirit/moth-keepsake.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the approved gouache moth; background removed with bria/rmbg-3`},{file:`src/assets/spirit/moth-blink.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the approved gouache moth; background removed with bria/rmbg-3`},{file:`src/assets/spirit/grown-calm.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the approved gouache moth; background removed with bria/rmbg-3`},{file:`src/assets/spirit/grown-happy.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the approved gouache moth; background removed with bria/rmbg-3`},{file:`src/assets/spirit/grown-sleepy.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the approved gouache moth; background removed with bria/rmbg-3`},{file:`src/assets/spirit/grown-blink.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the approved gouache moth; background removed with bria/rmbg-3`},{file:`src/assets/spirit/fox-idle.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache fox; background removed with bria/rmbg-3`},{file:`src/assets/spirit/fox-blink.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache fox; background removed with bria/rmbg-3`},{file:`src/assets/spirit/fox-happy.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache fox; background removed with bria/rmbg-3`},{file:`src/assets/spirit/fox-curious.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache fox; background removed with bria/rmbg-3`},{file:`src/assets/spirit/fox-proud.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache fox; background removed with bria/rmbg-3`},{file:`src/assets/spirit/fox-sleepy.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache fox; background removed with bria/rmbg-3`},{file:`src/assets/spirit/fox-hop.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache fox; background removed with bria/rmbg-3`},{file:`src/assets/spirit/fox-keepsake.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache fox; background removed with bria/rmbg-3`},{file:`src/assets/spirit/fox-grown-calm.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache fox; background removed with bria/rmbg-3`},{file:`src/assets/spirit/fox-grown-blink.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache fox; background removed with bria/rmbg-3`},{file:`src/assets/spirit/fox-grown-happy.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache fox; background removed with bria/rmbg-3`},{file:`src/assets/spirit/fox-grown-sleepy.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache fox; background removed with bria/rmbg-3`},{file:`src/assets/spirit/owl-idle.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache owl; background removed with bria/rmbg-3`},{file:`src/assets/spirit/owl-blink.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache owl; background removed with bria/rmbg-3`},{file:`src/assets/spirit/owl-happy.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache owl; background removed with bria/rmbg-3`},{file:`src/assets/spirit/owl-curious.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache owl; background removed with bria/rmbg-3`},{file:`src/assets/spirit/owl-proud.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache owl; background removed with bria/rmbg-3`},{file:`src/assets/spirit/owl-sleepy.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache owl; background removed with bria/rmbg-3`},{file:`src/assets/spirit/owl-hop.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache owl; background removed with bria/rmbg-3`},{file:`src/assets/spirit/owl-keepsake.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache owl; background removed with bria/rmbg-3`},{file:`src/assets/spirit/owl-grown-calm.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache owl; background removed with bria/rmbg-3`},{file:`src/assets/spirit/owl-grown-blink.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache owl; background removed with bria/rmbg-3`},{file:`src/assets/spirit/owl-grown-happy.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache owl; background removed with bria/rmbg-3`},{file:`src/assets/spirit/owl-grown-sleepy.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the gouache owl; background removed with bria/rmbg-3`},{file:`src/assets/gear/satchel.webp`,kind:`art`,made:`ai`,with:`Painted with google/nano-banana-2.1/edit from the chosen gouache grove as a style reference; background removed with bria/rmbg-3`},{file:`src/assets/sound/murmur-calm-1.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-calm-2.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-calm-3.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-happy-1.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-happy-2.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-happy-3.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-curious-1.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-curious-2.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-curious-3.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-proud-1.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-proud-2.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-proud-3.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-sleepy-1.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-sleepy-2.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-sleepy-3.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-fox-calm-1.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-fox-calm-2.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-fox-calm-3.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-fox-happy-1.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-fox-happy-2.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-fox-happy-3.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-fox-curious-1.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-fox-curious-2.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-fox-curious-3.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-fox-proud-1.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-fox-proud-2.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-fox-proud-3.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-fox-sleepy-1.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-fox-sleepy-2.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-fox-sleepy-3.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-owl-calm-1.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-owl-calm-2.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-owl-calm-3.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-owl-happy-1.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-owl-happy-2.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-owl-happy-3.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-owl-curious-1.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-owl-curious-2.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-owl-curious-3.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-owl-proud-1.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-owl-proud-2.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-owl-proud-3.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-owl-sleepy-1.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-owl-sleepy-2.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/murmur-owl-sleepy-3.mp3`,kind:`voice`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a wordless creature murmur; levelled with ffmpeg`},{file:`src/assets/sound/ambience-day.mp3`,kind:`sound`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a looping ambience of a calm daytime forest; levelled with ffmpeg`},{file:`src/assets/sound/ambience-night.mp3`,kind:`sound`,made:`ai`,with:`Made with elevenlabs/sound-effects/v3 as a looping ambience of a calm forest at night; levelled with ffmpeg`},{file:`src/assets/sound/music-bed.mp3`,kind:`music`,made:`ai`,with:`Made with elevenlabs/music/v2.5 as a quiet instrumental piece; levelled with ffmpeg`}]},j6=[`art`,`voice`,`sound`,`music`],M6={art:`kindArt`,voice:`kindVoice`,sound:`kindSound`,music:`kindMusic`};function N6(e){let t=new Set((e?.files??[]).filter(e=>e.made===`ai`).map(e=>e.kind));return j6.filter(e=>t.has(e))}function P6(e){let t=N6(e);return t.length===0?Q(`aboutMadeNone`):Q(`aboutMadeAi`,{things:T3(t.map(e=>Q(M6[e])))})}function F6(e,{label:t,title:n=t,className:r=``}={}){let i=!0,a,o=new Promise(e=>{a=e}),s=Z(`h2`,{class:`dialog-title`,text:n}),c=Z(`div`,{class:`dialog-body`}),l=Z(`div`,{class:`card dialog-card ${r}`.trim(),role:`dialog`,"aria-modal":`true`,"aria-label":t,tabindex:`-1`},Z(`div`,{class:`dialog-head`},s,Z(`button`,{class:`icon-button`,type:`button`,"aria-label":Q(`close`),onclick:()=>p()},i3(`x`))),c),u=Z(`div`,{class:`dialog`,onclick:e=>{e.target===u&&p()}},l),d=e=>{e.key===`Escape`&&(e.preventDefault(),p())};e.append(u);let f=J4(u);window.addEventListener(`keydown`,d,!0),X4(u,.2),G4(l,{rise:16}),l.focus({preventScroll:!0});function p(){i&&(i=!1,window.removeEventListener(`keydown`,d,!0),f(),q4(u),a())}return{node:u,card:l,body:c,heading:s,close:p,closed:o,get isOpen(){return i}}}var I6=e=>e?.name===`AbortError`?`cancelled`:`unavailable`;function L6(e,t){let n=URL.createObjectURL(e),r=Z(`a`,{href:n,download:t,hidden:!0});document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e4)}async function R6(e,t,{title:n}={}){let r=new File([e],t,{type:e.type});if(window.matchMedia?.(`(pointer: coarse)`).matches&&navigator.canShare?.({files:[r]}))try{return await navigator.share({files:[r],title:n}),`shared`}catch(e){if(I6(e)===`cancelled`)return`cancelled`}return L6(e,t),`saved`}function z6(e){return new Promise(t=>{let n=Z(`input`,{type:`file`,accept:e,hidden:!0}),r=!1,i=e=>{r||(r=!0,n.remove(),t(e))};n.addEventListener(`change`,()=>i(n.files?.[0]??null)),n.addEventListener(`cancel`,()=>i(null)),document.body.append(n),n.click()})}function B6(e){return e===!0?`calm`:e===!1?`full`:`device`}var V6=e=>({calm:!0,full:!1})[e]??null,H6=e=>e.storageProblem===null&&!e.inSandbox,U6=[[`device`,`motionDevice`],[`calm`,`motionCalm`],[`full`,`motionFull`]],W6=()=>`0.3.0`;function G6(e,t,{onPostcard:n,onAddRitual:r}={}){let i=null,a=[],o=(e,...t)=>Z(`section`,{class:`menu-section`},e&&Z(`h3`,{class:`menu-heading`,text:e}),...t);function s(e,n){let r=Z(`button`,{class:`switch`,type:`button`,role:`switch`,"aria-label":e,onclick:()=>t.updateSettings({[n]:!t.view().settings[n]})});return a.push(()=>r.setAttribute(`aria-checked`,String(t.view().settings[n]))),Z(`div`,{class:`menu-row`},Z(`span`,{class:`menu-label`,text:e}),r)}function c(e,{text:t,yes:n,no:r,danger:i=!1,onYes:a}){let o=Z(`p`,{class:`form-error`,role:`alert`}),s=Z(`div`,{class:`confirm`,role:`group`},Z(`p`,{class:`menu-text`,text:t}),Z(`div`,{class:`sheet-actions`},Z(`button`,{class:`button is-quiet`,type:`button`,text:r,onclick:()=>s.remove()}),Z(`button`,{class:`button${i?` is-danger`:``}`,type:`button`,text:n,onclick:()=>a(o)})),o);e.querySelector(`.confirm`)?.remove(),e.append(s),s.querySelector(`.button:last-child`).focus({preventScroll:!0})}function l({label:e,value:t,save:n}){let r=Z(`p`,{class:`form-error`,role:`alert`}),i=Z(`span`,{class:`menu-saved`,"aria-live":`polite`}),a=Z(`input`,{class:`field`,type:`text`,value:t,maxlength:24,"aria-label":e,autocomplete:`off`,enterkeyhint:`done`}),o=t,s=null;function c(){if(a.value!==o){r.textContent=``;try{o=n(a.value),a.value=o,i.textContent=Q(`saved`),clearTimeout(s),s=setTimeout(()=>{i.textContent=``},1600)}catch(e){let t=v3(e.message);if(!t)throw e;r.textContent=t,a.value=o}}}return a.addEventListener(`change`,c),a.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),c(),a.blur())}),Z(`div`,{class:`menu-field`},Z(`div`,{class:`form-row`},a,i),r)}function u(){let e=[s(Q(`menuSound`),`sound`)];return navigator.audioSession&&e.push(s(Q(`menuSoundSilent`),`alwaysAudible`)),o(null,...e)}function d(){let e=U6.map(([e,n])=>{let r=Z(`button`,{class:`chip`,type:`button`,text:Q(n),onclick:()=>t.updateSettings({reducedMotion:V6(e)})});return a.push(()=>r.setAttribute(`aria-pressed`,String(B6(t.view().settings.reducedMotion)===e))),r});return o(Q(`menuMotion`),Z(`div`,{class:`chips`,role:`group`,"aria-label":Q(`menuMotion`)},e))}function f(){let e=Z(`span`,{class:`menu-text`,"aria-live":`polite`}),n=Tn.map(e=>{let n=Z(`button`,{class:`glow-swatch`,type:`button`,style:`--glow: ${Rr[e].lantern}`,"aria-label":P3(e),onclick:()=>t.setGlow(e)});return a.push(()=>n.setAttribute(`aria-pressed`,String(t.view().glow===e))),n});return a.push(()=>{e.textContent=P3(t.view().glow)}),[Z(`div`,{class:`menu-row`},Z(`h3`,{class:`menu-heading`,text:Q(`menuGlow`)}),e),Z(`div`,{class:`glow-swatches`,role:`group`,"aria-label":Q(`menuGlow`)},n)]}function p(){return o(Q(`menuSpirit`),l({label:Q(`menuSpirit`),value:t.view().spiritName,save:e=>(t.renameSpirit(e),t.view().spiritName)}),...f())}function m(){let e=Z(`div`,{class:`menu-rituals`});function n(){let{rituals:i}=t.view();e.replaceChildren(...i.map(e=>{let r=Z(`div`,{class:`menu-ritual`}),i=Z(`button`,{class:`button is-quiet is-small`,type:`button`,text:Q(`ritualLetGo`),onclick:()=>c(r,{text:Q(`ritualLetGoAsk`,{name:e.name}),yes:Q(`ritualLetGoYes`),no:Q(`undoCancel`),onYes:()=>{t.removeRitual(e.id),n()}})});return r.append(Z(`div`,{class:`menu-ritual-line`},l({label:Q(`ritualName`,{name:e.name}),value:e.name,save:n=>(t.renameRitual(e.id,n),t.view().rituals.find(t=>t.id===e.id).name)}),i)),r})),i.length<or&&e.append(Z(`button`,{class:`button is-quiet is-wide`,type:`button`,text:Q(`lanternAdd`),onclick:()=>{x(),r?.()}}))}return n(),o(Q(`menuRituals`),e)}function h(){let e=t.view(),n=Z(`div`,{class:`menu-actions`});return n.append(Z(`button`,{class:`button is-quiet is-wide`,type:`button`,text:Q(`backupSave`),onclick:()=>{R6(new Blob([t.exportJSON()],{type:`application/json`}),x3(t.view().dayKey),{title:Q(`appName`)})}})),H6(e)&&n.append(Z(`button`,{class:`button is-quiet is-wide`,type:`button`,text:Q(`backupOpen`),onclick:()=>c(n,{text:Q(`backupAsk`),yes:Q(`backupChoose`),no:Q(`backupKeepMine`),onYes:async e=>{let n=await z6(`.json,application/json`);if(n){try{t.importJSON(await n.text())}catch(t){let n=C3(t.message);if(!n)throw t;e.textContent=n;return}window.location.reload()}}})})),o(Q(`menuBackup`),Z(`p`,{class:`menu-text`,text:Q(`backupNote`)}),n)}function g(){let e=Z(`div`,{class:`menu-actions`});return e.append(Z(`button`,{class:`button is-quiet is-wide`,type:`button`,text:Q(`menuStartOver`),onclick:()=>c(e,{text:Q(`startOverAsk`),yes:Q(`menuStartOver`),no:Q(`startOverNo`),danger:!0,onYes:()=>{t.reset(),window.location.reload()}})})),o(null,e)}function _(){let e=_6(t),n=[Q(`aboutInstall`)];return!e&&p6()&&t.view().light>0&&n.push(Q(`menuInstallBackup`)),o(Q(`menuInstall`),...n.map(e=>Z(`p`,{class:`menu-text`,text:e})))}function v(){let e=[Q(`aboutWhat`),Q(`aboutPrivate`),P6(A6)];return o(Q(`menuAbout`),...e.map(e=>Z(`p`,{class:`menu-text`,text:e})),Z(`p`,{class:`menu-text is-small`,text:Q(`aboutVersion`,{version:W6()})}))}function y(){if(i){i.heading.textContent=w3(t.view().spiritName);for(let e of a)e()}}function b(){if(i)return;a=[],i=F6(e,{label:Q(`menu`),title:w3(t.view().spiritName),className:`menu`});let r=[];n&&r.push(Z(`button`,{class:`button is-wide`,type:`button`,text:Q(`menuPostcard`),onclick:()=>{x(),n()}})),r.push(u(),d(),p(),m(),h()),H6(t.view())&&r.push(g()),f6()||r.push(_()),r.push(v()),i.body.append(...r),y(),i.closed.then(()=>{i=null})}function x(){i?.close()}return t.on(`changed`,y),{open:b,close:x,get isOpen(){return i!==null}}}function K6({covered:e=0,picture:t,trayTop:n}){return{top:Math.max(0,e),bottom:Math.max(0,t.bottom-n)}}var q6=[`share-2`,`square-plus`,`home`];function J6(e,t){return new Promise(n=>{let r=!1,i=()=>{};function a(){r||(r=!0,i(),q4(d),t.view().firstStep===`install`&&t.finishStep(`install`),n())}let o=p6()?`installIos`:`installOther`,s=Z(`ol`,{class:`install-steps`,hidden:!0},q6.map((e,t)=>Z(`li`,{},i3(e),Z(`span`,{text:Q(`${o}${t+1}`)})))),c=Z(`button`,{class:`button is-ghost card-secondary`,type:`button`,text:Q(`notNow`),onclick:a}),l=Z(`button`,{class:`button card-button`,type:`button`,text:Q(`installShow`),onclick:()=>{s.hidden?(s.hidden=!1,G4(s,{rise:6}),l.textContent=Q(`installDone`),c.remove(),_6(t)):a()}}),u=Z(`div`,{class:`cele-card`},Z(`h2`,{class:`card-title`,text:Q(`installTitle`)}),s,l,c),d=Z(`section`,{class:`cele`,role:`dialog`,"aria-modal":`true`,"aria-label":Q(`installTitle`)},Z(`div`,{class:`cele-column`},u));e.append(d),i=J4(d),X4(d,.3),G4(u,{rise:14}),l.focus({preventScroll:!0})})}function Y6(e,t,{lastLabel:n=Q(`backToGrove`)}={}){return new Promise(r=>{let i=t.pages.length-1,a=0,o=!1,s=Z(`p`,{class:`story-text`,"aria-live":`polite`}),c=t.pages.map(()=>Z(`i`)),l=Z(`button`,{class:`button is-ghost`,type:`button`,text:Q(`skip`),onclick:m}),u=Z(`button`,{class:`button`,type:`button`,onclick:p}),d=Z(`section`,{class:`story`,role:`dialog`,"aria-modal":`true`,"aria-label":t.title},Z(`div`,{class:`story-card`},Z(`p`,{class:`story-title`,text:t.title}),s,Z(`div`,{class:`story-foot`},Z(`div`,{class:`story-dots`,"aria-hidden":`true`},t.pages.length>1?c:[]),Z(`div`,{class:`story-actions`},l,u))));function f(){s.textContent=t.pages[a],c.forEach((e,t)=>e.classList.toggle(`is-on`,t===a)),u.textContent=a===i?n:Q(`next`),l.hidden=a===i,G4(s,{rise:6})}function p(){if(a===i)return m();a++,f()}function m(){o||(o=!0,e.classList.remove(`has-story`),h(),q4(d),r())}e.append(d),e.classList.add(`has-story`);let h=J4(d);X4(d,.5),f(),u.focus({preventScroll:!0})})}function X6(e,t,n,{speak:r,chimes:i,onLayout:a,whenQuiet:o}={}){let s=!1,c=!1,l=null,u=typeof ResizeObserver>`u`?null:new ResizeObserver(()=>a?.());function d(t,n=`onboard`){let r=Z(`div`,{class:n},t);return e.append(r),G4(t),l=t,u?.observe(t),a?.(),r}function f(e){l&&u?.unobserve(l),l=null,q4(e),a?.()}let p=(e,t)=>Z(`h2`,{class:`onboard-title`,text:Q(e,t)});async function m(){let{companion:r,stage:i}=n;r.setAwake(!1);let a=W4()?null:r4(1,0,{duration:10,ease:`easeOut`,onUpdate:e=>i.setSway(e*.85,e*-.7)});await Y6(e,ai.find(e=>e.trigger.type===`firstRun`),{lastLabel:Q(`stepIn`)}),a?.stop(),i.setSway(0,0),t.finishStep(`story`)}let h=null;function g(){return new Promise(e=>{let{companion:a}=n,o=t.view().spirit,s=!1,c=Z(`p`,{class:`onboard-name`}),l=Z(`p`,{class:`onboard-hint`}),u=Z(`button`,{class:`button is-wide`,type:`button`,onclick:v}),m=Lr.map(e=>Z(`button`,{class:`spirit-light is-${e.kind}`,type:`button`,"aria-label":e.label,"aria-pressed":`false`,onclick:()=>_(e.kind)},Z(`i`)));function g(){let e=Lr.find(e=>e.kind===o)??Lr[0];m.forEach((t,n)=>t.setAttribute(`aria-pressed`,String(Lr[n].kind===e.kind))),c.textContent=e.label,l.textContent=e.line,u.textContent=j3(e.kind)}function _(e){s||(o=e,h={spirit:o},a.setKind(o),a.setAwake(!1),g())}async function v(){s||(s=!0,h=null,t.chooseSpirit(o),f(y),a.setAwake(!0),a.hop(),i?.lantern(1),r?.(`wake`),await Y4(2200),t.finishStep(`spirit`),e())}h={spirit:o},a.setKind(o),a.setAwake(!1),g();let y=d(Z(`div`,{class:`card onboard-card`},p(`spiritPrompt`),Z(`div`,{class:`spirit-lights`,role:`group`,"aria-label":Q(`spiritPrompt`)},m),Z(`div`,{class:`onboard-about`,"aria-live":`polite`},c,l),u,Z(`p`,{class:`onboard-small`,text:Q(`spiritOthers`)})))})}function _(){return new Promise(e=>{let n=!1,r=Z(`p`,{class:`form-error`,role:`alert`}),i=Z(`input`,{class:`field`,type:`text`,value:t.view().spiritName,maxlength:24,placeholder:Q(`namePlaceholder`),"aria-label":Q(`namePrompt`),autocomplete:`off`,autocapitalize:`words`,enterkeyhint:`done`}),a=Z(`button`,{class:`button is-quiet`,type:`button`,text:Q(`nameShuffle`),onclick:()=>{r.textContent=``,i.value=Hr(i.value)}}),o=d(Z(`form`,{class:`card onboard-card`,onsubmit:a=>{if(a.preventDefault(),n)return;let s=_n(i.value);s===``?(r.textContent=Q(`errorEmptyName`),i.focus()):(n=!0,t.renameSpirit(s),f(o),t.finishStep(`name`),e())}},p(`namePrompt`),Z(`div`,{class:`form-row`},i,a),Z(`p`,{class:`onboard-hint`,text:Q(`nameHint`)}),r,Z(`button`,{class:`button is-wide`,type:`submit`,text:Q(`nameConfirm`)})))})}function v(){return new Promise(e=>{let r=!1,i=Tn.map(e=>Z(`button`,{class:`glow-swatch`,type:`button`,style:`--glow: ${Rr[e].lantern}`,"aria-label":P3(e),"aria-pressed":`false`,onclick:()=>c(e)})),a=Z(`p`,{class:`onboard-name`,"aria-live":`polite`});function o(){let e=t.view().glow;i.forEach((t,n)=>t.setAttribute(`aria-pressed`,String(Tn[n]===e))),a.textContent=P3(e)}h={ember:!0};let s=()=>n.lanterns.set(0,`ember`);function c(e){r||(t.setGlow(e),n.lanterns.flare(0),o())}s(),o();let l=d(Z(`div`,{class:`card onboard-card`},p(`glowPrompt`),Z(`div`,{class:`glow-swatches`,role:`group`,"aria-label":Q(`glowPrompt`)},i),a,Z(`button`,{class:`button is-wide`,type:`button`,text:Q(`glowConfirm`),onclick:()=>{r||(r=!0,h=null,f(l),t.finishStep(`glow`),e())}})))})}function y(){return new Promise(e=>{let n=t.view().rituals.map(e=>({name:e.name,strand:e.strand,icon:e.icon})),r=En[0],i=!1,a=Z(`p`,{class:`form-error`,role:`alert`}),o=e=>{a.textContent=e?v3(e)??``:``},s=e=>Z(`span`,{class:`chip-strand strand-${e}`,"aria-hidden":`true`},i3(a3[e])),c=(e,t)=>Z(`button`,{class:`chip ritual-chip`,type:`button`,"aria-label":`${e.name}, ${F3(e.strand)}`,"aria-pressed":`false`,onclick:t},i3(e.icon??`leaf`),Z(`span`,{class:`chip-name`,text:e.name}),s(e.strand)),l=sr.map(e=>({ritual:e,node:c(e,()=>v(e))})),u=Z(`div`,{class:`chips`}),m=Z(`button`,{class:`button is-wide`,type:`button`,text:Q(`begin`),disabled:!0,onclick:S}),h=e=>n.some(t=>vn(t.name,e.name)),g=e=>sr.some(t=>vn(t.name,e.name));function _(){for(let{ritual:e,node:t}of l)t.setAttribute(`aria-pressed`,String(h(e)));u.replaceChildren(...n.filter(e=>!g(e)).map(e=>{let t=c(e,()=>v(e));return t.setAttribute(`aria-pressed`,`true`),t})),m.disabled=n.length===0}function v(e){if(!i){if(h(e))n=kr(n,e.name),o(null);else{let t=Or(n,{name:e.name,strand:e.strand,icon:e.icon});n=t.chosen,o(t.problem)}_()}}let y=Z(`input`,{class:`field`,type:`text`,maxlength:24,placeholder:Q(`ritualCustomPlaceholder`),"aria-label":Q(`groupOwn`),autocomplete:`off`,enterkeyhint:`done`}),b=En.map(e=>Z(`button`,{class:`chip is-small strand-pick strand-${e}`,type:`button`,"aria-label":F3(e),"aria-pressed":String(e===r),onclick:()=>{r=e,b.forEach((e,t)=>e.setAttribute(`aria-pressed`,String(En[t]===r)))}},i3(a3[e]),Z(`span`,{text:F3(e)})));function x(){if(i)return;let e=_n(y.value),t=sr.find(t=>vn(t.name,e)),a=Or(n,t?{name:t.name,strand:t.strand,icon:t.icon}:{name:e,strand:r,icon:Dn});n=a.chosen,o(a.problem),a.problem||(y.value=``),_(),!a.problem&&!t&&u.lastElementChild?.scrollIntoView({block:`nearest`})}function S(){if(!(i||n.length===0)){i=!0;for(let e of t.view().rituals)h(e)||t.removeRitual(e.id);for(let e of n)t.view().rituals.some(t=>vn(t.name,e.name))||t.addRitual(e);f(C),t.finishStep(`rituals`),e()}}_();let C=d(Z(`div`,{class:`card onboard-card is-tall`},p(`ritualsPrompt`),Z(`div`,{class:`onboard-scroll`},cr.map(e=>Z(`section`,{class:`ritual-group`},Z(`h3`,{class:`ritual-heading`,text:I3(e)}),Z(`div`,{class:`chips`},l.filter(({ritual:t})=>t.group===e).map(({node:e})=>e)))),Z(`section`,{class:`ritual-group`},Z(`h3`,{class:`ritual-heading`,text:Q(`groupOwn`)}),Z(`form`,{class:`form-row`,onsubmit:e=>{e.preventDefault(),x()}},y,Z(`button`,{class:`button is-quiet`,type:`submit`,text:Q(`ritualAdd`)})),Z(`div`,{class:`strand-row`,role:`group`,"aria-label":Q(`strandPrompt`)},Z(`span`,{class:`strand-ask`,text:Q(`strandPrompt`)}),b),u)),a,m))})}let b=()=>t.view().lanterns.some(e=>e.state===`lit`);async function x(){if(!b()){let e=d(Z(`p`,{class:`first-line`,role:`status`,text:Q(`firstLanternBefore`)}),`first-top`);await new Promise(e=>{let n=t.on(`ritualDone`,()=>{n(),e()})}),f(e),await Y4(60),await o?.(),await Y4(W4()?900:2400)}if(!b())return;let n=t.view();await l3(e,{picture:un(n.spirit,`happy`,1),title:Q(`firstLight`),earned:[{icon:`droplet`,text:Q(`dewAmount`,{n:n.dew})}],button:Q(`carryOn`)}),t.view().firstStep===`lantern`&&t.finishStep(`lantern`)}function S(){return new Promise(e=>{let r=()=>{t.view().firstStep===`journey`&&t.finishStep(`journey`),e()};if(!t.view().journey.canSendFirst){r();return}let i=!1,a=Z(`p`,{class:`onboard-title`,"aria-live":`polite`,text:Q(`journeyOffer`,{spirit:t.view().spiritName})}),o=Z(`button`,{class:`button is-wide`,type:`button`,text:Q(`sendOut`,{spirit:t.view().spiritName}),onclick:s});async function s(){if(i){if(o.disabled)return;o.disabled=!0,f(c),r();return}i=!0,o.disabled=!0,t.sendFirstJourney(),await n.sendOff();let{spiritName:e,journey:s}=t.view();s.away?(a.textContent=k3({spirit:e,place:s.away.name,returnKey:s.away.returnKey}),o.textContent=Q(`carryOn`),o.disabled=!1,o.focus({preventScroll:!0})):(f(c),r())}let c=d(Z(`div`,{class:`card onboard-card`},a,o))})}let C={story:m,spirit:g,name:_,glow:v,rituals:y,lantern:x,journey:S,install:()=>J6(e,t)};async function w(){s=!0;try{for(let e=t.view().firstStep;e!==`done`;e=t.view().firstStep)c=!Er(e),await C[e]()}finally{c=!1,s=!1}}return{run:w,tap(){return c},get active(){return s},get preview(){return h},band(){if(!l)return 0;let e=window.innerWidth/2;return l.offsetLeft<e&&l.offsetLeft+l.offsetWidth>e?l.offsetTop+l.offsetHeight:0}}}var Z6={map:{title:`mapTitle`,soon:`mapSoon`},shop:{title:`shopTitle`,soon:`shopSoon`},book:{title:`bookTitle`,soon:`bookSoon`}};function Q6(e){let t=null,n=`grove`;function r(){t&&q4(t),t=null,n=`grove`,e.classList.remove(`has-page`)}function i(i){if(!Object.hasOwn(Z6,i)){r();return}if(i===n)return;t&&t.remove();let a=Z6[i],o=Z(`h1`,{class:`page-title`,text:Q(a.title),tabindex:`-1`});t=Z(`section`,{class:`page page-${i}`,"aria-label":Q(a.title)},Z(`header`,{class:`page-head`},o),Z(`div`,{class:`page-body`},Z(`p`,{class:`page-soon`,text:Q(a.soon)}))),n=i,e.append(t),e.classList.add(`has-page`),G4(t,{rise:0}),o.focus({preventScroll:!0})}return{open:i,close:r,get current(){return n}}}var $6={width:1200,height:1500},eb={x:60,y:60,width:1080,height:1170,radius:28},tb=`#fbf6ea`,nb=`#2a2d3a`,rb=`#5a5f73`,ib=`'Nunito Variable', ui-rounded, system-ui, sans-serif`;function ab(e){let[t,n,r]=e.split(`-`).map(Number);return new Intl.DateTimeFormat(void 0,{day:`numeric`,month:`long`,year:`numeric`,timeZone:`UTC`}).format(new Date(Date.UTC(t,n-1,r)))}function ob(e,t,{size:n,weight:r,maxWidth:i}){let a=n;do e.font=`${r} ${a}px ${ib}`,a-=2;while(e.measureText(t).width>i&&a>20)}function sb(e,t){let n=document.createElement(`canvas`);n.width=$6.width,n.height=$6.height;let r=n.getContext(`2d`);r.fillStyle=tb,r.fillRect(0,0,$6.width,$6.height),r.save(),r.beginPath(),r.roundRect(eb.x,eb.y,eb.width,eb.height,eb.radius),r.clip(),r.drawImage(e,eb.x,eb.y,eb.width,eb.height),r.restore();let i=$6.width/2,a=eb.width-40;r.textAlign=`center`,r.textBaseline=`alphabetic`,r.fillStyle=nb,ob(r,y3(t),{size:58,weight:800,maxWidth:a}),r.fillText(y3(t),i,1330),r.fillStyle=rb;let o=`${w3(t.spiritName)} · ${ab(t.dayKey)}`;return ob(r,o,{size:36,weight:700,maxWidth:a}),r.fillText(o,i,1404),n}var cb=e=>new Promise(t=>e.toBlob(t,`image/jpeg`,.9));function lb(e,t,n){async function r(){let r=F6(e,{label:Q(`postcardTitle`),className:`postcard`}),i=Z(`p`,{class:`menu-text`,role:`status`,text:Q(`postcardMaking`)});r.body.append(i);let a=null;try{await document.fonts?.ready;let e=t.view();a=await cb(sb(n.snapshot({width:eb.width,height:eb.height}),e))}catch(e){queueMicrotask(()=>{throw e})}if(!r.isOpen)return;if(!a){i.textContent=Q(`postcardProblem`);return}let o=URL.createObjectURL(a);r.closed.then(()=>setTimeout(()=>URL.revokeObjectURL(o),1e3));let s=window.matchMedia?.(`(pointer: coarse)`).matches,c=t.view();i.remove(),r.body.append(Z(`img`,{class:`postcard-image`,src:o,alt:y3(c),width:$6.width,height:$6.height}),Z(`button`,{class:`button is-wide`,type:`button`,text:Q(s?`postcardShare`:`postcardSave`),onclick:()=>R6(a,b3(c.dayKey),{title:w3(c.spiritName)})}),s&&Z(`p`,{class:`menu-text is-small`,text:Q(`postcardHold`)}))}return{open:r}}function ub(e){let t=e.journey??{waiting:0,away:null},n=E3(t.waiting??0);return t.away?{text:k3({spirit:e.spiritName,place:t.away.name,returnKey:t.away.returnKey}),icons:[],waiting:n}:{text:e.spiritName??``,icons:(e.gear??[]).filter(e=>Object.hasOwn(o3,e)).map(e=>o3[e]),waiting:n}}function db(e,t){let n=Z(`span`,{class:`spirit-line-text`}),r=Z(`span`,{class:`spirit-line-gear`,"aria-hidden":`true`}),i=Z(`span`,{class:`spirit-line-waiting`}),a=Z(`p`,{class:`spirit-line`},n,r,i);e.append(a);let o=``;function s(){let e=ub(t.view()),s=JSON.stringify(e);s!==o&&(o=s,n.textContent=e.text,r.replaceChildren(...e.icons.map(e=>i3(e))),i.textContent=e.waiting,a.hidden=e.text===``)}return s(),{node:a,update:s}}var fb=7e3;function pb(e){let t=e.firstStep!==void 0&&e.firstStep!==`done`,n=[],r=null;t?e.firstStep===`lantern`&&(r=e.firstLanternRitualId??null):e.next===`found`?n.push({kind:`action`,what:`found`,label:Q(`seeFound`)}):e.next===`send`?n.push({kind:`action`,what:`send`,label:Q(`sendOut`,{spirit:e.spiritName})}):e.next===`light`&&(r=e.lanterns.find(e=>e.ritualId!==null&&e.state!==`lit`)?.ritualId??null);for(let t of e.lanterns){let e=t.ritualId===null,i=`waiting`;e?i=`empty`:t.state===`lit`?i=`lit`:t.ritualId===r&&(i=`next`),n.push({kind:`ritual`,index:t.index,name:e?null:t.name,icon:e?`plus`:t.icon??`leaf`,strand:e?null:t.strand??null,state:i})}return n}function mb(e,t,{onToggle:n,onAction:r,onLayout:i}={}){let a=Z(`div`,{class:`sheet`}),o=Z(`div`,{class:`bottom`},a),s=db(o,t),c=Z(`button`,{class:`button tray-action`,type:`button`,onclick:()=>{K4(c),r?.(c.dataset.what)}}),l=Array.from({length:3},(e,t)=>{let r=Z(`span`,{class:`row-medallion`,"aria-hidden":`true`}),i=Z(`span`,{class:`row-strand`,"aria-hidden":`true`}),a=Z(`span`,{class:`row-name`}),o=Z(`span`,{class:`row-end`,"aria-hidden":`true`}),s=Z(`button`,{class:`row`,type:`button`,onclick:()=>{K4(s),n?.(t)}},r,i,a,o);return{node:s,medallion:r,strand:i,name:a,end:o,shown:``}}),u=Z(`div`,{class:`tray`,role:`group`,"aria-label":Q(`trayLabel`)},c,l.map(e=>e.node));if(o.append(u),e.append(o),i&&typeof ResizeObserver==`function`){let e=new ResizeObserver(()=>i());e.observe(u),e.observe(s.node)}let d=!1,f=null,p=null;function m(){s.update();let e=pb(t.view()),n=e.find(e=>e.kind===`action`);c.hidden=!n,n&&(c.textContent=n.label,c.dataset.what=n.what);for(let t of e){if(t.kind!==`ritual`)continue;let e=l[t.index];if(!e)continue;let n=JSON.stringify(t);n!==e.shown&&(e.shown=n,e.node.className=`row is-${t.state}${t.strand?` strand-${t.strand}`:``}`,e.medallion.replaceChildren(i3(t.icon)),e.strand.replaceChildren(...t.strand?[i3(a3[t.strand])]:[]),e.name.textContent=t.state===`empty`?Q(`lanternAdd`):t.name,t.state===`next`?e.end.replaceChildren(Z(`span`,{class:`row-light`,text:Q(`lightIt`)})):t.state===`lit`?e.end.replaceChildren(i3(`flame`)):e.end.replaceChildren(),e.node.setAttribute(`aria-label`,t.state===`empty`?Q(`lanternAdd`):Q(t.state===`lit`?`lanternLit`:`lanternLight`,{name:t.name})))}}function h(){clearTimeout(p),f&&=(q4(f),null)}function g(e,{closeAfterMs:t}={}){h(),f=e,a.append(e),G4(e),t&&(p=setTimeout(h,t))}function _(e){let n=Z(`button`,{class:`button`,type:`button`,text:Q(`undoCancel`),onclick:h}),r=Z(`button`,{class:`button is-quiet`,type:`button`,text:Q(`undoConfirm`),onclick:()=>{h(),t.undo(e)}});g(Z(`div`,{class:`card sheet-card`,role:`group`,"aria-label":Q(`undoPrompt`)},Z(`p`,{class:`sheet-text`,text:Q(`undoPrompt`)}),Z(`div`,{class:`sheet-actions`},r,n)),{closeAfterMs:fb}),n.focus({preventScroll:!0})}function v(){let e=new Set(t.view().rituals.map(e=>e.name.toLocaleLowerCase())),n=Z(`p`,{class:`form-error`,role:`alert`}),r=e=>{try{t.addRitual(e),h()}catch(e){let t=v3(e.message);if(!t)throw e;n.textContent=t}},i=Z(`input`,{class:`field`,type:`text`,maxlength:24,placeholder:Q(`ritualCustomPlaceholder`),"aria-label":Q(`ritualCustomPlaceholder`),autocomplete:`off`,enterkeyhint:`done`}),a=lr.filter(t=>!e.has(t.toLocaleLowerCase())).map(e=>Z(`button`,{class:`chip`,type:`button`,text:e,onclick:()=>r(e)}));g(Z(`div`,{class:`card sheet-card`,role:`group`,"aria-label":Q(`lanternAdd`)},Z(`div`,{class:`sheet-head`},Z(`h2`,{class:`sheet-title`,text:Q(`lanternAdd`)}),Z(`button`,{class:`icon-button`,type:`button`,"aria-label":Q(`close`),onclick:h},i3(`x`))),Z(`div`,{class:`chips`},a),Z(`form`,{class:`form-row`,onsubmit:e=>{e.preventDefault(),r(i.value)}},i,Z(`button`,{class:`button`,type:`submit`,text:Q(`ritualAdd`)})),n))}t.on(`changed`,m),t.on(`newDay`,h),m();function y(e){d=!!e,o.classList.toggle(`is-away`,d),d&&h()}function b(){return o.offsetParent===null?window.innerHeight:(s.node.hidden?u:s.node).getBoundingClientRect().top}return{update:m,askUndo:_,openAdd:v,dismiss:h,setHidden:y,top:b}}var hb=6e4,gb=!1;function _b(){try{let e=window.localStorage;return e.getItem(`lantern-grove:probe`),e}catch{let e=()=>{throw Error(`storage is not available`)};return{getItem:e,setItem:e,removeItem:e}}}function vb(){let e=new URLSearchParams(window.location.search).get(`quality`);if(e!==null&&/^[0-9]$/.test(e))return Math.min(2,Number(e))}var yb=document.getElementById(`ui`),bb=document.getElementById(`scene`),xb=_b(),$=mi({clock:dn(),storage:xb,env:{inTab:!f6(),installFirst:gb}});y6($,xb);var Sb=e(),Cb=c(Sb),wb=De(Sb),Tb=window.matchMedia(`(prefers-reduced-motion: reduce)`),Eb=()=>$.view().settings.reducedMotion??Tb.matches;function Db(){let e=$.view().firstStep;document.body.classList.toggle(`is-onboarding`,e!==`done`),document.body.classList.toggle(`is-choosing`,!Er(e))}Db();var Ob;try{let e=vb();Ob=V4(bb,{reducedMotion:Eb(),quality:e,autoQuality:e===void 0,onTap:o8})}catch(e){throw yb.append(Z(`p`,{class:`notice card`,role:`alert`,text:Q(`sceneUnavailable`)})),e}var kb=e3(yb,{floor:()=>jb.top()}),Ab=k6(yb,$,{onSecret:()=>{Mb.isOpen||l8()},onMenu:()=>c8()}),jb=mb(yb,$,{onToggle:i8,onAction:a8,onLayout:()=>Vb()}),Mb=T6(yb,$,Ob.stage,{onToggle:u8,audio:Sb}),Nb=lb(yb,$,Ob.stage),Pb=G6(yb,$,{onPostcard:()=>Nb.open(),onAddRitual:()=>jb.openAdd()}),Fb=X6(yb,$,Ob,{speak:Wb,chimes:Cb,onLayout:()=>Vb(),whenQuiet:n8}),Ib=Q6(yb),Lb=Y3(yb,{onPlace:zb}),Rb=null;function zb(e){if(jb.dismiss(),e===`grove`?Ib.close():(kb.hide(),Ib.open(e)),Lb.setPlace(Ib.current),jb.setHidden(Ib.current!==`grove`),Lb.setHidden(Mb.isOpen&&Ib.current===`grove`),Ib.current===`grove`&&Rb){let e=Rb;Rb=null,Wb(e)}}function Bb(){if(!kb.showing)return;let{stage:e,companion:t}=Ob;kb.place({head:e.worldToScreen(t.anchor(`head`)),feet:e.worldToScreen(t.anchor(`feet`)),side:e.worldToScreen(t.anchor(`side`))})}Ob.stage.onFrame(Bb);function Vb({animate:e=!0}={}){let t=Mb.band(),n=K6({covered:Math.max(t,Fb.band()),picture:bb.getBoundingClientRect(),trayTop:jb.top()});Ob.stage.setInsets(n,{animate:e}),yb.style.setProperty(`--tm-bottom`,`${t}px`)}window.addEventListener(`resize`,()=>Vb({animate:!1})),Vb({animate:!1});function Hb(){return new Promise(e=>{let t=Ob.stage.onFrame(()=>{Ob.stage.framed&&(t(),e())})})}var Ub=null;function Wb(e){if($.view().journey.away)return;let t=e?$.say(e):null;if(!t)return;let n=G3(t.text);kb.show(t.text,{ms:n}),Bb(),Ob.companion.setPose(t.mood),wb.murmur(t.mood,$.view().spirit),clearTimeout(Ub),Ub=setTimeout(()=>Ob.companion.setPose(`calm`),n)}var Gb=$.view().stage,Kb=[],qb=[],Jb=!1,Yb=[],Xb=()=>Kb.some(e=>e.type===`stageUp`)||qb.some(e=>e.kind===`stage`);function Zb({animate:e=!0}={}){let t=$.view();(!Xb()||t.stage<Gb)&&(Gb=t.stage),Ob.sync(Dr({...t,stage:Math.min(t.stage,Gb)},Fb.preview),{animate:e}),wb.setScene({night:Pe(t.hour).night})}function Qb(){let{settings:e}=$.view(),t=Eb();Sb.setMuted(!e.sound),Sb.setAlwaysAudible(e.alwaysAudible),U4(t),Ob.setReducedMotion(t),document.documentElement.classList.toggle(`is-calm`,t)}function $b(e){Kb.length===0&&queueMicrotask(e8),Kb.push(e)}function e8(){let e=Kb.splice(0);Er($.view().firstStep)&&(qb.push(...z3(e,$.view())),t8())}async function t8(){if(!Jb){for(Jb=!0;qb.length>0;){let e=qb.shift();try{await r8(e,qb.length>0)}catch(e){queueMicrotask(()=>{throw e})}}Jb=!1;for(let e of Yb.splice(0))e()}}function n8(){return new Promise(e=>{!Jb&&qb.length===0&&Kb.length===0?e():Yb.push(e)})}async function r8(e,t){let{companion:n}=Ob;switch(e.kind){case`lit`:{Ob.flare(e.lantern),Cb.lantern(e.lantern),n.hop();let r=!!e.detail?.dew&&$.view().firstStep===`done`;r&&Ab.announce(Q(`dewAmount`,{n:e.detail.dew}),e.detail.journey?Q(`journeyFor`,{spirit:$.view().spiritName}):``),Wb(e.line),t&&await Y4(r?1600:1e3);break}case`home`:Zb(),Cb.home(),t&&await Y4(1200);break;case`brought`:{let r=$.view(),i=H3(e,r);kb.hide(),jb.dismiss();let a=await l3(yb,{picture:un(r.spirit,`keepsake`,r.stage>=4?2:1),...i});i.secondary&&a===`button`?(Rb=e.line,zb(`map`)):(n.hop(),Wb(e.line),t&&await Y4(2600));break}case`stage`:Gb=Math.max(Gb,e.to),Zb(),Cb.stage(),Ab.announce(fn[e.to].name),n.hop(),Wb(e.line),t&&await Y4(3200);break;case`fullGlow`:Cb.fullGlow(),Ab.announce(Q(`fullGlow`));for(let e of $.view().lanterns)e.state===`lit`&&Ob.lanterns.flare(e.index);Wb(e.line),t&&await Y4(2600);break;case`welcome`:n.hop(),Wb(e.line),t&&await Y4(3200);break;case`keepsake`:Ab.announce(Q(`keepsakeFound`,{spirit:$.view().spiritName}),m3(e.keepsake)),Wb(e.line),n.setPose(`keepsake`),clearTimeout(Ub),Ub=setTimeout(()=>n.setPose(`calm`),3200),t&&await Y4(3200);break;case`undo`:case`greet`:Wb(e.line),t&&await Y4(2600);break;case`chapter`:{let t=ai.find(t=>t.id===e.id);if(!t||!$.view().dueChapters.includes(e.id))break;await Y4(600),kb.hide(),jb.dismiss();let n=Y6(yb,t);Vb(),await n,Vb(),$.markChapterSeen(e.id);break}}}function i8(e){let t=$.view().lanterns[e];t.ritualId===null?jb.openAdd():t.state===`lit`?jb.askUndo(t.ritualId):$.complete(t.ritualId)}function a8(e){jb.dismiss(),kb.hide(),e===`found`?$.receive():e===`send`&&(Wb(`sentOut`),$.sendFirstJourney(),Ob.sendOff())}function o8(e){if(Fb.active&&Fb.tap(e))return;let t=/^lantern-(\d)$/.exec(e??``);t?i8(Number(t[1])):e===`spirit`?(Ob.companion.hop(),Wb(`tap`)):jb.dismiss()}var s8=()=>yb.querySelector(`.story`)!==null;function c8(){!$.view().onboarded||s8()||Mb.isOpen||(jb.dismiss(),kb.hide(),Pb.open())}function l8(){!$.view().onboarded||s8()||Pb.isOpen||Mb.toggle()}function u8(e){qb.length=0,Rb=null,kb.hide(),jb.dismiss(),zb(`grove`),Lb.setHidden(e),document.body.classList.toggle(`tm-open`,e),Vb(),Zb()}window.addEventListener(`keydown`,e=>{if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey)return;e.key===`Escape`&&jb.dismiss();let t=e.target;!(t instanceof HTMLElement&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))&&e.key.toLowerCase()===`t`&&l8()});function d8(){$.open(),Zb(),Ab.update(),jb.update()}document.addEventListener(`visibilitychange`,()=>{wb.setScene({visible:document.visibilityState===`visible`}),document.visibilityState===`visible`&&d8()}),window.addEventListener(`pageshow`,e=>{e.persisted&&d8()}),setInterval(d8,hb);for(let e of[`pointerdown`,`pointerup`,`keydown`])window.addEventListener(e,()=>{Sb.unlock()&&wb.start($.view().spirit)},{capture:!0,passive:!0});var f8=!1;$.on(`ritualDone`,()=>{f8||(f8=!0,navigator.storage?.persist?.().catch(()=>{}))});for(let e of[`ritualDone`,`ritualUndone`,`stageUp`,`fullGlow`,`newDay`,`welcomeBack`,`chapter`,`spiritLeft`,`spiritHome`,`brought`])$.on(e,$b);$.on(`changed`,()=>{Db(),Qb(),Zb(),v6($)}),$.on(`storageProblem`,e=>Ab.notice(g3(e.problem))),Tb.addEventListener(`change`,Qb),Qb(),Zb({animate:!1}),Ab.notice(g3($.view().storageProblem));async function p8(){$.view().onboarded||(await Fb.run(),await Hb()),$.open().some(e=>e.type===`newDay`)||qb.push({kind:`greet`,line:R3($.view().timeOfDay)}),t8()}p8(),l6();