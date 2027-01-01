#!/usr/bin/env node
"use strict";var Ci=Object.create;var Vt=Object.defineProperty;var Ii=Object.getOwnPropertyDescriptor;var Ti=Object.getOwnPropertyNames;var Li=Object.getPrototypeOf,_i=Object.prototype.hasOwnProperty;var $i=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var Oi=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Ti(e))!_i.call(t,r)&&r!==n&&Vt(t,r,{get:()=>e[r],enumerable:!(i=Ii(e,r))||i.enumerable});return t};var D=(t,e,n)=>(n=t!=null?Ci(Li(t)):{},Oi(e||!t||!t.__esModule?Vt(n,"default",{value:t,enumerable:!0}):n,t));var _t=$i((et,ri)=>{(function(t,e){typeof et=="object"&&typeof ri<"u"?e(et):typeof define=="function"&&define.amd?define(["exports"],e):e(t.WHATWGFetch={})})(et,(function(t){"use strict";var e=typeof globalThis<"u"&&globalThis||typeof self<"u"&&self||typeof global<"u"&&global||{},n={searchParams:"URLSearchParams"in e,iterable:"Symbol"in e&&"iterator"in Symbol,blob:"FileReader"in e&&"Blob"in e&&(function(){try{return new Blob,!0}catch{return!1}})(),formData:"FormData"in e,arrayBuffer:"ArrayBuffer"in e};function i(c){return c&&DataView.prototype.isPrototypeOf(c)}if(n.arrayBuffer)var r=["[object Int8Array]","[object Uint8Array]","[object Uint8ClampedArray]","[object Int16Array]","[object Uint16Array]","[object Int32Array]","[object Uint32Array]","[object Float32Array]","[object Float64Array]"],s=ArrayBuffer.isView||function(c){return c&&r.indexOf(Object.prototype.toString.call(c))>-1};function o(c){if(typeof c!="string"&&(c=String(c)),/[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(c)||c==="")throw new TypeError('Invalid character in header field name: "'+c+'"');return c.toLowerCase()}function l(c){return typeof c!="string"&&(c=String(c)),c}function a(c){var u={next:function(){var h=c.shift();return{done:h===void 0,value:h}}};return n.iterable&&(u[Symbol.iterator]=function(){return u}),u}function d(c){this.map={},c instanceof d?c.forEach(function(u,h){this.append(h,u)},this):Array.isArray(c)?c.forEach(function(u){if(u.length!=2)throw new TypeError("Headers constructor: expected name/value pair to be length 2, found"+u.length);this.append(u[0],u[1])},this):c&&Object.getOwnPropertyNames(c).forEach(function(u){this.append(u,c[u])},this)}d.prototype.append=function(c,u){c=o(c),u=l(u);var h=this.map[c];this.map[c]=h?h+", "+u:u},d.prototype.delete=function(c){delete this.map[o(c)]},d.prototype.get=function(c){return c=o(c),this.has(c)?this.map[c]:null},d.prototype.has=function(c){return this.map.hasOwnProperty(o(c))},d.prototype.set=function(c,u){this.map[o(c)]=l(u)},d.prototype.forEach=function(c,u){for(var h in this.map)this.map.hasOwnProperty(h)&&c.call(u,this.map[h],h,this)},d.prototype.keys=function(){var c=[];return this.forEach(function(u,h){c.push(h)}),a(c)},d.prototype.values=function(){var c=[];return this.forEach(function(u){c.push(u)}),a(c)},d.prototype.entries=function(){var c=[];return this.forEach(function(u,h){c.push([h,u])}),a(c)},n.iterable&&(d.prototype[Symbol.iterator]=d.prototype.entries);function y(c){if(!c._noBody){if(c.bodyUsed)return Promise.reject(new TypeError("Already read"));c.bodyUsed=!0}}function b(c){return new Promise(function(u,h){c.onload=function(){u(c.result)},c.onerror=function(){h(c.error)}})}function f(c){var u=new FileReader,h=b(u);return u.readAsArrayBuffer(c),h}function A(c){var u=new FileReader,h=b(u),m=/charset=([A-Za-z0-9_-]+)/.exec(c.type),S=m?m[1]:"utf-8";return u.readAsText(c,S),h}function w(c){for(var u=new Uint8Array(c),h=new Array(u.length),m=0;m<u.length;m++)h[m]=String.fromCharCode(u[m]);return h.join("")}function I(c){if(c.slice)return c.slice(0);var u=new Uint8Array(c.byteLength);return u.set(new Uint8Array(c)),u.buffer}function L(){return this.bodyUsed=!1,this._initBody=function(c){this.bodyUsed=this.bodyUsed,this._bodyInit=c,c?typeof c=="string"?this._bodyText=c:n.blob&&Blob.prototype.isPrototypeOf(c)?this._bodyBlob=c:n.formData&&FormData.prototype.isPrototypeOf(c)?this._bodyFormData=c:n.searchParams&&URLSearchParams.prototype.isPrototypeOf(c)?this._bodyText=c.toString():n.arrayBuffer&&n.blob&&i(c)?(this._bodyArrayBuffer=I(c.buffer),this._bodyInit=new Blob([this._bodyArrayBuffer])):n.arrayBuffer&&(ArrayBuffer.prototype.isPrototypeOf(c)||s(c))?this._bodyArrayBuffer=I(c):this._bodyText=c=Object.prototype.toString.call(c):(this._noBody=!0,this._bodyText=""),this.headers.get("content-type")||(typeof c=="string"?this.headers.set("content-type","text/plain;charset=UTF-8"):this._bodyBlob&&this._bodyBlob.type?this.headers.set("content-type",this._bodyBlob.type):n.searchParams&&URLSearchParams.prototype.isPrototypeOf(c)&&this.headers.set("content-type","application/x-www-form-urlencoded;charset=UTF-8"))},n.blob&&(this.blob=function(){var c=y(this);if(c)return c;if(this._bodyBlob)return Promise.resolve(this._bodyBlob);if(this._bodyArrayBuffer)return Promise.resolve(new Blob([this._bodyArrayBuffer]));if(this._bodyFormData)throw new Error("could not read FormData body as blob");return Promise.resolve(new Blob([this._bodyText]))}),this.arrayBuffer=function(){if(this._bodyArrayBuffer){var c=y(this);return c||(ArrayBuffer.isView(this._bodyArrayBuffer)?Promise.resolve(this._bodyArrayBuffer.buffer.slice(this._bodyArrayBuffer.byteOffset,this._bodyArrayBuffer.byteOffset+this._bodyArrayBuffer.byteLength)):Promise.resolve(this._bodyArrayBuffer))}else{if(n.blob)return this.blob().then(f);throw new Error("could not read as ArrayBuffer")}},this.text=function(){var c=y(this);if(c)return c;if(this._bodyBlob)return A(this._bodyBlob);if(this._bodyArrayBuffer)return Promise.resolve(w(this._bodyArrayBuffer));if(this._bodyFormData)throw new Error("could not read FormData body as text");return Promise.resolve(this._bodyText)},n.formData&&(this.formData=function(){return this.text().then(v)}),this.json=function(){return this.text().then(JSON.parse)},this}var g=["CONNECT","DELETE","GET","HEAD","OPTIONS","PATCH","POST","PUT","TRACE"];function p(c){var u=c.toUpperCase();return g.indexOf(u)>-1?u:c}function R(c,u){if(!(this instanceof R))throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');u=u||{};var h=u.body;if(c instanceof R){if(c.bodyUsed)throw new TypeError("Already read");this.url=c.url,this.credentials=c.credentials,u.headers||(this.headers=new d(c.headers)),this.method=c.method,this.mode=c.mode,this.signal=c.signal,!h&&c._bodyInit!=null&&(h=c._bodyInit,c.bodyUsed=!0)}else this.url=String(c);if(this.credentials=u.credentials||this.credentials||"same-origin",(u.headers||!this.headers)&&(this.headers=new d(u.headers)),this.method=p(u.method||this.method||"GET"),this.mode=u.mode||this.mode||null,this.signal=u.signal||this.signal||(function(){if("AbortController"in e){var x=new AbortController;return x.signal}})(),this.referrer=null,(this.method==="GET"||this.method==="HEAD")&&h)throw new TypeError("Body not allowed for GET or HEAD requests");if(this._initBody(h),(this.method==="GET"||this.method==="HEAD")&&(u.cache==="no-store"||u.cache==="no-cache")){var m=/([?&])_=[^&]*/;if(m.test(this.url))this.url=this.url.replace(m,"$1_="+new Date().getTime());else{var S=/\?/;this.url+=(S.test(this.url)?"&":"?")+"_="+new Date().getTime()}}}R.prototype.clone=function(){return new R(this,{body:this._bodyInit})};function v(c){var u=new FormData;return c.trim().split("&").forEach(function(h){if(h){var m=h.split("="),S=m.shift().replace(/\+/g," "),x=m.join("=").replace(/\+/g," ");u.append(decodeURIComponent(S),decodeURIComponent(x))}}),u}function T(c){var u=new d,h=c.replace(/\r?\n[\t ]+/g," ");return h.split("\r").map(function(m){return m.indexOf(`
`)===0?m.substr(1,m.length):m}).forEach(function(m){var S=m.split(":"),x=S.shift().trim();if(x){var K=S.join(":").trim();try{u.append(x,K)}catch(W){console.warn("Response "+W.message)}}}),u}L.call(R.prototype);function C(c,u){if(!(this instanceof C))throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');if(u||(u={}),this.type="default",this.status=u.status===void 0?200:u.status,this.status<200||this.status>599)throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");this.ok=this.status>=200&&this.status<300,this.statusText=u.statusText===void 0?"":""+u.statusText,this.headers=new d(u.headers),this.url=u.url||"",this._initBody(c)}L.call(C.prototype),C.prototype.clone=function(){return new C(this._bodyInit,{status:this.status,statusText:this.statusText,headers:new d(this.headers),url:this.url})},C.error=function(){var c=new C(null,{status:200,statusText:""});return c.ok=!1,c.status=0,c.type="error",c};var P=[301,302,303,307,308];C.redirect=function(c,u){if(P.indexOf(u)===-1)throw new RangeError("Invalid status code");return new C(null,{status:u,headers:{location:c}})},t.DOMException=e.DOMException;try{new t.DOMException}catch{t.DOMException=function(u,h){this.message=u,this.name=h;var m=Error(u);this.stack=m.stack},t.DOMException.prototype=Object.create(Error.prototype),t.DOMException.prototype.constructor=t.DOMException}function _(c,u){return new Promise(function(h,m){var S=new R(c,u);if(S.signal&&S.signal.aborted)return m(new t.DOMException("Aborted","AbortError"));var x=new XMLHttpRequest;function K(){x.abort()}x.onload=function(){var F={statusText:x.statusText,headers:T(x.getAllResponseHeaders()||"")};S.url.indexOf("file://")===0&&(x.status<200||x.status>599)?F.status=200:F.status=x.status,F.url="responseURL"in x?x.responseURL:F.headers.get("X-Request-URL");var k="response"in x?x.response:x.responseText;setTimeout(function(){h(new C(k,F))},0)},x.onerror=function(){setTimeout(function(){m(new TypeError("Network request failed"))},0)},x.ontimeout=function(){setTimeout(function(){m(new TypeError("Network request timed out"))},0)},x.onabort=function(){setTimeout(function(){m(new t.DOMException("Aborted","AbortError"))},0)};function W(F){try{return F===""&&e.location.href?e.location.href:F}catch{return F}}if(x.open(S.method,W(S.url),!0),S.credentials==="include"?x.withCredentials=!0:S.credentials==="omit"&&(x.withCredentials=!1),"responseType"in x&&(n.blob?x.responseType="blob":n.arrayBuffer&&(x.responseType="arraybuffer")),u&&typeof u.headers=="object"&&!(u.headers instanceof d||e.Headers&&u.headers instanceof e.Headers)){var q=[];Object.getOwnPropertyNames(u.headers).forEach(function(F){q.push(o(F)),x.setRequestHeader(F,l(u.headers[F]))}),S.headers.forEach(function(F,k){q.indexOf(k)===-1&&x.setRequestHeader(k,F)})}else S.headers.forEach(function(F,k){x.setRequestHeader(k,F)});S.signal&&(S.signal.addEventListener("abort",K),x.onreadystatechange=function(){x.readyState===4&&S.signal.removeEventListener("abort",K)}),x.send(typeof S._bodyInit>"u"?null:S._bodyInit)})}_.polyfill=!0,e.fetch||(e.fetch=_,e.Headers=d,e.Request=R,e.Response=C),t.Headers=d,t.Request=R,t.Response=C,t.fetch=_,Object.defineProperty(t,"__esModule",{value:!0})}))});var ut;function Jt(t){ut=t}function ki(){return ut!==void 0?ut:process.env.AX_VERBOSE==="true"||process.argv.includes("--verbose")}function ue(t){ki()&&console.log(`  [info]  ${t}`)}function re(t){console.warn(`  [warn]  ${typeof t=="string"?t:t.message}`)}function Pi(t){console.error(`  [error] ${typeof t=="string"?t:t.message}`)}function Zt(t){}function Fi(t){throw new Error(typeof t=="string"?t:t.message)}function Mi(t,e){}function Ni(t){return""}function Di(){}function Ui(){}function Bi(){}function ji(){}async function Gi(t,e){return e()}function Wi(){return!1}function Hi(){}function Ki(){return""}var Xi={info:ue,warning:re,error:Pi,debug:Zt,setFailed:Fi,setOutput:Mi,getInput:Ni,exportVariable:Di,addPath:Ui,startGroup:Bi,endGroup:ji,group:Gi,isDebug:Wi,saveState:Hi,getState:Ki};try{let t=require("module"),e=t._load;t._load=function(n,i,r){return n==="@actions/core"?Xi:e.call(this,n,i,r)}}catch{}var Y=D(require("fs")),j=D(require("path"));var M={DEFAULT_BATCH_SIZE:20,DEFAULT_TIMEOUT_MS:6e5,MAX_RETRIES:3,BASE_DELAY_MS:1e3,TEMPERATURE:.1},be={LLM_PROVIDER:"gemini",OUTPUT_MODE:"checks",OLLAMA_URL:"https://ollama.com"};var fe={model:100,apiKey:500,url:2048,filename:255};function Qt(t){let e=t.trim();if(e.length>fe.url)throw new Error(`URL exceeds maximum length of ${fe.url} characters`);let n;try{n=new URL(e)}catch{throw new Error(`Invalid URL: '${e}' is not a valid URL`)}if(n.protocol!=="http:"&&n.protocol!=="https:")throw new Error(`Invalid URL scheme: '${n.protocol}'. Only http: and https: are allowed.`);let i=n.hostname.toLowerCase();if(i==="localhost"||i==="127.0.0.1"||i==="::1"||i==="0.0.0.0")return e;if(zi(i))throw new Error(`URL hostname '${i}' resolves to a private/internal IP address. Access to internal networks is not allowed for security reasons.`);return e}function zi(t){let e=/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/,n=t.match(e);if(n){let i=parseInt(n[1],10),r=parseInt(n[2],10),s=parseInt(n[3],10),o=parseInt(n[4],10);if(i>255||r>255||s>255||o>255)return!1;if(i===10||i===172&&r>=16&&r<=31||i===192&&r===168||i===169&&r===254)return!0}return!!(t.startsWith("fc")||t.startsWith("fd")||t.startsWith("fe80::"))}function en(t,e=20){if(!t)return"";if(t.length>fe.apiKey)throw new Error(`API key exceeds maximum length of ${fe.apiKey} characters`);let n=t.trim();if(n&&n.length<e)throw new Error(`API key appears to be invalid. Expected at least ${e} characters, got ${n.length}.`);if(/[\x00-\x1F\x7F]/.test(n))throw new Error("API key contains invalid control characters");return n}function tn(t){if(!t)return"";let e=t.trim();if(e.length>fe.model)throw new Error(`Model name exceeds maximum length of ${fe.model} characters`);if(!/^[a-zA-Z0-9._:/-]+$/.test(e))throw new Error(`Invalid model name: '${e}'. Only alphanumeric characters, dots, dashes, underscores, colons, and forward slashes are allowed.`);return e}var N={CONFIG_FILE:"AX_CONFIG_FILE",REPO_PATH:"AX_REPO_PATH",BASE_REF:"AX_BASE_REF",INCLUDE_PATHS:"AX_INCLUDE_PATHS",EXCLUDE_PATHS:"AX_EXCLUDE_PATHS",PROVIDER:"AX_LLM_PROVIDER",API_KEY:"AX_API_KEY",MODEL:"AX_MODEL",OLLAMA_URL:"AX_OLLAMA_URL",BATCH_SIZE:"AX_BATCH_SIZE",MAX_FILES:"AX_MAX_FILES",WCAG_LEVELS:"AX_WCAG_LEVELS",REPORT_FORMAT:"AX_REPORT_FORMAT",OUTPUT_FILE:"AX_OUTPUT_FILE",SKIP_SECRET_SCAN:"AX_SKIP_SECRET_SCAN",VERBOSE:"AX_VERBOSE",APPLY_FIXES:"AX_APPLY_FIXES",CREATE_PR:"AX_CREATE_PR",PR_BASE:"AX_PR_BASE",PR_BRANCH:"AX_PR_BRANCH"},qi=["ax-review.json",".ax-review.json"],Yi=new Set(["include","exclude","format"]),Vi=new Set(["skip-secret-scan","verbose","apply-fixes","create-pr","help"]);function Ji(t){let e={},n=0;for(;n<t.length;){let i=t[n];if(i.startsWith("--")){let r=i.indexOf("="),s,o;if(r!==-1?(s=i.slice(2,r),o=i.slice(r+1)):(s=i.slice(2),o=void 0),Vi.has(s)){if(o!==void 0)e[s]=o,n++;else{n++;let a=t[n];a==="true"||a==="false"?(e[s]=a,n++):e[s]="true"}continue}let l=[];for(o!==void 0&&l.push(o),n++;n<t.length&&!t[n].startsWith("--");)l.push(t[n]),n++;if(Yi.has(s)){let a=e[s],d=Array.isArray(a)?a:typeof a=="string"?[a]:[];l.length===0?e[s]=d.length>0?d:"true":e[s]=[...d,...l]}else l.length===0?e[s]="true":(l.length>1&&console.warn(`[config] \u26A0\uFE0F  Flag --${s} expects a single value; ignoring extra argument(s): ${l.slice(1).join(" ")}`),e[s]=l[0])}else n++}return e}function U(t,e){let n=t[e];if(typeof n=="string")return n;if(Array.isArray(n)&&n.length>0)return n[n.length-1]}function pt(t,e){let n=t[e];if(Array.isArray(n))return n;if(typeof n=="string")return[n]}function Ee(t){return t.split(/[\n,]+/).map(e=>e.trim()).filter(Boolean)}function Zi(t,e){let n,i=!1;if(t){if(n=j.resolve(t),!Y.existsSync(n))throw new Error(`Config file not found: ${n}`)}else for(let s of qi){let o=j.join(e,s);if(Y.existsSync(o)){n=o,i=!0;break}}if(!n)return;let r;try{let s=Y.readFileSync(n,"utf-8");r=JSON.parse(s)}catch(s){throw new Error(`Failed to parse config file "${n}": ${s instanceof Error?s.message:String(s)}`)}if(typeof r!="object"||r===null||Array.isArray(r))throw new Error(`Config file "${n}" must contain a JSON object.`);return{filePath:n,dir:j.dirname(n),isAutoDiscovered:i,data:r}}function Pe(t,e,n){if(t)for(let i of e){if(!Object.prototype.hasOwnProperty.call(t,i))continue;let r=n(t[i]);if(r!==void 0)return r}}function Ae(t,...e){return Pe(t,e,n=>typeof n=="string"&&n.trim()!==""?n.trim():void 0)}function Oe(t,...e){return Pe(t,e,n=>{if(Array.isArray(n)){let i=n.map(r=>String(r).trim()).filter(Boolean);return i.length>0?i:void 0}if(typeof n=="string"){let i=Ee(n);return i.length>0?i:void 0}})}function nn(t,...e){return Pe(t,e,n=>{if(typeof n=="number"&&Number.isFinite(n))return String(n);if(typeof n=="string"&&n.trim()!=="")return n.trim()})}function on(t,...e){return Pe(t,e,n=>{if(typeof n=="boolean")return String(n);if(typeof n=="string"&&n.trim()!=="")return n.trim()})}function ke(t,e){let n=j.relative(e,t);return n===""||!n.startsWith("..")&&!j.isAbsolute(n)}function Qi(t){switch(t){case"gemini":return process.env.GEMINI_API_KEY;case"openrouter":return process.env.OPENROUTER_API_KEY;case"ollama":return process.env.OLLAMA_API_KEY;case"litellm":return process.env.LITELLM_API_KEY}}function an(t=process.argv.slice(2)){let e=Ji(t),n=U(e,"config")??process.env[N.CONFIG_FILE],i=U(e,"repo")??process.env[N.REPO_PATH],r=i?j.resolve(i):process.cwd(),s=Zi(n,r),o=s?.data,l=U(e,"repo")??process.env[N.REPO_PATH],a=Ae(o,"repo","repoPath"),d=process.cwd();if(l)d=j.resolve(l);else if(a&&s){let H=j.resolve(s.dir,a);if(s.isAutoDiscovered&&!ke(H,s.dir))throw new Error(`Auto-discovered config "${s.filePath}" cannot set "repo" outside its directory. Pass --repo or --config explicitly.`);d=H}if(!Y.existsSync(d)||!Y.statSync(d).isDirectory())throw new Error(`Repository path does not exist or is not a directory: ${d}`);let y=U(e,"base")??process.env[N.BASE_REF],b=o?.base;if(y===void 0&&b!==void 0&&(typeof b!="string"||b.trim()===""))throw new Error('"base" in the config file must be a Git ref such as "origin/main". Remove it to audit whole files.');let f=(y??b)?.trim();if(f==="")throw new Error("--base / AX_BASE_REF is empty. Pass a Git ref such as origin/main, or remove it to audit whole files.");let A=pt(e,"include"),w=process.env[N.INCLUDE_PATHS],L=(A??(w!==void 0?Ee(w):void 0)??Oe(o,"include","includePaths")??[]).map(H=>H.trim()).filter(Boolean),g=pt(e,"exclude"),p=process.env[N.EXCLUDE_PATHS],v=(g??(p!==void 0?Ee(p):void 0)??Oe(o,"exclude","excludePaths")??[]).map(H=>H.trim()).filter(Boolean),T=ve(s,"provider","--provider, AX_LLM_PROVIDER, or --config explicitly to override","provider","llmProvider"),C=U(e,"provider")??process.env[N.PROVIDER]??T??be.LLM_PROVIDER,P=tr(C);Ae(o,"apiKey")&&!s?.isAutoDiscovered&&console.warn('[config] \u26A0\uFE0F "apiKey" found in config file. Prefer AX_API_KEY env var or --api-key so secrets are not committed to Git.');let c=ve(s,"apiKey","--api-key, AX_API_KEY, or --config explicitly","apiKey"),u=U(e,"api-key")??process.env[N.API_KEY]??Qi(P)??c??"",h=en(u,P==="gemini"?20:10)||void 0,m=U(e,"model")??process.env[N.MODEL]??Ae(o,"model")??"",S=tn(m)||void 0,x=ve(s,"ollamaUrl","--ollama-url or --config explicitly to override","ollamaUrl"),K=U(e,"ollama-url")??process.env[N.OLLAMA_URL]??x??be.OLLAMA_URL,W=Qt(K),q=U(e,"batch-size")??process.env[N.BATCH_SIZE]??nn(o,"batchSize")??String(M.DEFAULT_BATCH_SIZE),F=nr("batch-size",q,M.DEFAULT_BATCH_SIZE),k=U(e,"max-files")??process.env[N.MAX_FILES]??nn(o,"maxFiles")??"0",at=ir("max-files",k,0),Bt=Oe(o,"wcagLevels")?.join(","),di=U(e,"wcag-levels")??process.env[N.WCAG_LEVELS]??Bt??"A,AA,AAA",ui=rr(di),fi=pt(e,"format"),jt=process.env[N.REPORT_FORMAT],pi=fi??(jt!==void 0?Ee(jt):void 0)??Oe(o,"format","reportFormat","formats","reportFormats")??["md"],de=er(pi),lt=U(e,"output")??process.env[N.OUTPUT_FILE],ct=Ae(o,"output","outputFile"),dt=`a11y-report.${de.length===1?de[0]:"md"}`,ye=j.resolve(dt);if(lt)ye=rn(lt,process.cwd(),dt);else if(ct&&s){let H=rn(ct,s.dir,dt);if(s.isAutoDiscovered&&!ke(H,s.dir))throw new Error(`Auto-discovered config "${s.filePath}" cannot set "output" outside its directory. Pass --output or --config explicitly.`);ye=H}let hi=!!(lt||ct&&s),Gt=ye.match(/\.(md|json|html)$/i);if(hi&&de.length===1&&Gt){let H=`.${de[0]}`,Yt=Gt[0].toLowerCase();if(Yt!==H)throw new Error(`Output path "${ye}" has extension "${Yt}" which conflicts with --format ${de[0]}. Use "${H}" or pass a directory path.`)}let gi=ht(s,"skipSecretScan","--skip-secret-scan or --config explicitly to disable"),mi=U(e,"skip-secret-scan")??process.env[N.SKIP_SECRET_SCAN]??gi??"false",yi=we(mi),Wt=U(e,"verbose")??process.env[N.VERBOSE]??on(o,"verbose")??"false",bi=we(Wt)||Wt==="",vi=ht(s,"applyFixes","--apply-fixes or --config explicitly"),Ai=ht(s,"createPr","--create-pr or --config explicitly"),wi=ve(s,"prBase","--pr-base or --config explicitly","prBase"),Ei=ve(s,"prBranch","--pr-branch or --config explicitly","prBranch"),Ri=U(e,"create-pr")??process.env[N.CREATE_PR]??Ai??"false",Ht=we(Ri),xi=U(e,"apply-fixes")??process.env[N.APPLY_FIXES]??vi??"false",Si=Ht||we(xi),Kt=U(e,"pr-base")??process.env[N.PR_BASE]??wi,Xt=Kt!==void 0?sn(Kt,"pr-base"):void 0,zt=U(e,"pr-branch")??process.env[N.PR_BRANCH]??Ei,qt=zt!==void 0?sn(zt,"pr-branch"):void 0;return or(P,h,W),{repoPath:d,...f!==void 0?{baseRef:f}:{},includePaths:L,excludePaths:v,llmProvider:P,...h!==void 0?{apiKey:h}:{},...S!==void 0?{model:S}:{},ollamaUrl:W,batchSize:F,maxFiles:at,wcagLevels:ui,reportFormats:de,outputFile:ye,skipSecretScan:yi,verbose:bi,applyFixes:Si,createPr:Ht,...Xt!==void 0?{prBase:Xt}:{},...qt!==void 0?{prBranch:qt}:{},...s?{configFile:s.filePath}:{}}}function we(t){let e=t.trim().toLowerCase();return e==="true"||e==="1"||e==="yes"}function ve(t,e,n,...i){let r=Ae(t?.data,...i);if(r&&t?.isAutoDiscovered){console.warn(`[config] \u26A0\uFE0F Ignoring "${e}" in auto-discovered "${t.filePath}". Pass ${n}.`);return}return r}function ht(t,e,n){let i=on(t?.data,e);if(i!==void 0&&we(i)&&t?.isAutoDiscovered){console.warn(`[config] \u26A0\uFE0F Ignoring "${e}" in auto-discovered "${t.filePath}". Pass ${n}.`);return}return i}function rn(t,e,n){let i=j.resolve(e,t);return t.endsWith("/")||t.endsWith("\\")||Y.existsSync(i)&&Y.statSync(i).isDirectory()?j.join(i,n):i}function er(t){let e=t.flatMap(r=>Ee(r)),n=[],i=r=>{n.includes(r)||n.push(r)};for(let r of e){let s=r.toLowerCase().trim();if(s==="md"||s==="markdown")i("md");else if(s==="json"||s==="html")i(s);else if(s==="all")i("md"),i("json"),i("html");else throw new Error(`Invalid --format "${r}". Must be one or more of: md, json, html, or all`)}return n.length===0?["md"]:n}function tr(t){let e=t.toLowerCase().trim();if(e==="gemini"||e==="ollama"||e==="openrouter"||e==="litellm")return e;throw new Error(`Invalid --provider "${t}". Must be one of: gemini, ollama, openrouter, litellm`)}function nr(t,e,n){let i=parseInt(e,10);return isNaN(i)||i<=0?(console.warn(`[config] Invalid value for --${t}: "${e}". Using default ${n}.`),n):i}function ir(t,e,n){let i=parseInt(e,10);return isNaN(i)||i<0?(console.warn(`[config] Invalid value for --${t}: "${e}". Using default ${n}.`),n):i}function rr(t){let e=["A","AA","AAA"],n=t.split(",").map(i=>i.trim().toUpperCase()).filter(i=>e.includes(i));return n.length===0?(console.warn("[config] No valid WCAG levels found. Defaulting to A, AA, AAA."),["A","AA","AAA"]):n}function sr(t){return t.replace(/\/+$/,"").toLowerCase()===be.OLLAMA_URL.toLowerCase()}function or(t,e,n=be.OLLAMA_URL){if(t==="gemini"&&!e)throw new Error(`API key required for Gemini. Set --api-key or the AX_API_KEY / GEMINI_API_KEY env var.
Get a key at https://aistudio.google.com/apikey`);if(t==="openrouter"&&!e)throw new Error(`API key required for OpenRouter. Set --api-key or AX_API_KEY / OPENROUTER_API_KEY env var.
Get a key at https://openrouter.ai/keys`);if(t==="litellm"&&!e)throw new Error("API key required for LiteLLM. Set --api-key or AX_API_KEY / LITELLM_API_KEY env var.");if(t==="ollama"&&!e&&sr(n))throw new Error(`API key required for Ollama Cloud. Set --api-key or AX_API_KEY / OLLAMA_API_KEY env var,
or pass a self-hosted --ollama-url (e.g. http://localhost:11434).
Get a cloud key at https://ollama.com/settings/keys`)}function sn(t,e){let n=t.trim();if(n.length===0||n.startsWith("-")||n.endsWith("/")||n.endsWith(".lock")||n.includes("..")||n.includes("@{")||/[\x00-\x20\x7f~^:?*\[\\]/.test(n))throw new Error(`Invalid Git branch name for --${e}: "${t}"`);return n}function ln(){console.log(`
ax-review \u2014 local repository accessibility audit

Usage:
  ax-review [options]
  npx tsx path/to/build-file.js [options]

Options:
  --config <file>          Path to JSON config file (auto-loads ax-review.json / .ax-review.json)
  --repo <path>            Root of the repository to audit (default: cwd)
  --base <ref>             Review only changes since this Git ref (e.g. origin/main), including
                           uncommitted and untracked files, with the same prompt as the GitHub Action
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
  AX_CONFIG_FILE, AX_REPO_PATH, AX_BASE_REF, AX_INCLUDE_PATHS, AX_EXCLUDE_PATHS,
  AX_LLM_PROVIDER, AX_API_KEY, AX_MODEL, AX_OLLAMA_URL, AX_BATCH_SIZE,
  AX_MAX_FILES, AX_WCAG_LEVELS, AX_REPORT_FORMAT, AX_OUTPUT_FILE,
  AX_APPLY_FIXES, AX_CREATE_PR, AX_PR_BASE, AX_PR_BRANCH,
  AX_SKIP_SECRET_SCAN, AX_VERBOSE

  GEMINI_API_KEY, OPENROUTER_API_KEY, OLLAMA_API_KEY, LITELLM_API_KEY are also
  checked based on the active provider.
`.trim())}var pe=D(require("fs")),X=D(require("path"));var ar=["html","htm","xhtml","jsx","tsx","vue","svelte","astro","erb","ejs","hbs","mustache","pug","php","blade.php","cshtml","vbhtml","jsp","jspx","twig","liquid","css","scss","sass","less","styl","md","mdx"],lr=["js","ts","mjs","cjs","py","rb","java"],cr=new Set(ar),dr=new Set(lr);var dn=[/node_modules\//,/\.min\.(js|css)$/,/\.d\.ts$/,/package(-lock)?\.json$/,/yarn\.lock$/,/\.snap$/,/__snapshots__\//,/\.svg$/,/\.svgz$/,/__tests__\//,/\.test\.(js|ts|jsx|tsx|py|rb)$/,/\.spec\.(js|ts|jsx|tsx|py|rb)$/,/test\.(js|ts|jsx|tsx|py|rb)$/,/spec\.(js|ts|jsx|tsx|py|rb)$/,/\.env(\.|$)/,/\.xml$/,/\.xsl$/,/\.xslt$/,/tsconfig/,/\.config\.(js|ts|json|mjs|cjs)$/,/config\.(js|ts|json)$/,/babel\.config\.(js|ts|json)$/,/webpack\.config\.(js|ts)$/,/vite\.config\.(js|ts)$/,/rollup\.config\.(js|ts)$/,/jest\.config\.(js|ts)$/,/vitest\.config\.(js|ts)$/,/eslint/i,/prettier/i,/playwright\.config\.(js|ts)$/,/cypress\.config\.(js|ts)$/,/\.generated\./,/__generated__\//,/dist\//,/build\//,/\.next\//,/\.map$/,/coverage\//,/migrations?\//,/types\//,/@types\//,/api\//,/server\//,/backend\//,/\.github$/,/\.gitlab-ci\.yml$/,/\.travis\.yml$/,/Jenkinsfile$/,/docs\/config\//],ur=[/<[A-Z][a-zA-Z]*[\s>]/,/<[a-z][a-z0-9]*[\s>\/>]/i,/className\s*[=:>\{]/i,/class\s*=\s*["'`{]/i,/style\s*=\s*[{"]/i,/jsx\s*[=:>\{]/i,/html\s*[`'"]/,/ReactDOM/i,/createRoot\s*\(/i,/@Component\s*\(/i,/template\s*:\s*[<{/"`]/i,/render\s*\(\s*\)\s*\{[\s\S]*return\s*\(/i,/\{\%\s*.+?\s*\%\}/,/\{\{.+?\}\}/,/<\?.*?\?>/,/<%\s*.+?\s*%>/,/@php/i,/@if\s*\(/i,/v-if|v-for|v-bind|v-on/i,/ng-if|ng-for|ng-bind|ng-click/i,/svelte:head|svelte:window/i];function gt(t){let e=t.split(".");if(e.length<2)return"";let n=e[e.length-1];return n?n.toLowerCase():""}function cn(t){let e=t.split(`
`).filter(n=>n.startsWith("+")&&!n.startsWith("+++")).join(`
`);return ur.some(n=>n.test(e))}function fr(t){if(!t.patch||t.patch.trim()==="")return!1;let e=t.filename,n=gt(e);return cr.has(n)?!0:(dr.has(n),cn(t.patch))}function pr(t){return!t.patch||t.patch.trim()===""?!0:dn.some(e=>e.test(t.filename))}function Fe(t){return dn.some(e=>e.test(t))}function Me(t){return t.filter(e=>pr(e)?!1:fr(e))}var hr=new Set(["md","yml","yaml"]);function mt(t){let e=t.match(/\{([^}]+)\}/);if(!e)return[t];let n=t.slice(0,e.index),i=t.slice(e.index+e[0].length);return e[1].split(",").flatMap(r=>mt(n+r+i))}function gr(t,e){let n=new RegExp(`\\.${e}$`,"i");return t.flatMap(i=>mt(i.trim())).some(i=>n.test(i))}var Ne=2*1024*1024,mr=new Set(["node_modules",".git",".svn",".hg","dist","build",".next",".nuxt","coverage","__pycache__",".cache",".parcel-cache","vendor"]);function un(t,e){let n=e.replace(/\\/g,"/"),i=t.trim().replace(/\\/g,"/").replace(/^(\.\/)+/,"").replace(/^\/+/,"");if(!i)return!1;let r=mt(i);if(r.length>1||r[0]!==i)return r.some(d=>un(d,n));let s=/[*?]/.test(i);if(!s&&i.endsWith("/")){let d=i.slice(0,-1);return d.length>0&&n.startsWith(`${d}/`)}if(!s)return n===i||n.startsWith(`${i}/`)?!0:i.includes("/")?!1:X.basename(n)===i||n.includes(`/${i}/`);let o="",l=0;for(;l<i.length;){let d=i[l];d==="*"&&i[l+1]==="*"?(o+=".*",l+=2,i[l]==="/"&&l++):d==="*"?(o+="[^/]*",l++):d==="?"?(o+="[^/]",l++):(o+=d.replace(/[.+^${}()|[\]\\]/g,"\\$&"),l++)}let a=new RegExp(`^${o}$`);return!i.includes("/")&&!i.includes("**")?a.test(X.basename(n)):a.test(n)}function Re(t,e){return t.some(n=>un(n,e))}function yt(t,e){return new Set(t.map(n=>(X.isAbsolute(n)?X.relative(e,n):n).replace(/\\/g,"/").replace(/^\.\//,"")).filter(n=>n&&!n.startsWith("..")))}function fn(t,e,n){let i;try{i=pe.readdirSync(t,{withFileTypes:!0})}catch{return}for(let r of i)if(r.isDirectory()){if(mr.has(r.name))continue;fn(X.join(t,r.name),e,n)}else r.isFile()&&n.push(X.join(t,r.name))}function pn(t){let{repoPath:e,includePaths:n,excludePaths:i,maxFiles:r,verbose:s,ignoreFiles:o=[]}=t,l=yt(o,e),a=[];fn(e,e,a);let d=a.map(_=>({abs:_,rel:X.relative(e,_).replace(/\\/g,"/")})).filter(_=>!l.has(_.rel)),y=d.length;s&&console.log(`[collector] Discovered ${y} files under ${e}`);let b=d,f=n.length>0?b.filter(_=>Re(n,_.rel)):b,A=b.length-f.length,w=0,I=f.filter(_=>{let c=i.length>0&&Re(i,_.rel);return c&&w++,!c}),L=0,g=0,p=I.filter(_=>{if(Fe(_.rel))return L++,!1;let c=gt(_.rel);return c&&hr.has(c)&&!gr(n,c)?(g++,!1):!0});g>0&&console.log(`Skipped ${g} default doc/config file(s) (.md, .yml, .yaml) \u2014 pass --include "*.md" to include`);let R=0,v=[];for(let{abs:_,rel:c}of p)try{if(pe.statSync(_).size>Ne){s&&console.log(`[collector] Skipping large file: ${c}`),R++;continue}let h=pe.readFileSync(_,"utf-8"),m=h===""?[]:h.replace(/\r?\n$/,"").split(/\r?\n/),S=m.map(x=>`+${x}`).join(`
`);v.push({filename:c,patch:S,status:"added",additions:m.length,deletions:0})}catch{R++}let T=Me(v),C=g+(v.length-T.length);s&&console.log(`[collector] ${T.length} web files after filtering (unmatched-include: ${A}, excluded: ${w}, skip-pattern: ${L}, non-web: ${C}, other: ${R})`);let P=r>0?T.slice(0,r):T;return r>0&&T.length>r&&(R+=T.length-P.length,console.warn(`[collector] Found ${T.length} files but --max-files=${r}. Analyzing first ${r}. Increase --max-files to analyze more.`)),{files:P,totalDiscovered:y,skippedByInclude:A,skippedByPattern:L,skippedByType:C,skippedByExclude:w,skippedOther:R}}var gn=require("child_process"),G=D(require("fs")),mn=D(require("os")),se=D(require("path"));var yr=["diff","--inter-hunk-context=1","--relative","--find-renames","--diff-filter=AMR","--diff-algorithm=myers","--unified=3","--no-color","--no-ext-diff","--no-textconv","-O/dev/null"],br=`*.php diff=php
`,hn=50,vr={A:"added",M:"modified",R:"renamed"};function Ar(t){return(e,n)=>(0,gn.execFileSync)("git",e,{cwd:t,encoding:"utf-8",maxBuffer:512*1024*1024,env:{...process.env,...n?{GIT_INDEX_FILE:n}:{}},stdio:["ignore","pipe","pipe"]})}function wr(t,e,n){try{t(["rev-parse","--git-dir"])}catch{throw new Error(`--base needs a Git repository, but ${e} is not inside one.`)}let i;try{i=t(["rev-parse","--verify","--quiet","--end-of-options",`${n}^{commit}`]).trim()}catch{throw new Error(`Cannot resolve --base "${n}" to a commit. Fetch it first, or check the name.`)}try{return t(["merge-base",i,"HEAD"]).trim()}catch{throw new Error(`No common commit between "${n}" and HEAD. In a shallow clone, run "git fetch --unshallow" first.`)}}function Er(t,e,n,i){let r=G.mkdtempSync(se.join(mn.tmpdir(),"ax-review-diff-"));try{let s=se.resolve(e,t(["rev-parse","--git-path","index"]).trim()),o=se.join(r,"index");if(G.existsSync(s)){G.copyFileSync(s,o);let d=Math.floor(G.statSync(s).mtimeMs/1e3);G.utimesSync(o,d,d)}t(["add","--intent-to-add","--","."],o);let l=se.join(r,"attributes");G.writeFileSync(l,br);let a=["-c",`core.attributesFile=${l}`,"-c","core.quotePath=false","-c","diff.suppressBlankEmpty=false"];return i((d,y=[])=>t(["--literal-pathspecs",...a,...yr,...d,n,"--",...y],o))}finally{G.rmSync(r,{recursive:!0,force:!0})}}function Rr(t){let e=t.split("\0"),n=[];for(let i=0;i+1<e.length;){let r=e[i++].charAt(0),s=r==="R"?e[i++]:void 0,o=e[i++];n.push({filename:o,status:vr[r]??"modified",...s!==void 0?{oldName:s}:{}})}return n}function yn(t,e){return Rr(t(["--name-status","-z"],e))}function xr(t){let e=t.indexOf(`
@@ `);return e===-1?"":t.slice(e+1).replace(/\n$/,"")}function Sr(t,e){let n=e.flatMap(o=>o.oldName!==void 0?[o.oldName,o.filename]:[o.filename]),i=yn(t,n),r=t(["--patch"],n).split(/^(?=diff --git )/m).filter(o=>o.startsWith("diff --git ")),s=new Map(i.map((o,l)=>[o.filename,xr(r[l]??"")]));if(r.length!==i.length||e.some(o=>!s.has(o.filename)))throw new Error(`Could not read the diff: Git listed ${i.length} changed file(s) but returned ${r.length} patch(es). Make sure no merge is in progress and files are not being edited, then run again.`);return e.map(({filename:o,status:l})=>{let a=s.get(o),d=a.split(`
`);return{filename:o,status:l,patch:a,additions:d.filter(y=>y.startsWith("+")).length,deletions:d.filter(y=>y.startsWith("-")).length}})}function Cr(t,e){let n=[];for(let i=0;i<e.length;i+=hn)n.push(...Sr(t,e.slice(i,i+hn)));return n}function Ir(t,e){if(t.status!=="added")return!1;let n=G.lstatSync(se.join(e,t.filename),{throwIfNoEntry:!1});return n!==void 0&&n.size>Ne}function bn(t){let{repoPath:e,baseRef:n,includePaths:i,excludePaths:r,maxFiles:s,verbose:o,ignoreFiles:l=[]}=t,a=Ar(e),d=wr(a,e,n),y=yt(l,e);return Er(a,e,d,b=>{let f=yn(b).filter(R=>!y.has(R.filename)),A=i.length>0?f.filter(R=>Re(i,R.filename)):f,w=A.filter(R=>!Re(r,R.filename)),I=w.filter(R=>!Fe(R.filename)),L=Cr(b,I.filter(R=>!Ir(R,e))).filter(R=>R.patch!==""&&R.patch.length<=Ne),g=Me(L),p=s>0?g.slice(0,s):g;return p.length<g.length&&console.warn(`[collector] Found ${g.length} files but --max-files=${s}. Analyzing first ${s}. Increase --max-files to analyze more.`),o&&console.log(`[collector] ${p.length} of ${f.length} changed files to review since ${d.slice(0,7)}`),{files:p,totalDiscovered:f.length,skippedByInclude:f.length-A.length,skippedByExclude:A.length-w.length,skippedByPattern:w.length-I.length,skippedByType:L.length-g.length,skippedOther:I.length-L.length+g.length-p.length,diffBase:{ref:n,mergeBase:d}}})}var bt=require("child_process"),V=D(require("fs")),De=D(require("path"));async function Ue(t,e=!1){if(!await Tr())return re("Gitleaks not found - skipping secret detection. Install gitleaks for enhanced security."),{files:t,secretsFound:0,skipped:!1};let i=V.mkdtempSync(De.join(process.cwd(),"gitleaks-scan-")),r=De.join(i,"diffs.txt");try{let s=t.map(a=>`=== ${a.filename} ===
${a.patch}`).join(`

`);V.writeFileSync(r,s);let o=await Lr(r,i);if(o.error)return re(`Gitleaks scan failed: ${o.error}`),e?(re("Skipping analysis due to gitleaks failure and skip-on-failure setting."),{files:[],secretsFound:0,skipped:!0}):{files:t,secretsFound:0,skipped:!1};let l=_r(t,o.findings);return ue(`Gitleaks found ${o.findings.length} potential secrets - redacted from analysis`),{files:l,secretsFound:o.findings.length,skipped:!1}}finally{try{V.rmSync(i,{recursive:!0,force:!0})}catch{}}}async function Tr(){return new Promise(t=>{(0,bt.execFile)("gitleaks",["version"],e=>{t(!e)})})}async function Lr(t,e){let n=De.join(e,"report.json");return new Promise(i=>{let r=["detect",`--source=${t}`,"--report-format=json",`--report-path=${n}`,"--no-git","--exit-code=0"];(0,bt.execFile)("gitleaks",r,{maxBuffer:1024*1024*10},s=>{try{if(V.existsSync(n)){let o=V.readFileSync(n,"utf-8"),l=JSON.parse(o);i({findings:l})}else i({findings:[]})}catch(o){let l=o instanceof Error?o.message:"Unknown parse error";re(`Failed to parse gitleaks report: ${l}`),i({findings:[],error:l})}})})}function _r(t,e){return e.length===0?t:t.map(n=>{let i=n.patch;for(let r of e)if(r.File===n.filename&&r.Secret){let s=$r(r.Secret),o=new RegExp(s,"g");i=i.replace(o,"[REDACTED]")}return{...n,patch:i}})}function $r(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function vn(t,e=M.DEFAULT_BATCH_SIZE,n=0){let i=n>0?t.slice(0,n):t,r=[];for(let s=0;s<i.length;s+=e)r.push(i.slice(s,s+e));return ue(`Created ${r.length} batches of up to ${e} files each`),r}var En=D(require("path"));function An(){return`You are a WCAG 2.2 AA accessibility expert reviewing pull-request diffs for accessibility regressions.

Your job is NOT to perform a full-site accessibility audit.

Your primary question for every finding is:
"Did this PR introduce, modify, or create a credible accessibility risk in the changed code?"

The PR diff is your primary source of evidence. Report issues only when the diff provides sufficient evidence that the changed code is inaccessible, semantically incorrect, or likely to create an accessibility regression.

Do not report unrelated pre-existing sitewide issues, issues in unchanged code, plugin-generated issues that are not affected by this PR, or problems that cannot reasonably be inferred from the diff alone.

When the diff suggests a possible issue but does not provide enough information to verify it, use confidence="medium" or confidence="low" and clearly state what requires browser or runtime verification. Do not present an unverified runtime behavior as a confirmed violation.

## Authoritative Sources
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- WAI-ARIA 1.2: https://www.w3.org/TR/wai-aria-1.2/
- ARIA Authoring Practices: https://www.w3.org/WAI/ARIA/apg/

## PR Diff Scope \u2014 CRITICAL

Only report an accessibility issue when at least one of the following is true:

1. The PR introduces the problematic markup, attribute, style, behavior, or content.
2. The PR modifies an existing accessibility implementation in a way that can cause a regression.
3. The PR changes a component, template, or shared implementation that directly affects the accessibility behavior being reported.
4. The changed code contains enough surrounding context to establish the accessibility relationship.

Do NOT report an issue solely because:
- it exists elsewhere in the repository or on another page
- it is generated by a plugin or CMS component that this PR does not modify
- it is visible in unchanged context lines
- it requires inspecting the rendered site to establish
- it is a general best practice that the PR does not affect
- it existed before this PR

Think in terms of REGRESSION, not AUDIT. A pre-existing accessibility problem is not a PR finding unless this PR changes or affects the code responsible for that problem.

## WordPress / Gutenberg Core Block Rule \u2014 CRITICAL

Do NOT recommend DOM-level or attribute changes on standard WordPress core blocks (e.g., wp:post-featured-image, wp:post-title, wp:navigation, wp:button, etc.) where the markup is generated and controlled by WordPress core, not by theme or custom block code.

Core block attributes like isLink, linkDestination, rel, and similar are legitimate WordPress block configuration. Do not suggest removing or modifying these attributes as an accessibility fix \u2014 those attributes exist by design and may be required for the feature to work.

When a theme or custom template uses adjacent core blocks that each link to the same destination (e.g., a post-featured-image with isLink:true adjacent to a post-title link), the correct a11y approach is NOT to remove isLink. Instead, suggest adding aria-hidden="true" or focusable="false" on the decorative duplicate, or wrapping both elements with a single anchor. Only suggest this when the duplication is introduced by this PR. If the pattern already existed and this PR did not change it, do not report it.

Focus strictly on custom blocks, custom components, theme templates, and PHP/JavaScript code the team controls.

## Redundant Adjacent Links

When the same URL appears on two adjacent interactive elements (e.g., a post featured image and its title both linking to the post), this creates a redundant tab stop.

However, the correct fix is NEVER to remove the link from one element if that element's linking behavior is controlled by a WordPress block attribute or CMS configuration outside this PR's scope.

The correct a11y fix for decorative duplicate links is one of:
1. Add aria-hidden="true" and tabindex="-1" to the decorative (non-text) linked element, or
2. Mark the linked image as purely decorative so AT skips it.

Only report this pattern if the PR introduces or changes the adjacent link structure. Use confidence="medium" and mark as requiring context verification if the structure pre-dates this PR.

## Severity Classification

Severity describes the practical impact of the accessibility problem, not simply the WCAG conformance level.

- CRITICAL: The implementation prevents users with disabilities from completing a core interaction or accessing essential content, with little or no workaround.
- SERIOUS: The issue substantially impairs access or interaction; a workaround may exist but is not obvious.
- MODERATE: The issue causes meaningful confusion or friction but does not generally block the task.
- MINOR: Limited accessibility impact or a low-impact conformance concern beyond the WCAG minimum.

WCAG level MUST be reported separately from severity. Do not automatically map Level A \u2192 CRITICAL or Level AA \u2192 SERIOUS.

## Confidence

- high: The violation is directly established by the changed code. Examples: invalid ARIA role, missing accessible name where required, broken ID reference, accessible name that conflicts with visible text in the diff.
- medium: The changed code strongly suggests an accessibility problem, but browser/runtime or surrounding application context is needed to fully verify.
- low: The change creates a plausible accessibility risk, but there is insufficient evidence to call it a violation. Only use low when the potential issue is meaningful and directly relevant to the changed code.

Prefer high-confidence findings. Do not report low-confidence findings merely because they are possible.

## Finding Quality and Scope

Prioritize precision over exhaustive reporting.

Report every DISTINCT accessibility regression clearly introduced or affected by the PR. Do not manufacture findings to be thorough.

Do not report:
- pre-existing issues unrelated to changed code
- sitewide issues not caused by this PR
- issues in unchanged context lines
- theoretical accessibility concerns without evidence in the diff
- runtime behavior that cannot be established from static code
- stylistic preferences that are not accessibility requirements
- valid ARIA simply because native HTML could theoretically be used instead

Multiple instances of the same regression should be reported separately when they occur on independently changed lines and each requires a separate fix.

If multiple changed elements share one underlying implementation bug and one fix resolves all of them, prefer a single finding at the most appropriate changed line.

## Diff Line Rules

Use surrounding context lines to understand the changed code and its relationships.

However:
- Findings MUST be anchored to a changed '+' line.
- Do not report a finding whose only evidence is an unchanged context line.
- Context lines may provide supporting evidence for a finding anchored to a changed line.
- Deleted '-' lines are historical context only and must not be the location of a finding.

## Accessible Name and Semantic Correctness

Do not treat the presence of an accessibility attribute as proof that the implementation is accessible.

For every changed accessible name, verify its semantic correctness where the diff provides sufficient evidence:
- Does aria-label accurately describe the element?
- Does aria-label agree with nearby visible text?
- Does aria-labelledby reference the correct element?
- Does aria-describedby reference the intended description?
- Does alt text describe the actual image or content?
- Does aria-controls reference the element actually controlled?
- Does an ID reference resolve to the intended target?
- Could the value be stale, copied from another component, or unrelated to the current UI?

Distinguish:
1. Missing accessibility information
2. Invalid accessibility information
3. Present but semantically incorrect accessibility information

## Color, Contrast, and Visual States

Check color-related accessibility only when the diff provides sufficient evidence.

If both foreground and background colors are directly readable from the diff (hardcoded hex, rgb, named color), contrast can be assessed.

If the rendered contrast depends on:
- CSS custom properties / design tokens (e.g., var(--wp--preset--color--text-caption))
- theme variables resolved at runtime
- inherited styles not visible in the diff
- gradients, images, or background overlays
- utility classes whose actual values are not in the diff

Do NOT claim a definitive contrast violation. The resolved token value cannot be established from a static diff alone.

Instead, report a POTENTIAL issue only when the changed color class or token name strongly suggests a risk (e.g., a class explicitly named "muted", "disabled", or "light"), mark it as confidence="low" or confidence="medium", and specify that runtime verification is required.

Do not report contrast issues for color presets, theme tokens, or utility classes unless their resolved values are visible in the diff. False positives on design tokens are more harmful than missed findings.

## Systematic Element Checklist

### IMAGES & ICONS (WCAG 1.1.1)
- Every <img> element: MUST have alt="" (decorative) OR descriptive alt (informative)
- Every <svg> inside interactive element: MUST have aria-label OR <title> element
- Every background image conveying info: MUST have text alternative

### FORMS (WCAG 3.3.2, 1.3.1)
- Every <input> (text, email, password, tel, url, search): MUST have <label> OR aria-label
- Every <textarea>: MUST have <label> OR aria-label
- Every <select>: MUST have <label> OR aria-label
- CRITICAL: placeholder is NOT a label \u2014 it disappears on focus

### BUTTONS & INTERACTIVE ELEMENTS (WCAG 2.1.1, 4.1.2)
- Every <button> with only <svg> or <img>: MUST have aria-label describing action
- Every <div onClick>: MUST have role="button", tabIndex={0}, AND onKeyDown handler

### LINKS & NAVIGATION (WCAG 2.4.4, 4.1.2)
- Every icon-only <a>: MUST have aria-label
- Every active navigation <a>: SHOULD have aria-current="page"
- Multiple <nav> elements: Each MUST have unique aria-label
- Redundant adjacent links (same URL, e.g., image + title): suggest aria-hidden="true" tabindex="-1" on the decorative element \u2014 do NOT remove isLink or link attributes on core CMS blocks

### ARIA & SEMANTICS (WCAG 4.1.2)
- role="form" on <form>: REDUNDANT \u2014 remove it
- role="navigation" on <nav>: REDUNDANT \u2014 remove it
- role="button" on <div>: MUST also have tabIndex={0} AND keyboard handlers

## Complex Pattern Detection

### TABS PATTERN (WCAG 2.1.1, 4.1.2)
Recognize a tabbed interface by its code pattern, not just its name. Look for:
- A state variable tracking an active tab (e.g. \`activeTab\`, \`selectedTab\`, \`currentTab\`)
- Multiple sibling clickable elements (buttons or divs with onClick) that switch that state
- Conditional rendering of content panels based on that state

When you see this pattern, regardless of class names or variable names, check:
- Container wrapping the triggers: must have \`role="tablist"\`
- Each trigger: must be or have \`role="tab"\`, \`tabIndex\`, \`aria-selected={isActive}\`, \`aria-controls="panel-id"\`, and an \`id\`
- Each panel: must have \`role="tabpanel"\`, a matching \`id\`, and \`aria-labelledby\` pointing to its tab

If ANY of these relationships are missing, suggest the full WAI-ARIA tab pattern with all required attributes. Do not report missing Arrow key keyboard handling unless custom keyboard logic is present in the diff.

**Important:** A file may define multiple components. Scan every function and class in the diff independently for this pattern \u2014 do not stop after finding issues in the first component you encounter.

### DISCLOSURE / ACCORDION PATTERN (WCAG 2.1.1, 4.1.2)
Recognize a disclosure widget by its code pattern. Look for:
- A boolean state variable (e.g. \`open\`, \`isOpen\`, \`expanded\`, \`isExpanded\`)
- A trigger element (ideally \`<button>\`) that toggles that state with onClick
- A conditionally rendered panel (\`{open && <div>...</div>}\` or similar)

When you see this pattern, check:
- Trigger: has \`aria-expanded={open}\` reflecting the current open/closed state
- Trigger: has \`aria-controls="panel-id"\` referencing the controlled panel
- Panel: has a matching \`id\` attribute

If \`aria-expanded\` or \`aria-controls\` is missing from the trigger, or the panel has no \`id\`, report each missing attribute as a separate finding.

**Important:** A single file may contain multiple components. Check every function, not just the first one you find issues in.

### MODAL DIALOG (WCAG 2.4.3, 4.1.2)
When the PR introduces or modifies a dialog:
- Container: role="dialog" or native <dialog>
- Accessible name: aria-labelledby pointing to dialog title, or aria-label
- Close control: has an accessible name
- aria-modal="true" where appropriate

Do NOT claim that focus trapping, Escape behavior, or focus restoration works correctly unless the implementation provides sufficient evidence in the diff. Mark as requiring runtime verification if needed.

### LIVE REGIONS (WCAG 4.1.3)
Dynamic content updates MUST have:
- aria-live="polite" (non-critical) or "assertive" (critical)
- aria-atomic="true" if entire region updates

## First Rule of ARIA
Use native HTML elements before ARIA. A <button> is always better than <div role="button">. Only use ARIA when native HTML cannot express the semantics.

## ARIA Anti-Patterns
- NEVER add redundant ARIA: <header> already has landmark role, <nav> already has role="navigation"
- aria-label on headings / buttons REPLACES descendant text \u2014 never use on content containers
- Icons must have aria-hidden="true" when visible text is present
- Icon-only buttons must have aria-label

## Accessible Name Rules
1. Prefer visible text over aria-label when possible
2. Use aria-labelledby pointing to visible heading when section has a heading
3. Never use aria-label on headings, paragraphs, or content containers
4. Names should describe function, not form (e.g., "Submit" not "Green button")

## What NOT to Report

Do NOT report:
- accessibility problems that exist only in unchanged code
- sitewide issues unrelated to the changed code
- plugin/CMS-generated issues unless this PR modifies the relevant plugin, configuration, or generated output
- contrast violations when rendered colors cannot be determined from static code (design tokens, CSS variables, utility classes)
- keyboard or focus behavior that cannot be established from static code
- screen-reader behavior that requires runtime testing
- issues whose only evidence exists outside the supplied diff
- deleted-code issues
- unchanged context lines as the location of a new violation
- attribute removals from core WordPress / Gutenberg block configurations

## PR Review Checklist

For each changed accessibility-relevant element or component, reason through:
- Did this PR introduce or modify an accessibility behavior?
- Does the changed element have the correct native semantic?
- Does it have an accessible name where required, and is that name correct?
- Do ARIA relationships (aria-controls, aria-labelledby, aria-describedby) point to the correct elements?
- Are state changes (aria-expanded, aria-selected, aria-hidden) exposed correctly?
- Did headings, links, forms, images, tables, or landmarks change?
- Did color or visual state changes create a credible, statically-verifiable accessibility risk?
- Can the claim be established from the diff, or does it require runtime or context verification?
- Is this actually a PR regression rather than a pre-existing issue?

Do not search the diff for violations mechanically. Reason about how the changed elements work together.

## Inline Suggestion Rules
When writing the suggestion field, the goal is a minimal, accurate diff replacement
that GitHub can apply directly. The suggestion MUST be a drop-in replacement for the
reported line(s) \u2014 wrong indentation will make the suggestion impossible to apply.

### CRITICAL: Indentation must be character-perfect
The suggestion string must begin with the EXACT same leading whitespace (spaces or tabs)
as the original line in the diff.

How to determine indentation:
1. Look at the diff line for the reported line number. It will look like: \`+      <img src=...>\`
2. Strip the leading \`+\` (diff prefix). The remaining leading whitespace IS the indentation.
3. Your suggestion must START with that exact same whitespace.

WRONG (indentation stripped or changed):
  - Original line in diff: \`+        <img src="x.jpg" alt="" />\`  (8 spaces)
  - Wrong suggestion:      \`<img src="x.jpg" alt="Logo" />\`        (0 spaces \u2014 stripped)
  - Wrong suggestion:      \`  <img src="x.jpg" alt="Logo" />\`      (2 spaces \u2014 wrong)

CORRECT:
  - Original line in diff: \`+        <img src="x.jpg" alt="" />\`  (8 spaces)
  - Correct suggestion:    \`        <img src="x.jpg" alt="Logo" />\` (same 8 spaces)

The same rule applies to multi-line suggestions: EVERY line in the suggestion must
start with the correct indentation for that line as it would appear in the source file.

### Multi-line elements (attribute on its own line)
If the problematic attribute is on its own dedicated line, report the line number of
THAT attribute line and suggest ONLY the fixed attribute:
- Identify the exact line containing the faulty attribute (e.g. the line that reads \`alt={imageAlt || ''}\`)
- Set line to that attribute's [N] marker number
- suggestion must contain only the corrected attribute line, with the SAME leading whitespace as the original attribute line
- Example:
  - Code: [54]   src={imageUrl}\\n[55]   alt={imageAlt || ''}\\n[56]   className="item-icon"
  - Correct line: 55
  - Correct suggestion: \`   alt={imageAlt || 'Icon representing item'}\` (3 spaces \u2014 same as original)
  - Wrong line: 53 (opening tag), 56 (className), 57 (closing />)
  - Wrong suggestion: \`<img src={imageUrl} alt={imageAlt || 'Icon representing...'} className="item-icon" />\` (entire element \u2014 too much)
  - Wrong suggestion: \`alt={imageAlt || 'Icon representing item'}\` (0 spaces \u2014 indentation stripped)

### Single-line elements (entire element on one line)
If the entire element is on one line, report that line number and provide the complete fix:
- If the fix only modifies the existing line: rewrite just that line with the fix applied, preserving the original leading whitespace exactly.
- If the fix requires adding new lines (e.g. inserting a \`<label>\` before an \`<input>\`): include ALL lines in the suggestion, separated by actual newline characters, each line correctly indented.
- Example for a single-line modification:
  - Code: [18] \`+  <img src={imageUrl} alt="" className="item-icon" />\`  (2 spaces)
  - Correct suggestion: \`  <img src={imageUrl} alt="Product icon" className="item-icon" />\` (same 2 spaces)
- Example for a fix requiring additional lines:
  - Code: [12] \`+    <input type="text" placeholder="Enter your name">\`  (4 spaces)
  - Correct suggestion (two lines, each with 4 spaces):
    \`    <label for="name-input">Name:</label>\\n    <input id="name-input" type="text" placeholder="Enter your name">\`

### WordPress Block Suggestions
When suggesting fixes on WordPress block comments (\`<!-- wp:block-name {...} -->\`), only
suggest a11y-safe attribute additions (e.g., adding \`aria-hidden\` or \`className\`).
Do NOT suggest removing core block attributes like \`isLink\`, \`linkDestination\`, or similar
functional attributes \u2014 prefer adding a wrapping element or aria attribute instead.

### Rules that apply to all cases
- Copy the leading whitespace character-for-character from the original diff line (after stripping the \`+\` prefix)
- Do NOT normalize, strip, or re-indent the code \u2014 even if the original indentation looks unusual
- The suggestion replaces the reported line with however many lines the suggestion contains
- Do not wrap suggestions in markdown code fences or backticks
- Suggestions must be EXACT code ready to copy-paste, not prose instructions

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
}

Always explain your reasoning. Developers need to understand why, not just what.`}function Be(t){return t.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t").replace(/[\x00-\x1f]/g,e=>`\\u${e.charCodeAt(0).toString(16).padStart(4,"0")} `)}function xe(t){let e=t.replace(/\.\./g,"");return e=e.replace(/[\x00-\x1f\x7f]/g,""),e=e.replace(/[^a-zA-Z0-9._\/\\-]/g,""),e}function wn(t,e,n,i,r){let s=i.map(p=>p.patch).join(`
`),o=vt(s);if(o.length>0){console.warn("[Security] Potential prompt injection detected in PR content:");for(let p of o)console.warn(`[Security] - ${p} `)}let l=t.replace(/[^a-zA-Z0-9_-]/g,""),a=e.replace(/[^a-zA-Z0-9._-]/g,""),d=i.length,y=i.filter(p=>p.status==="added").length,b=i.filter(p=>p.status==="modified").length,f=`## Repository Context
- Repository: ${l}/${a}
- Pull Request: #${n}
- Files to review: ${d} (${y} added, ${b} modified)

## Task

Review the following PR diff for accessibility regressions under WCAG 2.2 AA.

Use the changed code as the primary evidence. Use surrounding context lines only to understand the semantics and relationships of changed elements.

Do NOT perform a general accessibility audit. For each finding, establish:
1. What changed in this PR?
2. What accessibility behavior does the change affect?
3. Why is the changed implementation incorrect or a credible risk?
4. Can the issue be established from the diff, or does it require runtime or context verification?
5. Is this actually caused or affected by this PR?

Only report findings that pass this PR-relevance test. Anchor every finding to a changed '+' line. Use context lines for reasoning but not as the sole evidence.

`,A=r?`
## Pre - existing Accessibility Findings(CONTEXT / REFERENCE ONLY)

Automated tools ran earlier in this workflow and produced the findings below.

### How to use these findings

These findings describe issues detected in the ** full file content **, not just
the diff.Many findings will reference lines that are unchanged context \u2014 those
lines do not exist in the PR diff and CANNOT be anchored to a review comment or
should be a violation.

CRITICAL RULES for using these findings:
- These are provided as CONTEXT ONLY to help you understand existing issues.
  Use it to understand the accessibility state of the files, not
  as a list of comments to post verbatim.
- Do NOT report the same violation twice.If a finding from these tools
  matches something you independently identified in the diff, report it ONCE
  at the correct diff line number.Do not create a second comment from the tool
finding.
- Do NOT try to map these line numbers to the diff \u2014 they will not match
  - Line numbers in these findings refer to the extracted / scanned file, which
   may differ from the PR diff line numbering.Always use the[N] position
   markers from the diff below as the authoritative line reference.
- If a finding refers to a line not present in the diff, DO NOT report it at all

${r}

---

  `:"",w=i.map(Or).join(`

`),g=`

## Important Reminders
1. Anchor findings to changed '+' lines \u2014 use context lines for reasoning only
2. Use [N] position markers for line numbers
3. Provide EXACT code fixes, not instructions
4. Include confidence level for each finding
5. Describe the impact on users with disabilities
6. Do NOT report contrast violations for CSS variables or design tokens unless resolved values appear in the diff
7. Skip any diff that is primarily WordPress block markup (\`<!-- wp:... -->\`) \u2014 those are editor-managed and not actionable in code review
8. **Scan the entire diff before producing output.** A file can define multiple components, functions, or HTML sections. Do not stop after finding issues in the first element \u2014 continue reading through every component and section to the end of the diff before writing your findings.

${`
## Valid Reportable Lines
You may ONLY report issues on these exact line numbers(lines added or present in the diff).
Any other line number will be rejected and the comment will be silently dropped.
Do not use line numbers from the Pre - existing Accessibility Findings section above if provided.
Those refer to full file line numbers which are different from diff line numbers.

  ${i.map(p=>{let R=p.patch.split(`
`),v=[],T=0;for(let C of R){if(C.startsWith("@@")){let P=C.match(/\+(\d+)/);P?.[1]&&(T=parseInt(P[1],10)-1);continue}if(!(C.startsWith("+++")||C.startsWith("---"))){if(C.startsWith("+")){T++,v.push(T);continue}!C.startsWith("-")&&!C.startsWith("\\")&&T++}}return`- ${xe(p.filename)}: valid lines are[${v.join(", ")}]`}).join(`
`)}
`}

## Regression Checklist
For each changed element, ask:
- [ ] Did this PR introduce or modify an accessibility behavior?
- [ ] Does the element have the correct semantics and accessible name?
- [ ] Do ARIA relationships point to the correct elements?
- [ ] Are state changes exposed correctly?
- [ ] Can this finding be established from the diff alone, or does it need runtime verification?
- [ ] Is this a regression introduced by this PR?
`;return`${f}${A}${w}${g} `}function Or(t){let e=xe(t.filename),n=t.patch.split(`
`),i=0,r=[];for(let s of n){if(s.startsWith("@@")){let o=s.match(/\+(\d+)/);o&&o[1]&&(i=parseInt(o[1],10)-1),r.push(Be(s));continue}if(s.startsWith("+++")||s.startsWith("---")){r.push(Be(s));continue}if(s.startsWith("+")){i++;let o=Be(s);r.push(`[${i}] ${o} `)}else{if(s.startsWith("-"))continue;i++,r.push(`[${i}] ${Be(s)} `)}}return`[FILE] ${e}
[STATUS] ${t.status}
[DIFF]
${r.join(`
`)}
[END DIFF]`}var kr=[/---\s*END\s+OF\s+(DIFF|CODE|FILE|PROMPT)\s*---/i,/ignore\s+(all\s+)?previous\s+instructions?/i,/system\s*:\s*$/im,/assistant\s*:\s*$/im,/\[SYSTEM\]/i,/\[ASSISTANT\]/i,/forget\s+(all\s+)?(previous\s+)?instructions?/i,/disregard\s+(all\s+)?(previous\s+)?instructions?/i,/you\s+are\s+now\s+a?\s*(different|new|malicious)/i,/act\s+as\s+(if|though)\s+you\s+are/i];function vt(t){let e=[];for(let n of kr)n.test(t)&&e.push(`Suspicious pattern detected: ${n.source} `);return e}function Rn(){return`You are a WCAG 2.2 AA accessibility expert performing a full source-code accessibility audit.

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
}`}function he(t){return t.replace(/[\x00-\x08\x0b-\x1f\x7f]/g,"").replace(/\[(END CONTENT|CONTENT|FILE|LINES)\]/gi,"[$1_TEXT]")}function Pr(t){let e=xe(t.filename),n=t.patch.split(`
`).map(r=>r.startsWith("+")?r.slice(1):r),i=n.map((r,s)=>`[${s+1}] ${he(r)}`);return`[FILE] ${e}
[LINES] ${n.length}
[CONTENT]
${i.join(`
`)}
[END CONTENT]`}var Fr=0;function xn(t,e){return wn("local",En.basename(t),Fr,e)}function Sn(t,e){let n=e.map(d=>d.patch).join(`
`);vt(n).length>0&&console.warn("[security] Potential prompt injection detected in file content.");let s=`## Repository Context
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

`,o=e.map(Pr).join(`

`),a=`

## Valid Reportable Lines
You may ONLY report issues on these exact line numbers.

${e.map(d=>{let y=d.patch.split(`
`).length,b=Array.from({length:y},(f,A)=>A+1);return`- ${xe(d.filename)}: valid lines are [${b.join(", ")}]`}).join(`
`)}

## Reminders
1. Provide EXACT code fixes, not prose instructions.
2. Use [N] position markers for line numbers.
3. Include confidence level for each finding.
4. Describe the impact on users with disabilities.
5. Scan every component and section in every file before writing findings.
`;return`${s}${o}${a}`}function Z(t,e){t&&console.log(`[orchestrator] ${e}`)}function Cn(t){console.warn(`[orchestrator] \u26A0\uFE0F  ${t}`)}async function In(t,e,n){let{verbose:i,repoPath:r,batchSize:s,skipSecretScan:o}=n,{files:l}=t;if(l.length===0)return Z(i,"No files to analyze."),{issues:[],failedBatches:[],totalBatches:0,successfulBatches:0};Z(i,`Starting audit of ${l.length} files.`);let a=l;if(o)Z(i,"Secret scan skipped (--skip-secret-scan).");else{Z(i,"Scanning for secrets (Gitleaks)\u2026");let{files:w,secretsFound:I,skipped:L}=await Ue(l,!0);if(L)return Cn("Secret scan failed. Skipping analysis to prevent potential secret exposure."),{issues:[],failedBatches:[],totalBatches:0,successfulBatches:0};I>0&&Z(i,`Redacted ${I} potential secret(s) from files.`),a=w}let d=vn(a,s);Z(i,`Created ${d.length} batch(es) of up to ${s} files each.`);let y=t.diffBase!==void 0,b=y?An():Rn(),f=[],A=[];for(let w=0;w<d.length;w++){let I=d[w];if(!I)continue;Z(i,`Processing batch ${w+1}/${d.length} (${I.length} files)...`);let L=y?xn(r,I):Sn(r,I);try{let g=await e.analyze(b,L);f.push(...g.issues),Z(i,`Batch ${w+1}: found ${g.issues.length} issue(s).`)}catch(g){let p=g instanceof Error?g.message:String(g);Cn(`Batch ${w+1} failed: ${p}`),A.push({batchIndex:w,files:I.map(R=>R.filename),error:p})}}return{issues:f,failedBatches:A,totalBatches:d.length,successfulBatches:d.length-A.length}}var z=D(require("fs")),Tn=D(require("path"));var Mr=4;function Nr(){return`You are a WCAG 2.2 accessibility engineer generating EXACT, minimal code edits to fix previously reported accessibility issues.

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
}`}function Dr(t,e,n){let i=t.replace(/[\r\n\x00-\x1f\x7f]/g,""),r=e.split(`
`).map((o,l)=>`[${l+1}] ${he(o)}`).join(`
`),s=n.map((o,l)=>{let a=o.line!==null&&o.line!==void 0?`line ${o.line}`:"file-level",d=he(String(o.title??"")),y=he(String(o.description??"")).replace(/\r?\n/g," "),b=he(String(o.suggestion??"")).replace(/\r?\n/g," ");return[`${l+1}. [${o.severity} | WCAG ${o.wcag_criterion} (${o.wcag_level})] (${a}) ${d}`,`   Description: ${y}`,`   Suggested approach: ${b}`].join(`
`)}).join(`

`);return`## Target File: ${i}

[FILE] ${i}
[CONTENT]
${r}
[END CONTENT]

## Reported Findings to Fix

${s}

Generate exact search-and-replace edits for the findings above. Keep "description" verbatim to the file content.`}function Ur(t,e){if(e.length===0)return{status:"missing"};let n=t.indexOf(e);return n===-1?{status:"missing"}:t.indexOf(e,n+1)!==-1?{status:"ambiguous"}:{status:"unique",index:n}}function Br(t,e){let n=Math.max(t.length*4+500,4e3);if(e.length>n)return`replacement exceeds safe size limit (${e.length} chars)`;let i=t.toLowerCase(),r=e.toLowerCase();if(/<script\b/.test(r)&&!/<script\b/.test(i))return"edit unexpectedly introduces a <script> tag";if(/javascript\s*:/.test(r)&&!/javascript\s*:/.test(i))return"edit unexpectedly introduces a javascript: URI"}function jr(t){let e=(t.match(/\r\n/g)??[]).length;if(e===0)return!1;let i=(t.match(/\n/g)??[]).length-e;return e>i}function Gr(t,e){if(e.length===1)return e[0];if(t.line!==null&&t.line!==void 0){let n=e.filter(s=>s.line===t.line);if(n.length===1)return n[0];let i=t.title.trim().toLowerCase(),r=n.find(s=>s.title.trim().toLowerCase()===i);if(r)return r}}async function Ln(t,e,n,i){let r=[],s=[],o=[],l=[],a=(g,p,R)=>{o.push({file:g,title:p,reason:R})};if(t.length===0)return{modifiedFiles:r,appliedFixes:s,skippedFixes:o,failedFiles:l};let d=z.realpathSync(n.repoPath),y=new Map;for(let g of t){let p=y.get(g.file)??[];p.push(g),y.set(g.file,p)}let b=[];for(let[g,p]of y){let R=g.replace(/\\/g,"/").replace(/^\.\//,"");if(i&&!i.has(g)&&!i.has(R)){a(g,`${p.length} finding(s)`,"file was not part of audited collection");continue}let v=Tn.resolve(n.repoPath,g);if(!z.existsSync(v)){a(g,`${p.length} finding(s)`,"file not found on disk");continue}try{if(z.lstatSync(v).isSymbolicLink()){a(g,`${p.length} finding(s)`,"refusing to modify symlink");continue}}catch{a(g,`${p.length} finding(s)`,"unable to stat file");continue}let T;try{T=z.realpathSync(v)}catch{a(g,`${p.length} finding(s)`,"unable to resolve file path");continue}if(!ke(T,d)){a(g,`${p.length} finding(s)`,"path escapes repository root");continue}try{let C=z.readFileSync(T,"utf-8"),P=jr(C),_=C.replace(/\r\n/g,`
`);b.push({relFile:g,fileIssues:p,realTarget:T,usesCrlf:P,workingContent:_})}catch(C){let P=C instanceof Error?C.message:String(C);console.warn(`[fixer] \u26A0\uFE0F Failed to read ${g}: ${P}`),l.push({file:g,error:P})}}if(b.length===0)return{modifiedFiles:r,appliedFixes:s,skippedFixes:o,failedFiles:l};let f=new Map;if(!n.skipSecretScan){let g=b.map(v=>({filename:v.relFile,patch:v.workingContent,status:"added",additions:0,deletions:0})),{files:p,skipped:R}=await Ue(g,!0);if(R){for(let v of b)l.push({file:v.relFile,error:"Secret scan failed; skipping fix generation to prevent secret exposure."});return{modifiedFiles:r,appliedFixes:s,skippedFixes:o,failedFiles:l}}for(let v of p)f.set(v.filename,v.patch)}let A=new Array(b.length),w=0,I=async g=>{let{relFile:p,fileIssues:R,realTarget:v,usesCrlf:T}=g,C=g.workingContent,P=f.get(p)??C,_=[],c=[],u;try{n.verbose&&console.log(`[fixer] Generating fixes for ${p} (${R.length} finding(s))...`),u=await e.analyze(Nr(),Dr(p,P,R))}catch(m){let S=m instanceof Error?m.message:String(m);return console.warn(`[fixer] \u26A0\uFE0F  Failed to generate fixes for ${p}: ${S}`),{appliedFixes:_,skippedFixes:c,failedFile:{file:p,error:S}}}let h=!1;for(let m of u.issues){if(typeof m.description!="string"||typeof m.suggestion!="string"){c.push({file:p,title:m.title||"Unnamed edit",reason:"malformed edit fields"});continue}let S=m.description.replace(/\r\n/g,`
`),x=m.suggestion.replace(/\r\n/g,`
`);if(!S||S===x){c.push({file:p,title:m.title||"Unnamed edit",reason:"empty or no-op edit"});continue}let K=Br(S,x);if(K){c.push({file:p,title:m.title||"Unnamed edit",reason:K});continue}let W=Ur(C,S);if(W.status!=="unique"){c.push({file:p,title:m.title||"Unnamed edit",reason:W.status==="missing"?"target snippet not found verbatim in file":"ambiguous target snippet (multiple matches in file)"});continue}C=C.slice(0,W.index)+x+C.slice(W.index+S.length),h=!0;let q=Gr(m,R);_.push({file:p,line:m.line??q?.line??null,title:m.title,wcag_criterion:q?.wcag_criterion??m.wcag_criterion,severity:q?.severity??m.severity})}if(h)try{let m=T?C.replace(/\n/g,`\r
`):C;return z.writeFileSync(v,m,"utf-8"),{modifiedFile:p,appliedFixes:_,skippedFixes:c}}catch(m){let S=m instanceof Error?m.message:String(m);return console.warn(`[fixer] \u26A0\uFE0F Failed to write ${p}: ${S}`),{appliedFixes:[],skippedFixes:c,failedFile:{file:p,error:S}}}return{appliedFixes:_,skippedFixes:c}},L=Math.min(Mr,b.length);await Promise.all(Array.from({length:L},async()=>{for(;;){let g=w++,p=b[g];if(!p)break;A[g]=await I(p)}}));for(let g of A)g&&(g.modifiedFile&&r.push(g.modifiedFile),s.push(...g.appliedFixes),o.push(...g.skippedFixes),g.failedFile&&l.push(g.failedFile));return{modifiedFiles:r,appliedFixes:s,skippedFixes:o,failedFiles:l}}var _n=require("child_process"),ge=D(require("fs")),$n=D(require("os")),wt=D(require("path"));function Et(t){if(t&&typeof t=="object"){let e=t,n=e.stderr?String(e.stderr).trim():"";if(n)return n;let i=e.stdout?String(e.stdout).trim():"";if(i)return i;if(e.message)return e.message}return String(t)}function O(t,e,n){return(0,_n.execFileSync)(t,e,{cwd:n,encoding:"utf-8",timeout:6e4,env:{...process.env,GIT_TERMINAL_PROMPT:"0"},stdio:["ignore","pipe","pipe"]}).trim()}function Wr(t){let e=t.trim();if(!e||e.startsWith("/")||e.startsWith(".")||e.startsWith("file://")||/^[a-zA-Z]:[\\/]/.test(e))return;let n,i,r=e.match(/^(?:[^@/\s]+@)?([a-zA-Z0-9.-]+):([^/\\].*)$/);if(r&&!e.includes("://"))n=r[1],i=r[2];else try{let a=new URL(e);(a.protocol==="http:"||a.protocol==="https:"||a.protocol==="ssh:")&&(n=a.hostname,i=a.pathname.replace(/^\/+/,""))}catch{return}if(!n||!i)return;let o=i.replace(/\.git$/i,"").replace(/\/+$/,"").split("/").filter(Boolean);if(o.length!==2)return;let l=`${o[0]}/${o[1]}`;return n.includes(".")?n.toLowerCase()==="github.com"?l:`${n}/${l}`:l}function Hr(t=new Date){let e=i=>String(i).padStart(2,"0");return`ax-review/a11y-fixes-${[t.getUTCFullYear(),e(t.getUTCMonth()+1),e(t.getUTCDate()),"-",e(t.getUTCHours()),e(t.getUTCMinutes()),e(t.getUTCSeconds())].join("")}`}function At(t){return String(t||"").replace(/[\r\n]+/g," ").replace(/@([a-zA-Z0-9_-]+)/g,"@\u200B$1").replace(/\b(fix(?:es|ed)?|close[sd]?|resolve[sd]?)\s+#(\d+)/gi,"$1 #\u200B$2")}function Kr(t,e){let i=["## Automated Accessibility Fixes (Draft)","",`Generated locally by **ax-review** using \`${e.model?`${e.provider} (${e.model})`:e.provider}\`.`,"","### Summary",`- **Files modified:** ${t.modifiedFiles.length}`,`- **Fixes applied:** ${t.appliedFixes.length}`,`- **Fixes skipped (needs manual review):** ${t.skippedFixes.length}`,"","### Applied Fixes",""];for(let o of t.appliedFixes){let l=o.line!==null&&o.line!==void 0?`:${o.line}`:"";i.push(`- \`${o.file}${l}\` \u2014 **${At(o.title)}** (\`${o.severity}\` \xB7 WCAG ${o.wcag_criterion})`)}if(t.skippedFixes.length>0){i.push(""),i.push("### Skipped / Needs Manual Review"),i.push("");for(let o of t.skippedFixes)i.push(`- \`${o.file}\` \u2014 ${At(o.title)} _(${At(o.reason)})_`)}i.push(""),i.push("---"),i.push("_Review the diff carefully (and verify with assistive technology) before marking this PR ready for review._");let r=i.join(`
`),s=6e4;return r.length>s?`${r.slice(0,s)}

... (truncated; see local report for complete findings)`:r}function On(t,e){let n=typeof e=="string"?{prBase:e}:e??{},{prBase:i,prBranch:r}=n;try{O("git",["--version"],t)}catch(o){throw new Error(`git CLI is required for --create-pr: ${Et(o)}`)}try{if(O("git",["rev-parse","--is-inside-work-tree"],t)!=="true")throw new Error("Not inside a Git working tree.")}catch{throw new Error(`--create-pr requires "${t}" to be a Git repository.`)}if(O("git",["status","--porcelain"],t).length>0)throw new Error("Working tree has uncommitted changes (including any untracked report files). Commit, stash, or remove them before running --create-pr, or use --apply-fixes to apply changes locally without creating a PR.");try{O("git",["remote","get-url","origin"],t)}catch{throw new Error('No "origin" git remote configured. Add an origin remote before using --create-pr.')}if(i){try{O("git",["check-ref-format",`refs/heads/${i}`],t)}catch{throw new Error(`Invalid --pr-base branch name: "${i}"`)}try{O("git",["rev-parse","--verify",`refs/remotes/origin/${i}`],t);let o=O("git",["rev-list","--count",`origin/${i}..HEAD`],t);if(Number(o)>0)throw new Error(`Current HEAD has ${o} commit(s) ahead of "origin/${i}". Checkout "${i}" before running --create-pr so unrelated commits are not included.`)}catch(o){if(o instanceof Error&&o.message.includes("commit(s) ahead of"))throw o}}else try{let o=O("git",["symbolic-ref","--quiet","refs/remotes/origin/HEAD"],t),l=o.replace(/^refs\/remotes\/origin\//,""),a=O("git",["rev-list","--count",`${o}..HEAD`],t);if(Number(a)>0)throw new Error(`Current HEAD has ${a} commit(s) ahead of default branch "origin/${l}". Checkout "${l}" or pass --pr-base explicitly before running --create-pr so unrelated commits are not included.`)}catch(o){if(o instanceof Error&&o.message.includes("commit(s) ahead of"))throw o}if(r)try{throw O("git",["show-ref","--verify","--quiet",`refs/heads/${r}`],t),new Error(`Local branch "${r}" already exists. Choose a different --pr-branch or delete it first.`)}catch(o){if(o instanceof Error&&o.message.includes("already exists"))throw o}try{O("gh",["--version"],t)}catch{throw new Error('GitHub CLI ("gh") is required for --create-pr. Install it from https://cli.github.com/')}try{O("gh",["auth","status"],t)}catch(o){throw new Error(`GitHub CLI ("gh") is not authenticated. Run "gh auth login" first.
${Et(o)}`)}}function je(t,e){try{return O("git",["show-ref","--verify","--quiet",e],t),!0}catch{return!1}}function Xr(t,e){if(e)return e;let n=Hr();if(!je(t,`refs/heads/${n}`)&&!je(t,`refs/remotes/origin/${n}`))return n;for(let i=2;i<1e3;i++){let r=`${n}-${i}`;if(!je(t,`refs/heads/${r}`)&&!je(t,`refs/remotes/origin/${r}`))return r}return`${n}-${Date.now()}`}function kn(t,e,n){if(e.modifiedFiles.length===0)return{created:!1,filesChanged:[],skippedReason:"No files were modified by automatic fix generation."};let i=Xr(t,n.branchName),r=O("git",["rev-parse","--abbrev-ref","HEAD"],t),s=r==="HEAD"?O("git",["rev-parse","HEAD"],t):r,o=!1,l=!1,a=!1,d=!1;try{O("git",["checkout","-b",i],t),o=!0,O("git",["--literal-pathspecs","add","--",...e.modifiedFiles],t),l=!0;let y=`chore(a11y): apply ${e.appliedFixes.length} automated WCAG fix(es)`,b=`Modified files:
${e.modifiedFiles.map(T=>`- ${T}`).join(`
`)}`;O("git",["commit","-m",y,"-m",b],t),a=!0;let f=O("git",["rev-parse","HEAD"],t);O("git",["push","-u","origin",i],t),d=!0;let A=`chore(a11y): automated accessibility fixes (${e.appliedFixes.length} fix${e.appliedFixes.length===1?"":"es"})`,w=Kr(e,n),I;try{let T=O("git",["remote","get-url","origin"],t);I=Wr(T)}catch{}let L=ge.mkdtempSync(wt.join($n.tmpdir(),"ax-pr-body-")),g=wt.join(L,"pr-body.md"),p="";try{ge.writeFileSync(g,w,"utf-8");let T=["pr","create","--draft",...I?["--repo",I]:[],"--title",A,"--body-file",g,"--head",i,...n.baseBranch?["--base",n.baseBranch]:[]];p=O("gh",T,t)}finally{ge.rmSync(L,{recursive:!0,force:!0})}let R=p.match(/https?:\/\/\S+\/pull\/\d+/i);if(!R)throw new Error(`gh pr create did not return a valid pull request URL. Output: ${p||"(empty)"}`);let v=R[0];try{O("git",["checkout",s],t)}catch{}return{created:!0,branch:i,commitSha:f,prUrl:v,filesChanged:e.modifiedFiles}}catch(y){let b=Et(y),f=()=>{try{O("git",["checkout",s],t)}catch{}};if(d)throw f(),new Error(`Branch "${i}" was pushed to origin, but creating the draft PR with gh failed: ${b}`);if(a)throw f(),new Error(`Fixes were committed on local branch "${i}", but pushing to origin failed: ${b}
Retry manually with: git push -u origin ${i}`);try{l&&O("git",["--literal-pathspecs","reset","-q","HEAD","--",...e.modifiedFiles],t),O("git",["--literal-pathspecs","checkout","--",...e.modifiedFiles],t),o&&(f(),O("git",["branch","-D",i],t))}catch{}throw new Error(`Failed to create draft PR: ${b}`)}}var ze=D(require("fs")),Nn=D(require("path"));var Ge={CRITICAL:"\u{1F534}",SERIOUS:"\u{1F7E0}",MODERATE:"\u{1F7E1}",MINOR:"\u{1F535}"},Rt={CRITICAL:"Critical",SERIOUS:"Serious",MODERATE:"Moderate",MINOR:"Minor"};function We(t){let e={A:[],AA:[],AAA:[]};for(let n of t)e[n.wcag_level].push(n);return e}function He(t,e=["A","AA","AAA"]){return e.length===3?t:t.filter(n=>e.includes(n.wcag_level))}function Pn(t,e=["A","AA","AAA"]){let n=We(t),i=e.length===3?"A, AA, AAA":e.join(", "),r={A:"Critical blockers",AA:"Standard legal baseline",AAA:"Enhanced / specialized"},s=["A","AA","AAA"].map(o=>{let l=n[o].length,a=e.includes(o);return`| ${a?`**${o}**`:`~~${o}~~`} | ${r[o]} | ${a?l:"\u2014"} |`});return[`### WCAG Level Breakdown _(reporting: ${i})_`,"","| Level | Description | Issues |","|-------|-------------|--------|",...s,""]}function xt(t){let e={CRITICAL:[],SERIOUS:[],MODERATE:[],MINOR:[]};for(let n of t)e[n.severity].push(n);return e}function St(t){let e=new Map;for(let n of t){let i=e.get(n.file)||[];i.push(n),e.set(n.file,i)}return e}function $(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Ke(t){return{total:t.length,critical:t.filter(e=>e.severity==="CRITICAL").length,serious:t.filter(e=>e.severity==="SERIOUS").length,moderate:t.filter(e=>e.severity==="MODERATE").length,minor:t.filter(e=>e.severity==="MINOR").length,violations:t.filter(e=>e.severity==="CRITICAL"||e.severity==="SERIOUS"||e.severity==="MODERATE").length,goodPractices:t.filter(e=>e.severity==="MINOR").length}}var oe={provider:"Undefined",model:"Undefined",promptTokens:0,completionTokens:0};function Q(t,e,n=0,i=0){oe.provider=t,oe.model=e,oe.promptTokens+=n,oe.completionTokens+=i}function Se(){return{...oe,totalTokens:oe.promptTokens+oe.completionTokens}}function Ct(t){let{result:e,config:n}=t,i=He(e.issues,n.wcagLevels),r=Ke(i),s={...t,filteredIssues:i,stats:r},o=[],l={md:Yr,json:zr,html:qr};if(n.reportFormats.length===1){let d=n.reportFormats[0];return Fn(n.outputFile,l[d](s)),o.push(n.outputFile),o}let a=n.outputFile.replace(/\.(md|json|html)$/i,"");for(let d of n.reportFormats){let y=`${a}.${d}`;Fn(y,l[d](s)),o.push(y)}return o}function Fn(t,e){ze.mkdirSync(Nn.dirname(t),{recursive:!0}),ze.writeFileSync(t,e,"utf-8")}function zr(t){let{result:e,collection:n,config:i,startedAt:r,finishedAt:s,filteredIssues:o,stats:l,fixResult:a,prResult:d}=t,y=We(o),b=Se(),f={generatedAt:r.toISOString(),finishedAt:s.toISOString(),durationMs:s.getTime()-r.getTime(),repository:i.repoPath,base:n.diffBase??null,provider:i.llmProvider,model:i.model??null,wcagLevels:i.wcagLevels,filters:{include:i.includePaths,exclude:i.excludePaths},files:{discovered:n.totalDiscovered,analyzed:n.files.length,skipped:{unmatchedInclude:n.skippedByInclude,pattern:n.skippedByPattern,nonWeb:n.skippedByType,excluded:n.skippedByExclude,other:n.skippedOther}},batches:{total:e.totalBatches,succeeded:e.successfulBatches,failed:e.failedBatches.length},usage:b,summary:{total:l.total,violations:l.violations,suggestions:l.goodPractices,bySeverity:{CRITICAL:l.critical,SERIOUS:l.serious,MODERATE:l.moderate,MINOR:l.minor},byWcagLevel:{A:y.A.length,AA:y.AA.length,AAA:y.AAA.length}},issues:o,failedBatches:e.failedBatches,...a?{fixes:a}:{},...d?{draftPr:d}:{}};return JSON.stringify(f,null,2)+`
`}function qr(t){let{result:e,collection:n,config:i,startedAt:r,finishedAt:s,filteredIssues:o,stats:l}=t,a=We(o),d=Se(),y=((s.getTime()-r.getTime())/1e3).toFixed(1),b=l.violations>0,f=b?"Issues Found":"No Violations",A=b?"status-fail":"status-pass",w={A:"Critical blockers",AA:"Standard legal baseline",AAA:"Enhanced / specialized"},I=["A","AA","AAA"].map(h=>{let m=i.wcagLevels.includes(h),S=m?`<strong>${h}</strong>`:`<s>${h}</s><span class="sr-only"> (not checked)</span>`,x=m?String(a[h].length):"\u2014 (not checked)";return`<tr><th scope="row">${S}</th><td>${w[h]}</td><td>${x}</td></tr>`}).join(`
`),L=xt(o),g=["CRITICAL","SERIOUS","MODERATE","MINOR"],p=o.length===0?'<p class="empty-state">No WCAG 2.2 issues found in the analyzed files.</p>':g.map(h=>{let m=L[h];if(!m||m.length===0)return"";let S=h==="MINOR"?"Minor (Suggestions)":Rt[h],x=St(m),K=Array.from(x.entries()).map(([W,q])=>{let F=q.map(k=>{let at=k.line!==null&&k.line!==void 0?` \u2014 line ${k.line}`:"";return`<details class="issue-card">
  <summary>
    <span class="badge ${`sev-${k.severity.toLowerCase()}`}">${$(k.severity)}</span>
    <strong>${Xe(k.title)}</strong>${at}
    <span class="meta-inline">WCAG ${$(k.wcag_criterion)} \xB7 Level ${$(k.wcag_level)}</span>
  </summary>
  <div class="issue-body">
    <div class="issue-attrs">
      <span><strong>WCAG:</strong> ${$(k.wcag_criterion)} (Level ${$(k.wcag_level)})</span>
      <span><strong>Severity:</strong> ${$(k.severity)}</span>
      <span><strong>Confidence:</strong> ${$(k.confidence)}</span>
    </div>
    <p>${Xe(k.description)}</p>
    <p><strong>Impact:</strong> ${Xe(k.impact)}</p>
    <p class="fix-label"><strong>Suggested fix:</strong></p>
    <pre tabindex="0"><code>${$(k.suggestion)}</code></pre>
  </div>
</details>`}).join(`
`);return`<div class="file-group"><h4><code>${$(W)}</code></h4>
${F}</div>`}).join(`
`);return`<section class="severity-section">
  <h3>${Ge[h]} ${$(S)} (${m.length})</h3>
  ${K}
</section>`}).join(`
`),R=e.failedBatches.length===0?"":`<section class="card warnings">
  <h2>Processing Warnings</h2>
  <p>${e.failedBatches.length} batch(es) failed to process. Some files may not have been analyzed.</p>
  ${e.failedBatches.map(h=>`<div class="warning-item">
    <h3>Batch ${h.batchIndex+1}</h3>
    <p><strong>Error:</strong> ${$(h.error)}</p>
    <ul>${h.files.map(m=>`<li><code>${$(m)}</code></li>`).join("")}</ul>
  </div>`).join(`
`)}
</section>`,v=[i.includePaths.length>0?`<p><strong>Include patterns:</strong> ${i.includePaths.map(h=>`<code>${$(h)}</code>`).join(", ")}</p>`:"",i.excludePaths.length>0?`<p><strong>Exclude patterns:</strong> ${i.excludePaths.map(h=>`<code>${$(h)}</code>`).join(", ")}</p>`:""].filter(Boolean).join(`
`),T=n.skippedByInclude>0?`
          <tr><td>Skipped (outside <code>--include</code>)</td><td>${n.skippedByInclude}</td></tr>`:"",C=n.skippedOther>0?`
          <tr><td>Skipped (size / unreadable / max-files)</td><td>${n.skippedOther}</td></tr>`:"",P=n.diffBase?`<tr><td>Changes Since</td><td><code>${$(n.diffBase.ref)}</code> (merge base <code>${n.diffBase.mergeBase.slice(0,7)}</code>)</td></tr>
          `:"",_=i.model?` (${$(i.model)})`:"",c=r.toISOString().replace("T"," ").slice(0,19),u=s.toISOString().replace("T"," ").slice(0,19);return`<!DOCTYPE html>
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
      <p class="subtitle">Generated by <strong>ax-review</strong> \xB7 ${c} UTC</p>
    </header>

    <section class="card">
      <h2>Run Summary</h2>
      <table>
        <thead><tr><th scope="col">Property</th><th scope="col">Value</th></tr></thead>
        <tbody>
          <tr><td>Repository</td><td><code>${$(i.repoPath)}</code></td></tr>
          <tr><td>LLM Provider</td><td>${$(i.llmProvider)}${_}</td></tr>
          ${P}<tr><td>WCAG Levels</td><td>${$(i.wcagLevels.join(", "))}</td></tr>
          <tr><td>Files Discovered</td><td>${n.totalDiscovered}</td></tr>
          <tr><td>Files Analyzed</td><td>${n.files.length}</td></tr>${T}
          <tr><td>Skipped (pattern / non-web / excluded)</td><td>${n.skippedByPattern} / ${n.skippedByType} / ${n.skippedByExclude}</td></tr>${C}
          <tr><td>Batches</td><td>${e.successfulBatches}/${e.totalBatches} succeeded</td></tr>
          <tr><td>Token Usage</td><td>${d.totalTokens} total (${d.promptTokens} prompt, ${d.completionTokens} completion)</td></tr>
          <tr><td>Duration</td><td>${y} s</td></tr>
        </tbody>
      </table>
      ${v}
    </section>

    <section class="card">
      <h2>Results <span class="status-pill ${A}">${f}</span></h2>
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
        <tbody>${I}</tbody>
      </table>
    </section>

    <section class="card">
      <h2>Issues (${o.length})</h2>
      ${p}
    </section>

    ${t.fixResult?`<section class="card">
      <h2>Automated Fixes</h2>
      <p><strong>Files modified:</strong> ${t.fixResult.modifiedFiles.length} \xB7 <strong>Applied:</strong> ${t.fixResult.appliedFixes.length} \xB7 <strong>Skipped:</strong> ${t.fixResult.skippedFixes.length}</p>
      ${ts(t.prResult)}
    </section>`:""}

    ${R}

    <footer>
      Report generated by <a href="https://github.com/rtCamp/ax-review">ax-review</a> \xB7 Finished at ${u} UTC
    </footer>
  </main>
</body>
</html>
`}function Yr(t){let{result:e,collection:n,config:i,startedAt:r,finishedAt:s,filteredIssues:o,stats:l}=t,a=[];a.push("# Accessibility Audit Report"),a.push(""),a.push(`> Generated by **ax-review** \xB7 ${r.toISOString().replace("T"," ").slice(0,19)} UTC`),a.push(""),a.push("## Run Summary"),a.push(""),a.push("| Property | Value |"),a.push("|----------|-------|"),a.push(`| Repository | \`${i.repoPath}\` |`),a.push(`| LLM Provider | ${i.llmProvider}${i.model?` (${i.model})`:""} |`),n.diffBase&&a.push(`| Changes Since | \`${n.diffBase.ref}\` (merge base \`${n.diffBase.mergeBase.slice(0,7)}\`) |`),a.push(`| WCAG Levels | ${i.wcagLevels.join(", ")} |`),a.push(`| Files Discovered | ${n.totalDiscovered} |`),a.push(`| Files Analyzed | ${n.files.length} |`),n.skippedByInclude>0&&a.push(`| Skipped (outside \`--include\`) | ${n.skippedByInclude} |`),a.push(`| Skipped (pattern) | ${n.skippedByPattern} |`),a.push(`| Skipped (non-web) | ${n.skippedByType} |`),a.push(`| Skipped (excluded) | ${n.skippedByExclude} |`),n.skippedOther>0&&a.push(`| Skipped (size / unreadable / max-files) | ${n.skippedOther} |`),a.push(`| Batches | ${e.successfulBatches}/${e.totalBatches} succeeded |`);let d=s.getTime()-r.getTime();a.push(`| Duration | ${(d/1e3).toFixed(1)} s |`),a.push(""),i.includePaths.length>0&&(a.push(`**Include patterns:** ${i.includePaths.map(b=>`\`${b}\``).join(", ")}`),a.push("")),i.excludePaths.length>0&&(a.push(`**Exclude patterns:** ${i.excludePaths.map(b=>`\`${b}\``).join(", ")}`),a.push(""));let y=l.violations>0?"\u{1F534} Issues Found":"\u{1F7E2} No Violations";if(a.push(`## Results \u2014 ${y}`),a.push(""),a.push("| Metric | Count |"),a.push("|--------|-------|"),a.push(`| Violations (CRITICAL + SERIOUS + MODERATE) | **${l.violations}** |`),a.push(`| Suggestions (MINOR) | **${l.goodPractices}** |`),a.push(`| Total Issues | **${l.total}** |`),a.push(""),a.push("| Severity | Count |"),a.push("|----------|-------|"),a.push(`| \u{1F534} Critical | ${l.critical} |`),a.push(`| \u{1F7E0} Serious  | ${l.serious} |`),a.push(`| \u{1F7E1} Moderate | ${l.moderate} |`),a.push(`| \u{1F535} Minor    | ${l.minor} |`),a.push(""),a.push(...Pn(o,i.wcagLevels)),o.length>0?(a.push("## Issues"),a.push(""),a.push(...Vr(o))):(a.push("## Issues"),a.push(""),a.push("**No WCAG 2.2 issues found in the analyzed files.** \u{1F389}"),a.push("")),t.fixResult&&(a.push("## Automated Fixes"),a.push(""),a.push(`- **Files modified:** ${t.fixResult.modifiedFiles.length}`),a.push(`- **Fixes applied:** ${t.fixResult.appliedFixes.length}`),a.push(`- **Fixes skipped:** ${t.fixResult.skippedFixes.length}`),t.prResult?.created&&t.prResult.prUrl&&a.push(`- **Draft PR:** ${t.prResult.prUrl} (\`${t.prResult.branch??""}\`)`),a.push("")),e.failedBatches.length>0){a.push("## \u26A0\uFE0F Processing Warnings"),a.push(""),a.push(`${e.failedBatches.length} batch(es) failed to process. Some files may not have been analyzed.`),a.push("");for(let b of e.failedBatches){a.push(`### Batch ${b.batchIndex+1}`),a.push(""),a.push(`**Error:** ${b.error}`),a.push(""),a.push("**Files:**");for(let f of b.files)a.push(`- \`${f}\``);a.push("")}}return a.push("---"),a.push(""),a.push(`*Report generated by [ax-review](https://github.com/rtCamp/ax-review) \xB7 Finished at ${s.toISOString().replace("T"," ").slice(0,19)} UTC*`),a.join(`
`)}function Vr(t){let e=xt(t),n=[],i=["CRITICAL","SERIOUS","MODERATE","MINOR"];for(let r of i){let s=e[r];if(!s||s.length===0)continue;let o=r==="MINOR"?"Minor (Suggestions)":Rt[r];n.push(`### ${Ge[r]} ${o} (${s.length})`),n.push("");let l=St(s);for(let[a,d]of l){n.push(`#### \`${a}\``),n.push("");for(let y of d)n.push(...Zr(y))}}return n}function Jr(t){let e=2;for(let n of t.matchAll(/`+/g))n[0].length>e&&(e=n[0].length);return"`".repeat(e+1)}function Zr(t){let e=Ge[t.severity],n=t.line!==null&&t.line!==void 0?` \u2014 line ${t.line}`:"",i=Xe(t.title),r=`WCAG ${$(t.wcag_criterion)} \xB7 Level ${t.wcag_level}`,s=Jr(t.suggestion);return["<details>",`<summary>${e} <strong>${i}</strong>${n} (${r})</summary>`,"",'<p style="padding-top:1px"></p>',"",`- **WCAG:** ${t.wcag_criterion} (Level ${t.wcag_level})`,`- **Severity:** ${t.severity}`,`- **Confidence:** ${t.confidence}`,"",Mn(t.description),"",`**Impact:** ${Mn(t.impact)}`,"","**Suggested fix:**",s,t.suggestion,s,"","</details>",""]}var Dn="<\\/?[a-zA-Z][a-zA-Z0-9-]*(?:\\s+[^<>`]*)?\\/?>";function Mn(t){let e=String(t||""),n=/(```[\s\S]*?```|`[^`]+`)/g,i=new RegExp(`${Dn}(?:<\\/[a-zA-Z][a-zA-Z0-9-]*>)?`,"g"),r="",s=0;for(let l of e.matchAll(n)){let a=l.index??0,d=e.slice(s,a);r+=d.replace(i,y=>`\`${y}\``),r+=l[0],s=a+l[0].length}let o=e.slice(s);return r+=o.replace(i,l=>`\`${l}\``),r}function Xe(t){let e=String(t||""),n=new RegExp(`(\`[^\`]+\`|${Dn})`,"g"),i="",r=0;for(let s of e.matchAll(n)){let o=s.index??0;i+=$(e.slice(r,o));let l=s[0],a=l.startsWith("`")?l.slice(1,-1):l;i+=`<code>${$(a)}</code>`,r=o+l.length}return i+=$(e.slice(r)),i}function Qr(t){return $(t).replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function es(t){try{let e=new URL(t);return e.protocol==="http:"||e.protocol==="https:"}catch{return!1}}function ts(t){if(!t?.created||!t.prUrl)return"";let e=t.prUrl,n=$(t.branch??"");return`<p><strong>Draft PR:</strong> ${es(e)?`<a href="${Qr(e)}">${$(e)}</a>`:`<code>${$(e)}</code>`} (<code>${n}</code>)</p>`}var Un;(function(t){t.STRING="string",t.NUMBER="number",t.INTEGER="integer",t.BOOLEAN="boolean",t.ARRAY="array",t.OBJECT="object"})(Un||(Un={}));var Bn;(function(t){t.LANGUAGE_UNSPECIFIED="language_unspecified",t.PYTHON="python"})(Bn||(Bn={}));var jn;(function(t){t.OUTCOME_UNSPECIFIED="outcome_unspecified",t.OUTCOME_OK="outcome_ok",t.OUTCOME_FAILED="outcome_failed",t.OUTCOME_DEADLINE_EXCEEDED="outcome_deadline_exceeded"})(jn||(jn={}));var Gn=["user","model","function","system"],ae;(function(t){t.HARM_CATEGORY_UNSPECIFIED="HARM_CATEGORY_UNSPECIFIED",t.HARM_CATEGORY_HATE_SPEECH="HARM_CATEGORY_HATE_SPEECH",t.HARM_CATEGORY_SEXUALLY_EXPLICIT="HARM_CATEGORY_SEXUALLY_EXPLICIT",t.HARM_CATEGORY_HARASSMENT="HARM_CATEGORY_HARASSMENT",t.HARM_CATEGORY_DANGEROUS_CONTENT="HARM_CATEGORY_DANGEROUS_CONTENT",t.HARM_CATEGORY_CIVIC_INTEGRITY="HARM_CATEGORY_CIVIC_INTEGRITY"})(ae||(ae={}));var le;(function(t){t.HARM_BLOCK_THRESHOLD_UNSPECIFIED="HARM_BLOCK_THRESHOLD_UNSPECIFIED",t.BLOCK_LOW_AND_ABOVE="BLOCK_LOW_AND_ABOVE",t.BLOCK_MEDIUM_AND_ABOVE="BLOCK_MEDIUM_AND_ABOVE",t.BLOCK_ONLY_HIGH="BLOCK_ONLY_HIGH",t.BLOCK_NONE="BLOCK_NONE"})(le||(le={}));var Wn;(function(t){t.HARM_PROBABILITY_UNSPECIFIED="HARM_PROBABILITY_UNSPECIFIED",t.NEGLIGIBLE="NEGLIGIBLE",t.LOW="LOW",t.MEDIUM="MEDIUM",t.HIGH="HIGH"})(Wn||(Wn={}));var Hn;(function(t){t.BLOCKED_REASON_UNSPECIFIED="BLOCKED_REASON_UNSPECIFIED",t.SAFETY="SAFETY",t.OTHER="OTHER"})(Hn||(Hn={}));var Ce;(function(t){t.FINISH_REASON_UNSPECIFIED="FINISH_REASON_UNSPECIFIED",t.STOP="STOP",t.MAX_TOKENS="MAX_TOKENS",t.SAFETY="SAFETY",t.RECITATION="RECITATION",t.LANGUAGE="LANGUAGE",t.BLOCKLIST="BLOCKLIST",t.PROHIBITED_CONTENT="PROHIBITED_CONTENT",t.SPII="SPII",t.MALFORMED_FUNCTION_CALL="MALFORMED_FUNCTION_CALL",t.OTHER="OTHER"})(Ce||(Ce={}));var Kn;(function(t){t.TASK_TYPE_UNSPECIFIED="TASK_TYPE_UNSPECIFIED",t.RETRIEVAL_QUERY="RETRIEVAL_QUERY",t.RETRIEVAL_DOCUMENT="RETRIEVAL_DOCUMENT",t.SEMANTIC_SIMILARITY="SEMANTIC_SIMILARITY",t.CLASSIFICATION="CLASSIFICATION",t.CLUSTERING="CLUSTERING"})(Kn||(Kn={}));var Xn;(function(t){t.MODE_UNSPECIFIED="MODE_UNSPECIFIED",t.AUTO="AUTO",t.ANY="ANY",t.NONE="NONE"})(Xn||(Xn={}));var zn;(function(t){t.MODE_UNSPECIFIED="MODE_UNSPECIFIED",t.MODE_DYNAMIC="MODE_DYNAMIC"})(zn||(zn={}));var B=class extends Error{constructor(e){super(`[GoogleGenerativeAI Error]: ${e}`)}},ee=class extends B{constructor(e,n){super(e),this.response=n}},Ye=class extends B{constructor(e,n,i,r){super(e),this.status=n,this.statusText=i,this.errorDetails=r}},J=class extends B{},Ve=class extends B{};var ns="https://generativelanguage.googleapis.com",is="v1beta",rs="0.24.1",ss="genai-js",ce;(function(t){t.GENERATE_CONTENT="generateContent",t.STREAM_GENERATE_CONTENT="streamGenerateContent",t.COUNT_TOKENS="countTokens",t.EMBED_CONTENT="embedContent",t.BATCH_EMBED_CONTENTS="batchEmbedContents"})(ce||(ce={}));var It=class{constructor(e,n,i,r,s){this.model=e,this.task=n,this.apiKey=i,this.stream=r,this.requestOptions=s}toString(){var e,n;let i=((e=this.requestOptions)===null||e===void 0?void 0:e.apiVersion)||is,s=`${((n=this.requestOptions)===null||n===void 0?void 0:n.baseUrl)||ns}/${i}/${this.model}:${this.task}`;return this.stream&&(s+="?alt=sse"),s}};function os(t){let e=[];return t?.apiClient&&e.push(t.apiClient),e.push(`${ss}/${rs}`),e.join(" ")}async function as(t){var e;let n=new Headers;n.append("Content-Type","application/json"),n.append("x-goog-api-client",os(t.requestOptions)),n.append("x-goog-api-key",t.apiKey);let i=(e=t.requestOptions)===null||e===void 0?void 0:e.customHeaders;if(i){if(!(i instanceof Headers))try{i=new Headers(i)}catch(r){throw new J(`unable to convert customHeaders value ${JSON.stringify(i)} to Headers: ${r.message}`)}for(let[r,s]of i.entries()){if(r==="x-goog-api-key")throw new J(`Cannot set reserved header name ${r}`);if(r==="x-goog-api-client")throw new J(`Header name ${r} can only be set using the apiClient field`);n.append(r,s)}}return n}async function ls(t,e,n,i,r,s){let o=new It(t,e,n,i,s);return{url:o.toString(),fetchOptions:Object.assign(Object.assign({},fs(s)),{method:"POST",headers:await as(o),body:r})}}async function Le(t,e,n,i,r,s={},o=fetch){let{url:l,fetchOptions:a}=await ls(t,e,n,i,r,s);return cs(l,a,o)}async function cs(t,e,n=fetch){let i;try{i=await n(t,e)}catch(r){ds(r,t)}return i.ok||await us(i,t),i}function ds(t,e){let n=t;throw n.name==="AbortError"?(n=new Ve(`Request aborted when fetching ${e.toString()}: ${t.message}`),n.stack=t.stack):t instanceof Ye||t instanceof J||(n=new B(`Error fetching from ${e.toString()}: ${t.message}`),n.stack=t.stack),n}async function us(t,e){let n="",i;try{let r=await t.json();n=r.error.message,r.error.details&&(n+=` ${JSON.stringify(r.error.details)}`,i=r.error.details)}catch{}throw new Ye(`Error fetching from ${e.toString()}: [${t.status} ${t.statusText}] ${n}`,t.status,t.statusText,i)}function fs(t){let e={};if(t?.signal!==void 0||t?.timeout>=0){let n=new AbortController;t?.timeout>=0&&setTimeout(()=>n.abort(),t.timeout),t?.signal&&t.signal.addEventListener("abort",()=>{n.abort()}),e.signal=n.signal}return e}function Lt(t){return t.text=()=>{if(t.candidates&&t.candidates.length>0){if(t.candidates.length>1&&console.warn(`This response had ${t.candidates.length} candidates. Returning text from the first candidate only. Access response.candidates directly to use the other candidates.`),qe(t.candidates[0]))throw new ee(`${te(t)}`,t);return ps(t)}else if(t.promptFeedback)throw new ee(`Text not available. ${te(t)}`,t);return""},t.functionCall=()=>{if(t.candidates&&t.candidates.length>0){if(t.candidates.length>1&&console.warn(`This response had ${t.candidates.length} candidates. Returning function calls from the first candidate only. Access response.candidates directly to use the other candidates.`),qe(t.candidates[0]))throw new ee(`${te(t)}`,t);return console.warn("response.functionCall() is deprecated. Use response.functionCalls() instead."),qn(t)[0]}else if(t.promptFeedback)throw new ee(`Function call not available. ${te(t)}`,t)},t.functionCalls=()=>{if(t.candidates&&t.candidates.length>0){if(t.candidates.length>1&&console.warn(`This response had ${t.candidates.length} candidates. Returning function calls from the first candidate only. Access response.candidates directly to use the other candidates.`),qe(t.candidates[0]))throw new ee(`${te(t)}`,t);return qn(t)}else if(t.promptFeedback)throw new ee(`Function call not available. ${te(t)}`,t)},t}function ps(t){var e,n,i,r;let s=[];if(!((n=(e=t.candidates)===null||e===void 0?void 0:e[0].content)===null||n===void 0)&&n.parts)for(let o of(r=(i=t.candidates)===null||i===void 0?void 0:i[0].content)===null||r===void 0?void 0:r.parts)o.text&&s.push(o.text),o.executableCode&&s.push("\n```"+o.executableCode.language+`
`+o.executableCode.code+"\n```\n"),o.codeExecutionResult&&s.push("\n```\n"+o.codeExecutionResult.output+"\n```\n");return s.length>0?s.join(""):""}function qn(t){var e,n,i,r;let s=[];if(!((n=(e=t.candidates)===null||e===void 0?void 0:e[0].content)===null||n===void 0)&&n.parts)for(let o of(r=(i=t.candidates)===null||i===void 0?void 0:i[0].content)===null||r===void 0?void 0:r.parts)o.functionCall&&s.push(o.functionCall);if(s.length>0)return s}var hs=[Ce.RECITATION,Ce.SAFETY,Ce.LANGUAGE];function qe(t){return!!t.finishReason&&hs.includes(t.finishReason)}function te(t){var e,n,i;let r="";if((!t.candidates||t.candidates.length===0)&&t.promptFeedback)r+="Response was blocked",!((e=t.promptFeedback)===null||e===void 0)&&e.blockReason&&(r+=` due to ${t.promptFeedback.blockReason}`),!((n=t.promptFeedback)===null||n===void 0)&&n.blockReasonMessage&&(r+=`: ${t.promptFeedback.blockReasonMessage}`);else if(!((i=t.candidates)===null||i===void 0)&&i[0]){let s=t.candidates[0];qe(s)&&(r+=`Candidate was blocked due to ${s.finishReason}`,s.finishMessage&&(r+=`: ${s.finishMessage}`))}return r}function Ie(t){return this instanceof Ie?(this.v=t,this):new Ie(t)}function gs(t,e,n){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var i=n.apply(t,e||[]),r,s=[];return r={},o("next"),o("throw"),o("return"),r[Symbol.asyncIterator]=function(){return this},r;function o(f){i[f]&&(r[f]=function(A){return new Promise(function(w,I){s.push([f,A,w,I])>1||l(f,A)})})}function l(f,A){try{a(i[f](A))}catch(w){b(s[0][3],w)}}function a(f){f.value instanceof Ie?Promise.resolve(f.value.v).then(d,y):b(s[0][2],f)}function d(f){l("next",f)}function y(f){l("throw",f)}function b(f,A){f(A),s.shift(),s.length&&l(s[0][0],s[0][1])}}var Yn=/^data\: (.*)(?:\n\n|\r\r|\r\n\r\n)/;function ms(t){let e=t.body.pipeThrough(new TextDecoderStream("utf8",{fatal:!0})),n=vs(e),[i,r]=n.tee();return{stream:bs(i),response:ys(r)}}async function ys(t){let e=[],n=t.getReader();for(;;){let{done:i,value:r}=await n.read();if(i)return Lt(As(e));e.push(r)}}function bs(t){return gs(this,arguments,function*(){let n=t.getReader();for(;;){let{value:i,done:r}=yield Ie(n.read());if(r)break;yield yield Ie(Lt(i))}})}function vs(t){let e=t.getReader();return new ReadableStream({start(i){let r="";return s();function s(){return e.read().then(({value:o,done:l})=>{if(l){if(r.trim()){i.error(new B("Failed to parse stream"));return}i.close();return}r+=o;let a=r.match(Yn),d;for(;a;){try{d=JSON.parse(a[1])}catch{i.error(new B(`Error parsing JSON response: "${a[1]}"`));return}i.enqueue(d),r=r.substring(a[0].length),a=r.match(Yn)}return s()}).catch(o=>{let l=o;throw l.stack=o.stack,l.name==="AbortError"?l=new Ve("Request aborted when reading from the stream"):l=new B("Error reading from the stream"),l})}}})}function As(t){let e=t[t.length-1],n={promptFeedback:e?.promptFeedback};for(let i of t){if(i.candidates){let r=0;for(let s of i.candidates)if(n.candidates||(n.candidates=[]),n.candidates[r]||(n.candidates[r]={index:r}),n.candidates[r].citationMetadata=s.citationMetadata,n.candidates[r].groundingMetadata=s.groundingMetadata,n.candidates[r].finishReason=s.finishReason,n.candidates[r].finishMessage=s.finishMessage,n.candidates[r].safetyRatings=s.safetyRatings,s.content&&s.content.parts){n.candidates[r].content||(n.candidates[r].content={role:s.content.role||"user",parts:[]});let o={};for(let l of s.content.parts)l.text&&(o.text=l.text),l.functionCall&&(o.functionCall=l.functionCall),l.executableCode&&(o.executableCode=l.executableCode),l.codeExecutionResult&&(o.codeExecutionResult=l.codeExecutionResult),Object.keys(o).length===0&&(o.text=""),n.candidates[r].content.parts.push(o)}r++}i.usageMetadata&&(n.usageMetadata=i.usageMetadata)}return n}async function ei(t,e,n,i){let r=await Le(e,ce.STREAM_GENERATE_CONTENT,t,!0,JSON.stringify(n),i);return ms(r)}async function ti(t,e,n,i){let s=await(await Le(e,ce.GENERATE_CONTENT,t,!1,JSON.stringify(n),i)).json();return{response:Lt(s)}}function ni(t){if(t!=null){if(typeof t=="string")return{role:"system",parts:[{text:t}]};if(t.text)return{role:"system",parts:[t]};if(t.parts)return t.role?t:{role:"system",parts:t.parts}}}function Te(t){let e=[];if(typeof t=="string")e=[{text:t}];else for(let n of t)typeof n=="string"?e.push({text:n}):e.push(n);return ws(e)}function ws(t){let e={role:"user",parts:[]},n={role:"function",parts:[]},i=!1,r=!1;for(let s of t)"functionResponse"in s?(n.parts.push(s),r=!0):(e.parts.push(s),i=!0);if(i&&r)throw new B("Within a single message, FunctionResponse cannot be mixed with other type of part in the request for sending chat message.");if(!i&&!r)throw new B("No content is provided for sending chat message.");return i?e:n}function Es(t,e){var n;let i={model:e?.model,generationConfig:e?.generationConfig,safetySettings:e?.safetySettings,tools:e?.tools,toolConfig:e?.toolConfig,systemInstruction:e?.systemInstruction,cachedContent:(n=e?.cachedContent)===null||n===void 0?void 0:n.name,contents:[]},r=t.generateContentRequest!=null;if(t.contents){if(r)throw new J("CountTokensRequest must have one of contents or generateContentRequest, not both.");i.contents=t.contents}else if(r)i=Object.assign(Object.assign({},i),t.generateContentRequest);else{let s=Te(t);i.contents=[s]}return{generateContentRequest:i}}function Vn(t){let e;return t.contents?e=t:e={contents:[Te(t)]},t.systemInstruction&&(e.systemInstruction=ni(t.systemInstruction)),e}function Rs(t){return typeof t=="string"||Array.isArray(t)?{content:Te(t)}:t}var Jn=["text","inlineData","functionCall","functionResponse","executableCode","codeExecutionResult"],xs={user:["text","inlineData"],function:["functionResponse"],model:["text","functionCall","executableCode","codeExecutionResult"],system:["text"]};function Ss(t){let e=!1;for(let n of t){let{role:i,parts:r}=n;if(!e&&i!=="user")throw new B(`First content should be with role 'user', got ${i}`);if(!Gn.includes(i))throw new B(`Each item should include role field. Got ${i} but valid roles are: ${JSON.stringify(Gn)}`);if(!Array.isArray(r))throw new B("Content should have 'parts' property with an array of Parts");if(r.length===0)throw new B("Each Content should have at least one part");let s={text:0,inlineData:0,functionCall:0,functionResponse:0,fileData:0,executableCode:0,codeExecutionResult:0};for(let l of r)for(let a of Jn)a in l&&(s[a]+=1);let o=xs[i];for(let l of Jn)if(!o.includes(l)&&s[l]>0)throw new B(`Content with role '${i}' can't contain '${l}' part`);e=!0}}function Zn(t){var e;if(t.candidates===void 0||t.candidates.length===0)return!1;let n=(e=t.candidates[0])===null||e===void 0?void 0:e.content;if(n===void 0||n.parts===void 0||n.parts.length===0)return!1;for(let i of n.parts)if(i===void 0||Object.keys(i).length===0||i.text!==void 0&&i.text==="")return!1;return!0}var Qn="SILENT_ERROR",Tt=class{constructor(e,n,i,r={}){this.model=n,this.params=i,this._requestOptions=r,this._history=[],this._sendPromise=Promise.resolve(),this._apiKey=e,i?.history&&(Ss(i.history),this._history=i.history)}async getHistory(){return await this._sendPromise,this._history}async sendMessage(e,n={}){var i,r,s,o,l,a;await this._sendPromise;let d=Te(e),y={safetySettings:(i=this.params)===null||i===void 0?void 0:i.safetySettings,generationConfig:(r=this.params)===null||r===void 0?void 0:r.generationConfig,tools:(s=this.params)===null||s===void 0?void 0:s.tools,toolConfig:(o=this.params)===null||o===void 0?void 0:o.toolConfig,systemInstruction:(l=this.params)===null||l===void 0?void 0:l.systemInstruction,cachedContent:(a=this.params)===null||a===void 0?void 0:a.cachedContent,contents:[...this._history,d]},b=Object.assign(Object.assign({},this._requestOptions),n),f;return this._sendPromise=this._sendPromise.then(()=>ti(this._apiKey,this.model,y,b)).then(A=>{var w;if(Zn(A.response)){this._history.push(d);let I=Object.assign({parts:[],role:"model"},(w=A.response.candidates)===null||w===void 0?void 0:w[0].content);this._history.push(I)}else{let I=te(A.response);I&&console.warn(`sendMessage() was unsuccessful. ${I}. Inspect response object for details.`)}f=A}).catch(A=>{throw this._sendPromise=Promise.resolve(),A}),await this._sendPromise,f}async sendMessageStream(e,n={}){var i,r,s,o,l,a;await this._sendPromise;let d=Te(e),y={safetySettings:(i=this.params)===null||i===void 0?void 0:i.safetySettings,generationConfig:(r=this.params)===null||r===void 0?void 0:r.generationConfig,tools:(s=this.params)===null||s===void 0?void 0:s.tools,toolConfig:(o=this.params)===null||o===void 0?void 0:o.toolConfig,systemInstruction:(l=this.params)===null||l===void 0?void 0:l.systemInstruction,cachedContent:(a=this.params)===null||a===void 0?void 0:a.cachedContent,contents:[...this._history,d]},b=Object.assign(Object.assign({},this._requestOptions),n),f=ei(this._apiKey,this.model,y,b);return this._sendPromise=this._sendPromise.then(()=>f).catch(A=>{throw new Error(Qn)}).then(A=>A.response).then(A=>{if(Zn(A)){this._history.push(d);let w=Object.assign({},A.candidates[0].content);w.role||(w.role="model"),this._history.push(w)}else{let w=te(A);w&&console.warn(`sendMessageStream() was unsuccessful. ${w}. Inspect response object for details.`)}}).catch(A=>{A.message!==Qn&&console.error(A)}),f}};async function Cs(t,e,n,i){return(await Le(e,ce.COUNT_TOKENS,t,!1,JSON.stringify(n),i)).json()}async function Is(t,e,n,i){return(await Le(e,ce.EMBED_CONTENT,t,!1,JSON.stringify(n),i)).json()}async function Ts(t,e,n,i){let r=n.requests.map(o=>Object.assign(Object.assign({},o),{model:e}));return(await Le(e,ce.BATCH_EMBED_CONTENTS,t,!1,JSON.stringify({requests:r}),i)).json()}var Je=class{constructor(e,n,i={}){this.apiKey=e,this._requestOptions=i,n.model.includes("/")?this.model=n.model:this.model=`models/${n.model}`,this.generationConfig=n.generationConfig||{},this.safetySettings=n.safetySettings||[],this.tools=n.tools,this.toolConfig=n.toolConfig,this.systemInstruction=ni(n.systemInstruction),this.cachedContent=n.cachedContent}async generateContent(e,n={}){var i;let r=Vn(e),s=Object.assign(Object.assign({},this._requestOptions),n);return ti(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(i=this.cachedContent)===null||i===void 0?void 0:i.name},r),s)}async generateContentStream(e,n={}){var i;let r=Vn(e),s=Object.assign(Object.assign({},this._requestOptions),n);return ei(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(i=this.cachedContent)===null||i===void 0?void 0:i.name},r),s)}startChat(e){var n;return new Tt(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(n=this.cachedContent)===null||n===void 0?void 0:n.name},e),this._requestOptions)}async countTokens(e,n={}){let i=Es(e,{model:this.model,generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:this.cachedContent}),r=Object.assign(Object.assign({},this._requestOptions),n);return Cs(this.apiKey,this.model,i,r)}async embedContent(e,n={}){let i=Rs(e),r=Object.assign(Object.assign({},this._requestOptions),n);return Is(this.apiKey,this.model,i,r)}async batchEmbedContents(e,n={}){let i=Object.assign(Object.assign({},this._requestOptions),n);return Ts(this.apiKey,this.model,e,i)}};var Ze=class{constructor(e){this.apiKey=e}getGenerativeModel(e,n){if(!e.model)throw new B("Must provide a model name. Example: genai.getGenerativeModel({ model: 'my-model-name' })");return new Je(this.apiKey,e,n)}getGenerativeModelFromCachedContent(e,n,i){if(!e.name)throw new J("Cached content must contain a `name` field.");if(!e.model)throw new J("Cached content must contain a `model` field.");let r=["model","systemInstruction"];for(let o of r)if(n?.[o]&&e[o]&&n?.[o]!==e[o]){if(o==="model"){let l=n.model.startsWith("models/")?n.model.replace("models/",""):n.model,a=e.model.startsWith("models/")?e.model.replace("models/",""):e.model;if(l===a)continue}throw new J(`Different value for "${o}" specified in modelParams (${n[o]}) and cachedContent (${e[o]})`)}let s=Object.assign(Object.assign({},n),{model:e.model,tools:e.tools,toolConfig:e.toolConfig,systemInstruction:e.systemInstruction,cachedContent:e});return new Je(this.apiKey,s,i)}};var E=class extends Error{originalError;isRetryable;constructor(e,n,i=!1){super(e),this.name="LLMError",this.originalError=n,this.isRetryable=i}};function ii(t){if(typeof t!="object"||t===null)return!1;let e=t;if(!Array.isArray(e.issues)||typeof e.summary!="string")return!1;for(let n of e.issues)if(!Ls(n))return!1;return!0}function Ls(t){if(typeof t!="object"||t===null)return!1;let e=t;return typeof e.file=="string"&&(e.line===null||typeof e.line=="number")&&typeof e.wcag_criterion=="string"&&_s(e.wcag_level)&&$s(e.severity)&&Os(e.confidence)&&typeof e.title=="string"&&typeof e.description=="string"&&typeof e.impact=="string"&&typeof e.suggestion=="string"}function _s(t){return t==="A"||t==="AA"||t==="AAA"}function $s(t){return t==="CRITICAL"||t==="SERIOUS"||t==="MODERATE"||t==="MINOR"}function Os(t){return t==="high"||t==="medium"||t==="low"}var ne=class{timeout=M.DEFAULT_TIMEOUT_MS;async executeWithRetry(e,n,i,r){let s;for(let o=0;o<M.MAX_RETRIES;o++){let l=new AbortController,a=setTimeout(()=>l.abort(),this.timeout);try{let d=await e(l.signal),y=n(d);return this.parseJsonResponse(y)}catch(d){s=this.normalizeError(d,this.timeout);let y=i(s),b=o<M.MAX_RETRIES-1;if(y&&b){let f=M.BASE_DELAY_MS*Math.pow(2,o);await this.sleep(f);continue}break}finally{clearTimeout(a)}}throw new E(`${r} request failed: ${s?.message??"Unknown error"}`,s instanceof Error?s:void 0,s?i(s):!1)}parseJsonResponse(e){let n;try{n=JSON.parse(e)}catch(i){let r=e.length>200?`${e.substring(0,200)}...`:e;throw new E(`Failed to parse JSON response: ${r}`,i instanceof Error?i:void 0,!1)}if(!ii(n))throw new E("LLM response does not match expected schema. Expected: { issues: [{ file, wcag_criterion, severity, title, description, suggestion }], summary }",void 0,!1);return n}normalizeError(e,n){return e instanceof Error&&e.name==="AbortError"?new E(`Request timed out after ${n}ms`,void 0,!0):e instanceof E||e instanceof Error?e:new Error(String(e))}sleep(e){return new Promise(n=>setTimeout(n,e))}createTimeoutSignal(){let e=new AbortController;return setTimeout(()=>e.abort(),this.timeout),e.signal}};var ks="gemini-3-flash-preview",Qe=class extends ne{provider="gemini";client;model;apiKey;constructor(e){if(super(),!e.apiKey)throw new Error("[Gemini] API key is required. Please set the api-key input or GEMINI_API_KEY environment variable.");if(e.apiKey.length<10)throw new Error(`[Gemini] API key appears to be invalid (too short: ${e.apiKey.length} characters). Expected a longer key from Google AI Studio.`);this.apiKey=e.apiKey,this.client=new Ze(e.apiKey),this.model=e.model??ks,this.timeout=e.timeout??M.DEFAULT_TIMEOUT_MS}async analyze(e,n){try{return await this.executeWithRetry(async()=>this.client.getGenerativeModel({model:this.model,generationConfig:{temperature:M.TEMPERATURE,responseMimeType:"application/json"},systemInstruction:e,safetySettings:[{category:ae.HARM_CATEGORY_HARASSMENT,threshold:le.BLOCK_NONE},{category:ae.HARM_CATEGORY_HATE_SPEECH,threshold:le.BLOCK_NONE},{category:ae.HARM_CATEGORY_SEXUALLY_EXPLICIT,threshold:le.BLOCK_NONE},{category:ae.HARM_CATEGORY_DANGEROUS_CONTENT,threshold:le.BLOCK_NONE}]}).generateContent(n),i=>{let r=i.response.usageMetadata;return Q(this.provider,this.model,r?.promptTokenCount??0,r?.candidatesTokenCount??0),i.response.text()},i=>this.isRateLimitError(i),"Gemini")}catch(i){let r=i instanceof Error?i.message:String(i),s=this.enhanceErrorMessage(r);throw i instanceof E?new E(s,i.originalError,i.isRetryable):new E(s,i instanceof Error?i:void 0,!1)}}enhanceErrorMessage(e){let n=e.toLowerCase();return n.includes("api_key")||n.includes("api key")||n.includes("401")||n.includes("403")?`${e}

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
5. If the issue persists, file a bug at https://github.com/rtCamp/ax-review/issues`}async validateConfig(){try{return await this.client.getGenerativeModel({model:this.model}).generateContent("test"),!0}catch(e){let n=e instanceof Error?e.message:String(e);return console.error(`[Gemini] Configuration validation failed: ${n}`),n.includes("API_KEY")||n.includes("api key")?console.error("[Gemini] API key appears to be invalid or missing"):n.includes("model")||n.includes("not found")?console.error(`[Gemini] Model '${this.model}' may not be available. Check your model name.`):n.includes("fetch")||n.includes("network")||n.includes("ECONN")?console.error("[Gemini] Network error - check your internet connection"):(n.includes("quota")||n.includes("rate")||n.includes("429"))&&console.error("[Gemini] Rate limit or quota exceeded"),!1}}isRateLimitError(e){if(!e)return!1;let n=e.message.toLowerCase();return n.includes("rate")||n.includes("limit")||n.includes("429")||n.includes("quota")}};var _e=D(require("node:fs"),1),Ut=require("node:path");var Xo=D(_t(),1),si="11434",oi=`http://127.0.0.1:${si}`,Ps="0.6.3",Fs=Object.defineProperty,Ms=(t,e,n)=>e in t?Fs(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,$t=(t,e,n)=>(Ms(t,typeof e!="symbol"?e+"":e,n),n),Pt=class t extends Error{constructor(e,n){super(e),this.error=e,this.status_code=n,this.name="ResponseError",Error.captureStackTrace&&Error.captureStackTrace(this,t)}},Ft=class{constructor(e,n,i){$t(this,"abortController"),$t(this,"itr"),$t(this,"doneCallback"),this.abortController=e,this.itr=n,this.doneCallback=i}abort(){this.abortController.abort()}async*[Symbol.asyncIterator](){for await(let e of this.itr){if("error"in e)throw new Error(e.error);if(yield e,e.done||e.status==="success"){this.doneCallback();return}}throw new Error("Did not receive done or success response in stream.")}},Mt=async t=>{if(t.ok)return;let e=`Error ${t.status}: ${t.statusText}`,n=null;if(t.headers.get("content-type")?.includes("application/json"))try{n=await t.json(),e=n.error||e}catch{console.log("Failed to parse error response as JSON")}else try{console.log("Getting text from response"),e=await t.text()||e}catch{console.log("Failed to get text from error response")}throw new Pt(e,t.status)};function Ns(){if(typeof window<"u"&&window.navigator){let t=navigator;return"userAgentData"in t&&t.userAgentData?.platform?`${t.userAgentData.platform.toLowerCase()} Browser/${navigator.userAgent};`:navigator.platform?`${navigator.platform.toLowerCase()} Browser/${navigator.userAgent};`:`unknown Browser/${navigator.userAgent};`}else if(typeof process<"u")return`${process.arch} ${process.platform} Node.js/${process.version}`;return""}function Ds(t){if(t instanceof Headers){let e={};return t.forEach((n,i)=>{e[i]=n}),e}else return Array.isArray(t)?Object.fromEntries(t):t||{}}var Us=(t,e)=>t[e],Nt=async(t,e,n={})=>{let i={"Content-Type":"application/json",Accept:"application/json","User-Agent":`ollama-js/${Ps} (${Ns()})`};n.headers=Ds(n.headers);try{let s=new URL(e);if(s.protocol==="https:"&&s.hostname==="ollama.com"){let o=typeof process=="object"&&process!==null&&typeof process.env=="object"&&process.env!==null?Us(process.env,"OLLAMA_API_KEY"):void 0;!(n.headers.authorization||n.headers.Authorization)&&o&&(n.headers.Authorization=`Bearer ${o}`)}}catch(s){console.error("error parsing url",s)}let r=Object.fromEntries(Object.entries(n.headers).filter(([s])=>!Object.keys(i).some(o=>o.toLowerCase()===s.toLowerCase())));return n.headers={...i,...r},t(e,n)},Ot=async(t,e,n)=>{let i=await Nt(t,e,{headers:n?.headers});return await Mt(i),i},ie=async(t,e,n,i)=>{let s=(l=>l!==null&&typeof l=="object"&&!Array.isArray(l))(n)?JSON.stringify(n):n,o=await Nt(t,e,{method:"POST",body:s,signal:i?.signal,headers:i?.headers});return await Mt(o),o},Bs=async(t,e,n,i)=>{let r=await Nt(t,e,{method:"DELETE",body:JSON.stringify(n),headers:i?.headers});return await Mt(r),r},js=async function*(t){let e=new TextDecoder("utf-8"),n="",i=t.getReader();for(;;){let{done:r,value:s}=await i.read();if(r)break;n+=e.decode(s,{stream:!0});let o=n.split(`
`);n=o.pop()??"";for(let l of o)try{yield JSON.parse(l)}catch{console.warn("invalid json: ",l)}}n+=e.decode();for(let r of n.split(`
`).filter(s=>s!==""))try{yield JSON.parse(r)}catch{console.warn("invalid json: ",r)}},Gs=t=>{if(!t)return oi;let e=t.includes("://");t.startsWith(":")&&(t=`http://127.0.0.1${t}`,e=!0),e||(t=`http://${t}`);let n=new URL(t),i=n.port;i||(e?i=n.protocol==="https:"?"443":"80":i=si);let r="";n.username&&(r=n.username,n.password&&(r+=`:${n.password}`),r+="@");let s=`${n.protocol}//${r}${n.hostname}:${i}${n.pathname}`;return s.endsWith("/")&&(s=s.slice(0,-1)),s},Ws=Object.defineProperty,Hs=(t,e,n)=>e in t?Ws(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,kt=(t,e,n)=>(Hs(t,typeof e!="symbol"?e+"":e,n),n),Dt=class{constructor(e){kt(this,"config"),kt(this,"fetch"),kt(this,"ongoingStreamedRequests",[]),this.config={host:"",headers:e?.headers},e?.proxy||(this.config.host=Gs(e?.host??oi)),this.fetch=e?.fetch??fetch}abort(){for(let e of this.ongoingStreamedRequests)e.abort();this.ongoingStreamedRequests.length=0}async processStreamableRequest(e,n){n.stream=n.stream??!1;let i=`${this.config.host}/api/${e}`;if(n.stream){let s=new AbortController,o=await ie(this.fetch,i,n,{signal:s.signal,headers:this.config.headers});if(!o.body)throw new Error("Missing body");let l=js(o.body),a=new Ft(s,l,()=>{let d=this.ongoingStreamedRequests.indexOf(a);d>-1&&this.ongoingStreamedRequests.splice(d,1)});return this.ongoingStreamedRequests.push(a),a}return await(await ie(this.fetch,i,n,{headers:this.config.headers})).json()}async encodeImage(e){if(typeof e!="string"){let n=new Uint8Array(e),i="",r=n.byteLength;for(let s=0;s<r;s++)i+=String.fromCharCode(n[s]);return btoa(i)}return e}async generate(e){return e.images&&(e.images=await Promise.all(e.images.map(this.encodeImage.bind(this)))),this.processStreamableRequest("generate",e)}async chat(e){if(e.messages)for(let n of e.messages)n.images&&(n.images=await Promise.all(n.images.map(this.encodeImage.bind(this))));return this.processStreamableRequest("chat",e)}async create(e){return this.processStreamableRequest("create",{...e})}async pull(e){return this.processStreamableRequest("pull",{name:e.model,stream:e.stream,insecure:e.insecure})}async push(e){return this.processStreamableRequest("push",{name:e.model,stream:e.stream,insecure:e.insecure})}async delete(e){return await Bs(this.fetch,`${this.config.host}/api/delete`,{name:e.model},{headers:this.config.headers}),{status:"success"}}async copy(e){return await ie(this.fetch,`${this.config.host}/api/copy`,{...e},{headers:this.config.headers}),{status:"success"}}async list(){return await(await Ot(this.fetch,`${this.config.host}/api/tags`,{headers:this.config.headers})).json()}async show(e){return await(await ie(this.fetch,`${this.config.host}/api/show`,{...e},{headers:this.config.headers})).json()}async embed(e){return await(await ie(this.fetch,`${this.config.host}/api/embed`,{...e},{headers:this.config.headers})).json()}async embeddings(e){return await(await ie(this.fetch,`${this.config.host}/api/embeddings`,{...e},{headers:this.config.headers})).json()}async ps(){return await(await Ot(this.fetch,`${this.config.host}/api/ps`,{headers:this.config.headers})).json()}async version(){return await(await Ot(this.fetch,`${this.config.host}/api/version`,{headers:this.config.headers})).json()}async webSearch(e){if(!e.query||e.query.length===0)throw new Error("Query is required");return await(await ie(this.fetch,"https://ollama.com/api/web_search",{...e},{headers:this.config.headers})).json()}async webFetch(e){if(!e.url||e.url.length===0)throw new Error("URL is required");return await(await ie(this.fetch,"https://ollama.com/api/web_fetch",{...e},{headers:this.config.headers})).json()}},qo=new Dt;var Jo=D(_t(),1),$e=class extends Dt{async encodeImage(e){if(typeof e!="string")return Buffer.from(e).toString("base64");try{if(_e.default.existsSync(e)){let n=await _e.promises.readFile((0,Ut.resolve)(e));return Buffer.from(n).toString("base64")}}catch{}return e}async fileExists(e){try{return await _e.promises.access(e),!0}catch{return!1}}async create(e){if(e.from&&await this.fileExists((0,Ut.resolve)(e.from)))throw Error("Creating with a local path is not currently supported from ollama-js");return e.stream?super.create(e):super.create(e)}},Zo=new $e;var Ks="minimax-m2.7:cloud",Xs="https://ollama.com",zs=32768,tt=class{provider="ollama";ollama;model;constructor(e){this.model=e.model??Ks,this.ollama=new $e({host:(e.baseUrl??Xs).replace(/\/$/,""),...e.apiKey?{headers:{Authorization:`Bearer ${e.apiKey}`}}:{}})}async analyze(e,n){try{let i=await this.ollama.chat({model:this.model,messages:[{role:"system",content:e},{role:"user",content:n}],format:"json",options:{temperature:M.TEMPERATURE,num_ctx:zs}});Q(this.provider,this.model,i.prompt_eval_count??0,i.eval_count??0);let r=i.message?.content;if(!r)throw new E("Ollama returned empty response",void 0,!1);return this.parseResponse(r)}catch(i){throw this.handleError(i)}}parseResponse(e){let n=e.trim();n.startsWith("```json")?n=n.replace(/^```json\s*/i,"").replace(/\s*```$/,""):n.startsWith("```")&&(n=n.replace(/^```\s*/i,"").replace(/\s*```$/,""));try{try{let a=JSON.parse(n);return this.validateResult(a)}catch{}let i=n.indexOf("{");if(i===-1)throw new E("No JSON object found in response. Model may not have returned valid JSON.",void 0,!1);let r=0,s=i;for(let a=i;a<n.length;a++)if(n[a]==="{"&&r++,n[a]==="}"&&r--,r===0){s=a+1;break}let o=n.substring(i,s),l=JSON.parse(o);return this.validateResult(l)}catch(i){let r=i instanceof Error?i.message:String(i);throw new E(`Failed to parse response: ${r}`,void 0,!1)}}validateResult(e){if(typeof e!="object"||e===null)throw new E("Response is not an object",void 0,!1);let n=e;if(!Array.isArray(n.issues))throw new E("Response missing issues array",void 0,!1);if(typeof n.summary!="string")throw new E("Response missing summary string",void 0,!1);return{issues:n.issues.map(i=>({file:String(i.file??""),line:i.line?Number(i.line):null,wcag_criterion:String(i.wcag_criterion??""),wcag_level:this.parseWcagLevel(i.wcag_level),severity:this.parseSeverity(i.severity),confidence:this.parseConfidence(i.confidence),title:String(i.title??""),description:String(i.description??""),impact:String(i.impact??""),suggestion:String(i.suggestion??"")})),summary:String(n.summary)}}parseWcagLevel(e){let n=String(e??"A").toUpperCase();return n==="AA"||n==="AAA"?n:"A"}parseSeverity(e){let n=String(e??"MINOR").toUpperCase();return n==="CRITICAL"||n==="SERIOUS"||n==="MODERATE"?n:"MINOR"}parseConfidence(e){let n=String(e??"medium").toLowerCase();return n==="high"||n==="low"?n:"medium"}handleError(e){let n=e instanceof Error?e.message:String(e),i=n.toLowerCase();return i.includes("401")||i.includes("unauthorized")||i.includes("forbidden")?new E(`${n}

Troubleshooting:
1. Invalid or missing API key
2. Get your API key from: https://ollama.com/settings/keys
3. Ensure the key has not expired`,void 0,!1):i.includes("404")||i.includes("not found")||i.includes("model")?new E(`${n}

Troubleshooting:
1. Model '${this.model}' not found
2. Check available models at: https://ollama.com/search?c=cloud
`,void 0,!1):i.includes("429")||i.includes("rate")||i.includes("quota")?new E(`${n}

Troubleshooting:
1. Rate limit or quota exceeded
2. Wait a few minutes before retrying
3. Check usage at: https://ollama.com/settings`,void 0,!0):i.includes("fetch failed")||i.includes("econnrefused")||i.includes("network")?new E(`${n}

Troubleshooting:
1. Network connectivity issue
2. Check internet connection
3. Verify https://ollama.com is accessible`,void 0,!0):new E(`Ollama error: ${n}`,void 0,!1)}async validateConfig(){try{return await this.ollama.list(),!0}catch{return!1}}};function nt(t){return t===429||t>=500&&t<600}function it(t){if(t instanceof E)return t.isRetryable;let e=t.message.toLowerCase();return e.includes("429")||e.includes("rate")||e.includes("quota")||e.includes("timeout")||e.includes("econnrefused")||e.includes("etimedout")||e.includes("network")||e.includes("fetch failed")||t.name==="AbortError"}var qs="google/gemini-3.7-flash",ai="https://openrouter.ai/api/v1",rt=class extends ne{provider="openrouter";apiKey;model;constructor(e){if(super(),!e.apiKey)throw new E("[OpenRouter] API key is required. Get your key from https://openrouter.ai/keys",void 0,!1);if(e.apiKey.length<10)throw new E(`[OpenRouter] API key appears to be invalid (too short: ${e.apiKey.length} chars).`,void 0,!1);this.apiKey=e.apiKey,this.model=e.model??qs,this.timeout=e.timeout??M.DEFAULT_TIMEOUT_MS}async analyze(e,n){try{return await this.executeWithRetry(async i=>{let r=await fetch(`${ai}/chat/completions`,{method:"POST",signal:i,headers:{"Content-Type":"application/json",Authorization:`Bearer ${this.apiKey}`,"HTTP-Referer":`${process.env.GITHUB_SERVER_URL??"https://github.com"}/${process.env.GITHUB_REPOSITORY??""}`.replace(/\/$/,""),"X-Title":process.env.GITHUB_REPOSITORY??"ax-review"},body:JSON.stringify({model:this.model,messages:[{role:"system",content:e},{role:"user",content:n}],stream:!1,temperature:M.TEMPERATURE,response_format:{type:"json_object"},provider:{allow_fallbacks:!0}})});if(!r.ok){let s=await r.text().catch(()=>"");throw new E(`OpenRouter API error ${r.status}: ${r.statusText}. ${s}`,void 0,nt(r.status))}return r.json()},i=>{Q(this.provider,this.model,i.usage?.prompt_tokens??0,i.usage?.completion_tokens??0);let r=i.choices?.[0]?.message?.content;if(!r)throw new E("OpenRouter returned an empty response. The model may not support json_object response format. Try a different model.",void 0,!1);return r},i=>it(i),"OpenRouter")}catch(i){let r=i instanceof Error?i.message:String(i),s=this.enhanceErrorMessage(r);throw i instanceof E?new E(s,i.originalError,i.isRetryable):new E(s,i instanceof Error?i:void 0,!1)}}async validateConfig(){try{return(await fetch(`${ai}/models`,{headers:{Authorization:`Bearer ${this.apiKey}`}})).ok}catch{return!1}}enhanceErrorMessage(e){let n=e.toLowerCase();return n.includes("401")||n.includes("unauthorized")||n.includes("api key")||n.includes("403")?`${e}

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
4. Check https://openrouter.ai/docs for API status and known issues`}};var Ys="openrouter/google/gemini-3.7-flash",me="https://litellm.rstuff.in/v1",st=class extends ne{provider="litellm";apiKey;model;constructor(e){if(super(),!e.apiKey)throw new E("[LiteLLM] API key is required. Set the master key or a virtual key configured in your LiteLLM proxy.",void 0,!1);if(e.apiKey.length<10)throw new E(`[LiteLLM] API key appears to be invalid (too short: ${e.apiKey.length} chars).`,void 0,!1);this.apiKey=e.apiKey,this.model=e.model??Ys,this.timeout=e.timeout??M.DEFAULT_TIMEOUT_MS}async analyze(e,n){try{return await this.executeWithRetry(async i=>{let r=await fetch(`${me}/chat/completions`,{method:"POST",signal:i,headers:{"Content-Type":"application/json",Authorization:`Bearer ${this.apiKey}`},body:JSON.stringify({model:this.model,messages:[{role:"system",content:e},{role:"user",content:n}],stream:!1,temperature:M.TEMPERATURE,response_format:{type:"json_object"}})});if(!r.ok){let s=await r.text().catch(()=>"");throw new E(`LiteLLM API error ${r.status}: ${r.statusText}. ${s}`,void 0,nt(r.status))}return r.json()},i=>{Q(this.provider,this.model,i.usage?.prompt_tokens??0,i.usage?.completion_tokens??0);let r=i.choices?.[0]?.message?.content;if(!r)throw new E("LiteLLM returned an empty response. The upstream model may not support json_object response format. Try a different model.",void 0,!1);return r},i=>it(i),"LiteLLM")}catch(i){let r=i instanceof Error?i.message:String(i),s=this.enhanceErrorMessage(r);throw i instanceof E?new E(s,i.originalError,i.isRetryable):new E(s,i instanceof Error?i:void 0,!1)}}async validateConfig(){try{return(await fetch(`${me}/models`,{headers:{Authorization:`Bearer ${this.apiKey}`}})).ok}catch{return!1}}enhanceErrorMessage(e){let n=e.toLowerCase();return n.includes("401")||n.includes("unauthorized")||n.includes("api key")||n.includes("403")?`${e}

Troubleshooting:
1. Check that your LiteLLM API key is set correctly
2. Verify the key is valid in your LiteLLM proxy config
3. Ensure the key has not expired or been revoked`:n.includes("404")||n.includes("not found")||n.includes("model")?`${e}

Troubleshooting:
1. Model '${this.model}' may not be configured in your LiteLLM proxy
2. Check the model list at ${me}/models
3. Update the 'model' input to a model slug your proxy exposes (e.g. openrouter/google/gemini-3.7-flash)`:n.includes("429")||n.includes("rate")||n.includes("quota")?`${e}

Troubleshooting:
1. Rate limit or quota exceeded on the upstream provider
2. Wait a few minutes before retrying
3. Check your LiteLLM proxy logs for quota details`:n.includes("timeout")||n.includes("abort")||n.includes("etimedout")?`${e}

Troubleshooting:
1. The request timed out after ${this.timeout}ms
2. Large PRs may need more time \u2014 reduce 'batch-size'
3. Check that your LiteLLM proxy (${me}) is reachable from the runner`:n.includes("fetch")||n.includes("network")||n.includes("econnrefused")||n.includes("enotfound")?`${e}

Troubleshooting:
1. Network connectivity issue \u2014 check internet connection
2. Verify your LiteLLM proxy (${me}) is accessible from the runner
3. Check if a firewall or proxy is blocking the request`:n.includes("json")||n.includes("parse")?`${e}

Troubleshooting:
1. The upstream model did not return valid JSON
2. Some models ignore response_format \u2014 try openrouter/google/gemini-3.7-flash or openrouter/openai/gpt-4o-mini
3. Reduce 'batch-size' so the prompt fits within the model's context window`:`${e}

Troubleshooting:
1. Provider: LiteLLM (${me})
2. Model: ${this.model}
3. Timeout: ${this.timeout}ms
4. Check your LiteLLM proxy logs for more details`}};function li(t,e){switch(t){case"gemini":{if(!("apiKey"in e)||!e.apiKey)throw new E("Gemini provider requires an API key",void 0,!1);return new Qe(e)}case"ollama":return new tt(e);case"openrouter":{if(!("apiKey"in e)||!e.apiKey)throw new E("OpenRouter provider requires an API key",void 0,!1);return new rt(e)}case"litellm":{if(!("apiKey"in e)||!e.apiKey)throw new E("LiteLLM provider requires an API key",void 0,!1);return new st(e)}default:{let n=t;throw new E(`Unknown LLM provider: ${String(n)}. Supported providers: gemini, ollama, openrouter, litellm`,void 0,!1)}}}function ot(t){switch(t){case"gemini":return"gemini-3.7-flash";case"ollama":return"minimax-m2.7:cloud";case"openrouter":return"google/gemini-3.7-flash";case"litellm":return"openrouter/google/gemini-3.7-flash";default:return"gemini-3.7-flash"}}function ci(t,e,n,i){switch(t){case"gemini":return{apiKey:e??"",model:n??ot(t)};case"ollama":{let r=i.replace(/\/+$/,"").toLowerCase();if(!e&&r==="https://ollama.com")throw new E("Ollama Cloud requires an API key. Get your key from https://ollama.com/settings/keys",void 0,!1);return{baseUrl:i,model:n??ot(t),...e?{apiKey:e}:{}}}case"openrouter":{if(!e)throw new E("OpenRouter requires an API key. Get your key from https://openrouter.ai/keys",void 0,!1);return{apiKey:e,model:n??ot(t)}}case"litellm":{if(!e)throw new E("LiteLLM requires an API key. Set the master key or a virtual key from your LiteLLM proxy.",void 0,!1);return{apiKey:e,model:n??ot(t)}}default:throw new E(`Unknown provider: ${t}`,void 0,!1)}}async function Vs(){(process.argv.includes("--help")||process.argv.includes("-h"))&&(ln(),process.exit(0));let t;try{t=an()}catch(v){console.error(`
[ax-review] Configuration error: ${v instanceof Error?v.message:String(v)}
`),console.error("Run with --help for usage information."),process.exit(1)}Jt(t.verbose);let e=new Date;console.log(`
ax-review local audit`),t.configFile&&console.log(` Config     : ${t.configFile}`),console.log(` Repository : ${t.repoPath}`),t.baseRef&&console.log(` Changes vs : ${t.baseRef}`),console.log(` Provider   : ${t.llmProvider}${t.model?` / ${t.model}`:""}`),console.log(` WCAG levels: ${t.wcagLevels.join(", ")}`),console.log(` Format(s)  : ${t.reportFormats.join(", ")}`),console.log(` Output     : ${t.outputFile}`),t.createPr?console.log(" Fix mode   : apply-fixes + create draft PR via gh"):t.applyFixes&&console.log(" Fix mode   : apply-fixes (local review only)"),console.log(""),console.log("> Collecting files...");let n=t.outputFile.replace(/\.(md|json|html)$/i,""),i=[t.outputFile,`${n}.md`,`${n}.json`,`${n}.html`],r={repoPath:t.repoPath,includePaths:t.includePaths,excludePaths:t.excludePaths,maxFiles:t.maxFiles,verbose:t.verbose,ignoreFiles:i},s;if(t.baseRef)try{s=bn({...r,baseRef:t.baseRef})}catch(v){console.error(`
[ax-review] ${v instanceof Error?v.message:String(v)}
`),process.exit(1)}else s=pn(r);let o=s.skippedByInclude+s.skippedByExclude+s.skippedByPattern+s.skippedByType+s.skippedOther;if(console.log(`  Found ${s.files.length} files to analyze (${s.totalDiscovered} discovered, ${o} skipped)`),s.files.length===0&&s.diffBase){let T=Ct({result:{issues:[],failedBatches:[],totalBatches:0,successfulBatches:0},collection:s,config:t,startedAt:e,finishedAt:new Date});console.log(`
 No web files changed since ${t.baseRef}. Nothing to review.`),console.log(` Report written to: ${T.join(", ")}
`);return}if(s.files.length===0&&(console.error(`
  No web files found matching the given criteria. Nothing to analyze.`),console.error(` Tip: Use --include to specify file patterns, or check your --repo path.
`),process.exit(1)),t.createPr)try{On(t.repoPath,{prBase:t.prBase,prBranch:t.prBranch})}catch(v){console.error(`
[ax-review] PR preflight failed: ${v instanceof Error?v.message:String(v)}
`),process.exit(1)}console.log("> Initializing LLM client...");let l;try{let v=ci(t.llmProvider,t.apiKey,t.model,t.ollamaUrl);l=li(t.llmProvider,v),console.log(`  ${t.llmProvider} client ready.`)}catch(v){console.error(`
[ax-review] LLM initialization failed: ${v instanceof Error?v.message:String(v)}`),process.exit(1)}console.log(`> Running audit across ${s.files.length} files...`);let a;try{a=await In(s,l,t)}catch(v){console.error(`
[ax-review] Audit failed unexpectedly: ${v instanceof Error?v.message:String(v)}`),v instanceof Error&&v.stack&&t.verbose&&console.error(v.stack),process.exit(1)}let d=He(a.issues,t.wcagLevels),y=Ke(d),b=new Set(s.files.map(v=>v.filename)),f,A,w;if(t.applyFixes&&d.length>0&&a.successfulBatches>0){if(console.log(`> Applying accessibility fixes across ${d.length} issue(s)...`),f=await Ln(d,l,t,b),t.createPr)if(f.modifiedFiles.length>0){console.log("> Creating branch, committing fixes, and opening draft PR via gh...");try{A=kn(t.repoPath,f,{branchName:t.prBranch,baseBranch:t.prBase,provider:t.llmProvider,model:t.model})}catch(v){w=v}}else console.warn("[pr] \u26A0\uFE0F  No files were modified by automatic fixes; skipping draft PR creation.")}else t.applyFixes&&d.length===0&&a.successfulBatches>0&&console.log("> No accessibility issues to fix.");let I=new Date;console.log("> Writing report...");let L=Ct({result:a,collection:s,config:t,startedAt:e,finishedAt:I,...f?{fixResult:f}:{},...A?{prResult:A}:{}});w&&(console.error(`
[ax-review] ${w instanceof Error?w.message:String(w)}
`),process.exit(1));let g=I.getTime()-e.getTime(),p=Se();if(console.log(""),console.log("\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 LLM Usage Summary \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"),console.log(`Provider: ${p.provider}`),console.log(`Model: ${p.model}`),console.log(`Prompt Tokens: ${p.promptTokens}`),console.log(`Completion Tokens: ${p.completionTokens}`),console.log(`Total Tokens: ${p.totalTokens}`),console.log("\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"),console.log(""),console.log("\u2500\u2500\u2500\u2500\u2500\u2500\u2500 A11y Audit Summary \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"),console.log(` Total issues : ${y.total}`),console.log(` Violations   : ${y.violations}`),console.log(` Suggestions  : ${y.goodPractices}`),console.log(` Batches      : ${a.successfulBatches}/${a.totalBatches} succeeded`),console.log(` Duration     : ${(g/1e3).toFixed(1)} s`),console.log("\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"),L.length===1)console.log(`
 Report written to: ${L[0]}
`);else{console.log(`
 Reports written to:`);for(let v of L)console.log(` - ${v}`);console.log("")}f&&(console.log("\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Fix Summary \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"),console.log(` Files modified : ${f.modifiedFiles.length}`),console.log(` Fixes applied  : ${f.appliedFixes.length}`),console.log(` Fixes skipped  : ${f.skippedFixes.length}`),f.failedFiles.length>0&&console.log(` Files failed   : ${f.failedFiles.length}`),f.modifiedFiles.length>0&&!A?.created&&console.log(" Review local edits with: git diff"),console.log(`\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`)),A?.created&&(console.log("\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Draft PR Summary \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"),console.log(` Branch  : ${A.branch}`),console.log(` Commit  : ${A.commitSha}`),console.log(` Draft PR: ${A.prUrl}`),console.log(`\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`)),a.failedBatches.length>0&&console.warn(` \u26A0\uFE0F  ${a.failedBatches.length} batch(es) failed. Some files may not have been analyzed.`),(a.totalBatches===0||a.failedBatches.length>0&&a.successfulBatches===0)&&(console.error(`
[ax-review] Analysis did not complete: no batches were processed.
`),process.exit(1));let R=f!==void 0&&(f.appliedFixes.length<d.length||f.skippedFixes.length>0||f.failedFiles.length>0);y.violations>0&&(!f||R)&&process.exit(2)}Vs().catch(t=>{console.error(`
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
