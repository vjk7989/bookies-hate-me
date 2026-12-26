import{cr as e,lr as t,sr as n}from"./index-DIs6HPZr.js";var M=t(e(),1),i=[`TopLeft`,`TopRight`,`BottomRight`,`BottomLeft`];function a(e,t,n){let r=e.borderRadius;if(r&&!r.includes(`%`)&&!r.includes(` `)&&!r.includes(`/`))return Math.min(parseFloat(r)||0,t/2,n/2);let a=e.borderTopLeftRadius;return!a.includes(`%`)&&!a.includes(` `)&&a===e.borderTopRightRadius&&a===e.borderBottomRightRadius&&a===e.borderBottomLeftRadius?Math.min(parseFloat(a)||0,t/2,n/2):i.map(r=>{let[i=`0`,a=i]=e[`border${r}Radius`].split(` `);return{x:Math.max(0,u(i,t)),y:Math.max(0,u(a,n))}})}var o=e=>typeof e==`number`?e>0:e.some(e=>e.x>0&&e.y>0),s=(e,t)=>typeof e==`number`?Math.max(0,e-t):e.map(e=>({x:Math.max(0,e.x-t),y:Math.max(0,e.y-t)})),c=e=>!!e&&e!==`transparent`&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function l(e,t){let n=[],r=0,i=0;for(let a=0;a<e.length;a++){let o=e[a];o===`(`?r++:o===`)`?r--:o===t&&r===0&&(n.push(e.slice(i,a)),i=a+1)}return n.push(e.slice(i)),n.map(e=>e.trim()).filter(Boolean)}var u=(e,t)=>e.endsWith(`%`)?t*parseFloat(e)/100:parseFloat(e)||0;function d(e,t){if(!e)return t/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return n?t*Number(n[1])/100+(n[2]===`-`?-1:1)*Number(n[3]):/^-?[\d.]/.test(e)?u(e,t):e===`left`||e===`top`?0:e===`right`||e===`bottom`?t:t/2}function f(e,t,n){let[r,i,a,o]=l(e,` `);return o?[r===`right`?t-d(i,t):d(i,t),a===`bottom`?n-d(o,n):d(o,n)]:((r===`top`||r===`bottom`||i===`left`||i===`right`)&&([r,i]=[i,r]),[d(r,t),d(i,n)])}var p=new WeakMap;function m(e,t=``){let n=p.get(e);if(n&&n.key===t)return n.ok;let r=!1;try{let t=document.createElement(`canvas`);t.width=t.height=1;let n=t.getContext(`2d`,{willReadFrequently:!0});n&&(n.drawImage(e,0,0,1,1),n.getImageData(0,0,1,1),r=!0)}catch{}return p.set(e,{key:t,ok:r}),r}var h=new WeakMap;function g(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let n=h.get(e);if(!n){let t=n=new Set;h.set(e,t),e.addEventListener(`load`,()=>{h.delete(e),t.forEach(e=>e())},{once:!0})}return n.add(t),!1}var _=e=>{try{let t=new URL(e,location.href);return t.protocol===`data:`||t.protocol===`blob:`||t.origin===location.origin}catch{return!1}},v=new Map;function y(e){let t=v.get(e);return t||(v.size>200&&v.clear(),t=new Image,_(e)||(t.crossOrigin=`anonymous`),t.decoding=`async`,t.src=e,v.set(e,t)),t}function b(e,t,n,r,i,a,s){let c=s.objectFit,l=i.w,u=i.h;if(c!==`fill`){let e=Math.min(i.w/n,i.h/r),t=c===`cover`?Math.max(i.w/n,i.h/r):c===`none`?1:c===`scale-down`?Math.min(1,e):e;l=n*t,u=r*t}let[d,p]=f(s.objectPosition,i.w-l,i.h-u),m=o(a)||l>i.w+.5||u>i.h+.5;m&&(e.save(),e.beginPath(),e.roundRect(i.x,i.y,i.w,i.h,a),e.clip()),e.drawImage(t,i.x+d,i.y+p,l,u),m&&e.restore()}var ee=new WeakMap,te=!1;function x(e,t){let n=[];for(let r of e){let e=l(r,` `),i=[];for(;e.length&&/^-?[\d.]+(%|px)$/.test(e[e.length-1]);)i.unshift(e.pop());if(!e.length)continue;let a=e.join(` `).replace(/currentcolor/gi,t);i.length||n.push({color:a,at:null,px:!1});for(let e of i)n.push({color:a,at:parseFloat(e),px:e.endsWith(`px`)})}return n.length>1?n:null}function S(e,t){let n=/^url\((['"]?)(.*)\1\)$/.exec(e);if(n)return{kind:`url`,src:n[2]};let r=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!r)return null;let i=!!r[1],a=l(r[3],`,`),o=a[0]??``,s=o.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,``).trim(),c=s===``&&o!==``;if(r[2]===`linear`){let e=Math.PI,n=``,r=c;if(/^to\s/.test(s)){let t=/top/.test(s)?`t`:/bottom/.test(s)?`b`:``,i=/left/.test(s)?`l`:/right/.test(s)?`r`:``;t&&i?n=t+i:e={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[t||i]??Math.PI,r=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(s)){let t=parseFloat(s);e=s.endsWith(`turn`)?t*Math.PI*2:s.endsWith(`grad`)?t*Math.PI/200:s.endsWith(`rad`)?t:t*Math.PI/180,r=!0}let o=x(r?a.slice(1):a,t);return o&&{kind:`linear`,repeating:i,stops:o,angle:e,corner:n}}let u=c||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(s),[d=``,f=`center`]=u?s.split(/\s*\bat\s+/):[],p=d.match(/-?[\d.]+(px|%)/g)??[],m=x(u?a.slice(1):a,t);return m&&{kind:`radial`,repeating:i,stops:m,circle:/circle/.test(d)||p.length===1,extent:/(closest|farthest)-(side|corner)/.exec(d)?.[0]??`farthest-corner`,size:p,at:f}}var C=new Map;function w(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return n?`${n[1]} / 0)`:e}function T(e,t,n,r=1){let i=e.map(e=>e.at===null?null:e.px?e.at/Math.max(t,1e-6):e.at/100);i[0]===null&&(i[0]=0),i[i.length-1]===null&&(i[i.length-1]=1);for(let e=1;e<i.length;e++){if(i[e]===null){let t=e;for(;i[t]===null;)t++;let n=i[e-1],r=Math.max(i[t],n);for(let a=e;a<t;a++)i[a]=n+(r-n)*(a-e+1)/(t-e+1)}i[e]=Math.max(i[e],i[e-1])}let a=[];e.forEach((t,n)=>{let r=i[n],o=e[n-1],s=e[n+1],l=!c(t.color),u=l&&!!o&&c(o.color),d=l&&!!s&&c(s.color);u&&a.push([r,w(o.color)]),d&&a.push([r,w(s.color)]),!u&&!d&&a.push([r,t.color])});let o=a[0][0],s=a[a.length-1][0],l=s-o;if(n&&l>1e-4){let e=Math.floor(-o/l),t=Math.ceil((r-o)/l)-e;if(t>200)return null;let n=a;a=[];for(let r=e;r<e+t;r++)for(let[e,t]of n)a.push([e+r*l,t]);o+=e*l,s=o+t*l}let u=Math.max(s-o,.02/Math.max(t,1e-6));return{from:o,to:o+u,stops:a.map(([e,t])=>[Math.min(1,Math.max(0,(e-o)/u)),t])}}function ne(e,t,n,r){if(t.kind===`linear`){let i=t.angle;if(t.corner){let e=Math.atan2(r,n);i={tr:e,br:Math.PI-e,bl:Math.PI+e,tl:-e}[t.corner]??e}let a=Math.sin(i),o=Math.cos(i),s=Math.abs(n*a)+Math.abs(r*o),c=T(t.stops,s,t.repeating);if(!c)return;let l=e=>n/2+a*s*(e-.5),u=e=>r/2-o*s*(e-.5),d=e.createLinearGradient(l(c.from),u(c.from),l(c.to),u(c.to));for(let[e,t]of c.stops)d.addColorStop(e,t);e.fillStyle=d,e.fillRect(0,0,n,r);return}let[i,a]=f(t.at,n,r),o=[Math.abs(i),Math.abs(n-i)],s=[Math.abs(a),Math.abs(r-a)],c=t.extent.startsWith(`closest`)?Math.min:Math.max,l=c(...o),d=c(...s);if(t.size.length?(l=u(t.size[0],n),d=t.size[1]?u(t.size[1],r):l):t.circle?l=d=t.extent.endsWith(`corner`)?Math.hypot(l,d):c(l,d):t.extent.endsWith(`corner`)&&(l*=Math.SQRT2,d*=Math.SQRT2),l<.01||d<.01)return;let p=T(t.stops,l,t.repeating,Math.hypot(Math.max(...o)/l,Math.max(...s)/d));if(!p)return;let m=Math.max(0,l*p.from),h=e.createRadialGradient(0,0,m,0,0,Math.max(l*p.to,m+.001));for(let[e,t]of p.stops)h.addColorStop(e,t);e.save(),e.translate(i,a),e.scale(1,d/l),e.fillStyle=h,e.fillRect(-i,-a*l/d,n,r*l/d),e.restore()}function E(e,t,n,r,i,a,o,s){let c=t.textContent??``,l=c.replace(/\s+/g,` `).trim();if(!l)return;s.selectNodeContents(t);let u=[...s.getClientRects()].filter(e=>e.width>.5);if(!u.some(o))return;let d=n.textTransform;d===`uppercase`?l=l.toLocaleUpperCase(a):d===`lowercase`?l=l.toLocaleLowerCase(a):d===`capitalize`&&(l=l.replace(/(^|\s)(\S)/g,(e,t,n)=>t+n.toUpperCase()));let f=n.direction===`rtl`;e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,`letterSpacing`in e&&(e.letterSpacing=n.letterSpacing===`normal`?`0px`:n.letterSpacing),e.direction=f?`rtl`:`ltr`,e.textAlign=`left`,e.fillStyle=n.color,e.textBaseline=`alphabetic`;let p=e.measureText(`Hgİş`),m=p.fontBoundingBoxAscent,h=p.fontBoundingBoxDescent,g=e.measureText(` `).width,_=l.split(` `),v=0;return u.forEach((t,n)=>{let a=``;if(n===u.length-1)a=_.slice(v).join(` `);else for(;v<_.length;){let n=a?`${a} ${_[v]}`:_[v];if(a&&e.measureText(n).width>t.width+1)break;a=n,v++}if(!a||!o(t))return;let s=n===0&&!f&&/^\s/.test(c)&&t.width-e.measureText(a).width>g*.5?g:0,l=t.top-i+(t.height-(m+h))/2+m;e.fillText(a,t.left-r+s,l)}),u}var D;function re(e,t){let n=e.maskImage||e.webkitMaskImage;if(!n||n===`none`||!n.includes(`gradient(`)||l(n,`,`).length!==1)return null;let r=e.maskSize||`auto`,i=e.maskPosition||`0% 0%`;if(r!==`auto`&&r!==`auto auto`||!/^(0%|0px) (0%|0px)$/.test(i))return null;let a=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n)?t.w:t.h,o=n.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(e,t,n,r)=>`${a*Number(t)/100+(n===`-`?-1:1)*Number(r)}px`);if(o.includes(`calc(`))return null;let s=S(o,e.color);return s&&s.kind!==`url`?s:null}var O=[],ie=0;function ae(e,t,n,r){let i=e.getTransform(),a=Math.max(0,Math.floor(t.x*i.a+i.e)),o=Math.max(0,Math.floor(t.y*i.d+i.f)),s=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*i.a+i.e))-a,c=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*i.d+i.f))-o;if(s<1||c<1)return;let l=O[ie]??=[document.createElement(`canvas`),document.createElement(`canvas`)],[u,d]=l.map(e=>(e.width=s,e.height=c,e.getContext(`2d`)));if(!u||!d)return void r();u.drawImage(e.canvas,a,o,s,c,0,0,s,c),e.save(),e.beginPath(),e.rect(t.x,t.y,t.w,t.h),e.clip(),ie++;try{r()}finally{ie--,e.restore()}d.drawImage(e.canvas,a,o,s,c,0,0,s,c);try{for(let[e,r]of[[u,`destination-out`],[d,`destination-in`]])e.globalCompositeOperation=r,e.setTransform(i.a,0,0,i.d,i.e-a+t.x*i.a,i.f-o+t.y*i.d),ne(e,n,t.w,t.h),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation=`source-over`}catch{return}e.save(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.filter=`none`,e.clearRect(a,o,s,c),e.drawImage(l[0],a,o),e.globalCompositeOperation=`lighter`,e.drawImage(l[1],a,o),e.restore()}function oe(e,t){let n=e.position!==`static`,r=(n||t)&&e.zIndex!==`auto`&&parseInt(e.zIndex,10)||0;return r?[r<0?0:3,r]:[n||e.opacity!==`1`||e.transform!==`none`||e.filter!==`none`||e.isolation===`isolate`||(e.backdropFilter||`none`)!==`none`?2:1,0]}var se=[`Top`,`Right`,`Bottom`,`Left`],ce=(e,t)=>[2*e[0]-t[0],2*e[1]-t[1]],k=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,A,le=4;function ue(e,t,n){let{origin:r,region:i,pinnedIn:d,skip:p,onStale:h,cacheKey:_=document.documentElement.className,found:v}=n,x=r.left,w=r.top,T=[],O=e=>!i||e.right>i.left&&e.left<i.right&&e.bottom>i.top&&e.top<i.bottom,ie=function(e){if(A?.of===e)return A.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return A={of:e,is:t},t}(document.documentElement.lang),ue=document.createRange(),de=(n,r,i=!1,a=getComputedStyle(n),o)=>{if(p?.(n))return;let s=a.display;if(s===`none`||a.visibility===`hidden`)return;let l=r*Number(a.opacity);if(l<.01)return;let u=i||n===t?``:a.position;if(u===`fixed`||u===`sticky`){T.push({element:n,opacity:r}),v?.pinned.push(n);return}let d=()=>{let t=/flex|grid/.test(s),r=[];if(a.contentVisibility===`hidden`)return;let i=n instanceof HTMLDetailsElement&&!n.open?n.querySelector(`:scope > summary`):void 0;for(let e of n.childNodes){if(i!==void 0&&e!==i)continue;if(!(e instanceof Element)){r.push({node:e,childStyle:null,layer:1,z:0});continue}let n=getComputedStyle(e),a,o=n.position;if(o!==`fixed`&&o!==`sticky`&&n.display!==`contents`&&(a=e.getBoundingClientRect(),k(a)||!O(a)))continue;let[s,c]=oe(n,t);r.push({node:e,childStyle:n,layer:s,z:c,rect:a})}r.sort((e,t)=>e.layer-t.layer||e.z-t.z);for(let{node:t,childStyle:n,rect:i}of r)if(n)de(t,l,!1,n,i);else if(t.nodeType===Node.TEXT_NODE){e.globalAlpha=l;let n=E(e,t,a,x,w,ie,O,ue),r=v?.within;r&&!v.text&&n&&c(a.color)&&(v.text=n.some(e=>Math.min(e.right,r.right)-Math.max(e.left,r.left)>le&&Math.min(e.bottom,r.bottom)-Math.max(e.top,r.top)>le))}};if(s===`contents`){d();return}let f=o??n.getBoundingClientRect();if(k(f)||!O(f))return;if(v){if(i)v.touched=!0;else if(!v.loose){let e=n.style;v.loose=a.animationName!==`none`||a.backgroundImage!==`none`&&a.backgroundAttachment.includes(`fixed`)||!!e&&!!(e.transform||e.translate||e.rotate||e.scale)}}let m={x:f.left-x,y:f.top-w,w:f.width,h:f.height},h=function(e,t){if(!e||e===`none`)return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(n){let e=new Path2D;return e.addPath(new Path2D(n[1]),new DOMMatrix().translate(t.x,t.y)),e}let r=/^inset\((.*)\)$/s.exec(e);if(!r)return null;let[i,a=``]=r[1].split(/\s+round\s+/),o=(e,t)=>e.endsWith(`%`)?parseFloat(e)/100*t:parseFloat(e)||0,s=i.trim().split(/\s+/),c=o(s[0],t.h),l=o(s[1]??s[0],t.w),u=o(s[2]??s[0],t.h),d=o(s[3]??s[1]??s[0],t.w),f=Math.max(0,t.w-d-l),p=Math.max(0,t.h-c-u),m=new Path2D;return m.roundRect(t.x+d,t.y+c,f,p,Math.min(a?o(a.trim().split(/\s+/)[0],Math.min(f,p)):0,f/2,p/2)),m}(a.clipPath,m);h&&(e.save(),e.clip(h));try{let t=re(a,m);t?ae(e,m,t,()=>tt(n,a,f,m,l,d,s===`inline`)):tt(n,a,f,m,l,d,s===`inline`)}finally{h&&e.restore()}},et=(t,n,r)=>{let a=t.backgroundClip!==`text`,d=a?t.backgroundColor:``;if(a&&c(d)&&(e.beginPath(),e.roundRect(n.x,n.y,n.w,n.h,r()),e.fillStyle=d,e.fill()),a&&t.backgroundImage!==`none`){let a={...n};i&&(a.x=Math.max(n.x,i.left-x),a.y=Math.max(n.y,i.top-w),a.w=Math.min(n.x+n.w,i.right-x)-a.x,a.h=Math.min(n.y+n.h,i.bottom-w)-a.y);let o=t.backgroundAttachment.includes(`fixed`)?{x:-x,y:-w,w:innerWidth,h:innerHeight}:n;e.save(),e.beginPath(),e.roundRect(n.x,n.y,n.w,n.h,r()),e.clip(),function(e,t,n,r,i){let a=function(e){let t=e.backgroundImage,n=/currentcolor/i.test(t)?`${t}|${e.color}`:t,r=C.get(n);return r||(C.size>300&&C.clear(),r=l(t,`,`).map(t=>S(t,e.color)),C.set(n,r)),r}(t),o=l(t.backgroundSize,`,`),s=l(t.backgroundPosition,`,`),c=l(t.backgroundRepeat,`,`);for(let t=a.length-1;t>=0;t--){let d=a[t];if(!d)continue;let p=null,h=n.w,_=n.h;if(d.kind===`url`){if(p=y(d.src),!g(p,i)||!m(p))continue;h=p.naturalWidth,_=p.naturalHeight}let v=o[t%o.length]??`auto`;if(v===`cover`||v===`contain`){let e=(v===`cover`?Math.max:Math.min)(n.w/h,n.h/_);h*=e,_*=e}else{let[e=`auto`,t=`auto`]=l(v,` `),r=h/_;e!==`auto`&&(h=u(e,n.w)),t!==`auto`&&(_=u(t,n.h)),p&&e!==`auto`&&t===`auto`&&(_=h/r),p&&e===`auto`&&t!==`auto`&&(h=_*r)}if(!(h>=.5&&_>=.5))continue;let[b,ee]=f(s[t%s.length]??`0% 0%`,n.w-h,n.h-_),te=c[t%c.length]??`repeat`,[x,S=x]=te.split(` `),C=te!==`repeat-y`&&x!==`no-repeat`,w=te!==`repeat-x`&&S!==`no-repeat`,T=n.x+b,E=n.y+ee,D=C?Math.floor((r.x-T)/h):0,re=C?Math.floor((r.x+r.w-T-.01)/h):0,O=w?Math.floor((r.y-E)/_):0,ie=w?Math.floor((r.y+r.h-E-.01)/_):0;if(!((re-D+1)*(ie-O+1)>400))try{for(let t=O;t<=ie;t++)for(let n=D;n<=re;n++)e.save(),e.translate(T+n*h,E+t*_),p?e.drawImage(p,0,0,h,_):ne(e,d,h,_),e.restore()}catch{e.restore()}}}(e,t,o,a,h),e.restore()}if(t.borderWidth!==`0px`){let i=se.map(e=>({width:parseFloat(t[`border${e}Width`])||0,line:t[`border${e}Style`],color:t[`border${e}Color`]})),[a,l,u,d]=i.map(e=>e.width),f=i.every(e=>e.width===a&&e.line===i[0].line&&e.color===i[0].color),p=[[n.x,n.y],[n.x+n.w,n.y],[n.x+n.w,n.y+n.h],[n.x,n.y+n.h]],m=[[n.x+d,n.y+a],[n.x+n.w-l,n.y+a],[n.x+n.w-l,n.y+n.h-u],[n.x+d,n.y+n.h-u]];i.forEach(({width:t,line:i,color:a},l)=>{if(!(!(t>0)||i===`none`||!c(a)||f&&l>0)){if(e.save(),e.beginPath(),f)e.roundRect(n.x+t/2,n.y+t/2,n.w-t,n.h-t,s(r(),t/2));else{let[t,i,a,s]=[p[l],p[(l+1)%4],m[(l+1)%4],m[l]];o(r())&&(e.roundRect(n.x,n.y,n.w,n.h,r()),e.clip(),e.beginPath());for(let[n,r]of[ce(t,s),ce(i,a),ce(a,i),ce(s,t)])e.lineTo(n,r);e.clip(),e.beginPath();let c=[(t[0]+s[0])/2,(t[1]+s[1])/2],u=[(i[0]+a[0])/2,(i[1]+a[1])/2];e.moveTo(...ce(c,u)),e.lineTo(...ce(u,c))}e.lineWidth=t,e.strokeStyle=a,e.setLineDash(i===`dashed`?[4,3]:[]),e.stroke(),e.restore()}})}},tt=(n,r,i,o,s,c,l)=>{let u,d=()=>u??=a(r,i.width,i.height),f=/blur\(([\d.]+)px\)/.exec(r.backdropFilter);f&&function(e,t,n,r){let i=e.getTransform(),a=i.a,o=i.d,s=Math.max(0,Math.floor(t.x*a+i.e)),c=Math.max(0,Math.floor(t.y*o+i.f)),l=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*a+i.e))-s,u=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*o+i.f))-c;if(l<1||u<1)return;let d=Math.ceil(r*a*3);D??=document.createElement(`canvas`),D.width=l+2*d,D.height=u+2*d;let f=D.getContext(`2d`);f&&(f.imageSmoothingEnabled=!1,f.drawImage(e.canvas,s,c,l,u,d,d,l,u),f.drawImage(D,d,d,1,u,0,d,d,u),f.drawImage(D,d+l-1,d,1,u,d+l,d,d,u),f.drawImage(D,0,d,l+2*d,1,0,0,l+2*d,d),f.drawImage(D,0,d+u-1,l+2*d,1,0,d+u,l+2*d,d),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,n),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(s,c,l,u),e.filter=`blur(${r*a}px)`,e.drawImage(D,s-d,c-d),e.restore())}(e,o,d(),Number(f[1])),e.globalAlpha=s;let p=l?n.getClientRects():void 0;if(p&&p.length>1){let t=(r.boxDecorationBreak||r.getPropertyValue(`-webkit-box-decoration-break`))===`clone`,n=r.direction===`rtl`,i=0;for(let e of p)i+=e.width;let o=0;for(let s of p){let c={x:s.left-x,y:s.top-w,w:s.width,h:s.height};e.save(),e.beginPath(),e.rect(c.x,c.y,c.w,c.h),e.clip(),t||(c.x-=n?i-o-s.width:o,c.w=i),o+=s.width;let l;et(r,c,()=>l??=a(r,c.w,c.h)),e.restore()}}else et(r,o,d);if(n instanceof SVGSVGElement){(function(e,t,n,r,i,a){if(te)return;let o=`${n}|${a}|${Math.round(r.w)}x${Math.round(r.h)}`,s=ee.get(t);if(!s||s.key!==o){let e=t.cloneNode(!0),i=[t,...t.querySelectorAll(`*`)],a=[e,...e.querySelectorAll(`*`)];i.forEach((e,t)=>{let n=getComputedStyle(e),r=a[t];r.removeAttribute(`class`),r.style.fill=n.fill,r.style.stroke=n.stroke,r.style.animation=`none`}),e.setAttribute(`xmlns`,`http://www.w3.org/2000/svg`),e.setAttribute(`width`,String(r.w)),e.setAttribute(`height`,String(r.h)),e.style.color=n;let c=new Image;c.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(e))}`,s={key:o,image:c},ee.set(t,s)}g(s.image,i)&&(m(s.image)?e.drawImage(s.image,r.x,r.y,r.w,r.h):te=!0)})(e,n,r.color,o,h,_);return}if(n instanceof HTMLCanvasElement){n.width&&n.height&&m(n)&&e.drawImage(n,o.x,o.y,o.w,o.h);return}if(n instanceof HTMLImageElement){let t=n.currentSrc||n.src;if(!t)return;let i=n.complete&&n.naturalWidth&&m(n,t)?n:y(t);g(i,h)&&m(i,t)&&b(e,i,i.naturalWidth,i.naturalHeight,o,d(),r);return}if(n instanceof HTMLVideoElement){n.readyState>=2&&n.videoWidth&&m(n,n.currentSrc)&&b(e,n,n.videoWidth,n.videoHeight,o,d(),r);return}let v=n!==t&&r.overflow!==`visible`&&n!==document.body&&n!==document.documentElement;v&&(e.save(),e.beginPath(),e.roundRect(o.x,o.y,o.w,o.h,d()),e.clip()),c(),v&&e.restore()};de(t,1);for(let e=0;e<T.length;e++){if(d){let t=T[e].element.getBoundingClientRect();if(!(t.right>d.left&&t.left<d.right&&t.bottom>d.top&&t.top<d.bottom))continue}de(T[e].element,T[e].opacity,!0)}e.globalAlpha=1}var de=84;function et(e,t,{omega:n,zeta:r},i){let a=e.x-t;if(r>.9995){let r=e.v+n*a,o=Math.exp(-n*i);e.x=t+(a+r*i)*o,e.v=(e.v-n*r*i)*o}else{let o=n*Math.sqrt(1-r*r),s=(e.v+r*n*a)/o,c=Math.exp(-r*n*i),l=Math.cos(o*i),u=Math.sin(o*i),d=(a*l+s*u)*c;e.x=t+d,e.v=c*o*(s*l-a*u)-r*n*d}let o=Math.max(1,Math.abs(t)),s=Math.abs(e.x-t)<5e-4*o&&Math.abs(e.v)<.005*o;return s&&(e.x=t,e.v=0),!s}var tt={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},j={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},nt={...tt,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},rt={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},r={...tt,stack:3.5,hold:.5};({...nt}),r.stack,r.hold;var N={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},P={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},F={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},I={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function it(e){return I.on?Math.min(Math.max(I.reach*e,I.reachMin),Math.max(I.reachMin,I.reachMax)):0}var at={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},ot=new WeakSet;function st(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var L=(e,t,n)=>e+(t-e)*n,R=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),ct=(e,t,n)=>{let r=R((n-e)/(t-e));return r*r*(3-2*r)},lt=(e,t,n)=>[L(e[0],t[0],n),L(e[1],t[1],n),L(e[2],t[2],n)],ut=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,dt=e=>!!e&&e!==`transparent`&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e),en=[`uDrops[0]`,`uDrops[1]`,`uDrops[2]`,`uDrops[3]`],z=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,tn=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,nn=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
#ifdef FACE
uniform vec4 uTab;
uniform vec4 uFace, uFaceBend, uFaceLight, uFaceCast;
// How much its light leans to the pointer's side; under 0, the light is the kit's own.
uniform float uFaceAim;
// How much of the glass is the face (under 1: laid over the lens's own), how far its frost gathers,
// and how far past the body it fades out over a blob.
uniform vec3 uFaceMore;
// Coloured glass: its colour and how much of it. How far the rim parts the colours; 1 = corners that ease into the edges.
uniform vec4 uFaceTint;
uniform vec2 uFaceMade;
// The frame of a Card on another glass (GlassLens.frame): its light, its dark line; how much of it the body takes; 1 = there is one.
uniform vec4 uFrame;
uniform vec2 uFrameOn;
#endif
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (× its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
#ifdef FACE
// The lifted lens of a tab bar (GlassTabBar): the optics of github.com/unzoid/liquid-glass (MIT,
// notice in glass-tab-bar-motion.ts), its numbers as they stand, in CSS px. Two rays per point:
// the bar and the page behind it pass round the lens, not magnified, pushed out past the rim
// they were near (so the bar's own edge bends in towards the middle), while the labels on the
// front layer are magnified and curl in at the rim.
// uTab: how far the lens is up, its size with it, the magnification, 1 = dark glass.
float tabProfile(float within, float band) {
  float t = clamp(within / max(band, 1e-4), 0.0, 1.0);
  return 1.0 - sqrt(t * (2.0 - t));
}
float faceCover(float d, float px) {
  return 1.0 - smoothstep(-0.8 * px, 0.8 * px, d);
}
// A thin line that fades out from the edge towards positive d.
float faceLine(float d, float width, float px) {
  float line = 7.0 * (faceCover(d - width * 0.173, px) + faceCover(d - width * 0.827, px)) + 16.0 * faceCover(d - width * 0.5, px);
  return max(line / 30.0 - faceCover(d, px), 0.0);
}
// A gaussian edge: 0 far below x, 1 far above it.
float faceEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float t2 = t * t;
  return 0.5 * (1.0 + sign(x) * (1.0 - 1.0 / (t2 * t2)));
}
float faceLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
// The light on a frosted face, from straight above: a faint shade inside the lit edge and along
// the flanks, a sheen just inside the top and the bottom, and a thin line of light on the rim.
vec3 faceFinish(vec3 seen, vec2 n, float d, float px, vec2 light, float follow) {
  // (Below 0: the kit's own light is laid on it instead, in main.)
  if (d <= -18.0 || follow < 0.0) return seen;
  float depth = max(-d, 0.0);
  // (follow: how much of it comes from the pointer's side, on the glass that asks for it.)
  vec2 from = normalize(mix(vec2(0.0, -1.0), uLightDir, follow) + vec2(1e-4, 0.0));
  float facing = follow > 0.0 ? dot(n, from) : -n.y;
  float flank = 1.0 - abs(facing);
  float bump = depth < 7.0 ? smoothstep(0.0, 7.0, depth) : 1.0 - smoothstep(7.0, 18.0, depth);
  seen *= 1.0 - 0.019 * (max(facing, 0.0) * bump + flank * (1.0 - smoothstep(5.0, 17.0, depth)));
  float shine = abs(facing * facing * facing);
  // The side the pointer is on is the lit one, the far side only answers it.
  shine *= mix(1.0, facing > 0.0 ? 2.8 : 0.6, follow);
  seen += (1.0 - seen) * light.y * shine * max(1.0 - depth / 6.0, 0.0);
  return min(seen + light.x * shine * faceLine(-d, 1.02, px) / max(faceCover(d, px), 1e-4), vec3(1.0));
}
// The dark line just outside the rim, over what lies there: darkest on the flanks.
float faceHairline(vec3 page, vec2 n, float d, float px, vec2 dark) {
  return faceLine(d, 0.85, px) * min(dark.x * mix(dark.y, 1.0, 1.0 - abs(n.y)) / max(faceLuma(page), 0.35), 0.9);
}
// A capsule: the way out at a point, and how far out it is.
vec3 tabField(vec2 p, vec2 h) {
  float r = min(h.x, h.y);
  vec2 v = p - clamp(p, r - h, h - r);
  float l = length(v);
  return vec3(l > 1e-4 ? v / l : vec2(0.0, -1.0), l - r);
}
vec2 tabUv(vec2 p) {
  return toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx * uFaceCast.w);
}
vec3 tabSeen(vec2 p, vec2 h) {
  vec3 f = tabField(p, h);
  if (f.z >= 0.0) return backdrop(tabUv(p), 0.0);
  float within = -f.z;
  float size = 2.0 * min(h.x, h.y);
  float inner = min(60.0, 0.15 * size) * uTab.x * tabProfile(within, min(0.1 * size, 20.0) * uTab.x);
  float below = 9.0 * uTab.y * tabProfile(within + inner, 36.0);
  vec3 ground = backdrop(tabUv(p + f.xy * (below * uTab.x - inner)), 0.0);
  float material = 0.2 * size * uTab.x * tabProfile(within, 0.16 * size);
  float content = 17.5 * uTab.x * tabProfile(within + material, 11.2);
  vec4 label = textureLod(uFront, tabUv((p - f.xy * (material + content)) / max(uTab.z, 1e-3)), 0.0);
  // (On dark glass the ink takes some of the light behind it.)
  label.rgb = min(label.rgb + label.a * uTab.w * 0.62 * max(ground - 0.06, 0.0), vec3(label.a));
  return label.rgb + ground * (1.0 - label.a);
}
// What the lens shows at a point. (Its light, rim and shadow are the kit's own, or tabFace's.)
vec3 tabLens(vec2 p) {
  vec2 h = uHalf / (uCssPx * uFaceCast.w);
  float px = uDevicePx / (uCssPx * uFaceCast.w);
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float depth = max(-f.z, 0.0);
  vec3 seen = tabSeen(p, h);
  // The colours part along the rim: seven images, each in its share of the spectrum.
  if (depth < 14.0) {
    vec2 way = mat2(-0.258819, 0.965926, 0.965926, 0.258819) * n * (2.0 * min(h.x, h.y) * uTab.x / 57.0);
    vec3 w1 = tabSeen(p + way, h);
    vec3 c1 = tabSeen(p - way, h);
    vec3 w2 = tabSeen(p + 2.0 * way, h);
    vec3 c2 = tabSeen(p - 2.0 * way, h);
    vec3 w3 = tabSeen(p + 3.0 * way, h);
    vec3 c3 = tabSeen(p - 3.0 * way, h);
    vec3 parted = vec3(
      (w1.r + 2.0 * w2.r + 3.0 * w3.r) / 6.0,
      (3.0 * seen.g + 2.0 * (w1.g + c1.g) + w2.g + c2.g) / 9.0,
      (c1.b + 2.0 * c2.b + 3.0 * c3.b) / 6.0);
    seen = mix(seen, parted, (1.0 - depth / 14.0) * smoothstep(0.0, px, depth) * uTab.x);
  }
  return seen;
}
// The lens over a bar with a frosted face: its light goes with the bar's. Outside it, a soft ring
// of shadow just past its lower edge, and a hairline round it.
vec4 tabFace(vec2 p) {
  vec2 h = uHalf / uCssPx;
  float px = uDevicePx / uCssPx;
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float d = f.z;
  float cover = faceCover(d, px);
  float dark = 0.0;
  if (cover < 1.0) {
    float sigma = mix(1.0, 3.0, uTab.x);
    float drop = tabField(p - vec2(0.0, 8.0), h).z;
    dark = 0.1 * uTab.x * (faceEdge((drop + 4.0) / sigma) - faceEdge(drop / sigma));
    dark += min((1.45 + 0.6 * abs(n.y)) * faceHairline(backdrop(toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx), 0.0), n, d, px, uFaceLight.zw), 0.95) * uTab.x * (1.0 - dark);
  }
  if (cover <= 0.0) return vec4(0.0, 0.0, 0.0, dark);
  vec3 seen = tabLens(p / uFaceCast.w);
  float depth = max(-d, 0.0);
  float weight = uTab.x * (1.0 - smoothstep(0.16, 0.4, depth / min(h.x, h.y)));
  if (weight > 0.0) {
    vec3 lit = faceFinish(seen, n, d, px, uFaceLight.xy, uFaceAim);
    lit *= 1.0 - min(faceLine(-d, px * 0.9, px) / max(cover, 1e-4), 1.0) * mix(0.16, 0.07 * (1.0 - abs(n.y)), uTab.w);
    seen = mix(seen, lit, weight);
  }
  return vec4(seen * cover, cover + dark * (1.0 - cover));
}
#endif
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
#ifdef FACE
// Corners that ease into the edges: a squircle at smoothing 0.8125, that of
// github.com/unzoid/liquid-glass (corners.glsl, MIT, notice in glass-surface.tsx), its fit as it
// stands. A corner of radius r keeps a circular arc in its middle and leaves it over a stretch that
// reaches (1 + s) r along each edge; a side too short for that eases in less (s). psi: the angle
// round the arc's centre from the edge's own axis. Returns rho / r and its slope.
vec2 squircleTurn(float s, float psi) {
  float from = 1.5707963 - 0.7853982 * s;
  if (s < 1e-3 || psi <= from) return vec2(1.0, 0.0);
  float span = 1.5707963 + atan(s) - from;
  float root = sqrt(1.0 + s * s);
  float m1 = s * root * span;
  float k1 = s * s * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));
  float k2 = s * s * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));
  float u = clamp((psi - from) / span, 0.0, 1.0);
  float v = 1.0 - u;
  float bump = u * u * v * v;
  float bumps = 2.0 * u * v * v - 2.0 * u * u * v;
  float at = 1.0 + u * u * ((3.0 - 2.0 * u) * (root - 1.0) + (u - 1.0) * m1) + k1 * bump + k2 * bump * u;
  float slope = u * (6.0 * v * (root - 1.0) + (3.0 * u - 2.0) * m1) + k1 * bumps + k2 * (bumps * u + bump);
  return vec2(at, slope / span);
}
float squircle(vec2 p, vec2 b, float r, float much) {
  r = min(r, min(b.x, b.y));
  vec2 q = abs(p) - b + r;
  float edge = max(q.x, q.y) - r;
  if (r < 1e-3) return edge;
  vec2 s = clamp(b / r - 1.0, 0.0, 0.8125 * much);
  float span = length(q);
  // The corner lies between the rays (1, -s.y) and (-s.x, 1).
  if (span < 1e-4 || q.y < -s.y * q.x || q.x < -s.x * q.y) return edge;
  float phi = atan(q.y, q.x);
  bool top = phi > 0.7853982;
  vec2 turn = squircleTurn(top ? s.x : s.y, top ? phi : 1.5707963 - phi);
  float slope = turn.y / turn.x;
  return max((span - r * turn.x) * inversesqrt(1.0 + slope * slope), edge);
}
#endif
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
#ifdef FACE
  if (uFaceMade.y > 0.0) return squircle(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z), uFaceMade.y);
