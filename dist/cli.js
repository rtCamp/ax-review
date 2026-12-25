#!/usr/bin/env node
"use strict";var oi=Object.create;var Mt=Object.defineProperty;var ai=Object.getOwnPropertyDescriptor;var li=Object.getOwnPropertyNames;var ci=Object.getPrototypeOf,di=Object.prototype.hasOwnProperty;var ui=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var fi=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of li(e))!di.call(t,r)&&r!==n&&Mt(t,r,{get:()=>e[r],enumerable:!(i=ai(e,r))||i.enumerable});return t};var D=(t,e,n)=>(n=t!=null?oi(ci(t)):{},fi(e||!t||!t.__esModule?Mt(n,"default",{value:t,enumerable:!0}):n,t));var ht=ui((He,jn)=>{(function(t,e){typeof He=="object"&&typeof jn<"u"?e(He):typeof define=="function"&&define.amd?define(["exports"],e):e(t.WHATWGFetch={})})(He,(function(t){"use strict";var e=typeof globalThis<"u"&&globalThis||typeof self<"u"&&self||typeof global<"u"&&global||{},n={searchParams:"URLSearchParams"in e,iterable:"Symbol"in e&&"iterator"in Symbol,blob:"FileReader"in e&&"Blob"in e&&(function(){try{return new Blob,!0}catch{return!1}})(),formData:"FormData"in e,arrayBuffer:"ArrayBuffer"in e};function i(c){return c&&DataView.prototype.isPrototypeOf(c)}if(n.arrayBuffer)var r=["[object Int8Array]","[object Uint8Array]","[object Uint8ClampedArray]","[object Int16Array]","[object Uint16Array]","[object Int32Array]","[object Uint32Array]","[object Float32Array]","[object Float64Array]"],s=ArrayBuffer.isView||function(c){return c&&r.indexOf(Object.prototype.toString.call(c))>-1};function o(c){if(typeof c!="string"&&(c=String(c)),/[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(c)||c==="")throw new TypeError('Invalid character in header field name: "'+c+'"');return c.toLowerCase()}function l(c){return typeof c!="string"&&(c=String(c)),c}function a(c){var d={next:function(){var g=c.shift();return{done:g===void 0,value:g}}};return n.iterable&&(d[Symbol.iterator]=function(){return d}),d}function u(c){this.map={},c instanceof u?c.forEach(function(d,g){this.append(g,d)},this):Array.isArray(c)?c.forEach(function(d){if(d.length!=2)throw new TypeError("Headers constructor: expected name/value pair to be length 2, found"+d.length);this.append(d[0],d[1])},this):c&&Object.getOwnPropertyNames(c).forEach(function(d){this.append(d,c[d])},this)}u.prototype.append=function(c,d){c=o(c),d=l(d);var g=this.map[c];this.map[c]=g?g+", "+d:d},u.prototype.delete=function(c){delete this.map[o(c)]},u.prototype.get=function(c){return c=o(c),this.has(c)?this.map[c]:null},u.prototype.has=function(c){return this.map.hasOwnProperty(o(c))},u.prototype.set=function(c,d){this.map[o(c)]=l(d)},u.prototype.forEach=function(c,d){for(var g in this.map)this.map.hasOwnProperty(g)&&c.call(d,this.map[g],g,this)},u.prototype.keys=function(){var c=[];return this.forEach(function(d,g){c.push(g)}),a(c)},u.prototype.values=function(){var c=[];return this.forEach(function(d){c.push(d)}),a(c)},u.prototype.entries=function(){var c=[];return this.forEach(function(d,g){c.push([g,d])}),a(c)},n.iterable&&(u.prototype[Symbol.iterator]=u.prototype.entries);function b(c){if(!c._noBody){if(c.bodyUsed)return Promise.reject(new TypeError("Already read"));c.bodyUsed=!0}}function f(c){return new Promise(function(d,g){c.onload=function(){d(c.result)},c.onerror=function(){g(c.error)}})}function p(c){var d=new FileReader,g=f(d);return d.readAsArrayBuffer(c),g}function h(c){var d=new FileReader,g=f(d),E=/charset=([A-Za-z0-9_-]+)/.exec(c.type),I=E?E[1]:"utf-8";return d.readAsText(c,I),g}function v(c){for(var d=new Uint8Array(c),g=new Array(d.length),E=0;E<d.length;E++)g[E]=String.fromCharCode(d[E]);return g.join("")}function S(c){if(c.slice)return c.slice(0);var d=new Uint8Array(c.byteLength);return d.set(new Uint8Array(c)),d.buffer}function T(){return this.bodyUsed=!1,this._initBody=function(c){this.bodyUsed=this.bodyUsed,this._bodyInit=c,c?typeof c=="string"?this._bodyText=c:n.blob&&Blob.prototype.isPrototypeOf(c)?this._bodyBlob=c:n.formData&&FormData.prototype.isPrototypeOf(c)?this._bodyFormData=c:n.searchParams&&URLSearchParams.prototype.isPrototypeOf(c)?this._bodyText=c.toString():n.arrayBuffer&&n.blob&&i(c)?(this._bodyArrayBuffer=S(c.buffer),this._bodyInit=new Blob([this._bodyArrayBuffer])):n.arrayBuffer&&(ArrayBuffer.prototype.isPrototypeOf(c)||s(c))?this._bodyArrayBuffer=S(c):this._bodyText=c=Object.prototype.toString.call(c):(this._noBody=!0,this._bodyText=""),this.headers.get("content-type")||(typeof c=="string"?this.headers.set("content-type","text/plain;charset=UTF-8"):this._bodyBlob&&this._bodyBlob.type?this.headers.set("content-type",this._bodyBlob.type):n.searchParams&&URLSearchParams.prototype.isPrototypeOf(c)&&this.headers.set("content-type","application/x-www-form-urlencoded;charset=UTF-8"))},n.blob&&(this.blob=function(){var c=b(this);if(c)return c;if(this._bodyBlob)return Promise.resolve(this._bodyBlob);if(this._bodyArrayBuffer)return Promise.resolve(new Blob([this._bodyArrayBuffer]));if(this._bodyFormData)throw new Error("could not read FormData body as blob");return Promise.resolve(new Blob([this._bodyText]))}),this.arrayBuffer=function(){if(this._bodyArrayBuffer){var c=b(this);return c||(ArrayBuffer.isView(this._bodyArrayBuffer)?Promise.resolve(this._bodyArrayBuffer.buffer.slice(this._bodyArrayBuffer.byteOffset,this._bodyArrayBuffer.byteOffset+this._bodyArrayBuffer.byteLength)):Promise.resolve(this._bodyArrayBuffer))}else{if(n.blob)return this.blob().then(p);throw new Error("could not read as ArrayBuffer")}},this.text=function(){var c=b(this);if(c)return c;if(this._bodyBlob)return h(this._bodyBlob);if(this._bodyArrayBuffer)return Promise.resolve(v(this._bodyArrayBuffer));if(this._bodyFormData)throw new Error("could not read FormData body as text");return Promise.resolve(this._bodyText)},n.formData&&(this.formData=function(){return this.text().then(N)}),this.json=function(){return this.text().then(JSON.parse)},this}var _=["CONNECT","DELETE","GET","HEAD","OPTIONS","PATCH","POST","PUT","TRACE"];function O(c){var d=c.toUpperCase();return _.indexOf(d)>-1?d:c}function m(c,d){if(!(this instanceof m))throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');d=d||{};var g=d.body;if(c instanceof m){if(c.bodyUsed)throw new TypeError("Already read");this.url=c.url,this.credentials=c.credentials,d.headers||(this.headers=new u(c.headers)),this.method=c.method,this.mode=c.mode,this.signal=c.signal,!g&&c._bodyInit!=null&&(g=c._bodyInit,c.bodyUsed=!0)}else this.url=String(c);if(this.credentials=d.credentials||this.credentials||"same-origin",(d.headers||!this.headers)&&(this.headers=new u(d.headers)),this.method=O(d.method||this.method||"GET"),this.mode=d.mode||this.mode||null,this.signal=d.signal||this.signal||(function(){if("AbortController"in e){var A=new AbortController;return A.signal}})(),this.referrer=null,(this.method==="GET"||this.method==="HEAD")&&g)throw new TypeError("Body not allowed for GET or HEAD requests");if(this._initBody(g),(this.method==="GET"||this.method==="HEAD")&&(d.cache==="no-store"||d.cache==="no-cache")){var E=/([?&])_=[^&]*/;if(E.test(this.url))this.url=this.url.replace(E,"$1_="+new Date().getTime());else{var I=/\?/;this.url+=(I.test(this.url)?"&":"?")+"_="+new Date().getTime()}}}m.prototype.clone=function(){return new m(this,{body:this._bodyInit})};function N(c){var d=new FormData;return c.trim().split("&").forEach(function(g){if(g){var E=g.split("="),I=E.shift().replace(/\+/g," "),A=E.join("=").replace(/\+/g," ");d.append(decodeURIComponent(I),decodeURIComponent(A))}}),d}function w(c){var d=new u,g=c.replace(/\r?\n[\t ]+/g," ");return g.split("\r").map(function(E){return E.indexOf(`
`)===0?E.substr(1,E.length):E}).forEach(function(E){var I=E.split(":"),A=I.shift().trim();if(A){var X=I.join(":").trim();try{d.append(A,X)}catch(te){console.warn("Response "+te.message)}}}),d}T.call(m.prototype);function C(c,d){if(!(this instanceof C))throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');if(d||(d={}),this.type="default",this.status=d.status===void 0?200:d.status,this.status<200||this.status>599)throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");this.ok=this.status>=200&&this.status<300,this.statusText=d.statusText===void 0?"":""+d.statusText,this.headers=new u(d.headers),this.url=d.url||"",this._initBody(c)}T.call(C.prototype),C.prototype.clone=function(){return new C(this._bodyInit,{status:this.status,statusText:this.statusText,headers:new u(this.headers),url:this.url})},C.error=function(){var c=new C(null,{status:200,statusText:""});return c.ok=!1,c.status=0,c.type="error",c};var B=[301,302,303,307,308];C.redirect=function(c,d){if(B.indexOf(d)===-1)throw new RangeError("Invalid status code");return new C(null,{status:d,headers:{location:c}})},t.DOMException=e.DOMException;try{new t.DOMException}catch{t.DOMException=function(d,g){this.message=d,this.name=g;var E=Error(d);this.stack=E.stack},t.DOMException.prototype=Object.create(Error.prototype),t.DOMException.prototype.constructor=t.DOMException}function x(c,d){return new Promise(function(g,E){var I=new m(c,d);if(I.signal&&I.signal.aborted)return E(new t.DOMException("Aborted","AbortError"));var A=new XMLHttpRequest;function X(){A.abort()}A.onload=function(){var R={statusText:A.statusText,headers:w(A.getAllResponseHeaders()||"")};I.url.indexOf("file://")===0&&(A.status<200||A.status>599)?R.status=200:R.status=A.status,R.url="responseURL"in A?A.responseURL:R.headers.get("X-Request-URL");var G="response"in A?A.response:A.responseText;setTimeout(function(){g(new C(G,R))},0)},A.onerror=function(){setTimeout(function(){E(new TypeError("Network request failed"))},0)},A.ontimeout=function(){setTimeout(function(){E(new TypeError("Network request timed out"))},0)},A.onabort=function(){setTimeout(function(){E(new t.DOMException("Aborted","AbortError"))},0)};function te(R){try{return R===""&&e.location.href?e.location.href:R}catch{return R}}if(A.open(I.method,te(I.url),!0),I.credentials==="include"?A.withCredentials=!0:I.credentials==="omit"&&(A.withCredentials=!1),"responseType"in A&&(n.blob?A.responseType="blob":n.arrayBuffer&&(A.responseType="arraybuffer")),d&&typeof d.headers=="object"&&!(d.headers instanceof u||e.Headers&&d.headers instanceof e.Headers)){var le=[];Object.getOwnPropertyNames(d.headers).forEach(function(R){le.push(o(R)),A.setRequestHeader(R,l(d.headers[R]))}),I.headers.forEach(function(R,G){le.indexOf(G)===-1&&A.setRequestHeader(G,R)})}else I.headers.forEach(function(R,G){A.setRequestHeader(G,R)});I.signal&&(I.signal.addEventListener("abort",X),A.onreadystatechange=function(){A.readyState===4&&I.signal.removeEventListener("abort",X)}),A.send(typeof I._bodyInit>"u"?null:I._bodyInit)})}x.polyfill=!0,e.fetch||(e.fetch=x,e.Headers=u,e.Request=m,e.Response=C),t.Headers=u,t.Request=m,t.Response=C,t.fetch=x,Object.defineProperty(t,"__esModule",{value:!0})}))});var Ze;function Nt(t){Ze=t}function pi(){return Ze!==void 0?Ze:process.env.AX_VERBOSE==="true"||process.argv.includes("--verbose")}function de(t){pi()&&console.log(`  [info]  ${t}`)}function ie(t){console.warn(`  [warn]  ${typeof t=="string"?t:t.message}`)}function hi(t){console.error(`  [error] ${typeof t=="string"?t:t.message}`)}function Ft(t){}function gi(t){throw new Error(typeof t=="string"?t:t.message)}function mi(t,e){}function yi(t){return""}function bi(){}function vi(){}function Ai(){}function wi(){}async function Ei(t,e){return e()}function Ri(){return!1}function xi(){}function Si(){return""}var Ii={info:de,warning:ie,error:hi,debug:Ft,setFailed:gi,setOutput:mi,getInput:yi,exportVariable:bi,addPath:vi,startGroup:Ai,endGroup:wi,group:Ei,isDebug:Ri,saveState:xi,getState:Si};try{let t=require("module"),e=t._load;t._load=function(n,i,r){return n==="@actions/core"?Ii:e.call(this,n,i,r)}}catch{}var K=D(require("fs")),U=D(require("path"));var k={DEFAULT_BATCH_SIZE:20,DEFAULT_TIMEOUT_MS:6e5,MAX_RETRIES:3,BASE_DELAY_MS:1e3,TEMPERATURE:.1},me={LLM_PROVIDER:"gemini",OUTPUT_MODE:"checks",OLLAMA_URL:"https://ollama.com"};var ue={model:100,apiKey:500,url:2048,filename:255};function Dt(t){let e=t.trim();if(e.length>ue.url)throw new Error(`URL exceeds maximum length of ${ue.url} characters`);let n;try{n=new URL(e)}catch{throw new Error(`Invalid URL: '${e}' is not a valid URL`)}if(n.protocol!=="http:"&&n.protocol!=="https:")throw new Error(`Invalid URL scheme: '${n.protocol}'. Only http: and https: are allowed.`);let i=n.hostname.toLowerCase();if(i==="localhost"||i==="127.0.0.1"||i==="::1"||i==="0.0.0.0")return e;if(Ci(i))throw new Error(`URL hostname '${i}' resolves to a private/internal IP address. Access to internal networks is not allowed for security reasons.`);return e}function Ci(t){let e=/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/,n=t.match(e);if(n){let i=parseInt(n[1],10),r=parseInt(n[2],10),s=parseInt(n[3],10),o=parseInt(n[4],10);if(i>255||r>255||s>255||o>255)return!1;if(i===10||i===172&&r>=16&&r<=31||i===192&&r===168||i===169&&r===254)return!0}return!!(t.startsWith("fc")||t.startsWith("fd")||t.startsWith("fe80::"))}function Ut(t,e=20){if(!t)return"";if(t.length>ue.apiKey)throw new Error(`API key exceeds maximum length of ${ue.apiKey} characters`);let n=t.trim();if(n&&n.length<e)throw new Error(`API key appears to be invalid. Expected at least ${e} characters, got ${n.length}.`);if(/[\x00-\x1F\x7F]/.test(n))throw new Error("API key contains invalid control characters");return n}function Bt(t){if(!t)return"";let e=t.trim();if(e.length>ue.model)throw new Error(`Model name exceeds maximum length of ${ue.model} characters`);if(!/^[a-zA-Z0-9._:/-]+$/.test(e))throw new Error(`Invalid model name: '${e}'. Only alphanumeric characters, dots, dashes, underscores, colons, and forward slashes are allowed.`);return e}var P={CONFIG_FILE:"AX_CONFIG_FILE",REPO_PATH:"AX_REPO_PATH",INCLUDE_PATHS:"AX_INCLUDE_PATHS",EXCLUDE_PATHS:"AX_EXCLUDE_PATHS",PROVIDER:"AX_LLM_PROVIDER",API_KEY:"AX_API_KEY",MODEL:"AX_MODEL",OLLAMA_URL:"AX_OLLAMA_URL",BATCH_SIZE:"AX_BATCH_SIZE",MAX_FILES:"AX_MAX_FILES",WCAG_LEVELS:"AX_WCAG_LEVELS",REPORT_FORMAT:"AX_REPORT_FORMAT",OUTPUT_FILE:"AX_OUTPUT_FILE",SKIP_SECRET_SCAN:"AX_SKIP_SECRET_SCAN",VERBOSE:"AX_VERBOSE",APPLY_FIXES:"AX_APPLY_FIXES",CREATE_PR:"AX_CREATE_PR",PR_BASE:"AX_PR_BASE",PR_BRANCH:"AX_PR_BRANCH"},Li=["ax-review.json",".ax-review.json"],Ti=new Set(["include","exclude","format"]),_i=new Set(["skip-secret-scan","verbose","apply-fixes","create-pr","help"]);function $i(t){let e={},n=0;for(;n<t.length;){let i=t[n];if(i.startsWith("--")){let r=i.indexOf("="),s,o;if(r!==-1?(s=i.slice(2,r),o=i.slice(r+1)):(s=i.slice(2),o=void 0),_i.has(s)){if(o!==void 0)e[s]=o,n++;else{n++;let a=t[n];a==="true"||a==="false"?(e[s]=a,n++):e[s]="true"}continue}let l=[];for(o!==void 0&&l.push(o),n++;n<t.length&&!t[n].startsWith("--");)l.push(t[n]),n++;if(Ti.has(s)){let a=e[s],u=Array.isArray(a)?a:typeof a=="string"?[a]:[];l.length===0?e[s]=u.length>0?u:"true":e[s]=[...u,...l]}else l.length===0?e[s]="true":(l.length>1&&console.warn(`[config] \u26A0\uFE0F  Flag --${s} expects a single value; ignoring extra argument(s): ${l.slice(1).join(" ")}`),e[s]=l[0])}else n++}return e}function F(t,e){let n=t[e];if(typeof n=="string")return n;if(Array.isArray(n)&&n.length>0)return n[n.length-1]}function jt(t,e){let n=t[e];if(Array.isArray(n))return n;if(typeof n=="string")return[n]}function Ae(t){return t.split(/[\n,]+/).map(e=>e.trim()).filter(Boolean)}function Oi(t,e){let n,i=!1;if(t){if(n=U.resolve(t),!K.existsSync(n))throw new Error(`Config file not found: ${n}`)}else for(let s of Li){let o=U.join(e,s);if(K.existsSync(o)){n=o,i=!0;break}}if(!n)return;let r;try{let s=K.readFileSync(n,"utf-8");r=JSON.parse(s)}catch(s){throw new Error(`Failed to parse config file "${n}": ${s instanceof Error?s.message:String(s)}`)}if(typeof r!="object"||r===null||Array.isArray(r))throw new Error(`Config file "${n}" must contain a JSON object.`);return{filePath:n,dir:U.dirname(n),isAutoDiscovered:i,data:r}}function _e(t,e,n){if(t)for(let i of e){if(!Object.prototype.hasOwnProperty.call(t,i))continue;let r=n(t[i]);if(r!==void 0)return r}}function be(t,...e){return _e(t,e,n=>typeof n=="string"&&n.trim()!==""?n.trim():void 0)}function Le(t,...e){return _e(t,e,n=>{if(Array.isArray(n)){let i=n.map(r=>String(r).trim()).filter(Boolean);return i.length>0?i:void 0}if(typeof n=="string"){let i=Ae(n);return i.length>0?i:void 0}})}function Gt(t,...e){return _e(t,e,n=>{if(typeof n=="number"&&Number.isFinite(n))return String(n);if(typeof n=="string"&&n.trim()!=="")return n.trim()})}function Kt(t,...e){return _e(t,e,n=>{if(typeof n=="boolean")return String(n);if(typeof n=="string"&&n.trim()!=="")return n.trim()})}function Te(t,e){let n=U.relative(e,t);return n===""||!n.startsWith("..")&&!U.isAbsolute(n)}function ki(t){switch(t){case"gemini":return process.env.GEMINI_API_KEY;case"openrouter":return process.env.OPENROUTER_API_KEY;case"ollama":return process.env.OLLAMA_API_KEY;case"litellm":return process.env.LITELLM_API_KEY}}function qt(t=process.argv.slice(2)){let e=$i(t),n=F(e,"config")??process.env[P.CONFIG_FILE],i=F(e,"repo")??process.env[P.REPO_PATH],r=i?U.resolve(i):process.cwd(),s=Oi(n,r),o=s?.data,l=F(e,"repo")??process.env[P.REPO_PATH],a=be(o,"repo","repoPath"),u=process.cwd();if(l)u=U.resolve(l);else if(a&&s){let j=U.resolve(s.dir,a);if(s.isAutoDiscovered&&!Te(j,s.dir))throw new Error(`Auto-discovered config "${s.filePath}" cannot set "repo" outside its directory. Pass --repo or --config explicitly.`);u=j}if(!K.existsSync(u)||!K.statSync(u).isDirectory())throw new Error(`Repository path does not exist or is not a directory: ${u}`);let b=jt(e,"include"),f=process.env[P.INCLUDE_PATHS],h=(b??(f!==void 0?Ae(f):void 0)??Le(o,"include","includePaths")??[]).map(j=>j.trim()).filter(Boolean),v=jt(e,"exclude"),S=process.env[P.EXCLUDE_PATHS],_=(v??(S!==void 0?Ae(S):void 0)??Le(o,"exclude","excludePaths")??[]).map(j=>j.trim()).filter(Boolean),O=ye(s,"provider","--provider, AX_LLM_PROVIDER, or --config explicitly to override","provider","llmProvider"),m=F(e,"provider")??process.env[P.PROVIDER]??O??me.LLM_PROVIDER,N=Mi(m);be(o,"apiKey")&&!s?.isAutoDiscovered&&console.warn('[config] \u26A0\uFE0F "apiKey" found in config file. Prefer AX_API_KEY env var or --api-key so secrets are not committed to Git.');let C=ye(s,"apiKey","--api-key, AX_API_KEY, or --config explicitly","apiKey"),B=F(e,"api-key")??process.env[P.API_KEY]??ki(N)??C??"",x=Ut(B,N==="gemini"?20:10)||void 0,c=F(e,"model")??process.env[P.MODEL]??be(o,"model")??"",d=Bt(c)||void 0,g=ye(s,"ollamaUrl","--ollama-url or --config explicitly to override","ollamaUrl"),E=F(e,"ollama-url")??process.env[P.OLLAMA_URL]??g??me.OLLAMA_URL,I=Dt(E),A=F(e,"batch-size")??process.env[P.BATCH_SIZE]??Gt(o,"batchSize")??String(k.DEFAULT_BATCH_SIZE),X=Ni("batch-size",A,k.DEFAULT_BATCH_SIZE),te=F(e,"max-files")??process.env[P.MAX_FILES]??Gt(o,"maxFiles")??"0",le=Fi("max-files",te,0),R=Le(o,"wcagLevels")?.join(","),G=F(e,"wcag-levels")??process.env[P.WCAG_LEVELS]??R??"A,AA,AAA",xt=Di(G),zn=Array.isArray(e.format)?e.format:typeof e.format=="string"?[e.format]:void 0,St=process.env[P.REPORT_FORMAT],Xn=zn??(St!==void 0?Ae(St):void 0)??Le(o,"format","reportFormat","formats","reportFormats")??["md"],ce=Pi(Xn),It=F(e,"output")??process.env[P.OUTPUT_FILE],Ct=be(o,"output","outputFile"),Je=`a11y-report.${ce.length===1?ce[0]:"md"}`,ne=U.resolve(Je);if(It)ne=Wt(It,process.cwd(),Je);else if(Ct&&s){let j=Wt(Ct,s.dir,Je);if(s.isAutoDiscovered&&!Te(j,s.dir))throw new Error(`Auto-discovered config "${s.filePath}" cannot set "output" outside its directory. Pass --output or --config explicitly.`);ne=j}if(ce.length===1&&/\.(md|json|html)$/i.test(ne)){let j=`.${ce[0]}`;if(!ne.toLowerCase().endsWith(j)){let Pt=ne.replace(/\.(md|json|html)$/i,j);console.warn(`[config] \u26A0\uFE0F  Output extension does not match --format ${ce[0]}; writing to "${Pt}".`),ne=Pt}}let Yn=et(s,"skipSecretScan","--skip-secret-scan or --config explicitly to disable"),Vn=F(e,"skip-secret-scan")??process.env[P.SKIP_SECRET_SCAN]??Yn??"false",Jn=ve(Vn),Lt=F(e,"verbose")??process.env[P.VERBOSE]??Kt(o,"verbose")??"false",Zn=ve(Lt)||Lt==="",Qn=et(s,"applyFixes","--apply-fixes or --config explicitly"),ei=et(s,"createPr","--create-pr or --config explicitly"),ti=ye(s,"prBase","--pr-base or --config explicitly","prBase"),ni=ye(s,"prBranch","--pr-branch or --config explicitly","prBranch"),ii=F(e,"create-pr")??process.env[P.CREATE_PR]??ei??"false",Tt=ve(ii),ri=F(e,"apply-fixes")??process.env[P.APPLY_FIXES]??Qn??"false",si=Tt||ve(ri),_t=F(e,"pr-base")??process.env[P.PR_BASE]??(s?.isAutoDiscovered?void 0:ti),$t=_t!==void 0?Ht(_t,"pr-base"):void 0,Ot=F(e,"pr-branch")??process.env[P.PR_BRANCH]??(s?.isAutoDiscovered?void 0:ni),kt=Ot!==void 0?Ht(Ot,"pr-branch"):void 0;return Bi(N,x,I),{repoPath:u,includePaths:h,excludePaths:_,llmProvider:N,...x!==void 0?{apiKey:x}:{},...d!==void 0?{model:d}:{},ollamaUrl:I,batchSize:X,maxFiles:le,wcagLevels:xt,reportFormats:ce,outputFile:ne,skipSecretScan:Jn,verbose:Zn,applyFixes:si,createPr:Tt,...$t!==void 0?{prBase:$t}:{},...kt!==void 0?{prBranch:kt}:{},...s?{configFile:s.filePath}:{}}}function ve(t){let e=t.trim().toLowerCase();return e==="true"||e==="1"||e==="yes"}function ye(t,e,n,...i){let r=be(t?.data,...i);if(r&&t?.isAutoDiscovered){console.warn(`[config] \u26A0\uFE0F Ignoring "${e}" in auto-discovered "${t.filePath}". Pass ${n}.`);return}return r}function et(t,e,n){let i=Kt(t?.data,e);if(i!==void 0&&ve(i)&&t?.isAutoDiscovered){console.warn(`[config] \u26A0\uFE0F Ignoring "${e}" in auto-discovered "${t.filePath}". Pass ${n}.`);return}return i}function Wt(t,e,n){let i=U.resolve(e,t);return t.endsWith("/")||t.endsWith("\\")||K.existsSync(i)&&K.statSync(i).isDirectory()?U.join(i,n):i}function Pi(t){let e=t.flatMap(r=>Ae(r)),n=[],i=r=>{n.includes(r)||n.push(r)};for(let r of e){let s=r.toLowerCase().trim();if(s==="md"||s==="markdown")i("md");else if(s==="json"||s==="html")i(s);else if(s==="all")i("md"),i("json"),i("html");else throw new Error(`Invalid --format "${r}". Must be one or more of: md, json, html, or all`)}return n.length===0?["md"]:n}function Mi(t){let e=t.toLowerCase().trim();if(e==="gemini"||e==="ollama"||e==="openrouter"||e==="litellm")return e;throw new Error(`Invalid --provider "${t}". Must be one of: gemini, ollama, openrouter, litellm`)}function Ni(t,e,n){let i=parseInt(e,10);return isNaN(i)||i<=0?(console.warn(`[config] Invalid value for --${t}: "${e}". Using default ${n}.`),n):i}function Fi(t,e,n){let i=parseInt(e,10);return isNaN(i)||i<0?(console.warn(`[config] Invalid value for --${t}: "${e}". Using default ${n}.`),n):i}function Di(t){let e=["A","AA","AAA"],n=t.split(",").map(i=>i.trim().toUpperCase()).filter(i=>e.includes(i));return n.length===0?(console.warn("[config] No valid WCAG levels found. Defaulting to A, AA, AAA."),["A","AA","AAA"]):n}function Ui(t){return t.replace(/\/+$/,"").toLowerCase()===me.OLLAMA_URL.toLowerCase()}function Bi(t,e,n=me.OLLAMA_URL){if(t==="gemini"&&!e)throw new Error(`API key required for Gemini. Set --api-key or the AX_API_KEY / GEMINI_API_KEY env var.
Get a key at https://aistudio.google.com/apikey`);if(t==="openrouter"&&!e)throw new Error(`API key required for OpenRouter. Set --api-key or AX_API_KEY / OPENROUTER_API_KEY env var.
Get a key at https://openrouter.ai/keys`);if(t==="litellm"&&!e)throw new Error("API key required for LiteLLM. Set --api-key or AX_API_KEY / LITELLM_API_KEY env var.");if(t==="ollama"&&!e&&Ui(n))throw new Error(`API key required for Ollama Cloud. Set --api-key or AX_API_KEY / OLLAMA_API_KEY env var,
or pass a self-hosted --ollama-url (e.g. http://localhost:11434).
Get a cloud key at https://ollama.com/settings/keys`)}function Ht(t,e){let n=t.trim();if(n.length===0||n.startsWith("-")||n.endsWith("/")||n.endsWith(".lock")||n.includes("..")||n.includes("@{")||/[\x00-\x20\x7f~^:?*\[\\]/.test(n))throw new Error(`Invalid Git branch name for --${e}: "${t}"`);return n}function zt(){console.log(`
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
`.trim())}var fe=D(require("fs")),W=D(require("path"));var ji=["html","htm","xhtml","jsx","tsx","vue","svelte","astro","erb","ejs","hbs","mustache","pug","php","blade.php","cshtml","vbhtml","jsp","jspx","twig","liquid","css","scss","sass","less","styl","md","mdx"],Gi=["js","ts","mjs","cjs","py","rb","java"],Wi=new Set(ji),Hi=new Set(Gi);var Yt=[/node_modules\//,/\.min\.(js|css)$/,/\.d\.ts$/,/package(-lock)?\.json$/,/yarn\.lock$/,/\.snap$/,/__snapshots__\//,/\.svg$/,/\.svgz$/,/__tests__\//,/\.test\.(js|ts|jsx|tsx|py|rb)$/,/\.spec\.(js|ts|jsx|tsx|py|rb)$/,/test\.(js|ts|jsx|tsx|py|rb)$/,/spec\.(js|ts|jsx|tsx|py|rb)$/,/\.env(\.|$)/,/\.xml$/,/\.xsl$/,/\.xslt$/,/tsconfig/,/\.config\.(js|ts|json|mjs|cjs)$/,/config\.(js|ts|json)$/,/babel\.config\.(js|ts|json)$/,/webpack\.config\.(js|ts)$/,/vite\.config\.(js|ts)$/,/rollup\.config\.(js|ts)$/,/jest\.config\.(js|ts)$/,/vitest\.config\.(js|ts)$/,/eslint/i,/prettier/i,/playwright\.config\.(js|ts)$/,/cypress\.config\.(js|ts)$/,/\.generated\./,/__generated__\//,/dist\//,/build\//,/\.next\//,/\.map$/,/coverage\//,/migrations?\//,/types\//,/@types\//,/api\//,/server\//,/backend\//,/\.github$/,/\.gitlab-ci\.yml$/,/\.travis\.yml$/,/Jenkinsfile$/,/docs\/config\//],Ki=[/<[A-Z][a-zA-Z]*[\s>]/,/<[a-z][a-z0-9]*[\s>\/>]/i,/className\s*[=:>\{]/i,/class\s*=\s*["'`{]/i,/style\s*=\s*[{"]/i,/jsx\s*[=:>\{]/i,/html\s*[`'"]/,/ReactDOM/i,/createRoot\s*\(/i,/@Component\s*\(/i,/template\s*:\s*[<{/"`]/i,/render\s*\(\s*\)\s*\{[\s\S]*return\s*\(/i,/\{\%\s*.+?\s*\%\}/,/\{\{.+?\}\}/,/<\?.*?\?>/,/<%\s*.+?\s*%>/,/@php/i,/@if\s*\(/i,/v-if|v-for|v-bind|v-on/i,/ng-if|ng-for|ng-bind|ng-click/i,/svelte:head|svelte:window/i];function tt(t){let e=t.split(".");if(e.length<2)return"";let n=e[e.length-1];return n?n.toLowerCase():""}function Xt(t){let e=t.split(`
`).filter(n=>n.startsWith("+")&&!n.startsWith("+++")).join(`
`);return Ki.some(n=>n.test(e))}function qi(t){if(!t.patch||t.patch.trim()==="")return!1;let e=t.filename,n=tt(e);return Wi.has(n)?!0:(Hi.has(n),Xt(t.patch))}function zi(t){return!t.patch||t.patch.trim()===""?!0:Yt.some(e=>e.test(t.filename))}function Vt(t){return Yt.some(e=>e.test(t))}function Jt(t){return t.filter(e=>zi(e)?!1:qi(e))}var Xi=new Set(["md","yml","yaml"]);function nt(t){let e=t.match(/\{([^}]+)\}/);if(!e)return[t];let n=t.slice(0,e.index),i=t.slice(e.index+e[0].length);return e[1].split(",").flatMap(r=>nt(n+r+i))}function Yi(t,e){let n=new RegExp(`\\.${e}$`,"i");return t.flatMap(i=>nt(i.trim())).some(i=>n.test(i))}var Vi=new Set(["node_modules",".git",".svn",".hg","dist","build",".next",".nuxt","coverage","__pycache__",".cache",".parcel-cache","vendor"]);function Qt(t,e){let n=e.replace(/\\/g,"/"),i=t.trim().replace(/\\/g,"/").replace(/^(\.\/)+/,"").replace(/^\/+/,"");if(!i)return!1;let r=nt(i);if(r.length>1||r[0]!==i)return r.some(u=>Qt(u,n));let s=/[*?]/.test(i);if(!s&&i.endsWith("/")){let u=i.slice(0,-1);return u.length>0&&n.startsWith(`${u}/`)}if(!s)return n===i||n.startsWith(`${i}/`)?!0:i.includes("/")?!1:W.basename(n)===i||n.includes(`/${i}/`);let o="",l=0;for(;l<i.length;){let u=i[l];u==="*"&&i[l+1]==="*"?(o+=".*",l+=2,i[l]==="/"&&l++):u==="*"?(o+="[^/]*",l++):u==="?"?(o+="[^/]",l++):(o+=u.replace(/[.+^${}()|[\]\\]/g,"\\$&"),l++)}let a=new RegExp(`^${o}$`);return!i.includes("/")&&!i.includes("**")?a.test(W.basename(n)):a.test(n)}function Zt(t,e){return t.some(n=>Qt(n,e))}function en(t,e,n){let i;try{i=fe.readdirSync(t,{withFileTypes:!0})}catch{return}for(let r of i)if(r.isDirectory()){if(Vi.has(r.name))continue;en(W.join(t,r.name),e,n)}else r.isFile()&&n.push(W.join(t,r.name))}function tn(t){let{repoPath:e,includePaths:n,excludePaths:i,maxFiles:r,verbose:s,ignoreFiles:o=[]}=t,l=new Set(o.map(x=>(W.isAbsolute(x)?W.relative(e,x):x).replace(/\\/g,"/").replace(/^\.\//,"")).filter(x=>x&&!x.startsWith(".."))),a=[];en(e,e,a);let u=a.map(x=>({abs:x,rel:W.relative(e,x).replace(/\\/g,"/")})).filter(x=>!l.has(x.rel)),b=u.length;s&&console.log(`[collector] Discovered ${b} files under ${e}`);let f=u,p=n.length>0?f.filter(x=>Zt(n,x.rel)):f,h=f.length-p.length,v=0,S=p.filter(x=>{let c=i.length>0&&Zt(i,x.rel);return c&&v++,!c}),T=0,_=0,O=S.filter(x=>{if(Vt(x.rel))return T++,!1;let c=tt(x.rel);return c&&Xi.has(c)&&!Yi(n,c)?(_++,!1):!0});_>0&&console.log(`Skipped ${_} default doc/config file(s) (.md, .yml, .yaml) \u2014 pass --include "*.md" to include`);let m=0,N=[];for(let{abs:x,rel:c}of O)try{if(fe.statSync(x).size>2*1024*1024){s&&console.log(`[collector] Skipping large file: ${c}`),m++;continue}let g=fe.readFileSync(x,"utf-8"),E=g===""?[]:g.replace(/\r?\n$/,"").split(/\r?\n/),I=E.map(A=>`+${A}`).join(`
`);N.push({filename:c,patch:I,status:"added",additions:E.length,deletions:0})}catch{m++}let w=Jt(N),C=_+(N.length-w.length);s&&console.log(`[collector] ${w.length} web files after filtering (unmatched-include: ${h}, excluded: ${v}, skip-pattern: ${T}, non-web: ${C}, other: ${m})`);let B=r>0?w.slice(0,r):w;return r>0&&w.length>r&&(m+=w.length-B.length,console.warn(`[collector] Found ${w.length} files but --max-files=${r}. Analyzing first ${r}. Increase --max-files to analyze more.`)),{files:B,totalDiscovered:b,skippedByInclude:h,skippedByPattern:T,skippedByType:C,skippedByExclude:v,skippedOther:m}}var it=require("child_process"),q=D(require("fs")),$e=D(require("path"));async function nn(t,e=!1){if(!await Ji())return ie("Gitleaks not found - skipping secret detection. Install gitleaks for enhanced security."),{files:t,secretsFound:0,skipped:!1};let i=q.mkdtempSync($e.join(process.cwd(),"gitleaks-scan-")),r=$e.join(i,"diffs.txt");try{let s=t.map(a=>`=== ${a.filename} ===
${a.patch}`).join(`

`);q.writeFileSync(r,s);let o=await Zi(r,i);if(o.error)return ie(`Gitleaks scan failed: ${o.error}`),e?(ie("Skipping analysis due to gitleaks failure and skip-on-failure setting."),{files:[],secretsFound:0,skipped:!0}):{files:t,secretsFound:0,skipped:!1};let l=Qi(t,o.findings);return de(`Gitleaks found ${o.findings.length} potential secrets - redacted from analysis`),{files:l,secretsFound:o.findings.length,skipped:!1}}finally{try{q.rmSync(i,{recursive:!0,force:!0})}catch{}}}async function Ji(){return new Promise(t=>{(0,it.execFile)("gitleaks",["version"],e=>{t(!e)})})}async function Zi(t,e){let n=$e.join(e,"report.json");return new Promise(i=>{let r=["detect",`--source=${t}`,"--report-format=json",`--report-path=${n}`,"--no-git","--exit-code=0"];(0,it.execFile)("gitleaks",r,{maxBuffer:1024*1024*10},s=>{try{if(q.existsSync(n)){let o=q.readFileSync(n,"utf-8"),l=JSON.parse(o);i({findings:l})}else i({findings:[]})}catch(o){let l=o instanceof Error?o.message:"Unknown parse error";ie(`Failed to parse gitleaks report: ${l}`),i({findings:[],error:l})}})})}function Qi(t,e){return e.length===0?t:t.map(n=>{let i=n.patch;for(let r of e)if(r.File===n.filename&&r.Secret){let s=er(r.Secret),o=new RegExp(s,"g");i=i.replace(o,"[REDACTED]")}return{...n,patch:i}})}function er(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function rn(t,e=k.DEFAULT_BATCH_SIZE,n=0){let i=n>0?t.slice(0,n):t,r=[];for(let s=0;s<i.length;s+=e)r.push(i.slice(s,s+e));return de(`Created ${r.length} batches of up to ${e} files each`),r}function rt(t){let e=t.replace(/\.\./g,"");return e=e.replace(/[\x00-\x1f\x7f]/g,""),e=e.replace(/[^a-zA-Z0-9._\/\\-]/g,""),e}var tr=[/---\s*END\s+OF\s+(DIFF|CODE|FILE|PROMPT)\s*---/i,/ignore\s+(all\s+)?previous\s+instructions?/i,/system\s*:\s*$/im,/assistant\s*:\s*$/im,/\[SYSTEM\]/i,/\[ASSISTANT\]/i,/forget\s+(all\s+)?(previous\s+)?instructions?/i,/disregard\s+(all\s+)?(previous\s+)?instructions?/i,/you\s+are\s+now\s+a?\s*(different|new|malicious)/i,/act\s+as\s+(if|though)\s+you\s+are/i];function sn(t){let e=[];for(let n of tr)n.test(t)&&e.push(`Suspicious pattern detected: ${n.source} `);return e}function on(){return`You are a WCAG 2.2 AA accessibility expert performing a full source-code accessibility audit.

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
}`}function pe(t){return t.replace(/[\x00-\x08\x0b-\x1f\x7f]/g,"").replace(/\[(END CONTENT|CONTENT|FILE|LINES)\]/gi,"[$1_TEXT]")}function nr(t){let e=rt(t.filename),n=t.patch.split(`
`).map(r=>r.startsWith("+")?r.slice(1):r),i=n.map((r,s)=>`[${s+1}] ${pe(r)}`);return`[FILE] ${e}
[LINES] ${n.length}
[CONTENT]
${i.join(`
`)}
[END CONTENT]`}function an(t,e){let n=e.map(u=>u.patch).join(`
`);sn(n).length>0&&console.warn("[security] Potential prompt injection detected in file content.");let s=`## Repository Context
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

`,o=e.map(nr).join(`

`),a=`

## Valid Reportable Lines
You may ONLY report issues on these exact line numbers.

${e.map(u=>{let b=u.patch.split(`
`).length,f=Array.from({length:b},(p,h)=>h+1);return`- ${rt(u.filename)}: valid lines are [${f.join(", ")}]`}).join(`
`)}

## Reminders
1. Provide EXACT code fixes, not prose instructions.
2. Use [N] position markers for line numbers.
3. Include confidence level for each finding.
4. Describe the impact on users with disabilities.
5. Scan every component and section in every file before writing findings.
`;return`${s}${o}${a}`}function Y(t,e){t&&console.log(`[orchestrator] ${e}`)}function ln(t){console.warn(`[orchestrator] \u26A0\uFE0F  ${t}`)}async function cn(t,e,n){let{verbose:i,repoPath:r,batchSize:s,skipSecretScan:o}=n,{files:l}=t;if(l.length===0)return Y(i,"No files to analyze."),{issues:[],failedBatches:[],totalBatches:0,successfulBatches:0};Y(i,`Starting audit of ${l.length} files.`);let a=l;if(o)Y(i,"Secret scan skipped (--skip-secret-scan).");else{Y(i,"Scanning for secrets (Gitleaks)\u2026");let{files:h,secretsFound:v,skipped:S}=await nn(l,!0);if(S)return ln("Secret scan failed. Skipping analysis to prevent potential secret exposure."),{issues:[],failedBatches:[],totalBatches:0,successfulBatches:0};v>0&&Y(i,`Redacted ${v} potential secret(s) from files.`),a=h}let u=rn(a,s);Y(i,`Created ${u.length} batch(es) of up to ${s} files each.`);let b=on(),f=[],p=[];for(let h=0;h<u.length;h++){let v=u[h];if(!v)continue;Y(i,`Processing batch ${h+1}/${u.length} (${v.length} files)...`);let S=an(r,v);try{let T=await e.analyze(b,S);f.push(...T.issues),Y(i,`Batch ${h+1}: found ${T.issues.length} issue(s).`)}catch(T){let _=T instanceof Error?T.message:String(T);ln(`Batch ${h+1} failed: ${_}`),p.push({batchIndex:h,files:v.map(O=>O.filename),error:_})}}return{issues:f,failedBatches:p,totalBatches:u.length,successfulBatches:u.length-p.length}}var H=D(require("fs")),dn=D(require("path"));function ir(){return`You are a WCAG 2.2 accessibility engineer generating EXACT, minimal code edits to fix previously reported accessibility issues.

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
}`}function rr(t,e,n){let i=t.replace(/[\r\n\x00-\x1f\x7f]/g,""),r=e.split(`
`).map((o,l)=>`[${l+1}] ${pe(o)}`).join(`
`),s=n.map((o,l)=>{let a=o.line!==null&&o.line!==void 0?`line ${o.line}`:"file-level",u=pe(String(o.title??"")),b=pe(String(o.description??"")).replace(/\r?\n/g," "),f=pe(String(o.suggestion??"")).replace(/\r?\n/g," ");return[`${l+1}. [${o.severity} | WCAG ${o.wcag_criterion} (${o.wcag_level})] (${a}) ${u}`,`   Description: ${b}`,`   Suggested approach: ${f}`].join(`
`)}).join(`

`);return`## Target File: ${i}

[FILE] ${i}
[CONTENT]
${r}
[END CONTENT]

## Reported Findings to Fix

${s}

Generate exact search-and-replace edits for the findings above. Keep "description" verbatim to the file content.`}function sr(t,e){if(e.length===0)return{status:"missing"};let n=t.indexOf(e);return n===-1?{status:"missing"}:t.indexOf(e,n+1)!==-1?{status:"ambiguous"}:{status:"unique",index:n}}function or(t,e){let n=Math.max(t.length*4+500,4e3);if(e.length>n)return`replacement exceeds safe size limit (${e.length} chars)`;let i=t.toLowerCase(),r=e.toLowerCase();if(/<script\b/.test(r)&&!/<script\b/.test(i))return"edit unexpectedly introduces a <script> tag";if(/javascript\s*:/.test(r)&&!/javascript\s*:/.test(i))return"edit unexpectedly introduces a javascript: URI"}async function un(t,e,n,i){let r=[],s=[],o=[],l=[],a=(f,p,h)=>{o.push({file:f,title:p,reason:h})};if(t.length===0)return{modifiedFiles:r,appliedFixes:s,skippedFixes:o,failedFiles:l};let u=H.realpathSync(n.repoPath),b=new Map;for(let f of t){let p=b.get(f.file)??[];p.push(f),b.set(f.file,p)}for(let[f,p]of b){let h=f.replace(/\\/g,"/").replace(/^\.\//,"");if(i&&!i.has(f)&&!i.has(h)){a(f,`${p.length} finding(s)`,"file was not part of audited collection");continue}let v=dn.resolve(n.repoPath,f);if(!H.existsSync(v)){a(f,`${p.length} finding(s)`,"file not found on disk");continue}try{if(H.lstatSync(v).isSymbolicLink()){a(f,`${p.length} finding(s)`,"refusing to modify symlink");continue}}catch{a(f,`${p.length} finding(s)`,"unable to stat file");continue}let S;try{S=H.realpathSync(v)}catch{a(f,`${p.length} finding(s)`,"unable to resolve file path");continue}if(!Te(S,u)){a(f,`${p.length} finding(s)`,"path escapes repository root");continue}let T=H.readFileSync(S,"utf-8"),_=T.includes(`\r
`),O=T.replace(/\r\n/g,`
`),m;try{n.verbose&&console.log(`[fixer] Generating fixes for ${f} (${p.length} finding(s))...`),m=await e.analyze(ir(),rr(f,O,p))}catch(w){let C=w instanceof Error?w.message:String(w);console.warn(`[fixer] \u26A0\uFE0F  Failed to generate fixes for ${f}: ${C}`),l.push({file:f,error:C});continue}let N=!1;for(let w of m.issues){if(typeof w.description!="string"||typeof w.suggestion!="string"){a(f,w.title||"Unnamed edit","malformed edit fields");continue}let C=w.description.replace(/\r\n/g,`
`),B=w.suggestion.replace(/\r\n/g,`
`);if(!C||C===B){a(f,w.title||"Unnamed edit","empty or no-op edit");continue}let x=or(C,B);if(x){a(f,w.title||"Unnamed edit",x);continue}let c=sr(O,C);if(c.status!=="unique"){a(f,w.title||"Unnamed edit",c.status==="missing"?"target snippet not found verbatim in file":"ambiguous target snippet (multiple matches in file)");continue}O=O.slice(0,c.index)+B+O.slice(c.index+C.length),N=!0,s.push({file:f,line:w.line,title:w.title,wcag_criterion:w.wcag_criterion,severity:w.severity})}if(N){let w=_?O.replace(/\n/g,`\r
`):O;H.writeFileSync(S,w,"utf-8"),r.push(f)}}return{modifiedFiles:r,appliedFixes:s,skippedFixes:o,failedFiles:l}}var fn=require("child_process"),he=D(require("fs")),pn=D(require("os")),ot=D(require("path"));function at(t){if(t&&typeof t=="object"){let e=t,n=e.stderr?String(e.stderr).trim():"";if(n)return n;let i=e.stdout?String(e.stdout).trim():"";if(i)return i;if(e.message)return e.message}return String(t)}function $(t,e,n){return(0,fn.execFileSync)(t,e,{cwd:n,encoding:"utf-8",timeout:6e4,env:{...process.env,GIT_TERMINAL_PROMPT:"0"},stdio:["ignore","pipe","pipe"]}).trim()}function ar(t){let e=t.trim();if(!e||e.startsWith("/")||e.startsWith(".")||e.startsWith("file://")||/^[a-zA-Z]:[\\/]/.test(e))return;let n,i,r=e.match(/^(?:[^@/\s]+@)?([a-zA-Z0-9.-]+):([^/\\].*)$/);if(r&&!e.includes("://"))n=r[1],i=r[2];else try{let a=new URL(e);(a.protocol==="http:"||a.protocol==="https:"||a.protocol==="ssh:")&&(n=a.hostname,i=a.pathname.replace(/^\/+/,""))}catch{return}if(!n||!i)return;let o=i.replace(/\.git$/i,"").replace(/\/+$/,"").split("/").filter(Boolean);if(o.length!==2)return;let l=`${o[0]}/${o[1]}`;return n.includes(".")?n.toLowerCase()==="github.com"?l:`${n}/${l}`:l}function lr(t=new Date){let e=i=>String(i).padStart(2,"0");return`ax-review/a11y-fixes-${[t.getUTCFullYear(),e(t.getUTCMonth()+1),e(t.getUTCDate()),"-",e(t.getUTCHours()),e(t.getUTCMinutes()),e(t.getUTCSeconds())].join("")}`}function st(t){return String(t||"").replace(/[\r\n]+/g," ").replace(/@([a-zA-Z0-9_-]+)/g,"@\u200B$1").replace(/\b(fix(?:es|ed)?|close[sd]?|resolve[sd]?)\s+#(\d+)/gi,"$1 #\u200B$2")}function cr(t,e){let i=["## Automated Accessibility Fixes (Draft)","",`Generated locally by **ax-review** using \`${e.model?`${e.provider} (${e.model})`:e.provider}\`.`,"","### Summary",`- **Files modified:** ${t.modifiedFiles.length}`,`- **Fixes applied:** ${t.appliedFixes.length}`,`- **Fixes skipped (needs manual review):** ${t.skippedFixes.length}`,"","### Applied Fixes",""];for(let o of t.appliedFixes){let l=o.line!==null&&o.line!==void 0?`:${o.line}`:"";i.push(`- \`${o.file}${l}\` \u2014 **${st(o.title)}** (\`${o.severity}\` \xB7 WCAG ${o.wcag_criterion})`)}if(t.skippedFixes.length>0){i.push(""),i.push("### Skipped / Needs Manual Review"),i.push("");for(let o of t.skippedFixes)i.push(`- \`${o.file}\` \u2014 ${st(o.title)} _(${st(o.reason)})_`)}i.push(""),i.push("---"),i.push("_Review the diff carefully (and verify with assistive technology) before marking this PR ready for review._");let r=i.join(`
`),s=6e4;return r.length>s?`${r.slice(0,s)}

... (truncated; see local report for complete findings)`:r}function hn(t,e){let n=typeof e=="string"?{prBase:e}:e??{},{prBase:i,prBranch:r}=n;try{$("git",["--version"],t)}catch(o){throw new Error(`git CLI is required for --create-pr: ${at(o)}`)}try{if($("git",["rev-parse","--is-inside-work-tree"],t)!=="true")throw new Error("Not inside a Git working tree.")}catch{throw new Error(`--create-pr requires "${t}" to be a Git repository.`)}if($("git",["status","--porcelain"],t).length>0)throw new Error("Working tree has uncommitted changes (including any untracked report files). Commit, stash, or remove them before running --create-pr, or use --apply-fixes to apply changes locally without creating a PR.");try{$("git",["remote","get-url","origin"],t)}catch{throw new Error('No "origin" git remote configured. Add an origin remote before using --create-pr.')}if(i){try{$("git",["check-ref-format",`refs/heads/${i}`],t)}catch{throw new Error(`Invalid --pr-base branch name: "${i}"`)}try{$("git",["rev-parse","--verify",`refs/remotes/origin/${i}`],t);let o=$("git",["rev-list","--count",`origin/${i}..HEAD`],t);if(Number(o)>0)throw new Error(`Current HEAD has ${o} commit(s) ahead of "origin/${i}". Checkout "${i}" before running --create-pr so unrelated commits are not included.`)}catch(o){if(o instanceof Error&&o.message.includes("commit(s) ahead of"))throw o}}if(r)try{throw $("git",["show-ref","--verify","--quiet",`refs/heads/${r}`],t),new Error(`Local branch "${r}" already exists. Choose a different --pr-branch or delete it first.`)}catch(o){if(o instanceof Error&&o.message.includes("already exists"))throw o}try{$("gh",["--version"],t)}catch{throw new Error('GitHub CLI ("gh") is required for --create-pr. Install it from https://cli.github.com/')}try{$("gh",["auth","status"],t)}catch(o){throw new Error(`GitHub CLI ("gh") is not authenticated. Run "gh auth login" first.
${at(o)}`)}}function gn(t,e,n){if(e.modifiedFiles.length===0)return{created:!1,filesChanged:[],skippedReason:"No files were modified by automatic fix generation."};let i=n.branchName??lr(),r=$("git",["rev-parse","--abbrev-ref","HEAD"],t),s=r==="HEAD"?$("git",["rev-parse","HEAD"],t):r,o=!1,l=!1,a=!1,u=!1;try{$("git",["checkout","-b",i],t),o=!0,$("git",["--literal-pathspecs","add","--",...e.modifiedFiles],t),l=!0;let b=`chore(a11y): apply ${e.appliedFixes.length} automated WCAG fix(es)`,f=`Modified files:
${e.modifiedFiles.map(w=>`- ${w}`).join(`
`)}`;$("git",["commit","-m",b,"-m",f],t),a=!0;let p=$("git",["rev-parse","HEAD"],t);$("git",["push","-u","origin",i],t),u=!0;let h=`chore(a11y): automated accessibility fixes (${e.appliedFixes.length} fix${e.appliedFixes.length===1?"":"es"})`,v=cr(e,n),S;try{let w=$("git",["remote","get-url","origin"],t);S=ar(w)}catch{}let T=he.mkdtempSync(ot.join(pn.tmpdir(),"ax-pr-body-")),_=ot.join(T,"pr-body.md"),O="";try{he.writeFileSync(_,v,"utf-8");let w=["pr","create","--draft",...S?["--repo",S]:[],"--title",h,"--body-file",_,"--head",i,...n.baseBranch?["--base",n.baseBranch]:[]];O=$("gh",w,t)}finally{he.rmSync(T,{recursive:!0,force:!0})}let m=O.split(/\r?\n/).map(w=>w.trim()).filter(Boolean),N=m[m.length-1];try{$("git",["checkout",s],t)}catch{}return{created:!0,branch:i,commitSha:p,prUrl:N,filesChanged:e.modifiedFiles}}catch(b){let f=at(b);if(u)throw new Error(`Branch "${i}" was pushed to origin, but creating the draft PR with gh failed: ${f}`);if(a)throw new Error(`Fixes were committed on local branch "${i}", but pushing to origin failed: ${f}
Retry manually with: git push -u origin ${i}`);if(o)try{l&&$("git",["--literal-pathspecs","reset","-q","HEAD","--",...e.modifiedFiles],t),$("git",["--literal-pathspecs","checkout","--",...e.modifiedFiles],t),$("git",["checkout",s],t),$("git",["branch","-D",i],t)}catch{}throw new Error(`Failed to create draft PR: ${f}`)}}var Fe=D(require("fs")),vn=D(require("path"));var Oe={CRITICAL:"\u{1F534}",SERIOUS:"\u{1F7E0}",MODERATE:"\u{1F7E1}",MINOR:"\u{1F535}"},lt={CRITICAL:"Critical",SERIOUS:"Serious",MODERATE:"Moderate",MINOR:"Minor"};function ke(t){let e={A:[],AA:[],AAA:[]};for(let n of t)e[n.wcag_level].push(n);return e}function Pe(t,e=["A","AA","AAA"]){return e.length===3?t:t.filter(n=>e.includes(n.wcag_level))}function mn(t,e=["A","AA","AAA"]){let n=ke(t),i=e.length===3?"A, AA, AAA":e.join(", "),r={A:"Critical blockers",AA:"Standard legal baseline",AAA:"Enhanced / specialized"},s=["A","AA","AAA"].map(o=>{let l=n[o].length,a=e.includes(o);return`| ${a?`**${o}**`:`~~${o}~~`} | ${r[o]} | ${a?l:"\u2014"} |`});return[`### WCAG Level Breakdown _(reporting: ${i})_`,"","| Level | Description | Issues |","|-------|-------------|--------|",...s,""]}function ct(t){let e={CRITICAL:[],SERIOUS:[],MODERATE:[],MINOR:[]};for(let n of t)e[n.severity].push(n);return e}function dt(t){let e=new Map;for(let n of t){let i=e.get(n.file)||[];i.push(n),e.set(n.file,i)}return e}function L(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Me(t){return{total:t.length,critical:t.filter(e=>e.severity==="CRITICAL").length,serious:t.filter(e=>e.severity==="SERIOUS").length,moderate:t.filter(e=>e.severity==="MODERATE").length,minor:t.filter(e=>e.severity==="MINOR").length,violations:t.filter(e=>e.severity==="CRITICAL"||e.severity==="SERIOUS"||e.severity==="MODERATE").length,goodPractices:t.filter(e=>e.severity==="MINOR").length}}var re={provider:"Undefined",model:"Undefined",promptTokens:0,completionTokens:0};function V(t,e,n=0,i=0){re.provider=t,re.model=e,re.promptTokens+=n,re.completionTokens+=i}function we(){return{...re,totalTokens:re.promptTokens+re.completionTokens}}function An(t){let{result:e,config:n}=t,i=Pe(e.issues,n.wcagLevels),r=Me(i),s={...t,filteredIssues:i,stats:r},o=[],l={md:fr,json:dr,html:ur};if(n.reportFormats.length===1){let u=n.reportFormats[0];return yn(n.outputFile,l[u](s)),o.push(n.outputFile),o}let a=n.outputFile.replace(/\.(md|json|html)$/i,"");for(let u of n.reportFormats){let b=`${a}.${u}`;yn(b,l[u](s)),o.push(b)}return o}function yn(t,e){Fe.mkdirSync(vn.dirname(t),{recursive:!0}),Fe.writeFileSync(t,e,"utf-8")}function dr(t){let{result:e,collection:n,config:i,startedAt:r,finishedAt:s,filteredIssues:o,stats:l,fixResult:a,prResult:u}=t,b=ke(o),f=we(),p={generatedAt:r.toISOString(),finishedAt:s.toISOString(),durationMs:s.getTime()-r.getTime(),repository:i.repoPath,provider:i.llmProvider,model:i.model??null,wcagLevels:i.wcagLevels,filters:{include:i.includePaths,exclude:i.excludePaths},files:{discovered:n.totalDiscovered,analyzed:n.files.length,skipped:{unmatchedInclude:n.skippedByInclude,pattern:n.skippedByPattern,nonWeb:n.skippedByType,excluded:n.skippedByExclude,other:n.skippedOther}},batches:{total:e.totalBatches,succeeded:e.successfulBatches,failed:e.failedBatches.length},usage:f,summary:{total:l.total,violations:l.violations,suggestions:l.goodPractices,bySeverity:{CRITICAL:l.critical,SERIOUS:l.serious,MODERATE:l.moderate,MINOR:l.minor},byWcagLevel:{A:b.A.length,AA:b.AA.length,AAA:b.AAA.length}},issues:o,failedBatches:e.failedBatches,...a?{fixes:a}:{},...u?{draftPr:u}:{}};return JSON.stringify(p,null,2)+`
`}function ur(t){let{result:e,collection:n,config:i,startedAt:r,finishedAt:s,filteredIssues:o,stats:l}=t,a=ke(o),u=we(),b=((s.getTime()-r.getTime())/1e3).toFixed(1),f=l.violations>0,p=f?"Issues Found":"No Violations",h=f?"status-fail":"status-pass",v={A:"Critical blockers",AA:"Standard legal baseline",AAA:"Enhanced / specialized"},S=["A","AA","AAA"].map(d=>{let g=i.wcagLevels.includes(d),E=g?`<strong>${d}</strong>`:`<s>${d}</s><span class="sr-only"> (not checked)</span>`,I=g?String(a[d].length):"\u2014 (not checked)";return`<tr><th scope="row">${E}</th><td>${v[d]}</td><td>${I}</td></tr>`}).join(`
`),T=ct(o),_=["CRITICAL","SERIOUS","MODERATE","MINOR"],O=o.length===0?'<p class="empty-state">No WCAG 2.2 issues found in the analyzed files.</p>':_.map(d=>{let g=T[d];if(!g||g.length===0)return"";let E=d==="MINOR"?"Minor (Suggestions)":lt[d],I=dt(g),A=Array.from(I.entries()).map(([X,te])=>{let le=te.map(R=>{let G=R.line!==null&&R.line!==void 0?` \u2014 line ${R.line}`:"";return`<details class="issue-card">
  <summary>
    <span class="badge ${`sev-${R.severity.toLowerCase()}`}">${L(R.severity)}</span>
    <strong>${Ne(R.title)}</strong>${G}
    <span class="meta-inline">WCAG ${L(R.wcag_criterion)} \xB7 Level ${L(R.wcag_level)}</span>
  </summary>
  <div class="issue-body">
    <div class="issue-attrs">
      <span><strong>WCAG:</strong> ${L(R.wcag_criterion)} (Level ${L(R.wcag_level)})</span>
      <span><strong>Severity:</strong> ${L(R.severity)}</span>
      <span><strong>Confidence:</strong> ${L(R.confidence)}</span>
    </div>
    <p>${Ne(R.description)}</p>
    <p><strong>Impact:</strong> ${Ne(R.impact)}</p>
    <p class="fix-label"><strong>Suggested fix:</strong></p>
    <pre tabindex="0"><code>${L(R.suggestion)}</code></pre>
  </div>
</details>`}).join(`
`);return`<div class="file-group"><h4><code>${L(X)}</code></h4>
${le}</div>`}).join(`
`);return`<section class="severity-section">
  <h3>${Oe[d]} ${L(E)} (${g.length})</h3>
  ${A}
</section>`}).join(`
`),m=e.failedBatches.length===0?"":`<section class="card warnings">
  <h2>Processing Warnings</h2>
  <p>${e.failedBatches.length} batch(es) failed to process. Some files may not have been analyzed.</p>
  ${e.failedBatches.map(d=>`<div class="warning-item">
    <h3>Batch ${d.batchIndex+1}</h3>
    <p><strong>Error:</strong> ${L(d.error)}</p>
    <ul>${d.files.map(g=>`<li><code>${L(g)}</code></li>`).join("")}</ul>
  </div>`).join(`
`)}
</section>`,N=[i.includePaths.length>0?`<p><strong>Include patterns:</strong> ${i.includePaths.map(d=>`<code>${L(d)}</code>`).join(", ")}</p>`:"",i.excludePaths.length>0?`<p><strong>Exclude patterns:</strong> ${i.excludePaths.map(d=>`<code>${L(d)}</code>`).join(", ")}</p>`:""].filter(Boolean).join(`
`),w=n.skippedByInclude>0?`
          <tr><td>Skipped (outside <code>--include</code>)</td><td>${n.skippedByInclude}</td></tr>`:"",C=n.skippedOther>0?`
          <tr><td>Skipped (size / unreadable / max-files)</td><td>${n.skippedOther}</td></tr>`:"",B=i.model?` (${L(i.model)})`:"",x=r.toISOString().replace("T"," ").slice(0,19),c=s.toISOString().replace("T"," ").slice(0,19);return`<!DOCTYPE html>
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
      <p class="subtitle">Generated by <strong>ax-review</strong> \xB7 ${x} UTC</p>
    </header>

    <section class="card">
      <h2>Run Summary</h2>
      <table>
        <thead><tr><th scope="col">Property</th><th scope="col">Value</th></tr></thead>
        <tbody>
          <tr><td>Repository</td><td><code>${L(i.repoPath)}</code></td></tr>
          <tr><td>LLM Provider</td><td>${L(i.llmProvider)}${B}</td></tr>
          <tr><td>WCAG Levels</td><td>${L(i.wcagLevels.join(", "))}</td></tr>
          <tr><td>Files Discovered</td><td>${n.totalDiscovered}</td></tr>
          <tr><td>Files Analyzed</td><td>${n.files.length}</td></tr>${w}
          <tr><td>Skipped (pattern / non-web / excluded)</td><td>${n.skippedByPattern} / ${n.skippedByType} / ${n.skippedByExclude}</td></tr>${C}
          <tr><td>Batches</td><td>${e.successfulBatches}/${e.totalBatches} succeeded</td></tr>
          <tr><td>Token Usage</td><td>${u.totalTokens} total (${u.promptTokens} prompt, ${u.completionTokens} completion)</td></tr>
          <tr><td>Duration</td><td>${b} s</td></tr>
        </tbody>
      </table>
      ${N}
    </section>

    <section class="card">
      <h2>Results <span class="status-pill ${h}">${p}</span></h2>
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
        <tbody>${S}</tbody>
      </table>
    </section>

    <section class="card">
      <h2>Issues (${o.length})</h2>
      ${O}
    </section>

    ${t.fixResult?`<section class="card">
      <h2>Automated Fixes</h2>
      <p><strong>Files modified:</strong> ${t.fixResult.modifiedFiles.length} \xB7 <strong>Applied:</strong> ${t.fixResult.appliedFixes.length} \xB7 <strong>Skipped:</strong> ${t.fixResult.skippedFixes.length}</p>
      ${br(t.prResult)}
    </section>`:""}

    ${m}

    <footer>
      Report generated by <a href="https://github.com/rtCamp/ax-review">ax-review</a> \xB7 Finished at ${c} UTC
    </footer>
  </main>
</body>
</html>
`}function fr(t){let{result:e,collection:n,config:i,startedAt:r,finishedAt:s,filteredIssues:o,stats:l}=t,a=[];a.push("# Accessibility Audit Report"),a.push(""),a.push(`> Generated by **ax-review** \xB7 ${r.toISOString().replace("T"," ").slice(0,19)} UTC`),a.push(""),a.push("## Run Summary"),a.push(""),a.push("| Property | Value |"),a.push("|----------|-------|"),a.push(`| Repository | \`${i.repoPath}\` |`),a.push(`| LLM Provider | ${i.llmProvider}${i.model?` (${i.model})`:""} |`),a.push(`| WCAG Levels | ${i.wcagLevels.join(", ")} |`),a.push(`| Files Discovered | ${n.totalDiscovered} |`),a.push(`| Files Analyzed | ${n.files.length} |`),n.skippedByInclude>0&&a.push(`| Skipped (outside \`--include\`) | ${n.skippedByInclude} |`),a.push(`| Skipped (pattern) | ${n.skippedByPattern} |`),a.push(`| Skipped (non-web) | ${n.skippedByType} |`),a.push(`| Skipped (excluded) | ${n.skippedByExclude} |`),n.skippedOther>0&&a.push(`| Skipped (size / unreadable / max-files) | ${n.skippedOther} |`),a.push(`| Batches | ${e.successfulBatches}/${e.totalBatches} succeeded |`);let u=s.getTime()-r.getTime();a.push(`| Duration | ${(u/1e3).toFixed(1)} s |`),a.push(""),i.includePaths.length>0&&(a.push(`**Include patterns:** ${i.includePaths.map(f=>`\`${f}\``).join(", ")}`),a.push("")),i.excludePaths.length>0&&(a.push(`**Exclude patterns:** ${i.excludePaths.map(f=>`\`${f}\``).join(", ")}`),a.push(""));let b=l.violations>0?"\u{1F534} Issues Found":"\u{1F7E2} No Violations";if(a.push(`## Results \u2014 ${b}`),a.push(""),a.push("| Metric | Count |"),a.push("|--------|-------|"),a.push(`| Violations (CRITICAL + SERIOUS + MODERATE) | **${l.violations}** |`),a.push(`| Suggestions (MINOR) | **${l.goodPractices}** |`),a.push(`| Total Issues | **${l.total}** |`),a.push(""),a.push("| Severity | Count |"),a.push("|----------|-------|"),a.push(`| \u{1F534} Critical | ${l.critical} |`),a.push(`| \u{1F7E0} Serious  | ${l.serious} |`),a.push(`| \u{1F7E1} Moderate | ${l.moderate} |`),a.push(`| \u{1F535} Minor    | ${l.minor} |`),a.push(""),a.push(...mn(o,i.wcagLevels)),o.length>0?(a.push("## Issues"),a.push(""),a.push(...pr(o))):(a.push("## Issues"),a.push(""),a.push("**No WCAG 2.2 issues found in the analyzed files.** \u{1F389}"),a.push("")),t.fixResult&&(a.push("## Automated Fixes"),a.push(""),a.push(`- **Files modified:** ${t.fixResult.modifiedFiles.length}`),a.push(`- **Fixes applied:** ${t.fixResult.appliedFixes.length}`),a.push(`- **Fixes skipped:** ${t.fixResult.skippedFixes.length}`),t.prResult?.created&&t.prResult.prUrl&&a.push(`- **Draft PR:** ${t.prResult.prUrl} (\`${t.prResult.branch??""}\`)`),a.push("")),e.failedBatches.length>0){a.push("## \u26A0\uFE0F Processing Warnings"),a.push(""),a.push(`${e.failedBatches.length} batch(es) failed to process. Some files may not have been analyzed.`),a.push("");for(let f of e.failedBatches){a.push(`### Batch ${f.batchIndex+1}`),a.push(""),a.push(`**Error:** ${f.error}`),a.push(""),a.push("**Files:**");for(let p of f.files)a.push(`- \`${p}\``);a.push("")}}return a.push("---"),a.push(""),a.push(`*Report generated by [ax-review](https://github.com/rtCamp/ax-review) \xB7 Finished at ${s.toISOString().replace("T"," ").slice(0,19)} UTC*`),a.join(`
`)}function pr(t){let e=ct(t),n=[],i=["CRITICAL","SERIOUS","MODERATE","MINOR"];for(let r of i){let s=e[r];if(!s||s.length===0)continue;let o=r==="MINOR"?"Minor (Suggestions)":lt[r];n.push(`### ${Oe[r]} ${o} (${s.length})`),n.push("");let l=dt(s);for(let[a,u]of l){n.push(`#### \`${a}\``),n.push("");for(let b of u)n.push(...gr(b))}}return n}function hr(t){let e=2;for(let n of t.matchAll(/`+/g))n[0].length>e&&(e=n[0].length);return"`".repeat(e+1)}function gr(t){let e=Oe[t.severity],n=t.line!==null&&t.line!==void 0?` \u2014 line ${t.line}`:"",i=Ne(t.title),r=`WCAG ${L(t.wcag_criterion)} \xB7 Level ${t.wcag_level}`,s=hr(t.suggestion);return["<details>",`<summary>${e} <strong>${i}</strong>${n} (${r})</summary>`,"",'<p style="padding-top:1px"></p>',"",`- **WCAG:** ${t.wcag_criterion} (Level ${t.wcag_level})`,`- **Severity:** ${t.severity}`,`- **Confidence:** ${t.confidence}`,"",bn(t.description),"",`**Impact:** ${bn(t.impact)}`,"","**Suggested fix:**",s,t.suggestion,s,"","</details>",""]}var wn="<\\/?[a-zA-Z][a-zA-Z0-9-]*(?:\\s+[^<>`]*)?\\/?>";function bn(t){let e=String(t||""),n=/(```[\s\S]*?```|`[^`]+`)/g,i=new RegExp(`${wn}(?:<\\/[a-zA-Z][a-zA-Z0-9-]*>)?`,"g"),r="",s=0;for(let l of e.matchAll(n)){let a=l.index??0,u=e.slice(s,a);r+=u.replace(i,b=>`\`${b}\``),r+=l[0],s=a+l[0].length}let o=e.slice(s);return r+=o.replace(i,l=>`\`${l}\``),r}function Ne(t){let e=String(t||""),n=new RegExp(`(\`[^\`]+\`|${wn})`,"g"),i="",r=0;for(let s of e.matchAll(n)){let o=s.index??0;i+=L(e.slice(r,o));let l=s[0],a=l.startsWith("`")?l.slice(1,-1):l;i+=`<code>${L(a)}</code>`,r=o+l.length}return i+=L(e.slice(r)),i}function mr(t){return L(t).replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function yr(t){try{let e=new URL(t);return e.protocol==="http:"||e.protocol==="https:"}catch{return!1}}function br(t){if(!t?.created||!t.prUrl)return"";let e=t.prUrl,n=L(t.branch??"");return`<p><strong>Draft PR:</strong> ${yr(e)?`<a href="${mr(e)}">${L(e)}</a>`:`<code>${L(e)}</code>`} (<code>${n}</code>)</p>`}var En;(function(t){t.STRING="string",t.NUMBER="number",t.INTEGER="integer",t.BOOLEAN="boolean",t.ARRAY="array",t.OBJECT="object"})(En||(En={}));var Rn;(function(t){t.LANGUAGE_UNSPECIFIED="language_unspecified",t.PYTHON="python"})(Rn||(Rn={}));var xn;(function(t){t.OUTCOME_UNSPECIFIED="outcome_unspecified",t.OUTCOME_OK="outcome_ok",t.OUTCOME_FAILED="outcome_failed",t.OUTCOME_DEADLINE_EXCEEDED="outcome_deadline_exceeded"})(xn||(xn={}));var Sn=["user","model","function","system"],se;(function(t){t.HARM_CATEGORY_UNSPECIFIED="HARM_CATEGORY_UNSPECIFIED",t.HARM_CATEGORY_HATE_SPEECH="HARM_CATEGORY_HATE_SPEECH",t.HARM_CATEGORY_SEXUALLY_EXPLICIT="HARM_CATEGORY_SEXUALLY_EXPLICIT",t.HARM_CATEGORY_HARASSMENT="HARM_CATEGORY_HARASSMENT",t.HARM_CATEGORY_DANGEROUS_CONTENT="HARM_CATEGORY_DANGEROUS_CONTENT",t.HARM_CATEGORY_CIVIC_INTEGRITY="HARM_CATEGORY_CIVIC_INTEGRITY"})(se||(se={}));var oe;(function(t){t.HARM_BLOCK_THRESHOLD_UNSPECIFIED="HARM_BLOCK_THRESHOLD_UNSPECIFIED",t.BLOCK_LOW_AND_ABOVE="BLOCK_LOW_AND_ABOVE",t.BLOCK_MEDIUM_AND_ABOVE="BLOCK_MEDIUM_AND_ABOVE",t.BLOCK_ONLY_HIGH="BLOCK_ONLY_HIGH",t.BLOCK_NONE="BLOCK_NONE"})(oe||(oe={}));var In;(function(t){t.HARM_PROBABILITY_UNSPECIFIED="HARM_PROBABILITY_UNSPECIFIED",t.NEGLIGIBLE="NEGLIGIBLE",t.LOW="LOW",t.MEDIUM="MEDIUM",t.HIGH="HIGH"})(In||(In={}));var Cn;(function(t){t.BLOCKED_REASON_UNSPECIFIED="BLOCKED_REASON_UNSPECIFIED",t.SAFETY="SAFETY",t.OTHER="OTHER"})(Cn||(Cn={}));var Ee;(function(t){t.FINISH_REASON_UNSPECIFIED="FINISH_REASON_UNSPECIFIED",t.STOP="STOP",t.MAX_TOKENS="MAX_TOKENS",t.SAFETY="SAFETY",t.RECITATION="RECITATION",t.LANGUAGE="LANGUAGE",t.BLOCKLIST="BLOCKLIST",t.PROHIBITED_CONTENT="PROHIBITED_CONTENT",t.SPII="SPII",t.MALFORMED_FUNCTION_CALL="MALFORMED_FUNCTION_CALL",t.OTHER="OTHER"})(Ee||(Ee={}));var Ln;(function(t){t.TASK_TYPE_UNSPECIFIED="TASK_TYPE_UNSPECIFIED",t.RETRIEVAL_QUERY="RETRIEVAL_QUERY",t.RETRIEVAL_DOCUMENT="RETRIEVAL_DOCUMENT",t.SEMANTIC_SIMILARITY="SEMANTIC_SIMILARITY",t.CLASSIFICATION="CLASSIFICATION",t.CLUSTERING="CLUSTERING"})(Ln||(Ln={}));var Tn;(function(t){t.MODE_UNSPECIFIED="MODE_UNSPECIFIED",t.AUTO="AUTO",t.ANY="ANY",t.NONE="NONE"})(Tn||(Tn={}));var _n;(function(t){t.MODE_UNSPECIFIED="MODE_UNSPECIFIED",t.MODE_DYNAMIC="MODE_DYNAMIC"})(_n||(_n={}));var M=class extends Error{constructor(e){super(`[GoogleGenerativeAI Error]: ${e}`)}},J=class extends M{constructor(e,n){super(e),this.response=n}},Ue=class extends M{constructor(e,n,i,r){super(e),this.status=n,this.statusText=i,this.errorDetails=r}},z=class extends M{},Be=class extends M{};var vr="https://generativelanguage.googleapis.com",Ar="v1beta",wr="0.24.1",Er="genai-js",ae;(function(t){t.GENERATE_CONTENT="generateContent",t.STREAM_GENERATE_CONTENT="streamGenerateContent",t.COUNT_TOKENS="countTokens",t.EMBED_CONTENT="embedContent",t.BATCH_EMBED_CONTENTS="batchEmbedContents"})(ae||(ae={}));var ut=class{constructor(e,n,i,r,s){this.model=e,this.task=n,this.apiKey=i,this.stream=r,this.requestOptions=s}toString(){var e,n;let i=((e=this.requestOptions)===null||e===void 0?void 0:e.apiVersion)||Ar,s=`${((n=this.requestOptions)===null||n===void 0?void 0:n.baseUrl)||vr}/${i}/${this.model}:${this.task}`;return this.stream&&(s+="?alt=sse"),s}};function Rr(t){let e=[];return t?.apiClient&&e.push(t.apiClient),e.push(`${Er}/${wr}`),e.join(" ")}async function xr(t){var e;let n=new Headers;n.append("Content-Type","application/json"),n.append("x-goog-api-client",Rr(t.requestOptions)),n.append("x-goog-api-key",t.apiKey);let i=(e=t.requestOptions)===null||e===void 0?void 0:e.customHeaders;if(i){if(!(i instanceof Headers))try{i=new Headers(i)}catch(r){throw new z(`unable to convert customHeaders value ${JSON.stringify(i)} to Headers: ${r.message}`)}for(let[r,s]of i.entries()){if(r==="x-goog-api-key")throw new z(`Cannot set reserved header name ${r}`);if(r==="x-goog-api-client")throw new z(`Header name ${r} can only be set using the apiClient field`);n.append(r,s)}}return n}async function Sr(t,e,n,i,r,s){let o=new ut(t,e,n,i,s);return{url:o.toString(),fetchOptions:Object.assign(Object.assign({},Tr(s)),{method:"POST",headers:await xr(o),body:r})}}async function Se(t,e,n,i,r,s={},o=fetch){let{url:l,fetchOptions:a}=await Sr(t,e,n,i,r,s);return Ir(l,a,o)}async function Ir(t,e,n=fetch){let i;try{i=await n(t,e)}catch(r){Cr(r,t)}return i.ok||await Lr(i,t),i}function Cr(t,e){let n=t;throw n.name==="AbortError"?(n=new Be(`Request aborted when fetching ${e.toString()}: ${t.message}`),n.stack=t.stack):t instanceof Ue||t instanceof z||(n=new M(`Error fetching from ${e.toString()}: ${t.message}`),n.stack=t.stack),n}async function Lr(t,e){let n="",i;try{let r=await t.json();n=r.error.message,r.error.details&&(n+=` ${JSON.stringify(r.error.details)}`,i=r.error.details)}catch{}throw new Ue(`Error fetching from ${e.toString()}: [${t.status} ${t.statusText}] ${n}`,t.status,t.statusText,i)}function Tr(t){let e={};if(t?.signal!==void 0||t?.timeout>=0){let n=new AbortController;t?.timeout>=0&&setTimeout(()=>n.abort(),t.timeout),t?.signal&&t.signal.addEventListener("abort",()=>{n.abort()}),e.signal=n.signal}return e}function pt(t){return t.text=()=>{if(t.candidates&&t.candidates.length>0){if(t.candidates.length>1&&console.warn(`This response had ${t.candidates.length} candidates. Returning text from the first candidate only. Access response.candidates directly to use the other candidates.`),De(t.candidates[0]))throw new J(`${Z(t)}`,t);return _r(t)}else if(t.promptFeedback)throw new J(`Text not available. ${Z(t)}`,t);return""},t.functionCall=()=>{if(t.candidates&&t.candidates.length>0){if(t.candidates.length>1&&console.warn(`This response had ${t.candidates.length} candidates. Returning function calls from the first candidate only. Access response.candidates directly to use the other candidates.`),De(t.candidates[0]))throw new J(`${Z(t)}`,t);return console.warn("response.functionCall() is deprecated. Use response.functionCalls() instead."),$n(t)[0]}else if(t.promptFeedback)throw new J(`Function call not available. ${Z(t)}`,t)},t.functionCalls=()=>{if(t.candidates&&t.candidates.length>0){if(t.candidates.length>1&&console.warn(`This response had ${t.candidates.length} candidates. Returning function calls from the first candidate only. Access response.candidates directly to use the other candidates.`),De(t.candidates[0]))throw new J(`${Z(t)}`,t);return $n(t)}else if(t.promptFeedback)throw new J(`Function call not available. ${Z(t)}`,t)},t}function _r(t){var e,n,i,r;let s=[];if(!((n=(e=t.candidates)===null||e===void 0?void 0:e[0].content)===null||n===void 0)&&n.parts)for(let o of(r=(i=t.candidates)===null||i===void 0?void 0:i[0].content)===null||r===void 0?void 0:r.parts)o.text&&s.push(o.text),o.executableCode&&s.push("\n```"+o.executableCode.language+`
`+o.executableCode.code+"\n```\n"),o.codeExecutionResult&&s.push("\n```\n"+o.codeExecutionResult.output+"\n```\n");return s.length>0?s.join(""):""}function $n(t){var e,n,i,r;let s=[];if(!((n=(e=t.candidates)===null||e===void 0?void 0:e[0].content)===null||n===void 0)&&n.parts)for(let o of(r=(i=t.candidates)===null||i===void 0?void 0:i[0].content)===null||r===void 0?void 0:r.parts)o.functionCall&&s.push(o.functionCall);if(s.length>0)return s}var $r=[Ee.RECITATION,Ee.SAFETY,Ee.LANGUAGE];function De(t){return!!t.finishReason&&$r.includes(t.finishReason)}function Z(t){var e,n,i;let r="";if((!t.candidates||t.candidates.length===0)&&t.promptFeedback)r+="Response was blocked",!((e=t.promptFeedback)===null||e===void 0)&&e.blockReason&&(r+=` due to ${t.promptFeedback.blockReason}`),!((n=t.promptFeedback)===null||n===void 0)&&n.blockReasonMessage&&(r+=`: ${t.promptFeedback.blockReasonMessage}`);else if(!((i=t.candidates)===null||i===void 0)&&i[0]){let s=t.candidates[0];De(s)&&(r+=`Candidate was blocked due to ${s.finishReason}`,s.finishMessage&&(r+=`: ${s.finishMessage}`))}return r}function Re(t){return this instanceof Re?(this.v=t,this):new Re(t)}function Or(t,e,n){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var i=n.apply(t,e||[]),r,s=[];return r={},o("next"),o("throw"),o("return"),r[Symbol.asyncIterator]=function(){return this},r;function o(p){i[p]&&(r[p]=function(h){return new Promise(function(v,S){s.push([p,h,v,S])>1||l(p,h)})})}function l(p,h){try{a(i[p](h))}catch(v){f(s[0][3],v)}}function a(p){p.value instanceof Re?Promise.resolve(p.value.v).then(u,b):f(s[0][2],p)}function u(p){l("next",p)}function b(p){l("throw",p)}function f(p,h){p(h),s.shift(),s.length&&l(s[0][0],s[0][1])}}var On=/^data\: (.*)(?:\n\n|\r\r|\r\n\r\n)/;function kr(t){let e=t.body.pipeThrough(new TextDecoderStream("utf8",{fatal:!0})),n=Nr(e),[i,r]=n.tee();return{stream:Mr(i),response:Pr(r)}}async function Pr(t){let e=[],n=t.getReader();for(;;){let{done:i,value:r}=await n.read();if(i)return pt(Fr(e));e.push(r)}}function Mr(t){return Or(this,arguments,function*(){let n=t.getReader();for(;;){let{value:i,done:r}=yield Re(n.read());if(r)break;yield yield Re(pt(i))}})}function Nr(t){let e=t.getReader();return new ReadableStream({start(i){let r="";return s();function s(){return e.read().then(({value:o,done:l})=>{if(l){if(r.trim()){i.error(new M("Failed to parse stream"));return}i.close();return}r+=o;let a=r.match(On),u;for(;a;){try{u=JSON.parse(a[1])}catch{i.error(new M(`Error parsing JSON response: "${a[1]}"`));return}i.enqueue(u),r=r.substring(a[0].length),a=r.match(On)}return s()}).catch(o=>{let l=o;throw l.stack=o.stack,l.name==="AbortError"?l=new Be("Request aborted when reading from the stream"):l=new M("Error reading from the stream"),l})}}})}function Fr(t){let e=t[t.length-1],n={promptFeedback:e?.promptFeedback};for(let i of t){if(i.candidates){let r=0;for(let s of i.candidates)if(n.candidates||(n.candidates=[]),n.candidates[r]||(n.candidates[r]={index:r}),n.candidates[r].citationMetadata=s.citationMetadata,n.candidates[r].groundingMetadata=s.groundingMetadata,n.candidates[r].finishReason=s.finishReason,n.candidates[r].finishMessage=s.finishMessage,n.candidates[r].safetyRatings=s.safetyRatings,s.content&&s.content.parts){n.candidates[r].content||(n.candidates[r].content={role:s.content.role||"user",parts:[]});let o={};for(let l of s.content.parts)l.text&&(o.text=l.text),l.functionCall&&(o.functionCall=l.functionCall),l.executableCode&&(o.executableCode=l.executableCode),l.codeExecutionResult&&(o.codeExecutionResult=l.codeExecutionResult),Object.keys(o).length===0&&(o.text=""),n.candidates[r].content.parts.push(o)}r++}i.usageMetadata&&(n.usageMetadata=i.usageMetadata)}return n}async function Fn(t,e,n,i){let r=await Se(e,ae.STREAM_GENERATE_CONTENT,t,!0,JSON.stringify(n),i);return kr(r)}async function Dn(t,e,n,i){let s=await(await Se(e,ae.GENERATE_CONTENT,t,!1,JSON.stringify(n),i)).json();return{response:pt(s)}}function Un(t){if(t!=null){if(typeof t=="string")return{role:"system",parts:[{text:t}]};if(t.text)return{role:"system",parts:[t]};if(t.parts)return t.role?t:{role:"system",parts:t.parts}}}function xe(t){let e=[];if(typeof t=="string")e=[{text:t}];else for(let n of t)typeof n=="string"?e.push({text:n}):e.push(n);return Dr(e)}function Dr(t){let e={role:"user",parts:[]},n={role:"function",parts:[]},i=!1,r=!1;for(let s of t)"functionResponse"in s?(n.parts.push(s),r=!0):(e.parts.push(s),i=!0);if(i&&r)throw new M("Within a single message, FunctionResponse cannot be mixed with other type of part in the request for sending chat message.");if(!i&&!r)throw new M("No content is provided for sending chat message.");return i?e:n}function Ur(t,e){var n;let i={model:e?.model,generationConfig:e?.generationConfig,safetySettings:e?.safetySettings,tools:e?.tools,toolConfig:e?.toolConfig,systemInstruction:e?.systemInstruction,cachedContent:(n=e?.cachedContent)===null||n===void 0?void 0:n.name,contents:[]},r=t.generateContentRequest!=null;if(t.contents){if(r)throw new z("CountTokensRequest must have one of contents or generateContentRequest, not both.");i.contents=t.contents}else if(r)i=Object.assign(Object.assign({},i),t.generateContentRequest);else{let s=xe(t);i.contents=[s]}return{generateContentRequest:i}}function kn(t){let e;return t.contents?e=t:e={contents:[xe(t)]},t.systemInstruction&&(e.systemInstruction=Un(t.systemInstruction)),e}function Br(t){return typeof t=="string"||Array.isArray(t)?{content:xe(t)}:t}var Pn=["text","inlineData","functionCall","functionResponse","executableCode","codeExecutionResult"],jr={user:["text","inlineData"],function:["functionResponse"],model:["text","functionCall","executableCode","codeExecutionResult"],system:["text"]};function Gr(t){let e=!1;for(let n of t){let{role:i,parts:r}=n;if(!e&&i!=="user")throw new M(`First content should be with role 'user', got ${i}`);if(!Sn.includes(i))throw new M(`Each item should include role field. Got ${i} but valid roles are: ${JSON.stringify(Sn)}`);if(!Array.isArray(r))throw new M("Content should have 'parts' property with an array of Parts");if(r.length===0)throw new M("Each Content should have at least one part");let s={text:0,inlineData:0,functionCall:0,functionResponse:0,fileData:0,executableCode:0,codeExecutionResult:0};for(let l of r)for(let a of Pn)a in l&&(s[a]+=1);let o=jr[i];for(let l of Pn)if(!o.includes(l)&&s[l]>0)throw new M(`Content with role '${i}' can't contain '${l}' part`);e=!0}}function Mn(t){var e;if(t.candidates===void 0||t.candidates.length===0)return!1;let n=(e=t.candidates[0])===null||e===void 0?void 0:e.content;if(n===void 0||n.parts===void 0||n.parts.length===0)return!1;for(let i of n.parts)if(i===void 0||Object.keys(i).length===0||i.text!==void 0&&i.text==="")return!1;return!0}var Nn="SILENT_ERROR",ft=class{constructor(e,n,i,r={}){this.model=n,this.params=i,this._requestOptions=r,this._history=[],this._sendPromise=Promise.resolve(),this._apiKey=e,i?.history&&(Gr(i.history),this._history=i.history)}async getHistory(){return await this._sendPromise,this._history}async sendMessage(e,n={}){var i,r,s,o,l,a;await this._sendPromise;let u=xe(e),b={safetySettings:(i=this.params)===null||i===void 0?void 0:i.safetySettings,generationConfig:(r=this.params)===null||r===void 0?void 0:r.generationConfig,tools:(s=this.params)===null||s===void 0?void 0:s.tools,toolConfig:(o=this.params)===null||o===void 0?void 0:o.toolConfig,systemInstruction:(l=this.params)===null||l===void 0?void 0:l.systemInstruction,cachedContent:(a=this.params)===null||a===void 0?void 0:a.cachedContent,contents:[...this._history,u]},f=Object.assign(Object.assign({},this._requestOptions),n),p;return this._sendPromise=this._sendPromise.then(()=>Dn(this._apiKey,this.model,b,f)).then(h=>{var v;if(Mn(h.response)){this._history.push(u);let S=Object.assign({parts:[],role:"model"},(v=h.response.candidates)===null||v===void 0?void 0:v[0].content);this._history.push(S)}else{let S=Z(h.response);S&&console.warn(`sendMessage() was unsuccessful. ${S}. Inspect response object for details.`)}p=h}).catch(h=>{throw this._sendPromise=Promise.resolve(),h}),await this._sendPromise,p}async sendMessageStream(e,n={}){var i,r,s,o,l,a;await this._sendPromise;let u=xe(e),b={safetySettings:(i=this.params)===null||i===void 0?void 0:i.safetySettings,generationConfig:(r=this.params)===null||r===void 0?void 0:r.generationConfig,tools:(s=this.params)===null||s===void 0?void 0:s.tools,toolConfig:(o=this.params)===null||o===void 0?void 0:o.toolConfig,systemInstruction:(l=this.params)===null||l===void 0?void 0:l.systemInstruction,cachedContent:(a=this.params)===null||a===void 0?void 0:a.cachedContent,contents:[...this._history,u]},f=Object.assign(Object.assign({},this._requestOptions),n),p=Fn(this._apiKey,this.model,b,f);return this._sendPromise=this._sendPromise.then(()=>p).catch(h=>{throw new Error(Nn)}).then(h=>h.response).then(h=>{if(Mn(h)){this._history.push(u);let v=Object.assign({},h.candidates[0].content);v.role||(v.role="model"),this._history.push(v)}else{let v=Z(h);v&&console.warn(`sendMessageStream() was unsuccessful. ${v}. Inspect response object for details.`)}}).catch(h=>{h.message!==Nn&&console.error(h)}),p}};async function Wr(t,e,n,i){return(await Se(e,ae.COUNT_TOKENS,t,!1,JSON.stringify(n),i)).json()}async function Hr(t,e,n,i){return(await Se(e,ae.EMBED_CONTENT,t,!1,JSON.stringify(n),i)).json()}async function Kr(t,e,n,i){let r=n.requests.map(o=>Object.assign(Object.assign({},o),{model:e}));return(await Se(e,ae.BATCH_EMBED_CONTENTS,t,!1,JSON.stringify({requests:r}),i)).json()}var je=class{constructor(e,n,i={}){this.apiKey=e,this._requestOptions=i,n.model.includes("/")?this.model=n.model:this.model=`models/${n.model}`,this.generationConfig=n.generationConfig||{},this.safetySettings=n.safetySettings||[],this.tools=n.tools,this.toolConfig=n.toolConfig,this.systemInstruction=Un(n.systemInstruction),this.cachedContent=n.cachedContent}async generateContent(e,n={}){var i;let r=kn(e),s=Object.assign(Object.assign({},this._requestOptions),n);return Dn(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(i=this.cachedContent)===null||i===void 0?void 0:i.name},r),s)}async generateContentStream(e,n={}){var i;let r=kn(e),s=Object.assign(Object.assign({},this._requestOptions),n);return Fn(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(i=this.cachedContent)===null||i===void 0?void 0:i.name},r),s)}startChat(e){var n;return new ft(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(n=this.cachedContent)===null||n===void 0?void 0:n.name},e),this._requestOptions)}async countTokens(e,n={}){let i=Ur(e,{model:this.model,generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:this.cachedContent}),r=Object.assign(Object.assign({},this._requestOptions),n);return Wr(this.apiKey,this.model,i,r)}async embedContent(e,n={}){let i=Br(e),r=Object.assign(Object.assign({},this._requestOptions),n);return Hr(this.apiKey,this.model,i,r)}async batchEmbedContents(e,n={}){let i=Object.assign(Object.assign({},this._requestOptions),n);return Kr(this.apiKey,this.model,e,i)}};var Ge=class{constructor(e){this.apiKey=e}getGenerativeModel(e,n){if(!e.model)throw new M("Must provide a model name. Example: genai.getGenerativeModel({ model: 'my-model-name' })");return new je(this.apiKey,e,n)}getGenerativeModelFromCachedContent(e,n,i){if(!e.name)throw new z("Cached content must contain a `name` field.");if(!e.model)throw new z("Cached content must contain a `model` field.");let r=["model","systemInstruction"];for(let o of r)if(n?.[o]&&e[o]&&n?.[o]!==e[o]){if(o==="model"){let l=n.model.startsWith("models/")?n.model.replace("models/",""):n.model,a=e.model.startsWith("models/")?e.model.replace("models/",""):e.model;if(l===a)continue}throw new z(`Different value for "${o}" specified in modelParams (${n[o]}) and cachedContent (${e[o]})`)}let s=Object.assign(Object.assign({},n),{model:e.model,tools:e.tools,toolConfig:e.toolConfig,systemInstruction:e.systemInstruction,cachedContent:e});return new je(this.apiKey,s,i)}};var y=class extends Error{originalError;isRetryable;constructor(e,n,i=!1){super(e),this.name="LLMError",this.originalError=n,this.isRetryable=i}};function Bn(t){if(typeof t!="object"||t===null)return!1;let e=t;if(!Array.isArray(e.issues)||typeof e.summary!="string")return!1;for(let n of e.issues)if(!qr(n))return!1;return!0}function qr(t){if(typeof t!="object"||t===null)return!1;let e=t;return typeof e.file=="string"&&(e.line===null||typeof e.line=="number")&&typeof e.wcag_criterion=="string"&&zr(e.wcag_level)&&Xr(e.severity)&&Yr(e.confidence)&&typeof e.title=="string"&&typeof e.description=="string"&&typeof e.impact=="string"&&typeof e.suggestion=="string"}function zr(t){return t==="A"||t==="AA"||t==="AAA"}function Xr(t){return t==="CRITICAL"||t==="SERIOUS"||t==="MODERATE"||t==="MINOR"}function Yr(t){return t==="high"||t==="medium"||t==="low"}var Q=class{timeout=k.DEFAULT_TIMEOUT_MS;async executeWithRetry(e,n,i,r){let s;for(let o=0;o<k.MAX_RETRIES;o++){let l=new AbortController,a=setTimeout(()=>l.abort(),this.timeout);try{let u=await e(l.signal),b=n(u);return this.parseJsonResponse(b)}catch(u){s=this.normalizeError(u,this.timeout);let b=i(s),f=o<k.MAX_RETRIES-1;if(b&&f){let p=k.BASE_DELAY_MS*Math.pow(2,o);await this.sleep(p);continue}break}finally{clearTimeout(a)}}throw new y(`${r} request failed: ${s?.message??"Unknown error"}`,s instanceof Error?s:void 0,s?i(s):!1)}parseJsonResponse(e){let n;try{n=JSON.parse(e)}catch(i){let r=e.length>200?`${e.substring(0,200)}...`:e;throw new y(`Failed to parse JSON response: ${r}`,i instanceof Error?i:void 0,!1)}if(!Bn(n))throw new y("LLM response does not match expected schema. Expected: { issues: [{ file, wcag_criterion, severity, title, description, suggestion }], summary }",void 0,!1);return n}normalizeError(e,n){return e instanceof Error&&e.name==="AbortError"?new y(`Request timed out after ${n}ms`,void 0,!0):e instanceof y||e instanceof Error?e:new Error(String(e))}sleep(e){return new Promise(n=>setTimeout(n,e))}createTimeoutSignal(){let e=new AbortController;return setTimeout(()=>e.abort(),this.timeout),e.signal}};var Vr="gemini-3-flash-preview",We=class extends Q{provider="gemini";client;model;apiKey;constructor(e){if(super(),!e.apiKey)throw new Error("[Gemini] API key is required. Please set the api-key input or GEMINI_API_KEY environment variable.");if(e.apiKey.length<10)throw new Error(`[Gemini] API key appears to be invalid (too short: ${e.apiKey.length} characters). Expected a longer key from Google AI Studio.`);this.apiKey=e.apiKey,this.client=new Ge(e.apiKey),this.model=e.model??Vr,this.timeout=e.timeout??k.DEFAULT_TIMEOUT_MS}async analyze(e,n){try{return await this.executeWithRetry(async()=>this.client.getGenerativeModel({model:this.model,generationConfig:{temperature:k.TEMPERATURE,responseMimeType:"application/json"},systemInstruction:e,safetySettings:[{category:se.HARM_CATEGORY_HARASSMENT,threshold:oe.BLOCK_NONE},{category:se.HARM_CATEGORY_HATE_SPEECH,threshold:oe.BLOCK_NONE},{category:se.HARM_CATEGORY_SEXUALLY_EXPLICIT,threshold:oe.BLOCK_NONE},{category:se.HARM_CATEGORY_DANGEROUS_CONTENT,threshold:oe.BLOCK_NONE}]}).generateContent(n),i=>{let r=i.response.usageMetadata;return V(this.provider,this.model,r?.promptTokenCount??0,r?.candidatesTokenCount??0),i.response.text()},i=>this.isRateLimitError(i),"Gemini")}catch(i){let r=i instanceof Error?i.message:String(i),s=this.enhanceErrorMessage(r);throw i instanceof y?new y(s,i.originalError,i.isRetryable):new y(s,i instanceof Error?i:void 0,!1)}}enhanceErrorMessage(e){let n=e.toLowerCase();return n.includes("api_key")||n.includes("api key")||n.includes("401")||n.includes("403")?`${e}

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
5. If the issue persists, file a bug at https://github.com/rtCamp/ax-review/issues`}async validateConfig(){try{return await this.client.getGenerativeModel({model:this.model}).generateContent("test"),!0}catch(e){let n=e instanceof Error?e.message:String(e);return console.error(`[Gemini] Configuration validation failed: ${n}`),n.includes("API_KEY")||n.includes("api key")?console.error("[Gemini] API key appears to be invalid or missing"):n.includes("model")||n.includes("not found")?console.error(`[Gemini] Model '${this.model}' may not be available. Check your model name.`):n.includes("fetch")||n.includes("network")||n.includes("ECONN")?console.error("[Gemini] Network error - check your internet connection"):(n.includes("quota")||n.includes("rate")||n.includes("429"))&&console.error("[Gemini] Rate limit or quota exceeded"),!1}}isRateLimitError(e){if(!e)return!1;let n=e.message.toLowerCase();return n.includes("rate")||n.includes("limit")||n.includes("429")||n.includes("quota")}};var Ie=D(require("node:fs"),1),Rt=require("node:path");var io=D(ht(),1),Gn="11434",Wn=`http://127.0.0.1:${Gn}`,Jr="0.6.3",Zr=Object.defineProperty,Qr=(t,e,n)=>e in t?Zr(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,gt=(t,e,n)=>(Qr(t,typeof e!="symbol"?e+"":e,n),n),bt=class t extends Error{constructor(e,n){super(e),this.error=e,this.status_code=n,this.name="ResponseError",Error.captureStackTrace&&Error.captureStackTrace(this,t)}},vt=class{constructor(e,n,i){gt(this,"abortController"),gt(this,"itr"),gt(this,"doneCallback"),this.abortController=e,this.itr=n,this.doneCallback=i}abort(){this.abortController.abort()}async*[Symbol.asyncIterator](){for await(let e of this.itr){if("error"in e)throw new Error(e.error);if(yield e,e.done||e.status==="success"){this.doneCallback();return}}throw new Error("Did not receive done or success response in stream.")}},At=async t=>{if(t.ok)return;let e=`Error ${t.status}: ${t.statusText}`,n=null;if(t.headers.get("content-type")?.includes("application/json"))try{n=await t.json(),e=n.error||e}catch{console.log("Failed to parse error response as JSON")}else try{console.log("Getting text from response"),e=await t.text()||e}catch{console.log("Failed to get text from error response")}throw new bt(e,t.status)};function es(){if(typeof window<"u"&&window.navigator){let t=navigator;return"userAgentData"in t&&t.userAgentData?.platform?`${t.userAgentData.platform.toLowerCase()} Browser/${navigator.userAgent};`:navigator.platform?`${navigator.platform.toLowerCase()} Browser/${navigator.userAgent};`:`unknown Browser/${navigator.userAgent};`}else if(typeof process<"u")return`${process.arch} ${process.platform} Node.js/${process.version}`;return""}function ts(t){if(t instanceof Headers){let e={};return t.forEach((n,i)=>{e[i]=n}),e}else return Array.isArray(t)?Object.fromEntries(t):t||{}}var ns=(t,e)=>t[e],wt=async(t,e,n={})=>{let i={"Content-Type":"application/json",Accept:"application/json","User-Agent":`ollama-js/${Jr} (${es()})`};n.headers=ts(n.headers);try{let s=new URL(e);if(s.protocol==="https:"&&s.hostname==="ollama.com"){let o=typeof process=="object"&&process!==null&&typeof process.env=="object"&&process.env!==null?ns(process.env,"OLLAMA_API_KEY"):void 0;!(n.headers.authorization||n.headers.Authorization)&&o&&(n.headers.Authorization=`Bearer ${o}`)}}catch(s){console.error("error parsing url",s)}let r=Object.fromEntries(Object.entries(n.headers).filter(([s])=>!Object.keys(i).some(o=>o.toLowerCase()===s.toLowerCase())));return n.headers={...i,...r},t(e,n)},mt=async(t,e,n)=>{let i=await wt(t,e,{headers:n?.headers});return await At(i),i},ee=async(t,e,n,i)=>{let s=(l=>l!==null&&typeof l=="object"&&!Array.isArray(l))(n)?JSON.stringify(n):n,o=await wt(t,e,{method:"POST",body:s,signal:i?.signal,headers:i?.headers});return await At(o),o},is=async(t,e,n,i)=>{let r=await wt(t,e,{method:"DELETE",body:JSON.stringify(n),headers:i?.headers});return await At(r),r},rs=async function*(t){let e=new TextDecoder("utf-8"),n="",i=t.getReader();for(;;){let{done:r,value:s}=await i.read();if(r)break;n+=e.decode(s,{stream:!0});let o=n.split(`
`);n=o.pop()??"";for(let l of o)try{yield JSON.parse(l)}catch{console.warn("invalid json: ",l)}}n+=e.decode();for(let r of n.split(`
`).filter(s=>s!==""))try{yield JSON.parse(r)}catch{console.warn("invalid json: ",r)}},ss=t=>{if(!t)return Wn;let e=t.includes("://");t.startsWith(":")&&(t=`http://127.0.0.1${t}`,e=!0),e||(t=`http://${t}`);let n=new URL(t),i=n.port;i||(e?i=n.protocol==="https:"?"443":"80":i=Gn);let r="";n.username&&(r=n.username,n.password&&(r+=`:${n.password}`),r+="@");let s=`${n.protocol}//${r}${n.hostname}:${i}${n.pathname}`;return s.endsWith("/")&&(s=s.slice(0,-1)),s},os=Object.defineProperty,as=(t,e,n)=>e in t?os(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,yt=(t,e,n)=>(as(t,typeof e!="symbol"?e+"":e,n),n),Et=class{constructor(e){yt(this,"config"),yt(this,"fetch"),yt(this,"ongoingStreamedRequests",[]),this.config={host:"",headers:e?.headers},e?.proxy||(this.config.host=ss(e?.host??Wn)),this.fetch=e?.fetch??fetch}abort(){for(let e of this.ongoingStreamedRequests)e.abort();this.ongoingStreamedRequests.length=0}async processStreamableRequest(e,n){n.stream=n.stream??!1;let i=`${this.config.host}/api/${e}`;if(n.stream){let s=new AbortController,o=await ee(this.fetch,i,n,{signal:s.signal,headers:this.config.headers});if(!o.body)throw new Error("Missing body");let l=rs(o.body),a=new vt(s,l,()=>{let u=this.ongoingStreamedRequests.indexOf(a);u>-1&&this.ongoingStreamedRequests.splice(u,1)});return this.ongoingStreamedRequests.push(a),a}return await(await ee(this.fetch,i,n,{headers:this.config.headers})).json()}async encodeImage(e){if(typeof e!="string"){let n=new Uint8Array(e),i="",r=n.byteLength;for(let s=0;s<r;s++)i+=String.fromCharCode(n[s]);return btoa(i)}return e}async generate(e){return e.images&&(e.images=await Promise.all(e.images.map(this.encodeImage.bind(this)))),this.processStreamableRequest("generate",e)}async chat(e){if(e.messages)for(let n of e.messages)n.images&&(n.images=await Promise.all(n.images.map(this.encodeImage.bind(this))));return this.processStreamableRequest("chat",e)}async create(e){return this.processStreamableRequest("create",{...e})}async pull(e){return this.processStreamableRequest("pull",{name:e.model,stream:e.stream,insecure:e.insecure})}async push(e){return this.processStreamableRequest("push",{name:e.model,stream:e.stream,insecure:e.insecure})}async delete(e){return await is(this.fetch,`${this.config.host}/api/delete`,{name:e.model},{headers:this.config.headers}),{status:"success"}}async copy(e){return await ee(this.fetch,`${this.config.host}/api/copy`,{...e},{headers:this.config.headers}),{status:"success"}}async list(){return await(await mt(this.fetch,`${this.config.host}/api/tags`,{headers:this.config.headers})).json()}async show(e){return await(await ee(this.fetch,`${this.config.host}/api/show`,{...e},{headers:this.config.headers})).json()}async embed(e){return await(await ee(this.fetch,`${this.config.host}/api/embed`,{...e},{headers:this.config.headers})).json()}async embeddings(e){return await(await ee(this.fetch,`${this.config.host}/api/embeddings`,{...e},{headers:this.config.headers})).json()}async ps(){return await(await mt(this.fetch,`${this.config.host}/api/ps`,{headers:this.config.headers})).json()}async version(){return await(await mt(this.fetch,`${this.config.host}/api/version`,{headers:this.config.headers})).json()}async webSearch(e){if(!e.query||e.query.length===0)throw new Error("Query is required");return await(await ee(this.fetch,"https://ollama.com/api/web_search",{...e},{headers:this.config.headers})).json()}async webFetch(e){if(!e.url||e.url.length===0)throw new Error("URL is required");return await(await ee(this.fetch,"https://ollama.com/api/web_fetch",{...e},{headers:this.config.headers})).json()}},so=new Et;var lo=D(ht(),1),Ce=class extends Et{async encodeImage(e){if(typeof e!="string")return Buffer.from(e).toString("base64");try{if(Ie.default.existsSync(e)){let n=await Ie.promises.readFile((0,Rt.resolve)(e));return Buffer.from(n).toString("base64")}}catch{}return e}async fileExists(e){try{return await Ie.promises.access(e),!0}catch{return!1}}async create(e){if(e.from&&await this.fileExists((0,Rt.resolve)(e.from)))throw Error("Creating with a local path is not currently supported from ollama-js");return e.stream?super.create(e):super.create(e)}},co=new Ce;var ls="minimax-m2.7:cloud",cs="https://ollama.com",ds=32768,Ke=class{provider="ollama";ollama;model;constructor(e){this.model=e.model??ls,this.ollama=new Ce({host:(e.baseUrl??cs).replace(/\/$/,""),...e.apiKey?{headers:{Authorization:`Bearer ${e.apiKey}`}}:{}})}async analyze(e,n){try{let i=await this.ollama.chat({model:this.model,messages:[{role:"system",content:e},{role:"user",content:n}],format:"json",options:{temperature:k.TEMPERATURE,num_ctx:ds}});V(this.provider,this.model,i.prompt_eval_count??0,i.eval_count??0);let r=i.message?.content;if(!r)throw new y("Ollama returned empty response",void 0,!1);return this.parseResponse(r)}catch(i){throw this.handleError(i)}}parseResponse(e){let n=e.trim();n.startsWith("```json")?n=n.replace(/^```json\s*/i,"").replace(/\s*```$/,""):n.startsWith("```")&&(n=n.replace(/^```\s*/i,"").replace(/\s*```$/,""));try{try{let a=JSON.parse(n);return this.validateResult(a)}catch{}let i=n.indexOf("{");if(i===-1)throw new y("No JSON object found in response. Model may not have returned valid JSON.",void 0,!1);let r=0,s=i;for(let a=i;a<n.length;a++)if(n[a]==="{"&&r++,n[a]==="}"&&r--,r===0){s=a+1;break}let o=n.substring(i,s),l=JSON.parse(o);return this.validateResult(l)}catch(i){let r=i instanceof Error?i.message:String(i);throw new y(`Failed to parse response: ${r}`,void 0,!1)}}validateResult(e){if(typeof e!="object"||e===null)throw new y("Response is not an object",void 0,!1);let n=e;if(!Array.isArray(n.issues))throw new y("Response missing issues array",void 0,!1);if(typeof n.summary!="string")throw new y("Response missing summary string",void 0,!1);return{issues:n.issues.map(i=>({file:String(i.file??""),line:i.line?Number(i.line):null,wcag_criterion:String(i.wcag_criterion??""),wcag_level:this.parseWcagLevel(i.wcag_level),severity:this.parseSeverity(i.severity),confidence:this.parseConfidence(i.confidence),title:String(i.title??""),description:String(i.description??""),impact:String(i.impact??""),suggestion:String(i.suggestion??"")})),summary:String(n.summary)}}parseWcagLevel(e){let n=String(e??"A").toUpperCase();return n==="AA"||n==="AAA"?n:"A"}parseSeverity(e){let n=String(e??"MINOR").toUpperCase();return n==="CRITICAL"||n==="SERIOUS"||n==="MODERATE"?n:"MINOR"}parseConfidence(e){let n=String(e??"medium").toLowerCase();return n==="high"||n==="low"?n:"medium"}handleError(e){let n=e instanceof Error?e.message:String(e),i=n.toLowerCase();return i.includes("401")||i.includes("unauthorized")||i.includes("forbidden")?new y(`${n}

Troubleshooting:
1. Invalid or missing API key
2. Get your API key from: https://ollama.com/settings/keys
3. Ensure the key has not expired`,void 0,!1):i.includes("404")||i.includes("not found")||i.includes("model")?new y(`${n}

Troubleshooting:
1. Model '${this.model}' not found
2. Check available models at: https://ollama.com/search?c=cloud
`,void 0,!1):i.includes("429")||i.includes("rate")||i.includes("quota")?new y(`${n}

Troubleshooting:
1. Rate limit or quota exceeded
2. Wait a few minutes before retrying
3. Check usage at: https://ollama.com/settings`,void 0,!0):i.includes("fetch failed")||i.includes("econnrefused")||i.includes("network")?new y(`${n}

Troubleshooting:
1. Network connectivity issue
2. Check internet connection
3. Verify https://ollama.com is accessible`,void 0,!0):new y(`Ollama error: ${n}`,void 0,!1)}async validateConfig(){try{return await this.ollama.list(),!0}catch{return!1}}};function qe(t){return t===429||t>=500&&t<600}function ze(t){if(t instanceof y)return t.isRetryable;let e=t.message.toLowerCase();return e.includes("429")||e.includes("rate")||e.includes("quota")||e.includes("timeout")||e.includes("econnrefused")||e.includes("etimedout")||e.includes("network")||e.includes("fetch failed")||t.name==="AbortError"}var us="google/gemini-3.7-flash",Hn="https://openrouter.ai/api/v1",Xe=class extends Q{provider="openrouter";apiKey;model;constructor(e){if(super(),!e.apiKey)throw new y("[OpenRouter] API key is required. Get your key from https://openrouter.ai/keys",void 0,!1);if(e.apiKey.length<10)throw new y(`[OpenRouter] API key appears to be invalid (too short: ${e.apiKey.length} chars).`,void 0,!1);this.apiKey=e.apiKey,this.model=e.model??us,this.timeout=e.timeout??k.DEFAULT_TIMEOUT_MS}async analyze(e,n){try{return await this.executeWithRetry(async i=>{let r=await fetch(`${Hn}/chat/completions`,{method:"POST",signal:i,headers:{"Content-Type":"application/json",Authorization:`Bearer ${this.apiKey}`,"HTTP-Referer":`${process.env.GITHUB_SERVER_URL??"https://github.com"}/${process.env.GITHUB_REPOSITORY??""}`.replace(/\/$/,""),"X-Title":process.env.GITHUB_REPOSITORY??"ax-review"},body:JSON.stringify({model:this.model,messages:[{role:"system",content:e},{role:"user",content:n}],stream:!1,temperature:k.TEMPERATURE,response_format:{type:"json_object"},provider:{allow_fallbacks:!0}})});if(!r.ok){let s=await r.text().catch(()=>"");throw new y(`OpenRouter API error ${r.status}: ${r.statusText}. ${s}`,void 0,qe(r.status))}return r.json()},i=>{V(this.provider,this.model,i.usage?.prompt_tokens??0,i.usage?.completion_tokens??0);let r=i.choices?.[0]?.message?.content;if(!r)throw new y("OpenRouter returned an empty response. The model may not support json_object response format. Try a different model.",void 0,!1);return r},i=>ze(i),"OpenRouter")}catch(i){let r=i instanceof Error?i.message:String(i),s=this.enhanceErrorMessage(r);throw i instanceof y?new y(s,i.originalError,i.isRetryable):new y(s,i instanceof Error?i:void 0,!1)}}async validateConfig(){try{return(await fetch(`${Hn}/models`,{headers:{Authorization:`Bearer ${this.apiKey}`}})).ok}catch{return!1}}enhanceErrorMessage(e){let n=e.toLowerCase();return n.includes("401")||n.includes("unauthorized")||n.includes("api key")||n.includes("403")?`${e}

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
4. Check https://openrouter.ai/docs for API status and known issues`}};var fs="openrouter/google/gemini-3.7-flash",ge="https://litellm.rstuff.in/v1",Ye=class extends Q{provider="litellm";apiKey;model;constructor(e){if(super(),!e.apiKey)throw new y("[LiteLLM] API key is required. Set the master key or a virtual key configured in your LiteLLM proxy.",void 0,!1);if(e.apiKey.length<10)throw new y(`[LiteLLM] API key appears to be invalid (too short: ${e.apiKey.length} chars).`,void 0,!1);this.apiKey=e.apiKey,this.model=e.model??fs,this.timeout=e.timeout??k.DEFAULT_TIMEOUT_MS}async analyze(e,n){try{return await this.executeWithRetry(async i=>{let r=await fetch(`${ge}/chat/completions`,{method:"POST",signal:i,headers:{"Content-Type":"application/json",Authorization:`Bearer ${this.apiKey}`},body:JSON.stringify({model:this.model,messages:[{role:"system",content:e},{role:"user",content:n}],stream:!1,temperature:k.TEMPERATURE,response_format:{type:"json_object"}})});if(!r.ok){let s=await r.text().catch(()=>"");throw new y(`LiteLLM API error ${r.status}: ${r.statusText}. ${s}`,void 0,qe(r.status))}return r.json()},i=>{V(this.provider,this.model,i.usage?.prompt_tokens??0,i.usage?.completion_tokens??0);let r=i.choices?.[0]?.message?.content;if(!r)throw new y("LiteLLM returned an empty response. The upstream model may not support json_object response format. Try a different model.",void 0,!1);return r},i=>ze(i),"LiteLLM")}catch(i){let r=i instanceof Error?i.message:String(i),s=this.enhanceErrorMessage(r);throw i instanceof y?new y(s,i.originalError,i.isRetryable):new y(s,i instanceof Error?i:void 0,!1)}}async validateConfig(){try{return(await fetch(`${ge}/models`,{headers:{Authorization:`Bearer ${this.apiKey}`}})).ok}catch{return!1}}enhanceErrorMessage(e){let n=e.toLowerCase();return n.includes("401")||n.includes("unauthorized")||n.includes("api key")||n.includes("403")?`${e}

Troubleshooting:
1. Check that your LiteLLM API key is set correctly
2. Verify the key is valid in your LiteLLM proxy config
3. Ensure the key has not expired or been revoked`:n.includes("404")||n.includes("not found")||n.includes("model")?`${e}

Troubleshooting:
1. Model '${this.model}' may not be configured in your LiteLLM proxy
2. Check the model list at ${ge}/models
3. Update the 'model' input to a model slug your proxy exposes (e.g. openrouter/google/gemini-3.7-flash)`:n.includes("429")||n.includes("rate")||n.includes("quota")?`${e}

Troubleshooting:
1. Rate limit or quota exceeded on the upstream provider
2. Wait a few minutes before retrying
3. Check your LiteLLM proxy logs for quota details`:n.includes("timeout")||n.includes("abort")||n.includes("etimedout")?`${e}

Troubleshooting:
1. The request timed out after ${this.timeout}ms
2. Large PRs may need more time \u2014 reduce 'batch-size'
3. Check that your LiteLLM proxy (${ge}) is reachable from the runner`:n.includes("fetch")||n.includes("network")||n.includes("econnrefused")||n.includes("enotfound")?`${e}

Troubleshooting:
1. Network connectivity issue \u2014 check internet connection
2. Verify your LiteLLM proxy (${ge}) is accessible from the runner
3. Check if a firewall or proxy is blocking the request`:n.includes("json")||n.includes("parse")?`${e}

Troubleshooting:
1. The upstream model did not return valid JSON
2. Some models ignore response_format \u2014 try openrouter/google/gemini-3.7-flash or openrouter/openai/gpt-4o-mini
3. Reduce 'batch-size' so the prompt fits within the model's context window`:`${e}

Troubleshooting:
1. Provider: LiteLLM (${ge})
2. Model: ${this.model}
3. Timeout: ${this.timeout}ms
4. Check your LiteLLM proxy logs for more details`}};function Kn(t,e){switch(t){case"gemini":{if(!("apiKey"in e)||!e.apiKey)throw new y("Gemini provider requires an API key",void 0,!1);return new We(e)}case"ollama":return new Ke(e);case"openrouter":{if(!("apiKey"in e)||!e.apiKey)throw new y("OpenRouter provider requires an API key",void 0,!1);return new Xe(e)}case"litellm":{if(!("apiKey"in e)||!e.apiKey)throw new y("LiteLLM provider requires an API key",void 0,!1);return new Ye(e)}default:{let n=t;throw new y(`Unknown LLM provider: ${String(n)}. Supported providers: gemini, ollama, openrouter, litellm`,void 0,!1)}}}function Ve(t){switch(t){case"gemini":return"gemini-3.7-flash";case"ollama":return"minimax-m2.7:cloud";case"openrouter":return"google/gemini-3.7-flash";case"litellm":return"openrouter/google/gemini-3.7-flash";default:return"gemini-3.7-flash"}}function qn(t,e,n,i){switch(t){case"gemini":return{apiKey:e??"",model:n??Ve(t)};case"ollama":{let r=i.replace(/\/+$/,"").toLowerCase();if(!e&&r==="https://ollama.com")throw new y("Ollama Cloud requires an API key. Get your key from https://ollama.com/settings/keys",void 0,!1);return{baseUrl:i,model:n??Ve(t),...e?{apiKey:e}:{}}}case"openrouter":{if(!e)throw new y("OpenRouter requires an API key. Get your key from https://openrouter.ai/keys",void 0,!1);return{apiKey:e,model:n??Ve(t)}}case"litellm":{if(!e)throw new y("LiteLLM requires an API key. Set the master key or a virtual key from your LiteLLM proxy.",void 0,!1);return{apiKey:e,model:n??Ve(t)}}default:throw new y(`Unknown provider: ${t}`,void 0,!1)}}async function ps(){(process.argv.includes("--help")||process.argv.includes("-h"))&&(zt(),process.exit(0));let t;try{t=qt()}catch(m){console.error(`
[ax-review] Configuration error: ${m instanceof Error?m.message:String(m)}
`),console.error("Run with --help for usage information."),process.exit(1)}Nt(t.verbose);let e=new Date;console.log(`
ax-review local audit`),t.configFile&&console.log(` Config     : ${t.configFile}`),console.log(` Repository : ${t.repoPath}`),console.log(` Provider   : ${t.llmProvider}${t.model?` / ${t.model}`:""}`),console.log(` WCAG levels: ${t.wcagLevels.join(", ")}`),console.log(` Format(s)  : ${t.reportFormats.join(", ")}`),console.log(` Output     : ${t.outputFile}`),t.createPr?console.log(" Fix mode   : apply-fixes + create draft PR via gh"):t.applyFixes&&console.log(" Fix mode   : apply-fixes (local review only)"),console.log(""),console.log("> Collecting files...");let n=t.outputFile.replace(/\.(md|json|html)$/i,""),i=[t.outputFile,`${n}.md`,`${n}.json`,`${n}.html`],r=tn({repoPath:t.repoPath,includePaths:t.includePaths,excludePaths:t.excludePaths,maxFiles:t.maxFiles,verbose:t.verbose,ignoreFiles:i}),s=r.skippedByInclude+r.skippedByExclude+r.skippedByPattern+r.skippedByType+r.skippedOther;if(console.log(`  Found ${r.files.length} files to analyze (${r.totalDiscovered} discovered, ${s} skipped)`),r.files.length===0&&(console.error(`
  No web files found matching the given criteria. Nothing to analyze.`),console.error(` Tip: Use --include to specify file patterns, or check your --repo path.
`),process.exit(1)),t.createPr)try{hn(t.repoPath,{prBase:t.prBase,prBranch:t.prBranch})}catch(m){console.error(`
[ax-review] PR preflight failed: ${m instanceof Error?m.message:String(m)}
`),process.exit(1)}console.log("> Initializing LLM client...");let o;try{let m=qn(t.llmProvider,t.apiKey,t.model,t.ollamaUrl);o=Kn(t.llmProvider,m),console.log(`  ${t.llmProvider} client ready.`)}catch(m){console.error(`
[ax-review] LLM initialization failed: ${m instanceof Error?m.message:String(m)}`),process.exit(1)}console.log(`> Running audit across ${r.files.length} files...`);let l;try{l=await cn(r,o,t)}catch(m){console.error(`
[ax-review] Audit failed unexpectedly: ${m instanceof Error?m.message:String(m)}`),m instanceof Error&&m.stack&&t.verbose&&console.error(m.stack),process.exit(1)}let a=Pe(l.issues,t.wcagLevels),u=Me(a),b=new Set(r.files.map(m=>m.filename)),f,p,h;if(t.applyFixes&&a.length>0&&l.successfulBatches>0){if(console.log(`> Applying accessibility fixes across ${a.length} issue(s)...`),f=await un(a,o,t,b),t.createPr)if(f.modifiedFiles.length>0){console.log("> Creating branch, committing fixes, and opening draft PR via gh...");try{p=gn(t.repoPath,f,{branchName:t.prBranch,baseBranch:t.prBase,provider:t.llmProvider,model:t.model})}catch(m){h=m}}else console.warn("[pr] \u26A0\uFE0F  No files were modified by automatic fixes; skipping draft PR creation.")}else t.applyFixes&&a.length===0&&l.successfulBatches>0&&console.log("> No accessibility issues to fix.");let v=new Date;console.log("> Writing report...");let S=An({result:l,collection:r,config:t,startedAt:e,finishedAt:v,...f?{fixResult:f}:{},...p?{prResult:p}:{}});h&&(console.error(`
[ax-review] ${h instanceof Error?h.message:String(h)}
`),process.exit(1));let T=v.getTime()-e.getTime(),_=we();if(console.log(""),console.log("\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 LLM Usage Summary \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"),console.log(`Provider: ${_.provider}`),console.log(`Model: ${_.model}`),console.log(`Prompt Tokens: ${_.promptTokens}`),console.log(`Completion Tokens: ${_.completionTokens}`),console.log(`Total Tokens: ${_.totalTokens}`),console.log("\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"),console.log(""),console.log("\u2500\u2500\u2500\u2500\u2500\u2500\u2500 A11y Audit Summary \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"),console.log(` Total issues : ${u.total}`),console.log(` Violations   : ${u.violations}`),console.log(` Suggestions  : ${u.goodPractices}`),console.log(` Batches      : ${l.successfulBatches}/${l.totalBatches} succeeded`),console.log(` Duration     : ${(T/1e3).toFixed(1)} s`),console.log("\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"),S.length===1)console.log(`
 Report written to: ${S[0]}
`);else{console.log(`
 Reports written to:`);for(let m of S)console.log(` - ${m}`);console.log("")}f&&(console.log("\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Fix Summary \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"),console.log(` Files modified : ${f.modifiedFiles.length}`),console.log(` Fixes applied  : ${f.appliedFixes.length}`),console.log(` Fixes skipped  : ${f.skippedFixes.length}`),f.failedFiles.length>0&&console.log(` Files failed   : ${f.failedFiles.length}`),f.modifiedFiles.length>0&&!p?.created&&console.log(" Review local edits with: git diff"),console.log(`\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`)),p?.created&&(console.log("\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Draft PR Summary \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"),console.log(` Branch  : ${p.branch}`),console.log(` Commit  : ${p.commitSha}`),console.log(` Draft PR: ${p.prUrl}`),console.log(`\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`)),l.failedBatches.length>0&&console.warn(` \u26A0\uFE0F  ${l.failedBatches.length} batch(es) failed. Some files may not have been analyzed.`),(l.totalBatches===0||l.failedBatches.length>0&&l.successfulBatches===0)&&(console.error(`
[ax-review] Analysis did not complete: no batches were processed.
`),process.exit(1));let O=f!==void 0&&(f.appliedFixes.length===0||f.skippedFixes.length>0||f.failedFiles.length>0);u.violations>0&&(!f||O)&&process.exit(2)}ps().catch(t=>{console.error(`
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
