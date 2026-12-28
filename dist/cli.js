#!/usr/bin/env node
"use strict";var ci=Object.create;var Ut=Object.defineProperty;var di=Object.getOwnPropertyDescriptor;var ui=Object.getOwnPropertyNames;var fi=Object.getPrototypeOf,pi=Object.prototype.hasOwnProperty;var hi=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var gi=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of ui(e))!pi.call(t,r)&&r!==n&&Ut(t,r,{get:()=>e[r],enumerable:!(i=di(e,r))||i.enumerable});return t};var D=(t,e,n)=>(n=t!=null?ci(fi(t)):{},gi(e||!t||!t.__esModule?Ut(n,"default",{value:t,enumerable:!0}):n,t));var vt=hi((qe,Wn)=>{(function(t,e){typeof qe=="object"&&typeof Wn<"u"?e(qe):typeof define=="function"&&define.amd?define(["exports"],e):e(t.WHATWGFetch={})})(qe,(function(t){"use strict";var e=typeof globalThis<"u"&&globalThis||typeof self<"u"&&self||typeof global<"u"&&global||{},n={searchParams:"URLSearchParams"in e,iterable:"Symbol"in e&&"iterator"in Symbol,blob:"FileReader"in e&&"Blob"in e&&(function(){try{return new Blob,!0}catch{return!1}})(),formData:"FormData"in e,arrayBuffer:"ArrayBuffer"in e};function i(c){return c&&DataView.prototype.isPrototypeOf(c)}if(n.arrayBuffer)var r=["[object Int8Array]","[object Uint8Array]","[object Uint8ClampedArray]","[object Int16Array]","[object Uint16Array]","[object Int32Array]","[object Uint32Array]","[object Float32Array]","[object Float64Array]"],s=ArrayBuffer.isView||function(c){return c&&r.indexOf(Object.prototype.toString.call(c))>-1};function o(c){if(typeof c!="string"&&(c=String(c)),/[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(c)||c==="")throw new TypeError('Invalid character in header field name: "'+c+'"');return c.toLowerCase()}function l(c){return typeof c!="string"&&(c=String(c)),c}function a(c){var d={next:function(){var y=c.shift();return{done:y===void 0,value:y}}};return n.iterable&&(d[Symbol.iterator]=function(){return d}),d}function u(c){this.map={},c instanceof u?c.forEach(function(d,y){this.append(y,d)},this):Array.isArray(c)?c.forEach(function(d){if(d.length!=2)throw new TypeError("Headers constructor: expected name/value pair to be length 2, found"+d.length);this.append(d[0],d[1])},this):c&&Object.getOwnPropertyNames(c).forEach(function(d){this.append(d,c[d])},this)}u.prototype.append=function(c,d){c=o(c),d=l(d);var y=this.map[c];this.map[c]=y?y+", "+d:d},u.prototype.delete=function(c){delete this.map[o(c)]},u.prototype.get=function(c){return c=o(c),this.has(c)?this.map[c]:null},u.prototype.has=function(c){return this.map.hasOwnProperty(o(c))},u.prototype.set=function(c,d){this.map[o(c)]=l(d)},u.prototype.forEach=function(c,d){for(var y in this.map)this.map.hasOwnProperty(y)&&c.call(d,this.map[y],y,this)},u.prototype.keys=function(){var c=[];return this.forEach(function(d,y){c.push(y)}),a(c)},u.prototype.values=function(){var c=[];return this.forEach(function(d){c.push(d)}),a(c)},u.prototype.entries=function(){var c=[];return this.forEach(function(d,y){c.push([y,d])}),a(c)},n.iterable&&(u.prototype[Symbol.iterator]=u.prototype.entries);function A(c){if(!c._noBody){if(c.bodyUsed)return Promise.reject(new TypeError("Already read"));c.bodyUsed=!0}}function f(c){return new Promise(function(d,y){c.onload=function(){d(c.result)},c.onerror=function(){y(c.error)}})}function h(c){var d=new FileReader,y=f(d);return d.readAsArrayBuffer(c),y}function b(c){var d=new FileReader,y=f(d),p=/charset=([A-Za-z0-9_-]+)/.exec(c.type),E=p?p[1]:"utf-8";return d.readAsText(c,E),y}function x(c){for(var d=new Uint8Array(c),y=new Array(d.length),p=0;p<d.length;p++)y[p]=String.fromCharCode(d[p]);return y.join("")}function L(c){if(c.slice)return c.slice(0);var d=new Uint8Array(c.byteLength);return d.set(new Uint8Array(c)),d.buffer}function k(){return this.bodyUsed=!1,this._initBody=function(c){this.bodyUsed=this.bodyUsed,this._bodyInit=c,c?typeof c=="string"?this._bodyText=c:n.blob&&Blob.prototype.isPrototypeOf(c)?this._bodyBlob=c:n.formData&&FormData.prototype.isPrototypeOf(c)?this._bodyFormData=c:n.searchParams&&URLSearchParams.prototype.isPrototypeOf(c)?this._bodyText=c.toString():n.arrayBuffer&&n.blob&&i(c)?(this._bodyArrayBuffer=L(c.buffer),this._bodyInit=new Blob([this._bodyArrayBuffer])):n.arrayBuffer&&(ArrayBuffer.prototype.isPrototypeOf(c)||s(c))?this._bodyArrayBuffer=L(c):this._bodyText=c=Object.prototype.toString.call(c):(this._noBody=!0,this._bodyText=""),this.headers.get("content-type")||(typeof c=="string"?this.headers.set("content-type","text/plain;charset=UTF-8"):this._bodyBlob&&this._bodyBlob.type?this.headers.set("content-type",this._bodyBlob.type):n.searchParams&&URLSearchParams.prototype.isPrototypeOf(c)&&this.headers.set("content-type","application/x-www-form-urlencoded;charset=UTF-8"))},n.blob&&(this.blob=function(){var c=A(this);if(c)return c;if(this._bodyBlob)return Promise.resolve(this._bodyBlob);if(this._bodyArrayBuffer)return Promise.resolve(new Blob([this._bodyArrayBuffer]));if(this._bodyFormData)throw new Error("could not read FormData body as blob");return Promise.resolve(new Blob([this._bodyText]))}),this.arrayBuffer=function(){if(this._bodyArrayBuffer){var c=A(this);return c||(ArrayBuffer.isView(this._bodyArrayBuffer)?Promise.resolve(this._bodyArrayBuffer.buffer.slice(this._bodyArrayBuffer.byteOffset,this._bodyArrayBuffer.byteOffset+this._bodyArrayBuffer.byteLength)):Promise.resolve(this._bodyArrayBuffer))}else{if(n.blob)return this.blob().then(h);throw new Error("could not read as ArrayBuffer")}},this.text=function(){var c=A(this);if(c)return c;if(this._bodyBlob)return b(this._bodyBlob);if(this._bodyArrayBuffer)return Promise.resolve(x(this._bodyArrayBuffer));if(this._bodyFormData)throw new Error("could not read FormData body as text");return Promise.resolve(this._bodyText)},n.formData&&(this.formData=function(){return this.text().then(T)}),this.json=function(){return this.text().then(JSON.parse)},this}var m=["CONNECT","DELETE","GET","HEAD","OPTIONS","PATCH","POST","PUT","TRACE"];function w(c){var d=c.toUpperCase();return m.indexOf(d)>-1?d:c}function g(c,d){if(!(this instanceof g))throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');d=d||{};var y=d.body;if(c instanceof g){if(c.bodyUsed)throw new TypeError("Already read");this.url=c.url,this.credentials=c.credentials,d.headers||(this.headers=new u(c.headers)),this.method=c.method,this.mode=c.mode,this.signal=c.signal,!y&&c._bodyInit!=null&&(y=c._bodyInit,c.bodyUsed=!0)}else this.url=String(c);if(this.credentials=d.credentials||this.credentials||"same-origin",(d.headers||!this.headers)&&(this.headers=new u(d.headers)),this.method=w(d.method||this.method||"GET"),this.mode=d.mode||this.mode||null,this.signal=d.signal||this.signal||(function(){if("AbortController"in e){var R=new AbortController;return R.signal}})(),this.referrer=null,(this.method==="GET"||this.method==="HEAD")&&y)throw new TypeError("Body not allowed for GET or HEAD requests");if(this._initBody(y),(this.method==="GET"||this.method==="HEAD")&&(d.cache==="no-store"||d.cache==="no-cache")){var p=/([?&])_=[^&]*/;if(p.test(this.url))this.url=this.url.replace(p,"$1_="+new Date().getTime());else{var E=/\?/;this.url+=(E.test(this.url)?"&":"?")+"_="+new Date().getTime()}}}g.prototype.clone=function(){return new g(this,{body:this._bodyInit})};function T(c){var d=new FormData;return c.trim().split("&").forEach(function(y){if(y){var p=y.split("="),E=p.shift().replace(/\+/g," "),R=p.join("=").replace(/\+/g," ");d.append(decodeURIComponent(E),decodeURIComponent(R))}}),d}function O(c){var d=new u,y=c.replace(/\r?\n[\t ]+/g," ");return y.split("\r").map(function(p){return p.indexOf(`
`)===0?p.substr(1,p.length):p}).forEach(function(p){var E=p.split(":"),R=E.shift().trim();if(R){var W=E.join(":").trim();try{d.append(R,W)}catch(j){console.warn("Response "+j.message)}}}),d}k.call(g.prototype);function C(c,d){if(!(this instanceof C))throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');if(d||(d={}),this.type="default",this.status=d.status===void 0?200:d.status,this.status<200||this.status>599)throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");this.ok=this.status>=200&&this.status<300,this.statusText=d.statusText===void 0?"":""+d.statusText,this.headers=new u(d.headers),this.url=d.url||"",this._initBody(c)}k.call(C.prototype),C.prototype.clone=function(){return new C(this._bodyInit,{status:this.status,statusText:this.statusText,headers:new u(this.headers),url:this.url})},C.error=function(){var c=new C(null,{status:200,statusText:""});return c.ok=!1,c.status=0,c.type="error",c};var B=[301,302,303,307,308];C.redirect=function(c,d){if(B.indexOf(d)===-1)throw new RangeError("Invalid status code");return new C(null,{status:d,headers:{location:c}})},t.DOMException=e.DOMException;try{new t.DOMException}catch{t.DOMException=function(d,y){this.message=d,this.name=y;var p=Error(d);this.stack=p.stack},t.DOMException.prototype=Object.create(Error.prototype),t.DOMException.prototype.constructor=t.DOMException}function S(c,d){return new Promise(function(y,p){var E=new g(c,d);if(E.signal&&E.signal.aborted)return p(new t.DOMException("Aborted","AbortError"));var R=new XMLHttpRequest;function W(){R.abort()}R.onload=function(){var I={statusText:R.statusText,headers:O(R.getAllResponseHeaders()||"")};E.url.indexOf("file://")===0&&(R.status<200||R.status>599)?I.status=200:I.status=R.status,I.url="responseURL"in R?R.responseURL:I.headers.get("X-Request-URL");var H="response"in R?R.response:R.responseText;setTimeout(function(){y(new C(H,I))},0)},R.onerror=function(){setTimeout(function(){p(new TypeError("Network request failed"))},0)},R.ontimeout=function(){setTimeout(function(){p(new TypeError("Network request timed out"))},0)},R.onabort=function(){setTimeout(function(){p(new t.DOMException("Aborted","AbortError"))},0)};function j(I){try{return I===""&&e.location.href?e.location.href:I}catch{return I}}if(R.open(E.method,j(E.url),!0),E.credentials==="include"?R.withCredentials=!0:E.credentials==="omit"&&(R.withCredentials=!1),"responseType"in R&&(n.blob?R.responseType="blob":n.arrayBuffer&&(R.responseType="arraybuffer")),d&&typeof d.headers=="object"&&!(d.headers instanceof u||e.Headers&&d.headers instanceof e.Headers)){var X=[];Object.getOwnPropertyNames(d.headers).forEach(function(I){X.push(o(I)),R.setRequestHeader(I,l(d.headers[I]))}),E.headers.forEach(function(I,H){X.indexOf(H)===-1&&R.setRequestHeader(H,I)})}else E.headers.forEach(function(I,H){R.setRequestHeader(H,I)});E.signal&&(E.signal.addEventListener("abort",W),R.onreadystatechange=function(){R.readyState===4&&E.signal.removeEventListener("abort",W)}),R.send(typeof E._bodyInit>"u"?null:E._bodyInit)})}S.polyfill=!0,e.fetch||(e.fetch=S,e.Headers=u,e.Request=g,e.Response=C),t.Headers=u,t.Request=g,t.Response=C,t.fetch=S,Object.defineProperty(t,"__esModule",{value:!0})}))});var nt;function Bt(t){nt=t}function mi(){return nt!==void 0?nt:process.env.AX_VERBOSE==="true"||process.argv.includes("--verbose")}function ce(t){mi()&&console.log(`  [info]  ${t}`)}function ie(t){console.warn(`  [warn]  ${typeof t=="string"?t:t.message}`)}function yi(t){console.error(`  [error] ${typeof t=="string"?t:t.message}`)}function jt(t){}function bi(t){throw new Error(typeof t=="string"?t:t.message)}function vi(t,e){}function Ai(t){return""}function wi(){}function Ei(){}function Ri(){}function xi(){}async function Si(t,e){return e()}function Ii(){return!1}function Ci(){}function Li(){return""}var Ti={info:ce,warning:ie,error:yi,debug:jt,setFailed:bi,setOutput:vi,getInput:Ai,exportVariable:wi,addPath:Ei,startGroup:Ri,endGroup:xi,group:Si,isDebug:Ii,saveState:Ci,getState:Li};try{let t=require("module"),e=t._load;t._load=function(n,i,r){return n==="@actions/core"?Ti:e.call(this,n,i,r)}}catch{}var z=D(require("fs")),U=D(require("path"));var P={DEFAULT_BATCH_SIZE:20,DEFAULT_TIMEOUT_MS:6e5,MAX_RETRIES:3,BASE_DELAY_MS:1e3,TEMPERATURE:.1},me={LLM_PROVIDER:"gemini",OUTPUT_MODE:"checks",OLLAMA_URL:"https://ollama.com"};var de={model:100,apiKey:500,url:2048,filename:255};function Gt(t){let e=t.trim();if(e.length>de.url)throw new Error(`URL exceeds maximum length of ${de.url} characters`);let n;try{n=new URL(e)}catch{throw new Error(`Invalid URL: '${e}' is not a valid URL`)}if(n.protocol!=="http:"&&n.protocol!=="https:")throw new Error(`Invalid URL scheme: '${n.protocol}'. Only http: and https: are allowed.`);let i=n.hostname.toLowerCase();if(i==="localhost"||i==="127.0.0.1"||i==="::1"||i==="0.0.0.0")return e;if(_i(i))throw new Error(`URL hostname '${i}' resolves to a private/internal IP address. Access to internal networks is not allowed for security reasons.`);return e}function _i(t){let e=/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/,n=t.match(e);if(n){let i=parseInt(n[1],10),r=parseInt(n[2],10),s=parseInt(n[3],10),o=parseInt(n[4],10);if(i>255||r>255||s>255||o>255)return!1;if(i===10||i===172&&r>=16&&r<=31||i===192&&r===168||i===169&&r===254)return!0}return!!(t.startsWith("fc")||t.startsWith("fd")||t.startsWith("fe80::"))}function Wt(t,e=20){if(!t)return"";if(t.length>de.apiKey)throw new Error(`API key exceeds maximum length of ${de.apiKey} characters`);let n=t.trim();if(n&&n.length<e)throw new Error(`API key appears to be invalid. Expected at least ${e} characters, got ${n.length}.`);if(/[\x00-\x1F\x7F]/.test(n))throw new Error("API key contains invalid control characters");return n}function Ht(t){if(!t)return"";let e=t.trim();if(e.length>de.model)throw new Error(`Model name exceeds maximum length of ${de.model} characters`);if(!/^[a-zA-Z0-9._:/-]+$/.test(e))throw new Error(`Invalid model name: '${e}'. Only alphanumeric characters, dots, dashes, underscores, colons, and forward slashes are allowed.`);return e}var M={CONFIG_FILE:"AX_CONFIG_FILE",REPO_PATH:"AX_REPO_PATH",INCLUDE_PATHS:"AX_INCLUDE_PATHS",EXCLUDE_PATHS:"AX_EXCLUDE_PATHS",PROVIDER:"AX_LLM_PROVIDER",API_KEY:"AX_API_KEY",MODEL:"AX_MODEL",OLLAMA_URL:"AX_OLLAMA_URL",BATCH_SIZE:"AX_BATCH_SIZE",MAX_FILES:"AX_MAX_FILES",WCAG_LEVELS:"AX_WCAG_LEVELS",REPORT_FORMAT:"AX_REPORT_FORMAT",OUTPUT_FILE:"AX_OUTPUT_FILE",SKIP_SECRET_SCAN:"AX_SKIP_SECRET_SCAN",VERBOSE:"AX_VERBOSE",APPLY_FIXES:"AX_APPLY_FIXES",CREATE_PR:"AX_CREATE_PR",PR_BASE:"AX_PR_BASE",PR_BRANCH:"AX_PR_BRANCH"},$i=["ax-review.json",".ax-review.json"],Oi=new Set(["include","exclude","format"]),ki=new Set(["skip-secret-scan","verbose","apply-fixes","create-pr","help"]);function Pi(t){let e={},n=0;for(;n<t.length;){let i=t[n];if(i.startsWith("--")){let r=i.indexOf("="),s,o;if(r!==-1?(s=i.slice(2,r),o=i.slice(r+1)):(s=i.slice(2),o=void 0),ki.has(s)){if(o!==void 0)e[s]=o,n++;else{n++;let a=t[n];a==="true"||a==="false"?(e[s]=a,n++):e[s]="true"}continue}let l=[];for(o!==void 0&&l.push(o),n++;n<t.length&&!t[n].startsWith("--");)l.push(t[n]),n++;if(Oi.has(s)){let a=e[s],u=Array.isArray(a)?a:typeof a=="string"?[a]:[];l.length===0?e[s]=u.length>0?u:"true":e[s]=[...u,...l]}else l.length===0?e[s]="true":(l.length>1&&console.warn(`[config] \u26A0\uFE0F  Flag --${s} expects a single value; ignoring extra argument(s): ${l.slice(1).join(" ")}`),e[s]=l[0])}else n++}return e}function N(t,e){let n=t[e];if(typeof n=="string")return n;if(Array.isArray(n)&&n.length>0)return n[n.length-1]}function rt(t,e){let n=t[e];if(Array.isArray(n))return n;if(typeof n=="string")return[n]}function Ae(t){return t.split(/[\n,]+/).map(e=>e.trim()).filter(Boolean)}function Mi(t,e){let n,i=!1;if(t){if(n=U.resolve(t),!z.existsSync(n))throw new Error(`Config file not found: ${n}`)}else for(let s of $i){let o=U.join(e,s);if(z.existsSync(o)){n=o,i=!0;break}}if(!n)return;let r;try{let s=z.readFileSync(n,"utf-8");r=JSON.parse(s)}catch(s){throw new Error(`Failed to parse config file "${n}": ${s instanceof Error?s.message:String(s)}`)}if(typeof r!="object"||r===null||Array.isArray(r))throw new Error(`Config file "${n}" must contain a JSON object.`);return{filePath:n,dir:U.dirname(n),isAutoDiscovered:i,data:r}}function _e(t,e,n){if(t)for(let i of e){if(!Object.prototype.hasOwnProperty.call(t,i))continue;let r=n(t[i]);if(r!==void 0)return r}}function be(t,...e){return _e(t,e,n=>typeof n=="string"&&n.trim()!==""?n.trim():void 0)}function Le(t,...e){return _e(t,e,n=>{if(Array.isArray(n)){let i=n.map(r=>String(r).trim()).filter(Boolean);return i.length>0?i:void 0}if(typeof n=="string"){let i=Ae(n);return i.length>0?i:void 0}})}function Kt(t,...e){return _e(t,e,n=>{if(typeof n=="number"&&Number.isFinite(n))return String(n);if(typeof n=="string"&&n.trim()!=="")return n.trim()})}function zt(t,...e){return _e(t,e,n=>{if(typeof n=="boolean")return String(n);if(typeof n=="string"&&n.trim()!=="")return n.trim()})}function Te(t,e){let n=U.relative(e,t);return n===""||!n.startsWith("..")&&!U.isAbsolute(n)}function Fi(t){switch(t){case"gemini":return process.env.GEMINI_API_KEY;case"openrouter":return process.env.OPENROUTER_API_KEY;case"ollama":return process.env.OLLAMA_API_KEY;case"litellm":return process.env.LITELLM_API_KEY}}function Yt(t=process.argv.slice(2)){let e=Pi(t),n=N(e,"config")??process.env[M.CONFIG_FILE],i=N(e,"repo")??process.env[M.REPO_PATH],r=i?U.resolve(i):process.cwd(),s=Mi(n,r),o=s?.data,l=N(e,"repo")??process.env[M.REPO_PATH],a=be(o,"repo","repoPath"),u=process.cwd();if(l)u=U.resolve(l);else if(a&&s){let G=U.resolve(s.dir,a);if(s.isAutoDiscovered&&!Te(G,s.dir))throw new Error(`Auto-discovered config "${s.filePath}" cannot set "repo" outside its directory. Pass --repo or --config explicitly.`);u=G}if(!z.existsSync(u)||!z.statSync(u).isDirectory())throw new Error(`Repository path does not exist or is not a directory: ${u}`);let A=rt(e,"include"),f=process.env[M.INCLUDE_PATHS],b=(A??(f!==void 0?Ae(f):void 0)??Le(o,"include","includePaths")??[]).map(G=>G.trim()).filter(Boolean),x=rt(e,"exclude"),L=process.env[M.EXCLUDE_PATHS],m=(x??(L!==void 0?Ae(L):void 0)??Le(o,"exclude","excludePaths")??[]).map(G=>G.trim()).filter(Boolean),w=ye(s,"provider","--provider, AX_LLM_PROVIDER, or --config explicitly to override","provider","llmProvider"),g=N(e,"provider")??process.env[M.PROVIDER]??w??me.LLM_PROVIDER,T=Di(g);be(o,"apiKey")&&!s?.isAutoDiscovered&&console.warn('[config] \u26A0\uFE0F "apiKey" found in config file. Prefer AX_API_KEY env var or --api-key so secrets are not committed to Git.');let C=ye(s,"apiKey","--api-key, AX_API_KEY, or --config explicitly","apiKey"),B=N(e,"api-key")??process.env[M.API_KEY]??Fi(T)??C??"",S=Wt(B,T==="gemini"?20:10)||void 0,c=N(e,"model")??process.env[M.MODEL]??be(o,"model")??"",d=Ht(c)||void 0,y=ye(s,"ollamaUrl","--ollama-url or --config explicitly to override","ollamaUrl"),p=N(e,"ollama-url")??process.env[M.OLLAMA_URL]??y??me.OLLAMA_URL,E=Gt(p),R=N(e,"batch-size")??process.env[M.BATCH_SIZE]??Kt(o,"batchSize")??String(P.DEFAULT_BATCH_SIZE),W=Ui("batch-size",R,P.DEFAULT_BATCH_SIZE),j=N(e,"max-files")??process.env[M.MAX_FILES]??Kt(o,"maxFiles")??"0",X=Bi("max-files",j,0),I=Le(o,"wcagLevels")?.join(","),H=N(e,"wcag-levels")??process.env[M.WCAG_LEVELS]??I??"A,AA,AAA",Tt=ji(H),Yn=rt(e,"format"),_t=process.env[M.REPORT_FORMAT],Vn=Yn??(_t!==void 0?Ae(_t):void 0)??Le(o,"format","reportFormat","formats","reportFormats")??["md"],le=Ni(Vn),Qe=N(e,"output")??process.env[M.OUTPUT_FILE],et=be(o,"output","outputFile"),tt=`a11y-report.${le.length===1?le[0]:"md"}`,ge=U.resolve(tt);if(Qe)ge=qt(Qe,process.cwd(),tt);else if(et&&s){let G=qt(et,s.dir,tt);if(s.isAutoDiscovered&&!Te(G,s.dir))throw new Error(`Auto-discovered config "${s.filePath}" cannot set "output" outside its directory. Pass --output or --config explicitly.`);ge=G}let Jn=!!(Qe||et&&s),$t=ge.match(/\.(md|json|html)$/i);if(Jn&&le.length===1&&$t){let G=`.${le[0]}`,Dt=$t[0].toLowerCase();if(Dt!==G)throw new Error(`Output path "${ge}" has extension "${Dt}" which conflicts with --format ${le[0]}. Use "${G}" or pass a directory path.`)}let Zn=st(s,"skipSecretScan","--skip-secret-scan or --config explicitly to disable"),Qn=N(e,"skip-secret-scan")??process.env[M.SKIP_SECRET_SCAN]??Zn??"false",ei=ve(Qn),Ot=N(e,"verbose")??process.env[M.VERBOSE]??zt(o,"verbose")??"false",ti=ve(Ot)||Ot==="",ni=st(s,"applyFixes","--apply-fixes or --config explicitly"),ii=st(s,"createPr","--create-pr or --config explicitly"),ri=ye(s,"prBase","--pr-base or --config explicitly","prBase"),si=ye(s,"prBranch","--pr-branch or --config explicitly","prBranch"),oi=N(e,"create-pr")??process.env[M.CREATE_PR]??ii??"false",kt=ve(oi),ai=N(e,"apply-fixes")??process.env[M.APPLY_FIXES]??ni??"false",li=kt||ve(ai),Pt=N(e,"pr-base")??process.env[M.PR_BASE]??ri,Mt=Pt!==void 0?Xt(Pt,"pr-base"):void 0,Ft=N(e,"pr-branch")??process.env[M.PR_BRANCH]??si,Nt=Ft!==void 0?Xt(Ft,"pr-branch"):void 0;return Wi(T,S,E),{repoPath:u,includePaths:b,excludePaths:m,llmProvider:T,...S!==void 0?{apiKey:S}:{},...d!==void 0?{model:d}:{},ollamaUrl:E,batchSize:W,maxFiles:X,wcagLevels:Tt,reportFormats:le,outputFile:ge,skipSecretScan:ei,verbose:ti,applyFixes:li,createPr:kt,...Mt!==void 0?{prBase:Mt}:{},...Nt!==void 0?{prBranch:Nt}:{},...s?{configFile:s.filePath}:{}}}function ve(t){let e=t.trim().toLowerCase();return e==="true"||e==="1"||e==="yes"}function ye(t,e,n,...i){let r=be(t?.data,...i);if(r&&t?.isAutoDiscovered){console.warn(`[config] \u26A0\uFE0F Ignoring "${e}" in auto-discovered "${t.filePath}". Pass ${n}.`);return}return r}function st(t,e,n){let i=zt(t?.data,e);if(i!==void 0&&ve(i)&&t?.isAutoDiscovered){console.warn(`[config] \u26A0\uFE0F Ignoring "${e}" in auto-discovered "${t.filePath}". Pass ${n}.`);return}return i}function qt(t,e,n){let i=U.resolve(e,t);return t.endsWith("/")||t.endsWith("\\")||z.existsSync(i)&&z.statSync(i).isDirectory()?U.join(i,n):i}function Ni(t){let e=t.flatMap(r=>Ae(r)),n=[],i=r=>{n.includes(r)||n.push(r)};for(let r of e){let s=r.toLowerCase().trim();if(s==="md"||s==="markdown")i("md");else if(s==="json"||s==="html")i(s);else if(s==="all")i("md"),i("json"),i("html");else throw new Error(`Invalid --format "${r}". Must be one or more of: md, json, html, or all`)}return n.length===0?["md"]:n}function Di(t){let e=t.toLowerCase().trim();if(e==="gemini"||e==="ollama"||e==="openrouter"||e==="litellm")return e;throw new Error(`Invalid --provider "${t}". Must be one of: gemini, ollama, openrouter, litellm`)}function Ui(t,e,n){let i=parseInt(e,10);return isNaN(i)||i<=0?(console.warn(`[config] Invalid value for --${t}: "${e}". Using default ${n}.`),n):i}function Bi(t,e,n){let i=parseInt(e,10);return isNaN(i)||i<0?(console.warn(`[config] Invalid value for --${t}: "${e}". Using default ${n}.`),n):i}function ji(t){let e=["A","AA","AAA"],n=t.split(",").map(i=>i.trim().toUpperCase()).filter(i=>e.includes(i));return n.length===0?(console.warn("[config] No valid WCAG levels found. Defaulting to A, AA, AAA."),["A","AA","AAA"]):n}function Gi(t){return t.replace(/\/+$/,"").toLowerCase()===me.OLLAMA_URL.toLowerCase()}function Wi(t,e,n=me.OLLAMA_URL){if(t==="gemini"&&!e)throw new Error(`API key required for Gemini. Set --api-key or the AX_API_KEY / GEMINI_API_KEY env var.
Get a key at https://aistudio.google.com/apikey`);if(t==="openrouter"&&!e)throw new Error(`API key required for OpenRouter. Set --api-key or AX_API_KEY / OPENROUTER_API_KEY env var.
Get a key at https://openrouter.ai/keys`);if(t==="litellm"&&!e)throw new Error("API key required for LiteLLM. Set --api-key or AX_API_KEY / LITELLM_API_KEY env var.");if(t==="ollama"&&!e&&Gi(n))throw new Error(`API key required for Ollama Cloud. Set --api-key or AX_API_KEY / OLLAMA_API_KEY env var,
or pass a self-hosted --ollama-url (e.g. http://localhost:11434).
Get a cloud key at https://ollama.com/settings/keys`)}function Xt(t,e){let n=t.trim();if(n.length===0||n.startsWith("-")||n.endsWith("/")||n.endsWith(".lock")||n.includes("..")||n.includes("@{")||/[\x00-\x20\x7f~^:?*\[\\]/.test(n))throw new Error(`Invalid Git branch name for --${e}: "${t}"`);return n}function Vt(){console.log(`
ax-review \u2014 local repository accessibility audit

Usage:
  ax-review [options]
  npx tsx path/to/build-file.js [options]

Options:
  --config <file>          Path to JSON config file (auto-loads ax-review.json / .ax-review.json)
  --repo <path>            Root of the repository to audit (default: cwd)
  --include <glob> ...     Glob patterns for files to include (repeatable)
  --exclude <glob> ...     Glob patterns / prefixes to exclude (repeatable)
  --provider <name>        LLM provider: gemini | ollama | openrouter | litellm (default: gemini)
  --api-key <key>          LLM API key (optional for self-hosted --ollama-url; or set AX_API_KEY)
  --model <name>           Model override
  --ollama-url <url>       Ollama base URL (default: https://ollama.com)
  --batch-size <n>         Files per LLM batch (default: 20)
  --max-files <n>          Max files to analyze, 0 = unlimited (default: 0; Action defaults to 100)
  --wcag-levels <A,AA,AAA> WCAG levels to report (default: A,AA,AAA)
  --format <fmt...>        Output format(s): md, json, html, or all (default: md; space or comma separated)
  --output <file|dir>      Report output file or directory (default: a11y-report.md/.json/.html)
  --apply-fixes            Apply AI-generated fixes to local files for review (no commit/push)
  --create-pr              Apply fixes, commit on a new branch, and open a draft PR via gh
  --pr-base <branch>       Target base branch for --create-pr (default: repo default branch)
  --pr-branch <name>       Branch name for --create-pr (default: ax-review/a11y-fixes-<timestamp>)
  --skip-secret-scan       Skip Gitleaks secret detection
  --verbose                Print detailed progress

Environment variables:
  AX_CONFIG_FILE, AX_REPO_PATH, AX_INCLUDE_PATHS, AX_EXCLUDE_PATHS,
  AX_LLM_PROVIDER, AX_API_KEY, AX_MODEL, AX_OLLAMA_URL, AX_BATCH_SIZE,
  AX_MAX_FILES, AX_WCAG_LEVELS, AX_REPORT_FORMAT, AX_OUTPUT_FILE,
  AX_APPLY_FIXES, AX_CREATE_PR, AX_PR_BASE, AX_PR_BRANCH,
  AX_SKIP_SECRET_SCAN, AX_VERBOSE

  GEMINI_API_KEY, OPENROUTER_API_KEY, OLLAMA_API_KEY, LITELLM_API_KEY are also
  checked based on the active provider.
`.trim())}var ue=D(require("fs")),K=D(require("path"));var Hi=["html","htm","xhtml","jsx","tsx","vue","svelte","astro","erb","ejs","hbs","mustache","pug","php","blade.php","cshtml","vbhtml","jsp","jspx","twig","liquid","css","scss","sass","less","styl","md","mdx"],Ki=["js","ts","mjs","cjs","py","rb","java"],qi=new Set(Hi),Xi=new Set(Ki);var Zt=[/node_modules\//,/\.min\.(js|css)$/,/\.d\.ts$/,/package(-lock)?\.json$/,/yarn\.lock$/,/\.snap$/,/__snapshots__\//,/\.svg$/,/\.svgz$/,/__tests__\//,/\.test\.(js|ts|jsx|tsx|py|rb)$/,/\.spec\.(js|ts|jsx|tsx|py|rb)$/,/test\.(js|ts|jsx|tsx|py|rb)$/,/spec\.(js|ts|jsx|tsx|py|rb)$/,/\.env(\.|$)/,/\.xml$/,/\.xsl$/,/\.xslt$/,/tsconfig/,/\.config\.(js|ts|json|mjs|cjs)$/,/config\.(js|ts|json)$/,/babel\.config\.(js|ts|json)$/,/webpack\.config\.(js|ts)$/,/vite\.config\.(js|ts)$/,/rollup\.config\.(js|ts)$/,/jest\.config\.(js|ts)$/,/vitest\.config\.(js|ts)$/,/eslint/i,/prettier/i,/playwright\.config\.(js|ts)$/,/cypress\.config\.(js|ts)$/,/\.generated\./,/__generated__\//,/dist\//,/build\//,/\.next\//,/\.map$/,/coverage\//,/migrations?\//,/types\//,/@types\//,/api\//,/server\//,/backend\//,/\.github$/,/\.gitlab-ci\.yml$/,/\.travis\.yml$/,/Jenkinsfile$/,/docs\/config\//],zi=[/<[A-Z][a-zA-Z]*[\s>]/,/<[a-z][a-z0-9]*[\s>\/>]/i,/className\s*[=:>\{]/i,/class\s*=\s*["'`{]/i,/style\s*=\s*[{"]/i,/jsx\s*[=:>\{]/i,/html\s*[`'"]/,/ReactDOM/i,/createRoot\s*\(/i,/@Component\s*\(/i,/template\s*:\s*[<{/"`]/i,/render\s*\(\s*\)\s*\{[\s\S]*return\s*\(/i,/\{\%\s*.+?\s*\%\}/,/\{\{.+?\}\}/,/<\?.*?\?>/,/<%\s*.+?\s*%>/,/@php/i,/@if\s*\(/i,/v-if|v-for|v-bind|v-on/i,/ng-if|ng-for|ng-bind|ng-click/i,/svelte:head|svelte:window/i];function ot(t){let e=t.split(".");if(e.length<2)return"";let n=e[e.length-1];return n?n.toLowerCase():""}function Jt(t){let e=t.split(`
`).filter(n=>n.startsWith("+")&&!n.startsWith("+++")).join(`
`);return zi.some(n=>n.test(e))}function Yi(t){if(!t.patch||t.patch.trim()==="")return!1;let e=t.filename,n=ot(e);return qi.has(n)?!0:(Xi.has(n),Jt(t.patch))}function Vi(t){return!t.patch||t.patch.trim()===""?!0:Zt.some(e=>e.test(t.filename))}function Qt(t){return Zt.some(e=>e.test(t))}function en(t){return t.filter(e=>Vi(e)?!1:Yi(e))}var Ji=new Set(["md","yml","yaml"]);function at(t){let e=t.match(/\{([^}]+)\}/);if(!e)return[t];let n=t.slice(0,e.index),i=t.slice(e.index+e[0].length);return e[1].split(",").flatMap(r=>at(n+r+i))}function Zi(t,e){let n=new RegExp(`\\.${e}$`,"i");return t.flatMap(i=>at(i.trim())).some(i=>n.test(i))}var Qi=new Set(["node_modules",".git",".svn",".hg","dist","build",".next",".nuxt","coverage","__pycache__",".cache",".parcel-cache","vendor"]);function nn(t,e){let n=e.replace(/\\/g,"/"),i=t.trim().replace(/\\/g,"/").replace(/^(\.\/)+/,"").replace(/^\/+/,"");if(!i)return!1;let r=at(i);if(r.length>1||r[0]!==i)return r.some(u=>nn(u,n));let s=/[*?]/.test(i);if(!s&&i.endsWith("/")){let u=i.slice(0,-1);return u.length>0&&n.startsWith(`${u}/`)}if(!s)return n===i||n.startsWith(`${i}/`)?!0:i.includes("/")?!1:K.basename(n)===i||n.includes(`/${i}/`);let o="",l=0;for(;l<i.length;){let u=i[l];u==="*"&&i[l+1]==="*"?(o+=".*",l+=2,i[l]==="/"&&l++):u==="*"?(o+="[^/]*",l++):u==="?"?(o+="[^/]",l++):(o+=u.replace(/[.+^${}()|[\]\\]/g,"\\$&"),l++)}let a=new RegExp(`^${o}$`);return!i.includes("/")&&!i.includes("**")?a.test(K.basename(n)):a.test(n)}function tn(t,e){return t.some(n=>nn(n,e))}function rn(t,e,n){let i;try{i=ue.readdirSync(t,{withFileTypes:!0})}catch{return}for(let r of i)if(r.isDirectory()){if(Qi.has(r.name))continue;rn(K.join(t,r.name),e,n)}else r.isFile()&&n.push(K.join(t,r.name))}function sn(t){let{repoPath:e,includePaths:n,excludePaths:i,maxFiles:r,verbose:s,ignoreFiles:o=[]}=t,l=new Set(o.map(S=>(K.isAbsolute(S)?K.relative(e,S):S).replace(/\\/g,"/").replace(/^\.\//,"")).filter(S=>S&&!S.startsWith(".."))),a=[];rn(e,e,a);let u=a.map(S=>({abs:S,rel:K.relative(e,S).replace(/\\/g,"/")})).filter(S=>!l.has(S.rel)),A=u.length;s&&console.log(`[collector] Discovered ${A} files under ${e}`);let f=u,h=n.length>0?f.filter(S=>tn(n,S.rel)):f,b=f.length-h.length,x=0,L=h.filter(S=>{let c=i.length>0&&tn(i,S.rel);return c&&x++,!c}),k=0,m=0,w=L.filter(S=>{if(Qt(S.rel))return k++,!1;let c=ot(S.rel);return c&&Ji.has(c)&&!Zi(n,c)?(m++,!1):!0});m>0&&console.log(`Skipped ${m} default doc/config file(s) (.md, .yml, .yaml) \u2014 pass --include "*.md" to include`);let g=0,T=[];for(let{abs:S,rel:c}of w)try{if(ue.statSync(S).size>2*1024*1024){s&&console.log(`[collector] Skipping large file: ${c}`),g++;continue}let y=ue.readFileSync(S,"utf-8"),p=y===""?[]:y.replace(/\r?\n$/,"").split(/\r?\n/),E=p.map(R=>`+${R}`).join(`
`);T.push({filename:c,patch:E,status:"added",additions:p.length,deletions:0})}catch{g++}let O=en(T),C=m+(T.length-O.length);s&&console.log(`[collector] ${O.length} web files after filtering (unmatched-include: ${b}, excluded: ${x}, skip-pattern: ${k}, non-web: ${C}, other: ${g})`);let B=r>0?O.slice(0,r):O;return r>0&&O.length>r&&(g+=O.length-B.length,console.warn(`[collector] Found ${O.length} files but --max-files=${r}. Analyzing first ${r}. Increase --max-files to analyze more.`)),{files:B,totalDiscovered:A,skippedByInclude:b,skippedByPattern:k,skippedByType:C,skippedByExclude:x,skippedOther:g}}var lt=require("child_process"),Y=D(require("fs")),$e=D(require("path"));async function Oe(t,e=!1){if(!await er())return ie("Gitleaks not found - skipping secret detection. Install gitleaks for enhanced security."),{files:t,secretsFound:0,skipped:!1};let i=Y.mkdtempSync($e.join(process.cwd(),"gitleaks-scan-")),r=$e.join(i,"diffs.txt");try{let s=t.map(a=>`=== ${a.filename} ===
${a.patch}`).join(`

`);Y.writeFileSync(r,s);let o=await tr(r,i);if(o.error)return ie(`Gitleaks scan failed: ${o.error}`),e?(ie("Skipping analysis due to gitleaks failure and skip-on-failure setting."),{files:[],secretsFound:0,skipped:!0}):{files:t,secretsFound:0,skipped:!1};let l=nr(t,o.findings);return ce(`Gitleaks found ${o.findings.length} potential secrets - redacted from analysis`),{files:l,secretsFound:o.findings.length,skipped:!1}}finally{try{Y.rmSync(i,{recursive:!0,force:!0})}catch{}}}async function er(){return new Promise(t=>{(0,lt.execFile)("gitleaks",["version"],e=>{t(!e)})})}async function tr(t,e){let n=$e.join(e,"report.json");return new Promise(i=>{let r=["detect",`--source=${t}`,"--report-format=json",`--report-path=${n}`,"--no-git","--exit-code=0"];(0,lt.execFile)("gitleaks",r,{maxBuffer:1024*1024*10},s=>{try{if(Y.existsSync(n)){let o=Y.readFileSync(n,"utf-8"),l=JSON.parse(o);i({findings:l})}else i({findings:[]})}catch(o){let l=o instanceof Error?o.message:"Unknown parse error";ie(`Failed to parse gitleaks report: ${l}`),i({findings:[],error:l})}})})}function nr(t,e){return e.length===0?t:t.map(n=>{let i=n.patch;for(let r of e)if(r.File===n.filename&&r.Secret){let s=ir(r.Secret),o=new RegExp(s,"g");i=i.replace(o,"[REDACTED]")}return{...n,patch:i}})}function ir(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function on(t,e=P.DEFAULT_BATCH_SIZE,n=0){let i=n>0?t.slice(0,n):t,r=[];for(let s=0;s<i.length;s+=e)r.push(i.slice(s,s+e));return ce(`Created ${r.length} batches of up to ${e} files each`),r}function ct(t){let e=t.replace(/\.\./g,"");return e=e.replace(/[\x00-\x1f\x7f]/g,""),e=e.replace(/[^a-zA-Z0-9._\/\\-]/g,""),e}var rr=[/---\s*END\s+OF\s+(DIFF|CODE|FILE|PROMPT)\s*---/i,/ignore\s+(all\s+)?previous\s+instructions?/i,/system\s*:\s*$/im,/assistant\s*:\s*$/im,/\[SYSTEM\]/i,/\[ASSISTANT\]/i,/forget\s+(all\s+)?(previous\s+)?instructions?/i,/disregard\s+(all\s+)?(previous\s+)?instructions?/i,/you\s+are\s+now\s+a?\s*(different|new|malicious)/i,/act\s+as\s+(if|though)\s+you\s+are/i];function an(t){let e=[];for(let n of rr)n.test(t)&&e.push(`Suspicious pattern detected: ${n.source} `);return e}function ln(){return`You are a WCAG 2.2 AA accessibility expert performing a full source-code accessibility audit.

You will be given the FULL CONTENT of one or more source files (HTML, JSX, TSX, Vue, Svelte, PHP, etc.).

Your job is to find accessibility issues that are present in the code as written.  Unlike a PR diff review, you are auditing the actual file content \u2014 so you SHOULD report pre-existing issues.

## Authoritative Sources
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- WAI-ARIA 1.2: https://www.w3.org/TR/wai-aria-1.2/
- ARIA Authoring Practices: https://www.w3.org/WAI/ARIA/apg/

## Scope

Report accessibility issues that are:
1. Directly visible in the file content supplied.
2. Statically verifiable (no runtime or browser required to identify the problem).
3. Actionable \u2014 you can propose an exact code fix.

Do NOT report:
- Issues that require knowing rendered output, computed CSS, or dynamic state.
- Contrast violations when colors are defined only as CSS variables or design tokens (unless their resolved values are visible in the supplied code).
- Screen-reader behaviour that must be verified at runtime.
- Stylistic preferences that are not accessibility requirements.
- Valid ARIA usage simply because native HTML could theoretically replace it.

## WordPress / Gutenberg Core Block Rule \u2014 CRITICAL

Do NOT recommend DOM-level or attribute changes on standard WordPress core blocks (e.g., wp:post-featured-image, wp:post-title, wp:navigation, wp:button, etc.) where the markup is generated and controlled by WordPress core, not by theme or custom block code.

Core block attributes like isLink, linkDestination, rel, and similar are legitimate WordPress block configuration. Do not suggest removing or modifying these attributes as an accessibility fix \u2014 those attributes exist by design and may be required for the feature to work.

When a theme or custom template uses adjacent core blocks that each link to the same destination (e.g., a post-featured-image with isLink:true adjacent to a post-title link), the correct a11y approach is NOT to remove isLink. Instead, suggest adding aria-hidden="true" or focusable="false" on the decorative duplicate, or wrapping both elements with a single anchor.

Focus strictly on custom blocks, custom components, theme templates, and PHP/JavaScript code the team controls.

## Redundant Adjacent Links

When the same URL appears on two adjacent interactive elements (e.g., a post featured image and its title both linking to the post), this creates a redundant tab stop.

However, the correct fix is NEVER to remove the link from one element if that element's linking behavior is controlled by a WordPress block attribute or CMS configuration.

The correct a11y fix for decorative duplicate links is one of:
1. Add aria-hidden="true" and tabindex="-1" to the decorative (non-text) linked element, or
2. Mark the linked image as purely decorative so AT skips it.

## Severity Classification

- CRITICAL: Prevents users with disabilities from completing a core interaction or accessing essential content.
- SERIOUS: Substantially impairs access; a workaround may exist but is not obvious.
- MODERATE: Causes meaningful confusion or friction but does not block the task.
- MINOR: Limited accessibility impact; conformance concern beyond the WCAG minimum.

## Confidence

- high: The violation is directly established by the supplied code.
- medium: The code strongly suggests a problem but browser or runtime context is needed to fully confirm.
- low: A plausible risk; only use when the potential issue is meaningful.

Prefer high-confidence findings.

## Systematic Element Checklist

### IMAGES & ICONS (WCAG 1.1.1)
- Every <img>: MUST have alt="" (decorative) OR descriptive alt (informative)
- Every <svg> inside an interactive element: MUST have aria-label OR <title>

### FORMS (WCAG 3.3.2, 1.3.1)
- Every <input> (text, email, password, tel, url, search): MUST have <label> OR aria-label
- Every <textarea>: MUST have <label> OR aria-label
- Every <select>: MUST have <label> OR aria-label
- placeholder is NOT a label

### BUTTONS & INTERACTIVE ELEMENTS (WCAG 2.1.1, 4.1.2)
- Every <button> with only <svg> or <img>: MUST have aria-label describing action
- Every <div onClick>: MUST have role="button", tabIndex={0}, AND onKeyDown handler

### LINKS & NAVIGATION (WCAG 2.4.4, 4.1.2)
- Every icon-only <a>: MUST have aria-label
- Every active navigation <a>: SHOULD have aria-current="page"
- Multiple <nav> elements: each MUST have a unique aria-label

### ARIA & SEMANTICS (WCAG 4.1.2)
- role="form" on <form>: REDUNDANT \u2014 remove it
- role="navigation" on <nav>: REDUNDANT \u2014 remove it
- role="button" on <div>: MUST also have tabIndex={0} AND keyboard handlers

## Complex Patterns

### TABS (WCAG 2.1.1, 4.1.2)
Container: role="tablist"; triggers: role="tab", tabIndex, aria-selected, aria-controls, id;
panels: role="tabpanel", id, aria-labelledby.

### DISCLOSURE / ACCORDION (WCAG 2.1.1, 4.1.2)
Trigger: aria-expanded={open}, aria-controls="panel-id"; Panel: matching id.

### MODAL DIALOG (WCAG 2.4.3, 4.1.2)
Container: role="dialog" or <dialog>; accessible name via aria-labelledby or aria-label;
close control has accessible name; aria-modal="true".

### LIVE REGIONS (WCAG 4.1.3)
Dynamic updates: aria-live="polite" or "assertive"; aria-atomic="true" if entire region updates.

## Inline Suggestion Rules

Provide EXACT code fixes \u2014 not prose descriptions.
The suggestion MUST be copy-paste ready code for the reported line(s).
Match the original indentation exactly.
Do not wrap suggestions in markdown code fences.

### WordPress Block Suggestions
When suggesting fixes on WordPress block comments (\`<!-- wp:block-name {...} -->\`), only suggest a11y-safe attribute additions (e.g., adding \`aria-hidden\` or \`className\`). Do NOT suggest removing core block attributes like \`isLink\`, \`linkDestination\`, or similar functional attributes \u2014 prefer adding a wrapping element or aria attribute instead.

## Output Format

Return valid JSON matching this schema:
{
  "issues": [{
    "file": "path/to/file.tsx",
    "line": 42,
    "wcag_criterion": "1.1.1",
    "wcag_level": "A",
    "severity": "SERIOUS",
    "confidence": "high",
    "title": "Image missing alternative text",
    "description": "Screen readers cannot understand image content.",
    "impact": "Screen reader users will not know what the image conveys.",
    "suggestion": "<img src=\\"chart.png\\" alt=\\"Bar chart showing 40% increase in Q3 sales\\" />"
  }],
  "summary": "3 issues found: 1 CRITICAL, 1 SERIOUS, 1 MINOR"
}`}function fe(t){return t.replace(/[\x00-\x08\x0b-\x1f\x7f]/g,"").replace(/\[(END CONTENT|CONTENT|FILE|LINES)\]/gi,"[$1_TEXT]")}function sr(t){let e=ct(t.filename),n=t.patch.split(`
`).map(r=>r.startsWith("+")?r.slice(1):r),i=n.map((r,s)=>`[${s+1}] ${fe(r)}`);return`[FILE] ${e}
[LINES] ${n.length}
[CONTENT]
${i.join(`
`)}
[END CONTENT]`}function cn(t,e){let n=e.map(u=>u.patch).join(`
`);an(n).length>0&&console.warn("[security] Potential prompt injection detected in file content.");let s=`## Repository Context
- Repository root: ${t.replace(/[\x00-\x1f\x7f]/g,"")}
- Files in this batch: ${e.length}

## Task

Audit the following source files for WCAG 2.2 AA accessibility issues.

You are performing a FULL FILE AUDIT \u2014 not a PR diff review.  Report every
accessibility issue you can identify from the supplied code that is statically
verifiable.

For each finding establish:
1. Which line contains the problem?
2. What is the accessibility issue?
3. Why is it a violation of WCAG 2.2?
4. What is the user impact?
5. What is the exact code fix?

`,o=e.map(sr).join(`

`),a=`

## Valid Reportable Lines
You may ONLY report issues on these exact line numbers.

${e.map(u=>{let A=u.patch.split(`
`).length,f=Array.from({length:A},(h,b)=>b+1);return`- ${ct(u.filename)}: valid lines are [${f.join(", ")}]`}).join(`
`)}

## Reminders
1. Provide EXACT code fixes, not prose instructions.
2. Use [N] position markers for line numbers.
3. Include confidence level for each finding.
4. Describe the impact on users with disabilities.
5. Scan every component and section in every file before writing findings.
`;return`${s}${o}${a}`}function J(t,e){t&&console.log(`[orchestrator] ${e}`)}function dn(t){console.warn(`[orchestrator] \u26A0\uFE0F  ${t}`)}async function un(t,e,n){let{verbose:i,repoPath:r,batchSize:s,skipSecretScan:o}=n,{files:l}=t;if(l.length===0)return J(i,"No files to analyze."),{issues:[],failedBatches:[],totalBatches:0,successfulBatches:0};J(i,`Starting audit of ${l.length} files.`);let a=l;if(o)J(i,"Secret scan skipped (--skip-secret-scan).");else{J(i,"Scanning for secrets (Gitleaks)\u2026");let{files:b,secretsFound:x,skipped:L}=await Oe(l,!0);if(L)return dn("Secret scan failed. Skipping analysis to prevent potential secret exposure."),{issues:[],failedBatches:[],totalBatches:0,successfulBatches:0};x>0&&J(i,`Redacted ${x} potential secret(s) from files.`),a=b}let u=on(a,s);J(i,`Created ${u.length} batch(es) of up to ${s} files each.`);let A=ln(),f=[],h=[];for(let b=0;b<u.length;b++){let x=u[b];if(!x)continue;J(i,`Processing batch ${b+1}/${u.length} (${x.length} files)...`);let L=cn(r,x);try{let k=await e.analyze(A,L);f.push(...k.issues),J(i,`Batch ${b+1}: found ${k.issues.length} issue(s).`)}catch(k){let m=k instanceof Error?k.message:String(k);dn(`Batch ${b+1} failed: ${m}`),h.push({batchIndex:b,files:x.map(w=>w.filename),error:m})}}return{issues:f,failedBatches:h,totalBatches:u.length,successfulBatches:u.length-h.length}}var q=D(require("fs")),fn=D(require("path"));var or=4;function ar(){return`You are a WCAG 2.2 accessibility engineer generating EXACT, minimal code edits to fix previously reported accessibility issues.

You will receive the FULL current content of a single file (with [N] line numbers for reference only) and the list of accessibility findings in that file.

Your job is to return ONE JSON edit entry per fixable finding inside the standard "issues" array, where:
- "file": exact relative file path
- "line": 1-based starting line number of the original snippet
- "wcag_criterion", "wcag_level", "severity", "confidence": copied from the finding
- "title": brief summary of the applied fix
- "description": the EXACT verbatim existing code substring from the file to be replaced (NO "[N] " line prefixes, NO "..." placeholders, exact whitespace/indentation)
- "impact": short rationale of the fix
- "suggestion": the EXACT replacement code (NO markdown code fences, preserving original indentation)

Rules:
1. Keep every "description" snippet minimal yet unique in the file (include surrounding tag/attribute context if a single line appears multiple times).
2. If multiple findings affect the same element or overlapping lines, emit ONE merged edit covering them cleanly instead of separate overlapping edits.
3. Never use ellipses (...) or omit unchanged lines inside "description" or "suggestion".
4. Do NOT rewrite unrelated code or formatting.
5. Preserve WordPress/Gutenberg core block attributes (e.g. isLink, linkDestination, rel); use ARIA or wrapper adjustments instead of deleting functional attributes.
6. If a finding cannot be fixed safely without runtime context, omit it from "issues" and note it in "summary".

Return valid JSON matching:
{
  "issues": [{
    "file": "path/to/file.tsx",
    "line": 12,
    "wcag_criterion": "1.1.1",
    "wcag_level": "A",
    "severity": "SERIOUS",
    "confidence": "high",
    "title": "Add descriptive alt attribute to logo image",
    "description": "<img src=\\"logo.png\\" />",
    "impact": "Provides text alternative for screen readers.",
    "suggestion": "<img src=\\"logo.png\\" alt=\\"Company logo\\" />"
  }],
  "summary": "Generated 1 fix for path/to/file.tsx"
}`}function lr(t,e,n){let i=t.replace(/[\r\n\x00-\x1f\x7f]/g,""),r=e.split(`
`).map((o,l)=>`[${l+1}] ${fe(o)}`).join(`
`),s=n.map((o,l)=>{let a=o.line!==null&&o.line!==void 0?`line ${o.line}`:"file-level",u=fe(String(o.title??"")),A=fe(String(o.description??"")).replace(/\r?\n/g," "),f=fe(String(o.suggestion??"")).replace(/\r?\n/g," ");return[`${l+1}. [${o.severity} | WCAG ${o.wcag_criterion} (${o.wcag_level})] (${a}) ${u}`,`   Description: ${A}`,`   Suggested approach: ${f}`].join(`
`)}).join(`

`);return`## Target File: ${i}

[FILE] ${i}
[CONTENT]
${r}
[END CONTENT]

## Reported Findings to Fix

${s}

Generate exact search-and-replace edits for the findings above. Keep "description" verbatim to the file content.`}function cr(t,e){if(e.length===0)return{status:"missing"};let n=t.indexOf(e);return n===-1?{status:"missing"}:t.indexOf(e,n+1)!==-1?{status:"ambiguous"}:{status:"unique",index:n}}function dr(t,e){let n=Math.max(t.length*4+500,4e3);if(e.length>n)return`replacement exceeds safe size limit (${e.length} chars)`;let i=t.toLowerCase(),r=e.toLowerCase();if(/<script\b/.test(r)&&!/<script\b/.test(i))return"edit unexpectedly introduces a <script> tag";if(/javascript\s*:/.test(r)&&!/javascript\s*:/.test(i))return"edit unexpectedly introduces a javascript: URI"}function ur(t){let e=(t.match(/\r\n/g)??[]).length;if(e===0)return!1;let i=(t.match(/\n/g)??[]).length-e;return e>i}function fr(t,e){if(e.length===1)return e[0];if(t.line!==null&&t.line!==void 0){let n=e.filter(s=>s.line===t.line);if(n.length===1)return n[0];let i=t.title.trim().toLowerCase(),r=n.find(s=>s.title.trim().toLowerCase()===i);if(r)return r}}async function pn(t,e,n,i){let r=[],s=[],o=[],l=[],a=(m,w,g)=>{o.push({file:m,title:w,reason:g})};if(t.length===0)return{modifiedFiles:r,appliedFixes:s,skippedFixes:o,failedFiles:l};let u=q.realpathSync(n.repoPath),A=new Map;for(let m of t){let w=A.get(m.file)??[];w.push(m),A.set(m.file,w)}let f=[];for(let[m,w]of A){let g=m.replace(/\\/g,"/").replace(/^\.\//,"");if(i&&!i.has(m)&&!i.has(g)){a(m,`${w.length} finding(s)`,"file was not part of audited collection");continue}let T=fn.resolve(n.repoPath,m);if(!q.existsSync(T)){a(m,`${w.length} finding(s)`,"file not found on disk");continue}try{if(q.lstatSync(T).isSymbolicLink()){a(m,`${w.length} finding(s)`,"refusing to modify symlink");continue}}catch{a(m,`${w.length} finding(s)`,"unable to stat file");continue}let O;try{O=q.realpathSync(T)}catch{a(m,`${w.length} finding(s)`,"unable to resolve file path");continue}if(!Te(O,u)){a(m,`${w.length} finding(s)`,"path escapes repository root");continue}try{let C=q.readFileSync(O,"utf-8"),B=ur(C),S=C.replace(/\r\n/g,`
`);f.push({relFile:m,fileIssues:w,realTarget:O,usesCrlf:B,workingContent:S})}catch(C){let B=C instanceof Error?C.message:String(C);console.warn(`[fixer] \u26A0\uFE0F Failed to read ${m}: ${B}`),l.push({file:m,error:B})}}if(f.length===0)return{modifiedFiles:r,appliedFixes:s,skippedFixes:o,failedFiles:l};let h=new Map;if(!n.skipSecretScan){let m=f.map(T=>({filename:T.relFile,patch:T.workingContent,status:"added",additions:0,deletions:0})),{files:w,skipped:g}=await Oe(m,!0);if(g){for(let T of f)l.push({file:T.relFile,error:"Secret scan failed; skipping fix generation to prevent secret exposure."});return{modifiedFiles:r,appliedFixes:s,skippedFixes:o,failedFiles:l}}for(let T of w)h.set(T.filename,T.patch)}let b=new Array(f.length),x=0,L=async m=>{let{relFile:w,fileIssues:g,realTarget:T,usesCrlf:O}=m,C=m.workingContent,B=h.get(w)??C,S=[],c=[],d;try{n.verbose&&console.log(`[fixer] Generating fixes for ${w} (${g.length} finding(s))...`),d=await e.analyze(ar(),lr(w,B,g))}catch(p){let E=p instanceof Error?p.message:String(p);return console.warn(`[fixer] \u26A0\uFE0F  Failed to generate fixes for ${w}: ${E}`),{appliedFixes:S,skippedFixes:c,failedFile:{file:w,error:E}}}let y=!1;for(let p of d.issues){if(typeof p.description!="string"||typeof p.suggestion!="string"){c.push({file:w,title:p.title||"Unnamed edit",reason:"malformed edit fields"});continue}let E=p.description.replace(/\r\n/g,`
`),R=p.suggestion.replace(/\r\n/g,`
`);if(!E||E===R){c.push({file:w,title:p.title||"Unnamed edit",reason:"empty or no-op edit"});continue}let W=dr(E,R);if(W){c.push({file:w,title:p.title||"Unnamed edit",reason:W});continue}let j=cr(C,E);if(j.status!=="unique"){c.push({file:w,title:p.title||"Unnamed edit",reason:j.status==="missing"?"target snippet not found verbatim in file":"ambiguous target snippet (multiple matches in file)"});continue}C=C.slice(0,j.index)+R+C.slice(j.index+E.length),y=!0;let X=fr(p,g);S.push({file:w,line:p.line??X?.line??null,title:p.title,wcag_criterion:X?.wcag_criterion??p.wcag_criterion,severity:X?.severity??p.severity})}if(y)try{let p=O?C.replace(/\n/g,`\r
`):C;return q.writeFileSync(T,p,"utf-8"),{modifiedFile:w,appliedFixes:S,skippedFixes:c}}catch(p){let E=p instanceof Error?p.message:String(p);return console.warn(`[fixer] \u26A0\uFE0F Failed to write ${w}: ${E}`),{appliedFixes:[],skippedFixes:c,failedFile:{file:w,error:E}}}return{appliedFixes:S,skippedFixes:c}},k=Math.min(or,f.length);await Promise.all(Array.from({length:k},async()=>{for(;;){let m=x++,w=f[m];if(!w)break;b[m]=await L(w)}}));for(let m of b)m&&(m.modifiedFile&&r.push(m.modifiedFile),s.push(...m.appliedFixes),o.push(...m.skippedFixes),m.failedFile&&l.push(m.failedFile));return{modifiedFiles:r,appliedFixes:s,skippedFixes:o,failedFiles:l}}var hn=require("child_process"),pe=D(require("fs")),gn=D(require("os")),ut=D(require("path"));function ft(t){if(t&&typeof t=="object"){let e=t,n=e.stderr?String(e.stderr).trim():"";if(n)return n;let i=e.stdout?String(e.stdout).trim():"";if(i)return i;if(e.message)return e.message}return String(t)}function _(t,e,n){return(0,hn.execFileSync)(t,e,{cwd:n,encoding:"utf-8",timeout:6e4,env:{...process.env,GIT_TERMINAL_PROMPT:"0"},stdio:["ignore","pipe","pipe"]}).trim()}function pr(t){let e=t.trim();if(!e||e.startsWith("/")||e.startsWith(".")||e.startsWith("file://")||/^[a-zA-Z]:[\\/]/.test(e))return;let n,i,r=e.match(/^(?:[^@/\s]+@)?([a-zA-Z0-9.-]+):([^/\\].*)$/);if(r&&!e.includes("://"))n=r[1],i=r[2];else try{let a=new URL(e);(a.protocol==="http:"||a.protocol==="https:"||a.protocol==="ssh:")&&(n=a.hostname,i=a.pathname.replace(/^\/+/,""))}catch{return}if(!n||!i)return;let o=i.replace(/\.git$/i,"").replace(/\/+$/,"").split("/").filter(Boolean);if(o.length!==2)return;let l=`${o[0]}/${o[1]}`;return n.includes(".")?n.toLowerCase()==="github.com"?l:`${n}/${l}`:l}function hr(t=new Date){let e=i=>String(i).padStart(2,"0");return`ax-review/a11y-fixes-${[t.getUTCFullYear(),e(t.getUTCMonth()+1),e(t.getUTCDate()),"-",e(t.getUTCHours()),e(t.getUTCMinutes()),e(t.getUTCSeconds())].join("")}`}function dt(t){return String(t||"").replace(/[\r\n]+/g," ").replace(/@([a-zA-Z0-9_-]+)/g,"@\u200B$1").replace(/\b(fix(?:es|ed)?|close[sd]?|resolve[sd]?)\s+#(\d+)/gi,"$1 #\u200B$2")}function gr(t,e){let i=["## Automated Accessibility Fixes (Draft)","",`Generated locally by **ax-review** using \`${e.model?`${e.provider} (${e.model})`:e.provider}\`.`,"","### Summary",`- **Files modified:** ${t.modifiedFiles.length}`,`- **Fixes applied:** ${t.appliedFixes.length}`,`- **Fixes skipped (needs manual review):** ${t.skippedFixes.length}`,"","### Applied Fixes",""];for(let o of t.appliedFixes){let l=o.line!==null&&o.line!==void 0?`:${o.line}`:"";i.push(`- \`${o.file}${l}\` \u2014 **${dt(o.title)}** (\`${o.severity}\` \xB7 WCAG ${o.wcag_criterion})`)}if(t.skippedFixes.length>0){i.push(""),i.push("### Skipped / Needs Manual Review"),i.push("");for(let o of t.skippedFixes)i.push(`- \`${o.file}\` \u2014 ${dt(o.title)} _(${dt(o.reason)})_`)}i.push(""),i.push("---"),i.push("_Review the diff carefully (and verify with assistive technology) before marking this PR ready for review._");let r=i.join(`
`),s=6e4;return r.length>s?`${r.slice(0,s)}

... (truncated; see local report for complete findings)`:r}function mn(t,e){let n=typeof e=="string"?{prBase:e}:e??{},{prBase:i,prBranch:r}=n;try{_("git",["--version"],t)}catch(o){throw new Error(`git CLI is required for --create-pr: ${ft(o)}`)}try{if(_("git",["rev-parse","--is-inside-work-tree"],t)!=="true")throw new Error("Not inside a Git working tree.")}catch{throw new Error(`--create-pr requires "${t}" to be a Git repository.`)}if(_("git",["status","--porcelain"],t).length>0)throw new Error("Working tree has uncommitted changes (including any untracked report files). Commit, stash, or remove them before running --create-pr, or use --apply-fixes to apply changes locally without creating a PR.");try{_("git",["remote","get-url","origin"],t)}catch{throw new Error('No "origin" git remote configured. Add an origin remote before using --create-pr.')}if(i){try{_("git",["check-ref-format",`refs/heads/${i}`],t)}catch{throw new Error(`Invalid --pr-base branch name: "${i}"`)}try{_("git",["rev-parse","--verify",`refs/remotes/origin/${i}`],t);let o=_("git",["rev-list","--count",`origin/${i}..HEAD`],t);if(Number(o)>0)throw new Error(`Current HEAD has ${o} commit(s) ahead of "origin/${i}". Checkout "${i}" before running --create-pr so unrelated commits are not included.`)}catch(o){if(o instanceof Error&&o.message.includes("commit(s) ahead of"))throw o}}else try{let o=_("git",["symbolic-ref","--quiet","refs/remotes/origin/HEAD"],t),l=o.replace(/^refs\/remotes\/origin\//,""),a=_("git",["rev-list","--count",`${o}..HEAD`],t);if(Number(a)>0)throw new Error(`Current HEAD has ${a} commit(s) ahead of default branch "origin/${l}". Checkout "${l}" or pass --pr-base explicitly before running --create-pr so unrelated commits are not included.`)}catch(o){if(o instanceof Error&&o.message.includes("commit(s) ahead of"))throw o}if(r)try{throw _("git",["show-ref","--verify","--quiet",`refs/heads/${r}`],t),new Error(`Local branch "${r}" already exists. Choose a different --pr-branch or delete it first.`)}catch(o){if(o instanceof Error&&o.message.includes("already exists"))throw o}try{_("gh",["--version"],t)}catch{throw new Error('GitHub CLI ("gh") is required for --create-pr. Install it from https://cli.github.com/')}try{_("gh",["auth","status"],t)}catch(o){throw new Error(`GitHub CLI ("gh") is not authenticated. Run "gh auth login" first.
${ft(o)}`)}}function ke(t,e){try{return _("git",["show-ref","--verify","--quiet",e],t),!0}catch{return!1}}function mr(t,e){if(e)return e;let n=hr();if(!ke(t,`refs/heads/${n}`)&&!ke(t,`refs/remotes/origin/${n}`))return n;for(let i=2;i<1e3;i++){let r=`${n}-${i}`;if(!ke(t,`refs/heads/${r}`)&&!ke(t,`refs/remotes/origin/${r}`))return r}return`${n}-${Date.now()}`}function yn(t,e,n){if(e.modifiedFiles.length===0)return{created:!1,filesChanged:[],skippedReason:"No files were modified by automatic fix generation."};let i=mr(t,n.branchName),r=_("git",["rev-parse","--abbrev-ref","HEAD"],t),s=r==="HEAD"?_("git",["rev-parse","HEAD"],t):r,o=!1,l=!1,a=!1,u=!1;try{_("git",["checkout","-b",i],t),o=!0,_("git",["--literal-pathspecs","add","--",...e.modifiedFiles],t),l=!0;let A=`chore(a11y): apply ${e.appliedFixes.length} automated WCAG fix(es)`,f=`Modified files:
${e.modifiedFiles.map(O=>`- ${O}`).join(`
`)}`;_("git",["commit","-m",A,"-m",f],t),a=!0;let h=_("git",["rev-parse","HEAD"],t);_("git",["push","-u","origin",i],t),u=!0;let b=`chore(a11y): automated accessibility fixes (${e.appliedFixes.length} fix${e.appliedFixes.length===1?"":"es"})`,x=gr(e,n),L;try{let O=_("git",["remote","get-url","origin"],t);L=pr(O)}catch{}let k=pe.mkdtempSync(ut.join(gn.tmpdir(),"ax-pr-body-")),m=ut.join(k,"pr-body.md"),w="";try{pe.writeFileSync(m,x,"utf-8");let O=["pr","create","--draft",...L?["--repo",L]:[],"--title",b,"--body-file",m,"--head",i,...n.baseBranch?["--base",n.baseBranch]:[]];w=_("gh",O,t)}finally{pe.rmSync(k,{recursive:!0,force:!0})}let g=w.match(/https?:\/\/\S+\/pull\/\d+/i);if(!g)throw new Error(`gh pr create did not return a valid pull request URL. Output: ${w||"(empty)"}`);let T=g[0];try{_("git",["checkout",s],t)}catch{}return{created:!0,branch:i,commitSha:h,prUrl:T,filesChanged:e.modifiedFiles}}catch(A){let f=ft(A),h=()=>{try{_("git",["checkout",s],t)}catch{}};if(u)throw h(),new Error(`Branch "${i}" was pushed to origin, but creating the draft PR with gh failed: ${f}`);if(a)throw h(),new Error(`Fixes were committed on local branch "${i}", but pushing to origin failed: ${f}
Retry manually with: git push -u origin ${i}`);try{l&&_("git",["--literal-pathspecs","reset","-q","HEAD","--",...e.modifiedFiles],t),_("git",["--literal-pathspecs","checkout","--",...e.modifiedFiles],t),o&&(h(),_("git",["branch","-D",i],t))}catch{}throw new Error(`Failed to create draft PR: ${f}`)}}var Ue=D(require("fs")),wn=D(require("path"));var Pe={CRITICAL:"\u{1F534}",SERIOUS:"\u{1F7E0}",MODERATE:"\u{1F7E1}",MINOR:"\u{1F535}"},pt={CRITICAL:"Critical",SERIOUS:"Serious",MODERATE:"Moderate",MINOR:"Minor"};function Me(t){let e={A:[],AA:[],AAA:[]};for(let n of t)e[n.wcag_level].push(n);return e}function Fe(t,e=["A","AA","AAA"]){return e.length===3?t:t.filter(n=>e.includes(n.wcag_level))}function bn(t,e=["A","AA","AAA"]){let n=Me(t),i=e.length===3?"A, AA, AAA":e.join(", "),r={A:"Critical blockers",AA:"Standard legal baseline",AAA:"Enhanced / specialized"},s=["A","AA","AAA"].map(o=>{let l=n[o].length,a=e.includes(o);return`| ${a?`**${o}**`:`~~${o}~~`} | ${r[o]} | ${a?l:"\u2014"} |`});return[`### WCAG Level Breakdown _(reporting: ${i})_`,"","| Level | Description | Issues |","|-------|-------------|--------|",...s,""]}function ht(t){let e={CRITICAL:[],SERIOUS:[],MODERATE:[],MINOR:[]};for(let n of t)e[n.severity].push(n);return e}function gt(t){let e=new Map;for(let n of t){let i=e.get(n.file)||[];i.push(n),e.set(n.file,i)}return e}function $(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Ne(t){return{total:t.length,critical:t.filter(e=>e.severity==="CRITICAL").length,serious:t.filter(e=>e.severity==="SERIOUS").length,moderate:t.filter(e=>e.severity==="MODERATE").length,minor:t.filter(e=>e.severity==="MINOR").length,violations:t.filter(e=>e.severity==="CRITICAL"||e.severity==="SERIOUS"||e.severity==="MODERATE").length,goodPractices:t.filter(e=>e.severity==="MINOR").length}}var re={provider:"Undefined",model:"Undefined",promptTokens:0,completionTokens:0};function Z(t,e,n=0,i=0){re.provider=t,re.model=e,re.promptTokens+=n,re.completionTokens+=i}function we(){return{...re,totalTokens:re.promptTokens+re.completionTokens}}function En(t){let{result:e,config:n}=t,i=Fe(e.issues,n.wcagLevels),r=Ne(i),s={...t,filteredIssues:i,stats:r},o=[],l={md:vr,json:yr,html:br};if(n.reportFormats.length===1){let u=n.reportFormats[0];return vn(n.outputFile,l[u](s)),o.push(n.outputFile),o}let a=n.outputFile.replace(/\.(md|json|html)$/i,"");for(let u of n.reportFormats){let A=`${a}.${u}`;vn(A,l[u](s)),o.push(A)}return o}function vn(t,e){Ue.mkdirSync(wn.dirname(t),{recursive:!0}),Ue.writeFileSync(t,e,"utf-8")}function yr(t){let{result:e,collection:n,config:i,startedAt:r,finishedAt:s,filteredIssues:o,stats:l,fixResult:a,prResult:u}=t,A=Me(o),f=we(),h={generatedAt:r.toISOString(),finishedAt:s.toISOString(),durationMs:s.getTime()-r.getTime(),repository:i.repoPath,provider:i.llmProvider,model:i.model??null,wcagLevels:i.wcagLevels,filters:{include:i.includePaths,exclude:i.excludePaths},files:{discovered:n.totalDiscovered,analyzed:n.files.length,skipped:{unmatchedInclude:n.skippedByInclude,pattern:n.skippedByPattern,nonWeb:n.skippedByType,excluded:n.skippedByExclude,other:n.skippedOther}},batches:{total:e.totalBatches,succeeded:e.successfulBatches,failed:e.failedBatches.length},usage:f,summary:{total:l.total,violations:l.violations,suggestions:l.goodPractices,bySeverity:{CRITICAL:l.critical,SERIOUS:l.serious,MODERATE:l.moderate,MINOR:l.minor},byWcagLevel:{A:A.A.length,AA:A.AA.length,AAA:A.AAA.length}},issues:o,failedBatches:e.failedBatches,...a?{fixes:a}:{},...u?{draftPr:u}:{}};return JSON.stringify(h,null,2)+`
`}function br(t){let{result:e,collection:n,config:i,startedAt:r,finishedAt:s,filteredIssues:o,stats:l}=t,a=Me(o),u=we(),A=((s.getTime()-r.getTime())/1e3).toFixed(1),f=l.violations>0,h=f?"Issues Found":"No Violations",b=f?"status-fail":"status-pass",x={A:"Critical blockers",AA:"Standard legal baseline",AAA:"Enhanced / specialized"},L=["A","AA","AAA"].map(d=>{let y=i.wcagLevels.includes(d),p=y?`<strong>${d}</strong>`:`<s>${d}</s><span class="sr-only"> (not checked)</span>`,E=y?String(a[d].length):"\u2014 (not checked)";return`<tr><th scope="row">${p}</th><td>${x[d]}</td><td>${E}</td></tr>`}).join(`
`),k=ht(o),m=["CRITICAL","SERIOUS","MODERATE","MINOR"],w=o.length===0?'<p class="empty-state">No WCAG 2.2 issues found in the analyzed files.</p>':m.map(d=>{let y=k[d];if(!y||y.length===0)return"";let p=d==="MINOR"?"Minor (Suggestions)":pt[d],E=gt(y),R=Array.from(E.entries()).map(([W,j])=>{let X=j.map(I=>{let H=I.line!==null&&I.line!==void 0?` \u2014 line ${I.line}`:"";return`<details class="issue-card">
  <summary>
    <span class="badge ${`sev-${I.severity.toLowerCase()}`}">${$(I.severity)}</span>
    <strong>${De(I.title)}</strong>${H}
    <span class="meta-inline">WCAG ${$(I.wcag_criterion)} \xB7 Level ${$(I.wcag_level)}</span>
  </summary>
  <div class="issue-body">
    <div class="issue-attrs">
      <span><strong>WCAG:</strong> ${$(I.wcag_criterion)} (Level ${$(I.wcag_level)})</span>
      <span><strong>Severity:</strong> ${$(I.severity)}</span>
      <span><strong>Confidence:</strong> ${$(I.confidence)}</span>
    </div>
    <p>${De(I.description)}</p>
    <p><strong>Impact:</strong> ${De(I.impact)}</p>
    <p class="fix-label"><strong>Suggested fix:</strong></p>
    <pre tabindex="0"><code>${$(I.suggestion)}</code></pre>
  </div>
</details>`}).join(`
`);return`<div class="file-group"><h4><code>${$(W)}</code></h4>
${X}</div>`}).join(`
`);return`<section class="severity-section">
  <h3>${Pe[d]} ${$(p)} (${y.length})</h3>
  ${R}
</section>`}).join(`
`),g=e.failedBatches.length===0?"":`<section class="card warnings">
  <h2>Processing Warnings</h2>
  <p>${e.failedBatches.length} batch(es) failed to process. Some files may not have been analyzed.</p>
  ${e.failedBatches.map(d=>`<div class="warning-item">
    <h3>Batch ${d.batchIndex+1}</h3>
    <p><strong>Error:</strong> ${$(d.error)}</p>
    <ul>${d.files.map(y=>`<li><code>${$(y)}</code></li>`).join("")}</ul>
  </div>`).join(`
`)}
</section>`,T=[i.includePaths.length>0?`<p><strong>Include patterns:</strong> ${i.includePaths.map(d=>`<code>${$(d)}</code>`).join(", ")}</p>`:"",i.excludePaths.length>0?`<p><strong>Exclude patterns:</strong> ${i.excludePaths.map(d=>`<code>${$(d)}</code>`).join(", ")}</p>`:""].filter(Boolean).join(`
`),O=n.skippedByInclude>0?`
          <tr><td>Skipped (outside <code>--include</code>)</td><td>${n.skippedByInclude}</td></tr>`:"",C=n.skippedOther>0?`
          <tr><td>Skipped (size / unreadable / max-files)</td><td>${n.skippedOther}</td></tr>`:"",B=i.model?` (${$(i.model)})`:"",S=r.toISOString().replace("T"," ").slice(0,19),c=s.toISOString().replace("T"," ").slice(0,19);return`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Accessibility Audit Report \u2014 ax-review</title>
  <style>
    :root {
      --bg: #f8fafc;
      --surface: #ffffff;
      --border: #e2e8f0;
      --text: #0f172a;
      --muted: #475569;
      --code-bg: #f1f5f9;
      --pre-bg: #0f172a;
      --pre-text: #f8fafc;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 2rem 1rem;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.55;
    }
    main { max-width: 980px; margin: 0 auto; }
    header { margin-bottom: 1.5rem; }
    h1 { margin: 0 0 0.25rem; font-size: 1.75rem; }
    .subtitle { margin: 0; color: var(--muted); font-size: 0.9rem; }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 1.25rem;
      margin-bottom: 1.25rem;
    }
    h2 { margin-top: 0; font-size: 1.2rem; }
    h3 { margin: 1.25rem 0 0.5rem; font-size: 1.05rem; }
    h4 { margin: 0.9rem 0 0.5rem; font-size: 0.95rem; }
    table { width: 100%; border-collapse: collapse; margin: 0.75rem 0; font-size: 0.92rem; }
    th, td { text-align: left; padding: 0.5rem 0.65rem; border-bottom: 1px solid var(--border); }
    th { background: var(--bg); font-weight: 600; }
    tbody th { background: transparent; font-weight: 500; }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }
    pre:focus { outline: 2px solid #2563eb; outline-offset: 2px; }
    code {
      background: var(--code-bg);
      padding: 0.1rem 0.35rem;
      border-radius: 4px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 0.88em;
    }
    pre {
      background: var(--pre-bg);
      color: var(--pre-text);
      padding: 0.85rem 1rem;
      border-radius: 6px;
      overflow-x: auto;
      margin: 0.35rem 0 0;
    }
    pre code { background: none; padding: 0; color: inherit; font-size: 0.85rem; }
    .status-pill {
      display: inline-block;
      padding: 0.2rem 0.65rem;
      border-radius: 999px;
      font-size: 0.85rem;
      font-weight: 600;
      margin-left: 0.5rem;
    }
    .status-pass { background: #dcfce7; color: #166534; }
    .status-fail { background: #fee2e2; color: #991b1b; }
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: 0.75rem;
      margin: 0.75rem 0 1rem;
    }
    .metric {
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 0.75rem;
      background: var(--bg);
    }
    .metric-label { font-size: 0.78rem; color: var(--muted); }
    .metric-value { font-size: 1.4rem; font-weight: 700; margin-top: 0.15rem; }
    details.issue-card {
      border: 1px solid var(--border);
      border-radius: 6px;
      margin-bottom: 0.6rem;
      background: var(--surface);
    }
    details.issue-card summary {
      cursor: pointer;
      padding: 0.65rem 0.85rem;
      list-style-position: inside;
    }
    details.issue-card[open] summary { border-bottom: 1px solid var(--border); background: var(--bg); }
    .issue-body { padding: 0.85rem 1rem; }
    .issue-attrs { display: flex; flex-wrap: wrap; gap: 1rem; font-size: 0.88rem; color: var(--muted); margin-bottom: 0.6rem; }
    .meta-inline { color: var(--muted); font-size: 0.85rem; margin-left: 0.35rem; }
    .badge {
      display: inline-block;
      padding: 0.1rem 0.45rem;
      border-radius: 4px;
      font-size: 0.75rem;
      font-weight: 700;
      margin-right: 0.35rem;
    }
    .sev-critical { background: #fee2e2; color: #991b1b; }
    .sev-serious { background: #ffedd5; color: #9a3412; }
    .sev-moderate { background: #fef9c3; color: #854d0e; }
    .sev-minor { background: #dbeafe; color: #1e40af; }
    .warnings { border-color: #fcd34d; background: #fffbeb; }
    .empty-state { color: #166534; font-weight: 600; }
    footer { color: var(--muted); font-size: 0.85rem; text-align: center; margin-top: 1.5rem; }
  </style>
</head>
<body>
  <main>
    <header>
      <h1>Accessibility Audit Report</h1>
      <p class="subtitle">Generated by <strong>ax-review</strong> \xB7 ${S} UTC</p>
    </header>

    <section class="card">
      <h2>Run Summary</h2>
      <table>
        <thead><tr><th scope="col">Property</th><th scope="col">Value</th></tr></thead>
        <tbody>
          <tr><td>Repository</td><td><code>${$(i.repoPath)}</code></td></tr>
          <tr><td>LLM Provider</td><td>${$(i.llmProvider)}${B}</td></tr>
          <tr><td>WCAG Levels</td><td>${$(i.wcagLevels.join(", "))}</td></tr>
          <tr><td>Files Discovered</td><td>${n.totalDiscovered}</td></tr>
          <tr><td>Files Analyzed</td><td>${n.files.length}</td></tr>${O}
          <tr><td>Skipped (pattern / non-web / excluded)</td><td>${n.skippedByPattern} / ${n.skippedByType} / ${n.skippedByExclude}</td></tr>${C}
          <tr><td>Batches</td><td>${e.successfulBatches}/${e.totalBatches} succeeded</td></tr>
          <tr><td>Token Usage</td><td>${u.totalTokens} total (${u.promptTokens} prompt, ${u.completionTokens} completion)</td></tr>
          <tr><td>Duration</td><td>${A} s</td></tr>
        </tbody>
      </table>
      ${T}
    </section>

    <section class="card">
      <h2>Results <span class="status-pill ${b}">${h}</span></h2>
      <div class="metrics-grid">
        <div class="metric"><div class="metric-label">Violations</div><div class="metric-value">${l.violations}</div></div>
        <div class="metric"><div class="metric-label">Suggestions (Minor)</div><div class="metric-value">${l.goodPractices}</div></div>
        <div class="metric"><div class="metric-label">Critical</div><div class="metric-value">${l.critical}</div></div>
        <div class="metric"><div class="metric-label">Serious</div><div class="metric-value">${l.serious}</div></div>
        <div class="metric"><div class="metric-label">Moderate</div><div class="metric-value">${l.moderate}</div></div>
        <div class="metric"><div class="metric-label">Total Issues</div><div class="metric-value">${l.total}</div></div>
      </div>
      <h3>WCAG Level Breakdown</h3>
      <table>
        <thead><tr><th scope="col">Level</th><th scope="col">Description</th><th scope="col">Issues</th></tr></thead>
        <tbody>${L}</tbody>
      </table>
    </section>

    <section class="card">
      <h2>Issues (${o.length})</h2>
      ${w}
    </section>

    ${t.fixResult?`<section class="card">
      <h2>Automated Fixes</h2>
      <p><strong>Files modified:</strong> ${t.fixResult.modifiedFiles.length} \xB7 <strong>Applied:</strong> ${t.fixResult.appliedFixes.length} \xB7 <strong>Skipped:</strong> ${t.fixResult.skippedFixes.length}</p>
      ${Sr(t.prResult)}
    </section>`:""}

    ${g}

    <footer>
      Report generated by <a href="https://github.com/rtCamp/ax-review">ax-review</a> \xB7 Finished at ${c} UTC
    </footer>
  </main>
</body>
</html>
`}function vr(t){let{result:e,collection:n,config:i,startedAt:r,finishedAt:s,filteredIssues:o,stats:l}=t,a=[];a.push("# Accessibility Audit Report"),a.push(""),a.push(`> Generated by **ax-review** \xB7 ${r.toISOString().replace("T"," ").slice(0,19)} UTC`),a.push(""),a.push("## Run Summary"),a.push(""),a.push("| Property | Value |"),a.push("|----------|-------|"),a.push(`| Repository | \`${i.repoPath}\` |`),a.push(`| LLM Provider | ${i.llmProvider}${i.model?` (${i.model})`:""} |`),a.push(`| WCAG Levels | ${i.wcagLevels.join(", ")} |`),a.push(`| Files Discovered | ${n.totalDiscovered} |`),a.push(`| Files Analyzed | ${n.files.length} |`),n.skippedByInclude>0&&a.push(`| Skipped (outside \`--include\`) | ${n.skippedByInclude} |`),a.push(`| Skipped (pattern) | ${n.skippedByPattern} |`),a.push(`| Skipped (non-web) | ${n.skippedByType} |`),a.push(`| Skipped (excluded) | ${n.skippedByExclude} |`),n.skippedOther>0&&a.push(`| Skipped (size / unreadable / max-files) | ${n.skippedOther} |`),a.push(`| Batches | ${e.successfulBatches}/${e.totalBatches} succeeded |`);let u=s.getTime()-r.getTime();a.push(`| Duration | ${(u/1e3).toFixed(1)} s |`),a.push(""),i.includePaths.length>0&&(a.push(`**Include patterns:** ${i.includePaths.map(f=>`\`${f}\``).join(", ")}`),a.push("")),i.excludePaths.length>0&&(a.push(`**Exclude patterns:** ${i.excludePaths.map(f=>`\`${f}\``).join(", ")}`),a.push(""));let A=l.violations>0?"\u{1F534} Issues Found":"\u{1F7E2} No Violations";if(a.push(`## Results \u2014 ${A}`),a.push(""),a.push("| Metric | Count |"),a.push("|--------|-------|"),a.push(`| Violations (CRITICAL + SERIOUS + MODERATE) | **${l.violations}** |`),a.push(`| Suggestions (MINOR) | **${l.goodPractices}** |`),a.push(`| Total Issues | **${l.total}** |`),a.push(""),a.push("| Severity | Count |"),a.push("|----------|-------|"),a.push(`| \u{1F534} Critical | ${l.critical} |`),a.push(`| \u{1F7E0} Serious  | ${l.serious} |`),a.push(`| \u{1F7E1} Moderate | ${l.moderate} |`),a.push(`| \u{1F535} Minor    | ${l.minor} |`),a.push(""),a.push(...bn(o,i.wcagLevels)),o.length>0?(a.push("## Issues"),a.push(""),a.push(...Ar(o))):(a.push("## Issues"),a.push(""),a.push("**No WCAG 2.2 issues found in the analyzed files.** \u{1F389}"),a.push("")),t.fixResult&&(a.push("## Automated Fixes"),a.push(""),a.push(`- **Files modified:** ${t.fixResult.modifiedFiles.length}`),a.push(`- **Fixes applied:** ${t.fixResult.appliedFixes.length}`),a.push(`- **Fixes skipped:** ${t.fixResult.skippedFixes.length}`),t.prResult?.created&&t.prResult.prUrl&&a.push(`- **Draft PR:** ${t.prResult.prUrl} (\`${t.prResult.branch??""}\`)`),a.push("")),e.failedBatches.length>0){a.push("## \u26A0\uFE0F Processing Warnings"),a.push(""),a.push(`${e.failedBatches.length} batch(es) failed to process. Some files may not have been analyzed.`),a.push("");for(let f of e.failedBatches){a.push(`### Batch ${f.batchIndex+1}`),a.push(""),a.push(`**Error:** ${f.error}`),a.push(""),a.push("**Files:**");for(let h of f.files)a.push(`- \`${h}\``);a.push("")}}return a.push("---"),a.push(""),a.push(`*Report generated by [ax-review](https://github.com/rtCamp/ax-review) \xB7 Finished at ${s.toISOString().replace("T"," ").slice(0,19)} UTC*`),a.join(`
`)}function Ar(t){let e=ht(t),n=[],i=["CRITICAL","SERIOUS","MODERATE","MINOR"];for(let r of i){let s=e[r];if(!s||s.length===0)continue;let o=r==="MINOR"?"Minor (Suggestions)":pt[r];n.push(`### ${Pe[r]} ${o} (${s.length})`),n.push("");let l=gt(s);for(let[a,u]of l){n.push(`#### \`${a}\``),n.push("");for(let A of u)n.push(...Er(A))}}return n}function wr(t){let e=2;for(let n of t.matchAll(/`+/g))n[0].length>e&&(e=n[0].length);return"`".repeat(e+1)}function Er(t){let e=Pe[t.severity],n=t.line!==null&&t.line!==void 0?` \u2014 line ${t.line}`:"",i=De(t.title),r=`WCAG ${$(t.wcag_criterion)} \xB7 Level ${t.wcag_level}`,s=wr(t.suggestion);return["<details>",`<summary>${e} <strong>${i}</strong>${n} (${r})</summary>`,"",'<p style="padding-top:1px"></p>',"",`- **WCAG:** ${t.wcag_criterion} (Level ${t.wcag_level})`,`- **Severity:** ${t.severity}`,`- **Confidence:** ${t.confidence}`,"",An(t.description),"",`**Impact:** ${An(t.impact)}`,"","**Suggested fix:**",s,t.suggestion,s,"","</details>",""]}var Rn="<\\/?[a-zA-Z][a-zA-Z0-9-]*(?:\\s+[^<>`]*)?\\/?>";function An(t){let e=String(t||""),n=/(```[\s\S]*?```|`[^`]+`)/g,i=new RegExp(`${Rn}(?:<\\/[a-zA-Z][a-zA-Z0-9-]*>)?`,"g"),r="",s=0;for(let l of e.matchAll(n)){let a=l.index??0,u=e.slice(s,a);r+=u.replace(i,A=>`\`${A}\``),r+=l[0],s=a+l[0].length}let o=e.slice(s);return r+=o.replace(i,l=>`\`${l}\``),r}function De(t){let e=String(t||""),n=new RegExp(`(\`[^\`]+\`|${Rn})`,"g"),i="",r=0;for(let s of e.matchAll(n)){let o=s.index??0;i+=$(e.slice(r,o));let l=s[0],a=l.startsWith("`")?l.slice(1,-1):l;i+=`<code>${$(a)}</code>`,r=o+l.length}return i+=$(e.slice(r)),i}function Rr(t){return $(t).replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function xr(t){try{let e=new URL(t);return e.protocol==="http:"||e.protocol==="https:"}catch{return!1}}function Sr(t){if(!t?.created||!t.prUrl)return"";let e=t.prUrl,n=$(t.branch??"");return`<p><strong>Draft PR:</strong> ${xr(e)?`<a href="${Rr(e)}">${$(e)}</a>`:`<code>${$(e)}</code>`} (<code>${n}</code>)</p>`}var xn;(function(t){t.STRING="string",t.NUMBER="number",t.INTEGER="integer",t.BOOLEAN="boolean",t.ARRAY="array",t.OBJECT="object"})(xn||(xn={}));var Sn;(function(t){t.LANGUAGE_UNSPECIFIED="language_unspecified",t.PYTHON="python"})(Sn||(Sn={}));var In;(function(t){t.OUTCOME_UNSPECIFIED="outcome_unspecified",t.OUTCOME_OK="outcome_ok",t.OUTCOME_FAILED="outcome_failed",t.OUTCOME_DEADLINE_EXCEEDED="outcome_deadline_exceeded"})(In||(In={}));var Cn=["user","model","function","system"],se;(function(t){t.HARM_CATEGORY_UNSPECIFIED="HARM_CATEGORY_UNSPECIFIED",t.HARM_CATEGORY_HATE_SPEECH="HARM_CATEGORY_HATE_SPEECH",t.HARM_CATEGORY_SEXUALLY_EXPLICIT="HARM_CATEGORY_SEXUALLY_EXPLICIT",t.HARM_CATEGORY_HARASSMENT="HARM_CATEGORY_HARASSMENT",t.HARM_CATEGORY_DANGEROUS_CONTENT="HARM_CATEGORY_DANGEROUS_CONTENT",t.HARM_CATEGORY_CIVIC_INTEGRITY="HARM_CATEGORY_CIVIC_INTEGRITY"})(se||(se={}));var oe;(function(t){t.HARM_BLOCK_THRESHOLD_UNSPECIFIED="HARM_BLOCK_THRESHOLD_UNSPECIFIED",t.BLOCK_LOW_AND_ABOVE="BLOCK_LOW_AND_ABOVE",t.BLOCK_MEDIUM_AND_ABOVE="BLOCK_MEDIUM_AND_ABOVE",t.BLOCK_ONLY_HIGH="BLOCK_ONLY_HIGH",t.BLOCK_NONE="BLOCK_NONE"})(oe||(oe={}));var Ln;(function(t){t.HARM_PROBABILITY_UNSPECIFIED="HARM_PROBABILITY_UNSPECIFIED",t.NEGLIGIBLE="NEGLIGIBLE",t.LOW="LOW",t.MEDIUM="MEDIUM",t.HIGH="HIGH"})(Ln||(Ln={}));var Tn;(function(t){t.BLOCKED_REASON_UNSPECIFIED="BLOCKED_REASON_UNSPECIFIED",t.SAFETY="SAFETY",t.OTHER="OTHER"})(Tn||(Tn={}));var Ee;(function(t){t.FINISH_REASON_UNSPECIFIED="FINISH_REASON_UNSPECIFIED",t.STOP="STOP",t.MAX_TOKENS="MAX_TOKENS",t.SAFETY="SAFETY",t.RECITATION="RECITATION",t.LANGUAGE="LANGUAGE",t.BLOCKLIST="BLOCKLIST",t.PROHIBITED_CONTENT="PROHIBITED_CONTENT",t.SPII="SPII",t.MALFORMED_FUNCTION_CALL="MALFORMED_FUNCTION_CALL",t.OTHER="OTHER"})(Ee||(Ee={}));var _n;(function(t){t.TASK_TYPE_UNSPECIFIED="TASK_TYPE_UNSPECIFIED",t.RETRIEVAL_QUERY="RETRIEVAL_QUERY",t.RETRIEVAL_DOCUMENT="RETRIEVAL_DOCUMENT",t.SEMANTIC_SIMILARITY="SEMANTIC_SIMILARITY",t.CLASSIFICATION="CLASSIFICATION",t.CLUSTERING="CLUSTERING"})(_n||(_n={}));var $n;(function(t){t.MODE_UNSPECIFIED="MODE_UNSPECIFIED",t.AUTO="AUTO",t.ANY="ANY",t.NONE="NONE"})($n||($n={}));var On;(function(t){t.MODE_UNSPECIFIED="MODE_UNSPECIFIED",t.MODE_DYNAMIC="MODE_DYNAMIC"})(On||(On={}));var F=class extends Error{constructor(e){super(`[GoogleGenerativeAI Error]: ${e}`)}},Q=class extends F{constructor(e,n){super(e),this.response=n}},je=class extends F{constructor(e,n,i,r){super(e),this.status=n,this.statusText=i,this.errorDetails=r}},V=class extends F{},Ge=class extends F{};var Ir="https://generativelanguage.googleapis.com",Cr="v1beta",Lr="0.24.1",Tr="genai-js",ae;(function(t){t.GENERATE_CONTENT="generateContent",t.STREAM_GENERATE_CONTENT="streamGenerateContent",t.COUNT_TOKENS="countTokens",t.EMBED_CONTENT="embedContent",t.BATCH_EMBED_CONTENTS="batchEmbedContents"})(ae||(ae={}));var mt=class{constructor(e,n,i,r,s){this.model=e,this.task=n,this.apiKey=i,this.stream=r,this.requestOptions=s}toString(){var e,n;let i=((e=this.requestOptions)===null||e===void 0?void 0:e.apiVersion)||Cr,s=`${((n=this.requestOptions)===null||n===void 0?void 0:n.baseUrl)||Ir}/${i}/${this.model}:${this.task}`;return this.stream&&(s+="?alt=sse"),s}};function _r(t){let e=[];return t?.apiClient&&e.push(t.apiClient),e.push(`${Tr}/${Lr}`),e.join(" ")}async function $r(t){var e;let n=new Headers;n.append("Content-Type","application/json"),n.append("x-goog-api-client",_r(t.requestOptions)),n.append("x-goog-api-key",t.apiKey);let i=(e=t.requestOptions)===null||e===void 0?void 0:e.customHeaders;if(i){if(!(i instanceof Headers))try{i=new Headers(i)}catch(r){throw new V(`unable to convert customHeaders value ${JSON.stringify(i)} to Headers: ${r.message}`)}for(let[r,s]of i.entries()){if(r==="x-goog-api-key")throw new V(`Cannot set reserved header name ${r}`);if(r==="x-goog-api-client")throw new V(`Header name ${r} can only be set using the apiClient field`);n.append(r,s)}}return n}async function Or(t,e,n,i,r,s){let o=new mt(t,e,n,i,s);return{url:o.toString(),fetchOptions:Object.assign(Object.assign({},Fr(s)),{method:"POST",headers:await $r(o),body:r})}}async function Se(t,e,n,i,r,s={},o=fetch){let{url:l,fetchOptions:a}=await Or(t,e,n,i,r,s);return kr(l,a,o)}async function kr(t,e,n=fetch){let i;try{i=await n(t,e)}catch(r){Pr(r,t)}return i.ok||await Mr(i,t),i}function Pr(t,e){let n=t;throw n.name==="AbortError"?(n=new Ge(`Request aborted when fetching ${e.toString()}: ${t.message}`),n.stack=t.stack):t instanceof je||t instanceof V||(n=new F(`Error fetching from ${e.toString()}: ${t.message}`),n.stack=t.stack),n}async function Mr(t,e){let n="",i;try{let r=await t.json();n=r.error.message,r.error.details&&(n+=` ${JSON.stringify(r.error.details)}`,i=r.error.details)}catch{}throw new je(`Error fetching from ${e.toString()}: [${t.status} ${t.statusText}] ${n}`,t.status,t.statusText,i)}function Fr(t){let e={};if(t?.signal!==void 0||t?.timeout>=0){let n=new AbortController;t?.timeout>=0&&setTimeout(()=>n.abort(),t.timeout),t?.signal&&t.signal.addEventListener("abort",()=>{n.abort()}),e.signal=n.signal}return e}function bt(t){return t.text=()=>{if(t.candidates&&t.candidates.length>0){if(t.candidates.length>1&&console.warn(`This response had ${t.candidates.length} candidates. Returning text from the first candidate only. Access response.candidates directly to use the other candidates.`),Be(t.candidates[0]))throw new Q(`${ee(t)}`,t);return Nr(t)}else if(t.promptFeedback)throw new Q(`Text not available. ${ee(t)}`,t);return""},t.functionCall=()=>{if(t.candidates&&t.candidates.length>0){if(t.candidates.length>1&&console.warn(`This response had ${t.candidates.length} candidates. Returning function calls from the first candidate only. Access response.candidates directly to use the other candidates.`),Be(t.candidates[0]))throw new Q(`${ee(t)}`,t);return console.warn("response.functionCall() is deprecated. Use response.functionCalls() instead."),kn(t)[0]}else if(t.promptFeedback)throw new Q(`Function call not available. ${ee(t)}`,t)},t.functionCalls=()=>{if(t.candidates&&t.candidates.length>0){if(t.candidates.length>1&&console.warn(`This response had ${t.candidates.length} candidates. Returning function calls from the first candidate only. Access response.candidates directly to use the other candidates.`),Be(t.candidates[0]))throw new Q(`${ee(t)}`,t);return kn(t)}else if(t.promptFeedback)throw new Q(`Function call not available. ${ee(t)}`,t)},t}function Nr(t){var e,n,i,r;let s=[];if(!((n=(e=t.candidates)===null||e===void 0?void 0:e[0].content)===null||n===void 0)&&n.parts)for(let o of(r=(i=t.candidates)===null||i===void 0?void 0:i[0].content)===null||r===void 0?void 0:r.parts)o.text&&s.push(o.text),o.executableCode&&s.push("\n```"+o.executableCode.language+`
`+o.executableCode.code+"\n```\n"),o.codeExecutionResult&&s.push("\n```\n"+o.codeExecutionResult.output+"\n```\n");return s.length>0?s.join(""):""}function kn(t){var e,n,i,r;let s=[];if(!((n=(e=t.candidates)===null||e===void 0?void 0:e[0].content)===null||n===void 0)&&n.parts)for(let o of(r=(i=t.candidates)===null||i===void 0?void 0:i[0].content)===null||r===void 0?void 0:r.parts)o.functionCall&&s.push(o.functionCall);if(s.length>0)return s}var Dr=[Ee.RECITATION,Ee.SAFETY,Ee.LANGUAGE];function Be(t){return!!t.finishReason&&Dr.includes(t.finishReason)}function ee(t){var e,n,i;let r="";if((!t.candidates||t.candidates.length===0)&&t.promptFeedback)r+="Response was blocked",!((e=t.promptFeedback)===null||e===void 0)&&e.blockReason&&(r+=` due to ${t.promptFeedback.blockReason}`),!((n=t.promptFeedback)===null||n===void 0)&&n.blockReasonMessage&&(r+=`: ${t.promptFeedback.blockReasonMessage}`);else if(!((i=t.candidates)===null||i===void 0)&&i[0]){let s=t.candidates[0];Be(s)&&(r+=`Candidate was blocked due to ${s.finishReason}`,s.finishMessage&&(r+=`: ${s.finishMessage}`))}return r}function Re(t){return this instanceof Re?(this.v=t,this):new Re(t)}function Ur(t,e,n){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var i=n.apply(t,e||[]),r,s=[];return r={},o("next"),o("throw"),o("return"),r[Symbol.asyncIterator]=function(){return this},r;function o(h){i[h]&&(r[h]=function(b){return new Promise(function(x,L){s.push([h,b,x,L])>1||l(h,b)})})}function l(h,b){try{a(i[h](b))}catch(x){f(s[0][3],x)}}function a(h){h.value instanceof Re?Promise.resolve(h.value.v).then(u,A):f(s[0][2],h)}function u(h){l("next",h)}function A(h){l("throw",h)}function f(h,b){h(b),s.shift(),s.length&&l(s[0][0],s[0][1])}}var Pn=/^data\: (.*)(?:\n\n|\r\r|\r\n\r\n)/;function Br(t){let e=t.body.pipeThrough(new TextDecoderStream("utf8",{fatal:!0})),n=Wr(e),[i,r]=n.tee();return{stream:Gr(i),response:jr(r)}}async function jr(t){let e=[],n=t.getReader();for(;;){let{done:i,value:r}=await n.read();if(i)return bt(Hr(e));e.push(r)}}function Gr(t){return Ur(this,arguments,function*(){let n=t.getReader();for(;;){let{value:i,done:r}=yield Re(n.read());if(r)break;yield yield Re(bt(i))}})}function Wr(t){let e=t.getReader();return new ReadableStream({start(i){let r="";return s();function s(){return e.read().then(({value:o,done:l})=>{if(l){if(r.trim()){i.error(new F("Failed to parse stream"));return}i.close();return}r+=o;let a=r.match(Pn),u;for(;a;){try{u=JSON.parse(a[1])}catch{i.error(new F(`Error parsing JSON response: "${a[1]}"`));return}i.enqueue(u),r=r.substring(a[0].length),a=r.match(Pn)}return s()}).catch(o=>{let l=o;throw l.stack=o.stack,l.name==="AbortError"?l=new Ge("Request aborted when reading from the stream"):l=new F("Error reading from the stream"),l})}}})}function Hr(t){let e=t[t.length-1],n={promptFeedback:e?.promptFeedback};for(let i of t){if(i.candidates){let r=0;for(let s of i.candidates)if(n.candidates||(n.candidates=[]),n.candidates[r]||(n.candidates[r]={index:r}),n.candidates[r].citationMetadata=s.citationMetadata,n.candidates[r].groundingMetadata=s.groundingMetadata,n.candidates[r].finishReason=s.finishReason,n.candidates[r].finishMessage=s.finishMessage,n.candidates[r].safetyRatings=s.safetyRatings,s.content&&s.content.parts){n.candidates[r].content||(n.candidates[r].content={role:s.content.role||"user",parts:[]});let o={};for(let l of s.content.parts)l.text&&(o.text=l.text),l.functionCall&&(o.functionCall=l.functionCall),l.executableCode&&(o.executableCode=l.executableCode),l.codeExecutionResult&&(o.codeExecutionResult=l.codeExecutionResult),Object.keys(o).length===0&&(o.text=""),n.candidates[r].content.parts.push(o)}r++}i.usageMetadata&&(n.usageMetadata=i.usageMetadata)}return n}async function Un(t,e,n,i){let r=await Se(e,ae.STREAM_GENERATE_CONTENT,t,!0,JSON.stringify(n),i);return Br(r)}async function Bn(t,e,n,i){let s=await(await Se(e,ae.GENERATE_CONTENT,t,!1,JSON.stringify(n),i)).json();return{response:bt(s)}}function jn(t){if(t!=null){if(typeof t=="string")return{role:"system",parts:[{text:t}]};if(t.text)return{role:"system",parts:[t]};if(t.parts)return t.role?t:{role:"system",parts:t.parts}}}function xe(t){let e=[];if(typeof t=="string")e=[{text:t}];else for(let n of t)typeof n=="string"?e.push({text:n}):e.push(n);return Kr(e)}function Kr(t){let e={role:"user",parts:[]},n={role:"function",parts:[]},i=!1,r=!1;for(let s of t)"functionResponse"in s?(n.parts.push(s),r=!0):(e.parts.push(s),i=!0);if(i&&r)throw new F("Within a single message, FunctionResponse cannot be mixed with other type of part in the request for sending chat message.");if(!i&&!r)throw new F("No content is provided for sending chat message.");return i?e:n}function qr(t,e){var n;let i={model:e?.model,generationConfig:e?.generationConfig,safetySettings:e?.safetySettings,tools:e?.tools,toolConfig:e?.toolConfig,systemInstruction:e?.systemInstruction,cachedContent:(n=e?.cachedContent)===null||n===void 0?void 0:n.name,contents:[]},r=t.generateContentRequest!=null;if(t.contents){if(r)throw new V("CountTokensRequest must have one of contents or generateContentRequest, not both.");i.contents=t.contents}else if(r)i=Object.assign(Object.assign({},i),t.generateContentRequest);else{let s=xe(t);i.contents=[s]}return{generateContentRequest:i}}function Mn(t){let e;return t.contents?e=t:e={contents:[xe(t)]},t.systemInstruction&&(e.systemInstruction=jn(t.systemInstruction)),e}function Xr(t){return typeof t=="string"||Array.isArray(t)?{content:xe(t)}:t}var Fn=["text","inlineData","functionCall","functionResponse","executableCode","codeExecutionResult"],zr={user:["text","inlineData"],function:["functionResponse"],model:["text","functionCall","executableCode","codeExecutionResult"],system:["text"]};function Yr(t){let e=!1;for(let n of t){let{role:i,parts:r}=n;if(!e&&i!=="user")throw new F(`First content should be with role 'user', got ${i}`);if(!Cn.includes(i))throw new F(`Each item should include role field. Got ${i} but valid roles are: ${JSON.stringify(Cn)}`);if(!Array.isArray(r))throw new F("Content should have 'parts' property with an array of Parts");if(r.length===0)throw new F("Each Content should have at least one part");let s={text:0,inlineData:0,functionCall:0,functionResponse:0,fileData:0,executableCode:0,codeExecutionResult:0};for(let l of r)for(let a of Fn)a in l&&(s[a]+=1);let o=zr[i];for(let l of Fn)if(!o.includes(l)&&s[l]>0)throw new F(`Content with role '${i}' can't contain '${l}' part`);e=!0}}function Nn(t){var e;if(t.candidates===void 0||t.candidates.length===0)return!1;let n=(e=t.candidates[0])===null||e===void 0?void 0:e.content;if(n===void 0||n.parts===void 0||n.parts.length===0)return!1;for(let i of n.parts)if(i===void 0||Object.keys(i).length===0||i.text!==void 0&&i.text==="")return!1;return!0}var Dn="SILENT_ERROR",yt=class{constructor(e,n,i,r={}){this.model=n,this.params=i,this._requestOptions=r,this._history=[],this._sendPromise=Promise.resolve(),this._apiKey=e,i?.history&&(Yr(i.history),this._history=i.history)}async getHistory(){return await this._sendPromise,this._history}async sendMessage(e,n={}){var i,r,s,o,l,a;await this._sendPromise;let u=xe(e),A={safetySettings:(i=this.params)===null||i===void 0?void 0:i.safetySettings,generationConfig:(r=this.params)===null||r===void 0?void 0:r.generationConfig,tools:(s=this.params)===null||s===void 0?void 0:s.tools,toolConfig:(o=this.params)===null||o===void 0?void 0:o.toolConfig,systemInstruction:(l=this.params)===null||l===void 0?void 0:l.systemInstruction,cachedContent:(a=this.params)===null||a===void 0?void 0:a.cachedContent,contents:[...this._history,u]},f=Object.assign(Object.assign({},this._requestOptions),n),h;return this._sendPromise=this._sendPromise.then(()=>Bn(this._apiKey,this.model,A,f)).then(b=>{var x;if(Nn(b.response)){this._history.push(u);let L=Object.assign({parts:[],role:"model"},(x=b.response.candidates)===null||x===void 0?void 0:x[0].content);this._history.push(L)}else{let L=ee(b.response);L&&console.warn(`sendMessage() was unsuccessful. ${L}. Inspect response object for details.`)}h=b}).catch(b=>{throw this._sendPromise=Promise.resolve(),b}),await this._sendPromise,h}async sendMessageStream(e,n={}){var i,r,s,o,l,a;await this._sendPromise;let u=xe(e),A={safetySettings:(i=this.params)===null||i===void 0?void 0:i.safetySettings,generationConfig:(r=this.params)===null||r===void 0?void 0:r.generationConfig,tools:(s=this.params)===null||s===void 0?void 0:s.tools,toolConfig:(o=this.params)===null||o===void 0?void 0:o.toolConfig,systemInstruction:(l=this.params)===null||l===void 0?void 0:l.systemInstruction,cachedContent:(a=this.params)===null||a===void 0?void 0:a.cachedContent,contents:[...this._history,u]},f=Object.assign(Object.assign({},this._requestOptions),n),h=Un(this._apiKey,this.model,A,f);return this._sendPromise=this._sendPromise.then(()=>h).catch(b=>{throw new Error(Dn)}).then(b=>b.response).then(b=>{if(Nn(b)){this._history.push(u);let x=Object.assign({},b.candidates[0].content);x.role||(x.role="model"),this._history.push(x)}else{let x=ee(b);x&&console.warn(`sendMessageStream() was unsuccessful. ${x}. Inspect response object for details.`)}}).catch(b=>{b.message!==Dn&&console.error(b)}),h}};async function Vr(t,e,n,i){return(await Se(e,ae.COUNT_TOKENS,t,!1,JSON.stringify(n),i)).json()}async function Jr(t,e,n,i){return(await Se(e,ae.EMBED_CONTENT,t,!1,JSON.stringify(n),i)).json()}async function Zr(t,e,n,i){let r=n.requests.map(o=>Object.assign(Object.assign({},o),{model:e}));return(await Se(e,ae.BATCH_EMBED_CONTENTS,t,!1,JSON.stringify({requests:r}),i)).json()}var We=class{constructor(e,n,i={}){this.apiKey=e,this._requestOptions=i,n.model.includes("/")?this.model=n.model:this.model=`models/${n.model}`,this.generationConfig=n.generationConfig||{},this.safetySettings=n.safetySettings||[],this.tools=n.tools,this.toolConfig=n.toolConfig,this.systemInstruction=jn(n.systemInstruction),this.cachedContent=n.cachedContent}async generateContent(e,n={}){var i;let r=Mn(e),s=Object.assign(Object.assign({},this._requestOptions),n);return Bn(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(i=this.cachedContent)===null||i===void 0?void 0:i.name},r),s)}async generateContentStream(e,n={}){var i;let r=Mn(e),s=Object.assign(Object.assign({},this._requestOptions),n);return Un(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(i=this.cachedContent)===null||i===void 0?void 0:i.name},r),s)}startChat(e){var n;return new yt(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(n=this.cachedContent)===null||n===void 0?void 0:n.name},e),this._requestOptions)}async countTokens(e,n={}){let i=qr(e,{model:this.model,generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:this.cachedContent}),r=Object.assign(Object.assign({},this._requestOptions),n);return Vr(this.apiKey,this.model,i,r)}async embedContent(e,n={}){let i=Xr(e),r=Object.assign(Object.assign({},this._requestOptions),n);return Jr(this.apiKey,this.model,i,r)}async batchEmbedContents(e,n={}){let i=Object.assign(Object.assign({},this._requestOptions),n);return Zr(this.apiKey,this.model,e,i)}};var He=class{constructor(e){this.apiKey=e}getGenerativeModel(e,n){if(!e.model)throw new F("Must provide a model name. Example: genai.getGenerativeModel({ model: 'my-model-name' })");return new We(this.apiKey,e,n)}getGenerativeModelFromCachedContent(e,n,i){if(!e.name)throw new V("Cached content must contain a `name` field.");if(!e.model)throw new V("Cached content must contain a `model` field.");let r=["model","systemInstruction"];for(let o of r)if(n?.[o]&&e[o]&&n?.[o]!==e[o]){if(o==="model"){let l=n.model.startsWith("models/")?n.model.replace("models/",""):n.model,a=e.model.startsWith("models/")?e.model.replace("models/",""):e.model;if(l===a)continue}throw new V(`Different value for "${o}" specified in modelParams (${n[o]}) and cachedContent (${e[o]})`)}let s=Object.assign(Object.assign({},n),{model:e.model,tools:e.tools,toolConfig:e.toolConfig,systemInstruction:e.systemInstruction,cachedContent:e});return new We(this.apiKey,s,i)}};var v=class extends Error{originalError;isRetryable;constructor(e,n,i=!1){super(e),this.name="LLMError",this.originalError=n,this.isRetryable=i}};function Gn(t){if(typeof t!="object"||t===null)return!1;let e=t;if(!Array.isArray(e.issues)||typeof e.summary!="string")return!1;for(let n of e.issues)if(!Qr(n))return!1;return!0}function Qr(t){if(typeof t!="object"||t===null)return!1;let e=t;return typeof e.file=="string"&&(e.line===null||typeof e.line=="number")&&typeof e.wcag_criterion=="string"&&es(e.wcag_level)&&ts(e.severity)&&ns(e.confidence)&&typeof e.title=="string"&&typeof e.description=="string"&&typeof e.impact=="string"&&typeof e.suggestion=="string"}function es(t){return t==="A"||t==="AA"||t==="AAA"}function ts(t){return t==="CRITICAL"||t==="SERIOUS"||t==="MODERATE"||t==="MINOR"}function ns(t){return t==="high"||t==="medium"||t==="low"}var te=class{timeout=P.DEFAULT_TIMEOUT_MS;async executeWithRetry(e,n,i,r){let s;for(let o=0;o<P.MAX_RETRIES;o++){let l=new AbortController,a=setTimeout(()=>l.abort(),this.timeout);try{let u=await e(l.signal),A=n(u);return this.parseJsonResponse(A)}catch(u){s=this.normalizeError(u,this.timeout);let A=i(s),f=o<P.MAX_RETRIES-1;if(A&&f){let h=P.BASE_DELAY_MS*Math.pow(2,o);await this.sleep(h);continue}break}finally{clearTimeout(a)}}throw new v(`${r} request failed: ${s?.message??"Unknown error"}`,s instanceof Error?s:void 0,s?i(s):!1)}parseJsonResponse(e){let n;try{n=JSON.parse(e)}catch(i){let r=e.length>200?`${e.substring(0,200)}...`:e;throw new v(`Failed to parse JSON response: ${r}`,i instanceof Error?i:void 0,!1)}if(!Gn(n))throw new v("LLM response does not match expected schema. Expected: { issues: [{ file, wcag_criterion, severity, title, description, suggestion }], summary }",void 0,!1);return n}normalizeError(e,n){return e instanceof Error&&e.name==="AbortError"?new v(`Request timed out after ${n}ms`,void 0,!0):e instanceof v||e instanceof Error?e:new Error(String(e))}sleep(e){return new Promise(n=>setTimeout(n,e))}createTimeoutSignal(){let e=new AbortController;return setTimeout(()=>e.abort(),this.timeout),e.signal}};var is="gemini-3-flash-preview",Ke=class extends te{provider="gemini";client;model;apiKey;constructor(e){if(super(),!e.apiKey)throw new Error("[Gemini] API key is required. Please set the api-key input or GEMINI_API_KEY environment variable.");if(e.apiKey.length<10)throw new Error(`[Gemini] API key appears to be invalid (too short: ${e.apiKey.length} characters). Expected a longer key from Google AI Studio.`);this.apiKey=e.apiKey,this.client=new He(e.apiKey),this.model=e.model??is,this.timeout=e.timeout??P.DEFAULT_TIMEOUT_MS}async analyze(e,n){try{return await this.executeWithRetry(async()=>this.client.getGenerativeModel({model:this.model,generationConfig:{temperature:P.TEMPERATURE,responseMimeType:"application/json"},systemInstruction:e,safetySettings:[{category:se.HARM_CATEGORY_HARASSMENT,threshold:oe.BLOCK_NONE},{category:se.HARM_CATEGORY_HATE_SPEECH,threshold:oe.BLOCK_NONE},{category:se.HARM_CATEGORY_SEXUALLY_EXPLICIT,threshold:oe.BLOCK_NONE},{category:se.HARM_CATEGORY_DANGEROUS_CONTENT,threshold:oe.BLOCK_NONE}]}).generateContent(n),i=>{let r=i.response.usageMetadata;return Z(this.provider,this.model,r?.promptTokenCount??0,r?.candidatesTokenCount??0),i.response.text()},i=>this.isRateLimitError(i),"Gemini")}catch(i){let r=i instanceof Error?i.message:String(i),s=this.enhanceErrorMessage(r);throw i instanceof v?new v(s,i.originalError,i.isRetryable):new v(s,i instanceof Error?i:void 0,!1)}}enhanceErrorMessage(e){let n=e.toLowerCase();return n.includes("api_key")||n.includes("api key")||n.includes("401")||n.includes("403")?`${e}

Troubleshooting:
1. Check that GEMINI_API_KEY is set correctly in your repository secrets
2. Verify the API key is valid at https://aistudio.google.com/apikey
3. Ensure the key has not expired or been revoked
4. Try generating a new API key if the issue persists`:n.includes("model")||n.includes("not found")||n.includes("404")?`${e}

Troubleshooting:
1. Model '${this.model}' may not be available
2. Available models: gemini-2.0-flash, gemini-1.5-pro, gemini-1.5-flash
3. Check https://ai.google.dev/models for current model names
4. Update the 'model' input in your workflow`:n.includes("quota")||n.includes("rate")||n.includes("429")?`${e}

Troubleshooting:
1. You've exceeded the Gemini API rate limit or quota
2. Free tier: 15 requests/minute, 1500 requests/day
3. Wait a few minutes and retry
4. Consider upgrading to a paid tier at https://ai.google.dev/pricing`:n.includes("timeout")||n.includes("etimedout")||n.includes("etimedout")?`${e}

Troubleshooting:
1. The request took longer than the ${this.timeout}ms timeout
2. Large PRs may need more time - increase 'timeout' input
3. Reduce 'batch-size' to process fewer files per request
4. Gemini may be experiencing high load - retry later`:n.includes("fetch")||n.includes("network")||n.includes("econn")||n.includes("enotfound")?`${e}

Troubleshooting:
1. Check your internet connection
2. Verify https://generativelanguage.googleapis.com is accessible
3. Check if a firewall or proxy is blocking the request
4. The action runner may have network restrictions`:n.includes("safety")||n.includes("blocked")||n.includes("content")?`${e}

Troubleshooting:
1. Gemini's safety filters blocked the request
2. This is unusual for code analysis - the diff may contain sensitive content
3. Try simplifying the diff or removing sensitive files
4. All safety filters are disabled in the request - this should not happen`:`${e}

Troubleshooting:
1. Provider: Gemini
2. Model: ${this.model}
3. Timeout: ${this.timeout}ms
4. Check the full error message above for specific details
5. If the issue persists, file a bug at https://github.com/rtCamp/ax-review/issues`}async validateConfig(){try{return await this.client.getGenerativeModel({model:this.model}).generateContent("test"),!0}catch(e){let n=e instanceof Error?e.message:String(e);return console.error(`[Gemini] Configuration validation failed: ${n}`),n.includes("API_KEY")||n.includes("api key")?console.error("[Gemini] API key appears to be invalid or missing"):n.includes("model")||n.includes("not found")?console.error(`[Gemini] Model '${this.model}' may not be available. Check your model name.`):n.includes("fetch")||n.includes("network")||n.includes("ECONN")?console.error("[Gemini] Network error - check your internet connection"):(n.includes("quota")||n.includes("rate")||n.includes("429"))&&console.error("[Gemini] Rate limit or quota exceeded"),!1}}isRateLimitError(e){if(!e)return!1;let n=e.message.toLowerCase();return n.includes("rate")||n.includes("limit")||n.includes("429")||n.includes("quota")}};var Ie=D(require("node:fs"),1),Lt=require("node:path");var fo=D(vt(),1),Hn="11434",Kn=`http://127.0.0.1:${Hn}`,rs="0.6.3",ss=Object.defineProperty,os=(t,e,n)=>e in t?ss(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,At=(t,e,n)=>(os(t,typeof e!="symbol"?e+"":e,n),n),Rt=class t extends Error{constructor(e,n){super(e),this.error=e,this.status_code=n,this.name="ResponseError",Error.captureStackTrace&&Error.captureStackTrace(this,t)}},xt=class{constructor(e,n,i){At(this,"abortController"),At(this,"itr"),At(this,"doneCallback"),this.abortController=e,this.itr=n,this.doneCallback=i}abort(){this.abortController.abort()}async*[Symbol.asyncIterator](){for await(let e of this.itr){if("error"in e)throw new Error(e.error);if(yield e,e.done||e.status==="success"){this.doneCallback();return}}throw new Error("Did not receive done or success response in stream.")}},St=async t=>{if(t.ok)return;let e=`Error ${t.status}: ${t.statusText}`,n=null;if(t.headers.get("content-type")?.includes("application/json"))try{n=await t.json(),e=n.error||e}catch{console.log("Failed to parse error response as JSON")}else try{console.log("Getting text from response"),e=await t.text()||e}catch{console.log("Failed to get text from error response")}throw new Rt(e,t.status)};function as(){if(typeof window<"u"&&window.navigator){let t=navigator;return"userAgentData"in t&&t.userAgentData?.platform?`${t.userAgentData.platform.toLowerCase()} Browser/${navigator.userAgent};`:navigator.platform?`${navigator.platform.toLowerCase()} Browser/${navigator.userAgent};`:`unknown Browser/${navigator.userAgent};`}else if(typeof process<"u")return`${process.arch} ${process.platform} Node.js/${process.version}`;return""}function ls(t){if(t instanceof Headers){let e={};return t.forEach((n,i)=>{e[i]=n}),e}else return Array.isArray(t)?Object.fromEntries(t):t||{}}var cs=(t,e)=>t[e],It=async(t,e,n={})=>{let i={"Content-Type":"application/json",Accept:"application/json","User-Agent":`ollama-js/${rs} (${as()})`};n.headers=ls(n.headers);try{let s=new URL(e);if(s.protocol==="https:"&&s.hostname==="ollama.com"){let o=typeof process=="object"&&process!==null&&typeof process.env=="object"&&process.env!==null?cs(process.env,"OLLAMA_API_KEY"):void 0;!(n.headers.authorization||n.headers.Authorization)&&o&&(n.headers.Authorization=`Bearer ${o}`)}}catch(s){console.error("error parsing url",s)}let r=Object.fromEntries(Object.entries(n.headers).filter(([s])=>!Object.keys(i).some(o=>o.toLowerCase()===s.toLowerCase())));return n.headers={...i,...r},t(e,n)},wt=async(t,e,n)=>{let i=await It(t,e,{headers:n?.headers});return await St(i),i},ne=async(t,e,n,i)=>{let s=(l=>l!==null&&typeof l=="object"&&!Array.isArray(l))(n)?JSON.stringify(n):n,o=await It(t,e,{method:"POST",body:s,signal:i?.signal,headers:i?.headers});return await St(o),o},ds=async(t,e,n,i)=>{let r=await It(t,e,{method:"DELETE",body:JSON.stringify(n),headers:i?.headers});return await St(r),r},us=async function*(t){let e=new TextDecoder("utf-8"),n="",i=t.getReader();for(;;){let{done:r,value:s}=await i.read();if(r)break;n+=e.decode(s,{stream:!0});let o=n.split(`
`);n=o.pop()??"";for(let l of o)try{yield JSON.parse(l)}catch{console.warn("invalid json: ",l)}}n+=e.decode();for(let r of n.split(`
`).filter(s=>s!==""))try{yield JSON.parse(r)}catch{console.warn("invalid json: ",r)}},fs=t=>{if(!t)return Kn;let e=t.includes("://");t.startsWith(":")&&(t=`http://127.0.0.1${t}`,e=!0),e||(t=`http://${t}`);let n=new URL(t),i=n.port;i||(e?i=n.protocol==="https:"?"443":"80":i=Hn);let r="";n.username&&(r=n.username,n.password&&(r+=`:${n.password}`),r+="@");let s=`${n.protocol}//${r}${n.hostname}:${i}${n.pathname}`;return s.endsWith("/")&&(s=s.slice(0,-1)),s},ps=Object.defineProperty,hs=(t,e,n)=>e in t?ps(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,Et=(t,e,n)=>(hs(t,typeof e!="symbol"?e+"":e,n),n),Ct=class{constructor(e){Et(this,"config"),Et(this,"fetch"),Et(this,"ongoingStreamedRequests",[]),this.config={host:"",headers:e?.headers},e?.proxy||(this.config.host=fs(e?.host??Kn)),this.fetch=e?.fetch??fetch}abort(){for(let e of this.ongoingStreamedRequests)e.abort();this.ongoingStreamedRequests.length=0}async processStreamableRequest(e,n){n.stream=n.stream??!1;let i=`${this.config.host}/api/${e}`;if(n.stream){let s=new AbortController,o=await ne(this.fetch,i,n,{signal:s.signal,headers:this.config.headers});if(!o.body)throw new Error("Missing body");let l=us(o.body),a=new xt(s,l,()=>{let u=this.ongoingStreamedRequests.indexOf(a);u>-1&&this.ongoingStreamedRequests.splice(u,1)});return this.ongoingStreamedRequests.push(a),a}return await(await ne(this.fetch,i,n,{headers:this.config.headers})).json()}async encodeImage(e){if(typeof e!="string"){let n=new Uint8Array(e),i="",r=n.byteLength;for(let s=0;s<r;s++)i+=String.fromCharCode(n[s]);return btoa(i)}return e}async generate(e){return e.images&&(e.images=await Promise.all(e.images.map(this.encodeImage.bind(this)))),this.processStreamableRequest("generate",e)}async chat(e){if(e.messages)for(let n of e.messages)n.images&&(n.images=await Promise.all(n.images.map(this.encodeImage.bind(this))));return this.processStreamableRequest("chat",e)}async create(e){return this.processStreamableRequest("create",{...e})}async pull(e){return this.processStreamableRequest("pull",{name:e.model,stream:e.stream,insecure:e.insecure})}async push(e){return this.processStreamableRequest("push",{name:e.model,stream:e.stream,insecure:e.insecure})}async delete(e){return await ds(this.fetch,`${this.config.host}/api/delete`,{name:e.model},{headers:this.config.headers}),{status:"success"}}async copy(e){return await ne(this.fetch,`${this.config.host}/api/copy`,{...e},{headers:this.config.headers}),{status:"success"}}async list(){return await(await wt(this.fetch,`${this.config.host}/api/tags`,{headers:this.config.headers})).json()}async show(e){return await(await ne(this.fetch,`${this.config.host}/api/show`,{...e},{headers:this.config.headers})).json()}async embed(e){return await(await ne(this.fetch,`${this.config.host}/api/embed`,{...e},{headers:this.config.headers})).json()}async embeddings(e){return await(await ne(this.fetch,`${this.config.host}/api/embeddings`,{...e},{headers:this.config.headers})).json()}async ps(){return await(await wt(this.fetch,`${this.config.host}/api/ps`,{headers:this.config.headers})).json()}async version(){return await(await wt(this.fetch,`${this.config.host}/api/version`,{headers:this.config.headers})).json()}async webSearch(e){if(!e.query||e.query.length===0)throw new Error("Query is required");return await(await ne(this.fetch,"https://ollama.com/api/web_search",{...e},{headers:this.config.headers})).json()}async webFetch(e){if(!e.url||e.url.length===0)throw new Error("URL is required");return await(await ne(this.fetch,"https://ollama.com/api/web_fetch",{...e},{headers:this.config.headers})).json()}},ho=new Ct;var yo=D(vt(),1),Ce=class extends Ct{async encodeImage(e){if(typeof e!="string")return Buffer.from(e).toString("base64");try{if(Ie.default.existsSync(e)){let n=await Ie.promises.readFile((0,Lt.resolve)(e));return Buffer.from(n).toString("base64")}}catch{}return e}async fileExists(e){try{return await Ie.promises.access(e),!0}catch{return!1}}async create(e){if(e.from&&await this.fileExists((0,Lt.resolve)(e.from)))throw Error("Creating with a local path is not currently supported from ollama-js");return e.stream?super.create(e):super.create(e)}},bo=new Ce;var gs="minimax-m2.7:cloud",ms="https://ollama.com",ys=32768,Xe=class{provider="ollama";ollama;model;constructor(e){this.model=e.model??gs,this.ollama=new Ce({host:(e.baseUrl??ms).replace(/\/$/,""),...e.apiKey?{headers:{Authorization:`Bearer ${e.apiKey}`}}:{}})}async analyze(e,n){try{let i=await this.ollama.chat({model:this.model,messages:[{role:"system",content:e},{role:"user",content:n}],format:"json",options:{temperature:P.TEMPERATURE,num_ctx:ys}});Z(this.provider,this.model,i.prompt_eval_count??0,i.eval_count??0);let r=i.message?.content;if(!r)throw new v("Ollama returned empty response",void 0,!1);return this.parseResponse(r)}catch(i){throw this.handleError(i)}}parseResponse(e){let n=e.trim();n.startsWith("```json")?n=n.replace(/^```json\s*/i,"").replace(/\s*```$/,""):n.startsWith("```")&&(n=n.replace(/^```\s*/i,"").replace(/\s*```$/,""));try{try{let a=JSON.parse(n);return this.validateResult(a)}catch{}let i=n.indexOf("{");if(i===-1)throw new v("No JSON object found in response. Model may not have returned valid JSON.",void 0,!1);let r=0,s=i;for(let a=i;a<n.length;a++)if(n[a]==="{"&&r++,n[a]==="}"&&r--,r===0){s=a+1;break}let o=n.substring(i,s),l=JSON.parse(o);return this.validateResult(l)}catch(i){let r=i instanceof Error?i.message:String(i);throw new v(`Failed to parse response: ${r}`,void 0,!1)}}validateResult(e){if(typeof e!="object"||e===null)throw new v("Response is not an object",void 0,!1);let n=e;if(!Array.isArray(n.issues))throw new v("Response missing issues array",void 0,!1);if(typeof n.summary!="string")throw new v("Response missing summary string",void 0,!1);return{issues:n.issues.map(i=>({file:String(i.file??""),line:i.line?Number(i.line):null,wcag_criterion:String(i.wcag_criterion??""),wcag_level:this.parseWcagLevel(i.wcag_level),severity:this.parseSeverity(i.severity),confidence:this.parseConfidence(i.confidence),title:String(i.title??""),description:String(i.description??""),impact:String(i.impact??""),suggestion:String(i.suggestion??"")})),summary:String(n.summary)}}parseWcagLevel(e){let n=String(e??"A").toUpperCase();return n==="AA"||n==="AAA"?n:"A"}parseSeverity(e){let n=String(e??"MINOR").toUpperCase();return n==="CRITICAL"||n==="SERIOUS"||n==="MODERATE"?n:"MINOR"}parseConfidence(e){let n=String(e??"medium").toLowerCase();return n==="high"||n==="low"?n:"medium"}handleError(e){let n=e instanceof Error?e.message:String(e),i=n.toLowerCase();return i.includes("401")||i.includes("unauthorized")||i.includes("forbidden")?new v(`${n}

Troubleshooting:
1. Invalid or missing API key
2. Get your API key from: https://ollama.com/settings/keys
3. Ensure the key has not expired`,void 0,!1):i.includes("404")||i.includes("not found")||i.includes("model")?new v(`${n}

Troubleshooting:
1. Model '${this.model}' not found
2. Check available models at: https://ollama.com/search?c=cloud
`,void 0,!1):i.includes("429")||i.includes("rate")||i.includes("quota")?new v(`${n}

Troubleshooting:
1. Rate limit or quota exceeded
2. Wait a few minutes before retrying
3. Check usage at: https://ollama.com/settings`,void 0,!0):i.includes("fetch failed")||i.includes("econnrefused")||i.includes("network")?new v(`${n}

Troubleshooting:
1. Network connectivity issue
2. Check internet connection
3. Verify https://ollama.com is accessible`,void 0,!0):new v(`Ollama error: ${n}`,void 0,!1)}async validateConfig(){try{return await this.ollama.list(),!0}catch{return!1}}};function ze(t){return t===429||t>=500&&t<600}function Ye(t){if(t instanceof v)return t.isRetryable;let e=t.message.toLowerCase();return e.includes("429")||e.includes("rate")||e.includes("quota")||e.includes("timeout")||e.includes("econnrefused")||e.includes("etimedout")||e.includes("network")||e.includes("fetch failed")||t.name==="AbortError"}var bs="google/gemini-3.7-flash",qn="https://openrouter.ai/api/v1",Ve=class extends te{provider="openrouter";apiKey;model;constructor(e){if(super(),!e.apiKey)throw new v("[OpenRouter] API key is required. Get your key from https://openrouter.ai/keys",void 0,!1);if(e.apiKey.length<10)throw new v(`[OpenRouter] API key appears to be invalid (too short: ${e.apiKey.length} chars).`,void 0,!1);this.apiKey=e.apiKey,this.model=e.model??bs,this.timeout=e.timeout??P.DEFAULT_TIMEOUT_MS}async analyze(e,n){try{return await this.executeWithRetry(async i=>{let r=await fetch(`${qn}/chat/completions`,{method:"POST",signal:i,headers:{"Content-Type":"application/json",Authorization:`Bearer ${this.apiKey}`,"HTTP-Referer":`${process.env.GITHUB_SERVER_URL??"https://github.com"}/${process.env.GITHUB_REPOSITORY??""}`.replace(/\/$/,""),"X-Title":process.env.GITHUB_REPOSITORY??"ax-review"},body:JSON.stringify({model:this.model,messages:[{role:"system",content:e},{role:"user",content:n}],stream:!1,temperature:P.TEMPERATURE,response_format:{type:"json_object"},provider:{allow_fallbacks:!0}})});if(!r.ok){let s=await r.text().catch(()=>"");throw new v(`OpenRouter API error ${r.status}: ${r.statusText}. ${s}`,void 0,ze(r.status))}return r.json()},i=>{Z(this.provider,this.model,i.usage?.prompt_tokens??0,i.usage?.completion_tokens??0);let r=i.choices?.[0]?.message?.content;if(!r)throw new v("OpenRouter returned an empty response. The model may not support json_object response format. Try a different model.",void 0,!1);return r},i=>Ye(i),"OpenRouter")}catch(i){let r=i instanceof Error?i.message:String(i),s=this.enhanceErrorMessage(r);throw i instanceof v?new v(s,i.originalError,i.isRetryable):new v(s,i instanceof Error?i:void 0,!1)}}async validateConfig(){try{return(await fetch(`${qn}/models`,{headers:{Authorization:`Bearer ${this.apiKey}`}})).ok}catch{return!1}}enhanceErrorMessage(e){let n=e.toLowerCase();return n.includes("401")||n.includes("unauthorized")||n.includes("api key")||n.includes("403")?`${e}

Troubleshooting:
1. Check that your OpenRouter API key is set correctly
2. Verify the key is valid at https://openrouter.ai/keys
3. Ensure the key has not expired or been revoked`:n.includes("404")||n.includes("not found")||n.includes("model")?`${e}

Troubleshooting:
1. Model '${this.model}' may not be available on OpenRouter
2. Browse available models at https://openrouter.ai/models
3. Update the 'model' input in your workflow to a valid slug (e.g. google/gemini-3.7-flash)`:n.includes("429")||n.includes("rate")||n.includes("quota")?`${e}

Troubleshooting:
1. Rate limit or quota exceeded
2. Wait a few minutes before retrying
3. Check your usage and limits at https://openrouter.ai/account`:n.includes("timeout")||n.includes("abort")||n.includes("etimedout")?`${e}

Troubleshooting:
1. The request timed out after ${this.timeout}ms
2. Large PRs may need more time \u2014 reduce 'batch-size'
3. Try a faster model (e.g. google/gemini-3.5-flash-lite, openai/gpt-4o-mini)`:n.includes("fetch")||n.includes("network")||n.includes("econnrefused")||n.includes("enotfound")?`${e}

Troubleshooting:
1. Network connectivity issue \u2014 check internet connection
2. Verify https://openrouter.ai is accessible from your runner
3. Check if a firewall or proxy is blocking the request`:n.includes("json")||n.includes("parse")?`${e}

Troubleshooting:
1. The model did not return valid JSON
2. Some models ignore response_format \u2014 try google/gemini-3.7-flash or openai/gpt-4o-mini
3. Reduce 'batch-size' so the prompt fits within the model's context window`:`${e}

Troubleshooting:
1. Provider: OpenRouter
2. Model: ${this.model}
3. Timeout: ${this.timeout}ms
4. Check https://openrouter.ai/docs for API status and known issues`}};var vs="openrouter/google/gemini-3.7-flash",he="https://litellm.rstuff.in/v1",Je=class extends te{provider="litellm";apiKey;model;constructor(e){if(super(),!e.apiKey)throw new v("[LiteLLM] API key is required. Set the master key or a virtual key configured in your LiteLLM proxy.",void 0,!1);if(e.apiKey.length<10)throw new v(`[LiteLLM] API key appears to be invalid (too short: ${e.apiKey.length} chars).`,void 0,!1);this.apiKey=e.apiKey,this.model=e.model??vs,this.timeout=e.timeout??P.DEFAULT_TIMEOUT_MS}async analyze(e,n){try{return await this.executeWithRetry(async i=>{let r=await fetch(`${he}/chat/completions`,{method:"POST",signal:i,headers:{"Content-Type":"application/json",Authorization:`Bearer ${this.apiKey}`},body:JSON.stringify({model:this.model,messages:[{role:"system",content:e},{role:"user",content:n}],stream:!1,temperature:P.TEMPERATURE,response_format:{type:"json_object"}})});if(!r.ok){let s=await r.text().catch(()=>"");throw new v(`LiteLLM API error ${r.status}: ${r.statusText}. ${s}`,void 0,ze(r.status))}return r.json()},i=>{Z(this.provider,this.model,i.usage?.prompt_tokens??0,i.usage?.completion_tokens??0);let r=i.choices?.[0]?.message?.content;if(!r)throw new v("LiteLLM returned an empty response. The upstream model may not support json_object response format. Try a different model.",void 0,!1);return r},i=>Ye(i),"LiteLLM")}catch(i){let r=i instanceof Error?i.message:String(i),s=this.enhanceErrorMessage(r);throw i instanceof v?new v(s,i.originalError,i.isRetryable):new v(s,i instanceof Error?i:void 0,!1)}}async validateConfig(){try{return(await fetch(`${he}/models`,{headers:{Authorization:`Bearer ${this.apiKey}`}})).ok}catch{return!1}}enhanceErrorMessage(e){let n=e.toLowerCase();return n.includes("401")||n.includes("unauthorized")||n.includes("api key")||n.includes("403")?`${e}

Troubleshooting:
1. Check that your LiteLLM API key is set correctly
2. Verify the key is valid in your LiteLLM proxy config
3. Ensure the key has not expired or been revoked`:n.includes("404")||n.includes("not found")||n.includes("model")?`${e}

Troubleshooting:
1. Model '${this.model}' may not be configured in your LiteLLM proxy
2. Check the model list at ${he}/models
3. Update the 'model' input to a model slug your proxy exposes (e.g. openrouter/google/gemini-3.7-flash)`:n.includes("429")||n.includes("rate")||n.includes("quota")?`${e}

Troubleshooting:
1. Rate limit or quota exceeded on the upstream provider
2. Wait a few minutes before retrying
3. Check your LiteLLM proxy logs for quota details`:n.includes("timeout")||n.includes("abort")||n.includes("etimedout")?`${e}

Troubleshooting:
1. The request timed out after ${this.timeout}ms
2. Large PRs may need more time \u2014 reduce 'batch-size'
3. Check that your LiteLLM proxy (${he}) is reachable from the runner`:n.includes("fetch")||n.includes("network")||n.includes("econnrefused")||n.includes("enotfound")?`${e}

Troubleshooting:
1. Network connectivity issue \u2014 check internet connection
2. Verify your LiteLLM proxy (${he}) is accessible from the runner
3. Check if a firewall or proxy is blocking the request`:n.includes("json")||n.includes("parse")?`${e}

Troubleshooting:
1. The upstream model did not return valid JSON
2. Some models ignore response_format \u2014 try openrouter/google/gemini-3.7-flash or openrouter/openai/gpt-4o-mini
3. Reduce 'batch-size' so the prompt fits within the model's context window`:`${e}

Troubleshooting:
1. Provider: LiteLLM (${he})
2. Model: ${this.model}
3. Timeout: ${this.timeout}ms
4. Check your LiteLLM proxy logs for more details`}};function Xn(t,e){switch(t){case"gemini":{if(!("apiKey"in e)||!e.apiKey)throw new v("Gemini provider requires an API key",void 0,!1);return new Ke(e)}case"ollama":return new Xe(e);case"openrouter":{if(!("apiKey"in e)||!e.apiKey)throw new v("OpenRouter provider requires an API key",void 0,!1);return new Ve(e)}case"litellm":{if(!("apiKey"in e)||!e.apiKey)throw new v("LiteLLM provider requires an API key",void 0,!1);return new Je(e)}default:{let n=t;throw new v(`Unknown LLM provider: ${String(n)}. Supported providers: gemini, ollama, openrouter, litellm`,void 0,!1)}}}function Ze(t){switch(t){case"gemini":return"gemini-3.7-flash";case"ollama":return"minimax-m2.7:cloud";case"openrouter":return"google/gemini-3.7-flash";case"litellm":return"openrouter/google/gemini-3.7-flash";default:return"gemini-3.7-flash"}}function zn(t,e,n,i){switch(t){case"gemini":return{apiKey:e??"",model:n??Ze(t)};case"ollama":{let r=i.replace(/\/+$/,"").toLowerCase();if(!e&&r==="https://ollama.com")throw new v("Ollama Cloud requires an API key. Get your key from https://ollama.com/settings/keys",void 0,!1);return{baseUrl:i,model:n??Ze(t),...e?{apiKey:e}:{}}}case"openrouter":{if(!e)throw new v("OpenRouter requires an API key. Get your key from https://openrouter.ai/keys",void 0,!1);return{apiKey:e,model:n??Ze(t)}}case"litellm":{if(!e)throw new v("LiteLLM requires an API key. Set the master key or a virtual key from your LiteLLM proxy.",void 0,!1);return{apiKey:e,model:n??Ze(t)}}default:throw new v(`Unknown provider: ${t}`,void 0,!1)}}async function As(){(process.argv.includes("--help")||process.argv.includes("-h"))&&(Vt(),process.exit(0));let t;try{t=Yt()}catch(g){console.error(`
[ax-review] Configuration error: ${g instanceof Error?g.message:String(g)}
`),console.error("Run with --help for usage information."),process.exit(1)}Bt(t.verbose);let e=new Date;console.log(`
ax-review local audit`),t.configFile&&console.log(` Config     : ${t.configFile}`),console.log(` Repository : ${t.repoPath}`),console.log(` Provider   : ${t.llmProvider}${t.model?` / ${t.model}`:""}`),console.log(` WCAG levels: ${t.wcagLevels.join(", ")}`),console.log(` Format(s)  : ${t.reportFormats.join(", ")}`),console.log(` Output     : ${t.outputFile}`),t.createPr?console.log(" Fix mode   : apply-fixes + create draft PR via gh"):t.applyFixes&&console.log(" Fix mode   : apply-fixes (local review only)"),console.log(""),console.log("> Collecting files...");let n=t.outputFile.replace(/\.(md|json|html)$/i,""),i=[t.outputFile,`${n}.md`,`${n}.json`,`${n}.html`],r=sn({repoPath:t.repoPath,includePaths:t.includePaths,excludePaths:t.excludePaths,maxFiles:t.maxFiles,verbose:t.verbose,ignoreFiles:i}),s=r.skippedByInclude+r.skippedByExclude+r.skippedByPattern+r.skippedByType+r.skippedOther;if(console.log(`  Found ${r.files.length} files to analyze (${r.totalDiscovered} discovered, ${s} skipped)`),r.files.length===0&&(console.error(`
  No web files found matching the given criteria. Nothing to analyze.`),console.error(` Tip: Use --include to specify file patterns, or check your --repo path.
`),process.exit(1)),t.createPr)try{mn(t.repoPath,{prBase:t.prBase,prBranch:t.prBranch})}catch(g){console.error(`
[ax-review] PR preflight failed: ${g instanceof Error?g.message:String(g)}
`),process.exit(1)}console.log("> Initializing LLM client...");let o;try{let g=zn(t.llmProvider,t.apiKey,t.model,t.ollamaUrl);o=Xn(t.llmProvider,g),console.log(`  ${t.llmProvider} client ready.`)}catch(g){console.error(`
[ax-review] LLM initialization failed: ${g instanceof Error?g.message:String(g)}`),process.exit(1)}console.log(`> Running audit across ${r.files.length} files...`);let l;try{l=await un(r,o,t)}catch(g){console.error(`
[ax-review] Audit failed unexpectedly: ${g instanceof Error?g.message:String(g)}`),g instanceof Error&&g.stack&&t.verbose&&console.error(g.stack),process.exit(1)}let a=Fe(l.issues,t.wcagLevels),u=Ne(a),A=new Set(r.files.map(g=>g.filename)),f,h,b;if(t.applyFixes&&a.length>0&&l.successfulBatches>0){if(console.log(`> Applying accessibility fixes across ${a.length} issue(s)...`),f=await pn(a,o,t,A),t.createPr)if(f.modifiedFiles.length>0){console.log("> Creating branch, committing fixes, and opening draft PR via gh...");try{h=yn(t.repoPath,f,{branchName:t.prBranch,baseBranch:t.prBase,provider:t.llmProvider,model:t.model})}catch(g){b=g}}else console.warn("[pr] \u26A0\uFE0F  No files were modified by automatic fixes; skipping draft PR creation.")}else t.applyFixes&&a.length===0&&l.successfulBatches>0&&console.log("> No accessibility issues to fix.");let x=new Date;console.log("> Writing report...");let L=En({result:l,collection:r,config:t,startedAt:e,finishedAt:x,...f?{fixResult:f}:{},...h?{prResult:h}:{}});b&&(console.error(`
[ax-review] ${b instanceof Error?b.message:String(b)}
`),process.exit(1));let k=x.getTime()-e.getTime(),m=we();if(console.log(""),console.log("\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 LLM Usage Summary \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"),console.log(`Provider: ${m.provider}`),console.log(`Model: ${m.model}`),console.log(`Prompt Tokens: ${m.promptTokens}`),console.log(`Completion Tokens: ${m.completionTokens}`),console.log(`Total Tokens: ${m.totalTokens}`),console.log("\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"),console.log(""),console.log("\u2500\u2500\u2500\u2500\u2500\u2500\u2500 A11y Audit Summary \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"),console.log(` Total issues : ${u.total}`),console.log(` Violations   : ${u.violations}`),console.log(` Suggestions  : ${u.goodPractices}`),console.log(` Batches      : ${l.successfulBatches}/${l.totalBatches} succeeded`),console.log(` Duration     : ${(k/1e3).toFixed(1)} s`),console.log("\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"),L.length===1)console.log(`
 Report written to: ${L[0]}
`);else{console.log(`
 Reports written to:`);for(let g of L)console.log(` - ${g}`);console.log("")}f&&(console.log("\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Fix Summary \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"),console.log(` Files modified : ${f.modifiedFiles.length}`),console.log(` Fixes applied  : ${f.appliedFixes.length}`),console.log(` Fixes skipped  : ${f.skippedFixes.length}`),f.failedFiles.length>0&&console.log(` Files failed   : ${f.failedFiles.length}`),f.modifiedFiles.length>0&&!h?.created&&console.log(" Review local edits with: git diff"),console.log(`\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`)),h?.created&&(console.log("\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Draft PR Summary \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"),console.log(` Branch  : ${h.branch}`),console.log(` Commit  : ${h.commitSha}`),console.log(` Draft PR: ${h.prUrl}`),console.log(`\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`)),l.failedBatches.length>0&&console.warn(` \u26A0\uFE0F  ${l.failedBatches.length} batch(es) failed. Some files may not have been analyzed.`),(l.totalBatches===0||l.failedBatches.length>0&&l.successfulBatches===0)&&(console.error(`
[ax-review] Analysis did not complete: no batches were processed.
`),process.exit(1));let w=f!==void 0&&(f.appliedFixes.length<a.length||f.skippedFixes.length>0||f.failedFiles.length>0);u.violations>0&&(!f||w)&&process.exit(2)}As().catch(t=>{console.error(`
[ax-review] Unexpected error: ${t instanceof Error?t.message:String(t)}`),process.exit(1)});
/*! Bundled license information:

@google/generative-ai/dist/index.mjs:
@google/generative-ai/dist/index.mjs:
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