#endif
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
float blobRect(vec2 p) {
#ifdef FACE
  if (uFrameOn.y > 0.0) return squircle(p - uBlob.xy, uBlob.zw, uBlobShape.x, 1.0);
#endif
  return roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x);
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(blobRect(p), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(blobRect(p), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

#ifdef FACE
// The frost of a frosted face: as frosted, averaged as colour^gamma (uFaceBend.w).
vec3 faceFrost(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += pow(max(backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod), vec3(0.0)), vec3(uFaceBend.w)) * w;
    total += w;
  }
  return pow(sum / total, vec3(1.0 / uFaceBend.w));
}
// A frosted face at a point (design units) d from the rim, n the way out there. frost: what lies behind,
// already bent and blurred. The tone, the colour around it caught by the rim, and the light.
vec3 faceGlass(vec3 frost, vec2 local, vec2 n, float d) {
  float px = uDevicePx / uCssPx;
  float dist = d / uCssPx;
  float within = max(-dist, 0.0);
  float halfMin = min(uHalf.x, uHalf.y) / uCssPx;
  float luma = faceLuma(frost);
  float most = max(max(frost.r, frost.g), frost.b);
  float chroma = most - min(min(frost.r, frost.g), frost.b);
  float saturation = uFace.w * (1.0 - 0.38 * smoothstep(0.12, 0.72, chroma));
  // (No lift: clear glass, which has no tone of its own.)
  vec3 seen = uFace.x > 0.0 ? clamp(vec3(uFace.x + luma * (uFace.y - uFace.z * luma)) + (frost - luma) * saturation, 0.0, 1.0) : frost;
  // The outermost point sees both sides of the edge.
  if (within < 1.0 && uFace.x > 0.0) {
    float outer = max(16.0, halfMin * 0.5) * tabProfile(within, max(16.0, halfMin * 0.4));
    seen = mix(seen, faceFrost(uCenter + local + n * outer * uCssPx, uFaceMore.y), 0.6 * (1.0 - within));
  }
  if (uFaceTint.a > 0.0) seen = mix(seen, clamp(uFaceTint.rgb * (0.75 + 0.5 * faceLuma(seen)), 0.0, 1.0), uFaceTint.a);
  vec3 lit = faceFinish(seen, n, dist, px, uFaceLight.xy, uFaceAim);
  // Colour brighter than what is under the rim, up to 60px off, spills onto it.
  bool crisp = uFaceMore.y <= 0.0;
  float reach = min(crisp ? 5.0 : 12.0, 0.6 * halfMin);
  if (within < reach && uFaceAim >= 0.0) {
    float wash = 1.0 - within / reach;
    vec2 edge = uCenter + local - n * d;
    vec2 ray = n * 60.0 * uCssPx;
    // (Read from the picture of the surroundings: the glass's own ends well before that.)
    float soft = uFaceMore.y * 1.6;
    vec3 nearby;
    if (crisp) {
      // Sharp glass: a narrow fan of points, so that one stroke counts for little.
      vec2 side = vec2(-ray.y, ray.x) * 0.1;
      nearby = 0.24 * around(edge + ray * 0.24 - side, 0.0) + 0.22 * around(edge + ray * 0.4 + side, 0.0) + 0.2 * around(edge + ray * 0.57, 0.0) + 0.18 * around(edge + ray * 0.76 - side, 0.0) + 0.16 * around(edge + ray * 0.98 + side, 0.0);
    } else {
      vec3 far = around(edge + ray, soft);
      nearby = max(0.42 * around(edge + ray * 0.33, soft) + 0.34 * around(edge + ray * 0.66, soft) + 0.24 * far, 0.62 * far);
    }
    float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
    if (hue > 0.008) {
      vec3 delta = max(nearby - around(edge, soft), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      if (peak > 0.0) {
        float bevel = faceLine(-dist, 1.2, px) / max(faceCover(dist, px), 1e-4);
        vec2 off = (local - n * d - vec2(uBodyX, 0.0)) / uHalf;
        float glint = 1.0 - smoothstep(0.0, 0.75, abs(dot(off, vec2(-n.y, n.x))));
        lit += (1.0 - lit) * delta * (crisp ? 0.55 : inversesqrt(0.05 + peak)) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + (0.66 + 0.2 * glint) * bevel);
      }
    }
  }
  return lit;
}
#endif
void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);
#ifdef FACE
  bool faced = uFaceBend.x > 0.0;
  // Laid over the lens's own glass: that one is drawn too, and has the frost's own pass to itself.
  bool blends = faced && uFaceMore.x < 1.0;
  if (faced && uTab.x > 0.0) {
    outColor = pre ? vec4(0.0) : tabFace((local - vec2(uBodyX, 0.0)) / uCssPx);
    return;
  }
#endif

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)
  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));
#ifdef FACE
  if (faced) {
    float shade = uFaceCast.z * (1.0 - faceEdge(caster(local - vec2(0.0, uFaceCast.x * uCssPx)) / (uFaceCast.y * uCssPx)));
    float d = dist / uCssPx;
    if (d < 2.5) {
      float e = 0.5 * uCssPx;
      vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);
      shade += (1.0 - shade) * faceHairline(backdrop(toUv(uCenter + local), 0.0), n, d, uDevicePx / uCssPx, uFaceLight.zw);
    }
    outsideCol = mix(outsideCol, vec4(0.0, 0.0, 0.0, shade), uFaceMore.x);
  }
  // Where the frame of a Card goes: all of the shape, or what came out of the body.
  float frameHere = uFrameOn.y > 0.0 ? max(uFrameOn.x, uBlobShape.y > 0.0 ? smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 0.0) : 0.0;
  vec2 frameOut = vec2(0.0, -1.0);
  if (frameHere > 0.0 && dist > -18.0 * uCssPx && dist < 2.5 * uCssPx) {
    float e = 0.5 * uCssPx;
    frameOut = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float line = frameHere * faceHairline(backdrop(toUv(uCenter + local), 0.0), frameOut, dist / uCssPx, uDevicePx / uCssPx, uFrame.zw);
    outsideCol = vec4(0.0, 0.0, 0.0, line) + outsideCol * (1.0 - line);
  }
#endif

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
#ifdef FACE
  if (faced && !blends) aa = 0.8 * uDevicePx;
#endif
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

#ifdef FACE
  vec3 faceBody = vec3(0.0);
  float faceShare = blends ? uFaceMore.x * (uBlobShape.y > 0.0 ? 1.0 - smoothstep(-2.0, uFaceMore.z, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 1.0) : 1.0;
  if (faced && faceShare > 0.0 && !(pre && blends)) {
    float e = 0.5 * uCssPx;
    vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float halfMin = min(uHalf.x, uHalf.y);
    float pull = halfMin * uFaceBend.y * tabProfile(max(-dist, 0.0), clamp(uFaceBend.x * uCssPx, uCssPx, halfMin));
    float deep = pre || blends ? 0.0 : frostDeep(dist);
    vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
    if (deep < 1.0) {
      vec2 at = uCenter + local;
      vec3 here = uFaceMore.y > 0.0 ? faceFrost(at - n * pull, uFaceMore.y) : backdrop(toUv(at - n * pull), 0.0);
      float parted = uFaceMade.x * pull / max(halfMin * uFaceBend.y, 1e-3);
      if (parted > 0.001) {
        vec2 red = at - n * pull * (1.0 - parted);
        vec2 blue = at - n * pull * (1.0 + parted);
        here.r = uFaceMore.y > 0.0 ? faceFrost(red, uFaceMore.y).r : backdrop(toUv(red), 0.0).r;
        here.b = uFaceMore.y > 0.0 ? faceFrost(blue, uFaceMore.y).b : backdrop(toUv(blue), 0.0).b;
      }
      frost = mix(here, frost, deep);
    }
    if (pre) {
      outColor = vec4(frost, 1.0);
      return;
    }
    vec3 face = faceGlass(frost * (1.0 - uFaceBend.z), local, n, dist);
    faceBody = face;
    if (uFaceAim >= 0.0) {
      // The light of a press is the kit's own (GLOW, LIGHT).
      float glow = glowAt;
      if (uNearCount > 0.0) glow = glow * ownLight + glowNear;
      float faceL = max(faceLuma(face), 1e-4);
      face *= pow(faceL, 1.0 / (1.0 + glow)) / faceL;
      float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
      if (uNearCount > 0.0) white = white * ownLight + lightNear;
      face = mix(face, vec3(1.0), min(white, 1.0));
      if (!blends) {
        outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
        return;
      }
      faceBody = face;
    }
  }
#endif

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
#ifdef FACE
  if (faced && !blends) {
    // Under the kit's own light: everything below is what liquid glass gets.
    glass = faceBody;
  } else if (uTab.x > 0.0) {
    glass = tabLens((local - vec2(uBodyX, 0.0)) / (uCssPx * uFaceCast.w));
  } else
#endif
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
#ifdef FACE
  if (blends && uFaceAim < 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
#ifdef FACE
  if (frameHere > 0.0 && dist > -18.0 * uCssPx) {
    float px = uDevicePx / uCssPx;
    float d = dist / uCssPx;
    vec3 framed = faceFinish(clamp(glass, 0.0, 1.0), frameOut, d, px, uFrame.xy, 0.0);
    // Colour brighter than what is under the rim spills onto it, as on the Card. (It is read from
    // the glass's own picture of the page, so from no further off than that has room for.)
    if (d > -12.0) {
      float wash = 1.0 + min(d, 0.0) / 12.0;
      vec2 edge = uCenter + local - frameOut * dist;
      vec2 ray = frameOut * 24.0 * uCssPx;
      float lod = log2(max(12.0 * uCssPx * uUnit, 1.0));
      vec3 nearby = 0.4 * backdrop(toUv(edge + ray * 0.33), lod) + 0.35 * backdrop(toUv(edge + ray * 0.66), lod) + 0.25 * backdrop(toUv(edge + ray), lod);
      vec3 delta = max(nearby - backdrop(toUv(edge), lod), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
      if (peak > 0.0 && hue > 0.008) {
        float bevel = faceLine(-d, 1.2, px) / max(faceCover(d, px), 1e-4);
        framed += (1.0 - framed) * delta * inversesqrt(0.05 + peak) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + 0.76 * bevel);
      }
    }
    glass = mix(glass, framed, frameHere);
  }
  if (blends && uFaceAim >= 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`,rn;function an(){return typeof window>`u`?null:(rn===void 0&&(rn=function(){let e=document.createElement(`canvas`),t=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t)return null;let n=(e,n)=>{let r=t.createShader(e);return r?(t.shaderSource(r,n),t.compileShader(r),r):null},r=n(t.VERTEX_SHADER,z),i=n(t.FRAGMENT_SHADER,nn),a=t.createProgram();if(!r||!i||!a)return null;if(t.attachShader(a,r),t.attachShader(a,i),t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS)){for(let e of[r,i])t.getShaderParameter(e,t.COMPILE_STATUS)||console.warn(`[liquid-glass] shader failed to compile`,t.getShaderInfoLog(e));return null}t.useProgram(a),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let o=t.getAttribLocation(a,`a`);t.enableVertexAttribArray(o),t.vertexAttribPointer(o,2,t.FLOAT,!1,0,0);let s=()=>{let e=document.createElement(`canvas`);return{canvas:e,ctx:e.getContext(`2d`)}},c=e=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},l=e=>{let n=t.createTexture();return t.bindTexture(t.TEXTURE_2D,n),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),c(e),e&&t.generateMipmap(t.TEXTURE_2D),n},u=s(),d=(e,n,r,i)=>e.tex&&e.w===n&&e.h===r?(t.bindTexture(t.TEXTURE_2D,e.tex),!1):(e.tex&&t.deleteTexture(e.tex),e.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e.tex),c(i),t.texStorage2D(t.TEXTURE_2D,i?Math.floor(Math.log2(Math.max(n,r)))+1:1,t.RGBA8,n,r),e.w=n,e.h=r,!0),f=(e,n,r,i)=>{let a=n.width,o=n.height;if(d(e,a,o,r)&&(i=null),i&&u.ctx){let e=Math.min(a,Math.max(u.canvas.width,i.w)),r=Math.min(o,Math.max(u.canvas.height,i.h));(u.canvas.width!==e||u.canvas.height!==r)&&(u.canvas.width=e,u.canvas.height=r),i={x:Math.min(i.x,a-e),y:Math.min(i.y,o-r),w:e,h:r};let s=u.ctx;s.globalCompositeOperation=`copy`,s.imageSmoothingEnabled=!1,s.drawImage(n,i.x,i.y,i.w,i.h,0,0,i.w,i.h),t.texSubImage2D(t.TEXTURE_2D,0,i.x,o-i.y-i.h,t.RGBA,t.UNSIGNED_BYTE,u.canvas)}else i=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,n);return r&&t.generateMipmap(t.TEXTURE_2D),i??null},p=s(),m=s();if(!p.ctx||!m.ctx)return null;let h=new Map,g=0,_=(e,t)=>{let n=s();return n.canvas.width=e,n.canvas.height=t,n},v=(e,t,n,r)=>{let i=`${e}x${t}|${n}x${r}`,a=h.get(i);if(!a){if(h.size>=12){let e=``,t=1/0;for(let[n,r]of h)r.used<t&&([e,t]=[n,r.used]);let n=h.get(e);for(let e of n?[n.back,n.front]:[])e&&(e.canvas.width=e.canvas.height=0);h.delete(e)}h.set(i,a={back:_(e,t),front:null,used:0})}return n&&!a.front&&(a.front=_(n,r)),a.used=++g,a},y={most:2},b=(e,t)=>{let n=e.refraction;if(!n||e.blob?.material||R(n.blurMix??1)<1)return 0;let r=Math.max(0,n.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*t;return r>0?R(Math.floor(Math.log2(r*.8)-.5),0,y.most):0},ee=new Map,te=s();if(!te.ctx)return null;let x=[],S=new Map,C=new Set,w=document.createElement(`canvas`),T=w.getContext(`2d`,{willReadFrequently:!0}),ne=e=>{if(!T)return null;let t=Math.max(1,Math.round(e.width*.25)),n=Math.max(1,Math.round(e.height*.25));return(w.width<t||w.height<n)&&(w.width=Math.max(w.width,t),w.height=Math.max(w.height,n)),T.globalCompositeOperation=`copy`,T.imageSmoothingQuality=`high`,T.drawImage(e,0,0,e.width,e.height,0,0,t,n),T.getImageData(0,0,t,n).data},E=(e,t)=>{if(e.length!==t.length)return!0;for(let n=0;n<e.length;n++)if(Math.abs(e[n]-t[n])>2)return!0;return!1},D,re=()=>{if(D!==void 0)return D;D=null;let e=n(t.FRAGMENT_SHADER,tn),i=t.createProgram(),a=t.createFramebuffer();return!e||!i||!a||(t.attachShader(i,r),t.attachShader(i,e),t.bindAttribLocation(i,o,`a`),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS))?null:(t.useProgram(i),t.uniform1i(t.getUniformLocation(i,`uWas`),4),t.uniform1i(t.getUniformLocation(i,`uNext`),5),t.useProgram(P.program),D={program:i,at:t.getUniformLocation(i,`uMix`),fbo:a,sure:!1})},O=e=>{[e.pic,e.next]=[e.next,e.pic],e.since=0},ie=(e,n,r,i)=>{let a=re();if(!a)return O(e);if(t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,e.was.tex),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,e.next.tex),t.activeTexture(t.TEXTURE2),d(e.pic,e.w,e.h,!0),t.bindFramebuffer(t.FRAMEBUFFER,a.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e.pic.tex,0),!a.sure&&(a.sure=!0,t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE))return t.bindFramebuffer(t.FRAMEBUFFER,null),D=null,O(e);t.viewport(0,0,e.w,e.h),t.useProgram(a.program),t.uniform4f(a.at,e.dx,e.dy,n,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram(P.program),t.viewport(0,0,r,i),t.generateMipmap(t.TEXTURE_2D)},ae=!1,oe=!1,se={back:l(!0),front:l(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,se.front),t.activeTexture(t.TEXTURE0);let ce={reach:48,after:600};t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let k={area:15e4,sigma:5,texel:2.5,most:3},A={tex:null,fbo:null,w:0,h:0,broken:!1},le=(e,n)=>{if(A.broken)return!1;if(A.tex&&A.w>=e&&A.h>=n)return!0;let r=Math.max(A.w,e),i=Math.max(A.h,n);return A.tex&&t.deleteTexture(A.tex),A.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,A.tex),c(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,r,i),A.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,A.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,A.tex,0),A.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),A.w=r,A.h=i,!A.broken},ue=e=>(t.useProgram(e),t.uniform1i(t.getUniformLocation(e,`uBack`),0),t.uniform1i(t.getUniformLocation(e,`uFront`),1),t.uniform1i(t.getUniformLocation(e,`uAround`),2),t.uniform1i(t.getUniformLocation(e,`uFrostPic`),3),{program:e,at:new Map,held:new Map,frostPassAt:t.getUniformLocation(e,`uFrostPass`),frostPassHeld:0}),M=ue(a),P=M,at,lt=()=>{if(at!==void 0)return;at=null;let e=n(t.FRAGMENT_SHADER,nn.replace(`
`,`
#define FACE
`)),i=t.createProgram();e&&i&&(t.attachShader(i,r),t.attachShader(i,e),t.bindAttribLocation(i,o,`a`),t.linkProgram(i),at={started:i})},ut=e=>{let{at:n}=P;return n.has(e)||n.set(e,t.getUniformLocation(P.program,e)),n.get(e)??null},dt=[],an=[],on=[],B=(e,t,n,r,i)=>{an.push(e),on.push(n===void 0?1:r===void 0?2:i===void 0?3:4),dt.push(t,n??0,r??0,i??0)},sn=()=>{let{held:e}=P;for(let n=0;n<an.length;n++){let r=n*4,i=dt[r],a=dt[r+1],o=dt[r+2],s=dt[r+3],c=e.get(an[n]);if(c&&c[0]===i&&c[1]===a&&c[2]===o&&c[3]===s)continue;c?[c[0],c[1],c[2],c[3]]=[i,a,o,s]:e.set(an[n],c=[i,a,o,s]);let l=ut(an[n]);on[n]===1?t.uniform1f(l,i):on[n]===2?t.uniform2f(l,i,a):on[n]===3?t.uniform3f(l,i,a,o):t.uniform4f(l,i,a,o,s)}},cn=new WeakMap,V=new Set,ln=window.matchMedia(`(prefers-reduced-motion: reduce)`),un=!1,dn=document.createElement(`canvas`);dn.width=dn.height=1;let H=dn.getContext(`2d`,{willReadFrequently:!0}),er=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,U=new Map,W=e=>{if(!H)return[1,1,1,1];let t=er.test(e)&&!/currentcolor/i.test(e),n=t?U.get(e):void 0;if(n)return[n[0],n[1],n[2],n[3]];let r=document.createElement(`span`);r.style.color=e,document.body.appendChild(r);let i=getComputedStyle(r).color;r.remove(),H.clearRect(0,0,1,1),H.fillStyle=i,H.fillRect(0,0,1,1);let[a,o,s,c]=H.getImageData(0,0,1,1).data;return t&&(U.size>400&&U.clear(),U.set(e,[a/255,o/255,s/255,c/255])),[a/255,o/255,s/255,c/255]},G={x:0,y:0,active:!1,moved:!1,mix:0},K={x:0,y:0,over:null,id:-1},tr=new Map,nr=!1,rr=e=>e.canvas.parentElement,ir=e=>!!e.blob&&Math.abs(K.x-(e.sx-e.bodyX+e.blob.x))<=e.blob.hx&&Math.abs(K.y-(e.sy+e.blob.y))<=e.blob.hy,ar=(e,t)=>{if((Math.abs(K.x-t.sx)>t.hx||Math.abs(K.y-t.sy)>t.hy)&&!ir(t))return!1;if(t.free)return!0;let n=rr(e);return!!n&&K.over instanceof Node&&n.contains(K.over)&&!n.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)},or=e=>{let t=rr(e);for(let[n,r]of tr){let i=rr(n);if(n!==e&&!r.free&&n.visible&&t&&i&&i!==t&&t.contains(i)&&ar(n,r))return!1}return!0},sr=(e,t,n)=>{let r=tr.get(e);if(!r)return!1;let i=r.press||r.key,a=N.on&&i?N.press:0;if(n){let e=r.glow.x!==a;return r.glow.x=a,r.glow.v=0,e}return et(r.glow,a,i?{omega:2*Math.PI/Math.max(N.rise,.01),zeta:R(1-N.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(N.fade,.01),zeta:1},t)},cr=`:is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])`,lr=new Map,ur=(e,t=!1)=>{if(t)return{...ur(e),...rt};if(e<=0)return tt;if(e>=1)return nt;let n={...tt};for(let t of Object.keys(n))n[t]=L(tt[t],nt[t],e);return n},dr=(e,t,n,r,i,a=!1,o=!1)=>{let s=rr(e);if(!s)return null;let c=lr.get(e);c||lr.set(e,c={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let l=s.getBoundingClientRect();c.glow.x<.08&&(c.spread.x=c.spread.v=0),c.x=t===void 0?0:R(t-(l.left+l.width/2),-l.width/2,l.width/2),c.y=n===void 0?0:R(n-(l.top+l.height/2),-l.height/2,l.height/2),c.choice=!!r,c.halo=a,c.brief=o,c.height=(r??i??s).offsetHeight,c.small=r?0:1-ct(2,2.4,(i??s).offsetWidth/Math.max(c.height,1));let u=ur(c.small,c.brief),d=e.button===!0?1:e.flash??1;return c.level=Math.min(Math.max(c.glow.x,0)+(r?u.select:d),u.stack*d),c.hold=u.hold,Z(),c},ei=(e,t,n)=>{let r=lr.get(e);if(!r)return!1;if(n){let e=r.glow.x!==0;return r.glow.x=r.glow.v=r.spread.x=r.spread.v=r.hold=0,e}let i=r.by!==-1||r.key||r.hold>0,a=r.hold>0;r.hold=Math.max(0,r.hold-t);let o=ur(r.small,r.brief),s=et(r.glow,i?r.level:0,{omega:i?o.riseSpeed:o.fadeSpeed,zeta:1},t),c=et(r.spread,i||r.glow.x>.004?1:0,{omega:o.spreadSpeed,zeta:1},t);return a||s||c&&r.glow.x>.004},ti=e=>{let t=lr.get(e);if(!t||t.glow.x<=.004)return;let n=ur(t.small,t.brief),r=Math.max(.5,e.grow??1),i=R(t.spread.x),a=t.choice?n.selectReach+n.selectSpread*i:n.reach+n.spread*i;return{x:t.x/r,y:t.y/r,r:t.height*a,amount:Math.max(0,t.glow.x)*n.amount,blob:1,halo:t.halo?{around:`body`,amount:n.halo}:void 0}},q=new Map,ni=e=>{let t=q.get(e);return t||q.set(e,t={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:``,scaled:``}),t},ri=(e,t)=>{let n=e.getBoundingClientRect();return{x:n.left+n.width/2-t.x.x,y:n.top+n.height/2-t.y.x}},J=(e,t)=>{t.by=null,e.held=!1},ii=(e,t,n)=>{let r=q.get(e);if(!r&&e.grow===void 0)return!1;let i=rr(e);if(!i)return!1;let a=r??ni(e);a.by&&(e.pull!==!0||!F.on)&&J(e,a);let o=1,s=1,c=!1;if(n)a.x.x=a.x.v=a.y.x=a.y.v=a.driftX=a.driftY=0;else if(a.by||a.x.x!==0||a.y.x!==0||a.x.v!==0||a.y.v!==0||a.driftX!==0||a.driftY!==0){let e=Math.max(i.offsetWidth,1),n=Math.max(i.offsetHeight,1),r=Math.max(e,n),l=r<=F.smallUntil,u=0,d=0,f=a.by;if(f){let o=ri(i,a),s=l?f.nowX-f.x-(o.x-f.cx):f.nowX-R(f.nowX,o.x-e/2,o.x+e/2),c=l?f.nowY-f.y-(o.y-f.cy):f.nowY-R(f.nowY,o.y-n/2,o.y+n/2),p=l?F.smallReach+F.smallReachPerPx*r:Math.min(F.reachMax,F.reach+F.reachPerPx*r);u=st(s,p,F.resistance),d=st(c,p,F.resistance),t>0&&(a.driftX+=((o.x-f.lastX)/t-a.driftX)*Math.min(1,t*F.driftIn),a.driftY+=((o.y-f.lastY)/t-a.driftY)*Math.min(1,t*F.driftIn)),f.lastX=o.x,f.lastY=o.y}else a.driftX=Math.abs(a.driftX)<1?0:a.driftX*Math.exp(-t*F.driftOut),a.driftY=Math.abs(a.driftY)<1?0:a.driftY*Math.exp(-t*F.driftOut);let p=f?{omega:2*Math.PI/(F.follow+F.followPerPx*f.size),zeta:1}:{omega:2*Math.PI/F.release,zeta:1-F.releaseBounce},m=et(a.x,u,p,t),h=et(a.y,d,p,t),g=l?F.smallStretchMax:F.stretchMax,_=(e,t,n)=>Math.min(g,F.stretch*Math.abs(e.x)/t+F.stretchPerSpeed*Math.abs(e.v)+F.stretchPerDrift*Math.abs(n)),v=_(a.x,e,a.driftX),y=_(a.y,n,a.driftY);o=(1+v)/Math.sqrt(1+y),s=(1+y)/Math.sqrt(1+v),c=!!f||m||h||a.driftX!==0||a.driftY!==0}let l=Math.abs(a.x.x)>.01||Math.abs(a.y.x)>.01,u=`${a.x.x.toFixed(3)}px`,d=`${a.y.x.toFixed(3)}px`,f=l?a.own?`calc(${a.own[0]} + ${u}) calc(${a.own[1]??`0px`} + ${d})`:`${u} ${d}`:``,p=e.grow??1,m=Math.abs(o-1)<1e-4&&Math.abs(s-1)<1e-4,h=m?p===1?``:p.toFixed(4):`${(p*o).toFixed(5)} ${(p*s).toFixed(5)}`;(f!==a.moved||h!==a.scaled)&&(c=!0),f!==a.moved&&(i.style.translate=a.moved=f),h!==a.scaled&&(i.style.scale=a.scaled=h);let g=e.pulled??={x:0,y:0,sx:1,sy:1};return g.x=l?a.x.x:0,g.y=l?a.y.x:0,g.sx=m?1:o,g.sy=m?1:s,c},ai=e=>{let t=G.x-e.screenX,n=G.y-e.screenY,r=Math.hypot(t,n),i=e.cursorLight||e.face?.follow?G.mix:0;return{aim:i>0&&r>.5?Math.round(360/Math.PI*Math.atan2(n,t))*Math.PI/360:-Math.PI/2,mix:i}},oi=(e,t)=>{let n=N.on&&t.pointerLight!==!1?R(e.glow.x):0;if(n<=0)return null;let r=.2126*t.surface[0]+.7152*t.surface[1]+.0722*t.surface[2],i=e.onBlob&&e.blob?Math.max(e.blob.hx,e.blob.hy):Math.max(t.hx,t.hy),a=R(N.size*2*i,N.sizeMin,Math.max(N.sizeMin,N.sizeMax));return[e.x,e.y,a,n*R(L(N.strengthDark,N.strength,ct(.25,.6,r)))]},si=Array.from({length:4},(e,t)=>[`uNear`,`uNearShape`,`uNearTint`,`uNearLine`,`uNearLook`,`uNearShade`,`uNearMirror`,`uNearGlow`,`uNearLight`].map(e=>`${e}[${t}]`)),ci=Array.from({length:4},(e,t)=>`uNearPair[${t}]`),li=si[0].length*4+2,ui=e=>e.refraction?e.strength*Math.max(0,e.tune?.mirror??1)*R((1-(e.face?.kitLight??e.refraction.frost))/.4):0,di=e=>{let t=e.reflection?R(e.reflection.height*j.reach,j.reachMin,Math.max(j.reachMin,j.reachMax)):0;return{deep:Math.max(.01,j.depth)*Math.max(1,Math.min(e.hx,e.hy,t||1/0)),reach:ui(e)>0&&e.reflection?t:0,soft:Math.max(0,j.soft)*t}},ea=new Map,ta=new Set,Y=!1,na=(e,t)=>{let n=rr(e);if(!n||!t||t.width<2||t.height<2)return null;let r=t.scale&&t.scale>0?t.scale:1,i=Math.max(0,Math.min(t.radius,t.hx-.5,t.hy-.5)),a=t.refraction?(t.band??0)*t.unit:0;return{v:e,m:t,host:n,dialog:n.closest(`dialog, [role="dialog"], [role="alertdialog"]`),g:r,sx:t.screenX,sy:t.screenY,x:t.screenX+t.bodyX*r,y:t.screenY,hx:Math.max(t.hx,.5*t.unit)*r,hy:Math.max(t.hy,.5*t.unit)*r,r:i*r,fr:Math.min(Math.max(i,a),Math.max(0,Math.min(t.hx,t.hy)-.5))*r,rest:120*t.unit*r,du:t.unit*r}},ra=e=>Number.parseInt(getComputedStyle(e).zIndex)||0,ia=(e,t,n,r,i)=>{let a=1/e.du,o=t.m,s=o.refraction,c=o.border?Math.max(0,o.borderWidth??1):0,l=o.border??o.color;i.push((t.x-e.sx)*a,(t.y-e.sy)*a,t.hx*a,t.hy*a),i.push(t.r*a,t.fr*a,Math.max(n*a,.001),Math.max(o.bevel,2)*t.du*a),i.push(o.color[0],o.color[1],o.color[2],s?R(s.frost):0),i.push(l[0],l[1],l[2],c>0?R(o.borderAlpha??1):0),i.push((s?.refract??0)*t.du*a,+!!s,c*t.g*a,ai(o).aim),i.push(o.shadow*o.strength,o.shadowSoftness*t.du*a,o.shadowOffset*t.du*a,t.du*a);let u=di(o),d=ui(e.m);i.push(u.deep*t.g*a,u.reach*t.g*a,u.soft*t.g*a,d>0?ui(o)/d:0);let f=o.glow??ti(t.v);f?i.push((t.sx+f.x*t.g-e.sx)*a,(t.sy+f.y*t.g-e.sy)*a,f.r*t.g*a,Math.max(0,f.amount)):i.push(0,0,1,0);let p=tr.get(t.v),m=p?oi(p,o):null;m?i.push((t.sx+m[0]*t.g-e.sx)*a,(t.sy+m[1]*t.g-e.sy)*a,m[2]*t.g*a,m[3]):i.push(0,0,1,0);let[h,g]=[ra(e.host),ra(t.host)];i.push((h===g?e.host.compareDocumentPosition(t.host)&Node.DOCUMENT_POSITION_FOLLOWING:g>h)?1:0,r)},aa=e=>{let t=[],n=new Set;for(let r of V){if(r.button!==!0||!r.visible)continue;n.add(r);let i=e.get(r);i===void 0&&e.set(r,i=r.lens(!1));let a=na(r,i);a&&t.push(a)}ta=n;let r=new Set,i=new Set,a=new Set;for(let e of t){let n=[];for(let r of t){if(r===e||e.dialog!==r.dialog||e.host.contains(r.host)||r.host.contains(e.host))continue;let t=it(Math.min(e.rest,r.rest));if(t<=0)continue;let i=Math.max(Math.abs(r.x-e.x)-e.hx-r.hx,Math.abs(r.y-e.y)-e.hy-r.hy),a=t*(1-ct(.5,1,i/t));a>.05&&n.push({b:r,gap:i,k:a,join:(1-ct(t/4,t/2,i))*R(I.light)})}n.sort((e,t)=>e.gap-t.gap);let o=[],s=[];for(let{b:t,k:r,join:i}of n.slice(0,4))ia(e,t,r,i,o),s.push(t.host);let c=ea.get(e.v);((c?.length??0)!==o.length||o.some((e,t)=>e!==c[t]))&&r.add(e.v),o.length?(ea.set(e.v,o),a.add(e.v)):ea.delete(e.v);let l=e.v.near??[];(l.length!==s.length||s.some(e=>!l.includes(e)))&&(e.v.near=s.length?s:void 0,i.add(e.v))}for(let e of[...ea.keys()])a.has(e)||(ea.delete(e),r.add(e));return{changed:r,regrouped:i}},oa={grain:32,most:.85},sa=(e,t,n,r,i,a)=>{let o=t.refraction;if(!o?.part||a||t.face||(o.blur??0)>0||(o.radial??0)>0||o.bezel&&o.bezel.depth>0||o.magnify<=-1||t.blob||t.droplet&&t.droplet.r>0||t.droplets?.length||e.button===!0&&I.on&&ea.get(e)?.length)return null;let s=t.unit,c=o.magnify>=0?1:1/(1+o.magnify),l=Math.max(t.hx,s/2)+2,u=Math.max(t.hy,s/2)+2,d=Math.abs(o.refract)*(1+.35*Math.abs(o.dispersion))*s,f=Math.max(o.blurCenter,o.blurEdge)+Math.log2(Math.max(s*n/2.27,.001)),p=2**(Math.ceil(Math.max(f,0))+2)+4,m=(e,t,r)=>{let i=Math.max(0,Math.floor(R(e*n,0,r)-p)),a=Math.min(r,Math.ceil(R(t*n,0,r)+p)),o=Math.min(r,Math.ceil((a-i)/oa.grain)*oa.grain);return[Math.max(0,Math.min(i,r-o)),o]},[h,g]=m(t.cx+Math.min(0,c*(t.bodyX-l))-d,t.cx+Math.max(0,c*(t.bodyX+l))+d,r),[_,v]=m(t.cy-c*u-d,t.cy+c*u+d,i);return g*v<oa.most*r*i?{x:h,y:_,w:g,h:v}:null},ca={pad:3,most:.85},la=(e,t,n,r,i,a)=>{if(i||a||e.blob||e.droplet&&e.droplet.r>0||e.droplets?.length)return null;let o=e.unit,s=Math.max(e.hx/o,.5),c=Math.max(e.hy/o,.5),l=s,u=c,d=c;if(e.face){let t=(2.6*e.face.shadow.sigma+e.face.shadow.y+3)/o;l=s+t,u=c+t,d=c+t}if((!e.face||(e.face.share??1)<1)&&e.shadow*e.strength>0){let t=e.shadowSoftness,n=e.shadowOffset;if(!(t>0)||!Number.isFinite(n))return null;l=Math.max(l,s+1.5*t),u=Math.max(u,c+Math.max(0,t-n,1.5*t-1.6*n)),d=Math.max(d,c+Math.max(0,t+n,1.5*t+1.6*n))}let f=o*t,p=(e.cx+e.bodyX)/o,m=e.cy/o,h=Math.max(0,Math.floor((p-l)*f)-ca.pad),g=Math.min(n,Math.ceil((p+l)*f)+ca.pad),_=Math.max(0,Math.floor((m-u)*f)-ca.pad),v=Math.min(r,Math.ceil((m+d)*f)+ca.pad);return g>h&&v>_&&(g-h)*(v-_)<ca.most*n*r?{x:h,y:_,w:g-h,h:v-_}:null},ua=(n,r,i,a,o=!1,s=!1)=>{let c=a===void 0?n.lens(r):a,l=cn.get(n);if(l||cn.set(n,l={sent:[],box:``}),!c||c.width<2||c.height<2){n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height),l.sent.length=0;return}let u=`${c.left}|${c.top}|${c.width}|${c.height}`;if(u!==l.box){l.box=u;let e=n.canvas.style;e.left=`${c.left}px`,e.top=`${c.top}px`,e.width=`${c.width}px`,e.height=`${c.height}px`}let d=Math.min(window.devicePixelRatio||1,2),p=Math.max(2,Math.round(c.width*d)),h=Math.max(2,Math.round(c.height*d));(n.canvas.width!==p||n.canvas.height!==h)&&(n.canvas.width=p,n.canvas.height=h,l.sent.length=0);let g=c.unit,_=c.refraction,y=!0,w,T,D=!!_&&_.paint.length>1,oe=b(c,d),et=_?.part?sa(n,c,d,p,h,oe):null;if(_){(w=ee.get(n))||ee.set(n,w={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let e=performance.now(),t=w.w===p&&w.h===h&&w.skip===oe,r=((e,t)=>!e||!!t&&e.x<=t.x&&e.y<=t.y&&e.x+e.w>=t.x+t.w&&e.y+e.h>=t.y+t.h)(w.held,et);G.active&&Math.abs(G.x-c.screenX)<=c.width/2+ce.reach&&Math.abs(G.y-c.screenY)<=c.height/2+ce.reach&&(w.near=e);let a=s&&e-w.near>ce.after;if(!(y=!i&&t&&r&&(o||a||e-w.at<120))){let n=oe?Math.max(2,Math.ceil(p/2**oe)):p,i=oe?Math.max(2,Math.ceil(h/2**oe)):h,a=v(n,i,D?p:0,D?h:0);a.back.ctx.setTransform(1,0,0,1,0,0),a.back.ctx.clearRect(0,0,n,i),oe?a.back.ctx.setTransform(n/c.width,0,0,i/c.height,0,0):a.back.ctx.setTransform(d,0,0,d,0,0),D&&a.front&&(a.front.ctx.setTransform(1,0,0,1,0,0),a.front.ctx.clearRect(0,0,p,h),a.front.ctx.setTransform(d,0,0,d,0,0)),(y=_.paint(a.back.ctx,(a.front??m).ctx)===!1&&t&&r)||(T=a,w.w=p,w.h=h,w.skip=oe,w.at=e)}}dt.length=an.length=on.length=0;let tt=_?R((1-(c.face?.kitLight??_.frost))/.4):0,nt=c.strength*Math.max(0,c.tune?.mirror??1)*tt,rt=!!c.face&&c.face.kitLight===void 0,F=rt||nt>.001?c.reflection:void 0;if(r&&c.reflection&&!F){let e=S.get(n);e&&(e.due=!0)}let it,ot=!1,st,L=-1;if(F){let e=S.get(n);e||(j.fade>0&&re(),S.set(n,e={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),st=e;let t=e,a=R(F.height*j.reach,rt?de:j.reachMin,Math.max(j.reachMin,j.reachMax,rt?de:0)),o=Math.max(2,Math.ceil((c.width+2*a)*.5)),s=Math.max(2,Math.ceil((c.height+2*a)*.5)),l=performance.now();if((r||F.live&&i||e.w!==o||e.h!==s||e.reach!==a)&&(e.due=!0),!(e.due&&e.w&&n.around===`moving`&&!F.live)){if(e.due&&e.w&&ae&&!F.live&&l-e.at<2e3)e.busy=!0;else if(e.due&&e.w&&l-e.at<400)e.timer||(e.timer=window.setTimeout(()=>{t.timer=0,S.get(n)===t&&(n.repaint=!0,Z())},400-(l-e.at)));else if(e.due){e.due=!1,(te.canvas.width!==o||te.canvas.height!==s)&&(te.canvas.width=o,te.canvas.height=s);let t=te.ctx;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,o,s),t.setTransform(.5,0,0,.5,a*.5,a*.5),F.paint(t,a),it=e,e.since&&l-e.since>=e.over&&O(e);let n=Math.max(0,F.live?Math.min(j.fade,400):j.fade),r=e.pic.tex!==null&&e.w===o&&e.h===s&&e.reach===a,i=n>0?ne(te.canvas):null;r&&i&&e.glance&&E(i,e.glance)&&re()?(ot=!0,e.since=l,e.over=n,e.even=!!F.live,e.dx=(c.left-e.left)*.5/o,e.dy=-(c.top-e.top)*.5/s):r||(e.since=0),e.glance=i,e.w=o,e.h=s,e.at=l,e.left=c.left,e.top=c.top,e.reach=a,x.push(e),y=!1}}if(e.since){y=!1;let t=(l-e.since)/e.over;L=t>=1?1:e.even?t:.5-.5*Math.cos(Math.PI*t),t<1&&C.add(n)}B(`uAroundBox`,(e.left-c.left-e.reach)/g,(e.top-c.top-e.reach)/g,e.w/.5/g,e.h/.5/g),B(`uAroundScale`,.5*g),B(`uReach`,a/g)}else B(`uAroundBox`,0,0,1,1),B(`uAroundScale`,1),B(`uReach`,0);B(`uTextured`,+!!_),B(`uRefract`,_?.refract??0),B(`uMag`,_?.magnify??0),B(`uDisp`,_?.dispersion??0),B(`uBlurCenter`,_?.blurCenter??0),B(`uBlurEdge`,_?.blurEdge??0),B(`uBlurShift`,Math.log2(Math.max(g*d/2.27,.001))),B(`uFrost`,_?.frost??0),B(`uBackSkip`,oe),B(`uFrostBlur`,Math.max(0,_?.blur??0)/g),B(`uFrostMix`,R(_?.blurMix??1));let ct=Math.max(0,_?.radial??0);B(`uRadial`,ct*window.innerWidth/g,ct*window.innerHeight/g);let ut=_?.bezel&&_.bezel.depth>0?_.bezel:void 0;B(`uBezel`,ut?ut.depth/g:0,ut?ut.bend/g:0,ut?R(ut.zoom??1,.25,8):1,ut?Math.max(0,ut.split??0):0),B(`uBezelShine`,ut?R(ut.shine??0):0);let z=c.face;if(z||_?.tab||c.frame){let e=c.frame;B(`uFrame`,e?.shine??0,e?.sheen??0,e?.hairline??0,e?.hairlineCap??0),B(`uFrameOn`,R(e?.body??0),+!!e),B(`uTab`,_?.tab?.lift??0,_?.tab?.size??0,_?.tab?.zoom??1,+!!_?.tab?.dark),B(`uFace`,z?.lift??0,z?.gain??0,z?.curve??0,z?.saturation??0),B(`uFaceBend`,z?.bezel??0,z?.pull??0,R(z?.dim??0),z?.gamma??1),B(`uFaceLight`,z?.shine??0,z?.sheen??0,z?.hairline??0,z?.hairlineCap??0),B(`uFaceMore`,R(z?.share??1),Math.max(0,z?.frost??_?.blur??0)/g,Math.max(1,z?.spread??3)/g);let t=z?.tint;B(`uFaceTint`,t?.color[0]??0,t?.color[1]??0,t?.color[2]??0,R(t?.alpha??0)),B(`uFaceMade`,z?.split??0,z?.squircle?1:R(e?.body??0)),B(`uFaceAim`,z?.kitLight===void 0?(z?.follow??0)*ai(c).mix:-1),B(`uFaceCast`,z?.shadow.y??0,z?.shadow.sigma??1,z?.shadow.alpha??0,_?.tab?.px??1)}B(`uCssPx`,1/g),B(`uSize`,p,h),B(`uRoom`,Math.max(0,c.room?.x??0)*d,Math.max(0,c.room?.top??0)*d),B(`uUnit`,g*d),B(`uDevicePx`,1/(g*d)),B(`uCenter`,c.cx/g,c.cy/g),B(`uHalf`,Math.max(c.hx/g,.5),Math.max(c.hy/g,.5));let tn=Math.max(0,Math.min(c.radius,c.hx-.5,c.hy-.5)/g);B(`uRadius`,tn);let nn=_?ut?ut.depth/g:c.band??0:0;B(`uBand`,nn);let rn=e=>Math.min(Math.max(e,nn),Math.max(0,(Math.min(c.hx,c.hy)-.5)/g));B(`uFieldRadius`,rn(tn));let[V,ln,un,dn]=c.corners?c.corners.map(e=>Math.max(0,Math.min(e,c.hx-.5,c.hy-.5)/g)):[tn,tn,tn,tn];B(`uCorners`,V,ln,un,dn),B(`uFieldCorners`,rn(V),rn(ln),rn(un),rn(dn)),B(`uBodyX`,c.bodyX/g),B(`uDrop`,(c.droplet?.x??0)/g,(c.droplet?.r??0)/g,(c.droplet?.k??0)/g);let H=c.droplets,er=H?Math.min(en.length,H.length):0;B(`uDropCount`,er);for(let e=0;e<er;e++)B(en[e],H[e].x/g,H[e].y/g,H[e].r/g,H[e].k/g);let U=c.blob;B(`uBlob`,(U?.x??0)/g,(U?.y??0)/g,(U?.hx??0)/g,(U?.hy??0)/g),B(`uBlobShape`,(U?.r??0)/g,(U?.k??0)/g),B(`uBlobNeck`,(U?.neck?.x??0)/g,(U?.neck?.w??0)/g),B(`uBlobFade`,U?.fade?.amount??0,U?.fade?.reach??.5);let W=U?.material;B(`uBlobMat`,R(W?.frost??0),Math.max(0,W?.blur??0)/g,Math.max(.05,W?.bendCurve??1.6),.35*Math.max(.05,W?.bendDepth??1)),B(`uBlobLine`,Math.max(0,W?.borderWidth??0)/g,R(W?.borderAlpha??0),+!!W,R(W?.borderShade??1));let sr=W?.color??c.color;B(`uBlobLook`,sr[0],sr[1],sr[2],Math.max(0,W?.saturation??c.tune?.saturation??1)),B(`uBevel`,Math.max(c.bevel,2));let cr=c.tune??{};B(`uRim`,.55*c.strength*(cr.rim??1)),B(`uCaustic`,.08*c.strength*(cr.caustic??1)),B(`uInner`,.1*c.strength*(cr.inner??1)),B(`uTopRefl`,.3*c.strength*(cr.reflection??1)),B(`uTopBase`,.02*c.strength*(cr.reflection??1)),B(`uRimWidth`,Math.max(.05,cr.rimWidth??1)),B(`uFresnel`,.02*(cr.fresnel??1));let lr=c.reflection?R(c.reflection.height*j.reach,j.reachMin,Math.max(j.reachMin,j.reachMax)):0,ur=Math.max(.01,j.depth)*Math.max(1,Math.min(c.hx,c.hy,lr||1/0))/g;B(`uMirror`,R(j.line)*nt,j.band*nt,ur,R(j.dim)),B(`uSoft`,Math.max(0,j.soft)*lr/g);let dr=Math.max(j.near+j.mid+j.far,.001);B(`uSeen`,j.near/dr,j.mid/dr,j.far/dr,Math.max(0,j.gain)),B(`uBounce`,Math.max(0,j.bounce),R(j.tint)*tt),B(`uFall`,Math.max(.05,j.fall)),B(`uUnder`,Math.max(0,j.under),Math.max(j.under+.001,j.underFull)),B(`uBendCurve`,Math.max(.05,cr.bendCurve??1.6)),B(`uEdgeBand`,.35*Math.max(.05,cr.bendDepth??1)),B(`uSaturation`,Math.max(0,cr.saturation??1)),B(`uFrostEdge`,Math.max(.05,cr.frostEdge??1)),B(`uShadow`,c.shadow*c.strength),B(`uShadowSoft`,c.shadowSoftness),B(`uShadowOffset`,c.shadowOffset),B(`uShadowFlush`,+!!c.shadowFlush),B(`uSurface`,...c.surface),B(`uColor`,...c.color),B(`uEdgeClear`,c.edgeClear),B(`uBorder`,...c.border??c.color);let ei=c.outline&&c.outline.alpha>0?Math.max(0,c.outline.width):0;B(`uBorderWidth`,c.border?(Math.max(0,c.borderWidth??1)+ei)/g:0),B(`uOutline`,...c.outline?.color??c.color,ei?R(c.outline.alpha):0),B(`uOutlineWidth`,ei/g),B(`uBorderAlpha`,R(c.borderAlpha??1));let{aim:q,mix:ni}=ai(c);B(`uLightDir`,Math.cos(q),Math.sin(q)),B(`uLightMix`,ni);let ri=c.glow??ti(n);B(`uGlow`,(ri?.x??0)/g,(ri?.y??0)/g,(ri?.r??0)/g,Math.max(0,ri?.amount??0)),B(`uGlowHalo`,ri?.halo?ri.halo.around===`blob`&&U?2:1:0,R(ri?.halo?.amount??0)),B(`uGlowBlob`,R(ri?.blob??1));let J=tr.get(n),ii=c.lightOf&&c.lightOf!==n?tr.get(c.lightOf):void 0;if(ii)J={...ii,x:ii.x+ii.sx-ii.bodyX-c.screenX,y:ii.y+ii.sy-c.screenY};else if(N.on&&c.pointerLight!==!1){if(!J){let e=rr(n);J={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!e&&getComputedStyle(e).pointerEvents===`none`,sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},tr.set(n,J)}J.sx=c.screenX+c.bodyX,J.sy=c.screenY,J.hx=c.hx,J.hy=c.hy,J.bodyX=c.bodyX,J.blob=U?{x:U.x,y:U.y,hx:U.hx,hy:U.hy}:null;let e=J.press||K.id!==-1&&ar(n,J)&&or(n);e!==J.press&&(nr=!0,e&&(J.x=K.x-c.screenX,J.y=K.y-c.screenY,J.onBlob=ir(J)&&(Math.abs(K.x-J.sx)>J.hx||Math.abs(K.y-J.sy)>J.hy))),J.press=e}let ui=J?oi(J,c):null;ui?B(`uLight`,ui[0]/g,ui[1]/g,ui[2]/g,ui[3]):B(`uLight`,0,0,1,0);let di=n.button===!0&&I.on?ea.get(n):void 0,ta=di?Math.min(4,di.length/li):0;B(`uNearCount`,ta),ta&&B(`uNearFade`,Math.max(.01,I.lightFade));for(let e=0;e<ta;e++){let t=si[e];for(let n=0;n<t.length;n++){let r=e*li+n*4;B(t[n],di[r],di[r+1],di[r+2],di[r+3])}B(ci[e],di[e*li+li-2],di[e*li+li-1])}if(y&&l.sent.length===dt.length&&dt.every((e,t)=>e===l.sent[t]))return;l.sent=dt.slice(),(e.width<p||e.height<h)&&(e.width=Math.max(e.width,p),e.height=Math.max(e.height,h)),t.viewport(0,0,p,h),t.activeTexture(t.TEXTURE0),w&&T?w.held=f(w.back,T.back.canvas,!0,et):t.bindTexture(t.TEXTURE_2D,w?.back.tex??se.back),t.activeTexture(t.TEXTURE1),w&&T?.front&&D?f(w.front,T.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,D&&w?.front.tex||se.front),it&&ot?([it.pic,it.was]=[it.was,it.pic],t.activeTexture(t.TEXTURE5),f(it.next,te.canvas,!0)):it&&(t.activeTexture(it.since?t.TEXTURE5:t.TEXTURE2),f(it.since?it.next:it.pic,te.canvas,!0)),st?.since&&(L>=1?O(st):ie(st,L,p,h)),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,st?.pic.tex||se.back);let Y=z||_?.tab||c.frame?(lt(),at?at.ready?at.ready:t.getProgramParameter(at.started,t.LINK_STATUS)?at.ready=P=ue(at.started):(console.warn(`[liquid-glass] the frosted surface failed to compile`,t.getAttachedShaders(at.started)?.map(e=>t.getShaderInfoLog(e)).join(` `)),at=null,M):M):M;P!==Y&&(P=Y,t.useProgram(Y.program)),sn();let na=_&&!U?.material?Math.max(0,_.blur??0)*Math.min(1,Math.max(.05,cr.frostEdge??1))*d:0,ra=na>=k.sigma&&4*c.hx*c.hy*d*d>=k.area?Math.min(k.most,Math.floor(na/k.texel)):0,ia=ra>=2?Math.ceil(p/ra)+1:0,aa=ra>=2?Math.ceil(h/ra)+1:0;if(ra>=2&&le(ia,aa)){let e=1/(ra*A.w),n=1/(ra*A.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,se.front),t.bindFramebuffer(t.FRAMEBUFFER,A.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,ia,aa),t.uniform4f(P.frostPassAt,1,ra,e,n),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,p,h),t.bindTexture(t.TEXTURE_2D,A.tex),t.uniform4f(P.frostPassAt,2,ra,e,n),P.frostPassHeld=2}else P.frostPassHeld&&(t.uniform4f(P.frostPassAt,0,1,0,0),P.frostPassHeld=0);let oa=la(c,d,p,h,ta,!!ri?.halo);oa&&(t.enable(t.SCISSOR_TEST),t.scissor(oa.x,h-oa.y-oa.h,oa.w,oa.h)),t.drawArrays(t.TRIANGLES,0,3),n.ctx.clearRect(0,0,p,h),oa?(t.disable(t.SCISSOR_TEST),n.ctx.drawImage(e,oa.x,e.height-h+oa.y,oa.w,oa.h,oa.x,oa.y,oa.w,oa.h)):n.ctx.drawImage(e,0,e.height-h,p,h,0,0,p,h),n.drawn?.()},da=new Set,eo=e=>{let t=!1;for(let n of[...da])n(e)?t=!0:da.delete(n);return t},to=!1,X=0,no=e=>{let t=X?Math.min((e-X)/1e3,1/30):1/60;X=e,(to=eo(t))?requestAnimationFrame(no):X=0},ro=()=>{!to&&da.size&&(to=!0,requestAnimationFrame(no))},io=0,ao=0,oo=e=>{if(io=0,un)return;let t=ao?Math.min((e-ao)/1e3,1/30):1/60;ao=e;let n=ln.matches,r=G.active&&!n?1:0,i=G.mix;G.mix+=(r-G.mix)*Math.min(1,t*6),Math.abs(G.mix-r)<.002&&(G.mix=r);let a=G.moved||G.mix!==i;G.moved=!1;let o=G.mix!==r;ae=oe||o,eo(t)&&(o=ae=!0);let s=I.on;if(!s&&ea.size){for(let e of ea.keys())e.near=void 0,e.dirty=!0;ea.clear()}let c=[],l=!1,u=!1,d=Y;Y=!1;for(let e of V){let r=e.step(t,n),i=ii(e,t,n),f=r||i,p=sr(e,t,n),m=ei(e,t,n),h=p||m;(f||h)&&(o=ae=!0);let g=s&&e.button===!0;g&&e.visible!==ta.has(e)&&(d=!0);let _=C.delete(e);if(!e.visible)continue;let v=e.repaint===!0;if(e.around===`changed`){let t=S.get(e);t&&l?u=!0:(e.around=void 0,t&&(l=_=t.due=!0))}if(f||h||e.dirty||v||a||_){let t=!(f||h||e.dirty||v||a),n=e.dirty;e.dirty=!1,e.repaint=!1;let r=!(f||h||n||v);g?c.push({v:e,refresh:n,repaint:f||n||v,kept:t,lightOnly:r}):ua(e,n,f||n||v,void 0,t,r)}}if(s&&(c.length||d)){let e=new Map;for(let t of c)e.set(t.v,t.v.lens(t.refresh));let{changed:t,regrouped:n}=aa(e);for(let r of c)ua(r.v,r.refresh,r.repaint||n.has(r.v),e.get(r.v),r.kept,r.lightOnly&&!t.has(r.v)&&!n.has(r.v));for(let r of t)r.visible&&!c.some(e=>e.v===r)&&ua(r,!1,n.has(r),e.get(r))}if(nr&&(o=!0),nr=!1,o)for(let e of x)e.busy=!0;if(x.length=0,oe=o,o)Z();else{io||(ao=0);let e=!1;for(let[t,n]of S)n.busy&&(n.busy=!1,n.due=!0,n.at=0,t.repaint=!0,e=!0);e&&Z()}(C.size||u)&&Z()},Z=()=>{!io&&!un&&(io=requestAnimationFrame(oo))},so=()=>{for(let e of V)e.dirty=!0;Z()},Q={at:0,timer:0,boxes:new Set,beside:new Set},co=()=>{let e=120-(performance.now()-Q.at);if(e>1){Q.timer=window.setTimeout(co,e);return}Q.timer=0,Q.boxes.clear();let t=!1;for(let e of Q.beside)V.has(e)&&(e.around=`changed`,t=!0);Q.beside.clear(),t&&Z()};window.addEventListener(`scroll`,e=>{let t=e.target instanceof Element?e.target:null;if(t&&S.size){if(!Q.boxes.has(t)){Q.boxes.add(t);let e;for(let[n,r]of S){if(!n.visible||!r.w||Q.beside.has(n)||t.contains(n.canvas))continue;e??=t.getBoundingClientRect();let i=n.canvas.getBoundingClientRect();e.right>i.left-r.reach&&e.left<i.right+r.reach&&e.bottom>i.top-r.reach&&e.top<i.bottom+r.reach&&(Q.beside.add(n),n.around=`moving`)}}Q.at=e.timeStamp,Q.timer||=window.setTimeout(co,120)}},{passive:!0,capture:!0}),window.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(G.x=e.clientX,G.y=e.clientY,G.active=!0,G.moved=!0,Z())},{passive:!0}),document.documentElement.addEventListener(`pointerleave`,()=>{G.active=!1,G.moved=!0,Z()}),window.addEventListener(`pointerdown`,e=>{if(!F.on||e.button!==0||ln.matches||!(e.target instanceof Node)||ot.has(e))return;let t=null,n=null;for(let r of V){let i=rr(r);if(r.pull===!0&&i&&i.contains(e.target)&&!i.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)){if(q.get(r)?.by)return;(!n||n.contains(i))&&(t=r,n=i)}}if(!t||!n)return;let r=ni(t);if(!r.moved){let e=getComputedStyle(n).translate;r.own=!e||e===`none`?null:e.split(` `)}let i=ri(n,r);r.by={id:e.pointerId,x:e.clientX,y:e.clientY,nowX:e.clientX,nowY:e.clientY,cx:i.x,cy:i.y,lastX:i.x,lastY:i.y,size:Math.max(n.offsetWidth,n.offsetHeight)},r.driftX=r.driftY=0,t.held=!0,Z()},{passive:!0,capture:!0}),window.addEventListener(`pointermove`,e=>{for(let t of q.values())t.by?.id===e.pointerId&&(t.by.nowX=e.clientX,t.by.nowY=e.clientY,Z())},{passive:!0,capture:!0});let lo=e=>{for(let[t,n]of q)n.by?.id===e.pointerId&&(J(t,n),Z())};window.addEventListener(`pointerup`,lo,{passive:!0,capture:!0}),window.addEventListener(`pointercancel`,lo,{passive:!0,capture:!0});let $=()=>{G.moved=!0,Z()};window.addEventListener(`pointermove`,e=>{N.on&&e.pointerId===K.id&&(K.x=e.clientX,K.y=e.clientY,K.over=e.target,$())},{passive:!0,capture:!0}),window.addEventListener(`pointerdown`,e=>{N.on&&e.button===0&&!ot.has(e)&&(K.x=e.clientX,K.y=e.clientY,K.over=e.target,K.id=e.pointerId,$())},{passive:!0,capture:!0});let uo=e=>{if(e.pointerId===K.id){K.id=-1;for(let e of tr.values())e.press=!1;$()}};window.addEventListener(`pointerup`,uo,{passive:!0,capture:!0}),window.addEventListener(`pointercancel`,uo,{passive:!0,capture:!0}),window.addEventListener(`pointerdown`,e=>{if(e.button!==0||ot.has(e)||!(e.target instanceof Node))return;let t=e.target instanceof Element?e.target.closest(cr):null,n=t&&!t.matches(`[data-disabled], [aria-disabled="true"]`)?t:null,r=null,i=null;for(let t of V){let a=rr(t);a&&!a.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)&&((t.button===!0||t.flash?!(t.pressArea??a).contains(e.target):!n||t.choices===!1||!t.visible||!a.contains(n))||(!i||i.contains(a))&&(r=t,i=a))}let a=r&&dr(r,e.clientX,e.clientY,r.button===!0||r.flash?void 0:n??void 0);a&&(a.by=e.pointerId)},{passive:!0,capture:!0});let es=e=>{for(let t of lr.values())t.by===e.pointerId&&(t.by=-1,Z())};window.addEventListener(`pointerup`,es,{passive:!0,capture:!0}),window.addEventListener(`pointercancel`,es,{passive:!0,capture:!0});let ts=e=>{if(e.key!==` `&&e.key!==`Enter`)return;let t=e.type===`keydown`;if(t&&e.repeat)return;if(!t){for(let e of lr.values())e.key=!1;return Z()}let n=document.activeElement;if(!n)return;let r=n.closest(cr),i=r&&!r.matches(`[data-disabled], [aria-disabled="true"]`)?r:null,a=null,o=null;for(let e of V){let t=rr(e);if(t&&!t.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)){if(e.button===!0){if(!n.contains(e.canvas))continue;let t=dr(e);t&&(t.key=!0)}else i&&e.choices!==!1&&e.visible&&t.contains(i)&&(!o||o.contains(t))&&(a=e,o=t)}}if(a&&i){let e=i.getBoundingClientRect(),t=dr(a,e.left+e.width/2,e.top+e.height/2,i);t&&(t.key=!0)}Z()};window.addEventListener(`keydown`,ts,!0),window.addEventListener(`keyup`,ts,!0),window.addEventListener(`focusout`,()=>{for(let e of lr.values())e.key=!1;Z()},!0);let ns=e=>{if(e.key!==` `&&e.key!==`Enter`)return;let t=e.type===`keydown`;if(t&&(!N.on||e.repeat))return;let n=document.activeElement;for(let[e,r]of tr){let i=t&&!r.free&&!!n&&n.contains(e.canvas);i&&!r.key&&!r.press&&(r.x=r.bodyX,r.y=0),r.key=i}Z()};return window.addEventListener(`keydown`,ns,!0),window.addEventListener(`keyup`,ns,!0),window.addEventListener(`focusout`,()=>{for(let e of tr.values())e.key=!1;Z()},!0),new MutationObserver(so).observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`data-theme`,`style`]}),new MutationObserver(so).observe(document.body,{attributes:!0,attributeFilter:[`data-theme`],subtree:!0}),window.matchMedia(`(prefers-color-scheme: dark)`).addEventListener(`change`,so),window.addEventListener(`resize`,so,{passive:!0}),e.addEventListener(`webglcontextlost`,()=>{un=!0;for(let e of V)e.lost(),e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height);for(let[e,t]of q){let n=rr(e);e.held=!1,n&&t.moved&&(n.style.translate=``),n&&t.scaled&&(n.style.scale=``)}q.clear(),ro(),rn=void 0}),{prepare:lt,add:e=>{V.add(e),Y=!0,Z()},remove:e=>{V.delete(e),tr.delete(e),lr.delete(e),e.button===!0&&(Y=!0,Z()),ea.delete(e),ta.delete(e),e.near=void 0;let n=q.get(e);if(n){q.delete(e),e.held=!1;let t=rr(e);t&&n.moved&&(t.style.translate=``),t&&n.scaled&&(t.style.scale=``)}let r=S.get(e);r&&(S.delete(e),C.delete(e),clearTimeout(r.timer),t.deleteTexture(r.pic.tex),t.deleteTexture(r.was.tex),t.deleteTexture(r.next.tex));let i=ee.get(e);i&&(ee.delete(e),t.deleteTexture(i.back.tex),t.deleteTexture(i.front.tex))},wake:Z,light:(e,t)=>{e.button===!0||t?.press?dr(e,void 0,void 0,void 0,t?.on,t?.press===!0&&e.button!==!0,t?.brief):dr(e,void 0,void 0,t?.on??rr(e)??void 0,void 0,!1,t?.brief)},lit:e=>(lr.get(e)?.glow.x??0)>.004||(tr.get(e)?.glow.x??0)>.004,drive:e=>(da.add(e),un?ro():Z(),()=>void da.delete(e)),resolveColor:W}}()),rn)}var on={frosted:.29,clear:.55,hold:.35,fade:.5},B={dim:.35,busy:.25,frost:3},sn={text:1.5,light:.5},cn={reading:.03,dim:.06,frost:1},V=16,ln=384,un=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},dn=e=>un(.1,.4,e.detail),H,er=e=>{let t=dn(e);return{dim:B.dim*un(.3,.75,Math.max(e.luma,2*e.bright))+B.busy*t*un(.03,.2,e.bright),frost:B.frost*t}},U=(e,t)=>t===`light`?e.luma<.6||e.contrast>.32?`dark`:`light`:e.luma>.7&&e.contrast<.22?`light`:`dark`,W=n(),G=M.createContext(null);function K(e,t=`liquid`){let n=M.useContext(G);return e??n??t}var tr={frost:10,light:{gamma:1.4,lift:128/255,gain:.55,curve:.06,saturation:1.2,shine:.198,sheen:.099,hairline:.38,hairlineCap:.3},dark:{gamma:.8,lift:30/255,gain:.83,curve:.405,saturation:1.3,shine:.275,sheen:.0825,hairline:.46,hairlineCap:0},shadow:{control:{y:7,sigma:2.2,alpha:.012},panel:{y:8,sigma:12,alpha:.06},floating:{y:8,sigma:24,alpha:.12},floatingDark:{y:8,sigma:24,alpha:.18}}},nr={bezel:.36,pull:1.3,split:.22,light:{shine:.165,sheen:.099,hairline:.34,hairlineCap:.3},dark:{shine:.22,sheen:.0825,hairline:.34,hairlineCap:0}};function rr(e,t){if(t<.45)return null;let n=.2126*e[0]+.7152*e[1]+.0722*e[2];return n<.52?`light`:n>.78?`dark`:null}function ir(e,t=1){let{shine:n,sheen:r,hairline:i,hairlineCap:a}=e?tr.dark:tr.light;return{shine:n,sheen:r,hairline:i,hairlineCap:a,body:t}}var ar={follow:1,shine:1.5,dark:{gain:.62,curve:.34}};function or(e,t,n,r,i=!1,a=.5){let o=r?tr.dark:tr.light,s=Math.max(1,Math.min(t,n)),c=R((s-64)/96),{control:l,panel:u,floating:d,floatingDark:f}=tr.shadow,p=e===`hybrid`,m=e===`clear`,h=e===`frosted`?R(a)-.5:0,g=1-(r?.3:.5)*h;return{...h?{...o,lift:r?o.lift:R(o.lift*(1+.5*h)),gain:o.gain*g,curve:o.curve*g,saturation:o.saturation*(1-.4*h)}:o,...h?{frost:tr.frost*(1+.8*h)}:void 0,...m?{frost:0,lift:0,gain:1,curve:0,saturation:1,split:nr.split}:void 0,...p&&r?ar.dark:void 0,shine:o.shine*(p?ar.shine:1),...m?r?nr.dark:nr.light:void 0,dark:r,follow:p&&!r?ar.follow:void 0,...p&&r?{kitLight:.6,hairline:0}:void 0,bezel:Math.min(20,s*(m?nr.bezel:.25)),pull:Math.min(m?nr.pull:1,120/s),shadow:i?r?f:d:{y:L(l.y,u.y,c),sigma:L(l.sigma,u.sigma,c),alpha:L(l.alpha,u.alpha,c)}}}var sr=1.08,cr=1.04,lr=.08,ur=new WeakMap,dr=new WeakMap,ei={tint:.85,blur:3,in:14,out:7,after:500},ti=200,q=.16,ni=.15,ri={x:24,y:20},J={amount:.5,in:30,out:5,even:4,back:12},ii={after:120,apart:50},ai=0,oi=0,si=24,ci=128,li=`
[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
/* Focus as an outline: the reset above clears box-shadow, focus rings included, and forced colors draws no shadows. Unlayered, so it beats a host's outline-none. */
[data-glass-host]:focus-visible{outline:2px solid #3291FF;outline-offset:2px}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;function ui(){return W.jsx(`style`,{href:`liquid-glass`,precedence:`default`,children:li})}function di({material:e=`clear`,droplet:t=`none`,tint:n,blur:r,backdrop:i,live:a=!1,slack:o=0,except:s,trigger:c,disabled:l=!1,swell:u=!0,flash:d=0,pulse:f,pulseHold:p,pull:m=!0,restHeight:h,optics:g,surface:_,darkSurface:v,look:y,floating:b=!1}){let ee=K(_===`clear`?void 0:_),te=_===`clear`?_:ee,x=e===`clear`&&te!==`liquid`?te:null,S=x&&(v??x),C=x===`frosted`||x===`clear`?y:void 0,w=C?.amount??.5,T=C?.color??``,ne=!!C?.adaptive,E=!!C,D=n??.6,re=r??0,O=!x&&n===void 0&&r===void 0&&g?.dark?.tint===void 0,ie=M.useRef(null),ae=M.useRef(t);ae.current=t;let oe=Math.max(0,typeof o==`number`?o:o.x??0),se=Math.max(0,typeof o==`number`?o:o.y??0),ce=typeof o==`object`&&!!o.fixedWidth,k=M.useRef({tint:D,blur:re,covers:O,optics:g,restHeight:h,surfaced:x,surfacedDark:S,floating:b,amount:w,dye:T,adaptive:ne,squircle:E});k.current={tint:D,blur:re,covers:O,optics:g,restHeight:h,surfaced:x,surfacedDark:S,floating:b,amount:w,dye:T,adaptive:ne,squircle:E};let A=M.useRef(null);M.useEffect(()=>A.current?.(),[t,D,re,O,g,h,x,S,b,w,T,ne,E]);let le=M.useRef(null),de=M.useRef(p);de.current=p;let tt=M.useRef(null),j=M.useRef(t);M.useEffect(()=>{let e=j.current;j.current=t,e!==t&&e!==`none`&&t!==`none`&&tt.current?.()},[t]);let nt=M.useRef(f);return M.useEffect(()=>{Object.is(nt.current,f)||(nt.current=f,le.current?.())},[f]),M.useEffect(()=>{let t=ie.current,n=t?.parentElement,r=t?.getContext(`2d`),o=l?null:an();if(!t||!n||!r||!o)return;let f=e===`clear`,p=0,h=0,g=!1,_=null,v=null,y=[1,1,1],b=[[1,1,1],[1,1,1]],ee=null,te=1,x=null,S=!1,C,w=1,T=!1,ne=!1,E=!1,D=!1,re=!1,O={canvas:document.createElement(`canvas`),ctx:null,key:``,at:0,stale:!0,fill:``,size:``,lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:``,scrolled:!1,timer:0,near:void 0},j={x:0,v:0},nt={x:0,v:0},rt={x:0,v:0},M={x:1,v:0},N={x:0,v:0},I=[],ot=[],st=(e,t,n,r)=>{let i=`${t.toFixed(1)}|${n.toFixed(3)}|${r.toFixed(3)}`;if(ot[e]===i)return;ot[e]=i;let a=I[e].el.style;a.setProperty(`--glass-drop-x`,`${t.toFixed(1)}px`),a.setProperty(`--glass-drop-size`,n.toFixed(3)),a.setProperty(`--glass-drop-out`,r.toFixed(3))},en=0,z=0,tn=0,nn=0,rn=[],B=0,W=0,G=0,K=!1,nr=()=>{K=!1,D?(nt.v+=ri.x,rt.v+=ri.y):G=q},ar=0,li=0,ui=``,di=``,ea=``,ta=0,Y=e=>{ui!==e&&(ui=e,e?n.style.setProperty(`--glass-bend`,e):n.style.removeProperty(`--glass-bend`))},na=()=>1+12/Math.max(p,1),ra=0,ia=null,aa=0,oa=e=>{e||ia===null?(clearTimeout(aa),aa=0,ia===null&&(ra=+!!e),ia!==+!!e&&(e||ia!==null)&&(X.dirty=!0),ia=+!!e,e&&o.wake()):ia&&!aa&&(aa=window.setTimeout(()=>{aa=0,ia=0,o.wake()},ei.after))},sa=null,ca=``,la=0,ua=0,da=!1,eo=e=>{clearTimeout(ua);let t=performance.now(),n=la+ti-t;if(n>0){ua=window.setTimeout(()=>eo(e),n);return}la=t;let r=sa&&function(e,t,n,r){H===void 0&&(H=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0}));let i=Math.max(2,Math.min(ln,Math.round(t.w/n))),a=Math.max(2,Math.min(ln,Math.round(t.h/n)));if(!H)return null;(H.canvas.width<i||H.canvas.height<a)&&(H.canvas.width=Math.max(H.canvas.width,i),H.canvas.height=Math.max(H.canvas.height,a)),H.fillStyle=r,H.fillRect(0,0,i,a),H.drawImage(e,t.x,t.y,t.w,t.h,0,0,i,a);let o;try{o=H.getImageData(0,0,i,a).data}catch{return null}let s=(e,t)=>{let n=(Math.min(a-1,t)*i+Math.min(i-1,e))*4;return(.2126*o[n]+.7152*o[n+1]+.0722*o[n+2])/255},c=0,l=0,u=0,d=0;for(let e=0;e<V;e++)for(let t=0;t<V;t++){let n=Math.abs(Math.sin(t*12.9898+e*78.233)*43758.5453)%1,r=Math.abs(Math.sin(t*39.3468+e*11.135)*43758.5453)%1,o=Math.floor((t+n)/V*i),f=Math.floor((e+r)/V*a),p=s(o,f);d+=Math.abs((s(o+1,f)+s(o+2,f))/2-p)+Math.abs((s(o,f+1)+s(o,f+2))/2-p),c+=p,l+=p*p,u+=+(p>=.6)}let f=Math.min(2,Math.max(1,1/n)),p=c/256;return{luma:p,contrast:Math.min(1,2*Math.sqrt(Math.max(0,l/256-p*p))),bright:u/256,detail:Math.min(1,2*d*f/256)}}(O.canvas,{x:e.x,y:e.y,w:p*e.a,h:h*e.d},e.a,O.fill);r&&sa?.read(r)&&(da=!0,X.dirty=!0,o.wake())},to=()=>{let e=C&&rr(C.color,C.alpha),t=e?e===`light`?`dark`:`light`:sa?.tone()??(S?`dark`:`light`);n.dataset.glassTone!==t&&(n.dataset.glassTone=t)},X={canvas:t,ctx:r,dirty:!0,visible:!1,button:u,flash:d,pull:m&&u,grow:1,step:(e,t)=>{let n=ia??0,r=ra!==n;r&&(ra+=(n-ra)*Math.min(1,e*(n?ei.in:ei.out)),t||Math.abs(n-ra)<.004)&&(ra=n,X.dirty=!0);let i=!!sa?.step(e,t);if(sa&&(i||da)&&(to(),X.dirty=!0),da=i,t){j.x=nt.x=rt.x=j.v=nt.v=rt.v=0,N.x=g&&ae.current===`apart`?1:0,N.v=0;for(let e of rn)e.x=N.x,e.v=0;return B=+!N.x,li=+!!D,W=G=ar=0,K=!1,Y(``),M.x=1,X.grow=1,w!==1&&(X.dirty=!0),w=1,!1}let o=W>0;W=Math.max(0,W-e);let s=G>0;G=Math.max(0,G-e);let c=D||o||s?1:0,l=E||u&&X.held===!0||o,d=l?Math.min(sr,na()):c?Math.min(cr,na()):1,m=et(j,+!!l,P.press,e),_=et(nt,c,P.hoverX,e),v=et(rt,c,P.hoverY,e),y=et(M,d,P.press,e),b=ae.current===`apart`&&X.visible&&!E,ee=I.length>0,te=g?et(N,+!!b,ee?b?P.budBody:P.budIn:b?P.dropletOut:P.dropletIn,e):!1;nn=ee&&b?nn+e:0;for(let t=0;t<I.length;t++){let n=b&&nn>=at.wait+(t?at.lead+(t-1)*at.stagger:0);(et(rn[t]??={x:0,v:0},+!!n,n?P.budOut:P.budIn,e)||b&&!n)&&(te=!0)}B=R(B+(b?-1:1)*e*12),K&&(b||N.x<ni)&&nr(),ar=R(ar+(+!!o-ar)*Math.min(1,e*(o?J.in:J.out))),!o&&ar<.004&&(ar=0),li=R(li+(c-li)*Math.min(1,e*(c>li?J.even:J.back)));let x=ar*J.amount*2*lr;Y(ar?`${(1+x*(nt.x-li)*h/Math.max(p,1)).toFixed(4)} ${(1+x*(rt.x-li)).toFixed(4)}`:``),X.grow=M.x;let S=1-w>.004;return w=S?w+(1-w)*Math.min(1,e*14):1,m||_||v||y||te||o||s||K||ar>0||S||r||i||f&&a&&X.visible},lens:e=>{if(e){p=n.offsetWidth,h=n.offsetHeight;let e=getComputedStyle(n),t=e=>e.endsWith(`%`)?Math.min(p,h)*parseFloat(e)/100:parseFloat(e)||0,r=t(e.borderTopLeftRadius);_=r>=Math.min(p,h)/2-.5?null:r;let i=[r,t(e.borderTopRightRadius),t(e.borderBottomRightRadius),t(e.borderBottomLeftRadius)];v=_!==null&&i.some(e=>Math.abs(e-r)>.01)?i:null;let a=g,s=ae.current===`none`?[]:[...n.children].filter(e=>e.hasAttribute(`data-glass-drop`));g=s.length>0;let c=s.length===1?s[0].dataset.glassDrop:``,l=c===`above`||c===`beside`;I=s.length>1||l?s.map(e=>({x:e.offsetLeft+n.clientLeft+e.offsetWidth/2-p/2,y:e.offsetTop+n.clientTop+e.offsetHeight/2-h/2,r:e.offsetWidth/2,el:e})).sort((e,t)=>e.x-t.x).slice(0,4):[],ot.length=0,en=I.length>1?Math.max(0,p/2-(I[0].x-I[0].r-Math.max(0,I[1].x-I[1].r-I[0].x-I[0].r))):0,z=c===`above`?Math.max(0,-h/2-(I[0].y-I[0].r)):0,tn=c===`beside`?I[0].x<0?-Math.max(0,-p/2-(I[0].x-I[0].r)):Math.max(0,I[0].x+I[0].r-p/2):0,g!==a&&o.wake();let u=o.resolveColor(function(e){for(let t=e;t;t=t.parentElement){let e=getComputedStyle(t).backgroundColor;if(dt(e))return e}return getComputedStyle(document.documentElement).colorScheme.includes(`dark`)?`black`:`white`}(n.parentElement));if(y=[u[0],u[1],u[2]],f){let e=k.current.optics,t=.2126*y[0]+.7152*y[1]+.0722*y[2],r=e?.tintColor||getComputedStyle(n).getPropertyValue(`--glass-tint`).trim()||(t>.5?``:e?.dark?.tintColor??``),i=r?o.resolveColor(r):null,a=i?[i[0],i[1],i[2]]:t>.5?[1,1,1]:[0,0,0];S=(.2126*a[0]+.7152*a[1]+.0722*a[2]>.5?`light`:`dark`)==`dark`;let{dye:s,adaptive:c,surfaced:l}=k.current,u=s?o.resolveColor(s):null;C=u?{color:[u[0],u[1],u[2]],alpha:u[3]}:void 0;let d=c?`${l}:${S}`:``;d!==ca&&(ca=d,sa=d?function(e,t){let n=null,r=null,i=t?`dark`:`light`,a=+!!t,o=0,s=t=>{if(!n)return!0;if(!e)return Object.keys(t).some(e=>Math.abs(t[e]-n[e])>cn.reading);let[r,a]=[er(n),er(t)];return U(t,i)!==U(n,i)||Math.abs(a.dim-r.dim)>=cn.dim||Math.abs(a.frost-r.frost)>=cn.frost};return{read:e=>s(e)?(n=e,!0):!1,step:(t,s)=>{if(!n)return!1;let c=!r,l=!1;if(!r||s)r=n;else if(r!==n){let i=1-Math.exp(-Math.min(t,.1)/(e?on.clear:on.frosted)),a={...r};for(let e of Object.keys(a))a[e]+=(n[e]-a[e])*i;l=Object.keys(a).some(e=>Math.abs(a[e]-n[e])>.004),r=l?a:n}if(e){let e=U(n,i);o=e===i?0:o+t,e!==i&&(c||s||o>=on.hold)&&(i=e,o=0);let r=+(i===`dark`);a=c||s?r:a<r?Math.min(r,a+t/on.fade):Math.max(r,a-t/on.fade),l||=a!==r||o>0}return l},tone:()=>e&&n?i:null,apply:(n,i=null)=>{if(!r)return;let o=dn(r);if(e){let e=er(r);n.frost=Math.max(n.frost??0,Math.round(e.frost/1.5)*1.5);let t=i?+(i===`light`):a;n.dim=e.dim*t*t*(3-2*t);return}let s=Math.round(o*12)/64;n.lift=n.lift*(1-s)+((i?i===`light`:t)?0:s),n.gain*=1-s,n.curve*=1-s,n.saturation*=1-s;let c=r.luma*(1-o)*(1-un(.1,.4,r.contrast));n.shadow={...n.shadow,alpha:Math.min(1,n.shadow.alpha*(1+sn.text*o)*(1-sn.light*un(.6,.95,c)))}}}}(l===`clear`,S):null,d&&(O.stale=!0),la=0),to(),b=[a,a];let f=S?{...e,...e?.dark}:e,p=f?.borderColor&&(f.borderAlpha??0)>0?o.resolveColor(f.borderColor):null;ee=p?[[p[0],p[1],p[2]],[p[0],p[1],p[2]]]:null,te=p?R((f?.borderAlpha??0)*p[3]):1;let m=(f?.outlineAlpha??0)>0?o.resolveColor(f?.outlineColor||`#000000`):null;x=m?{color:[m[0],m[1],m[2]],alpha:R((f?.outlineAlpha??0)*m[3])}:null,w=1,ne=!0}else{let e=`glassReady`in n.dataset,t=n.style.transition;n.style.transition=`none`,e&&delete n.dataset.glassReady;let r=getComputedStyle(n),i=o.resolveColor(r.backgroundColor),a=r.borderTopStyle===`solid`&&parseFloat(r.borderTopWidth)||0,s=o.resolveColor(r.borderTopColor),c=r.backgroundImage!==`none`||r.borderTopStyle!==`solid`&&r.borderTopStyle!==`none`;e&&(n.dataset.glassReady=``,getComputedStyle(n).backgroundColor),n.style.transition=t;let l=lt(y,[i[0],i[1],i[2]],i[3]),u=a>0&&s[3]>.02?lt(l,[s[0],s[1],s[2]],s[3]):null;T=c||i[3]<.02&&!u;let d=ne?lt(b[0],b[1],w):l,f=ne&&ee?lt(ee[0],ee[1],w):u??l,p=ne&&(d.some((e,t)=>Math.abs(e-l[t])>.004)||!!ee!=!!u);b=[d,l],ee=u?[f,u]:null,w=+!p,ne=!0,p&&o.wake()}}if(p<2||h<2)return null;if(T)return re&&(re=!1,delete n.dataset.glassReady),null;let r=R(j.x,-.12,1.15),c=Math.max(.5,M.x),l=L(1,Math.min(sr,na()),r)/c,d=h*lr/c,m=I.length>0,E=g?R(N.x,0,m?1.2:1.06):0,D=m?en*E:h*1.25*E,ie=z*(1-E),A=Math.abs(tn)*(1-E),le=Math.sign(tn),de=Math.max(1,k.current.restHeight??h),et=h/2*l+d*rt.x,tt=(p/2-h/2)*l+d*L(nt.x-rt.x,nt.x*.5,ct(0,.15,E)),P=m?Math.ceil((I[I.length-1].x-(p/2-en))*at.overshoot)+2:0,nn=Math.max(p/2*l+d*nt.x,!m&&E>.001?tt+et:0),an=X.pulled?.sx??1,V=X.pulled?.sy??1,ln=ta>0?ta:an===1&&V===1?0:Math.max(p,h)<=F.smallUntil?F.smallStretchMax:F.stretchMax,H=u?Math.ceil(it(h)/4)+3:0,W=k.current.optics,G=(W?.shadow??1)>0,K=(u?34:20.4)*Math.max(.05,W?.shadowSoftness??1)*1.5,nr=((u?22:11)*Math.max(0,W?.shadowOffset??1)*1.6+K)/120,ar=G&&(W?.shadowSoftness??1)>1?Math.ceil(de*K/120)+8:0,cr=W?.bendMode===`bezel`?W.bendDepth===void 0?Math.min(.3*Math.min(p,h),36):R(W.bendDepth)*Math.min(p,h)/2:0,ur=cr>0?{depth:cr,bend:(W?.refraction??2)*.5*cr,zoom:W?.zoom,split:.2*Math.max(0,W?.dispersion??.6),shine:W?.rimShine}:void 0,dr=ur&&ur.bend<0?Math.ceil(-ur.bend)+2:0,ti=S?k.current.surfacedDark:k.current.surfaced,q=ti&&ti!==`liquid`?or(ti,p,de,S,k.current.floating,k.current.amount):void 0;q&&k.current.squircle&&(q.squircle=!0,q.tint=C,sa?.apply(q,C&&rr(C.color,C.alpha)));let ni=q?Math.ceil(2.5*Math.max(tr.frost,q.frost??0,q.shadow.sigma))+2:0,ri=!q&&W?.frame?ir(S):void 0,J=ri?ce?14:26:0,li=e=>Math.max(8,ni,J,Math.ceil(nn*(1+e)-p/2+2),H,P,ar,dr,tn?Math.ceil(Math.abs(tn))+10:0),ui=e=>Math.max(10,ni,J,Math.ceil(et*(1+e)-h/2+2),H,Math.ceil(ar/3),dr,z?Math.ceil(z)+10:0),Y=li(ln),ia=ui(ln),aa=Math.max(q?ni+q.shadow.y:G?Math.round(de*Math.max(.8,nr+.08)+4)+(ar?8:0):ia,dr),ua=ia+(oe>0||se>0?(si-(Math.ceil(h)+ia+aa)%si)%si:0),da=ln?{x:Y-li(0),top:ia-ui(0)}:void 0,no=oe>0&&!ce?(ci-(Math.ceil(p)+2*Y)%ci)%ci:0,io=`${Y+p/2}px ${ua+h/2}px`,ao=an===1&&V===1?``:`${(1/an).toFixed(6)} ${(1/V).toFixed(6)}`;(ao!==di||ao&&io!==ea)&&(t.style.transformOrigin=ea=io,t.style.scale=di=ao);let oo=n.getBoundingClientRect(),Z=R(j.x),so=de/120,Q=L(50.4,62,Z),co=_===null?999:_*(et/(h/2)),lo=v?v.map(e=>e*(et/(h/2))):void 0,{optics:$,covers:uo}=k.current,es=uo||q?.kitLight!==void 0?ra:0,ts=es?L(k.current.tint,Math.max(k.current.tint,ei.tint),es):k.current.tint,ns=es?L(k.current.blur,Math.max(k.current.blur,ei.blur),es):k.current.blur,rs=R(S?$?.dark?.tint??ts:ts);q?.kitLight!==void 0&&(q.kitLight=rs);let is=Math.max(R($?.light??1,0,3),1e-4),as=h*.34*V*ct(0,.15,E)*(1-ct(.8,1,E)),os=Math.hypot(et*V,D*l*an/2)-et*V,ss=m?I.flatMap((e,t)=>{let n=Math.min(rn[t]?.x??0,1+at.overshoot),r=L(at.seed,1,ct(0,Math.min(1,at.grown+t*at.grownStep),n)),i=L(L(I[0].x,e.x,R(at.from)),e.x,n);if(st(t,i-e.x,r,R(n)),n<=.001)return[];let a=de*at.softness*ct(0,.15,n)*(1-ct(.8,1,n));return[{x:i,y:e.y+ie/2,r:e.r*r,k:a*(1-.6*B)}]}):void 0;return{left:-Y-n.clientLeft,top:-ua-n.clientTop,width:p+2*Y+no,height:h+ua+aa,room:da,unit:so,cx:Y+p/2,cy:ua+h/2-ie/2,hx:((p/2-D/2)*l+d*nt.x)*an+A/2,hy:et*V+ie/2,radius:co,corners:lo,bodyX:-D/2*l*an+le*A/2,droplets:ss,droplet:!m&&E>.001?{x:tt*an,r:et*V,k:L(as,Math.min(as,4*os),B)}:void 0,bevel:(_===null?Q:Math.min(Q,co/so*1.2))*Math.max(.05,$?.bevel??1),band:_===null||g?void 0:Q*.35*Math.max(.05,$?.bendDepth??1),face:q,frame:ri,shadow:.12*L(.55,1,Z)*Math.max(0,$?.shadow??1)/is,shadowSoftness:34*L(.6,1,Z)*Math.max(.05,$?.shadowSoftness??1),shadowOffset:22*L(.5,1,Z)*Math.max(0,$?.shadowOffset??1),shadowFlush:$?.shadowFlush,strength:is,tune:$&&{rim:$.rim,rimWidth:$.rimWidth,fresnel:$.fresnel,inner:$.inner,reflection:$.reflection,caustic:$.caustic,mirror:$.mirror,bendCurve:$.bendCurve,bendDepth:$.bendDepth,saturation:$.saturation,frostEdge:$.frostEdge},color:lt(b[0],b[1],w),border:ee?lt(ee[0],ee[1],w):void 0,borderAlpha:f?te:void 0,borderWidth:f?$?.borderWidth:void 0,outline:f&&x?{...x,width:Math.max(0,$?.outlineWidth??1)}:void 0,surface:y,edgeClear:.2,cursorLight:$?.cursorLight??!0,pointerLight:$?.pointerLight??!0,reflection:f?{height:de,live:a,paint:(e,t)=>{let r=n.getBoundingClientRect(),a={left:r.left+(r.width-p)/2-Y,top:r.top+(r.height-h)/2-ua,width:p+2*Y+no,height:h+ua+aa};ue(e,(i?n.closest(i):null)??document.body,{skip:e=>e===n||e.hasAttribute(`data-glass-skip`)||!!s&&e.matches(s),onStale:ro,origin:a,region:{left:a.left-t,top:a.top-t,right:a.left+a.width+t,bottom:a.top+a.height+t}})}}:void 0,refraction:f?{paint:e=>{e.translate(Y,ua);let t=ut(y),r=t!==O.fill;O.fill=t,e.fillStyle=t,e.fillRect(-Y,-ua,p+2*Y+no,h+ua+aa);let c=(i?n.closest(i):null)??document.body,l=n.getBoundingClientRect(),u=l.left+(l.width-p)/2,d=l.top+(l.height-h)/2,f=e.canvas,m=`${f.width}:${f.height}:${Math.round(u*2)}:${Math.round(d*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,g=performance.now();O.ctx||=O.canvas.getContext(`2d`);let _={left:u-Y,top:d-ua,right:u+p+Y,bottom:d+h+aa},v=u-O.lx+scrollX-O.sx,b=d-O.ly+scrollY-O.sy,ee=O.pinned.filter(e=>{let t=e.getBoundingClientRect();return t.width>0&&t.height>0&&t.right>_.left&&t.left<_.right&&t.bottom>_.top&&t.top<_.bottom}),te=scrollX===O.sx&&scrollY===O.sy?ee.every(e=>O.painted.includes(e)):O.rigid&&!ee.length&&!O.pins.some(e=>e.right>v-Y&&e.left<v+p+Y&&e.bottom>b-ua&&e.top<b+h+aa),x=!a&&te&&O.size===`${f.width}:${f.height}`&&Math.abs(v)<.05&&Math.abs(b)<.05,S=e.getTransform(),C=m!==O.key,w=!a&&O.ex+O.ey>0&&te&&S.a===O.a&&S.d===O.d&&v-Y>O.box.left-.05&&b-ua>O.box.top-.05&&v+p+Y<O.box.right+.05&&b+h+aa<O.box.bottom+.05,T=O.scrolled;O.scrolled=!1,O.near!==X.near&&(O.near=X.near,O.stale=!0);let ne=g-O.at>(a?12:120),E=x&&T,D=!!O.ctx&&(O.stale||(w?r:C&&!x||ne&&!E));if(clearTimeout(O.timer),O.timer=0,O.ctx&&D){O.stale=!1,O.key=m,O.at=g,O.size=`${f.width}:${f.height}`,O.lx=u,O.ly=d,O.sx=scrollX,O.sy=scrollY;let e=a?0:oe,t=a?0:se,r=Math.round(e*S.a),i=Math.round(t*S.d);O.ex=r,O.ey=i,O.a=S.a,O.d=S.d,O.e=S.e,O.f=S.f,O.box={left:-Y-e,top:-ua-t,right:p+Y+e,bottom:h+aa+t};let l={left:_.left-e,top:_.top-t,right:_.right+e,bottom:_.bottom+t};(O.canvas.width!==f.width+2*r||O.canvas.height!==f.height+2*i)&&(O.canvas.width=f.width+2*r,O.canvas.height=f.height+2*i);let v=O.ctx;v.setTransform(1,0,0,1,0,0),v.clearRect(0,0,O.canvas.width,O.canvas.height),v.setTransform(S.a,S.b,S.c,S.d,S.e+r,S.f+i);let y={pinned:[],touched:!1,loose:!1,text:!1,within:{left:u,top:d,right:u+p,bottom:d+h}};ue(v,c,{origin:{left:u,top:d},region:l,pinnedIn:_,skip:e=>e===n||e.hasAttribute(`data-glass-skip`)||!!X.near?.includes(e)||!!s&&e.matches(s),onStale:()=>{O.stale=!0,X.dirty=!0,o.wake()},found:y}),(k.current.covers||k.current.surfaced===`hybrid`)&&oa(y.text),sa&&eo({x:S.e+r,y:S.f+i,a:S.a,d:S.d}),O.pinned=y.pinned,O.rigid=!y.loose,O.painted=[],O.pins=[];for(let e of y.touched?y.pinned:[]){let t=e.getBoundingClientRect();t.width>0&&t.height>0&&t.right>_.left&&t.left<_.right&&t.bottom>_.top&&t.top<_.bottom&&(O.painted.push(e),O.pins.push({left:t.left-u,top:t.top-d,right:t.right-u,bottom:t.bottom-d}))}}e.save(),e.setTransform(1,0,0,1,0,0);let re=w&&!D,ie=re?-Math.round(O.ex+O.a*v+O.e-S.e):-O.ex,ae=re?-Math.round(O.ey+O.d*b+O.f-S.f):-O.ey;e.drawImage(O.canvas,ie,ae),e.restore(),(re?!x||!T&&g-O.at>ii.after:E&&ne&&!D)&&function(e,t){let n=()=>{let r=Math.max(ai,oi+ii.after)-performance.now();if(r>0)return e(window.setTimeout(n,r));ai=performance.now()+ii.apart,e(0),t()};e(window.setTimeout(n,ii.after))}(e=>O.timer=e,()=>{O.stale=!0,X.repaint=!0,o.wake()});let ce=`${f.width}:${f.height}:${ie}:${ae}`,A=ce!==O.read;return O.read=ce,re&&A&&(oi=g),D||r||A},refract:L(44,37,Z)*Math.max(0,$?.refraction??1),magnify:Math.max(0,$?.magnify??0),dispersion:Math.max(0,$?.dispersion??.12),blurCenter:Math.max(0,$?.clearBlur??.35),blurEdge:Math.max(0,$?.clearBlurEdge??2.2),frost:q?0:rs,blur:q?q.frost??tr.frost:ns,blurMix:$?.frostMix,radial:$?.bendMode===`radial`?.065*Math.max(0,$?.refraction??1):void 0,bezel:ur}:void 0,screenX:oo.left+oo.width/2,screenY:oo.top+oo.height/2,scale:oo.width/Math.max(p*an,.001)}},drawn:()=>{re||(re=!0,n.dataset.glassReady=``)},lost:()=>{delete n.dataset.glassReady,X.grow=1}},no=()=>n.matches(`:disabled, [aria-disabled='true']`),ro=()=>{X.dirty=!0,o.wake()};A.current=ro,tt.current=()=>{u&&!n.matches(`:disabled`)&&(g&&ae.current===`merged`&&N.x>=ni?K=!0:nr(),ro())},le.current=()=>{u&&!n.matches(`:disabled`)&&(D&&(nt.v+=ri.x,rt.v+=ri.y),W=Math.max(0,de.current??q),o.light(X),ro())},ur.set(n,()=>{o.light(X),ro()}),dr.set(n,(e,t,n)=>{ta!==n&&(X.dirty=!0),ta=n,X.pulled={x:0,y:0,sx:e,sy:t},X.repaint=!0,o.wake()});let io=()=>{ur.delete(n),dr.delete(n)},ao=()=>{u&&!no()&&(E=!0,o.wake())},oo=()=>{E=!1,o.wake()},Z=e=>{u&&e.pointerType===`mouse`&&!no()&&(D=!0,ro())},so=()=>{E=!1,D=!1,ro()},Q=(c?n.closest(c):null)??n;Q!==n&&(X.pressArea=Q),Q.addEventListener(`pointerdown`,ao),Q.addEventListener(`pointerup`,oo),Q.addEventListener(`pointercancel`,oo),Q.addEventListener(`pointerenter`,Z),Q.addEventListener(`pointerleave`,so);let co=new IntersectionObserver(([e])=>{X.visible=e.isIntersecting,ro()});co.observe(n);let lo=new ResizeObserver(ro);lo.observe(n),n.addEventListener(`glass-measure`,ro);let $=new MutationObserver(ro);$.observe(n,{childList:!0,attributes:!0,attributeFilter:[`class`,`disabled`,`aria-pressed`,`aria-checked`,`aria-selected`,`aria-expanded`,`data-state`]});let uo=e=>{let r=e.target instanceof Element?e.target:null;if(!r)O.scrolled=!0;else if(r.contains(n))O.stale=!0;else{let e=r.getBoundingClientRect(),n=t.getBoundingClientRect();if(!(e.right>n.left&&e.left<n.right&&e.bottom>n.top&&e.top<n.bottom))return}X.repaint=!0,o.wake()};return f&&addEventListener(`scroll`,uo,{passive:!0,capture:!0}),o.add(X),()=>{o.remove(X),clearTimeout(O.timer),clearTimeout(aa),clearTimeout(ua),r.clearRect(0,0,t.width,t.height),co.disconnect(),lo.disconnect(),n.removeEventListener(`glass-measure`,ro),$.disconnect(),removeEventListener(`scroll`,uo,{capture:!0}),Q.removeEventListener(`pointerdown`,ao),Q.removeEventListener(`pointerup`,oo),Q.removeEventListener(`pointercancel`,oo),Q.removeEventListener(`pointerenter`,Z),Q.removeEventListener(`pointerleave`,so),delete n.dataset.glassReady,delete n.dataset.glassTone,n.style.removeProperty(`--glass-bend`);for(let e of I)for(let t of[`--glass-drop-x`,`--glass-drop-size`,`--glass-drop-out`])e.el.style.removeProperty(t);t.style.scale=``,A.current=null,le.current=null,tt.current=null,io()}},[e,i,a,oe,se,ce,s,c,l,u,d,m]),W.jsxs(W.Fragment,{children:[W.jsx(ui,{}),W.jsx(`canvas`,{ref:ie,"aria-hidden":!0,style:{position:`absolute`,zIndex:-1,maxWidth:`none`,pointerEvents:`none`,width:0,height:0}})]})}var ea={bendMode:`radial`,borderColor:`#000000`,borderAlpha:0,borderWidth:.95,outlineColor:`#000000`,outlineAlpha:0,outlineWidth:.1,frostMix:1,frostEdge:1,saturation:1.5,refraction:1,bendDepth:.7,bendCurve:12,dispersion:0,magnify:0,light:0,cursorLight:!1,shadow:0},ta=`0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08)`,Y=.85,na={tintColor:`#282828`,tint:.62,borderColor:`#ffffff`,borderAlpha:.45,outlineColor:`#000000`,outlineAlpha:.17},ra=3,ia={clear:`border border-transparent bg-white/(--glass-card-tint) text-neutral-900 backdrop-blur-(--glass-card-blur) backdrop-saturate-150 dark:border-white/45 dark:bg-[#282828]/(--glass-card-tint-dark) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900`,tinted:``},aa={clear:0,default:.5,tinted:1};function oa({children:e,material:t=`clear`,surface:n,tintAmount:r=`default`,tintColor:i,adaptive:a=!0,tint:o,blur:s,live:c=!1,optics:l,className:u=``,style:d,...f}){let p=K(n===`clear`?void 0:n,o===void 0&&s===void 0&&!l?`frosted`:`liquid`),m=n===`clear`?n:p,h={amount:typeof r==`number`?r:aa[r],color:i,adaptive:a},g=s??ra,_=/(^|\s)!?rounded-/.test(u)?``:`rounded-[28px]`,v={"--glass-card-tint":`${Math.min(1,Math.max(0,o??Y))*100}%`,"--glass-card-tint-dark":`${Math.min(1,Math.max(0,o??na.tint))*100}%`,"--glass-card-blur":`${Math.max(0,g)}px`},y=M.useMemo(()=>({...ea,...l,dark:{tintColor:na.tintColor,tint:o??na.tint,borderColor:l?.borderColor??na.borderColor,borderAlpha:l?.borderAlpha??na.borderAlpha,outlineColor:l?.outlineColor??na.outlineColor,outlineAlpha:l?.outlineAlpha??na.outlineAlpha,...l?.dark}}),[l,o]);return W.jsxs(`div`,{"data-glass-host":``,className:`${_} ${ia[t]} ${u}`,style:{...v,...d},...f,children:[W.jsx(di,{material:t,surface:m,darkSurface:m===`hybrid`?`liquid`:void 0,look:h,tint:o??Y,blur:g,live:c,swell:!1,optics:y}),(m!==`frosted`&&m!==`clear`||t!==`clear`)&&W.jsx(`span`,{"aria-hidden":!0,className:`pointer-events-none absolute inset-0 rounded-[inherit] ${m===`hybrid`&&t===`clear`?`hidden dark:block [[data-glass-tone=dark]>&]:block [[data-glass-tone=light]>&]:hidden`:``}`,style:{zIndex:-2,boxShadow:ta}}),e]})}export{oa as GlassCard,oa as default};