(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var fv={exports:{}},Tc={},dv={exports:{}},lt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ll=Symbol.for("react.element"),Yy=Symbol.for("react.portal"),qy=Symbol.for("react.fragment"),$y=Symbol.for("react.strict_mode"),Ky=Symbol.for("react.profiler"),Zy=Symbol.for("react.provider"),Jy=Symbol.for("react.context"),Qy=Symbol.for("react.forward_ref"),jy=Symbol.for("react.suspense"),eM=Symbol.for("react.memo"),tM=Symbol.for("react.lazy"),bm=Symbol.iterator;function nM(n){return n===null||typeof n!="object"?null:(n=bm&&n[bm]||n["@@iterator"],typeof n=="function"?n:null)}var pv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},mv=Object.assign,gv={};function No(n,e,t){this.props=n,this.context=e,this.refs=gv,this.updater=t||pv}No.prototype.isReactComponent={};No.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};No.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function vv(){}vv.prototype=No.prototype;function jd(n,e,t){this.props=n,this.context=e,this.refs=gv,this.updater=t||pv}var ep=jd.prototype=new vv;ep.constructor=jd;mv(ep,No.prototype);ep.isPureReactComponent=!0;var Cm=Array.isArray,_v=Object.prototype.hasOwnProperty,tp={current:null},xv={key:!0,ref:!0,__self:!0,__source:!0};function yv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)_v.call(e,i)&&!xv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:ll,type:n,key:s,ref:o,props:r,_owner:tp.current}}function iM(n,e){return{$$typeof:ll,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function np(n){return typeof n=="object"&&n!==null&&n.$$typeof===ll}function rM(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Pm=/\/+/g;function qc(n,e){return typeof n=="object"&&n!==null&&n.key!=null?rM(""+n.key):e.toString(36)}function gu(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case ll:case Yy:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+qc(o,0):i,Cm(r)?(t="",n!=null&&(t=n.replace(Pm,"$&/")+"/"),gu(r,e,t,"",function(u){return u})):r!=null&&(np(r)&&(r=iM(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Pm,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Cm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+qc(s,a);o+=gu(s,e,t,l,r)}else if(l=nM(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+qc(s,a++),o+=gu(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function _l(n,e,t){if(n==null)return n;var i=[],r=0;return gu(n,i,"","",function(s){return e.call(t,s,r++)}),i}function sM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Rn={current:null},vu={transition:null},oM={ReactCurrentDispatcher:Rn,ReactCurrentBatchConfig:vu,ReactCurrentOwner:tp};function Mv(){throw Error("act(...) is not supported in production builds of React.")}lt.Children={map:_l,forEach:function(n,e,t){_l(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return _l(n,function(){e++}),e},toArray:function(n){return _l(n,function(e){return e})||[]},only:function(n){if(!np(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};lt.Component=No;lt.Fragment=qy;lt.Profiler=Ky;lt.PureComponent=jd;lt.StrictMode=$y;lt.Suspense=jy;lt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=oM;lt.act=Mv;lt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=mv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=tp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)_v.call(e,l)&&!xv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:ll,type:n.type,key:r,ref:s,props:i,_owner:o}};lt.createContext=function(n){return n={$$typeof:Jy,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Zy,_context:n},n.Consumer=n};lt.createElement=yv;lt.createFactory=function(n){var e=yv.bind(null,n);return e.type=n,e};lt.createRef=function(){return{current:null}};lt.forwardRef=function(n){return{$$typeof:Qy,render:n}};lt.isValidElement=np;lt.lazy=function(n){return{$$typeof:tM,_payload:{_status:-1,_result:n},_init:sM}};lt.memo=function(n,e){return{$$typeof:eM,type:n,compare:e===void 0?null:e}};lt.startTransition=function(n){var e=vu.transition;vu.transition={};try{n()}finally{vu.transition=e}};lt.unstable_act=Mv;lt.useCallback=function(n,e){return Rn.current.useCallback(n,e)};lt.useContext=function(n){return Rn.current.useContext(n)};lt.useDebugValue=function(){};lt.useDeferredValue=function(n){return Rn.current.useDeferredValue(n)};lt.useEffect=function(n,e){return Rn.current.useEffect(n,e)};lt.useId=function(){return Rn.current.useId()};lt.useImperativeHandle=function(n,e,t){return Rn.current.useImperativeHandle(n,e,t)};lt.useInsertionEffect=function(n,e){return Rn.current.useInsertionEffect(n,e)};lt.useLayoutEffect=function(n,e){return Rn.current.useLayoutEffect(n,e)};lt.useMemo=function(n,e){return Rn.current.useMemo(n,e)};lt.useReducer=function(n,e,t){return Rn.current.useReducer(n,e,t)};lt.useRef=function(n){return Rn.current.useRef(n)};lt.useState=function(n){return Rn.current.useState(n)};lt.useSyncExternalStore=function(n,e,t){return Rn.current.useSyncExternalStore(n,e,t)};lt.useTransition=function(){return Rn.current.useTransition()};lt.version="18.3.1";dv.exports=lt;var ma=dv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var aM=ma,lM=Symbol.for("react.element"),uM=Symbol.for("react.fragment"),cM=Object.prototype.hasOwnProperty,hM=aM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,fM={key:!0,ref:!0,__self:!0,__source:!0};function Sv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)cM.call(e,i)&&!fM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:lM,type:n,key:s,ref:o,props:r,_owner:hM.current}}Tc.Fragment=uM;Tc.jsx=Sv;Tc.jsxs=Sv;fv.exports=Tc;var wv=fv.exports;const _u={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},dM="arcade-sdk",pM="arcade-host",Ev=2,uf=/^[a-z][a-z0-9-]{1,23}$/,Tv=4096;let xu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:_u,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Lm=!1,cf=new Set,hf="",ff=null,ga=!1,df=null,oa=!1,yu="",aa=null;function es(n){window.parent!==window&&window.parent.postMessage({ns:dM,v:Ev,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==pM||e.v!==Ev||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(cf=new Set(e.owned.filter(t=>typeof t=="string"&&uf.test(t))),typeof e.saved=="string"&&e.saved.length<=Tv&&(hf=e.saved),oa=e.store===!0,yu=typeof e.coin=="string"&&uf.test(e.coin)?e.coin:"",aa==null||aa(),aa=null):e.type==="continue"&&ga&&ff?(ga=!1,ff()):e.type==="pause"&&df&&df())});function mM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);aa=()=>{window.clearTimeout(t),e()},es({type:"hello"})})}const cn={ready(){Lm||(Lm=!0,es({type:"ready"}))},gameplayStart(){ga=!1,es({type:"gameplayStart"})},gameOver(n,e){ga=!e,es({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){xu=n},owns(n){return cf.has(n)},setOwnedForPreview(n){cf=new Set(n.filter(e=>uf.test(e)))},onContinue(n){ff=n},onPause(n){df=n},hasStore(){return oa},hasContinue(){return oa&&yu!==""},openStore(){oa&&es({type:"store"})},offerContinue(){oa&&yu&&ga&&es({type:"store",item:yu})},loadSaved(){return hf},save(n){n.length>Tv||(hf=n,es({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...xu,stats:{...xu.stats},camera:[...xu.camera]}),writable:!1,configurable:!1});var Av={exports:{}},Jn={},Rv={exports:{}},bv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(W,B){var q=W.length;W.push(B);e:for(;0<q;){var J=q-1>>>1,pe=W[J];if(0<r(pe,B))W[J]=B,W[q]=pe,q=J;else break e}}function t(W){return W.length===0?null:W[0]}function i(W){if(W.length===0)return null;var B=W[0],q=W.pop();if(q!==B){W[0]=q;e:for(var J=0,pe=W.length,le=pe>>>1;J<le;){var k=2*(J+1)-1,se=W[k],me=k+1,ce=W[me];if(0>r(se,q))me<pe&&0>r(ce,se)?(W[J]=ce,W[me]=q,J=me):(W[J]=se,W[k]=q,J=k);else if(me<pe&&0>r(ce,q))W[J]=ce,W[me]=q,J=me;else break e}}return B}function r(W,B){var q=W.sortIndex-B.sortIndex;return q!==0?q:W.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,h=null,d=3,p=!1,g=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(W){for(var B=t(u);B!==null;){if(B.callback===null)i(u);else if(B.startTime<=W)i(u),B.sortIndex=B.expirationTime,e(l,B);else break;B=t(u)}}function y(W){if(M=!1,x(W),!g)if(t(l)!==null)g=!0,Q(w);else{var B=t(u);B!==null&&H(y,B.startTime-W)}}function w(W,B){g=!1,M&&(M=!1,f(S),S=-1),p=!0;var q=d;try{for(x(B),h=t(l);h!==null&&(!(h.expirationTime>B)||W&&!L());){var J=h.callback;if(typeof J=="function"){h.callback=null,d=h.priorityLevel;var pe=J(h.expirationTime<=B);B=n.unstable_now(),typeof pe=="function"?h.callback=pe:h===t(l)&&i(l),x(B)}else i(l);h=t(l)}if(h!==null)var le=!0;else{var k=t(u);k!==null&&H(y,k.startTime-B),le=!1}return le}finally{h=null,d=q,p=!1}}var T=!1,_=null,S=-1,C=5,R=-1;function L(){return!(n.unstable_now()-R<C)}function z(){if(_!==null){var W=n.unstable_now();R=W;var B=!0;try{B=_(!0,W)}finally{B?Y():(T=!1,_=null)}}else T=!1}var Y;if(typeof m=="function")Y=function(){m(z)};else if(typeof MessageChannel<"u"){var I=new MessageChannel,V=I.port2;I.port1.onmessage=z,Y=function(){V.postMessage(null)}}else Y=function(){v(z,0)};function Q(W){_=W,T||(T=!0,Y())}function H(W,B){S=v(function(){W(n.unstable_now())},B)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(W){W.callback=null},n.unstable_continueExecution=function(){g||p||(g=!0,Q(w))},n.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<W?Math.floor(1e3/W):5},n.unstable_getCurrentPriorityLevel=function(){return d},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(W){switch(d){case 1:case 2:case 3:var B=3;break;default:B=d}var q=d;d=B;try{return W()}finally{d=q}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(W,B){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var q=d;d=W;try{return B()}finally{d=q}},n.unstable_scheduleCallback=function(W,B,q){var J=n.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?J+q:J):q=J,W){case 1:var pe=-1;break;case 2:pe=250;break;case 5:pe=1073741823;break;case 4:pe=1e4;break;default:pe=5e3}return pe=q+pe,W={id:c++,callback:B,priorityLevel:W,startTime:q,expirationTime:pe,sortIndex:-1},q>J?(W.sortIndex=q,e(u,W),t(l)===null&&W===t(u)&&(M?(f(S),S=-1):M=!0,H(y,q-J))):(W.sortIndex=pe,e(l,W),g||p||(g=!0,Q(w))),W},n.unstable_shouldYield=L,n.unstable_wrapCallback=function(W){var B=d;return function(){var q=d;d=B;try{return W.apply(this,arguments)}finally{d=q}}}})(bv);Rv.exports=bv;var gM=Rv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vM=ma,Kn=gM;function Me(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Cv=new Set,Na={};function Ms(n,e){xo(n,e),xo(n+"Capture",e)}function xo(n,e){for(Na[n]=e,n=0;n<e.length;n++)Cv.add(e[n])}var sr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),pf=Object.prototype.hasOwnProperty,_M=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Nm={},Im={};function xM(n){return pf.call(Im,n)?!0:pf.call(Nm,n)?!1:_M.test(n)?Im[n]=!0:(Nm[n]=!0,!1)}function yM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function MM(n,e,t,i){if(e===null||typeof e>"u"||yM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function bn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var an={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){an[n]=new bn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];an[e]=new bn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){an[n]=new bn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){an[n]=new bn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){an[n]=new bn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){an[n]=new bn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){an[n]=new bn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){an[n]=new bn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){an[n]=new bn(n,5,!1,n.toLowerCase(),null,!1,!1)});var ip=/[\-:]([a-z])/g;function rp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(ip,rp);an[e]=new bn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(ip,rp);an[e]=new bn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(ip,rp);an[e]=new bn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){an[n]=new bn(n,1,!1,n.toLowerCase(),null,!1,!1)});an.xlinkHref=new bn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){an[n]=new bn(n,1,!1,n.toLowerCase(),null,!0,!0)});function sp(n,e,t,i){var r=an.hasOwnProperty(e)?an[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(MM(e,t,r,i)&&(t=null),i||r===null?xM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var ur=vM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,xl=Symbol.for("react.element"),qs=Symbol.for("react.portal"),$s=Symbol.for("react.fragment"),op=Symbol.for("react.strict_mode"),mf=Symbol.for("react.profiler"),Pv=Symbol.for("react.provider"),Lv=Symbol.for("react.context"),ap=Symbol.for("react.forward_ref"),gf=Symbol.for("react.suspense"),vf=Symbol.for("react.suspense_list"),lp=Symbol.for("react.memo"),Mr=Symbol.for("react.lazy"),Nv=Symbol.for("react.offscreen"),Dm=Symbol.iterator;function ko(n){return n===null||typeof n!="object"?null:(n=Dm&&n[Dm]||n["@@iterator"],typeof n=="function"?n:null)}var Bt=Object.assign,$c;function la(n){if($c===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);$c=e&&e[1]||""}return`
`+$c+n}var Kc=!1;function Zc(n,e){if(!n||Kc)return"";Kc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Kc=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?la(n):""}function SM(n){switch(n.tag){case 5:return la(n.type);case 16:return la("Lazy");case 13:return la("Suspense");case 19:return la("SuspenseList");case 0:case 2:case 15:return n=Zc(n.type,!1),n;case 11:return n=Zc(n.type.render,!1),n;case 1:return n=Zc(n.type,!0),n;default:return""}}function _f(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case $s:return"Fragment";case qs:return"Portal";case mf:return"Profiler";case op:return"StrictMode";case gf:return"Suspense";case vf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Lv:return(n.displayName||"Context")+".Consumer";case Pv:return(n._context.displayName||"Context")+".Provider";case ap:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case lp:return e=n.displayName||null,e!==null?e:_f(n.type)||"Memo";case Mr:e=n._payload,n=n._init;try{return _f(n(e))}catch{}}return null}function wM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return _f(e);case 8:return e===op?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function zr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Iv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function EM(n){var e=Iv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function yl(n){n._valueTracker||(n._valueTracker=EM(n))}function Dv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Iv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Hu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function xf(n,e){var t=e.checked;return Bt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Um(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=zr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Uv(n,e){e=e.checked,e!=null&&sp(n,"checked",e,!1)}function yf(n,e){Uv(n,e);var t=zr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Mf(n,e.type,t):e.hasOwnProperty("defaultValue")&&Mf(n,e.type,zr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Fm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Mf(n,e,t){(e!=="number"||Hu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var ua=Array.isArray;function lo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+zr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Sf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Me(91));return Bt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Om(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Me(92));if(ua(t)){if(1<t.length)throw Error(Me(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:zr(t)}}function Fv(n,e){var t=zr(e.value),i=zr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function km(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Ov(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function wf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Ov(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ml,kv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Ml=Ml||document.createElement("div"),Ml.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ml.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Ia(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var va={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},TM=["Webkit","ms","Moz","O"];Object.keys(va).forEach(function(n){TM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),va[e]=va[n]})});function Bv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||va.hasOwnProperty(n)&&va[n]?(""+e).trim():e+"px"}function zv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Bv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var AM=Bt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ef(n,e){if(e){if(AM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Me(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Me(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Me(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Me(62))}}function Tf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Af=null;function up(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Rf=null,uo=null,co=null;function Bm(n){if(n=hl(n)){if(typeof Rf!="function")throw Error(Me(280));var e=n.stateNode;e&&(e=Pc(e),Rf(n.stateNode,n.type,e))}}function Hv(n){uo?co?co.push(n):co=[n]:uo=n}function Gv(){if(uo){var n=uo,e=co;if(co=uo=null,Bm(n),e)for(n=0;n<e.length;n++)Bm(e[n])}}function Vv(n,e){return n(e)}function Wv(){}var Jc=!1;function Xv(n,e,t){if(Jc)return n(e,t);Jc=!0;try{return Vv(n,e,t)}finally{Jc=!1,(uo!==null||co!==null)&&(Wv(),Gv())}}function Da(n,e){var t=n.stateNode;if(t===null)return null;var i=Pc(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Me(231,e,typeof t));return t}var bf=!1;if(sr)try{var Bo={};Object.defineProperty(Bo,"passive",{get:function(){bf=!0}}),window.addEventListener("test",Bo,Bo),window.removeEventListener("test",Bo,Bo)}catch{bf=!1}function RM(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var _a=!1,Gu=null,Vu=!1,Cf=null,bM={onError:function(n){_a=!0,Gu=n}};function CM(n,e,t,i,r,s,o,a,l){_a=!1,Gu=null,RM.apply(bM,arguments)}function PM(n,e,t,i,r,s,o,a,l){if(CM.apply(this,arguments),_a){if(_a){var u=Gu;_a=!1,Gu=null}else throw Error(Me(198));Vu||(Vu=!0,Cf=u)}}function Ss(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Yv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function zm(n){if(Ss(n)!==n)throw Error(Me(188))}function LM(n){var e=n.alternate;if(!e){if(e=Ss(n),e===null)throw Error(Me(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return zm(r),n;if(s===i)return zm(r),e;s=s.sibling}throw Error(Me(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Me(189))}}if(t.alternate!==i)throw Error(Me(190))}if(t.tag!==3)throw Error(Me(188));return t.stateNode.current===t?n:e}function qv(n){return n=LM(n),n!==null?$v(n):null}function $v(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=$v(n);if(e!==null)return e;n=n.sibling}return null}var Kv=Kn.unstable_scheduleCallback,Hm=Kn.unstable_cancelCallback,NM=Kn.unstable_shouldYield,IM=Kn.unstable_requestPaint,Ht=Kn.unstable_now,DM=Kn.unstable_getCurrentPriorityLevel,cp=Kn.unstable_ImmediatePriority,Zv=Kn.unstable_UserBlockingPriority,Wu=Kn.unstable_NormalPriority,UM=Kn.unstable_LowPriority,Jv=Kn.unstable_IdlePriority,Ac=null,Ui=null;function FM(n){if(Ui&&typeof Ui.onCommitFiberRoot=="function")try{Ui.onCommitFiberRoot(Ac,n,void 0,(n.current.flags&128)===128)}catch{}}var Ei=Math.clz32?Math.clz32:BM,OM=Math.log,kM=Math.LN2;function BM(n){return n>>>=0,n===0?32:31-(OM(n)/kM|0)|0}var Sl=64,wl=4194304;function ca(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Xu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=ca(a):(s&=o,s!==0&&(i=ca(s)))}else o=t&~r,o!==0?i=ca(o):s!==0&&(i=ca(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Ei(e),r=1<<t,i|=n[t],e&=~r;return i}function zM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function HM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Ei(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=zM(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Pf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Qv(){var n=Sl;return Sl<<=1,!(Sl&4194240)&&(Sl=64),n}function Qc(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function ul(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Ei(e),n[e]=t}function GM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Ei(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function hp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Ei(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var xt=0;function jv(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var e_,fp,t_,n_,i_,Lf=!1,El=[],Nr=null,Ir=null,Dr=null,Ua=new Map,Fa=new Map,Er=[],VM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Gm(n,e){switch(n){case"focusin":case"focusout":Nr=null;break;case"dragenter":case"dragleave":Ir=null;break;case"mouseover":case"mouseout":Dr=null;break;case"pointerover":case"pointerout":Ua.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fa.delete(e.pointerId)}}function zo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=hl(e),e!==null&&fp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function WM(n,e,t,i,r){switch(e){case"focusin":return Nr=zo(Nr,n,e,t,i,r),!0;case"dragenter":return Ir=zo(Ir,n,e,t,i,r),!0;case"mouseover":return Dr=zo(Dr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Ua.set(s,zo(Ua.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Fa.set(s,zo(Fa.get(s)||null,n,e,t,i,r)),!0}return!1}function r_(n){var e=rs(n.target);if(e!==null){var t=Ss(e);if(t!==null){if(e=t.tag,e===13){if(e=Yv(t),e!==null){n.blockedOn=e,i_(n.priority,function(){t_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Mu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Nf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Af=i,t.target.dispatchEvent(i),Af=null}else return e=hl(t),e!==null&&fp(e),n.blockedOn=t,!1;e.shift()}return!0}function Vm(n,e,t){Mu(n)&&t.delete(e)}function XM(){Lf=!1,Nr!==null&&Mu(Nr)&&(Nr=null),Ir!==null&&Mu(Ir)&&(Ir=null),Dr!==null&&Mu(Dr)&&(Dr=null),Ua.forEach(Vm),Fa.forEach(Vm)}function Ho(n,e){n.blockedOn===e&&(n.blockedOn=null,Lf||(Lf=!0,Kn.unstable_scheduleCallback(Kn.unstable_NormalPriority,XM)))}function Oa(n){function e(r){return Ho(r,n)}if(0<El.length){Ho(El[0],n);for(var t=1;t<El.length;t++){var i=El[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Nr!==null&&Ho(Nr,n),Ir!==null&&Ho(Ir,n),Dr!==null&&Ho(Dr,n),Ua.forEach(e),Fa.forEach(e),t=0;t<Er.length;t++)i=Er[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Er.length&&(t=Er[0],t.blockedOn===null);)r_(t),t.blockedOn===null&&Er.shift()}var ho=ur.ReactCurrentBatchConfig,Yu=!0;function YM(n,e,t,i){var r=xt,s=ho.transition;ho.transition=null;try{xt=1,dp(n,e,t,i)}finally{xt=r,ho.transition=s}}function qM(n,e,t,i){var r=xt,s=ho.transition;ho.transition=null;try{xt=4,dp(n,e,t,i)}finally{xt=r,ho.transition=s}}function dp(n,e,t,i){if(Yu){var r=Nf(n,e,t,i);if(r===null)lh(n,e,i,qu,t),Gm(n,i);else if(WM(r,n,e,t,i))i.stopPropagation();else if(Gm(n,i),e&4&&-1<VM.indexOf(n)){for(;r!==null;){var s=hl(r);if(s!==null&&e_(s),s=Nf(n,e,t,i),s===null&&lh(n,e,i,qu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else lh(n,e,i,null,t)}}var qu=null;function Nf(n,e,t,i){if(qu=null,n=up(i),n=rs(n),n!==null)if(e=Ss(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Yv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return qu=n,null}function s_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(DM()){case cp:return 1;case Zv:return 4;case Wu:case UM:return 16;case Jv:return 536870912;default:return 16}default:return 16}}var br=null,pp=null,Su=null;function o_(){if(Su)return Su;var n,e=pp,t=e.length,i,r="value"in br?br.value:br.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Su=r.slice(n,1<i?1-i:void 0)}function wu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Tl(){return!0}function Wm(){return!1}function Qn(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Tl:Wm,this.isPropagationStopped=Wm,this}return Bt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Tl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Tl)},persist:function(){},isPersistent:Tl}),e}var Io={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},mp=Qn(Io),cl=Bt({},Io,{view:0,detail:0}),$M=Qn(cl),jc,eh,Go,Rc=Bt({},cl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Go&&(Go&&n.type==="mousemove"?(jc=n.screenX-Go.screenX,eh=n.screenY-Go.screenY):eh=jc=0,Go=n),jc)},movementY:function(n){return"movementY"in n?n.movementY:eh}}),Xm=Qn(Rc),KM=Bt({},Rc,{dataTransfer:0}),ZM=Qn(KM),JM=Bt({},cl,{relatedTarget:0}),th=Qn(JM),QM=Bt({},Io,{animationName:0,elapsedTime:0,pseudoElement:0}),jM=Qn(QM),eS=Bt({},Io,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),tS=Qn(eS),nS=Bt({},Io,{data:0}),Ym=Qn(nS),iS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},rS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},sS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function oS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=sS[n])?!!e[n]:!1}function gp(){return oS}var aS=Bt({},cl,{key:function(n){if(n.key){var e=iS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=wu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?rS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gp,charCode:function(n){return n.type==="keypress"?wu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?wu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),lS=Qn(aS),uS=Bt({},Rc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qm=Qn(uS),cS=Bt({},cl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gp}),hS=Qn(cS),fS=Bt({},Io,{propertyName:0,elapsedTime:0,pseudoElement:0}),dS=Qn(fS),pS=Bt({},Rc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),mS=Qn(pS),gS=[9,13,27,32],vp=sr&&"CompositionEvent"in window,xa=null;sr&&"documentMode"in document&&(xa=document.documentMode);var vS=sr&&"TextEvent"in window&&!xa,a_=sr&&(!vp||xa&&8<xa&&11>=xa),$m=" ",Km=!1;function l_(n,e){switch(n){case"keyup":return gS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function u_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ks=!1;function _S(n,e){switch(n){case"compositionend":return u_(e);case"keypress":return e.which!==32?null:(Km=!0,$m);case"textInput":return n=e.data,n===$m&&Km?null:n;default:return null}}function xS(n,e){if(Ks)return n==="compositionend"||!vp&&l_(n,e)?(n=o_(),Su=pp=br=null,Ks=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return a_&&e.locale!=="ko"?null:e.data;default:return null}}var yS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!yS[n.type]:e==="textarea"}function c_(n,e,t,i){Hv(i),e=$u(e,"onChange"),0<e.length&&(t=new mp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var ya=null,ka=null;function MS(n){M_(n,0)}function bc(n){var e=Qs(n);if(Dv(e))return n}function SS(n,e){if(n==="change")return e}var h_=!1;if(sr){var nh;if(sr){var ih="oninput"in document;if(!ih){var Jm=document.createElement("div");Jm.setAttribute("oninput","return;"),ih=typeof Jm.oninput=="function"}nh=ih}else nh=!1;h_=nh&&(!document.documentMode||9<document.documentMode)}function Qm(){ya&&(ya.detachEvent("onpropertychange",f_),ka=ya=null)}function f_(n){if(n.propertyName==="value"&&bc(ka)){var e=[];c_(e,ka,n,up(n)),Xv(MS,e)}}function wS(n,e,t){n==="focusin"?(Qm(),ya=e,ka=t,ya.attachEvent("onpropertychange",f_)):n==="focusout"&&Qm()}function ES(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return bc(ka)}function TS(n,e){if(n==="click")return bc(e)}function AS(n,e){if(n==="input"||n==="change")return bc(e)}function RS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Ai=typeof Object.is=="function"?Object.is:RS;function Ba(n,e){if(Ai(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!pf.call(e,r)||!Ai(n[r],e[r]))return!1}return!0}function jm(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function e0(n,e){var t=jm(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=jm(t)}}function d_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?d_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function p_(){for(var n=window,e=Hu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Hu(n.document)}return e}function _p(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function bS(n){var e=p_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&d_(t.ownerDocument.documentElement,t)){if(i!==null&&_p(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=e0(t,s);var o=e0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var CS=sr&&"documentMode"in document&&11>=document.documentMode,Zs=null,If=null,Ma=null,Df=!1;function t0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Df||Zs==null||Zs!==Hu(i)||(i=Zs,"selectionStart"in i&&_p(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ma&&Ba(Ma,i)||(Ma=i,i=$u(If,"onSelect"),0<i.length&&(e=new mp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Zs)))}function Al(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Js={animationend:Al("Animation","AnimationEnd"),animationiteration:Al("Animation","AnimationIteration"),animationstart:Al("Animation","AnimationStart"),transitionend:Al("Transition","TransitionEnd")},rh={},m_={};sr&&(m_=document.createElement("div").style,"AnimationEvent"in window||(delete Js.animationend.animation,delete Js.animationiteration.animation,delete Js.animationstart.animation),"TransitionEvent"in window||delete Js.transitionend.transition);function Cc(n){if(rh[n])return rh[n];if(!Js[n])return n;var e=Js[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in m_)return rh[n]=e[t];return n}var g_=Cc("animationend"),v_=Cc("animationiteration"),__=Cc("animationstart"),x_=Cc("transitionend"),y_=new Map,n0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Vr(n,e){y_.set(n,e),Ms(e,[n])}for(var sh=0;sh<n0.length;sh++){var oh=n0[sh],PS=oh.toLowerCase(),LS=oh[0].toUpperCase()+oh.slice(1);Vr(PS,"on"+LS)}Vr(g_,"onAnimationEnd");Vr(v_,"onAnimationIteration");Vr(__,"onAnimationStart");Vr("dblclick","onDoubleClick");Vr("focusin","onFocus");Vr("focusout","onBlur");Vr(x_,"onTransitionEnd");xo("onMouseEnter",["mouseout","mouseover"]);xo("onMouseLeave",["mouseout","mouseover"]);xo("onPointerEnter",["pointerout","pointerover"]);xo("onPointerLeave",["pointerout","pointerover"]);Ms("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ms("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ms("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ms("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ms("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ms("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ha="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),NS=new Set("cancel close invalid load scroll toggle".split(" ").concat(ha));function i0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,PM(i,e,void 0,n),n.currentTarget=null}function M_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;i0(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;i0(r,a,u),s=l}}}if(Vu)throw n=Cf,Vu=!1,Cf=null,n}function bt(n,e){var t=e[Bf];t===void 0&&(t=e[Bf]=new Set);var i=n+"__bubble";t.has(i)||(S_(e,n,2,!1),t.add(i))}function ah(n,e,t){var i=0;e&&(i|=4),S_(t,n,i,e)}var Rl="_reactListening"+Math.random().toString(36).slice(2);function za(n){if(!n[Rl]){n[Rl]=!0,Cv.forEach(function(t){t!=="selectionchange"&&(NS.has(t)||ah(t,!1,n),ah(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Rl]||(e[Rl]=!0,ah("selectionchange",!1,e))}}function S_(n,e,t,i){switch(s_(e)){case 1:var r=YM;break;case 4:r=qM;break;default:r=dp}t=r.bind(null,e,t,n),r=void 0,!bf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function lh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=rs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Xv(function(){var u=s,c=up(t),h=[];e:{var d=y_.get(n);if(d!==void 0){var p=mp,g=n;switch(n){case"keypress":if(wu(t)===0)break e;case"keydown":case"keyup":p=lS;break;case"focusin":g="focus",p=th;break;case"focusout":g="blur",p=th;break;case"beforeblur":case"afterblur":p=th;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Xm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=ZM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=hS;break;case g_:case v_:case __:p=jM;break;case x_:p=dS;break;case"scroll":p=$M;break;case"wheel":p=mS;break;case"copy":case"cut":case"paste":p=tS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=qm}var M=(e&4)!==0,v=!M&&n==="scroll",f=M?d!==null?d+"Capture":null:d;M=[];for(var m=u,x;m!==null;){x=m;var y=x.stateNode;if(x.tag===5&&y!==null&&(x=y,f!==null&&(y=Da(m,f),y!=null&&M.push(Ha(m,y,x)))),v)break;m=m.return}0<M.length&&(d=new p(d,g,null,t,c),h.push({event:d,listeners:M}))}}if(!(e&7)){e:{if(d=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",d&&t!==Af&&(g=t.relatedTarget||t.fromElement)&&(rs(g)||g[or]))break e;if((p||d)&&(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,p?(g=t.relatedTarget||t.toElement,p=u,g=g?rs(g):null,g!==null&&(v=Ss(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=u),p!==g)){if(M=Xm,y="onMouseLeave",f="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(M=qm,y="onPointerLeave",f="onPointerEnter",m="pointer"),v=p==null?d:Qs(p),x=g==null?d:Qs(g),d=new M(y,m+"leave",p,t,c),d.target=v,d.relatedTarget=x,y=null,rs(c)===u&&(M=new M(f,m+"enter",g,t,c),M.target=x,M.relatedTarget=v,y=M),v=y,p&&g)t:{for(M=p,f=g,m=0,x=M;x;x=Ts(x))m++;for(x=0,y=f;y;y=Ts(y))x++;for(;0<m-x;)M=Ts(M),m--;for(;0<x-m;)f=Ts(f),x--;for(;m--;){if(M===f||f!==null&&M===f.alternate)break t;M=Ts(M),f=Ts(f)}M=null}else M=null;p!==null&&r0(h,d,p,M,!1),g!==null&&v!==null&&r0(h,v,g,M,!0)}}e:{if(d=u?Qs(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var w=SS;else if(Zm(d))if(h_)w=AS;else{w=ES;var T=wS}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(w=TS);if(w&&(w=w(n,u))){c_(h,w,t,c);break e}T&&T(n,d,u),n==="focusout"&&(T=d._wrapperState)&&T.controlled&&d.type==="number"&&Mf(d,"number",d.value)}switch(T=u?Qs(u):window,n){case"focusin":(Zm(T)||T.contentEditable==="true")&&(Zs=T,If=u,Ma=null);break;case"focusout":Ma=If=Zs=null;break;case"mousedown":Df=!0;break;case"contextmenu":case"mouseup":case"dragend":Df=!1,t0(h,t,c);break;case"selectionchange":if(CS)break;case"keydown":case"keyup":t0(h,t,c)}var _;if(vp)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Ks?l_(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(a_&&t.locale!=="ko"&&(Ks||S!=="onCompositionStart"?S==="onCompositionEnd"&&Ks&&(_=o_()):(br=c,pp="value"in br?br.value:br.textContent,Ks=!0)),T=$u(u,S),0<T.length&&(S=new Ym(S,n,null,t,c),h.push({event:S,listeners:T}),_?S.data=_:(_=u_(t),_!==null&&(S.data=_)))),(_=vS?_S(n,t):xS(n,t))&&(u=$u(u,"onBeforeInput"),0<u.length&&(c=new Ym("onBeforeInput","beforeinput",null,t,c),h.push({event:c,listeners:u}),c.data=_))}M_(h,e)})}function Ha(n,e,t){return{instance:n,listener:e,currentTarget:t}}function $u(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Da(n,t),s!=null&&i.unshift(Ha(n,s,r)),s=Da(n,e),s!=null&&i.push(Ha(n,s,r))),n=n.return}return i}function Ts(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function r0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Da(t,s),l!=null&&o.unshift(Ha(t,l,a))):r||(l=Da(t,s),l!=null&&o.push(Ha(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var IS=/\r\n?/g,DS=/\u0000|\uFFFD/g;function s0(n){return(typeof n=="string"?n:""+n).replace(IS,`
`).replace(DS,"")}function bl(n,e,t){if(e=s0(e),s0(n)!==e&&t)throw Error(Me(425))}function Ku(){}var Uf=null,Ff=null;function Of(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var kf=typeof setTimeout=="function"?setTimeout:void 0,US=typeof clearTimeout=="function"?clearTimeout:void 0,o0=typeof Promise=="function"?Promise:void 0,FS=typeof queueMicrotask=="function"?queueMicrotask:typeof o0<"u"?function(n){return o0.resolve(null).then(n).catch(OS)}:kf;function OS(n){setTimeout(function(){throw n})}function uh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Oa(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Oa(e)}function Ur(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function a0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Do=Math.random().toString(36).slice(2),Ii="__reactFiber$"+Do,Ga="__reactProps$"+Do,or="__reactContainer$"+Do,Bf="__reactEvents$"+Do,kS="__reactListeners$"+Do,BS="__reactHandles$"+Do;function rs(n){var e=n[Ii];if(e)return e;for(var t=n.parentNode;t;){if(e=t[or]||t[Ii]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=a0(n);n!==null;){if(t=n[Ii])return t;n=a0(n)}return e}n=t,t=n.parentNode}return null}function hl(n){return n=n[Ii]||n[or],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Qs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Me(33))}function Pc(n){return n[Ga]||null}var zf=[],js=-1;function Wr(n){return{current:n}}function Ct(n){0>js||(n.current=zf[js],zf[js]=null,js--)}function Rt(n,e){js++,zf[js]=n.current,n.current=e}var Hr={},vn=Wr(Hr),Fn=Wr(!1),fs=Hr;function yo(n,e){var t=n.type.contextTypes;if(!t)return Hr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function On(n){return n=n.childContextTypes,n!=null}function Zu(){Ct(Fn),Ct(vn)}function l0(n,e,t){if(vn.current!==Hr)throw Error(Me(168));Rt(vn,e),Rt(Fn,t)}function w_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Me(108,wM(n)||"Unknown",r));return Bt({},t,i)}function Ju(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Hr,fs=vn.current,Rt(vn,n),Rt(Fn,Fn.current),!0}function u0(n,e,t){var i=n.stateNode;if(!i)throw Error(Me(169));t?(n=w_(n,e,fs),i.__reactInternalMemoizedMergedChildContext=n,Ct(Fn),Ct(vn),Rt(vn,n)):Ct(Fn),Rt(Fn,t)}var Qi=null,Lc=!1,ch=!1;function E_(n){Qi===null?Qi=[n]:Qi.push(n)}function zS(n){Lc=!0,E_(n)}function Xr(){if(!ch&&Qi!==null){ch=!0;var n=0,e=xt;try{var t=Qi;for(xt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}Qi=null,Lc=!1}catch(r){throw Qi!==null&&(Qi=Qi.slice(n+1)),Kv(cp,Xr),r}finally{xt=e,ch=!1}}return null}var eo=[],to=0,Qu=null,ju=0,ni=[],ii=0,ds=null,ji=1,er="";function ts(n,e){eo[to++]=ju,eo[to++]=Qu,Qu=n,ju=e}function T_(n,e,t){ni[ii++]=ji,ni[ii++]=er,ni[ii++]=ds,ds=n;var i=ji;n=er;var r=32-Ei(i)-1;i&=~(1<<r),t+=1;var s=32-Ei(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,ji=1<<32-Ei(e)+r|t<<r|i,er=s+n}else ji=1<<s|t<<r|i,er=n}function xp(n){n.return!==null&&(ts(n,1),T_(n,1,0))}function yp(n){for(;n===Qu;)Qu=eo[--to],eo[to]=null,ju=eo[--to],eo[to]=null;for(;n===ds;)ds=ni[--ii],ni[ii]=null,er=ni[--ii],ni[ii]=null,ji=ni[--ii],ni[ii]=null}var $n=null,qn=null,Lt=!1,xi=null;function A_(n,e){var t=si(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function c0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,$n=n,qn=Ur(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,$n=n,qn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=ds!==null?{id:ji,overflow:er}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=si(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,$n=n,qn=null,!0):!1;default:return!1}}function Hf(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Gf(n){if(Lt){var e=qn;if(e){var t=e;if(!c0(n,e)){if(Hf(n))throw Error(Me(418));e=Ur(t.nextSibling);var i=$n;e&&c0(n,e)?A_(i,t):(n.flags=n.flags&-4097|2,Lt=!1,$n=n)}}else{if(Hf(n))throw Error(Me(418));n.flags=n.flags&-4097|2,Lt=!1,$n=n}}}function h0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;$n=n}function Cl(n){if(n!==$n)return!1;if(!Lt)return h0(n),Lt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Of(n.type,n.memoizedProps)),e&&(e=qn)){if(Hf(n))throw R_(),Error(Me(418));for(;e;)A_(n,e),e=Ur(e.nextSibling)}if(h0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Me(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){qn=Ur(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}qn=null}}else qn=$n?Ur(n.stateNode.nextSibling):null;return!0}function R_(){for(var n=qn;n;)n=Ur(n.nextSibling)}function Mo(){qn=$n=null,Lt=!1}function Mp(n){xi===null?xi=[n]:xi.push(n)}var HS=ur.ReactCurrentBatchConfig;function Vo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Me(309));var i=t.stateNode}if(!i)throw Error(Me(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Me(284));if(!t._owner)throw Error(Me(290,n))}return n}function Pl(n,e){throw n=Object.prototype.toString.call(e),Error(Me(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function f0(n){var e=n._init;return e(n._payload)}function b_(n){function e(f,m){if(n){var x=f.deletions;x===null?(f.deletions=[m],f.flags|=16):x.push(m)}}function t(f,m){if(!n)return null;for(;m!==null;)e(f,m),m=m.sibling;return null}function i(f,m){for(f=new Map;m!==null;)m.key!==null?f.set(m.key,m):f.set(m.index,m),m=m.sibling;return f}function r(f,m){return f=Br(f,m),f.index=0,f.sibling=null,f}function s(f,m,x){return f.index=x,n?(x=f.alternate,x!==null?(x=x.index,x<m?(f.flags|=2,m):x):(f.flags|=2,m)):(f.flags|=1048576,m)}function o(f){return n&&f.alternate===null&&(f.flags|=2),f}function a(f,m,x,y){return m===null||m.tag!==6?(m=vh(x,f.mode,y),m.return=f,m):(m=r(m,x),m.return=f,m)}function l(f,m,x,y){var w=x.type;return w===$s?c(f,m,x.props.children,y,x.key):m!==null&&(m.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Mr&&f0(w)===m.type)?(y=r(m,x.props),y.ref=Vo(f,m,x),y.return=f,y):(y=Pu(x.type,x.key,x.props,null,f.mode,y),y.ref=Vo(f,m,x),y.return=f,y)}function u(f,m,x,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==x.containerInfo||m.stateNode.implementation!==x.implementation?(m=_h(x,f.mode,y),m.return=f,m):(m=r(m,x.children||[]),m.return=f,m)}function c(f,m,x,y,w){return m===null||m.tag!==7?(m=ls(x,f.mode,y,w),m.return=f,m):(m=r(m,x),m.return=f,m)}function h(f,m,x){if(typeof m=="string"&&m!==""||typeof m=="number")return m=vh(""+m,f.mode,x),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case xl:return x=Pu(m.type,m.key,m.props,null,f.mode,x),x.ref=Vo(f,null,m),x.return=f,x;case qs:return m=_h(m,f.mode,x),m.return=f,m;case Mr:var y=m._init;return h(f,y(m._payload),x)}if(ua(m)||ko(m))return m=ls(m,f.mode,x,null),m.return=f,m;Pl(f,m)}return null}function d(f,m,x,y){var w=m!==null?m.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return w!==null?null:a(f,m,""+x,y);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case xl:return x.key===w?l(f,m,x,y):null;case qs:return x.key===w?u(f,m,x,y):null;case Mr:return w=x._init,d(f,m,w(x._payload),y)}if(ua(x)||ko(x))return w!==null?null:c(f,m,x,y,null);Pl(f,x)}return null}function p(f,m,x,y,w){if(typeof y=="string"&&y!==""||typeof y=="number")return f=f.get(x)||null,a(m,f,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case xl:return f=f.get(y.key===null?x:y.key)||null,l(m,f,y,w);case qs:return f=f.get(y.key===null?x:y.key)||null,u(m,f,y,w);case Mr:var T=y._init;return p(f,m,x,T(y._payload),w)}if(ua(y)||ko(y))return f=f.get(x)||null,c(m,f,y,w,null);Pl(m,y)}return null}function g(f,m,x,y){for(var w=null,T=null,_=m,S=m=0,C=null;_!==null&&S<x.length;S++){_.index>S?(C=_,_=null):C=_.sibling;var R=d(f,_,x[S],y);if(R===null){_===null&&(_=C);break}n&&_&&R.alternate===null&&e(f,_),m=s(R,m,S),T===null?w=R:T.sibling=R,T=R,_=C}if(S===x.length)return t(f,_),Lt&&ts(f,S),w;if(_===null){for(;S<x.length;S++)_=h(f,x[S],y),_!==null&&(m=s(_,m,S),T===null?w=_:T.sibling=_,T=_);return Lt&&ts(f,S),w}for(_=i(f,_);S<x.length;S++)C=p(_,f,S,x[S],y),C!==null&&(n&&C.alternate!==null&&_.delete(C.key===null?S:C.key),m=s(C,m,S),T===null?w=C:T.sibling=C,T=C);return n&&_.forEach(function(L){return e(f,L)}),Lt&&ts(f,S),w}function M(f,m,x,y){var w=ko(x);if(typeof w!="function")throw Error(Me(150));if(x=w.call(x),x==null)throw Error(Me(151));for(var T=w=null,_=m,S=m=0,C=null,R=x.next();_!==null&&!R.done;S++,R=x.next()){_.index>S?(C=_,_=null):C=_.sibling;var L=d(f,_,R.value,y);if(L===null){_===null&&(_=C);break}n&&_&&L.alternate===null&&e(f,_),m=s(L,m,S),T===null?w=L:T.sibling=L,T=L,_=C}if(R.done)return t(f,_),Lt&&ts(f,S),w;if(_===null){for(;!R.done;S++,R=x.next())R=h(f,R.value,y),R!==null&&(m=s(R,m,S),T===null?w=R:T.sibling=R,T=R);return Lt&&ts(f,S),w}for(_=i(f,_);!R.done;S++,R=x.next())R=p(_,f,S,R.value,y),R!==null&&(n&&R.alternate!==null&&_.delete(R.key===null?S:R.key),m=s(R,m,S),T===null?w=R:T.sibling=R,T=R);return n&&_.forEach(function(z){return e(f,z)}),Lt&&ts(f,S),w}function v(f,m,x,y){if(typeof x=="object"&&x!==null&&x.type===$s&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case xl:e:{for(var w=x.key,T=m;T!==null;){if(T.key===w){if(w=x.type,w===$s){if(T.tag===7){t(f,T.sibling),m=r(T,x.props.children),m.return=f,f=m;break e}}else if(T.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Mr&&f0(w)===T.type){t(f,T.sibling),m=r(T,x.props),m.ref=Vo(f,T,x),m.return=f,f=m;break e}t(f,T);break}else e(f,T);T=T.sibling}x.type===$s?(m=ls(x.props.children,f.mode,y,x.key),m.return=f,f=m):(y=Pu(x.type,x.key,x.props,null,f.mode,y),y.ref=Vo(f,m,x),y.return=f,f=y)}return o(f);case qs:e:{for(T=x.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===x.containerInfo&&m.stateNode.implementation===x.implementation){t(f,m.sibling),m=r(m,x.children||[]),m.return=f,f=m;break e}else{t(f,m);break}else e(f,m);m=m.sibling}m=_h(x,f.mode,y),m.return=f,f=m}return o(f);case Mr:return T=x._init,v(f,m,T(x._payload),y)}if(ua(x))return g(f,m,x,y);if(ko(x))return M(f,m,x,y);Pl(f,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,m!==null&&m.tag===6?(t(f,m.sibling),m=r(m,x),m.return=f,f=m):(t(f,m),m=vh(x,f.mode,y),m.return=f,f=m),o(f)):t(f,m)}return v}var So=b_(!0),C_=b_(!1),ec=Wr(null),tc=null,no=null,Sp=null;function wp(){Sp=no=tc=null}function Ep(n){var e=ec.current;Ct(ec),n._currentValue=e}function Vf(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function fo(n,e){tc=n,Sp=no=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(In=!0),n.firstContext=null)}function ai(n){var e=n._currentValue;if(Sp!==n)if(n={context:n,memoizedValue:e,next:null},no===null){if(tc===null)throw Error(Me(308));no=n,tc.dependencies={lanes:0,firstContext:n}}else no=no.next=n;return e}var ss=null;function Tp(n){ss===null?ss=[n]:ss.push(n)}function P_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Tp(e)):(t.next=r.next,r.next=t),e.interleaved=t,ar(n,i)}function ar(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Sr=!1;function Ap(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function L_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function nr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Fr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,mt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,ar(n,t)}return r=i.interleaved,r===null?(e.next=e,Tp(i)):(e.next=r.next,r.next=e),i.interleaved=e,ar(n,t)}function Eu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,hp(n,t)}}function d0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function nc(n,e,t,i){var r=n.updateQueue;Sr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,c=u=l=null,a=s;do{var d=a.lane,p=a.eventTime;if((i&d)===d){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,M=a;switch(d=e,p=t,M.tag){case 1:if(g=M.payload,typeof g=="function"){h=g.call(p,h,d);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=M.payload,d=typeof g=="function"?g.call(p,h,d):g,d==null)break e;h=Bt({},h,d);break e;case 2:Sr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else p={eventTime:p,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=h):c=c.next=p,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ms|=o,n.lanes=o,n.memoizedState=h}}function p0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Me(191,r));r.call(i)}}}var fl={},Fi=Wr(fl),Va=Wr(fl),Wa=Wr(fl);function os(n){if(n===fl)throw Error(Me(174));return n}function Rp(n,e){switch(Rt(Wa,e),Rt(Va,n),Rt(Fi,fl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:wf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=wf(e,n)}Ct(Fi),Rt(Fi,e)}function wo(){Ct(Fi),Ct(Va),Ct(Wa)}function N_(n){os(Wa.current);var e=os(Fi.current),t=wf(e,n.type);e!==t&&(Rt(Va,n),Rt(Fi,t))}function bp(n){Va.current===n&&(Ct(Fi),Ct(Va))}var Dt=Wr(0);function ic(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var hh=[];function Cp(){for(var n=0;n<hh.length;n++)hh[n]._workInProgressVersionPrimary=null;hh.length=0}var Tu=ur.ReactCurrentDispatcher,fh=ur.ReactCurrentBatchConfig,ps=0,Ot=null,qt=null,jt=null,rc=!1,Sa=!1,Xa=0,GS=0;function hn(){throw Error(Me(321))}function Pp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Ai(n[t],e[t]))return!1;return!0}function Lp(n,e,t,i,r,s){if(ps=s,Ot=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Tu.current=n===null||n.memoizedState===null?YS:qS,n=t(i,r),Sa){s=0;do{if(Sa=!1,Xa=0,25<=s)throw Error(Me(301));s+=1,jt=qt=null,e.updateQueue=null,Tu.current=$S,n=t(i,r)}while(Sa)}if(Tu.current=sc,e=qt!==null&&qt.next!==null,ps=0,jt=qt=Ot=null,rc=!1,e)throw Error(Me(300));return n}function Np(){var n=Xa!==0;return Xa=0,n}function Li(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return jt===null?Ot.memoizedState=jt=n:jt=jt.next=n,jt}function li(){if(qt===null){var n=Ot.alternate;n=n!==null?n.memoizedState:null}else n=qt.next;var e=jt===null?Ot.memoizedState:jt.next;if(e!==null)jt=e,qt=n;else{if(n===null)throw Error(Me(310));qt=n,n={memoizedState:qt.memoizedState,baseState:qt.baseState,baseQueue:qt.baseQueue,queue:qt.queue,next:null},jt===null?Ot.memoizedState=jt=n:jt=jt.next=n}return jt}function Ya(n,e){return typeof e=="function"?e(n):e}function dh(n){var e=li(),t=e.queue;if(t===null)throw Error(Me(311));t.lastRenderedReducer=n;var i=qt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((ps&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Ot.lanes|=c,ms|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Ai(i,e.memoizedState)||(In=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Ot.lanes|=s,ms|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function ph(n){var e=li(),t=e.queue;if(t===null)throw Error(Me(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Ai(s,e.memoizedState)||(In=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function I_(){}function D_(n,e){var t=Ot,i=li(),r=e(),s=!Ai(i.memoizedState,r);if(s&&(i.memoizedState=r,In=!0),i=i.queue,Ip(O_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||jt!==null&&jt.memoizedState.tag&1){if(t.flags|=2048,qa(9,F_.bind(null,t,i,r,e),void 0,null),en===null)throw Error(Me(349));ps&30||U_(t,e,r)}return r}function U_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function F_(n,e,t,i){e.value=t,e.getSnapshot=i,k_(e)&&B_(n)}function O_(n,e,t){return t(function(){k_(e)&&B_(n)})}function k_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Ai(n,t)}catch{return!0}}function B_(n){var e=ar(n,1);e!==null&&Ti(e,n,1,-1)}function m0(n){var e=Li();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ya,lastRenderedState:n},e.queue=n,n=n.dispatch=XS.bind(null,Ot,n),[e.memoizedState,n]}function qa(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function z_(){return li().memoizedState}function Au(n,e,t,i){var r=Li();Ot.flags|=n,r.memoizedState=qa(1|e,t,void 0,i===void 0?null:i)}function Nc(n,e,t,i){var r=li();i=i===void 0?null:i;var s=void 0;if(qt!==null){var o=qt.memoizedState;if(s=o.destroy,i!==null&&Pp(i,o.deps)){r.memoizedState=qa(e,t,s,i);return}}Ot.flags|=n,r.memoizedState=qa(1|e,t,s,i)}function g0(n,e){return Au(8390656,8,n,e)}function Ip(n,e){return Nc(2048,8,n,e)}function H_(n,e){return Nc(4,2,n,e)}function G_(n,e){return Nc(4,4,n,e)}function V_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function W_(n,e,t){return t=t!=null?t.concat([n]):null,Nc(4,4,V_.bind(null,e,n),t)}function Dp(){}function X_(n,e){var t=li();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Pp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Y_(n,e){var t=li();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Pp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function q_(n,e,t){return ps&21?(Ai(t,e)||(t=Qv(),Ot.lanes|=t,ms|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,In=!0),n.memoizedState=t)}function VS(n,e){var t=xt;xt=t!==0&&4>t?t:4,n(!0);var i=fh.transition;fh.transition={};try{n(!1),e()}finally{xt=t,fh.transition=i}}function $_(){return li().memoizedState}function WS(n,e,t){var i=kr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},K_(n))Z_(e,t);else if(t=P_(n,e,t,i),t!==null){var r=Tn();Ti(t,n,i,r),J_(t,e,i)}}function XS(n,e,t){var i=kr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(K_(n))Z_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Ai(a,o)){var l=e.interleaved;l===null?(r.next=r,Tp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=P_(n,e,r,i),t!==null&&(r=Tn(),Ti(t,n,i,r),J_(t,e,i))}}function K_(n){var e=n.alternate;return n===Ot||e!==null&&e===Ot}function Z_(n,e){Sa=rc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function J_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,hp(n,t)}}var sc={readContext:ai,useCallback:hn,useContext:hn,useEffect:hn,useImperativeHandle:hn,useInsertionEffect:hn,useLayoutEffect:hn,useMemo:hn,useReducer:hn,useRef:hn,useState:hn,useDebugValue:hn,useDeferredValue:hn,useTransition:hn,useMutableSource:hn,useSyncExternalStore:hn,useId:hn,unstable_isNewReconciler:!1},YS={readContext:ai,useCallback:function(n,e){return Li().memoizedState=[n,e===void 0?null:e],n},useContext:ai,useEffect:g0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Au(4194308,4,V_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Au(4194308,4,n,e)},useInsertionEffect:function(n,e){return Au(4,2,n,e)},useMemo:function(n,e){var t=Li();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Li();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=WS.bind(null,Ot,n),[i.memoizedState,n]},useRef:function(n){var e=Li();return n={current:n},e.memoizedState=n},useState:m0,useDebugValue:Dp,useDeferredValue:function(n){return Li().memoizedState=n},useTransition:function(){var n=m0(!1),e=n[0];return n=VS.bind(null,n[1]),Li().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Ot,r=Li();if(Lt){if(t===void 0)throw Error(Me(407));t=t()}else{if(t=e(),en===null)throw Error(Me(349));ps&30||U_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,g0(O_.bind(null,i,s,n),[n]),i.flags|=2048,qa(9,F_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Li(),e=en.identifierPrefix;if(Lt){var t=er,i=ji;t=(i&~(1<<32-Ei(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Xa++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=GS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},qS={readContext:ai,useCallback:X_,useContext:ai,useEffect:Ip,useImperativeHandle:W_,useInsertionEffect:H_,useLayoutEffect:G_,useMemo:Y_,useReducer:dh,useRef:z_,useState:function(){return dh(Ya)},useDebugValue:Dp,useDeferredValue:function(n){var e=li();return q_(e,qt.memoizedState,n)},useTransition:function(){var n=dh(Ya)[0],e=li().memoizedState;return[n,e]},useMutableSource:I_,useSyncExternalStore:D_,useId:$_,unstable_isNewReconciler:!1},$S={readContext:ai,useCallback:X_,useContext:ai,useEffect:Ip,useImperativeHandle:W_,useInsertionEffect:H_,useLayoutEffect:G_,useMemo:Y_,useReducer:ph,useRef:z_,useState:function(){return ph(Ya)},useDebugValue:Dp,useDeferredValue:function(n){var e=li();return qt===null?e.memoizedState=n:q_(e,qt.memoizedState,n)},useTransition:function(){var n=ph(Ya)[0],e=li().memoizedState;return[n,e]},useMutableSource:I_,useSyncExternalStore:D_,useId:$_,unstable_isNewReconciler:!1};function vi(n,e){if(n&&n.defaultProps){e=Bt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Wf(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Bt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Ic={isMounted:function(n){return(n=n._reactInternals)?Ss(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Tn(),r=kr(n),s=nr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Fr(n,s,r),e!==null&&(Ti(e,n,r,i),Eu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Tn(),r=kr(n),s=nr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Fr(n,s,r),e!==null&&(Ti(e,n,r,i),Eu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Tn(),i=kr(n),r=nr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Fr(n,r,i),e!==null&&(Ti(e,n,i,t),Eu(e,n,i))}};function v0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Ba(t,i)||!Ba(r,s):!0}function Q_(n,e,t){var i=!1,r=Hr,s=e.contextType;return typeof s=="object"&&s!==null?s=ai(s):(r=On(e)?fs:vn.current,i=e.contextTypes,s=(i=i!=null)?yo(n,r):Hr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Ic,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function _0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Ic.enqueueReplaceState(e,e.state,null)}function Xf(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Ap(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ai(s):(s=On(e)?fs:vn.current,r.context=yo(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Wf(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Ic.enqueueReplaceState(r,r.state,null),nc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Eo(n,e){try{var t="",i=e;do t+=SM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function mh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Yf(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var KS=typeof WeakMap=="function"?WeakMap:Map;function j_(n,e,t){t=nr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){ac||(ac=!0,nd=i),Yf(n,e)},t}function ex(n,e,t){t=nr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Yf(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Yf(n,e),typeof i!="function"&&(Or===null?Or=new Set([this]):Or.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function x0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new KS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=u1.bind(null,n,e,t),e.then(n,n))}function y0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function M0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=nr(-1,1),e.tag=2,Fr(t,e,1))),t.lanes|=1),n)}var ZS=ur.ReactCurrentOwner,In=!1;function En(n,e,t,i){e.child=n===null?C_(e,null,t,i):So(e,n.child,t,i)}function S0(n,e,t,i,r){t=t.render;var s=e.ref;return fo(e,r),i=Lp(n,e,t,i,s,r),t=Np(),n!==null&&!In?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,lr(n,e,r)):(Lt&&t&&xp(e),e.flags|=1,En(n,e,i,r),e.child)}function w0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Gp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,tx(n,e,s,i,r)):(n=Pu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Ba,t(o,i)&&n.ref===e.ref)return lr(n,e,r)}return e.flags|=1,n=Br(s,i),n.ref=e.ref,n.return=e,e.child=n}function tx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Ba(s,i)&&n.ref===e.ref)if(In=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(In=!0);else return e.lanes=n.lanes,lr(n,e,r)}return qf(n,e,t,i,r)}function nx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Rt(ro,Vn),Vn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Rt(ro,Vn),Vn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Rt(ro,Vn),Vn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Rt(ro,Vn),Vn|=i;return En(n,e,r,t),e.child}function ix(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function qf(n,e,t,i,r){var s=On(t)?fs:vn.current;return s=yo(e,s),fo(e,r),t=Lp(n,e,t,i,s,r),i=Np(),n!==null&&!In?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,lr(n,e,r)):(Lt&&i&&xp(e),e.flags|=1,En(n,e,t,r),e.child)}function E0(n,e,t,i,r){if(On(t)){var s=!0;Ju(e)}else s=!1;if(fo(e,r),e.stateNode===null)Ru(n,e),Q_(e,t,i),Xf(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=ai(u):(u=On(t)?fs:vn.current,u=yo(e,u));var c=t.getDerivedStateFromProps,h=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&_0(e,o,i,u),Sr=!1;var d=e.memoizedState;o.state=d,nc(e,i,o,r),l=e.memoizedState,a!==i||d!==l||Fn.current||Sr?(typeof c=="function"&&(Wf(e,t,c,i),l=e.memoizedState),(a=Sr||v0(e,t,a,i,d,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,L_(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:vi(e.type,a),o.props=u,h=e.pendingProps,d=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=ai(l):(l=On(t)?fs:vn.current,l=yo(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||d!==l)&&_0(e,o,i,l),Sr=!1,d=e.memoizedState,o.state=d,nc(e,i,o,r);var g=e.memoizedState;a!==h||d!==g||Fn.current||Sr?(typeof p=="function"&&(Wf(e,t,p,i),g=e.memoizedState),(u=Sr||v0(e,t,u,i,d,g,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),i=!1)}return $f(n,e,t,i,s,r)}function $f(n,e,t,i,r,s){ix(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&u0(e,t,!1),lr(n,e,s);i=e.stateNode,ZS.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=So(e,n.child,null,s),e.child=So(e,null,a,s)):En(n,e,a,s),e.memoizedState=i.state,r&&u0(e,t,!0),e.child}function rx(n){var e=n.stateNode;e.pendingContext?l0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&l0(n,e.context,!1),Rp(n,e.containerInfo)}function T0(n,e,t,i,r){return Mo(),Mp(r),e.flags|=256,En(n,e,t,i),e.child}var Kf={dehydrated:null,treeContext:null,retryLane:0};function Zf(n){return{baseLanes:n,cachePool:null,transitions:null}}function sx(n,e,t){var i=e.pendingProps,r=Dt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Rt(Dt,r&1),n===null)return Gf(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Fc(o,i,0,null),n=ls(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Zf(t),e.memoizedState=Kf,n):Up(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return JS(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Br(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Br(a,s):(s=ls(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Zf(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Kf,i}return s=n.child,n=s.sibling,i=Br(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Up(n,e){return e=Fc({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Ll(n,e,t,i){return i!==null&&Mp(i),So(e,n.child,null,t),n=Up(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function JS(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=mh(Error(Me(422))),Ll(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Fc({mode:"visible",children:i.children},r,0,null),s=ls(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&So(e,n.child,null,o),e.child.memoizedState=Zf(o),e.memoizedState=Kf,s);if(!(e.mode&1))return Ll(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Me(419)),i=mh(s,i,void 0),Ll(n,e,o,i)}if(a=(o&n.childLanes)!==0,In||a){if(i=en,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,ar(n,r),Ti(i,n,r,-1))}return Hp(),i=mh(Error(Me(421))),Ll(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=c1.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,qn=Ur(r.nextSibling),$n=e,Lt=!0,xi=null,n!==null&&(ni[ii++]=ji,ni[ii++]=er,ni[ii++]=ds,ji=n.id,er=n.overflow,ds=e),e=Up(e,i.children),e.flags|=4096,e)}function A0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Vf(n.return,e,t)}function gh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function ox(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(En(n,e,i.children,t),i=Dt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&A0(n,t,e);else if(n.tag===19)A0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Rt(Dt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&ic(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),gh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&ic(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}gh(e,!0,t,null,s);break;case"together":gh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Ru(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function lr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),ms|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Me(153));if(e.child!==null){for(n=e.child,t=Br(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Br(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function QS(n,e,t){switch(e.tag){case 3:rx(e),Mo();break;case 5:N_(e);break;case 1:On(e.type)&&Ju(e);break;case 4:Rp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Rt(ec,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Rt(Dt,Dt.current&1),e.flags|=128,null):t&e.child.childLanes?sx(n,e,t):(Rt(Dt,Dt.current&1),n=lr(n,e,t),n!==null?n.sibling:null);Rt(Dt,Dt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return ox(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Rt(Dt,Dt.current),i)break;return null;case 22:case 23:return e.lanes=0,nx(n,e,t)}return lr(n,e,t)}var ax,Jf,lx,ux;ax=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Jf=function(){};lx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,os(Fi.current);var s=null;switch(t){case"input":r=xf(n,r),i=xf(n,i),s=[];break;case"select":r=Bt({},r,{value:void 0}),i=Bt({},i,{value:void 0}),s=[];break;case"textarea":r=Sf(n,r),i=Sf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Ku)}Ef(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Na.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Na.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&bt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};ux=function(n,e,t,i){t!==i&&(e.flags|=4)};function Wo(n,e){if(!Lt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function fn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function jS(n,e,t){var i=e.pendingProps;switch(yp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return fn(e),null;case 1:return On(e.type)&&Zu(),fn(e),null;case 3:return i=e.stateNode,wo(),Ct(Fn),Ct(vn),Cp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Cl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,xi!==null&&(sd(xi),xi=null))),Jf(n,e),fn(e),null;case 5:bp(e);var r=os(Wa.current);if(t=e.type,n!==null&&e.stateNode!=null)lx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Me(166));return fn(e),null}if(n=os(Fi.current),Cl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Ii]=e,i[Ga]=s,n=(e.mode&1)!==0,t){case"dialog":bt("cancel",i),bt("close",i);break;case"iframe":case"object":case"embed":bt("load",i);break;case"video":case"audio":for(r=0;r<ha.length;r++)bt(ha[r],i);break;case"source":bt("error",i);break;case"img":case"image":case"link":bt("error",i),bt("load",i);break;case"details":bt("toggle",i);break;case"input":Um(i,s),bt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},bt("invalid",i);break;case"textarea":Om(i,s),bt("invalid",i)}Ef(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&bl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&bl(i.textContent,a,n),r=["children",""+a]):Na.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&bt("scroll",i)}switch(t){case"input":yl(i),Fm(i,s,!0);break;case"textarea":yl(i),km(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Ku)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Ov(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Ii]=e,n[Ga]=i,ax(n,e,!1,!1),e.stateNode=n;e:{switch(o=Tf(t,i),t){case"dialog":bt("cancel",n),bt("close",n),r=i;break;case"iframe":case"object":case"embed":bt("load",n),r=i;break;case"video":case"audio":for(r=0;r<ha.length;r++)bt(ha[r],n);r=i;break;case"source":bt("error",n),r=i;break;case"img":case"image":case"link":bt("error",n),bt("load",n),r=i;break;case"details":bt("toggle",n),r=i;break;case"input":Um(n,i),r=xf(n,i),bt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Bt({},i,{value:void 0}),bt("invalid",n);break;case"textarea":Om(n,i),r=Sf(n,i),bt("invalid",n);break;default:r=i}Ef(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?zv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&kv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Ia(n,l):typeof l=="number"&&Ia(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Na.hasOwnProperty(s)?l!=null&&s==="onScroll"&&bt("scroll",n):l!=null&&sp(n,s,l,o))}switch(t){case"input":yl(n),Fm(n,i,!1);break;case"textarea":yl(n),km(n);break;case"option":i.value!=null&&n.setAttribute("value",""+zr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?lo(n,!!i.multiple,s,!1):i.defaultValue!=null&&lo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Ku)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return fn(e),null;case 6:if(n&&e.stateNode!=null)ux(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Me(166));if(t=os(Wa.current),os(Fi.current),Cl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Ii]=e,(s=i.nodeValue!==t)&&(n=$n,n!==null))switch(n.tag){case 3:bl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&bl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Ii]=e,e.stateNode=i}return fn(e),null;case 13:if(Ct(Dt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Lt&&qn!==null&&e.mode&1&&!(e.flags&128))R_(),Mo(),e.flags|=98560,s=!1;else if(s=Cl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Me(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Me(317));s[Ii]=e}else Mo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;fn(e),s=!1}else xi!==null&&(sd(xi),xi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Dt.current&1?$t===0&&($t=3):Hp())),e.updateQueue!==null&&(e.flags|=4),fn(e),null);case 4:return wo(),Jf(n,e),n===null&&za(e.stateNode.containerInfo),fn(e),null;case 10:return Ep(e.type._context),fn(e),null;case 17:return On(e.type)&&Zu(),fn(e),null;case 19:if(Ct(Dt),s=e.memoizedState,s===null)return fn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Wo(s,!1);else{if($t!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=ic(n),o!==null){for(e.flags|=128,Wo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Rt(Dt,Dt.current&1|2),e.child}n=n.sibling}s.tail!==null&&Ht()>To&&(e.flags|=128,i=!0,Wo(s,!1),e.lanes=4194304)}else{if(!i)if(n=ic(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Wo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Lt)return fn(e),null}else 2*Ht()-s.renderingStartTime>To&&t!==1073741824&&(e.flags|=128,i=!0,Wo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Ht(),e.sibling=null,t=Dt.current,Rt(Dt,i?t&1|2:t&1),e):(fn(e),null);case 22:case 23:return zp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Vn&1073741824&&(fn(e),e.subtreeFlags&6&&(e.flags|=8192)):fn(e),null;case 24:return null;case 25:return null}throw Error(Me(156,e.tag))}function e1(n,e){switch(yp(e),e.tag){case 1:return On(e.type)&&Zu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return wo(),Ct(Fn),Ct(vn),Cp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return bp(e),null;case 13:if(Ct(Dt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Me(340));Mo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Ct(Dt),null;case 4:return wo(),null;case 10:return Ep(e.type._context),null;case 22:case 23:return zp(),null;case 24:return null;default:return null}}var Nl=!1,mn=!1,t1=typeof WeakSet=="function"?WeakSet:Set,ze=null;function io(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){zt(n,e,i)}else t.current=null}function Qf(n,e,t){try{t()}catch(i){zt(n,e,i)}}var R0=!1;function n1(n,e){if(Uf=Yu,n=p_(),_p(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,h=n,d=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)d=h,h=p;for(;;){if(h===n)break t;if(d===t&&++u===r&&(a=o),d===s&&++c===i&&(l=o),(p=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Ff={focusedElem:n,selectionRange:t},Yu=!1,ze=e;ze!==null;)if(e=ze,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,ze=n;else for(;ze!==null;){e=ze;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var M=g.memoizedProps,v=g.memoizedState,f=e.stateNode,m=f.getSnapshotBeforeUpdate(e.elementType===e.type?M:vi(e.type,M),v);f.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Me(163))}}catch(y){zt(e,e.return,y)}if(n=e.sibling,n!==null){n.return=e.return,ze=n;break}ze=e.return}return g=R0,R0=!1,g}function wa(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Qf(e,t,s)}r=r.next}while(r!==i)}}function Dc(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function jf(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function cx(n){var e=n.alternate;e!==null&&(n.alternate=null,cx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Ii],delete e[Ga],delete e[Bf],delete e[kS],delete e[BS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function hx(n){return n.tag===5||n.tag===3||n.tag===4}function b0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||hx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function ed(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Ku));else if(i!==4&&(n=n.child,n!==null))for(ed(n,e,t),n=n.sibling;n!==null;)ed(n,e,t),n=n.sibling}function td(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(td(n,e,t),n=n.sibling;n!==null;)td(n,e,t),n=n.sibling}var nn=null,_i=!1;function pr(n,e,t){for(t=t.child;t!==null;)fx(n,e,t),t=t.sibling}function fx(n,e,t){if(Ui&&typeof Ui.onCommitFiberUnmount=="function")try{Ui.onCommitFiberUnmount(Ac,t)}catch{}switch(t.tag){case 5:mn||io(t,e);case 6:var i=nn,r=_i;nn=null,pr(n,e,t),nn=i,_i=r,nn!==null&&(_i?(n=nn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):nn.removeChild(t.stateNode));break;case 18:nn!==null&&(_i?(n=nn,t=t.stateNode,n.nodeType===8?uh(n.parentNode,t):n.nodeType===1&&uh(n,t),Oa(n)):uh(nn,t.stateNode));break;case 4:i=nn,r=_i,nn=t.stateNode.containerInfo,_i=!0,pr(n,e,t),nn=i,_i=r;break;case 0:case 11:case 14:case 15:if(!mn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Qf(t,e,o),r=r.next}while(r!==i)}pr(n,e,t);break;case 1:if(!mn&&(io(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){zt(t,e,a)}pr(n,e,t);break;case 21:pr(n,e,t);break;case 22:t.mode&1?(mn=(i=mn)||t.memoizedState!==null,pr(n,e,t),mn=i):pr(n,e,t);break;default:pr(n,e,t)}}function C0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new t1),e.forEach(function(i){var r=h1.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function fi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:nn=a.stateNode,_i=!1;break e;case 3:nn=a.stateNode.containerInfo,_i=!0;break e;case 4:nn=a.stateNode.containerInfo,_i=!0;break e}a=a.return}if(nn===null)throw Error(Me(160));fx(s,o,r),nn=null,_i=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){zt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)dx(e,n),e=e.sibling}function dx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(fi(e,n),bi(n),i&4){try{wa(3,n,n.return),Dc(3,n)}catch(M){zt(n,n.return,M)}try{wa(5,n,n.return)}catch(M){zt(n,n.return,M)}}break;case 1:fi(e,n),bi(n),i&512&&t!==null&&io(t,t.return);break;case 5:if(fi(e,n),bi(n),i&512&&t!==null&&io(t,t.return),n.flags&32){var r=n.stateNode;try{Ia(r,"")}catch(M){zt(n,n.return,M)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Uv(r,s),Tf(a,o);var u=Tf(a,s);for(o=0;o<l.length;o+=2){var c=l[o],h=l[o+1];c==="style"?zv(r,h):c==="dangerouslySetInnerHTML"?kv(r,h):c==="children"?Ia(r,h):sp(r,c,h,u)}switch(a){case"input":yf(r,s);break;case"textarea":Fv(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?lo(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?lo(r,!!s.multiple,s.defaultValue,!0):lo(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ga]=s}catch(M){zt(n,n.return,M)}}break;case 6:if(fi(e,n),bi(n),i&4){if(n.stateNode===null)throw Error(Me(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(M){zt(n,n.return,M)}}break;case 3:if(fi(e,n),bi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Oa(e.containerInfo)}catch(M){zt(n,n.return,M)}break;case 4:fi(e,n),bi(n);break;case 13:fi(e,n),bi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(kp=Ht())),i&4&&C0(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(mn=(u=mn)||c,fi(e,n),mn=u):fi(e,n),bi(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(ze=n,c=n.child;c!==null;){for(h=ze=c;ze!==null;){switch(d=ze,p=d.child,d.tag){case 0:case 11:case 14:case 15:wa(4,d,d.return);break;case 1:io(d,d.return);var g=d.stateNode;if(typeof g.componentWillUnmount=="function"){i=d,t=d.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(M){zt(i,t,M)}}break;case 5:io(d,d.return);break;case 22:if(d.memoizedState!==null){L0(h);continue}}p!==null?(p.return=d,ze=p):L0(h)}c=c.sibling}e:for(c=null,h=n;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Bv("display",o))}catch(M){zt(n,n.return,M)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(M){zt(n,n.return,M)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:fi(e,n),bi(n),i&4&&C0(n);break;case 21:break;default:fi(e,n),bi(n)}}function bi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(hx(t)){var i=t;break e}t=t.return}throw Error(Me(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ia(r,""),i.flags&=-33);var s=b0(n);td(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=b0(n);ed(n,a,o);break;default:throw Error(Me(161))}}catch(l){zt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function i1(n,e,t){ze=n,px(n)}function px(n,e,t){for(var i=(n.mode&1)!==0;ze!==null;){var r=ze,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Nl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||mn;a=Nl;var u=mn;if(Nl=o,(mn=l)&&!u)for(ze=r;ze!==null;)o=ze,l=o.child,o.tag===22&&o.memoizedState!==null?N0(r):l!==null?(l.return=o,ze=l):N0(r);for(;s!==null;)ze=s,px(s),s=s.sibling;ze=r,Nl=a,mn=u}P0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,ze=s):P0(n)}}function P0(n){for(;ze!==null;){var e=ze;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:mn||Dc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!mn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:vi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&p0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}p0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&Oa(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Me(163))}mn||e.flags&512&&jf(e)}catch(d){zt(e,e.return,d)}}if(e===n){ze=null;break}if(t=e.sibling,t!==null){t.return=e.return,ze=t;break}ze=e.return}}function L0(n){for(;ze!==null;){var e=ze;if(e===n){ze=null;break}var t=e.sibling;if(t!==null){t.return=e.return,ze=t;break}ze=e.return}}function N0(n){for(;ze!==null;){var e=ze;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Dc(4,e)}catch(l){zt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){zt(e,r,l)}}var s=e.return;try{jf(e)}catch(l){zt(e,s,l)}break;case 5:var o=e.return;try{jf(e)}catch(l){zt(e,o,l)}}}catch(l){zt(e,e.return,l)}if(e===n){ze=null;break}var a=e.sibling;if(a!==null){a.return=e.return,ze=a;break}ze=e.return}}var r1=Math.ceil,oc=ur.ReactCurrentDispatcher,Fp=ur.ReactCurrentOwner,oi=ur.ReactCurrentBatchConfig,mt=0,en=null,Yt=null,on=0,Vn=0,ro=Wr(0),$t=0,$a=null,ms=0,Uc=0,Op=0,Ea=null,Ln=null,kp=0,To=1/0,Ji=null,ac=!1,nd=null,Or=null,Il=!1,Cr=null,lc=0,Ta=0,id=null,bu=-1,Cu=0;function Tn(){return mt&6?Ht():bu!==-1?bu:bu=Ht()}function kr(n){return n.mode&1?mt&2&&on!==0?on&-on:HS.transition!==null?(Cu===0&&(Cu=Qv()),Cu):(n=xt,n!==0||(n=window.event,n=n===void 0?16:s_(n.type)),n):1}function Ti(n,e,t,i){if(50<Ta)throw Ta=0,id=null,Error(Me(185));ul(n,t,i),(!(mt&2)||n!==en)&&(n===en&&(!(mt&2)&&(Uc|=t),$t===4&&Tr(n,on)),kn(n,i),t===1&&mt===0&&!(e.mode&1)&&(To=Ht()+500,Lc&&Xr()))}function kn(n,e){var t=n.callbackNode;HM(n,e);var i=Xu(n,n===en?on:0);if(i===0)t!==null&&Hm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Hm(t),e===1)n.tag===0?zS(I0.bind(null,n)):E_(I0.bind(null,n)),FS(function(){!(mt&6)&&Xr()}),t=null;else{switch(jv(i)){case 1:t=cp;break;case 4:t=Zv;break;case 16:t=Wu;break;case 536870912:t=Jv;break;default:t=Wu}t=Sx(t,mx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function mx(n,e){if(bu=-1,Cu=0,mt&6)throw Error(Me(327));var t=n.callbackNode;if(po()&&n.callbackNode!==t)return null;var i=Xu(n,n===en?on:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=uc(n,i);else{e=i;var r=mt;mt|=2;var s=vx();(en!==n||on!==e)&&(Ji=null,To=Ht()+500,as(n,e));do try{a1();break}catch(a){gx(n,a)}while(!0);wp(),oc.current=s,mt=r,Yt!==null?e=0:(en=null,on=0,e=$t)}if(e!==0){if(e===2&&(r=Pf(n),r!==0&&(i=r,e=rd(n,r))),e===1)throw t=$a,as(n,0),Tr(n,i),kn(n,Ht()),t;if(e===6)Tr(n,i);else{if(r=n.current.alternate,!(i&30)&&!s1(r)&&(e=uc(n,i),e===2&&(s=Pf(n),s!==0&&(i=s,e=rd(n,s))),e===1))throw t=$a,as(n,0),Tr(n,i),kn(n,Ht()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Me(345));case 2:ns(n,Ln,Ji);break;case 3:if(Tr(n,i),(i&130023424)===i&&(e=kp+500-Ht(),10<e)){if(Xu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Tn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=kf(ns.bind(null,n,Ln,Ji),e);break}ns(n,Ln,Ji);break;case 4:if(Tr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Ei(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Ht()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*r1(i/1960))-i,10<i){n.timeoutHandle=kf(ns.bind(null,n,Ln,Ji),i);break}ns(n,Ln,Ji);break;case 5:ns(n,Ln,Ji);break;default:throw Error(Me(329))}}}return kn(n,Ht()),n.callbackNode===t?mx.bind(null,n):null}function rd(n,e){var t=Ea;return n.current.memoizedState.isDehydrated&&(as(n,e).flags|=256),n=uc(n,e),n!==2&&(e=Ln,Ln=t,e!==null&&sd(e)),n}function sd(n){Ln===null?Ln=n:Ln.push.apply(Ln,n)}function s1(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Ai(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Tr(n,e){for(e&=~Op,e&=~Uc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Ei(e),i=1<<t;n[t]=-1,e&=~i}}function I0(n){if(mt&6)throw Error(Me(327));po();var e=Xu(n,0);if(!(e&1))return kn(n,Ht()),null;var t=uc(n,e);if(n.tag!==0&&t===2){var i=Pf(n);i!==0&&(e=i,t=rd(n,i))}if(t===1)throw t=$a,as(n,0),Tr(n,e),kn(n,Ht()),t;if(t===6)throw Error(Me(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ns(n,Ln,Ji),kn(n,Ht()),null}function Bp(n,e){var t=mt;mt|=1;try{return n(e)}finally{mt=t,mt===0&&(To=Ht()+500,Lc&&Xr())}}function gs(n){Cr!==null&&Cr.tag===0&&!(mt&6)&&po();var e=mt;mt|=1;var t=oi.transition,i=xt;try{if(oi.transition=null,xt=1,n)return n()}finally{xt=i,oi.transition=t,mt=e,!(mt&6)&&Xr()}}function zp(){Vn=ro.current,Ct(ro)}function as(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,US(t)),Yt!==null)for(t=Yt.return;t!==null;){var i=t;switch(yp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Zu();break;case 3:wo(),Ct(Fn),Ct(vn),Cp();break;case 5:bp(i);break;case 4:wo();break;case 13:Ct(Dt);break;case 19:Ct(Dt);break;case 10:Ep(i.type._context);break;case 22:case 23:zp()}t=t.return}if(en=n,Yt=n=Br(n.current,null),on=Vn=e,$t=0,$a=null,Op=Uc=ms=0,Ln=Ea=null,ss!==null){for(e=0;e<ss.length;e++)if(t=ss[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}ss=null}return n}function gx(n,e){do{var t=Yt;try{if(wp(),Tu.current=sc,rc){for(var i=Ot.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}rc=!1}if(ps=0,jt=qt=Ot=null,Sa=!1,Xa=0,Fp.current=null,t===null||t.return===null){$t=1,$a=e,Yt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=on,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var d=c.alternate;d?(c.updateQueue=d.updateQueue,c.memoizedState=d.memoizedState,c.lanes=d.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=y0(o);if(p!==null){p.flags&=-257,M0(p,o,a,s,e),p.mode&1&&x0(s,u,e),e=p,l=u;var g=e.updateQueue;if(g===null){var M=new Set;M.add(l),e.updateQueue=M}else g.add(l);break e}else{if(!(e&1)){x0(s,u,e),Hp();break e}l=Error(Me(426))}}else if(Lt&&a.mode&1){var v=y0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),M0(v,o,a,s,e),Mp(Eo(l,a));break e}}s=l=Eo(l,a),$t!==4&&($t=2),Ea===null?Ea=[s]:Ea.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=j_(s,l,e);d0(s,f);break e;case 1:a=l;var m=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Or===null||!Or.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=ex(s,a,e);d0(s,y);break e}}s=s.return}while(s!==null)}xx(t)}catch(w){e=w,Yt===t&&t!==null&&(Yt=t=t.return);continue}break}while(!0)}function vx(){var n=oc.current;return oc.current=sc,n===null?sc:n}function Hp(){($t===0||$t===3||$t===2)&&($t=4),en===null||!(ms&268435455)&&!(Uc&268435455)||Tr(en,on)}function uc(n,e){var t=mt;mt|=2;var i=vx();(en!==n||on!==e)&&(Ji=null,as(n,e));do try{o1();break}catch(r){gx(n,r)}while(!0);if(wp(),mt=t,oc.current=i,Yt!==null)throw Error(Me(261));return en=null,on=0,$t}function o1(){for(;Yt!==null;)_x(Yt)}function a1(){for(;Yt!==null&&!NM();)_x(Yt)}function _x(n){var e=Mx(n.alternate,n,Vn);n.memoizedProps=n.pendingProps,e===null?xx(n):Yt=e,Fp.current=null}function xx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=e1(t,e),t!==null){t.flags&=32767,Yt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{$t=6,Yt=null;return}}else if(t=jS(t,e,Vn),t!==null){Yt=t;return}if(e=e.sibling,e!==null){Yt=e;return}Yt=e=n}while(e!==null);$t===0&&($t=5)}function ns(n,e,t){var i=xt,r=oi.transition;try{oi.transition=null,xt=1,l1(n,e,t,i)}finally{oi.transition=r,xt=i}return null}function l1(n,e,t,i){do po();while(Cr!==null);if(mt&6)throw Error(Me(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Me(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(GM(n,s),n===en&&(Yt=en=null,on=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Il||(Il=!0,Sx(Wu,function(){return po(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=oi.transition,oi.transition=null;var o=xt;xt=1;var a=mt;mt|=4,Fp.current=null,n1(n,t),dx(t,n),bS(Ff),Yu=!!Uf,Ff=Uf=null,n.current=t,i1(t),IM(),mt=a,xt=o,oi.transition=s}else n.current=t;if(Il&&(Il=!1,Cr=n,lc=r),s=n.pendingLanes,s===0&&(Or=null),FM(t.stateNode),kn(n,Ht()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(ac)throw ac=!1,n=nd,nd=null,n;return lc&1&&n.tag!==0&&po(),s=n.pendingLanes,s&1?n===id?Ta++:(Ta=0,id=n):Ta=0,Xr(),null}function po(){if(Cr!==null){var n=jv(lc),e=oi.transition,t=xt;try{if(oi.transition=null,xt=16>n?16:n,Cr===null)var i=!1;else{if(n=Cr,Cr=null,lc=0,mt&6)throw Error(Me(331));var r=mt;for(mt|=4,ze=n.current;ze!==null;){var s=ze,o=s.child;if(ze.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(ze=u;ze!==null;){var c=ze;switch(c.tag){case 0:case 11:case 15:wa(8,c,s)}var h=c.child;if(h!==null)h.return=c,ze=h;else for(;ze!==null;){c=ze;var d=c.sibling,p=c.return;if(cx(c),c===u){ze=null;break}if(d!==null){d.return=p,ze=d;break}ze=p}}}var g=s.alternate;if(g!==null){var M=g.child;if(M!==null){g.child=null;do{var v=M.sibling;M.sibling=null,M=v}while(M!==null)}}ze=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,ze=o;else e:for(;ze!==null;){if(s=ze,s.flags&2048)switch(s.tag){case 0:case 11:case 15:wa(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,ze=f;break e}ze=s.return}}var m=n.current;for(ze=m;ze!==null;){o=ze;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,ze=x;else e:for(o=m;ze!==null;){if(a=ze,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Dc(9,a)}}catch(w){zt(a,a.return,w)}if(a===o){ze=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,ze=y;break e}ze=a.return}}if(mt=r,Xr(),Ui&&typeof Ui.onPostCommitFiberRoot=="function")try{Ui.onPostCommitFiberRoot(Ac,n)}catch{}i=!0}return i}finally{xt=t,oi.transition=e}}return!1}function D0(n,e,t){e=Eo(t,e),e=j_(n,e,1),n=Fr(n,e,1),e=Tn(),n!==null&&(ul(n,1,e),kn(n,e))}function zt(n,e,t){if(n.tag===3)D0(n,n,t);else for(;e!==null;){if(e.tag===3){D0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Or===null||!Or.has(i))){n=Eo(t,n),n=ex(e,n,1),e=Fr(e,n,1),n=Tn(),e!==null&&(ul(e,1,n),kn(e,n));break}}e=e.return}}function u1(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Tn(),n.pingedLanes|=n.suspendedLanes&t,en===n&&(on&t)===t&&($t===4||$t===3&&(on&130023424)===on&&500>Ht()-kp?as(n,0):Op|=t),kn(n,e)}function yx(n,e){e===0&&(n.mode&1?(e=wl,wl<<=1,!(wl&130023424)&&(wl=4194304)):e=1);var t=Tn();n=ar(n,e),n!==null&&(ul(n,e,t),kn(n,t))}function c1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),yx(n,t)}function h1(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Me(314))}i!==null&&i.delete(e),yx(n,t)}var Mx;Mx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Fn.current)In=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return In=!1,QS(n,e,t);In=!!(n.flags&131072)}else In=!1,Lt&&e.flags&1048576&&T_(e,ju,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Ru(n,e),n=e.pendingProps;var r=yo(e,vn.current);fo(e,t),r=Lp(null,e,i,n,r,t);var s=Np();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,On(i)?(s=!0,Ju(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Ap(e),r.updater=Ic,e.stateNode=r,r._reactInternals=e,Xf(e,i,n,t),e=$f(null,e,i,!0,s,t)):(e.tag=0,Lt&&s&&xp(e),En(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Ru(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=d1(i),n=vi(i,n),r){case 0:e=qf(null,e,i,n,t);break e;case 1:e=E0(null,e,i,n,t);break e;case 11:e=S0(null,e,i,n,t);break e;case 14:e=w0(null,e,i,vi(i.type,n),t);break e}throw Error(Me(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:vi(i,r),qf(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:vi(i,r),E0(n,e,i,r,t);case 3:e:{if(rx(e),n===null)throw Error(Me(387));i=e.pendingProps,s=e.memoizedState,r=s.element,L_(n,e),nc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Eo(Error(Me(423)),e),e=T0(n,e,i,t,r);break e}else if(i!==r){r=Eo(Error(Me(424)),e),e=T0(n,e,i,t,r);break e}else for(qn=Ur(e.stateNode.containerInfo.firstChild),$n=e,Lt=!0,xi=null,t=C_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Mo(),i===r){e=lr(n,e,t);break e}En(n,e,i,t)}e=e.child}return e;case 5:return N_(e),n===null&&Gf(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Of(i,r)?o=null:s!==null&&Of(i,s)&&(e.flags|=32),ix(n,e),En(n,e,o,t),e.child;case 6:return n===null&&Gf(e),null;case 13:return sx(n,e,t);case 4:return Rp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=So(e,null,i,t):En(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:vi(i,r),S0(n,e,i,r,t);case 7:return En(n,e,e.pendingProps,t),e.child;case 8:return En(n,e,e.pendingProps.children,t),e.child;case 12:return En(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Rt(ec,i._currentValue),i._currentValue=o,s!==null)if(Ai(s.value,o)){if(s.children===r.children&&!Fn.current){e=lr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=nr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Vf(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Me(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Vf(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}En(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,fo(e,t),r=ai(r),i=i(r),e.flags|=1,En(n,e,i,t),e.child;case 14:return i=e.type,r=vi(i,e.pendingProps),r=vi(i.type,r),w0(n,e,i,r,t);case 15:return tx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:vi(i,r),Ru(n,e),e.tag=1,On(i)?(n=!0,Ju(e)):n=!1,fo(e,t),Q_(e,i,r),Xf(e,i,r,t),$f(null,e,i,!0,n,t);case 19:return ox(n,e,t);case 22:return nx(n,e,t)}throw Error(Me(156,e.tag))};function Sx(n,e){return Kv(n,e)}function f1(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function si(n,e,t,i){return new f1(n,e,t,i)}function Gp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function d1(n){if(typeof n=="function")return Gp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ap)return 11;if(n===lp)return 14}return 2}function Br(n,e){var t=n.alternate;return t===null?(t=si(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Pu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Gp(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case $s:return ls(t.children,r,s,e);case op:o=8,r|=8;break;case mf:return n=si(12,t,e,r|2),n.elementType=mf,n.lanes=s,n;case gf:return n=si(13,t,e,r),n.elementType=gf,n.lanes=s,n;case vf:return n=si(19,t,e,r),n.elementType=vf,n.lanes=s,n;case Nv:return Fc(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Pv:o=10;break e;case Lv:o=9;break e;case ap:o=11;break e;case lp:o=14;break e;case Mr:o=16,i=null;break e}throw Error(Me(130,n==null?n:typeof n,""))}return e=si(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function ls(n,e,t,i){return n=si(7,n,i,e),n.lanes=t,n}function Fc(n,e,t,i){return n=si(22,n,i,e),n.elementType=Nv,n.lanes=t,n.stateNode={isHidden:!1},n}function vh(n,e,t){return n=si(6,n,null,e),n.lanes=t,n}function _h(n,e,t){return e=si(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function p1(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Qc(0),this.expirationTimes=Qc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Vp(n,e,t,i,r,s,o,a,l){return n=new p1(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=si(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ap(s),n}function m1(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:qs,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function wx(n){if(!n)return Hr;n=n._reactInternals;e:{if(Ss(n)!==n||n.tag!==1)throw Error(Me(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(On(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Me(171))}if(n.tag===1){var t=n.type;if(On(t))return w_(n,t,e)}return e}function Ex(n,e,t,i,r,s,o,a,l){return n=Vp(t,i,!0,n,r,s,o,a,l),n.context=wx(null),t=n.current,i=Tn(),r=kr(t),s=nr(i,r),s.callback=e??null,Fr(t,s,r),n.current.lanes=r,ul(n,r,i),kn(n,i),n}function Oc(n,e,t,i){var r=e.current,s=Tn(),o=kr(r);return t=wx(t),e.context===null?e.context=t:e.pendingContext=t,e=nr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Fr(r,e,o),n!==null&&(Ti(n,r,o,s),Eu(n,r,o)),o}function cc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function U0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Wp(n,e){U0(n,e),(n=n.alternate)&&U0(n,e)}function g1(){return null}var Tx=typeof reportError=="function"?reportError:function(n){console.error(n)};function Xp(n){this._internalRoot=n}kc.prototype.render=Xp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Me(409));Oc(n,e,null,null)};kc.prototype.unmount=Xp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;gs(function(){Oc(null,n,null,null)}),e[or]=null}};function kc(n){this._internalRoot=n}kc.prototype.unstable_scheduleHydration=function(n){if(n){var e=n_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Er.length&&e!==0&&e<Er[t].priority;t++);Er.splice(t,0,n),t===0&&r_(n)}};function Yp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Bc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function F0(){}function v1(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=cc(o);s.call(u)}}var o=Ex(e,i,n,0,null,!1,!1,"",F0);return n._reactRootContainer=o,n[or]=o.current,za(n.nodeType===8?n.parentNode:n),gs(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=cc(l);a.call(u)}}var l=Vp(n,0,!1,null,null,!1,!1,"",F0);return n._reactRootContainer=l,n[or]=l.current,za(n.nodeType===8?n.parentNode:n),gs(function(){Oc(e,l,t,i)}),l}function zc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=cc(o);a.call(l)}}Oc(e,o,n,r)}else o=v1(t,e,n,r,i);return cc(o)}e_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=ca(e.pendingLanes);t!==0&&(hp(e,t|1),kn(e,Ht()),!(mt&6)&&(To=Ht()+500,Xr()))}break;case 13:gs(function(){var i=ar(n,1);if(i!==null){var r=Tn();Ti(i,n,1,r)}}),Wp(n,1)}};fp=function(n){if(n.tag===13){var e=ar(n,134217728);if(e!==null){var t=Tn();Ti(e,n,134217728,t)}Wp(n,134217728)}};t_=function(n){if(n.tag===13){var e=kr(n),t=ar(n,e);if(t!==null){var i=Tn();Ti(t,n,e,i)}Wp(n,e)}};n_=function(){return xt};i_=function(n,e){var t=xt;try{return xt=n,e()}finally{xt=t}};Rf=function(n,e,t){switch(e){case"input":if(yf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Pc(i);if(!r)throw Error(Me(90));Dv(i),yf(i,r)}}}break;case"textarea":Fv(n,t);break;case"select":e=t.value,e!=null&&lo(n,!!t.multiple,e,!1)}};Vv=Bp;Wv=gs;var _1={usingClientEntryPoint:!1,Events:[hl,Qs,Pc,Hv,Gv,Bp]},Xo={findFiberByHostInstance:rs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},x1={bundleType:Xo.bundleType,version:Xo.version,rendererPackageName:Xo.rendererPackageName,rendererConfig:Xo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ur.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=qv(n),n===null?null:n.stateNode},findFiberByHostInstance:Xo.findFiberByHostInstance||g1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Dl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Dl.isDisabled&&Dl.supportsFiber)try{Ac=Dl.inject(x1),Ui=Dl}catch{}}Jn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_1;Jn.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Yp(e))throw Error(Me(200));return m1(n,e,null,t)};Jn.createRoot=function(n,e){if(!Yp(n))throw Error(Me(299));var t=!1,i="",r=Tx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Vp(n,1,!1,null,null,t,!1,i,r),n[or]=e.current,za(n.nodeType===8?n.parentNode:n),new Xp(e)};Jn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Me(188)):(n=Object.keys(n).join(","),Error(Me(268,n)));return n=qv(e),n=n===null?null:n.stateNode,n};Jn.flushSync=function(n){return gs(n)};Jn.hydrate=function(n,e,t){if(!Bc(e))throw Error(Me(200));return zc(null,n,e,!0,t)};Jn.hydrateRoot=function(n,e,t){if(!Yp(n))throw Error(Me(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=Tx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=Ex(e,null,n,1,t??null,r,!1,s,o),n[or]=e.current,za(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new kc(e)};Jn.render=function(n,e,t){if(!Bc(e))throw Error(Me(200));return zc(null,n,e,!1,t)};Jn.unmountComponentAtNode=function(n){if(!Bc(n))throw Error(Me(40));return n._reactRootContainer?(gs(function(){zc(null,null,n,!1,function(){n._reactRootContainer=null,n[or]=null})}),!0):!1};Jn.unstable_batchedUpdates=Bp;Jn.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Bc(t))throw Error(Me(200));if(n==null||n._reactInternals===void 0)throw Error(Me(38));return zc(n,e,t,!1,i)};Jn.version="18.3.1-next-f1338f8080-20240426";function Ax(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ax)}catch(n){console.error(n)}}Ax(),Av.exports=Jn;var y1=Av.exports,Rx,O0=y1;Rx=O0.createRoot,O0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qp="187",M1=0,k0=1,S1=2,Lu=1,bx=2,fa=3,vs=0,An=1,yi=2,mo=0,Aa=1,od=2,B0=3,z0=4,w1=5,Ys=100,E1=101,T1=102,A1=103,R1=104,b1=200,C1=201,P1=202,L1=203,Cx=204,Px=205,N1=206,I1=207,D1=208,U1=209,F1=210,O1=211,k1=212,B1=213,z1=214,ad=0,ld=1,ud=2,Ka=3,cd=4,hd=5,fd=6,dd=7,Hc=0,H1=1,G1=2,ir=0,Lx=1,Nx=2,Ix=3,$p=4,Dx=5,Ux=6,Fx=7,Ox=300,Ao=301,Za=302,xh=303,yh=304,Zn=1e3,tr=1001,pd=1002,sn=1003,V1=1004,Ul=1005,Dn=1006,Mh=1007,Pr=1008,Yn=1009,kx=1010,Bx=1011,Ja=1012,Kp=1013,Bi=1014,Mi=1015,zi=1016,Zp=1017,Jp=1018,Ro=1020,zx=35902,Hx=35899,Gx=1021,Vx=1022,Di=1023,Gr=1026,Lr=1027,Qp=1028,jp=1029,_s=1030,em=1031,tm=1033,Nu=33776,Iu=33777,Du=33778,Uu=33779,md=35840,gd=35841,vd=35842,_d=35843,xd=36196,yd=37492,Md=37496,Sd=37488,wd=37489,hc=37490,Ed=37491,Td=37808,Ad=37809,Rd=37810,bd=37811,Cd=37812,Pd=37813,Ld=37814,Nd=37815,Id=37816,Dd=37817,Ud=37818,Fd=37819,Od=37820,kd=37821,Bd=36492,zd=36494,Hd=36495,Gd=36283,Vd=36284,fc=36285,Wd=36286,W1=3200,bo=0,X1=1,Ar="",Wn="srgb",dc="srgb-linear",pc="linear",vt="srgb",Sh=7680,Y1=519,q1=512,$1=513,K1=514,Wx=515,Z1=516,J1=517,Xx=518,Yx=519,qx=35044,H0="300 es",Si=2e3,Qa=2001;function Q1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function mc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function j1(){const n=mc("canvas");return n.style.display="block",n}const G0={};function gc(...n){const e="THREE."+n.shift();console.log(e,...n)}function $x(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=$x(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function pt(...n){n=$x(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Fu(...n){const e=n.join(" ");e in G0||(G0[e]=!0,Je(...n))}function ew(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const tw={[ad]:ad,[ud]:fd,[cd]:cd,[Ka]:hd,[ld]:ld,[fd]:ud,[dd]:dd,[hd]:Ka};class ws{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let V0=1234567;const Ra=Math.PI/180,ja=180/Math.PI;function cr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function nm(n,e){return(n%e+e)%e}function nw(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function iw(n,e,t){return n!==e?(t-n)/(e-n):0}function ba(n,e,t){return(1-t)*n+t*e}function rw(n,e,t,i){return ba(n,e,1-Math.exp(-t*i))}function sw(n,e=1){return e-Math.abs(nm(n,e*2)-e)}function ow(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function aw(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function lw(n,e){return n+Math.floor(Math.random()*(e-n+1))}function uw(n,e){return n+Math.random()*(e-n)}function cw(n){return n*(.5-Math.random())}function hw(n){n!==void 0&&(V0=n);let e=V0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fw(n){return n*Ra}function dw(n){return n*ja}function pw(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function mw(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Kx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function gw(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),u=s((e+i)/2),c=o((e+i)/2),h=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*c,l*h,l*d,a*u);break;case"YZY":n.set(l*d,a*c,l*h,a*u);break;case"ZXZ":n.set(l*h,l*d,a*c,a*u);break;case"XZX":n.set(a*c,l*g,l*p,a*u);break;case"YXY":n.set(l*p,a*c,l*g,a*u);break;case"ZYZ":n.set(l*g,l*p,a*c,a*u);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Gc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function im(n,e){if(e.constructor===Float32Array)return n;const t=Gc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function rm(n,e){if(e.constructor===Float32Array)return n;const t=Gc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Ou={DEG2RAD:Ra,RAD2DEG:ja,generateUUID:cr,clamp:at,euclideanModulo:nm,mapLinear:nw,inverseLerp:iw,lerp:ba,damp:rw,pingpong:sw,smoothstep:ow,smootherstep:aw,randInt:lw,randFloat:uw,randFloatSpread:cw,seededRandom:hw,degToRad:fw,radToDeg:dw,isPowerOfTwo:pw,ceilPowerOfTwo:mw,floorPowerOfTwo:Kx,setQuaternionFromProperEuler:gw,normalize:rm,denormalize:im},_m=class _m{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_m.prototype.isVector2=!0;let ye=_m;class Uo{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],d=s[o+0],p=s[o+1],g=s[o+2],M=s[o+3];if(h!==M||l!==d||u!==p||c!==g){let v=l*d+u*p+c*g+h*M;v<0&&(d=-d,p=-p,g=-g,M=-M,v=-v);let f=1-a;if(v<.9995){const m=Math.acos(v),x=Math.sin(m);f=Math.sin(f*m)/x,a=Math.sin(a*m)/x,l=l*f+d*a,u=u*f+p*a,c=c*f+g*a,h=h*f+M*a}else{l=l*f+d*a,u=u*f+p*a,c=c*f+g*a,h=h*f+M*a;const m=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=m,u*=m,c*=m,h*=m}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+c*h+l*p-u*d,e[t+1]=l*g+c*d+u*h-a*p,e[t+2]=u*g+c*p+a*d-l*h,e[t+3]=c*g-a*h-l*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),h=a(s/2),d=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*c*h+u*p*g,this._y=u*p*h-d*c*g,this._z=u*c*g+d*p*h,this._w=u*c*h-d*p*g;break;case"YXZ":this._x=d*c*h+u*p*g,this._y=u*p*h-d*c*g,this._z=u*c*g-d*p*h,this._w=u*c*h+d*p*g;break;case"ZXY":this._x=d*c*h-u*p*g,this._y=u*p*h+d*c*g,this._z=u*c*g+d*p*h,this._w=u*c*h-d*p*g;break;case"ZYX":this._x=d*c*h-u*p*g,this._y=u*p*h+d*c*g,this._z=u*c*g-d*p*h,this._w=u*c*h+d*p*g;break;case"YZX":this._x=d*c*h+u*p*g,this._y=u*p*h+d*c*g,this._z=u*c*g-d*p*h,this._w=u*c*h-d*p*g;break;case"XZY":this._x=d*c*h-u*p*g,this._y=u*p*h-d*c*g,this._z=u*c*g+d*p*h,this._w=u*c*h+d*p*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],h=t[10],d=i+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const xm=class xm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(W0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(W0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*u+o*h-a*c,this.y=i+l*c+a*u-s*h,this.z=r+l*h+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wh.copy(this).projectOnVector(e),this.sub(wh)}reflect(e){return this.sub(wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xm.prototype.isVector3=!0;let U=xm;const wh=new U,W0=new Uo,ym=class ym{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],d=i[2],p=i[5],g=i[8],M=r[0],v=r[3],f=r[6],m=r[1],x=r[4],y=r[7],w=r[2],T=r[5],_=r[8];return s[0]=o*M+a*m+l*w,s[3]=o*v+a*x+l*T,s[6]=o*f+a*y+l*_,s[1]=u*M+c*m+h*w,s[4]=u*v+c*x+h*T,s[7]=u*f+c*y+h*_,s[2]=d*M+p*m+g*w,s[5]=d*v+p*x+g*T,s[8]=d*f+p*y+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*o-a*u,d=a*l-c*s,p=u*s-o*l,g=t*h+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=h*M,e[1]=(r*u-c*i)*M,e[2]=(a*i-r*o)*M,e[3]=d*M,e[4]=(c*t-r*l)*M,e[5]=(r*s-a*t)*M,e[6]=p*M,e[7]=(i*l-u*t)*M,e[8]=(o*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return Fu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return Fu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return Fu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ym.prototype.isMatrix3=!0;let tt=ym;const Eh=new tt,X0=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Y0=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vw(){const n={enabled:!0,workingColorSpace:dc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===vt&&(r.r=rr(r.r),r.g=rr(r.g),r.b=rr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(r.r=go(r.r),r.g=go(r.g),r.b=go(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ar?pc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[dc]:{primaries:e,whitePoint:i,transfer:pc,toXYZ:X0,fromXYZ:Y0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wn},outputColorSpaceConfig:{drawingBufferColorSpace:Wn}},[Wn]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:X0,fromXYZ:Y0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wn}}}),n}const ht=vw();function rr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function go(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let As;class _w{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{As===void 0&&(As=mc("canvas")),As.width=e.width,As.height=e.height;const r=As.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=As}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=mc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=rr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(rr(t[i]/255)*255):t[i]=rr(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let xw=0;class sm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xw++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Th(r[o].image)):s.push(Th(r[o]))}else s=Th(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Th(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_w.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let yw=0;const Ah=new U;class gn extends ws{constructor(e=gn.DEFAULT_IMAGE,t=gn.DEFAULT_MAPPING,i=tr,r=tr,s=Dn,o=Pr,a=Di,l=Yn,u=gn.DEFAULT_ANISOTROPY,c=Ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yw++}),this.uuid=cr(),this.name="",this.source=new sm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ox)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case tr:e.x=e.x<0?0:1;break;case pd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case tr:e.y=e.y<0?0:1;break;case pd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Ox;gn.DEFAULT_ANISOTROPY=1;const Mm=class Mm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],d=l[1],p=l[5],g=l[9],M=l[2],v=l[6],f=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-M)<.01&&Math.abs(g-v)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+M)<.1&&Math.abs(g+v)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(u+1)/2,y=(p+1)/2,w=(f+1)/2,T=(c+d)/4,_=(h+M)/4,S=(g+v)/4;return x>y&&x>w?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=T/i,s=_/i):y>w?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=T/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=_/s,r=S/s),this.set(i,r,s,t),this}let m=Math.sqrt((v-g)*(v-g)+(h-M)*(h-M)+(d-c)*(d-c));return Math.abs(m)<.001&&(m=1),this.x=(v-g)/m,this.y=(h-M)/m,this.z=(d-c)/m,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mm.prototype.isVector4=!0;let Ut=Mm;class Mw extends ws{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new gn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new sm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Oi extends Mw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Zx extends gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sw extends gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ec=class Ec{constructor(e,t,i,r,s,o,a,l,u,c,h,d,p,g,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,h,d,p,g,M,v)}set(e,t,i,r,s,o,a,l,u,c,h,d,p,g,M,v){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=u,f[6]=c,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=M,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ec().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Rs.setFromMatrixColumn(e,0).length(),s=1/Rs.setFromMatrixColumn(e,1).length(),o=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*c,p=o*h,g=a*c,M=a*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=p+g*u,t[5]=d-M*u,t[9]=-a*l,t[2]=M-d*u,t[6]=g+p*u,t[10]=o*l}else if(e.order==="YXZ"){const d=l*c,p=l*h,g=u*c,M=u*h;t[0]=d+M*a,t[4]=g*a-p,t[8]=o*u,t[1]=o*h,t[5]=o*c,t[9]=-a,t[2]=p*a-g,t[6]=M+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*c,p=l*h,g=u*c,M=u*h;t[0]=d-M*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*c,t[9]=M-d*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*c,p=o*h,g=a*c,M=a*h;t[0]=l*c,t[4]=g*u-p,t[8]=d*u+M,t[1]=l*h,t[5]=M*u+d,t[9]=p*u-g,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*u,g=a*l,M=a*u;t[0]=l*c,t[4]=M-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*h+g,t[10]=d-M*h}else if(e.order==="XZY"){const d=o*l,p=o*u,g=a*l,M=a*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=d*h+M,t[5]=o*c,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*c,t[10]=M*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ww,e,Ew)}lookAt(e,t,i){const r=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),mr.crossVectors(i,Hn),mr.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),mr.crossVectors(i,Hn)),mr.normalize(),Fl.crossVectors(Hn,mr),r[0]=mr.x,r[4]=Fl.x,r[8]=Hn.x,r[1]=mr.y,r[5]=Fl.y,r[9]=Hn.y,r[2]=mr.z,r[6]=Fl.z,r[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],d=i[9],p=i[13],g=i[2],M=i[6],v=i[10],f=i[14],m=i[3],x=i[7],y=i[11],w=i[15],T=r[0],_=r[4],S=r[8],C=r[12],R=r[1],L=r[5],z=r[9],Y=r[13],I=r[2],V=r[6],Q=r[10],H=r[14],W=r[3],B=r[7],q=r[11],J=r[15];return s[0]=o*T+a*R+l*I+u*W,s[4]=o*_+a*L+l*V+u*B,s[8]=o*S+a*z+l*Q+u*q,s[12]=o*C+a*Y+l*H+u*J,s[1]=c*T+h*R+d*I+p*W,s[5]=c*_+h*L+d*V+p*B,s[9]=c*S+h*z+d*Q+p*q,s[13]=c*C+h*Y+d*H+p*J,s[2]=g*T+M*R+v*I+f*W,s[6]=g*_+M*L+v*V+f*B,s[10]=g*S+M*z+v*Q+f*q,s[14]=g*C+M*Y+v*H+f*J,s[3]=m*T+x*R+y*I+w*W,s[7]=m*_+x*L+y*V+w*B,s[11]=m*S+x*z+y*Q+w*q,s[15]=m*C+x*Y+y*H+w*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],d=e[10],p=e[14],g=e[3],M=e[7],v=e[11],f=e[15],m=l*p-u*d,x=a*p-u*h,y=a*d-l*h,w=o*p-u*c,T=o*d-l*c,_=o*h-a*c;return t*(M*m-v*x+f*y)-i*(g*m-v*w+f*T)+r*(g*x-M*w+f*_)-s*(g*y-M*T+v*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],d=e[10],p=e[11],g=e[12],M=e[13],v=e[14],f=e[15],m=t*a-i*o,x=t*l-r*o,y=t*u-s*o,w=i*l-r*a,T=i*u-s*a,_=r*u-s*l,S=c*M-h*g,C=c*v-d*g,R=c*f-p*g,L=h*v-d*M,z=h*f-p*M,Y=d*f-p*v,I=m*Y-x*z+y*L+w*R-T*C+_*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/I;return e[0]=(a*Y-l*z+u*L)*V,e[1]=(r*z-i*Y-s*L)*V,e[2]=(M*_-v*T+f*w)*V,e[3]=(d*T-h*_-p*w)*V,e[4]=(l*R-o*Y-u*C)*V,e[5]=(t*Y-r*R+s*C)*V,e[6]=(v*y-g*_-f*x)*V,e[7]=(c*_-d*y+p*x)*V,e[8]=(o*z-a*R+u*S)*V,e[9]=(i*R-t*z-s*S)*V,e[10]=(g*T-M*y+f*m)*V,e[11]=(h*y-c*T-p*m)*V,e[12]=(a*C-o*L-l*S)*V,e[13]=(t*L-i*C+r*S)*V,e[14]=(M*x-g*w-v*m)*V,e[15]=(c*w-h*x+d*m)*V,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,h=a+a,d=s*u,p=s*c,g=s*h,M=o*c,v=o*h,f=a*h,m=l*u,x=l*c,y=l*h,w=i.x,T=i.y,_=i.z;return r[0]=(1-(M+f))*w,r[1]=(p+y)*w,r[2]=(g-x)*w,r[3]=0,r[4]=(p-y)*T,r[5]=(1-(d+f))*T,r[6]=(v+m)*T,r[7]=0,r[8]=(g+x)*_,r[9]=(v-m)*_,r[10]=(1-(d+M))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Rs.set(r[0],r[1],r[2]).length();const a=Rs.set(r[4],r[5],r[6]).length(),l=Rs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),di.copy(this);const u=1/o,c=1/a,h=1/l;return di.elements[0]*=u,di.elements[1]*=u,di.elements[2]*=u,di.elements[4]*=c,di.elements[5]*=c,di.elements[6]*=c,di.elements[8]*=h,di.elements[9]*=h,di.elements[10]*=h,t.setFromRotationMatrix(di),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Si,l=!1){const u=this.elements,c=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let g,M;if(l)g=s/(o-s),M=o*s/(o-s);else if(a===Si)g=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===Qa)g=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Si,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,M;if(l)g=1/(o-s),M=o/(o-s);else if(a===Si)g=-2/(o-s),M=-(o+s)/(o-s);else if(a===Qa)g=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=g,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ec.prototype.isMatrix4=!0;let St=Ec;const Rs=new U,di=new St,ww=new U(0,0,0),Ew=new U(1,1,1),mr=new U,Fl=new U,Hn=new U,q0=new St,$0=new Uo;class Hi{constructor(e=0,t=0,i=0,r=Hi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-at(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return q0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(q0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $0.setFromEuler(this),this.setFromQuaternion($0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hi.DEFAULT_ORDER="XYZ";class Jx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Tw=0;const K0=new U,bs=new Uo,Xi=new St,Ol=new U,Yo=new U,Aw=new U,Rw=new Uo,Z0=new U(1,0,0),J0=new U(0,1,0),Q0=new U(0,0,1),j0={type:"added"},bw={type:"removed"},Cs={type:"childadded",child:null},Rh={type:"childremoved",child:null};class kt extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tw++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new U,t=new Hi,i=new Uo,r=new U(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new tt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(Z0,e)}rotateY(e){return this.rotateOnAxis(J0,e)}rotateZ(e){return this.rotateOnAxis(Q0,e)}translateOnAxis(e,t){return K0.copy(e).applyQuaternion(this.quaternion),this.position.add(K0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Z0,e)}translateY(e){return this.translateOnAxis(J0,e)}translateZ(e){return this.translateOnAxis(Q0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ol.copy(e):Ol.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Yo,Ol,this.up):Xi.lookAt(Ol,Yo,this.up),this.quaternion.setFromRotationMatrix(Xi),r&&(Xi.extractRotation(r.matrixWorld),bs.setFromRotationMatrix(Xi),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(j0),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bw),Rh.child=e,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(j0),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,e,Aw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,Rw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}kt.DEFAULT_UP=new U(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Mt extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cw={type:"move"};class bh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const M of e.hand.values()){const v=t.getJointPose(M,i),f=this._getHandJoint(u,M);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),p=.02,g=.005;u.inputState.pinching&&d>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Mt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Qx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},kl={h:0,s:0,l:0};function Ch(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ht.workingColorSpace){if(e=nm(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Ch(o,s,e+1/3),this.g=Ch(o,s,e),this.b=Ch(o,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=Wn){function i(s){s!==void 0&&parseFloat(s)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wn){const i=Qx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=go(e.r),this.g=go(e.g),this.b=go(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wn){return ht.workingToColorSpace(pn.copy(this),e),Math.round(at(pn.r*255,0,255))*65536+Math.round(at(pn.g*255,0,255))*256+Math.round(at(pn.b*255,0,255))}getHexString(e=Wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(pn.copy(this),t);const i=pn.r,r=pn.g,s=pn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Wn){ht.workingToColorSpace(pn.copy(this),e);const t=pn.r,i=pn.g,r=pn.b;return e!==Wn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(gr),this.setHSL(gr.h+e,gr.s+t,gr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gr),e.getHSL(kl);const i=ba(gr.h,kl.h,t),r=ba(gr.s,kl.s,t),s=ba(gr.l,kl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new Ke;Ke.NAMES=Qx;class om{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ke(e),this.near=t,this.far=i}clone(){return new om(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class am extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const pi=new U,Yi=new U,Ph=new U,qi=new U,Ps=new U,Ls=new U,eg=new U,Lh=new U,Nh=new U,Ih=new U,Dh=new Ut,Uh=new Ut,Fh=new Ut;class ri{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),pi.subVectors(e,t),r.cross(pi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){pi.subVectors(r,t),Yi.subVectors(i,t),Ph.subVectors(e,t);const o=pi.dot(pi),a=pi.dot(Yi),l=pi.dot(Ph),u=Yi.dot(Yi),c=Yi.dot(Ph),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(u*l-a*c)*d,g=(o*c-a*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Dh.setScalar(0),Uh.setScalar(0),Fh.setScalar(0),Dh.fromBufferAttribute(e,t),Uh.fromBufferAttribute(e,i),Fh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Dh,s.x),o.addScaledVector(Uh,s.y),o.addScaledVector(Fh,s.z),o}static isFrontFacing(e,t,i,r){return pi.subVectors(i,t),Yi.subVectors(e,t),pi.cross(Yi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),pi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return ri.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ps.subVectors(r,i),Ls.subVectors(s,i),Lh.subVectors(e,i);const l=Ps.dot(Lh),u=Ls.dot(Lh);if(l<=0&&u<=0)return t.copy(i);Nh.subVectors(e,r);const c=Ps.dot(Nh),h=Ls.dot(Nh);if(c>=0&&h<=c)return t.copy(r);const d=l*h-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(Ps,o);Ih.subVectors(e,s);const p=Ps.dot(Ih),g=Ls.dot(Ih);if(g>=0&&p<=g)return t.copy(s);const M=p*u-l*g;if(M<=0&&u>=0&&g<=0)return a=u/(u-g),t.copy(i).addScaledVector(Ls,a);const v=c*g-p*h;if(v<=0&&h-c>=0&&p-g>=0)return eg.subVectors(s,r),a=(h-c)/(h-c+(p-g)),t.copy(r).addScaledVector(eg,a);const f=1/(v+M+d);return o=M*f,a=d*f,t.copy(i).addScaledVector(Ps,o).addScaledVector(Ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Yr{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mi):mi.fromBufferAttribute(s,o),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bl.copy(i.boundingBox)),Bl.applyMatrix4(e.matrixWorld),this.union(Bl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qo),zl.subVectors(this.max,qo),Ns.subVectors(e.a,qo),Is.subVectors(e.b,qo),Ds.subVectors(e.c,qo),vr.subVectors(Is,Ns),_r.subVectors(Ds,Is),Kr.subVectors(Ns,Ds);let t=[0,-vr.z,vr.y,0,-_r.z,_r.y,0,-Kr.z,Kr.y,vr.z,0,-vr.x,_r.z,0,-_r.x,Kr.z,0,-Kr.x,-vr.y,vr.x,0,-_r.y,_r.x,0,-Kr.y,Kr.x,0];return!Oh(t,Ns,Is,Ds,zl)||(t=[1,0,0,0,1,0,0,0,1],!Oh(t,Ns,Is,Ds,zl))?!1:(Hl.crossVectors(vr,_r),t=[Hl.x,Hl.y,Hl.z],Oh(t,Ns,Is,Ds,zl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const $i=[new U,new U,new U,new U,new U,new U,new U,new U],mi=new U,Bl=new Yr,Ns=new U,Is=new U,Ds=new U,vr=new U,_r=new U,Kr=new U,qo=new U,zl=new U,Hl=new U,Zr=new U;function Oh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Zr.fromArray(n,s);const a=r.x*Math.abs(Zr.x)+r.y*Math.abs(Zr.y)+r.z*Math.abs(Zr.z),l=e.dot(Zr),u=t.dot(Zr),c=i.dot(Zr);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const Xt=new U,Gl=new ye;let Pw=0;class ki extends ws{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qx,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=e!==void 0?Gc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Gl.fromBufferAttribute(this,t),Gl.applyMatrix3(e),this.setXY(t,Gl.x,Gl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):im(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):rm(e,this.array)}}class jx extends ki{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ey extends ki{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class yt extends ki{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Lw=new Yr,$o=new U,kh=new U;class dl{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Lw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$o.subVectors(e,this.center);const t=$o.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector($o,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($o.copy(e.center).add(kh)),this.expandByPoint($o.copy(e.center).sub(kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Nw=0;const ei=new St,Bh=new kt,Us=new U,Gn=new Yr,Ko=new Yr,Qt=new U;class _n extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nw++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Q1(e)?ey:jx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,i){return ei.makeTranslation(e,t,i),this.applyMatrix4(ei),this}scale(e,t,i){return ei.makeScale(e,t,i),this.applyMatrix4(ei),this}lookAt(e){return Bh.lookAt(e),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Gn.setFromBufferAttribute(s),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(Gn.min,Ko.min),Gn.expandByPoint(Qt),Qt.addVectors(Gn.max,Ko.max),Gn.expandByPoint(Qt)):(Gn.expandByPoint(Ko.min),Gn.expandByPoint(Ko.max))}Gn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Qt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Qt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)Qt.fromBufferAttribute(a,u),l&&(Us.fromBufferAttribute(e,u),Qt.add(Us)),r=Math.max(r,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ki(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new U,l[C]=new U;const c=new U,h=new U,d=new U,p=new ye,g=new ye,M=new ye,v=new U,f=new U;function m(C,R,L){u[C]=u[R]=u[L]=1,c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,L),p.fromBufferAttribute(s,C),g.fromBufferAttribute(s,R),M.fromBufferAttribute(s,L),h.sub(c),d.sub(c),g.sub(p),M.sub(p);const z=1/(g.x*M.y-M.x*g.y);isFinite(z)&&(v.copy(h).multiplyScalar(M.y).addScaledVector(d,-g.y).multiplyScalar(z),f.copy(d).multiplyScalar(g.x).addScaledVector(h,-M.x).multiplyScalar(z),a[C].add(v),a[R].add(v),a[L].add(v),l[C].add(f),l[R].add(f),l[L].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,R=x.length;C<R;++C){const L=x[C],z=L.start,Y=L.count;for(let I=z,V=z+Y;I<V;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const y=new U,w=new U,T=new U,_=new U;function S(C){T.fromBufferAttribute(r,C),_.copy(T);const R=a[C];y.copy(R),y.sub(T.multiplyScalar(T.dot(R))).normalize(),w.crossVectors(_,R);const z=w.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,z)}for(let C=0,R=i.count;C<R;++C)u[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ki(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new U,s=new U,o=new U,a=new U,l=new U,u=new U,c=new U,h=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),M=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,v),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,v),a.add(c),l.add(c),u.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c);let p=0,g=0;for(let M=0,v=l.length;M<v;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*c;for(let f=0;f<c;f++)d[g++]=u[p++]}return new ki(d,c,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new _n,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){const d=u[c],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){const p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let d=0,p=h.length;d<p;d++)c.push(h[d].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Iw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qx,this.updateRanges=[],this.version=0,this.uuid=cr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=tg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=tg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function tg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=cr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Mn=new U;class vc{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Gc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){gc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new ki(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new vc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){gc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):im(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):rm(e,this.data.array)}}const zh=new U,Dw=new U,Uw=new tt;class wr{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=zh.subVectors(i,t).cross(Dw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(zh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Uw.getNormalMatrix(e),r=this.coplanarPoint(zh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Fw=0;class hr extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fw++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=Aa,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cx,this.blendDst=Px,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Ka,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Y1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sh,this.stencilZFail=Sh,this.stencilZPass=Sh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new wr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ty extends hr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Fs;const Zo=new U,Os=new U,ks=new U,Bs=new ye,Jo=new ye,ny=new St,Vl=new U,Qo=new U,Wl=new U,ng=new ye,Hh=new ye,ig=new ye;class Ow extends kt{constructor(e=new ty){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new _n;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Iw(t,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new vc(i,3,0,!1)),Fs.setAttribute("uv",new vc(i,2,3,!1))}this.geometry=Fs,this.material=e,this.center=new ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&pt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),ny.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-ks.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Xl(Vl.set(-.5,-.5,0),ks,o,Os,r,s),Xl(Qo.set(.5,-.5,0),ks,o,Os,r,s),Xl(Wl.set(.5,.5,0),ks,o,Os,r,s),ng.set(0,0),Hh.set(1,0),ig.set(1,1);let a=e.ray.intersectTriangle(Vl,Qo,Wl,!1,Zo);if(a===null&&(Xl(Qo.set(-.5,.5,0),ks,o,Os,r,s),Hh.set(0,1),a=e.ray.intersectTriangle(Vl,Wl,Qo,!1,Zo),a===null))return;const l=e.ray.origin.distanceTo(Zo);l<e.near||l>e.far||t.push({distance:l,point:Zo.clone(),uv:ri.getInterpolation(Zo,Vl,Qo,Wl,ng,Hh,ig,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Xl(n,e,t,i,r,s){Bs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Jo.x=s*Bs.x-r*Bs.y,Jo.y=r*Bs.x+s*Bs.y):Jo.copy(Bs),n.copy(e),n.x+=Jo.x,n.y+=Jo.y,n.applyMatrix4(ny)}const Ki=new U,Gh=new U,Yl=new U,ql=new U;class kw{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Gh.copy(e).add(t).multiplyScalar(.5),Yl.copy(t).sub(e).normalize(),ql.copy(this.origin).sub(Gh);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Yl),a=ql.dot(this.direction),l=-ql.dot(Yl),u=ql.lengthSq(),c=Math.abs(1-o*o);let h,d,p,g;if(c>0)if(h=o*l-a,d=o*a-l,g=s*c,h>=0)if(d>=-g)if(d<=g){const M=1/c;h*=M,d*=M,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+u}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+u):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Gh).addScaledVector(Yl,d),p}intersectSphere(e,t){if(e.radius<0)return null;Ki.subVectors(e.center,this.origin);const i=Ki.dot(this.direction),r=Ki.dot(Ki)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,o=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,o=(e.min.y-d.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-o.x,d=e.y-o.y,p=e.z-o.z,g=t.x-o.x,M=t.y-o.y,v=t.z-o.z,f=i.x-o.x,m=i.y-o.y,x=i.z-o.z,y=Math.abs(l),w=Math.abs(u),T=Math.abs(c);let _,S,C,R,L,z,Y,I,V,Q,H,W;if(y>=w&&y>=T?(C=l,z=h,V=g,W=f,l>=0?(_=u,S=c,R=d,L=p,Y=M,I=v,Q=m,H=x):(_=c,S=u,R=p,L=d,Y=v,I=M,Q=x,H=m)):w>=T?(C=u,z=d,V=M,W=m,u>=0?(_=c,S=l,R=p,L=h,Y=v,I=g,Q=x,H=f):(_=l,S=c,R=h,L=p,Y=g,I=v,Q=f,H=x)):(C=c,z=p,V=v,W=x,c>=0?(_=l,S=u,R=h,L=d,Y=g,I=M,Q=f,H=m):(_=u,S=l,R=d,L=h,Y=M,I=g,Q=m,H=f)),C===0)return null;const B=_/C,q=S/C,J=1/C,pe=R-B*z,le=L-q*z,k=Y-B*V,se=I-q*V,me=Q-B*W,ce=H-q*W,ge=me*se-ce*k,Ue=pe*ce-le*me,et=k*le-se*pe;if(r){if(ge<0||Ue<0||et<0)return null}else if((ge<0||Ue<0||et<0)&&(ge>0||Ue>0||et>0))return null;const Te=ge+Ue+et;if(Te===0)return null;const Oe=J*(ge*z+Ue*V+et*W);return(Te>0?Oe<0:Oe>0)?null:this.at(Oe/Te,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _c extends hr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const rg=new St,Jr=new kw,$l=new dl,sg=new U,Kl=new U,Zl=new U,Jl=new U,Vh=new U,Ql=new U,og=new U,jl=new U;class ft extends kt{constructor(e=new _n,t=new _c){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Ql.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],h=s[l];c!==0&&(Vh.fromBufferAttribute(h,e),o?Ql.addScaledVector(Vh,c):Ql.addScaledVector(Vh.sub(t),c))}t.add(Ql)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$l.copy(i.boundingSphere),$l.applyMatrix4(s),Jr.copy(e.ray).recast(e.near),!($l.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere($l,sg)===null||Jr.origin.distanceToSquared(sg)>(e.far-e.near)**2))&&(rg.copy(s).invert(),Jr.copy(e.ray).applyMatrix4(rg),!(i.boundingBox!==null&&Jr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Jr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=d.length;g<M;g++){const v=d[g],f=o[v.materialIndex],m=Math.max(v.start,p.start),x=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let y=m,w=x;y<w;y+=3){const T=a.getX(y),_=a.getX(y+1),S=a.getX(y+2);r=eu(this,f,e,i,u,c,h,T,_,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let v=g,f=M;v<f;v+=3){const m=a.getX(v),x=a.getX(v+1),y=a.getX(v+2);r=eu(this,o,e,i,u,c,h,m,x,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,M=d.length;g<M;g++){const v=d[g],f=o[v.materialIndex],m=Math.max(v.start,p.start),x=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let y=m,w=x;y<w;y+=3){const T=y,_=y+1,S=y+2;r=eu(this,f,e,i,u,c,h,T,_,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let v=g,f=M;v<f;v+=3){const m=v,x=v+1,y=v+2;r=eu(this,o,e,i,u,c,h,m,x,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function Bw(n,e,t,i,r,s,o,a){let l;if(e.side===An?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===vs,a),l===null)return null;jl.copy(a),jl.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(jl);return u<t.near||u>t.far?null:{distance:u,point:jl.clone(),object:n}}function eu(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,Kl),n.getVertexPosition(l,Zl),n.getVertexPosition(u,Jl);const c=Bw(n,e,t,i,Kl,Zl,Jl,og);if(c){const h=new U;ri.getBarycoord(og,Kl,Zl,Jl,h),r&&(c.uv=ri.getInterpolatedAttribute(r,a,l,u,h,new ye)),s&&(c.uv1=ri.getInterpolatedAttribute(s,a,l,u,h,new ye)),o&&(c.normal=ri.getInterpolatedAttribute(o,a,l,u,h,new U),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new U,materialIndex:0};ri.getNormal(Kl,Zl,Jl,d.normal),c.face=d,c.barycoord=h}return c}class iy extends gn{constructor(e=null,t=1,i=1,r,s,o,a,l,u=sn,c=sn,h,d){super(null,o,a,l,u,c,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ag extends ki{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const zs=new St,lg=new St,tu=[],ug=new Yr,zw=new St,jo=new ft,ea=new dl;class pl extends ft{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ag(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,zw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zs),ug.copy(e.boundingBox).applyMatrix4(zs),this.boundingBox.union(ug)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zs),ea.copy(e.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(i),e.ray.intersectsSphere(ea)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,zs),lg.multiplyMatrices(i,zs),jo.matrixWorld=lg,jo.raycast(e,tu);for(let o=0,a=tu.length;o<a;o++){const l=tu[o];l.instanceId=s,l.object=this,t.push(l)}tu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ag(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new iy(new Float32Array(r*this.count),r,this.count,Qp,Mi));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Qr=new dl,Hw=new ye(.5,.5),nu=new U;class el{constructor(e=new wr,t=new wr,i=new wr,r=new wr,s=new wr,o=new wr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Si,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],h=s[5],d=s[6],p=s[7],g=s[8],M=s[9],v=s[10],f=s[11],m=s[12],x=s[13],y=s[14],w=s[15];if(r[0].setComponents(u-o,p-c,f-g,w-m).normalize(),r[1].setComponents(u+o,p+c,f+g,w+m).normalize(),r[2].setComponents(u+a,p+h,f+M,w+x).normalize(),r[3].setComponents(u-a,p-h,f-M,w-x).normalize(),i)r[4].setComponents(l,d,v,y).normalize(),r[5].setComponents(u-l,p-d,f-v,w-y).normalize();else if(r[4].setComponents(u-l,p-d,f-v,w-y).normalize(),t===Si)r[5].setComponents(u+l,p+d,f+v,w+y).normalize();else if(t===Qa)r[5].setComponents(l,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(e){Qr.center.set(0,0,0);const t=Hw.distanceTo(e.center);return Qr.radius=.7071067811865476+t,Qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(nu.x=r.normal.x>0?e.max.x:e.min.x,nu.y=r.normal.y>0?e.max.y:e.min.y,nu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const cg=new St;class lm{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];cg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new el),i[r].setFromProjectionMatrix(cg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new el),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new lm().copy(this)}}class ry extends gn{constructor(e=[],t=Ao,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Gw extends gn{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Co extends gn{constructor(e,t,i=Bi,r,s,o,a=sn,l=sn,u,c=Gr,h=1){if(c!==Gr&&c!==Lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class sy extends Co{constructor(e,t=Bi,i=Ao,r,s,o=sn,a=sn,l,u=Gr){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class oy extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class rn extends _n{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(h,2));function g(M,v,f,m,x,y,w,T,_,S,C){const R=y/_,L=w/S,z=y/2,Y=w/2,I=T/2,V=_+1,Q=S+1;let H=0,W=0;const B=new U;for(let q=0;q<Q;q++){const J=q*L-Y;for(let pe=0;pe<V;pe++){const le=pe*R-z;B[M]=le*m,B[v]=J*x,B[f]=I,u.push(B.x,B.y,B.z),B[M]=0,B[v]=0,B[f]=T>0?1:-1,c.push(B.x,B.y,B.z),h.push(pe/_),h.push(1-q/S),H+=1}}for(let q=0;q<S;q++)for(let J=0;J<_;J++){const pe=d+J+V*q,le=d+J+V*(q+1),k=d+(J+1)+V*(q+1),se=d+(J+1)+V*q;l.push(pe,le,se),l.push(le,k,se),W+=6}a.addGroup(p,W,C),p+=W,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Un extends _n{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=t/2,h=Math.PI/2*e,d=t,p=2*h+d,g=i*2+s,M=r+1,v=new U,f=new U;for(let m=0;m<=g;m++){let x=0,y=0,w=0,T=0;if(m<=i){const C=m/i,R=C*Math.PI/2;y=-c-e*Math.cos(R),w=e*Math.sin(R),T=-e*Math.cos(R),x=C*h}else if(m<=i+s){const C=(m-i)/s;y=-c+C*t,w=e,T=0,x=h+C*d}else{const C=(m-i-s)/i,R=C*Math.PI/2;y=c+e*Math.sin(R),w=e*Math.cos(R),T=e*Math.sin(R),x=h+d+C*h}const _=Math.max(0,Math.min(1,x/p));let S=0;m===0?S=.5/r:m===g&&(S=-.5/r);for(let C=0;C<=r;C++){const R=C/r,L=R*Math.PI*2,z=Math.sin(L),Y=Math.cos(L);f.x=-w*Y,f.y=y,f.z=w*z,a.push(f.x,f.y,f.z),v.set(-w*Y,T,w*z),v.normalize(),l.push(v.x,v.y,v.z),u.push(R+S,_)}if(m>0){const C=(m-1)*M;for(let R=0;R<r;R++){const L=C+R,z=C+R+1,Y=m*M+R,I=m*M+R+1;o.push(L,z,Y),o.push(z,I,Y)}}}this.setIndex(o),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Un(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class um extends _n{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new U,c=new ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const p=i+h/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[d]/e+1)/2,c.y=(o[d+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(a,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new um(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class At extends _n{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],d=[],p=[];let g=0;const M=[],v=i/2;let f=0;m(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new yt(h,3)),this.setAttribute("normal",new yt(d,3)),this.setAttribute("uv",new yt(p,2));function m(){const y=new U,w=new U;let T=0;const _=(t-e)/i;for(let S=0;S<=s;S++){const C=[],R=S/s,L=R*(t-e)+e;for(let z=0;z<=r;z++){const Y=z/r,I=Y*l+a,V=Math.sin(I),Q=Math.cos(I);w.x=L*V,w.y=-R*i+v,w.z=L*Q,h.push(w.x,w.y,w.z),y.set(V,_,Q).normalize(),d.push(y.x,y.y,y.z),p.push(Y,1-R),C.push(g++)}M.push(C)}for(let S=0;S<r;S++)for(let C=0;C<s;C++){const R=M[C][S],L=M[C+1][S],z=M[C+1][S+1],Y=M[C][S+1];(e>0||C!==0)&&(c.push(R,L,Y),T+=3),(t>0||C!==s-1)&&(c.push(L,z,Y),T+=3)}u.addGroup(f,T,0),f+=T}function x(y){const w=g,T=new ye,_=new U;let S=0;const C=y===!0?e:t,R=y===!0?1:-1;for(let z=1;z<=r;z++)h.push(0,v*R,0),d.push(0,R,0),p.push(.5,.5),g++;const L=g;for(let z=0;z<=r;z++){const I=z/r*l+a,V=Math.cos(I),Q=Math.sin(I);_.x=C*Q,_.y=v*R,_.z=C*V,h.push(_.x,_.y,_.z),d.push(0,R,0),T.x=V*.5+.5,T.y=Q*.5*R+.5,p.push(T.x,T.y),g++}for(let z=0;z<r;z++){const Y=w+z,I=L+z;y===!0?c.push(I,I+1,Y):c.push(I+1,I,Y),S+=3}u.addGroup(f,S,y===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vc extends At{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Vc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],d=i[r+1]-c,p=(o-c)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ye:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new U,r=[],s=[],o=[],a=new U,l=new St;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new U)}s[0]=new U,o[0]=new U;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),d<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(at(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(at(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class cm extends Gi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ye){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=u-this.aY;l=d*c-p*h+this.aX,u=d*h+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Vw extends cm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function hm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,h){let d=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+h)+(l-a)/h;d*=c,p*=c,r(o,a,d,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const hg=new U,fg=new U,Wh=new hm,Xh=new hm,Yh=new hm;class Ww extends Gi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(fg.subVectors(r[0],r[1]).add(r[0]),u=fg);const h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(hg.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=hg),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(h),p),M=Math.pow(h.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(c),p);M<1e-4&&(M=1),g<1e-4&&(g=M),v<1e-4&&(v=M),Wh.initNonuniformCatmullRom(u.x,h.x,d.x,c.x,g,M,v),Xh.initNonuniformCatmullRom(u.y,h.y,d.y,c.y,g,M,v),Yh.initNonuniformCatmullRom(u.z,h.z,d.z,c.z,g,M,v)}else this.curveType==="catmullrom"&&(Wh.initCatmullRom(u.x,h.x,d.x,c.x,this.tension),Xh.initCatmullRom(u.y,h.y,d.y,c.y,this.tension),Yh.initCatmullRom(u.z,h.z,d.z,c.z,this.tension));return i.set(Wh.calc(l),Xh.calc(l),Yh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function dg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function Xw(n,e){const t=1-n;return t*t*e}function Yw(n,e){return 2*(1-n)*n*e}function qw(n,e){return n*n*e}function Ca(n,e,t,i){return Xw(n,e)+Yw(n,t)+qw(n,i)}function $w(n,e){const t=1-n;return t*t*t*e}function Kw(n,e){const t=1-n;return 3*t*t*n*e}function Zw(n,e){return 3*(1-n)*n*n*e}function Jw(n,e){return n*n*n*e}function Pa(n,e,t,i,r){return $w(n,e)+Kw(n,t)+Zw(n,i)+Jw(n,r)}class ay extends Gi{constructor(e=new ye,t=new ye,i=new ye,r=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ye){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Pa(e,r.x,s.x,o.x,a.x),Pa(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qw extends Gi{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Pa(e,r.x,s.x,o.x,a.x),Pa(e,r.y,s.y,o.y,a.y),Pa(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ly extends Gi{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jw extends Gi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class uy extends Gi{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ca(e,r.x,s.x,o.x),Ca(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class eE extends Gi{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ca(e,r.x,s.x,o.x),Ca(e,r.y,s.y,o.y),Ca(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cy extends Gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(dg(a,l.x,u.x,c.x,h.x),dg(a,l.y,u.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new ye().fromArray(r))}return this}}var Xd=Object.freeze({__proto__:null,ArcCurve:Vw,CatmullRomCurve3:Ww,CubicBezierCurve:ay,CubicBezierCurve3:Qw,EllipseCurve:cm,LineCurve:ly,LineCurve3:jw,QuadraticBezierCurve:uy,QuadraticBezierCurve3:eE,SplineCurve:cy});class tE extends Gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xd[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Xd[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class pg extends tE{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new ly(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new uy(this.currentPoint.clone(),new ye(e,t),new ye(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new ay(this.currentPoint.clone(),new ye(e,t),new ye(i,r),new ye(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new cy(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new cm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class hy extends pg{constructor(e){super(e),this.uuid=cr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new pg().fromJSON(r))}return this}}function nE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=fy(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=aE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,h=l;for(let d=t;d<r;d+=t){const p=n[d],g=n[d+1];p<a&&(a=p),g<l&&(l=g),p>c&&(c=p),g>h&&(h=g)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return tl(s,o,t,a,l,u,0),o}function fy(n,e,t,i,r){let s;if(r===_E(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=mg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=mg(o/i|0,n[o],n[o+1],s);return s&&Po(s,s.next)&&(il(s),s=s.next),s}function xs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Po(t,t.next)||Ft(t.prev,t,t.next)===0)){if(il(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function tl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&fE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?rE(n,i,r,s):iE(n)){e.push(l.i,n.i,u.i),il(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=sE(xs(n),e),tl(n,e,t,i,r,s,2)):o===2&&oE(n,e,t,i,r,s):tl(xs(n),e,t,i,r,s,1);break}}}function iE(n){const e=n.prev,t=n,i=n.next;if(Ft(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),h=Math.min(a,l,u),d=Math.max(r,s,o),p=Math.max(a,l,u);let g=i.next;for(;g!==e;){if(g.x>=c&&g.x<=d&&g.y>=h&&g.y<=p&&da(r,a,s,l,o,u,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function rE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Ft(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,h=s.y,d=o.y,p=Math.min(a,l,u),g=Math.min(c,h,d),M=Math.max(a,l,u),v=Math.max(c,h,d),f=Yd(p,g,e,t,i),m=Yd(M,v,e,t,i);let x=n.prevZ,y=n.nextZ;for(;x&&x.z>=f&&y&&y.z<=m;){if(x.x>=p&&x.x<=M&&x.y>=g&&x.y<=v&&x!==r&&x!==o&&da(a,c,l,h,u,d,x.x,x.y)&&Ft(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=M&&y.y>=g&&y.y<=v&&y!==r&&y!==o&&da(a,c,l,h,u,d,y.x,y.y)&&Ft(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=M&&x.y>=g&&x.y<=v&&x!==r&&x!==o&&da(a,c,l,h,u,d,x.x,x.y)&&Ft(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=m;){if(y.x>=p&&y.x<=M&&y.y>=g&&y.y<=v&&y!==r&&y!==o&&da(a,c,l,h,u,d,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function sE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Po(i,r)&&py(i,t,t.next,r)&&nl(i,r)&&nl(r,i)&&(e.push(i.i,t.i,r.i),il(t),il(t.next),t=n=r),t=t.next}while(t!==n);return xs(t)}function oE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mE(o,a)){let l=my(o,a);o=xs(o,o.next),l=xs(l,l.next),tl(o,e,t,i,r,s,0),tl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function aE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=fy(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(pE(u))}r.sort(lE);for(let s=0;s<r.length;s++)t=uE(r[s],t);return t}function lE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function uE(n,e){const t=cE(n,e);if(!t)return e;const i=my(t,n);return xs(i,i.next),xs(t,t.next)}function cE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Po(n,t))return t;do{if(Po(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&dy(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);nl(t,n)&&(h<c||h===c&&(t.x>o.x||t.x===o.x&&hE(o,t)))&&(o=t,c=h)}t=t.next}while(t!==a);return o}function hE(n,e){return Ft(n.prev,n,e.prev)<0&&Ft(e.next,n,n.next)<0}function fE(n,e,t,i){let r=n;do r.z===0&&(r.z=Yd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,dE(r)}function dE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Yd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function pE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function dy(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function da(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&dy(n,e,t,i,r,s,o,a)}function mE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!gE(n,e)&&(nl(n,e)&&nl(e,n)&&vE(n,e)&&(Ft(n.prev,n,e.prev)||Ft(n,e.prev,e))||Po(n,e)&&Ft(n.prev,n,n.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Po(n,e){return n.x===e.x&&n.y===e.y}function py(n,e,t,i){const r=ru(Ft(n,e,t)),s=ru(Ft(n,e,i)),o=ru(Ft(t,i,n)),a=ru(Ft(t,i,e));return!!(r!==s&&o!==a||r===0&&iu(n,t,e)||s===0&&iu(n,i,e)||o===0&&iu(t,n,i)||a===0&&iu(t,e,i))}function iu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ru(n){return n>0?1:n<0?-1:0}function gE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&py(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function nl(n,e){return Ft(n.prev,n,n.next)<0?Ft(n,e,n.next)>=0&&Ft(n,n.prev,e)>=0:Ft(n,e,n.prev)<0||Ft(n,n.next,e)<0}function vE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function my(n,e){const t=qd(n.i,n.x,n.y),i=qd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function mg(n,e,t,i){const r=qd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function il(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _E(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class xE{static triangulate(e,t,i=2){return nE(e,t,i)}}class so{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return so.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];gg(e),vg(i,e);let o=e.length;t.forEach(gg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,vg(i,t[l]);const a=xE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function gg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function vg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class fm extends _n{constructor(e=new hy([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new yt(r,3)),this.setAttribute("uv",new yt(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const f=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:yE;let x,y=!1,w,T,_,S;if(f){x=f.getSpacedPoints(c),y=!0,d=!1;const ie=f.isCatmullRomCurve3?f.closed:!1;w=f.computeFrenetFrames(c,ie),T=new U,_=new U,S=new U}d||(v=0,p=0,g=0,M=0);const C=a.extractPoints(u);let R=C.shape;const L=C.holes;if(!so.isClockWise(R)){R=R.reverse();for(let ie=0,F=L.length;ie<F;ie++){const ve=L[ie];so.isClockWise(ve)&&(L[ie]=ve.reverse())}}function Y(ie){const ve=10000000000000001e-36;let he=ie[0];for(let xe=1;xe<=ie.length;xe++){const qe=xe%ie.length,ke=ie[qe],Qe=ke.x-he.x,Ze=ke.y-he.y,oe=Qe*Qe+Ze*Ze,P=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(he.x),Math.abs(he.y)),Ye=ve*P*P;if(oe<=Ye){ie.splice(qe,1),xe--;continue}he=ke}}Y(R),L.forEach(Y);const I=L.length,V=R;for(let ie=0;ie<I;ie++){const F=L[ie];R=R.concat(F)}function Q(ie,F,ve){return F||pt("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(F,ve)}const H=R.length;function W(ie,F,ve){let he,xe,qe;const ke=ie.x-F.x,Qe=ie.y-F.y,Ze=ve.x-ie.x,oe=ve.y-ie.y,P=ke*ke+Qe*Qe,Ye=ke*oe-Qe*Ze;if(Math.abs(Ye)>Number.EPSILON){const Be=Math.sqrt(P),je=Math.sqrt(Ze*Ze+oe*oe),de=F.x-Qe/Be,rt=F.y+ke/Be,Ie=ve.x-oe/je,$e=ve.y+Ze/je,b=((Ie-de)*oe-($e-rt)*Ze)/(ke*oe-Qe*Ze);he=de+ke*b-ie.x,xe=rt+Qe*b-ie.y;const E=he*he+xe*xe;if(E<=2)return new ye(he,xe);qe=Math.sqrt(E/2)}else{let Be=!1;ke>Number.EPSILON?Ze>Number.EPSILON&&(Be=!0):ke<-Number.EPSILON?Ze<-Number.EPSILON&&(Be=!0):Math.sign(Qe)===Math.sign(oe)&&(Be=!0),Be?(he=-Qe,xe=ke,qe=Math.sqrt(P)):(he=ke,xe=Qe,qe=Math.sqrt(P/2))}return new ye(he/qe,xe/qe)}const B=[];for(let ie=0,F=V.length,ve=F-1,he=ie+1;ie<F;ie++,ve++,he++)ve===F&&(ve=0),he===F&&(he=0),B[ie]=W(V[ie],V[ve],V[he]);const q=[];let J,pe=B.concat();for(let ie=0,F=I;ie<F;ie++){const ve=L[ie];J=[];for(let he=0,xe=ve.length,qe=xe-1,ke=he+1;he<xe;he++,qe++,ke++)qe===xe&&(qe=0),ke===xe&&(ke=0),J[he]=W(ve[he],ve[qe],ve[ke]);q.push(J),pe=pe.concat(J)}let le;if(v===0)le=so.triangulateShape(V,L);else{const ie=[],F=[];for(let ve=0;ve<v;ve++){const he=ve/v,xe=p*Math.cos(he*Math.PI/2),qe=g*Math.sin(he*Math.PI/2)+M;for(let ke=0,Qe=V.length;ke<Qe;ke++){const Ze=Q(V[ke],B[ke],qe);Ue(Ze.x,Ze.y,-xe),he===0&&ie.push(Ze)}for(let ke=0,Qe=I;ke<Qe;ke++){const Ze=L[ke];J=q[ke];const oe=[];for(let P=0,Ye=Ze.length;P<Ye;P++){const Be=Q(Ze[P],J[P],qe);Ue(Be.x,Be.y,-xe),he===0&&oe.push(Be)}he===0&&F.push(oe)}}le=so.triangulateShape(ie,F)}const k=le.length,se=g+M;for(let ie=0;ie<H;ie++){const F=d?Q(R[ie],pe[ie],se):R[ie];y?(_.copy(w.normals[0]).multiplyScalar(F.x),T.copy(w.binormals[0]).multiplyScalar(F.y),S.copy(x[0]).add(_).add(T),Ue(S.x,S.y,S.z)):Ue(F.x,F.y,0)}for(let ie=1;ie<=c;ie++)for(let F=0;F<H;F++){const ve=d?Q(R[F],pe[F],se):R[F];y?(_.copy(w.normals[ie]).multiplyScalar(ve.x),T.copy(w.binormals[ie]).multiplyScalar(ve.y),S.copy(x[ie]).add(_).add(T),Ue(S.x,S.y,S.z)):Ue(ve.x,ve.y,h/c*ie)}for(let ie=v-1;ie>=0;ie--){const F=ie/v,ve=p*Math.cos(F*Math.PI/2),he=g*Math.sin(F*Math.PI/2)+M;for(let xe=0,qe=V.length;xe<qe;xe++){const ke=Q(V[xe],B[xe],he);Ue(ke.x,ke.y,h+ve)}for(let xe=0,qe=L.length;xe<qe;xe++){const ke=L[xe];J=q[xe];for(let Qe=0,Ze=ke.length;Qe<Ze;Qe++){const oe=Q(ke[Qe],J[Qe],he);y?Ue(oe.x,oe.y+x[c-1].y,x[c-1].x+ve):Ue(oe.x,oe.y,h+ve)}}}me(),ce();function me(){const ie=r.length/3;if(d){let F=0,ve=H*F;for(let he=0;he<k;he++){const xe=le[he];et(xe[2]+ve,xe[1]+ve,xe[0]+ve)}F=c+v*2,ve=H*F;for(let he=0;he<k;he++){const xe=le[he];et(xe[0]+ve,xe[1]+ve,xe[2]+ve)}}else{for(let F=0;F<k;F++){const ve=le[F];et(ve[2],ve[1],ve[0])}for(let F=0;F<k;F++){const ve=le[F];et(ve[0]+H*c,ve[1]+H*c,ve[2]+H*c)}}i.addGroup(ie,r.length/3-ie,0)}function ce(){const ie=r.length/3;let F=0;ge(V,F),F+=V.length;for(let ve=0,he=L.length;ve<he;ve++){const xe=L[ve];ge(xe,F),F+=xe.length}i.addGroup(ie,r.length/3-ie,1)}function ge(ie,F){let ve=ie.length;for(;--ve>=0;){const he=ve;let xe=ve-1;xe<0&&(xe=ie.length-1);for(let qe=0,ke=c+v*2;qe<ke;qe++){const Qe=H*qe,Ze=H*(qe+1),oe=F+he+Qe,P=F+xe+Qe,Ye=F+xe+Ze,Be=F+he+Ze;Te(oe,P,Ye,Be)}}}function Ue(ie,F,ve){l.push(ie),l.push(F),l.push(ve)}function et(ie,F,ve){Oe(ie),Oe(F),Oe(ve);const he=r.length/3,xe=m.generateTopUV(i,r,he-3,he-2,he-1);Ce(xe[0]),Ce(xe[1]),Ce(xe[2])}function Te(ie,F,ve,he){Oe(ie),Oe(F),Oe(he),Oe(F),Oe(ve),Oe(he);const xe=r.length/3,qe=m.generateSideWallUV(i,r,xe-6,xe-3,xe-2,xe-1);Ce(qe[0]),Ce(qe[1]),Ce(qe[3]),Ce(qe[1]),Ce(qe[2]),Ce(qe[3])}function Oe(ie){r.push(l[ie*3+0]),r.push(l[ie*3+1]),r.push(l[ie*3+2])}function Ce(ie){s.push(ie.x),s.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return ME(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Xd[r.type]().fromJSON(r)),new fm(i,e.options)}}const yE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new ye(s,o),new ye(a,l),new ye(u,c)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],h=e[i*3+2],d=e[r*3],p=e[r*3+1],g=e[r*3+2],M=e[s*3],v=e[s*3+1],f=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new ye(o,1-l),new ye(u,1-h),new ye(d,1-g),new ye(M,1-f)]:[new ye(a,1-l),new ye(c,1-h),new ye(p,1-g),new ye(v,1-f)]}};function ME(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class xc extends _n{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=at(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/t,h=new U,d=new ye,p=new U,g=new U,M=new U;let v=0,f=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:v=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,p.x=f*1,p.y=-v,p.z=f*0,M.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:v=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,p.x=f*1,p.y=-v,p.z=f*0,g.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),l.push(p.x,p.y,p.z),M.copy(g)}for(let m=0;m<=t;m++){const x=i+m*c*r,y=Math.sin(x),w=Math.cos(x);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*y,h.y=e[T].y,h.z=e[T].x*w,o.push(h.x,h.y,h.z),d.x=m/t,d.y=T/(e.length-1),a.push(d.x,d.y);const _=l[3*T+0]*y,S=l[3*T+1],C=l[3*T+0]*w;u.push(_,S,C)}}for(let m=0;m<t;m++)for(let x=0;x<e.length-1;x++){const y=x+m*e.length,w=y,T=y+e.length,_=y+e.length+1,S=y+1;s.push(w,T,S),s.push(_,S,T)}this.setIndex(s),this.setAttribute("position",new yt(o,3)),this.setAttribute("uv",new yt(a,2)),this.setAttribute("normal",new yt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xc(e.points,e.segments,e.phiStart,e.phiLength)}}class wi extends _n{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,h=e/a,d=t/l,p=[],g=[],M=[],v=[];for(let f=0;f<c;f++){const m=f*d-o;for(let x=0;x<u;x++){const y=x*h-s;g.push(y,-m,0),M.push(0,0,1),v.push(x/a),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<a;m++){const x=m+u*f,y=m+u*(f+1),w=m+1+u*(f+1),T=m+1+u*f;p.push(x,y,T),p.push(y,w,T)}this.setIndex(p),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(M,3)),this.setAttribute("uv",new yt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wi(e.width,e.height,e.widthSegments,e.heightSegments)}}class _t extends _n{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new U,d=new U,p=[],g=[],M=[],v=[];for(let f=0;f<=i;f++){const m=[],x=f/i,y=o+x*a,w=e*Math.cos(y),T=Math.sqrt(e*e-w*w);let _=0;f===0&&o===0?_=.5/t:f===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const C=S/t,R=r+C*s;h.x=-T*Math.cos(R),h.y=w,h.z=T*Math.sin(R),g.push(h.x,h.y,h.z),d.copy(h).normalize(),M.push(d.x,d.y,d.z),v.push(C+_,1-x),m.push(u++)}c.push(m)}for(let f=0;f<i;f++)for(let m=0;m<t;m++){const x=c[f][m+1],y=c[f][m],w=c[f+1][m],T=c[f+1][m+1];(f!==0||o>0)&&p.push(x,y,T),(f!==i-1||l<Math.PI)&&p.push(y,w,T)}this.setIndex(p),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(M,3)),this.setAttribute("uv",new yt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vo extends _n{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],h=[],d=new U,p=new U,g=new U;for(let M=0;M<=i;M++){const v=o+M/i*a;for(let f=0;f<=r;f++){const m=f/r*s;p.x=(e+t*Math.cos(v))*Math.cos(m),p.y=(e+t*Math.cos(v))*Math.sin(m),p.z=t*Math.sin(v),u.push(p.x,p.y,p.z),d.x=e*Math.cos(m),d.y=e*Math.sin(m),g.subVectors(p,d).normalize(),c.push(g.x,g.y,g.z),h.push(f/r),h.push(M/i)}}for(let M=1;M<=i;M++)for(let v=1;v<=r;v++){const f=(r+1)*M+v-1,m=(r+1)*(M-1)+v-1,x=(r+1)*(M-1)+v,y=(r+1)*M+v;l.push(f,m,y),l.push(m,x,y)}this.setIndex(l),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Lo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(_g(r))r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(_g(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function wn(n){const e={};for(let t=0;t<n.length;t++){const i=Lo(n[t]);for(const r in i)e[r]=i[r]}return e}function _g(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function SE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const wE={clone:Lo,merge:wn};var EE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,TE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ys extends hr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=EE,this.fragmentShader=TE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lo(e.uniforms),this.uniformsGroups=SE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ke().setHex(r.value);break;case"v2":this.uniforms[i].value=new ye().fromArray(r.value);break;case"v3":this.uniforms[i].value=new U().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new St().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class AE extends ys{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class nt extends hr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class RE extends hr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ke(16777215),this.specular=new Ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Hc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xg extends hr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ke(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class vy extends hr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Hc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bE extends hr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=W1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class CE extends hr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Wc extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class _y extends Wc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const qh=new St,yg=new U,Mg=new U;class xy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new el,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;yg.setFromMatrixPosition(e.matrixWorld),t.position.copy(yg),Mg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){qh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(qh,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Qa||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(qh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const su=new U,ou=new Uo,Ci=new U;class yy extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(su,ou,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(su,ou,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(su,ou,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(su,ou,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const xr=new U,Sg=new ye,wg=new ye;class Xn extends yy{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ja*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,t){return this.getViewBounds(e,Sg,wg),t.subVectors(wg,Sg)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ra*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class PE extends xy{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0}}class dm extends Wc{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new PE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class My extends yy{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class LE extends xy{constructor(){super(new My(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yc extends Wc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new LE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Hs=-90,Gs=1;class $d extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Xn(Hs,Gs,e,t);r.layers=this.layers,this.add(r);const s=new Xn(Hs,Gs,e,t);s.layers=this.layers,this.add(s);const o=new Xn(Hs,Gs,e,t);o.layers=this.layers,this.add(o);const a=new Xn(Hs,Gs,e,t);a.layers=this.layers,this.add(a);const l=new Xn(Hs,Gs,e,t);l.layers=this.layers,this.add(l);const u=new Xn(Hs,Gs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Si)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class NE extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Eg(n,e,t,i){const r=IE(i);switch(t){case Gx:return n*e;case Qp:return n*e/r.components*r.byteLength;case jp:return n*e/r.components*r.byteLength;case _s:return n*e*2/r.components*r.byteLength;case em:return n*e*2/r.components*r.byteLength;case Vx:return n*e*3/r.components*r.byteLength;case Di:return n*e*4/r.components*r.byteLength;case tm:return n*e*4/r.components*r.byteLength;case Nu:case Iu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Du:case Uu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gd:case _d:return Math.max(n,16)*Math.max(e,8)/4;case md:case vd:return Math.max(n,8)*Math.max(e,8)/2;case xd:case yd:case Sd:case wd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Md:case hc:case Ed:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Td:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ad:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Rd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case bd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Pd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Nd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Id:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Dd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ud:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Fd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Od:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case kd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Bd:case zd:case Hd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Gd:case Vd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fc:case Wd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function IE(n){switch(n){case Yn:case kx:return{byteLength:1,components:1};case Ja:case Bx:case zi:return{byteLength:2,components:1};case Zp:case Jp:return{byteLength:2,components:4};case Bi:case Kp:case Mi:return{byteLength:4,components:1};case zx:case Hx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qp}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Sy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function DE(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],M=h[p];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,h[d]=M)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const M=h[p];n.bufferSubData(u,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var UE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,FE=`#ifdef USE_ALPHAHASH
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
#endif`,OE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,BE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,HE=`#ifdef USE_AOMAP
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
#endif`,GE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,VE=`#ifdef USE_BATCHING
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
#endif`,WE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,XE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,YE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$E=`#ifdef USE_IRIDESCENCE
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
#endif`,KE=`#ifdef USE_BUMPMAP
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
#endif`,ZE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,JE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,QE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,iT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rT=`#define PI 3.141592653589793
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
} // validated`,sT=`vec3 transformedNormal = objectNormal;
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
#endif`,oT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,aT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cT="gl_FragColor = linearToOutputTexel( gl_FragColor );",hT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fT=`#ifdef USE_ENVMAP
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
#endif`,dT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pT=`#ifdef USE_ENVMAP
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
#endif`,mT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gT=`#ifdef USE_ENVMAP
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
#endif`,vT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_T=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,MT=`#ifdef USE_GRADIENTMAP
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
}`,ST=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ET=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,TT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,AT=`#ifdef USE_ENVMAP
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
#endif`,RT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,CT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,PT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,LT=`PhysicalMaterial material;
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
#endif`,NT=`uniform sampler2D dfgLUT;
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
}`,IT=`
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
#endif`,DT=`#if defined( RE_IndirectDiffuse )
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
#endif`,UT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,FT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,OT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,BT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,HT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,GT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,VT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,WT=`#if defined( USE_POINTS_UV )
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
#endif`,XT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,YT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$T=`#if defined( USE_MORPHCOLORS )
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
#endif`,KT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZT=`#ifdef USE_MORPHTARGETS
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
#endif`,JT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,iA=`#ifdef USE_NORMALMAP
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
#endif`,rA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,aA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_A=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xA=`float getShadowMask() {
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
}`,yA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,MA=`#ifdef USE_SKINNING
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
#endif`,SA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wA=`#ifdef USE_SKINNING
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
#endif`,EA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,TA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,AA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,RA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bA=`#ifdef USE_TRANSMISSION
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
#endif`,CA=`#ifdef USE_TRANSMISSION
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
#endif`,PA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const DA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,UA=`uniform sampler2D t2D;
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
}`,FA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OA=`uniform float backgroundBlurriness;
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
}`,kA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zA=`#include <common>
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
}`,HA=`#if DEPTH_PACKING == 3200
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
}`,GA=`#define DISTANCE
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
}`,VA=`#define DISTANCE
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
}`,WA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,XA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YA=`uniform float scale;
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
}`,qA=`uniform vec3 diffuse;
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
}`,$A=`#include <common>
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
}`,KA=`uniform vec3 diffuse;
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
}`,ZA=`#define LAMBERT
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
}`,JA=`#define LAMBERT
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
}`,QA=`#define MATCAP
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
}`,jA=`#define MATCAP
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
}`,e2=`#define NORMAL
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
}`,t2=`#define NORMAL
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
}`,n2=`#define PHONG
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
}`,i2=`#define PHONG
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
}`,r2=`#define STANDARD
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
}`,s2=`#define STANDARD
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
}`,o2=`#define TOON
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
}`,a2=`#define TOON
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
}`,l2=`uniform float size;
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
}`,u2=`uniform vec3 diffuse;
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
}`,c2=`#include <common>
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
}`,h2=`uniform vec3 color;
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
}`,f2=`uniform float rotation;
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
}`,d2=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:UE,alphahash_pars_fragment:FE,alphamap_fragment:OE,alphamap_pars_fragment:kE,alphatest_fragment:BE,alphatest_pars_fragment:zE,aomap_fragment:HE,aomap_pars_fragment:GE,batching_pars_vertex:VE,batching_vertex:WE,begin_vertex:XE,beginnormal_vertex:YE,bsdfs:qE,iridescence_fragment:$E,bumpmap_pars_fragment:KE,clipping_planes_fragment:ZE,clipping_planes_pars_fragment:JE,clipping_planes_pars_vertex:QE,clipping_planes_vertex:jE,color_fragment:eT,color_pars_fragment:tT,color_pars_vertex:nT,color_vertex:iT,common:rT,defaultnormal_vertex:sT,displacementmap_pars_vertex:oT,displacementmap_vertex:aT,emissivemap_fragment:lT,emissivemap_pars_fragment:uT,colorspace_fragment:cT,colorspace_pars_fragment:hT,envmap_fragment:fT,envmap_common_pars_fragment:dT,envmap_pars_fragment:pT,envmap_pars_vertex:mT,envmap_physical_pars_fragment:AT,envmap_vertex:gT,fog_vertex:vT,fog_pars_vertex:_T,fog_fragment:xT,fog_pars_fragment:yT,gradientmap_pars_fragment:MT,lightmap_pars_fragment:ST,lights_lambert_fragment:wT,lights_lambert_pars_fragment:ET,lights_pars_begin:TT,lights_toon_fragment:RT,lights_toon_pars_fragment:bT,lights_phong_fragment:CT,lights_phong_pars_fragment:PT,lights_physical_fragment:LT,lights_physical_pars_fragment:NT,lights_fragment_begin:IT,lights_fragment_maps:DT,lights_fragment_end:UT,lightprobes_pars_fragment:FT,logdepthbuf_fragment:OT,logdepthbuf_pars_fragment:kT,logdepthbuf_pars_vertex:BT,logdepthbuf_vertex:zT,map_fragment:HT,map_pars_fragment:GT,map_particle_fragment:VT,map_particle_pars_fragment:WT,metalnessmap_fragment:XT,metalnessmap_pars_fragment:YT,morphinstance_vertex:qT,morphcolor_vertex:$T,morphnormal_vertex:KT,morphtarget_pars_vertex:ZT,morphtarget_vertex:JT,normal_fragment_begin:QT,normal_fragment_maps:jT,normal_pars_fragment:eA,normal_pars_vertex:tA,normal_vertex:nA,normalmap_pars_fragment:iA,clearcoat_normal_fragment_begin:rA,clearcoat_normal_fragment_maps:sA,clearcoat_pars_fragment:oA,iridescence_pars_fragment:aA,opaque_fragment:lA,packing:uA,premultiplied_alpha_fragment:cA,project_vertex:hA,dithering_fragment:fA,dithering_pars_fragment:dA,roughnessmap_fragment:pA,roughnessmap_pars_fragment:mA,shadowmap_pars_fragment:gA,shadowmap_pars_vertex:vA,shadowmap_vertex:_A,shadowmask_pars_fragment:xA,skinbase_vertex:yA,skinning_pars_vertex:MA,skinning_vertex:SA,skinnormal_vertex:wA,specularmap_fragment:EA,specularmap_pars_fragment:TA,tonemapping_fragment:AA,tonemapping_pars_fragment:RA,transmission_fragment:bA,transmission_pars_fragment:CA,uv_pars_fragment:PA,uv_pars_vertex:LA,uv_vertex:NA,worldpos_vertex:IA,background_vert:DA,background_frag:UA,backgroundCube_vert:FA,backgroundCube_frag:OA,cube_vert:kA,cube_frag:BA,depth_vert:zA,depth_frag:HA,distance_vert:GA,distance_frag:VA,equirect_vert:WA,equirect_frag:XA,linedashed_vert:YA,linedashed_frag:qA,meshbasic_vert:$A,meshbasic_frag:KA,meshlambert_vert:ZA,meshlambert_frag:JA,meshmatcap_vert:QA,meshmatcap_frag:jA,meshnormal_vert:e2,meshnormal_frag:t2,meshphong_vert:n2,meshphong_frag:i2,meshphysical_vert:r2,meshphysical_frag:s2,meshtoon_vert:o2,meshtoon_frag:a2,points_vert:l2,points_frag:u2,shadow_vert:c2,shadow_frag:h2,sprite_vert:f2,sprite_frag:d2},De={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Ni={basic:{uniforms:wn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:wn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:wn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:wn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:wn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:wn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:wn([De.points,De.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:wn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:wn([De.common,De.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:wn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:wn([De.sprite,De.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:wn([De.common,De.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:wn([De.lights,De.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Ni.physical={uniforms:wn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const au={r:0,b:0,g:0},p2=new St,wy=new tt;wy.set(-1,0,0,0,1,0,0,0,1);function m2(n,e,t,i,r,s){const o=new Ke(0);let a=r===!0?0:1,l,u,c=null,h=0,d=null;function p(m){let x=m.isScene===!0?m.background:null;if(x&&x.isTexture){const y=m.backgroundBlurriness>0;x=e.get(x,y)}return x}function g(m){let x=!1;const y=p(m);y===null?v(o,a):y&&y.isColor&&(v(y,1),x=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(m,x){const y=p(x);y&&y.isCubeTexture?(u===void 0&&(u=new ft(new rn(1,1,1),new ys({name:"BackgroundCubeMaterial",uniforms:Lo(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(p2.makeRotationFromEuler(x.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(wy),u.material.toneMapped=ht.getTransfer(y.colorSpace)!==vt,(c!==y||h!==y.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=y,h=y.version,d=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ft(new wi(2,2),new ys({name:"BackgroundMaterial",uniforms:Lo(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ht.getTransfer(y.colorSpace)!==vt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||h!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,c=y,h=y.version,d=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function v(m,x){m.getRGB(au,gy(n)),t.buffers.color.setClear(au.r,au.g,au.b,x,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,x=1){o.set(m),a=x,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,v(o,a)},render:g,addToRenderList:M,dispose:f}}function g2(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(L,z,Y,I,V){let Q=!1;const H=h(L,I,Y,z);s!==H&&(s=H,u(s.object)),Q=p(L,I,Y,V),Q&&g(L,I,Y,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,y(L,z,Y,I),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function u(L){return n.bindVertexArray(L)}function c(L){return n.deleteVertexArray(L)}function h(L,z,Y,I){const V=I.wireframe===!0;let Q=i[z.id];Q===void 0&&(Q={},i[z.id]=Q);const H=L.isInstancedMesh===!0?L.id:0;let W=Q[H];W===void 0&&(W={},Q[H]=W);let B=W[Y.id];B===void 0&&(B={},W[Y.id]=B);let q=B[V];return q===void 0&&(q=d(l()),B[V]=q),q}function d(L){const z=[],Y=[],I=[];for(let V=0;V<t;V++)z[V]=0,Y[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:Y,attributeDivisors:I,object:L,attributes:{},index:null}}function p(L,z,Y,I){const V=s.attributes,Q=z.attributes;let H=0;const W=Y.getAttributes();for(const B in W)if(W[B].location>=0){const J=V[B];let pe=Q[B];if(pe===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(pe=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(pe=L.instanceColor)),J===void 0||J.attribute!==pe||pe&&J.data!==pe.data)return!0;H++}return s.attributesNum!==H||s.index!==I}function g(L,z,Y,I){const V={},Q=z.attributes;let H=0;const W=Y.getAttributes();for(const B in W)if(W[B].location>=0){let J=Q[B];J===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(J=L.instanceColor));const pe={};pe.attribute=J,J&&J.data&&(pe.data=J.data),V[B]=pe,H++}s.attributes=V,s.attributesNum=H,s.index=I}function M(){const L=s.newAttributes;for(let z=0,Y=L.length;z<Y;z++)L[z]=0}function v(L){f(L,0)}function f(L,z){const Y=s.newAttributes,I=s.enabledAttributes,V=s.attributeDivisors;Y[L]=1,I[L]===0&&(n.enableVertexAttribArray(L),I[L]=1),V[L]!==z&&(n.vertexAttribDivisor(L,z),V[L]=z)}function m(){const L=s.newAttributes,z=s.enabledAttributes;for(let Y=0,I=z.length;Y<I;Y++)z[Y]!==L[Y]&&(n.disableVertexAttribArray(Y),z[Y]=0)}function x(L,z,Y,I,V,Q,H){H===!0?n.vertexAttribIPointer(L,z,Y,V,Q):n.vertexAttribPointer(L,z,Y,I,V,Q)}function y(L,z,Y,I){M();const V=I.attributes,Q=Y.getAttributes(),H=z.defaultAttributeValues;for(const W in Q){const B=Q[W];if(B.location>=0){let q=V[W];if(q===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){const J=q.normalized,pe=q.itemSize,le=e.get(q);if(le===void 0)continue;const k=le.buffer,se=le.type,me=le.bytesPerElement,ce=se===n.INT||se===n.UNSIGNED_INT||q.gpuType===Kp;if(q.isInterleavedBufferAttribute){const ge=q.data,Ue=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,et=q.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Te=0;Te<B.locationSize;Te++)f(B.location+Te,ge.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Te=0;Te<B.locationSize;Te++)v(B.location+Te);n.bindBuffer(n.ARRAY_BUFFER,k);for(let Te=0;Te<B.locationSize;Te++)x(B.location+Te,pe/B.locationSize,se,J,Ue*me,(et+pe/B.locationSize*Te)*me,ce)}else{if(q.isInstancedBufferAttribute){for(let ge=0;ge<B.locationSize;ge++)f(B.location+ge,q.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ge=0;ge<B.locationSize;ge++)v(B.location+ge);n.bindBuffer(n.ARRAY_BUFFER,k);for(let ge=0;ge<B.locationSize;ge++)x(B.location+ge,pe/B.locationSize,se,J,pe*me,pe/B.locationSize*ge*me,ce)}}else if(H!==void 0){const J=H[W];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(B.location,J);break;case 3:n.vertexAttrib3fv(B.location,J);break;case 4:n.vertexAttrib4fv(B.location,J);break;default:n.vertexAttrib1fv(B.location,J)}}}}m()}function w(){C();for(const L in i){const z=i[L];for(const Y in z){const I=z[Y];for(const V in I){const Q=I[V];for(const H in Q)c(Q[H].object),delete Q[H];delete I[V]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;const z=i[L.id];for(const Y in z){const I=z[Y];for(const V in I){const Q=I[V];for(const H in Q)c(Q[H].object),delete Q[H];delete I[V]}}delete i[L.id]}function _(L){for(const z in i){const Y=i[z];for(const I in Y){const V=Y[I];if(V[L.id]===void 0)continue;const Q=V[L.id];for(const H in Q)c(Q[H].object),delete Q[H];delete V[L.id]}}}function S(L){for(const z in i){const Y=i[z],I=L.isInstancedMesh===!0?L.id:0,V=Y[I];if(V!==void 0){for(const Q in V){const H=V[Q];for(const W in H)c(H[W].object),delete H[W];delete V[Q]}delete Y[I],Object.keys(Y).length===0&&delete i[z]}}}function C(){R(),o=!0,s!==r&&(s=r,u(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:v,disableUnusedAttributes:m}}function v2(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let p=0;p<c;p++)d+=u[p];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function _2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Di&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const S=_===zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Yn&&_!==Mi&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(Je("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:m,maxVaryings:x,maxFragmentUniforms:y,maxSamples:w,samples:T}}function x2(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new wr,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,M=h.clipIntersection,v=h.clipShadows,f=n.get(h);if(!r||g===null||g.length===0||s&&!v)s?c(null):u();else{const m=s?0:i,x=m*4;let y=f.clippingState||null;l.value=y,y=c(g,d,x,p);for(let w=0;w!==x;++w)y[w]=t[w];f.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,d,p,g){const M=h!==null?h.length:0;let v=null;if(M!==0){if(v=l.value,g!==!0||v===null){const f=p+M*4,m=d.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<f)&&(v=new Float32Array(f));for(let x=0,y=p;x!==M;++x,y+=4)o.copy(h[x]).applyMatrix4(m,a),o.normal.toArray(v,y),v[y+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}class pm extends Oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ry(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rn(5,5,5),s=new ys({name:"CubemapFromEquirect",uniforms:Lo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:mo});s.uniforms.tEquirect.value=t;const o=new ft(r,s),a=t.minFilter;return t.minFilter===Pr&&(t.minFilter=Dn),new $d(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Tg=256,y2=3,M2=20,Ey=256,Ty=16,S2=3,w2=new U,E2=new Ke;class rl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $d(1,10,null),this._boxMesh=new ft(new rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=w2}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(E2));const v=new $d(i,r,c);return v.position.copy(a),v.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,e.background=M,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Tg,Kx(e))}_fromTexture(e,t){e.mapping===Ao||e.mapping===Za?this._setSize(e.image.length===0?Tg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Ag(e,!1,!1),i=Math.log2(e)-y2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ag(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ao||e.mapping===Za?(this._cubemapMaterial===null&&(this._cubemapMaterial=bg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=T2(),this._integrationMaterial=A2());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Ty);for(let o=0;o<=i;o++){const a=rl.lodToRoughness(o,i);if(o>i-S2)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Ey*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=R2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Ag(n,e,t){return new pm(n,{minFilter:Pr,generateMipmaps:e,type:zi,colorSpace:dc,depthBuffer:t})}function ml(n,e,t){return new ys({name:n,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:An,blending:mo,depthTest:!1,depthWrite:!1})}function T2(){return ml("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ey}u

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
	`)}function A2(){return ml("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ty}},`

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
	`)}function R2(){return ml("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M2}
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
	`)}function Rg(){return ml("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bg(){return ml("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function b2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?o(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===xh||p===yh)if(e.has(d)){const g=e.get(d).texture;return a(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const M=new pm(g.height);return M.fromEquirectangularTexture(n,d),e.set(d,M),d.addEventListener("dispose",u),a(M.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,g=p===xh||p===yh,M=p===Ao||p===Za;if(g||M){let v=t.get(d);const f=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new rl(n)),v=g?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),v.texture;if(v!==void 0)return v.texture;{const m=d.image;return g&&m&&m.height>0||M&&m&&l(m)?(i===null&&(i=new rl(n)),v=g?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),d.addEventListener("dispose",c),v.texture):null}}}return d}function a(d,p){return p===xh?d.mapping=Ao:p===yh&&(d.mapping=Za),d}function l(d){let p=0;const g=6;for(let M=0;M<g;M++)d[M]!==void 0&&p++;return p===g}function u(d){const p=d.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function c(d){const p=d.target;p.removeEventListener("dispose",c);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function C2(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Fu("WebGLRenderer: "+i+" extension not supported."),r}}}function P2(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const M=s.get(g);M&&(e.remove(M),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function c(g){const M=g.attributes;for(const v in M)e.update(M[v],n.ARRAY_BUFFER)}function h(g){const M=g.index,v=g.attributes.position;let f=0;if(v===void 0)return;const m=M!==null?M.array.length:v.array.length/3-1,x=v.count>=65535?ey:jx,y=new x(Math.ceil(m/3)*6,1),w=y.array;if(M!==null){const _=M.array;f=M.version;for(let S=0,C=0;S<m;S+=3){const R=_[S+0],L=_[S+1],z=_[S+2];w[C++]=R,w[C++]=L,w[C++]=L,w[C++]=z,w[C++]=z,w[C++]=R}}else{f=v.version;for(let _=0,S=0;_<m;_+=3){const C=_+0,R=_+1,L=_+2;w[S++]=C,w[S++]=R,w[S++]=R,w[S++]=L,w[S++]=L,w[S++]=C}}y.version=f;const T=s.get(g);T&&e.remove(T),s.set(g,y)}function d(g){const M=s.get(g);if(M){const v=g.index;v!==null&&M.version<v.version&&h(g)}else h(g);return s.get(g)}function p(){for(const g in r){const M=r[g].deref();M!==void 0&&l(M)}}return{get:u,update:c,getWireframeAttribute:d,dispose:p}}function L2(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,s,h*o),t.update(d,i,1)}function u(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,s,h*o,p),t.update(d,i,p))}function c(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,p);let M=0;for(let v=0;v<p;v++)M+=d[v];t.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function N2(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:pt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function I2(n,e,t){const i=new WeakMap,r=new Ut;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let R=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var p=R;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),M===!0&&(y=2),v===!0&&(y=3);let w=a.attributes.position.count*y,T=1;w>e.maxTextureSize&&(T=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const _=new Float32Array(w*T*4*h),S=new Zx(_,w,T,h);S.type=Mi,S.needsUpdate=!0;const C=y*4;for(let L=0;L<h;L++){const z=f[L],Y=m[L],I=x[L],V=w*T*4*L;for(let Q=0;Q<z.count;Q++){const H=Q*C;g===!0&&(r.fromBufferAttribute(z,Q),_[V+H+0]=r.x,_[V+H+1]=r.y,_[V+H+2]=r.z,_[V+H+3]=0),M===!0&&(r.fromBufferAttribute(Y,Q),_[V+H+4]=r.x,_[V+H+5]=r.y,_[V+H+6]=r.z,_[V+H+7]=0),v===!0&&(r.fromBufferAttribute(I,Q),_[V+H+8]=r.x,_[V+H+9]=r.y,_[V+H+10]=r.z,_[V+H+11]=I.itemSize===4?r.w:1)}}d={count:h,texture:S,size:new ye(w,T)},i.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let v=0;v<u.length;v++)g+=u[v];const M=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function D2(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,h=u.geometry,d=e.get(u,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const U2={[Lx]:"LINEAR_TONE_MAPPING",[Nx]:"REINHARD_TONE_MAPPING",[Ix]:"CINEON_TONE_MAPPING",[$p]:"ACES_FILMIC_TONE_MAPPING",[Ux]:"AGX_TONE_MAPPING",[Fx]:"NEUTRAL_TONE_MAPPING",[Dx]:"CUSTOM_TONE_MAPPING"};function F2(n,e,t,i,r,s){const o=new Oi(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new _n;c.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new yt([0,2,0,0,2,0],2));const h=new AE({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ft(c,h),p=new My(-1,1,1,-1,0,1);let g=null,M=null,v=!1,f,m=null,x=[],y=!1;this.setSize=function(w,T){o.setSize(w,T),a!==null&&a.setSize(w,T),l!==null&&l.setSize(w,T);for(let _=0;_<x.length;_++){const S=x[_];S.setSize&&S.setSize(w,T)}},this.setEffects=function(w){x=w,y=x.length>0&&x[0].isRenderPass===!0;const T=o.width,_=o.height;x.length>0&&a===null&&(a=new Oi(T,_,{type:zi,depthBuffer:!1,stencilBuffer:!1}),l=new Oi(T,_,{type:zi,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&x.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&u===null&&(u=new Co(T,_),s===!0&&(u.format=Lr,u.type=Ro)),o.dispose(),o.depthTexture=S?u:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<x.length;C++){const R=x[C];R.setSize&&R.setSize(T,_),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(w,T){if(v||w.toneMapping===ir&&x.length===0)return!1;if(m=T,T!==null){const _=T.width,S=T.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return y===!1&&w.setRenderTarget(o),f=w.toneMapping,w.toneMapping=ir,!0},this.hasRenderPass=function(){return y},this.end=function(w,T){w.toneMapping=f,v=!0;let _=o,S=a;for(let C=0;C<x.length;C++){const R=x[C];R.enabled!==!1&&(R.render(w,S,_,T),R.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(g!==w.outputColorSpace||M!==w.toneMapping){g=w.outputColorSpace,M=w.toneMapping,h.defines={},ht.getTransfer(g)===vt&&(h.defines.SRGB_TRANSFER="");const C=U2[M];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(m),w.render(d,p),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const Ay=new gn,Ry=new Co(1,1),by=new sy(1),Cy=new Zx,Py=new Sw,Ly=new ry,Cg=[],Pg=[],Lg=new Float32Array(16),Ng=new Float32Array(9),Ig=new Float32Array(4);function Fo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Cg[r];if(s===void 0&&(s=new Float32Array(r),Cg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xc(n,e){let t=Pg[e];t===void 0&&(t=new Int32Array(e),Pg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function O2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function k2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function B2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function z2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function H2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,i))return;Ig.set(i),n.uniformMatrix2fv(this.addr,!1,Ig),Zt(t,i)}}function G2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,i))return;Ng.set(i),n.uniformMatrix3fv(this.addr,!1,Ng),Zt(t,i)}}function V2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,i))return;Lg.set(i),n.uniformMatrix4fv(this.addr,!1,Lg),Zt(t,i)}}function W2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function X2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function Y2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function q2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function $2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function K2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function Z2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function J2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function Yc(n){return n.version===0&&(n.compareFunction=Yx,n.needsUpdate=!0),n}function Q2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Yc(Ry):s=Ay,t.setTexture2D(e||s,r)}function j2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Py,r)}function eR(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Yc(by):s=Ly,t.setTextureCube(e||s,r)}function tR(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Cy,r)}function nR(n){switch(n){case 5126:return O2;case 35664:return k2;case 35665:return B2;case 35666:return z2;case 35674:return H2;case 35675:return G2;case 35676:return V2;case 5124:case 35670:return W2;case 35667:case 35671:return X2;case 35668:case 35672:return Y2;case 35669:case 35673:return q2;case 5125:return $2;case 36294:return K2;case 36295:return Z2;case 36296:return J2;case 35678:case 36198:case 36298:case 36306:case 35682:return Q2;case 35679:case 36299:case 36307:return j2;case 35680:case 36300:case 36308:case 36293:return eR;case 36289:case 36303:case 36311:case 36292:return tR}}function iR(n,e){n.uniform1fv(this.addr,e)}function rR(n,e){const t=Fo(e,this.size,2);n.uniform2fv(this.addr,t)}function sR(n,e){const t=Fo(e,this.size,3);n.uniform3fv(this.addr,t)}function oR(n,e){const t=Fo(e,this.size,4);n.uniform4fv(this.addr,t)}function aR(n,e){const t=Fo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function lR(n,e){const t=Fo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function uR(n,e){const t=Fo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function cR(n,e){n.uniform1iv(this.addr,e)}function hR(n,e){n.uniform2iv(this.addr,e)}function fR(n,e){n.uniform3iv(this.addr,e)}function dR(n,e){n.uniform4iv(this.addr,e)}function pR(n,e){n.uniform1uiv(this.addr,e)}function mR(n,e){n.uniform2uiv(this.addr,e)}function gR(n,e){n.uniform3uiv(this.addr,e)}function vR(n,e){n.uniform4uiv(this.addr,e)}function _R(n,e,t){const i=this.cache,r=e.length,s=Xc(t,r);Kt(i,s)||(n.uniform1iv(this.addr,s),Zt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Yc(Ry):o=Ay;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function xR(n,e,t){const i=this.cache,r=e.length,s=Xc(t,r);Kt(i,s)||(n.uniform1iv(this.addr,s),Zt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Py,s[o])}function yR(n,e,t){const i=this.cache,r=e.length,s=Xc(t,r);Kt(i,s)||(n.uniform1iv(this.addr,s),Zt(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Yc(by):o=Ly;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function MR(n,e,t){const i=this.cache,r=e.length,s=Xc(t,r);Kt(i,s)||(n.uniform1iv(this.addr,s),Zt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Cy,s[o])}function SR(n){switch(n){case 5126:return iR;case 35664:return rR;case 35665:return sR;case 35666:return oR;case 35674:return aR;case 35675:return lR;case 35676:return uR;case 5124:case 35670:return cR;case 35667:case 35671:return hR;case 35668:case 35672:return fR;case 35669:case 35673:return dR;case 5125:return pR;case 36294:return mR;case 36295:return gR;case 36296:return vR;case 35678:case 36198:case 36298:case 36306:case 35682:return _R;case 35679:case 36299:case 36307:return xR;case 35680:case 36300:case 36308:case 36293:return yR;case 36289:case 36303:case 36311:case 36292:return MR}}class wR{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=nR(t.type)}}class ER{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=SR(t.type)}}class TR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const $h=/(\w+)(\])?(\[|\.)?/g;function Dg(n,e){n.seq.push(e),n.map[e.id]=e}function AR(n,e,t){const i=n.name,r=i.length;for($h.lastIndex=0;;){const s=$h.exec(i),o=$h.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Dg(t,u===void 0?new wR(a,n,e):new ER(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new TR(a),Dg(t,h)),t=h}}}class ku{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);AR(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Ug(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const RR=37297;let bR=0;function CR(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Fg=new tt;function PR(n){ht._getMatrix(Fg,ht.workingColorSpace,n);const e=`mat3( ${Fg.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case pc:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Og(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+CR(n.getShaderSource(e),a)}else return s}function LR(n,e){const t=PR(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const NR={[Lx]:"Linear",[Nx]:"Reinhard",[Ix]:"Cineon",[$p]:"ACESFilmic",[Ux]:"AgX",[Fx]:"Neutral",[Dx]:"Custom"};function IR(n,e){const t=NR[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const lu=new U;function DR(){ht.getLuminanceCoefficients(lu);const n=lu.x.toFixed(4),e=lu.y.toFixed(4),t=lu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function UR(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function FR(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function OR(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function pa(n){return n!==""}function kg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Bg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const kR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kd(n){return n.replace(kR,BR)}function BR(n,e){const t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Kd(t)}const zR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zg(n){return n.replace(zR,HR)}function HR(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Hg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const GR={[Lu]:"SHADOWMAP_TYPE_PCF",[fa]:"SHADOWMAP_TYPE_VSM"};function VR(n){return GR[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const WR={[Za]:"ENVMAP_MODE_REFRACTION"};function XR(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":WR[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const YR={[Hc]:"ENVMAP_BLENDING_MULTIPLY",[H1]:"ENVMAP_BLENDING_MIX",[G1]:"ENVMAP_BLENDING_ADD"};function qR(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":YR[n.combine]||"ENVMAP_BLENDING_NONE"}function $R(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=VR(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=XR(t),h=qR(t),d=UR(t),p=FR(s),g=r.createProgram();let M,v,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(pa).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(pa).join(`
`),v.length>0&&(v+=`
`)):(M=[Hg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),v=[Hg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ir?"#define TONE_MAPPING":"",t.toneMapping!==ir?ot.tonemapping_pars_fragment:"",t.toneMapping!==ir?IR("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,LR("linearToOutputTexel",t.outputColorSpace),DR(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pa).join(`
`)),o=Kd(o),o=kg(o,t),o=Bg(o,t),a=Kd(a),a=kg(a,t),a=Bg(a,t),o=zg(o),a=zg(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",t.glslVersion===H0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===H0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const m=f+M+o,x=f+v+a,y=Ug(r,r.VERTEX_SHADER,m),w=Ug(r,r.FRAGMENT_SHADER,x);r.attachShader(g,y),r.attachShader(g,w),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function T(R){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(g)||"",z=r.getShaderInfoLog(y)||"",Y=r.getShaderInfoLog(w)||"",I=L.trim(),V=z.trim(),Q=Y.trim();let H=!0,W=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,y,w);else{const B=Og(r,y,"vertex"),q=Og(r,w,"fragment");pt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+B+`
`+q)}else I!==""?Je("WebGLProgram: Program Info Log:",I):(V===""||Q==="")&&(W=!1);W&&(R.diagnostics={runnable:H,programLog:I,vertexShader:{log:V,prefix:M},fragmentShader:{log:Q,prefix:v}})}r.deleteShader(y),r.deleteShader(w),_=new ku(r,g),S=OR(r,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(g,RR)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bR++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=w,this}let KR=0;class ZR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new JR(e),t.set(e,i)),i}}class JR{constructor(e){this.id=KR++,this.code=e,this.usedTimes=0}}function QR(n){return n===_s||n===hc||n===fc}function jR(n,e,t,i,r,s){const o=new Jx,a=new ZR,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,C,R,L,z){const Y=R.fog,I=L.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,Q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||V,Q),W=d[_.type];let B=i.precision;_.precision!==null&&(B=i.getMaxPrecision(_.precision),B!==_.precision&&Je("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead."));const q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,J=q!==void 0?q.length:0;let pe=0;I.morphAttributes.position!==void 0&&(pe=1),I.morphAttributes.normal!==void 0&&(pe=2),I.morphAttributes.color!==void 0&&(pe=3);let le,k,se,me;if(W){const we=Ni[W];le=we.vertexShader,k=we.fragmentShader}else{le=_.vertexShader,k=_.fragmentShader;const we=a.getVertexShaderStage(_),st=a.getFragmentShaderStage(_);a.update(_,we,st),se=we.id,me=st.id}const ce=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Ue=L.isInstancedMesh===!0,et=L.isBatchedMesh===!0,Te=!!_.map,Oe=!!_.matcap,Ce=!!H,ie=Ce&&H.isPMREMTexture===!0,F=!!_.aoMap,ve=!!_.lightMap,he=!!_.bumpMap&&_.wireframe===!1,xe=!!_.normalMap,qe=!!_.displacementMap,ke=!!_.emissiveMap,Qe=!!_.metalnessMap,Ze=!!_.roughnessMap,oe=_.anisotropy>0,P=_.clearcoat>0,Ye=_.diffuseRoughness>0,Be=_.dispersion>0,je=_.retroreflectivity>0,de=_.iridescence>0,rt=_.sheen>0,Ie=_.transmission>0,$e=oe&&!!_.anisotropyMap,b=P&&!!_.clearcoatMap,E=P&&!!_.clearcoatNormalMap,X=P&&!!_.clearcoatRoughnessMap,fe=Ye&&!!_.diffuseRoughnessMap,ae=de&&!!_.iridescenceMap,Ae=de&&!!_.iridescenceThicknessMap,Re=rt&&!!_.sheenColorMap,te=rt&&!!_.sheenRoughnessMap,re=!!_.specularMap,Se=!!_.specularColorMap,N=!!_.specularIntensityMap,ne=Ie&&!!_.transmissionMap,ee=Ie&&!!_.thicknessMap,be=!!_.gradientMap,Ee=!!_.alphaMap,D=_.alphaTest>0,Z=!!_.alphaHash,ue=!!_.extensions;let G=ir;_.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(G=n.toneMapping);const _e=ie?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,He={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:le,fragmentShader:k,defines:_.defines,customVertexShaderID:se,customFragmentShaderID:me,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:et,batchingColor:et&&L._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&L.instanceColor!==null,instancingMorph:Ue&&L.morphTexture!==null,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Te,matcap:Oe,envMap:Ce,envMapMode:Ce&&H.mapping,envMapPMREM:ie,envMapMaxLod:ie?_e.length-1:null,envMapSize:ie?_e[0].width:null,aoMap:F,lightMap:ve,bumpMap:he,normalMap:xe,displacementMap:qe,emissiveMap:ke,normalMapObjectSpace:xe&&_.normalMapType===X1,normalMapTangentSpace:xe&&_.normalMapType===bo,packedNormalMap:xe&&_.normalMapType===bo&&QR(_.normalMap.format),metalnessMap:Qe,roughnessMap:Ze,anisotropy:oe,anisotropyMap:$e,clearcoat:P,clearcoatMap:b,clearcoatNormalMap:E,clearcoatRoughnessMap:X,diffuseRoughness:Ye,diffuseRoughnessMap:fe,dispersion:Be,retroreflection:je,iridescence:de,iridescenceMap:ae,iridescenceThicknessMap:Ae,sheen:rt,sheenColorMap:Re,sheenRoughnessMap:te,specularMap:re,specularColorMap:Se,specularIntensityMap:N,transmission:Ie,transmissionMap:ne,thicknessMap:ee,gradientMap:be,opaque:_.transparent===!1&&_.blending===Aa&&_.alphaToCoverage===!1,alphaMap:Ee,alphaTest:D,alphaHash:Z,combine:_.combine,mapUv:Te&&p(_.map.channel),aoMapUv:F&&p(_.aoMap.channel),lightMapUv:ve&&p(_.lightMap.channel),bumpMapUv:he&&p(_.bumpMap.channel),normalMapUv:xe&&p(_.normalMap.channel),displacementMapUv:qe&&p(_.displacementMap.channel),emissiveMapUv:ke&&p(_.emissiveMap.channel),metalnessMapUv:Qe&&p(_.metalnessMap.channel),roughnessMapUv:Ze&&p(_.roughnessMap.channel),anisotropyMapUv:$e&&p(_.anisotropyMap.channel),clearcoatMapUv:b&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:te&&p(_.sheenRoughnessMap.channel),specularMapUv:re&&p(_.specularMap.channel),specularColorMapUv:Se&&p(_.specularColorMap.channel),specularIntensityMapUv:N&&p(_.specularIntensityMap.channel),transmissionMapUv:ne&&p(_.transmissionMap.channel),thicknessMapUv:ee&&p(_.thicknessMap.channel),alphaMapUv:Ee&&p(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(xe||oe),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Te||Ee),fog:!!Y,useFog:_.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&xe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ge,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:pe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:z.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:G,decodeVideoTexture:Te&&_.map.isVideoTexture===!0&&ht.getTransfer(_.map.colorSpace)===vt,decodeVideoTextureEmissive:ke&&_.emissiveMap.isVideoTexture===!0&&ht.getTransfer(_.emissiveMap.colorSpace)===vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===yi,flipSided:_.side===An,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ue&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&_.extensions.multiDraw===!0||et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function M(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(v(S,_),f(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function v(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function f(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function m(_){const S=d[_.type];let C;if(S){const R=Ni[S];C=wE.clone(R.uniforms)}else C=_.uniforms;return C}function x(_,S){let C=c.get(S);return C!==void 0?++C.usedTimes:(C=new $R(n,S,_,r),u.push(C),c.set(S,C)),C}function y(_){if(--_.usedTimes===0){const S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),c.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:m,acquireProgram:x,releaseProgram:y,releaseShaderCache:w,programs:u,dispose:T}}function eb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function tb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Gg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Vg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,g,M,v,f){let m=n[e];return m===void 0?(m={id:d.id,object:d,geometry:p,material:g,materialVariant:o(d),groupOrder:M,renderOrder:d.renderOrder,z:v,group:f},n[e]=m):(m.id=d.id,m.object=d,m.geometry=p,m.material=g,m.materialVariant=o(d),m.groupOrder=M,m.renderOrder=d.renderOrder,m.z=v,m.group=f),e++,m}function l(d,p,g,M,v,f,m){m.reversedDepth===!0&&(v=-v);const x=a(d,p,g,M,v,f);g.transmission>0?i.push(x):g.transparent===!0?r.push(x):t.push(x)}function u(d,p,g,M,v,f){const m=a(d,p,g,M,v,f);g.transmission>0?i.unshift(m):g.transparent===!0?r.unshift(m):t.unshift(m)}function c(d,p){t.length>1&&t.sort(d||tb),i.length>1&&i.sort(p||Gg),r.length>1&&r.sort(p||Gg)}function h(){for(let d=e,p=n.length;d<p;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function nb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Vg,n.set(i,[o])):r>=s.length?(o=new Vg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ib(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ke};break;case"SpotLight":t={position:new U,direction:new U,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function rb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let sb=0;function ob(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ab(n){const e=new ib,t=rb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new U);const r=new U,s=new St,o=new St;function a(u){let c=0,h=0,d=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let p=0,g=0,M=0,v=0,f=0,m=0,x=0,y=0,w=0,T=0,_=0,S=0,C=0,R=0;u.sort(ob);for(let z=0,Y=u.length;z<Y;z++){const I=u[z],V=I.color,Q=I.intensity,H=I.distance;let W=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===_s?W=I.shadow.map.texture:W=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)c+=V.r*Q,h+=V.g*Q,d+=V.b*Q;else if(I.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(I.sh.coefficients[B],Q);R++}else if(I.isSunLight){const B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const q=I.shadow,J=t.get(I);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[g]=J,i.sunShadowMap[g]=W;const pe=q.getViewportCount();for(let le=0;le<pe;le++)i.sunShadowMatrix[M+le]=q.getMatrix(le),i.sunShadowCascade[M+le]=q._cascadeData[le];M+=pe,g++}i.sun[p]=B,p++}else if(I.isDirectionalLight){const B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const q=I.shadow,J=t.get(I);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,i.directionalShadow[v]=J,i.directionalShadowMap[v]=W,i.directionalShadowMatrix[v]=I.shadow.matrix,w++}i.directional[v]=B,v++}else if(I.isSpotLight){const B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(V).multiplyScalar(Q),B.distance=H,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,i.spot[m]=B;const q=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,q.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[m]=q.matrix,I.castShadow){const J=t.get(I);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,i.spotShadow[m]=J,i.spotShadowMap[m]=W,_++}m++}else if(I.isRectAreaLight){const B=e.get(I);B.color.copy(V).multiplyScalar(Q),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),i.rectArea[x]=B,x++}else if(I.isPointLight){const B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){const q=I.shadow,J=t.get(I);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,J.shadowCameraNear=q.camera.near,J.shadowCameraFar=q.camera.far,i.pointShadow[f]=J,i.pointShadowMap[f]=W,i.pointShadowMatrix[f]=I.shadow.matrix,T++}i.point[f]=B,f++}else if(I.isHemisphereLight){const B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(Q),B.groundColor.copy(I.groundColor).multiplyScalar(Q),i.hemi[y]=B,y++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=d;const L=i.hash;(L.sunLength!==p||L.directionalLength!==v||L.pointLength!==f||L.spotLength!==m||L.rectAreaLength!==x||L.hemiLength!==y||L.numSunShadows!==g||L.numDirectionalShadows!==w||L.numPointShadows!==T||L.numSpotShadows!==_||L.numSpotMaps!==S||L.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=v,i.spot.length=m,i.rectArea.length=x,i.point.length=f,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,L.sunLength=p,L.directionalLength=v,L.pointLength=f,L.spotLength=m,L.rectAreaLength=x,L.hemiLength=y,L.numSunShadows=g,L.numDirectionalShadows=w,L.numPointShadows=T,L.numSpotShadows=_,L.numSpotMaps=S,L.numLightProbes=R,i.version=sb++)}function l(u,c){let h=0,d=0,p=0,g=0,M=0,v=0;const f=c.matrixWorldInverse;for(let m=0,x=u.length;m<x;m++){const y=u[m];if(y.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(f),h++}else if(y.isDirectionalLight){const w=i.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),d++}else if(y.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),g++}else if(y.isRectAreaLight){const w=i.rectArea[M];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),o.identity(),s.copy(y.matrixWorld),s.premultiply(f),o.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),M++}else if(y.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){const w=i.hemi[v];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(f),v++}}}return{setup:a,setupView:l,state:i}}function Wg(n){const e=new ab(n),t=[],i=[],r=[];function s(h){c.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function u(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function lb(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Wg(n),e.set(r,[a])):s>=o.length?(a=new Wg(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const ub=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cb=`uniform sampler2D shadow_pass;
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
}`,hb=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],fb=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Xg=new St,ta=new U,Kh=new U;function db(n,e,t){let i=new el;const r=new ye,s=new ye,o=new Ut,a=new bE,l=new CE,u={},c=t.maxTextureSize,h={[vs]:An,[An]:vs,[yi]:yi},d=new ys({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:ub,fragmentShader:cb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new _n;g.setAttribute("position",new ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ft(g,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lu;let f=this.type;this.render=function(T,_,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||T.length===0)return;this.type===bx&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lu);const C=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),z=n.state;z.setBlending(mo),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const Y=f!==this.type;Y&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(V=>V.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,V=T.length;I<V;I++){const Q=T[I],H=Q.shadow;if(H===void 0){Je("WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const W=H.getFrameExtents();r.multiply(W),s.copy(H.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/W.x),r.x=s.x*W.x,H.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/W.y),r.y=s.y*W.y,H.mapSize.y=s.y));const B=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=B,H.map===null||Y===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===fa){if(Q.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Oi(r.x,r.y,{format:_s,type:zi,minFilter:Dn,magFilter:Dn,generateMipmaps:!1}),H.map.texture.name=Q.name+".shadowMap",H.map.depthTexture=new Co(r.x,r.y,Mi),H.map.depthTexture.name=Q.name+".shadowMapDepth",H.map.depthTexture.format=Gr,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=sn,H.map.depthTexture.magFilter=sn}else Q.isPointLight?(H.map=new pm(r.x),H.map.depthTexture=new sy(r.x,Bi)):(H.map=new Oi(r.x,r.y),H.map.depthTexture=new Co(r.x,r.y,Bi)),H.map.depthTexture.name=Q.name+".shadowMap",H.map.depthTexture.format=Gr,this.type===Lu?(H.map.depthTexture.compareFunction=B?Xx:Wx,H.map.depthTexture.minFilter=Dn,H.map.depthTexture.magFilter=Dn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=sn,H.map.depthTexture.magFilter=sn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);const q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Q.isPointLight!==!0&&H.updateMatrices(Q,S);const J=H.camera.layers.mask&4294967294?H.camera.layers:S.layers;for(let pe=0;pe<q;pe++){const le=H.getCamera(pe);if(Q.isPointLight){const k=H.camera,se=H.matrix,me=Q.distance||k.far;me!==k.far&&(k.far=me,k.updateProjectionMatrix()),ta.setFromMatrixPosition(Q.matrixWorld),k.position.copy(ta),Kh.copy(k.position),Kh.add(hb[pe]),k.up.copy(fb[pe]),k.lookAt(Kh),k.updateMatrixWorld(),se.makeTranslation(-ta.x,-ta.y,-ta.z),Xg.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Xg,k.coordinateSystem,k.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,pe),n.clear();else{pe===0&&(n.setRenderTarget(H.map),n.clear());const k=H.getViewport(pe);o.set(s.x*k.x,s.y*k.y,s.x*k.z,s.y*k.w),z.viewport(o)}i=H.getFrustum(pe),y(_,S,le,Q,J,this.type)}H.isPointLightShadow!==!0&&this.type===fa&&m(H,S),H.needsUpdate=!1}f=this.type,v.needsUpdate=!1,n.setRenderTarget(C,R,L)};function m(T,_){const S=e.update(M);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Oi(r.x,r.y,{format:_s,type:zi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,S,d,M,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,S,p,M,null)}function x(T,_,S,C){let R=null;const L=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)R=L;else if(R=S.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const z=R.uuid,Y=_.uuid;let I=u[z];I===void 0&&(I={},u[z]=I);let V=I[Y];V===void 0&&(V=R.clone(),I[Y]=V,_.addEventListener("dispose",w)),R=V}if(R.visible=_.visible,R.wireframe=_.wireframe,C===fa?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const z=n.properties.get(R);z.light=S}return R}function y(T,_,S,C,R,L){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===fa)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const I=e.update(T),V=T.material;if(Array.isArray(V)){const Q=I.groups;for(let H=0,W=Q.length;H<W;H++){const B=Q[H],q=V[B.materialIndex];if(q&&q.visible){const J=x(T,q,C,L);T.onBeforeShadow(n,T,_,S,I,J,B),n.renderBufferDirect(S,null,I,J,T,B),T.onAfterShadow(n,T,_,S,I,J,B)}}}else if(V.visible){const Q=x(T,V,C,L);T.onBeforeShadow(n,T,_,S,I,Q,null),n.renderBufferDirect(S,null,I,Q,T,null),T.onAfterShadow(n,T,_,S,I,Q,null)}}const Y=T.children;for(let I=0,V=Y.length;I<V;I++)y(Y[I],_,S,C,R,L)}function w(T){T.target.removeEventListener("dispose",w);for(const S in u){const C=u[S],R=T.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function pb(n,e){function t(){let N=!1;const ne=new Ut;let ee=null;const be=new Ut(0,0,0,0);return{setMask:function(Ee){ee!==Ee&&!N&&(n.colorMask(Ee,Ee,Ee,Ee),ee=Ee)},setLocked:function(Ee){N=Ee},setClear:function(Ee,D,Z,ue,G){G===!0&&(Ee*=ue,D*=ue,Z*=ue),ne.set(Ee,D,Z,ue),be.equals(ne)===!1&&(n.clearColor(Ee,D,Z,ue),be.copy(ne))},reset:function(){N=!1,ee=null,be.set(-1,0,0,0)}}}function i(){let N=!1,ne=!1,ee=null,be=null,Ee=null;return{setReversed:function(D){if(ne!==D){const Z=e.get("EXT_clip_control");D?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT),ne=D;const ue=Ee;Ee=null,this.setClear(ue)}},getReversed:function(){return ne},setTest:function(D){D?ge(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(D){ee!==D&&!N&&(n.depthMask(D),ee=D)},setFunc:function(D){if(ne&&(D=tw[D]),be!==D){switch(D){case ad:n.depthFunc(n.NEVER);break;case ld:n.depthFunc(n.ALWAYS);break;case ud:n.depthFunc(n.LESS);break;case Ka:n.depthFunc(n.LEQUAL);break;case cd:n.depthFunc(n.EQUAL);break;case hd:n.depthFunc(n.GEQUAL);break;case fd:n.depthFunc(n.GREATER);break;case dd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=D}},setLocked:function(D){N=D},setClear:function(D){Ee!==D&&(Ee=D,ne&&(D=1-D),n.clearDepth(D))},reset:function(){N=!1,ee=null,be=null,Ee=null,ne=!1}}}function r(){let N=!1,ne=null,ee=null,be=null,Ee=null,D=null,Z=null,ue=null,G=null;return{setTest:function(_e){N||(_e?ge(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(_e){ne!==_e&&!N&&(n.stencilMask(_e),ne=_e)},setFunc:function(_e,He,we){(ee!==_e||be!==He||Ee!==we)&&(n.stencilFunc(_e,He,we),ee=_e,be=He,Ee=we)},setOp:function(_e,He,we){(D!==_e||Z!==He||ue!==we)&&(n.stencilOp(_e,He,we),D=_e,Z=He,ue=we)},setLocked:function(_e){N=_e},setClear:function(_e){G!==_e&&(n.clearStencil(_e),G=_e)},reset:function(){N=!1,ne=null,ee=null,be=null,Ee=null,D=null,Z=null,ue=null,G=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},h={},d={},p=new WeakMap,g=[],M=null,v=!1,f=null,m=null,x=null,y=null,w=null,T=null,_=null,S=new Ke(0,0,0),C=0,R=!1,L=null,z=null,Y=null,I=null,V=null;const Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,W=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=W>=1):B.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=W>=2);let q=null,J={};const pe=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),k=new Ut().fromArray(pe),se=new Ut().fromArray(le);function me(N,ne,ee,be){const Ee=new Uint8Array(4),D=n.createTexture();n.bindTexture(N,D),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Z=0;Z<ee;Z++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(ne+Z,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return D}const ce={};ce[n.TEXTURE_2D]=me(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(n.DEPTH_TEST),o.setFunc(Ka),he(!1),xe(k0),ge(n.CULL_FACE),F(mo);function ge(N){c[N]!==!0&&(n.enable(N),c[N]=!0)}function Ue(N){c[N]!==!1&&(n.disable(N),c[N]=!1)}function et(N,ne){return d[N]!==ne?(n.bindFramebuffer(N,ne),d[N]=ne,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ne),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Te(N,ne){let ee=g,be=!1;if(N){ee=p.get(ne),ee===void 0&&(ee=[],p.set(ne,ee));const Ee=N.textures;if(ee.length!==Ee.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let D=0,Z=Ee.length;D<Z;D++)ee[D]=n.COLOR_ATTACHMENT0+D;ee.length=Ee.length,be=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,be=!0);be&&n.drawBuffers(ee)}function Oe(N){return M!==N?(n.useProgram(N),M=N,!0):!1}const Ce={[Ys]:n.FUNC_ADD,[E1]:n.FUNC_SUBTRACT,[T1]:n.FUNC_REVERSE_SUBTRACT};Ce[A1]=n.MIN,Ce[R1]=n.MAX;const ie={[b1]:n.ZERO,[C1]:n.ONE,[P1]:n.SRC_COLOR,[Cx]:n.SRC_ALPHA,[F1]:n.SRC_ALPHA_SATURATE,[D1]:n.DST_COLOR,[N1]:n.DST_ALPHA,[L1]:n.ONE_MINUS_SRC_COLOR,[Px]:n.ONE_MINUS_SRC_ALPHA,[U1]:n.ONE_MINUS_DST_COLOR,[I1]:n.ONE_MINUS_DST_ALPHA,[O1]:n.CONSTANT_COLOR,[k1]:n.ONE_MINUS_CONSTANT_COLOR,[B1]:n.CONSTANT_ALPHA,[z1]:n.ONE_MINUS_CONSTANT_ALPHA};function F(N,ne,ee,be,Ee,D,Z,ue,G,_e){if(N===mo){v===!0&&(Ue(n.BLEND),v=!1);return}if(v===!1&&(ge(n.BLEND),v=!0),N!==w1){if(N!==f||_e!==R){if((m!==Ys||w!==Ys)&&(n.blendEquation(n.FUNC_ADD),m=Ys,w=Ys),_e)switch(N){case Aa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case od:n.blendFunc(n.ONE,n.ONE);break;case B0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case z0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:pt("WebGLState: Invalid blending: ",N);break}else switch(N){case Aa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case od:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case B0:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case z0:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",N);break}x=null,y=null,T=null,_=null,S.set(0,0,0),C=0,f=N,R=_e}return}Ee=Ee||ne,D=D||ee,Z=Z||be,(ne!==m||Ee!==w)&&(n.blendEquationSeparate(Ce[ne],Ce[Ee]),m=ne,w=Ee),(ee!==x||be!==y||D!==T||Z!==_)&&(n.blendFuncSeparate(ie[ee],ie[be],ie[D],ie[Z]),x=ee,y=be,T=D,_=Z),(ue.equals(S)===!1||G!==C)&&(n.blendColor(ue.r,ue.g,ue.b,G),S.copy(ue),C=G),f=N,R=!1}function ve(N,ne){N.side===yi?Ue(n.CULL_FACE):ge(n.CULL_FACE);let ee=N.side===An;ne&&(ee=!ee),he(ee),N.blending===Aa&&N.transparent===!1?F(mo):F(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const be=N.stencilWrite;a.setTest(be),be&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ke(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(N){L!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),L=N)}function xe(N){N!==M1?(ge(n.CULL_FACE),N!==z&&(N===k0?n.cullFace(n.BACK):N===S1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),z=N}function qe(N){N!==Y&&(H&&n.lineWidth(N),Y=N)}function ke(N,ne,ee){N?(ge(n.POLYGON_OFFSET_FILL),(I!==ne||V!==ee)&&(I=ne,V=ee,o.getReversed()&&(ne=-ne,ee=-ee),n.polygonOffset(ne,ee))):Ue(n.POLYGON_OFFSET_FILL)}function Qe(N){N?ge(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function Ze(N){N===void 0&&(N=n.TEXTURE0+Q-1),q!==N&&(n.activeTexture(N),q=N)}function oe(N,ne,ee){ee===void 0&&(q===null?ee=n.TEXTURE0+Q-1:ee=q);let be=J[ee];be===void 0&&(be={type:void 0,texture:void 0},J[ee]=be),(be.type!==N||be.texture!==ne)&&(q!==ee&&(n.activeTexture(ee),q=ee),n.bindTexture(N,ne||ce[N]),be.type=N,be.texture=ne)}function P(){const N=J[q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ye(){try{n.compressedTexImage2D(...arguments)}catch(N){pt("WebGLState:",N)}}function Be(){try{n.compressedTexImage3D(...arguments)}catch(N){pt("WebGLState:",N)}}function je(){try{n.texSubImage2D(...arguments)}catch(N){pt("WebGLState:",N)}}function de(){try{n.texSubImage3D(...arguments)}catch(N){pt("WebGLState:",N)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){pt("WebGLState:",N)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(N){pt("WebGLState:",N)}}function $e(){try{n.texStorage2D(...arguments)}catch(N){pt("WebGLState:",N)}}function b(){try{n.texStorage3D(...arguments)}catch(N){pt("WebGLState:",N)}}function E(){try{n.texImage2D(...arguments)}catch(N){pt("WebGLState:",N)}}function X(){try{n.texImage3D(...arguments)}catch(N){pt("WebGLState:",N)}}function fe(N){return h[N]!==void 0?h[N]:n.getParameter(N)}function ae(N,ne){h[N]!==ne&&(n.pixelStorei(N,ne),h[N]=ne)}function Ae(N){k.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),k.copy(N))}function Re(N){se.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),se.copy(N))}function te(N,ne){let ee=u.get(ne);ee===void 0&&(ee=new WeakMap,u.set(ne,ee));let be=ee.get(N);be===void 0&&(be=n.getUniformBlockIndex(ne,N.name),n.uniformBlockBinding(ne,be,be),ee.set(N,be))}function re(N,ne,ee){const Ee=u.get(ne).get(N);l[Ee]!==ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ee,ee),l[Ee]=ee)}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},q=null,J={},d={},l={},p=new WeakMap,g=[],M=null,v=!1,f=null,m=null,x=null,y=null,w=null,T=null,_=null,S=new Ke(0,0,0),C=0,R=!1,L=null,z=null,Y=null,I=null,V=null,k.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ge,disable:Ue,bindFramebuffer:et,drawBuffers:Te,useProgram:Oe,setBlending:F,setMaterial:ve,setFlipSided:he,setCullFace:xe,setLineWidth:qe,setPolygonOffset:ke,setScissorTest:Qe,activeTexture:Ze,bindTexture:oe,unbindTexture:P,compressedTexImage2D:Ye,compressedTexImage3D:Be,texImage2D:E,texImage3D:X,pixelStorei:ae,getParameter:fe,updateUBOMapping:te,uniformBlockBinding:re,texStorage2D:$e,texStorage3D:b,texSubImage2D:je,texSubImage3D:de,compressedTexSubImage2D:rt,compressedTexSubImage3D:Ie,scissor:Ae,viewport:Re,reset:Se}}function mb(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ye,c=new WeakMap,h=new Set;let d;const p=new WeakMap,g=new Set,M=new FinalizationRegistry(b=>g.delete(b));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,E){return v?new OffscreenCanvas(b,E):mc("canvas")}function m(b,E,X){let fe=1;const ae=$e(b);if((ae.width>X||ae.height>X)&&(fe=X/Math.max(ae.width,ae.height)),fe<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const Ae=Math.floor(fe*ae.width),Re=Math.floor(fe*ae.height);d===void 0&&(d=f(Ae,Re));const te=E?f(Ae,Re):d;return te.width=Ae,te.height=Re,te.getContext("2d").drawImage(b,0,0,Ae,Re),Je("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Ae+"x"+Re+")."),te}else return"data"in b&&Je("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),b;return b}function x(b){return b.generateMipmaps}function y(b){n.generateMipmap(b)}function w(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(b,E,X,fe,ae,Ae=!1){if(b!==null){if(n[b]!==void 0)return n[b];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Re;fe&&(Re=e.get("EXT_texture_norm16"),Re||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=E;if(E===n.RED&&(X===n.FLOAT&&(te=n.R32F),X===n.HALF_FLOAT&&(te=n.R16F),X===n.UNSIGNED_BYTE&&(te=n.R8),X===n.UNSIGNED_SHORT&&Re&&(te=Re.R16_EXT),X===n.SHORT&&Re&&(te=Re.R16_SNORM_EXT)),E===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(te=n.R8UI),X===n.UNSIGNED_SHORT&&(te=n.R16UI),X===n.UNSIGNED_INT&&(te=n.R32UI),X===n.BYTE&&(te=n.R8I),X===n.SHORT&&(te=n.R16I),X===n.INT&&(te=n.R32I)),E===n.RG&&(X===n.FLOAT&&(te=n.RG32F),X===n.HALF_FLOAT&&(te=n.RG16F),X===n.UNSIGNED_BYTE&&(te=n.RG8),X===n.UNSIGNED_SHORT&&Re&&(te=Re.RG16_EXT),X===n.SHORT&&Re&&(te=Re.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(te=n.RG8UI),X===n.UNSIGNED_SHORT&&(te=n.RG16UI),X===n.UNSIGNED_INT&&(te=n.RG32UI),X===n.BYTE&&(te=n.RG8I),X===n.SHORT&&(te=n.RG16I),X===n.INT&&(te=n.RG32I)),E===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(te=n.RGB8UI),X===n.UNSIGNED_SHORT&&(te=n.RGB16UI),X===n.UNSIGNED_INT&&(te=n.RGB32UI),X===n.BYTE&&(te=n.RGB8I),X===n.SHORT&&(te=n.RGB16I),X===n.INT&&(te=n.RGB32I)),E===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),X===n.UNSIGNED_INT&&(te=n.RGBA32UI),X===n.BYTE&&(te=n.RGBA8I),X===n.SHORT&&(te=n.RGBA16I),X===n.INT&&(te=n.RGBA32I)),E===n.RGB&&(X===n.UNSIGNED_SHORT&&Re&&(te=Re.RGB16_EXT),X===n.SHORT&&Re&&(te=Re.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),E===n.RGBA){const re=Ae?pc:ht.getTransfer(ae);X===n.FLOAT&&(te=n.RGBA32F),X===n.HALF_FLOAT&&(te=n.RGBA16F),X===n.UNSIGNED_BYTE&&(te=re===vt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&Re&&(te=Re.RGBA16_EXT),X===n.SHORT&&Re&&(te=Re.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function _(b,E){let X;return b?E===null||E===Bi||E===Ro?X=n.DEPTH24_STENCIL8:E===Mi?X=n.DEPTH32F_STENCIL8:E===Ja&&(X=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Bi||E===Ro?X=n.DEPTH_COMPONENT24:E===Mi?X=n.DEPTH_COMPONENT32F:E===Ja&&(X=n.DEPTH_COMPONENT16),X}function S(b,E){return x(b)===!0||b.isFramebufferTexture&&b.minFilter!==sn&&b.minFilter!==Dn?Math.log2(Math.max(E.width,E.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?E.mipmaps.length:1}function C(b){const E=new WeakRef(b);i.get(b).__ref=E,g.add(E),M.register(b,E,E)}function R(b){const E=i.get(b).__ref;E!==void 0&&(g.delete(E),M.unregister(E))}function L(b){Y(b.target)}function z(b){I(b.target)}function Y(b){b.removeEventListener("dispose",L),R(b),Q(b),b.isVideoTexture&&c.delete(b),b.isHTMLTexture&&h.delete(b)}function I(b){b.removeEventListener("dispose",z),R(b),W(b)}function V(){for(const b of g){const E=b.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):Y(E))}g.clear(),h.clear()}function Q(b){const E=i.get(b);if(E.__webglInit===void 0)return;const X=b.source,fe=p.get(X);if(fe){const ae=fe[E.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&H(b),Object.keys(fe).length===0&&p.delete(X)}i.remove(b)}function H(b){const E=i.get(b);n.deleteTexture(E.__webglTexture);const X=b.source,fe=p.get(X);delete fe[E.__cacheKey],o.memory.textures--}function W(b){const E=i.get(b);E.__depthDisposeCallback&&E.__depthDisposeCallback();const X=b.depthTexture;if(X&&X.renderTarget===b&&Y(X),b.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(E.__webglFramebuffer[ae]))for(let Ae=0;Ae<E.__webglFramebuffer[ae].length;Ae++)n.deleteFramebuffer(E.__webglFramebuffer[ae][Ae]);else n.deleteFramebuffer(E.__webglFramebuffer[ae]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ae])}else{if(Array.isArray(E.__webglFramebuffer))for(let ae=0;ae<E.__webglFramebuffer.length;ae++)n.deleteFramebuffer(E.__webglFramebuffer[ae]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ae=0;ae<E.__webglColorRenderbuffer.length;ae++)E.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ae]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const fe=b.textures;for(let ae=0,Ae=fe.length;ae<Ae;ae++){const Re=i.get(fe[ae]);Re.__webglTexture&&(n.deleteTexture(Re.__webglTexture),o.memory.textures--),i.remove(fe[ae])}i.remove(b)}let B=0;function q(){B=0}function J(){return B}function pe(b){B=b}function le(){const b=B;return b>=r.maxTextures&&Je("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,b}function k(b){const E=[];return E.push(b.wrapS),E.push(b.wrapT),E.push(b.wrapR||0),E.push(b.magFilter),E.push(b.minFilter),E.push(b.anisotropy),E.push(b.internalFormat),E.push(b.format),E.push(b.type),E.push(b.generateMipmaps),E.push(b.mipmapsAutoUpdate),E.push(b.premultiplyAlpha),E.push(b.flipY),E.push(b.unpackAlignment),E.push(b.colorSpace),E.join()}function se(b,E){const X=i.get(b);if(b.isVideoTexture&&rt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&X.__version!==b.version){const fe=b.image;if(fe===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(X,b,E);return}}else b.isExternalTexture&&(X.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+E)}function me(b,E){const X=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&X.__version!==b.version){ve(X,b,E);return}else b.isExternalTexture&&(X.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+E)}function ce(b,E){const X=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&X.__version!==b.version){ve(X,b,E);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+E)}function ge(b,E){const X=i.get(b);if(b.version>0&&X.__version!==b.version){he(X,b,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+E)}const Ue={[Zn]:n.REPEAT,[tr]:n.CLAMP_TO_EDGE,[pd]:n.MIRRORED_REPEAT},et={[sn]:n.NEAREST,[V1]:n.NEAREST_MIPMAP_NEAREST,[Ul]:n.NEAREST_MIPMAP_LINEAR,[Dn]:n.LINEAR,[Mh]:n.LINEAR_MIPMAP_NEAREST,[Pr]:n.LINEAR_MIPMAP_LINEAR},Te={[q1]:n.NEVER,[Yx]:n.ALWAYS,[$1]:n.LESS,[Wx]:n.LEQUAL,[K1]:n.EQUAL,[Xx]:n.GEQUAL,[Z1]:n.GREATER,[J1]:n.NOTEQUAL};function Oe(b,E){if(E.type===Mi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Dn||E.magFilter===Mh||E.magFilter===Ul||E.magFilter===Pr||E.minFilter===Dn||E.minFilter===Mh||E.minFilter===Ul||E.minFilter===Pr)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,Ue[E.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,Ue[E.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,Ue[E.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,et[E.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,et[E.minFilter]),E.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,Te[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===sn||E.minFilter!==Ul&&E.minFilter!==Pr||E.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ce(b,E){let X=!1;b.__webglInit===void 0&&(b.__webglInit=!0,E.addEventListener("dispose",L),C(E));const fe=E.source;let ae=p.get(fe);ae===void 0&&(ae={},p.set(fe,ae));const Ae=k(E);if(Ae!==b.__cacheKey){ae[Ae]===void 0&&(ae[Ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ae[Ae].usedTimes++;const Re=ae[b.__cacheKey];Re!==void 0&&(ae[b.__cacheKey].usedTimes--,Re.usedTimes===0&&H(E)),b.__cacheKey=Ae,b.__webglTexture=ae[Ae].texture}return X}function ie(b,E,X){return Math.floor(Math.floor(b/X)/E)}function F(b,E,X,fe){const Ae=b.updateRanges;if(Ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,X,fe,E.data);else{Ae.sort((N,ne)=>N.start-ne.start);let Re=0;for(let N=1;N<Ae.length;N++){const ne=Ae[Re],ee=Ae[N],be=ne.start+ne.count,Ee=ie(ee.start,E.width,4),D=ie(ne.start,E.width,4);ee.start<=be+1&&Ee===D&&ie(ee.start+ee.count-1,E.width,4)===Ee?ne.count=Math.max(ne.count,ee.start+ee.count-ne.start):(++Re,Ae[Re]=ee)}Ae.length=Re+1;const te=t.getParameter(n.UNPACK_ROW_LENGTH),re=t.getParameter(n.UNPACK_SKIP_PIXELS),Se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let N=0,ne=Ae.length;N<ne;N++){const ee=Ae[N],be=Math.floor(ee.start/4),Ee=Math.ceil(ee.count/4),D=be%E.width,Z=Math.floor(be/E.width),ue=Ee,G=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,D),t.pixelStorei(n.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(n.TEXTURE_2D,0,D,Z,ue,G,X,fe,E.data)}b.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,re),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se)}}function ve(b,E,X){let fe=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(fe=n.TEXTURE_3D);const ae=Ce(b,E),Ae=E.source;t.bindTexture(fe,b.__webglTexture,n.TEXTURE0+X);const Re=i.get(Ae);if(Ae.version!==Re.__version||ae===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const G=ht.getPrimaries(ht.workingColorSpace),_e=E.colorSpace===Ar?null:ht.getPrimaries(E.colorSpace),He=E.colorSpace===Ar||G===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let re=m(E.image,!1,r.maxTextureSize);re=Ie(E,re);const Se=s.convert(E.format,E.colorSpace),N=s.convert(E.type);let ne=T(E.internalFormat,Se,N,E.normalized,E.colorSpace,E.isVideoTexture);Oe(fe,E);let ee;const be=E.mipmaps,Ee=E.isVideoTexture!==!0,D=Re.__version===void 0||ae===!0,Z=Ae.dataReady,ue=S(E,re);if(E.isDepthTexture)ne=_(E.format===Lr,E.type),D&&(Ee?t.texStorage2D(n.TEXTURE_2D,1,ne,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,ne,re.width,re.height,0,Se,N,null));else if(E.isDataTexture)if(be.length>0){Ee&&D&&t.texStorage2D(n.TEXTURE_2D,ue,ne,be[0].width,be[0].height);for(let G=0,_e=be.length;G<_e;G++)ee=be[G],Ee?Z&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,ee.width,ee.height,Se,N,ee.data):t.texImage2D(n.TEXTURE_2D,G,ne,ee.width,ee.height,0,Se,N,ee.data);E.generateMipmaps=!1}else Ee?(D&&t.texStorage2D(n.TEXTURE_2D,ue,ne,re.width,re.height),Z&&F(E,re,Se,N)):t.texImage2D(n.TEXTURE_2D,0,ne,re.width,re.height,0,Se,N,re.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ee&&D&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,ne,be[0].width,be[0].height,re.depth);for(let G=0,_e=be.length;G<_e;G++)if(ee=be[G],E.format!==Di)if(Se!==null)if(Ee){if(Z)if(E.layerUpdates.size>0){const He=Eg(ee.width,ee.height,E.format,E.type);for(const we of E.layerUpdates){const st=ee.data.subarray(we*He/ee.data.BYTES_PER_ELEMENT,(we+1)*He/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,we,ee.width,ee.height,1,Se,st)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,ee.width,ee.height,re.depth,Se,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,G,ne,ee.width,ee.height,re.depth,0,ee.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,ee.width,ee.height,re.depth,Se,N,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,G,ne,ee.width,ee.height,re.depth,0,Se,N,ee.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Ee&&D&&t.texStorage2D(n.TEXTURE_2D,ue,ne,be[0].width,be[0].height);for(let G=0,_e=be.length;G<_e;G++)ee=be[G],E.format!==Di?Se!==null?Ee?Z&&t.compressedTexSubImage2D(n.TEXTURE_2D,G,0,0,ee.width,ee.height,Se,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,G,ne,ee.width,ee.height,0,ee.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Z&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,ee.width,ee.height,Se,N,ee.data):t.texImage2D(n.TEXTURE_2D,G,ne,ee.width,ee.height,0,Se,N,ee.data)}else if(E.isDataArrayTexture)if(Ee){if(D&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,ne,re.width,re.height,re.depth),Z)if(E.layerUpdates.size>0){const G=Eg(re.width,re.height,E.format,E.type);for(const _e of E.layerUpdates){const He=re.data.subarray(_e*G/re.data.BYTES_PER_ELEMENT,(_e+1)*G/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,re.width,re.height,1,Se,N,He)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Se,N,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,re.width,re.height,re.depth,0,Se,N,re.data);else if(E.isData3DTexture)Ee?(D&&t.texStorage3D(n.TEXTURE_3D,ue,ne,re.width,re.height,re.depth),Z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Se,N,re.data)):t.texImage3D(n.TEXTURE_3D,0,ne,re.width,re.height,re.depth,0,Se,N,re.data);else if(E.isFramebufferTexture){if(D)if(Ee)t.texStorage2D(n.TEXTURE_2D,ue,ne,re.width,re.height);else{let G=re.width,_e=re.height;for(let He=0;He<ue;He++)t.texImage2D(n.TEXTURE_2D,He,ne,G,_e,0,Se,N,null),G>>=1,_e>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){const G=n.canvas;if(G.hasAttribute("layoutsubtree")||G.setAttribute("layoutsubtree","true"),re.parentNode!==G){G.appendChild(re),h.add(E),G.onpaint=_e=>{const He=_e.changedElements;for(const we of h)He.includes(we.image)&&(we.needsUpdate=!0)},G.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,re);else{const He=n.RGBA,we=n.RGBA,st=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,He,we,st,re)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(be.length>0){if(Ee&&D){const G=$e(be[0]);t.texStorage2D(n.TEXTURE_2D,ue,ne,G.width,G.height)}for(let G=0,_e=be.length;G<_e;G++)ee=be[G],Ee?Z&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,Se,N,ee):t.texImage2D(n.TEXTURE_2D,G,ne,Se,N,ee);E.generateMipmaps=!1}else if(Ee){if(D){const G=$e(re);t.texStorage2D(n.TEXTURE_2D,ue,ne,G.width,G.height)}Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,N,re)}else t.texImage2D(n.TEXTURE_2D,0,ne,Se,N,re);x(E)&&E.mipmapsAutoUpdate===!0&&y(fe),Re.__version=Ae.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function he(b,E,X){if(E.image.length!==6)return;const fe=Ce(b,E),ae=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+X);const Ae=i.get(ae);if(ae.version!==Ae.__version||fe===!0){t.activeTexture(n.TEXTURE0+X);const Re=ht.getPrimaries(ht.workingColorSpace),te=E.colorSpace===Ar?null:ht.getPrimaries(E.colorSpace),re=E.colorSpace===Ar||Re===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const Se=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,ne=[];for(let we=0;we<6;we++)!Se&&!N?ne[we]=m(E.image[we],!0,r.maxCubemapSize):ne[we]=N?E.image[we].image:E.image[we],ne[we]=Ie(E,ne[we]);const ee=ne[0],be=s.convert(E.format,E.colorSpace),Ee=s.convert(E.type);let D=T(E.internalFormat,be,Ee,E.normalized,E.colorSpace);const Z=E.isVideoTexture!==!0,ue=Ae.__version===void 0||fe===!0,G=ae.dataReady;let _e=S(E,ee);Oe(n.TEXTURE_CUBE_MAP,E);let He;if(E.isDepthTexture){if(D=_(E.format===Lr,E.type),ue)if(Z)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,D,ee.width,ee.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,D,ee.width,ee.height,0,be,Ee,null)}else if(Se){Z&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,D,ee.width,ee.height);for(let we=0;we<6;we++){He=ne[we].mipmaps;for(let st=0;st<He.length;st++){const Et=He[st];E.format!==Di?be!==null?Z?G&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,st,0,0,Et.width,Et.height,be,Et.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,st,D,Et.width,Et.height,0,Et.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,st,0,0,Et.width,Et.height,be,Ee,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,st,D,Et.width,Et.height,0,be,Ee,Et.data)}}}else{if(He=E.mipmaps,Z&&ue){He.length>0&&_e++;const we=$e(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,D,we.width,we.height)}for(let we=0;we<6;we++)if(N){Z?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ne[we].width,ne[we].height,be,Ee,ne[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,D,ne[we].width,ne[we].height,0,be,Ee,ne[we].data);for(let st=0;st<He.length;st++){const Pt=He[st].image[we].image;Z?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,st+1,0,0,Pt.width,Pt.height,be,Ee,Pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,st+1,D,Pt.width,Pt.height,0,be,Ee,Pt.data)}}else{Z?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,be,Ee,ne[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,D,be,Ee,ne[we]);for(let st=0;st<He.length;st++){const Et=He[st];Z?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,st+1,0,0,be,Ee,Et.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,st+1,D,be,Ee,Et.image[we])}}}x(E)&&E.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),Ae.__version=ae.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function xe(b,E,X,fe,ae,Ae){const Re=s.convert(X.format,X.colorSpace),te=s.convert(X.type),re=T(X.internalFormat,Re,te,X.normalized,X.colorSpace),Se=i.get(E),N=i.get(X);if(N.__renderTarget=E,!Se.__hasExternalTextures){const ne=Math.max(1,E.width>>Ae),ee=Math.max(1,E.height>>Ae);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,Ae,re,ne,ee,E.depth,0,Re,te,null):t.texImage2D(ae,Ae,re,ne,ee,0,Re,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),de(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ae,N.__webglTexture,0,je(E)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,ae,N.__webglTexture,Ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(b,E,X){if(n.bindRenderbuffer(n.RENDERBUFFER,b),E.depthBuffer){const fe=E.depthTexture,ae=fe&&fe.isDepthTexture?fe.type:null,Ae=_(E.stencilBuffer,ae),Re=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je(E),Ae,E.width,E.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,je(E),Ae,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,b)}else{const fe=E.textures;for(let ae=0;ae<fe.length;ae++){const Ae=fe[ae],Re=s.convert(Ae.format,Ae.colorSpace),te=s.convert(Ae.type),re=T(Ae.internalFormat,Re,te,Ae.normalized,Ae.colorSpace);de(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je(E),re,E.width,E.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,je(E),re,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,re,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(b,E,X){const fe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ae=i.get(E.depthTexture);ae.__renderTarget=E;const Ae=fe?E.depthTexture.image[0]:E.depthTexture.image;(!ae.__webglTexture||Ae.width!==E.width||Ae.height!==E.height)&&(Ae.width=E.width,Ae.height=E.height,E.depthTexture.needsUpdate=!0),fe?ge(E.depthTexture,0):se(E.depthTexture,0);const Re=ae.__webglTexture,te=je(E),re=fe?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,Se=E.depthTexture.format===Lr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Gr)de(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,re,Re,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,Se,re,Re,0);else if(E.depthTexture.format===Lr)de(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,re,Re,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,Se,re,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(b){const E=i.get(b),X=b.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==b.depthTexture){const fe=b.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),fe){const ae=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,fe.removeEventListener("dispose",ae)};fe.addEventListener("dispose",ae),E.__depthDisposeCallback=ae}E.__boundDepthTexture=fe}if(b.depthTexture&&!E.__autoAllocateDepthBuffer)if(X)for(let fe=0;fe<6;fe++)ke(E.__webglFramebuffer[fe],b,fe);else b.texture.mipmaps.length>0?ke(E.__webglFramebuffer[0],b,0):ke(E.__webglFramebuffer,b,0);else if(X){E.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[fe]),E.__webglDepthbuffer[fe]===void 0)E.__webglDepthbuffer[fe]=n.createRenderbuffer(),qe(E.__webglDepthbuffer[fe],b,!1);else{const ae=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=E.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,Ae)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),qe(E.__webglDepthbuffer,b,!1);else{const ae=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,Ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(b,E,X){const fe=i.get(b);E!==void 0&&xe(fe.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Qe(b)}function oe(b){const E=b.texture,X=i.get(b),fe=i.get(E);b.addEventListener("dispose",z),C(b);const ae=b.textures,Ae=b.isWebGLCubeRenderTarget===!0,Re=ae.length>1;if(Re||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=E.version,o.memory.textures++),Ae){X.__webglFramebuffer=[];for(let te=0;te<6;te++)if(E.mipmaps.length>0){X.__webglFramebuffer[te]=[];for(let re=0;re<E.mipmaps.length;re++)X.__webglFramebuffer[te][re]=n.createFramebuffer()}else X.__webglFramebuffer[te]=n.createFramebuffer()}else{if(E.mipmaps.length>0){X.__webglFramebuffer=[];for(let te=0;te<E.mipmaps.length;te++)X.__webglFramebuffer[te]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Re)for(let te=0,re=ae.length;te<re;te++){const Se=i.get(ae[te]);Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&de(b)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let te=0;te<ae.length;te++){const re=ae[te];X.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[te]);const Se=s.convert(re.format,re.colorSpace),N=s.convert(re.type),ne=T(re.internalFormat,Se,N,re.normalized,re.colorSpace,b.isXRRenderTarget===!0),ee=je(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,ne,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,X.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),qe(X.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,E);for(let te=0;te<6;te++)if(E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)xe(X.__webglFramebuffer[te][re],b,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,re);else xe(X.__webglFramebuffer[te],b,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);x(E)?y(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let te=0,re=ae.length;te<re;te++){const Se=ae[te],N=i.get(Se);let ne=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ne=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,N.__webglTexture),Oe(ne,Se),xe(X.__webglFramebuffer,b,Se,n.COLOR_ATTACHMENT0+te,ne,0),x(Se)&&y(ne)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(te=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,fe.__webglTexture),Oe(te,E),E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)xe(X.__webglFramebuffer[re],b,E,n.COLOR_ATTACHMENT0,te,re);else xe(X.__webglFramebuffer,b,E,n.COLOR_ATTACHMENT0,te,0);x(E)?y(te):E.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&Qe(b)}function P(b){const E=b.textures;for(let X=0,fe=E.length;X<fe;X++){const ae=E[X];if(x(ae)&&ae.mipmapsAutoUpdate===!0){const Ae=w(b),Re=i.get(ae).__webglTexture;t.bindTexture(Ae,Re),y(Ae),t.unbindTexture()}}}const Ye=[];function Be(b){if(b.samples>0){if(de(b)===!1){const E=b.textures,X=b.width,fe=b.height;let ae=n.COLOR_BUFFER_BIT;const Ae=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(b),te=E.length>1;if(te)for(let Se=0;Se<E.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Se=0;Se<E.length;Se++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Se]);const N=i.get(E[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,X,fe,0,0,X,fe,ae,n.NEAREST),l===!0&&(Ye.length=0,Ye.push(n.COLOR_ATTACHMENT0+Se),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Ye.push(Ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let Se=0;Se<E.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Se]);const N=i.get(E[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){const E=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function je(b){return Math.min(r.maxSamples,b.samples)}function de(b){const E=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function rt(b){const E=o.render.frame;c.get(b)!==E&&(c.set(b,E),b.update())}function Ie(b,E){const X=b.colorSpace,fe=b.format,ae=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||X!==dc&&X!==Ar&&(ht.getTransfer(X)===vt?(fe!==Di||ae!==Yn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",X)),E}function $e(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(u.width=b.naturalWidth||b.width,u.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(u.width=b.displayWidth,u.height=b.displayHeight):(u.width=b.width,u.height=b.height),u}this.allocateTextureUnit=le,this.resetTextureUnits=q,this.getTextureUnits=J,this.setTextureUnits=pe,this.setTexture2D=se,this.setTexture2DArray=me,this.setTexture3D=ce,this.setTextureCube=ge,this.rebindTextures=Ze,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=de,this.dispose=V}function gb(n,e){function t(i,r=Ar){let s;const o=ht.getTransfer(r);if(i===Yn)return n.UNSIGNED_BYTE;if(i===Zp)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jp)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zx)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hx)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===kx)return n.BYTE;if(i===Bx)return n.SHORT;if(i===Ja)return n.UNSIGNED_SHORT;if(i===Kp)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===zi)return n.HALF_FLOAT;if(i===Gx)return n.ALPHA;if(i===Vx)return n.RGB;if(i===Di)return n.RGBA;if(i===Gr)return n.DEPTH_COMPONENT;if(i===Lr)return n.DEPTH_STENCIL;if(i===Qp)return n.RED;if(i===jp)return n.RED_INTEGER;if(i===_s)return n.RG;if(i===em)return n.RG_INTEGER;if(i===tm)return n.RGBA_INTEGER;if(i===Nu||i===Iu||i===Du||i===Uu)if(o===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Nu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Iu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Du)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Uu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Nu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Iu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Du)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Uu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===md||i===gd||i===vd||i===_d)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===md)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_d)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xd||i===yd||i===Md||i===Sd||i===wd||i===hc||i===Ed)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===xd||i===yd)return o===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Md)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sd)return s.COMPRESSED_R11_EAC;if(i===wd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===hc)return s.COMPRESSED_RG11_EAC;if(i===Ed)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Td||i===Ad||i===Rd||i===bd||i===Cd||i===Pd||i===Ld||i===Nd||i===Id||i===Dd||i===Ud||i===Fd||i===Od||i===kd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Td)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ad)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ld)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Id)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ud)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Od)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bd||i===zd||i===Hd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Bd)return o===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gd||i===Vd||i===fc||i===Wd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Gd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Vd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ro?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const vb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_b=`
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

}`;class xb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new oy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ys({vertexShader:vb,fragmentShader:_b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yb extends ws{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,d=null,p=null,g=null;const M=typeof XRWebGLBinding<"u",v=new xb,f={},m=t.getContextAttributes();let x=null,y=null;const w=[],T=[],_=new ye;let S=null,C=null;const R=new Xn;R.viewport=new Ut;const L=new Xn;L.viewport=new Ut;const z=[R,L],Y=new NE;let I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let se=w[k];return se===void 0&&(se=new bh,w[k]=se),se.getTargetRaySpace()},this.getControllerGrip=function(k){let se=w[k];return se===void 0&&(se=new bh,w[k]=se),se.getGripSpace()},this.getHand=function(k){let se=w[k];return se===void 0&&(se=new bh,w[k]=se),se.getHandSpace()};function Q(k){const se=T.indexOf(k.inputSource);if(se===-1)return;const me=w[se];me!==void 0&&(me.update(k.inputSource,k.frame,u||o),me.dispatchEvent({type:k.type,data:k.inputSource}))}function H(){r.removeEventListener("select",Q),r.removeEventListener("selectstart",Q),r.removeEventListener("selectend",Q),r.removeEventListener("squeeze",Q),r.removeEventListener("squeezestart",Q),r.removeEventListener("squeezeend",Q),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",W);for(let k=0;k<w.length;k++){const se=T[k];se!==null&&(T[k]=null,w[k].disconnect(se))}I=null,V=null,v.reset();for(const k in f)delete f[k];if(e.setRenderTarget(x),p=null,d=null,h=null,r=null,y=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),C!==null){const k=C.camera;k.fov=C.fov,k.zoom=C.zoom,k.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(k){u=k},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",Q),r.addEventListener("selectstart",Q),r.addEventListener("selectend",Q),r.addEventListener("squeeze",Q),r.addEventListener("squeezestart",Q),r.addEventListener("squeezeend",Q),r.addEventListener("end",H),r.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,ce=null,ge=null;m.depth&&(ge=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=m.stencil?Lr:Gr,ce=m.stencil?Ro:Bi);const Ue={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Ue),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Oi(d.textureWidth,d.textureHeight,{format:Di,type:Yn,depthTexture:new Co(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const me={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,me),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Oi(p.framebufferWidth,p.framebufferHeight,{format:Di,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),le.setContext(r),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(k){for(let se=0;se<k.removed.length;se++){const me=k.removed[se],ce=T.indexOf(me);ce>=0&&(T[ce]=null,w[ce].disconnect(me))}for(let se=0;se<k.added.length;se++){const me=k.added[se];let ce=T.indexOf(me);if(ce===-1){for(let Ue=0;Ue<w.length;Ue++)if(Ue>=T.length){T.push(me),ce=Ue;break}else if(T[Ue]===null){T[Ue]=me,ce=Ue;break}if(ce===-1)break}const ge=w[ce];ge&&ge.connect(me)}}function B(k,se){se===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(se.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let se=k.near,me=k.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(me=v.depthFar)),Y.near=L.near=R.near=se,Y.far=L.far=R.far=me,(I!==Y.near||V!==Y.far)&&(r.updateRenderState({depthNear:Y.near,depthFar:Y.far}),I=Y.near,V=Y.far),Y.layers.mask=k.layers.mask|6,R.layers.mask=Y.layers.mask&-5,L.layers.mask=Y.layers.mask&-3;const ce=k.parent,ge=Y.cameras;B(Y,ce);for(let Ue=0;Ue<ge.length;Ue++)B(ge[Ue],ce);Y.projectionMatrix.copy(R.projectionMatrix),Y.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&k.isPerspectiveCamera&&(C={camera:k,fov:k.fov,zoom:k.zoom}),q(k,Y,ce)};function q(k,se,me){me===null?k.matrix.copy(se.matrixWorld):(k.matrix.copy(me.matrixWorld),k.matrix.invert(),k.matrix.multiply(se.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(se.projectionMatrix),k.projectionMatrixInverse.copy(se.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=ja*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(Y)},this.getCameraTexture=function(k){return f[k]};let J=null;function pe(k,se){if(c=se.getViewerPose(u||o),g=se,c!==null){const me=c.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ce=!1;me.length!==Y.cameras.length&&(Y.cameras.length=0,ce=!0);for(let Te=0;Te<me.length;Te++){const Oe=me[Te];let Ce=null;if(p!==null)Ce=p.getViewport(Oe);else{const F=h.getViewSubImage(d,Oe);Ce=F.viewport,Te===0&&(e.setRenderTargetTextures(y,F.colorTexture,F.depthStencilTexture),e.setRenderTarget(y))}let ie=z[Te];ie===void 0&&(ie=new Xn,ie.layers.enable(Te),ie.viewport=new Ut,z[Te]=ie),ie.matrix.fromArray(Oe.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Oe.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Te===0&&(Y.matrix.copy(ie.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),ce===!0&&Y.cameras.push(ie)}const ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){h=i.getBinding();const Te=h.getDepthInformation(me[0]);Te&&Te.isValid&&Te.texture&&v.init(Te,r.renderState)}if(ge&&ge.includes("camera-access")&&M){e.state.unbindTexture(),h=i.getBinding();for(let Te=0;Te<me.length;Te++){const Oe=me[Te].camera;if(Oe){let Ce=f[Oe];Ce||(Ce=new oy,f[Oe]=Ce);const ie=h.getCameraImage(Oe);Ce.sourceTexture=ie}}}}for(let me=0;me<w.length;me++){const ce=T[me],ge=w[me];ce!==null&&ge!==void 0&&ge.update(ce,se,u||o)}J&&J(k,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}const le=new Sy;le.setAnimationLoop(pe),this.setAnimationLoop=function(k){J=k},this.dispose=function(){}}}const Mb=new St,Ny=new tt;Ny.set(-1,0,0,0,1,0,0,0,1);function Sb(n,e){function t(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function i(v,f){f.color.getRGB(v.fogColor.value,gy(n)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function r(v,f,m,x,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(v,f):f.isMeshLambertMaterial?(s(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(v,f),h(v,f)):f.isMeshPhongMaterial?(s(v,f),c(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(v,f),d(v,f),f.isMeshPhysicalMaterial&&p(v,f,y)):f.isMeshMatcapMaterial?(s(v,f),g(v,f)):f.isMeshDepthMaterial?s(v,f):f.isMeshDistanceMaterial?(s(v,f),M(v,f)):f.isMeshNormalMaterial?s(v,f):f.isLineBasicMaterial?(o(v,f),f.isLineDashedMaterial&&a(v,f)):f.isPointsMaterial?l(v,f,m,x):f.isSpriteMaterial?u(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,t(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,t(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===An&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,t(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===An&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,t(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,t(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);const m=e.get(f),x=m.envMap,y=m.envMapRotation;x&&(v.envMap.value=x,v.envMapRotation.value.setFromMatrix4(Mb.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Ny),v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,v.aoMapTransform))}function o(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,t(f.map,v.mapTransform))}function a(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function l(v,f,m,x){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*m,v.scale.value=x*.5,f.map&&(v.map.value=f.map,t(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function u(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,t(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function c(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function h(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function d(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function p(v,f,m){v.ior.value=f.ior,f.diffuseRoughness>0&&(v.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===An&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.retroreflectivity>0&&(v.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,f){f.matcap&&(v.matcap.value=f.matcap)}function M(v,f){const m=e.get(f).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function wb(n,e,t,i){let r={},s={};function o(m,x){const y=x.program;i.uniformBlockBinding(m,y,r[m.id])}function a(m,x){let y=r[m.id];y===void 0&&(g(m),y=l(m),r[m.id]=y,m.addEventListener("dispose",v));const w=x.program;i.updateUBOMapping(m,w);const T=e.render.frame;s[m.id]!==T&&(u(m),s[m.id]=T)}function l(m){const x=n.createBuffer(),y=m.__size,w=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function u(m){const x=r[m.id],y=m.uniforms,w=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let T=0,_=y.length;T<_;T++){const S=y[T];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)c(S[C],T,C,w);else c(S,T,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(m,x,y,w){if(d(m,x,y,w)===!0){const T=m.__offset,_=m.value;if(Array.isArray(_)){let S=0;for(let C=0;C<_.length;C++){const R=_[C],L=M(R,!0);h(R,m.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,m.__data)}}function h(m,x,y){typeof m=="number"||typeof m=="boolean"?x[y]=m:m.isMatrix3?(x[y]=m.elements[0],x[y+1]=m.elements[1],x[y+2]=m.elements[2],x[y+3]=0,x[y+4]=m.elements[3],x[y+5]=m.elements[4],x[y+6]=m.elements[5],x[y+7]=0,x[y+8]=m.elements[6],x[y+9]=m.elements[7],x[y+10]=m.elements[8],x[y+11]=0):ArrayBuffer.isView(m)?x.set(m.subarray(0,x.length-y),y):m.toArray(x,y)}function d(m,x,y,w){const T=m.value,_=x+"_"+y;if(Array.isArray(T)){w[_]===void 0&&(w[_]=[]);const S=w[_];let C=!1;for(let R=0;R<T.length;R++)p(T[R],S,R)===!0&&(C=!0);return C}return p(T,w,_)}function p(m,x,y){if(x[y]===void 0)return typeof m=="number"||typeof m=="boolean"?x[y]=m:ArrayBuffer.isView(m)?x[y]=m.slice():x[y]=m.clone(),!0;{const w=x[y];if(typeof m=="number"||typeof m=="boolean"){if(w!==m)return x[y]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(w.equals(m)===!1)return w.copy(m),!0}}return!1}function g(m){const x=m.uniforms;let y=0;const w=16;for(let _=0,S=x.length;_<S;_++){const C=Array.isArray(x[_])?x[_]:[x[_]];for(let R=0,L=C.length;R<L;R++){const z=C[R],Y=Array.isArray(z.value)?z.value:[z.value],I=Array.isArray(x[_])||Array.isArray(z.value);let V=y;for(let H=0,W=Y.length;H<W;H++){const B=Y[H],q=M(B,I),J=y%w,pe=J%q.boundary,le=J+pe;y+=pe,le!==0&&w-le<q.storage&&(y+=w-le),H===0&&(V=y),y+=q.storage}const Q=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Q((y-V)/Float32Array.BYTES_PER_ELEMENT),z.__offset=V}}const T=y%w;return T>0&&(y+=w-T),m.__size=y,m.__cache={},this}function M(m,x){const y={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(y.boundary=4,y.storage=4):m.isVector2?(y.boundary=8,y.storage=8):m.isVector3||m.isColor?(y.boundary=16,y.storage=12):m.isVector4?(y.boundary=16,y.storage=16):m.isMatrix3?(y.boundary=16,y.storage=48):m.isMatrix4?(y.boundary=16,y.storage=64):m.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(y.boundary=16,y.storage=m.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",m),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function v(m){const x=m.target;x.removeEventListener("dispose",v),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function f(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:f}}const Eb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pi=null;function Tb(){return Pi===null&&(Pi=new iy(Eb,16,16,_s,zi),Pi.name="DFG_LUT",Pi.minFilter=Dn,Pi.magFilter=Dn,Pi.wrapS=tr,Pi.wrapT=tr,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}class Ab{constructor(e={}){const{canvas:t=j1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Yn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const M=p,v=new Set([tm,em,jp]),f=new Set([Yn,Bi,Ja,Ro,Zp,Jp]),m=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let w=null,T=null;const _=[],S=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let L=!1,z=null,Y=null,I=null,V=null;this._outputColorSpace=Wn;let Q=0,H=0,W=null,B=-1,q=null;const J=new Ut,pe=new Ut;let le=null;const k=new Ke(0);let se=0,me=t.width,ce=t.height,ge=1,Ue=null,et=null;const Te=new Ut(0,0,me,ce),Oe=new Ut(0,0,me,ce);let Ce=!1;const ie=new el,F=new lm;let ve=!1,he=!1;const xe=new St,qe=new U,ke=new Ut,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function oe(){return W===null?ge:1}let P=i;function Ye(A,O){return t.getContext(A,O)}let Be,je,de,rt,Ie,$e,b,E,X,fe,ae,Ae,Re,te,re,Se,N,ne,ee,be,Ee,D,Z;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qp}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",we,!1),P===null){const O="webgl2";if(P=Ye(O,A),P===null)throw Ye(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(A){throw t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",we,!1),pt("WebGLRenderer: "+A.message),A}function ue(){Be=new C2(P),Be.init(),Ee=new gb(P,Be),je=new _2(P,Be,e,Ee),de=new pb(P,Be),je.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),Y=P.createFramebuffer(),I=P.createFramebuffer(),V=P.createFramebuffer(),rt=new N2(P),Ie=new eb,$e=new mb(P,Be,de,Ie,je,Ee,rt),b=new b2(R),E=new DE(P),D=new g2(P,E),X=new P2(P,E,rt,D),fe=new D2(P,X,E,D,rt),ne=new I2(P,je,$e),re=new x2(Ie),ae=new jR(R,b,Be,je,D,re),Ae=new Sb(R,Ie),Re=new nb,te=new lb(Be),N=new m2(R,b,de,fe,g,l),Se=new db(R,fe,je),Z=new wb(P,rt,je,de),ee=new v2(P,Be,rt),be=new L2(P,Be,rt),rt.programs=ae.programs,R.capabilities=je,R.extensions=Be,R.properties=Ie,R.renderLists=Re,R.shadowMap=Se,R.state=de,R.info=rt}M!==Yn&&(C=new F2(M,t.width,t.height,a,r,s));const G=new yb(R,P);this.xr=G,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const A=Be.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Be.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(A){A!==void 0&&(ge=A,this.setSize(me,ce,!1))},this.getSize=function(A){return A.set(me,ce)},this.setSize=function(A,O,j=!0){if(G.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}me=A,ce=O,t.width=Math.floor(A*ge),t.height=Math.floor(O*ge),j===!0&&(t.style.width=A+"px",t.style.height=O+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(me*ge,ce*ge).floor()},this.setDrawingBufferSize=function(A,O,j){me=A,ce=O,ge=j,t.width=Math.floor(A*j),t.height=Math.floor(O*j),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(M===Yn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(Te)},this.setViewport=function(A,O,j,$){A.isVector4?Te.set(A.x,A.y,A.z,A.w):Te.set(A,O,j,$),de.viewport(J.copy(Te).multiplyScalar(oe()).round())},this.getScissor=function(A){return A.copy(Oe)},this.setScissor=function(A,O,j,$){A.isVector4?Oe.set(A.x,A.y,A.z,A.w):Oe.set(A,O,j,$),de.scissor(pe.copy(Oe).multiplyScalar(oe()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(A){de.setScissorTest(Ce=A)},this.setOpaqueSort=function(A){Ue=A},this.setTransparentSort=function(A){et=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,j=!0){let $=0;if(A){let K=!1;if(W!==null){const Le=W.texture.format;K=v.has(Le)}if(K){const Le=W.texture.type,Ge=f.has(Le),Pe=N.getClearColor(),Fe=N.getClearAlpha(),Xe=Pe.r,it=Pe.g,ut=Pe.b;Ge?(m[0]=Xe,m[1]=it,m[2]=ut,m[3]=Fe,P.clearBufferuiv(P.COLOR,0,m)):(x[0]=Xe,x[1]=it,x[2]=ut,x[3]=Fe,P.clearBufferiv(P.COLOR,0,x))}else $|=P.COLOR_BUFFER_BIT}O&&($|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&($|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&P.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),z=A},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",we,!1),N.dispose(),Re.dispose(),te.dispose(),$e.dispose(),Ie.dispose(),b.dispose(),fe.dispose(),X.dispose(),D.dispose(),Z.dispose(),ae.dispose(),G.dispose(),G.removeEventListener("sessionstart",Vi),G.removeEventListener("sessionend",Ri),Vt.stop()};function _e(A){A.preventDefault(),gc("WebGLRenderer: Context Lost."),L=!0}function He(){gc("WebGLRenderer: Context Restored."),L=!1;const A=rt.autoReset,O=Se.enabled,j=Se.autoUpdate,$=Se.needsUpdate,K=Se.type;ue(),rt.autoReset=A,Se.enabled=O,Se.autoUpdate=j,Se.needsUpdate=$,Se.type=K}function we(A){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function st(A){const O=A.target;O.removeEventListener("dispose",st),Et(O)}function Et(A){Pt(A),Ie.remove(A)}function Pt(A){const O=Ie.get(A).programs;O!==void 0&&(O.forEach(function(j){ae.releaseProgram(j)}),A.isShaderMaterial&&ae.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,j,$,K,Le){O===null&&(O=Qe);const Ge=K.isMesh&&K.matrixWorld.determinantAffine()<0,Pe=Vy(A,O,j,$,K);de.setMaterial($,Ge);let Fe=j.index,Xe=1;if($.wireframe===!0){if(Fe=X.getWireframeAttribute(j),Fe===void 0)return;Xe=2}const it=j.drawRange,ut=j.attributes.position;let Ve=it.start*Xe,ct=(it.start+it.count)*Xe;Le!==null&&(Ve=Math.max(Ve,Le.start*Xe),ct=Math.min(ct,(Le.start+Le.count)*Xe)),Fe!==null?(Ve=Math.max(Ve,0),ct=Math.min(ct,Fe.count)):ut!=null&&(Ve=Math.max(Ve,0),ct=Math.min(ct,ut.count));const Wt=ct-Ve;if(Wt<0||Wt===1/0)return;D.setup(K,$,Pe,j,Fe);let Tt,wt=ee;if(Fe!==null&&(Tt=E.get(Fe),wt=be,wt.setIndex(Tt)),K.isMesh)$.wireframe===!0?(de.setLineWidth($.wireframeLinewidth*oe()),wt.setMode(P.LINES)):wt.setMode(P.TRIANGLES);else if(K.isLine){let ln=$.linewidth;ln===void 0&&(ln=1),de.setLineWidth(ln*oe()),K.isLineSegments?wt.setMode(P.LINES):K.isLineLoop?wt.setMode(P.LINE_LOOP):wt.setMode(P.LINE_STRIP)}else K.isPoints?wt.setMode(P.POINTS):K.isSprite&&wt.setMode(P.TRIANGLES);if(K.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))wt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const ln=K._multiDrawStarts,We=K._multiDrawCounts,yn=K._multiDrawCount,gt=Fe?E.get(Fe).bytesPerElement:1,qr=Ie.get($).currentProgram.getUniforms();for(let un=0;un<yn;un++)qr.setValue(P,"_gl_DrawID",un),wt.render(ln[un]/gt,We[un])}else if(K.isInstancedMesh)wt.renderInstances(Ve,Wt,K.count);else if(j.isInstancedBufferGeometry){const ln=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,We=Math.min(j.instanceCount,ln);wt.renderInstances(Ve,Wt,We)}else wt.render(Ve,Wt)};function Gt(A,O,j,$){z!==null&&A.isNodeMaterial&&z.setObject($,A),ve===!0&&re.setState(A,j,!1),A.transparent===!0&&A.side===yi&&A.forceSinglePass===!1?(A.side=An,A.needsUpdate=!0,Oo(A,O,$),A.side=vs,A.needsUpdate=!0,Oo(A,O,$),A.side=yi):Oo(A,O,$)}this.compile=function(A,O,j=null){j===null&&(j=A),z!==null&&z.renderStart(A,O,j),T=te.get(j),T.init(O),S.push(T),j.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),A!==j&&A.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),T.setupLights(),z!==null&&z.updateLights(T.state.lightsArray),he=this.localClippingEnabled,ve=re.init(this.clippingPlanes,he),ve===!0&&re.setGlobalState(this.clippingPlanes,O),z!==null&&Se.render(T.state.shadowsArray,j,O);const $=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Le=K.material;if(Le)if(Array.isArray(Le))for(let Ge=0;Ge<Le.length;Ge++){const Pe=Le[Ge];Gt(Pe,j,O,K),$.add(Pe)}else Gt(Le,j,O,K),$.add(Le)}),T=S.pop(),z!==null&&z.renderEnd(),$},this.compileAsync=function(A,O,j=null){const $=this.compile(A,O,j);return new Promise(K=>{function Le(){if($.forEach(function(Ge){const Fe=Ie.get(Ge).currentProgram;(Fe===void 0||Fe.isReady())&&$.delete(Ge)}),$.size===0){K(A);return}setTimeout(Le,10)}Be.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let xn=null;function Bn(A){xn&&xn(A)}function Vi(){Vt.stop()}function Ri(){Vt.start()}const Vt=new Sy;Vt.setAnimationLoop(Bn),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(A){xn=A,G.setAnimationLoop(A),A===null?Vt.stop():Vt.start()},G.addEventListener("sessionstart",Vi),G.addEventListener("sessionend",Ri),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;z!==null&&z.renderStart(A,O);const j=G.enabled===!0&&G.isPresenting===!0,$=C!==null&&(W===null||j)&&C.begin(R,W);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(G.cameraAutoUpdate===!0&&G.updateCamera(O),O=G.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,O,W),T=te.get(A,S.length),T.init(O),T.state.textureUnits=$e.getTextureUnits(),S.push(T),xe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?F.setFromArrayCamera(O):ie.setFromProjectionMatrix(xe,Si,O.reversedDepth),he=this.localClippingEnabled,ve=re.init(this.clippingPlanes,he),w=Re.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,G.enabled===!0&&G.isPresenting===!0){const Ge=R.xr.getDepthSensingMesh();Ge!==null&&zn(Ge,O,-1/0,R.sortObjects)}zn(A,O,0,R.sortObjects),w.finish(),z!==null&&z.updateLights(T.state.lightsArray),R.sortObjects===!0&&w.sort(Ue,et),Ze=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Ze&&N.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ve===!0&&re.beginShadows();const K=T.state.shadowsArray;if(Se.render(K,A,O),ve===!0&&re.endShadows(),($&&C.hasRenderPass())===!1){const Ge=w.opaque,Pe=w.transmissive;if(T.setupLights(),O.isArrayCamera){const Fe=O.cameras;if(Pe.length>0)for(let Xe=0,it=Fe.length;Xe<it;Xe++){const ut=Fe[Xe];jn(Ge,Pe,A,ut)}Ze&&N.render(A);for(let Xe=0,it=Fe.length;Xe<it;Xe++){const ut=Fe[Xe];ui(w,A,ut,ut.viewport)}}else Pe.length>0&&jn(Ge,Pe,A,O),Ze&&N.render(A),ui(w,A,O)}W!==null&&H===0&&($e.updateMultisampleRenderTarget(W),$e.updateRenderTargetMipmap(W)),$&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,O),D.resetDefaultState(),B=-1,q=null,S.pop(),S.length>0?(T=S[S.length-1],$e.setTextureUnits(T.state.textureUnits),ve===!0&&re.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,z!==null&&z.renderEnd()};function zn(A,O,j,$){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){const Ge=O.isArrayCamera?F:ie;if(!A.frustumCulled||A.intersectsFrustum(Ge)){$&&ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(xe);const Pe=fe.update(A),Fe=A.material;Fe.visible&&w.push(A,Pe,Fe,j,ke.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){const Ge=O.isArrayCamera?F:ie;if(!A.frustumCulled||A.intersectsFrustum(Ge)){const Pe=fe.update(A),Fe=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ke.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),ke.copy(Pe.boundingSphere.center)),ke.applyMatrix4(A.matrixWorld).applyMatrix4(xe)),Array.isArray(Fe)){const Xe=Pe.groups;for(let it=0,ut=Xe.length;it<ut;it++){const Ve=Xe[it],ct=Fe[Ve.materialIndex];ct&&ct.visible&&w.push(A,Pe,ct,j,ke.z,Ve,O)}}else Fe.visible&&w.push(A,Pe,Fe,j,ke.z,null,O)}}}const Le=A.children;for(let Ge=0,Pe=Le.length;Ge<Pe;Ge++)zn(Le[Ge],O,j,$)}function ui(A,O,j,$){const{opaque:K,transmissive:Le,transparent:Ge}=A;T.setupLightsView(j),ve===!0&&re.setGlobalState(R.clippingPlanes,j),$&&de.viewport(J.copy($)),K.length>0&&ci(K,O,j),Le.length>0&&ci(Le,O,j),Ge.length>0&&ci(Ge,O,j),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function jn(A,O,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[$.id]===void 0){const Ve=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[$.id]=new Oi(1,1,{generateMipmaps:!0,type:Ve?zi:Yn,minFilter:Pr,samples:Math.max(4,je.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}const Le=T.state.transmissionRenderTarget[$.id],Ge=$.viewport||J;Le.setSize(Ge.z*R.transmissionResolutionScale,Ge.w*R.transmissionResolutionScale);const Pe=R.getRenderTarget(),Fe=R.getActiveCubeFace(),Xe=R.getActiveMipmapLevel();R.setRenderTarget(Le),R.getClearColor(k),se=R.getClearAlpha(),se<1&&R.setClearColor(16777215,.5),R.clear(),Ze&&N.render(j);const it=R.toneMapping;R.toneMapping=ir;const ut=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),T.setupLightsView($),ve===!0&&re.setGlobalState(R.clippingPlanes,$),ci(A,j,$),$e.updateMultisampleRenderTarget(Le),$e.updateRenderTargetMipmap(Le),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let ct=0,Wt=O.length;ct<Wt;ct++){const Tt=O[ct],{object:wt,geometry:ln,material:We,group:yn}=Tt;if(We.side===yi&&wt.layers.test($.layers)){const gt=We.side;We.side=An,We.needsUpdate=!0,Sm(wt,j,$,ln,We,yn),We.side=gt,We.needsUpdate=!0,Ve=!0}}Ve===!0&&($e.updateMultisampleRenderTarget(Le),$e.updateRenderTargetMipmap(Le))}R.setRenderTarget(Pe,Fe,Xe),R.setClearColor(k,se),ut!==void 0&&($.viewport=ut),R.toneMapping=it}function ci(A,O,j){const $=O.isScene===!0?O.overrideMaterial:null;for(let K=0,Le=A.length;K<Le;K++){const Ge=A[K],{object:Pe,geometry:Fe,group:Xe}=Ge;let it=Ge.material;it.allowOverride===!0&&$!==null&&(it=$),Pe.layers.test(j.layers)&&Sm(Pe,O,j,Fe,it,Xe)}}function Sm(A,O,j,$,K,Le){z!==null&&K.isNodeMaterial&&z.setObject(A,K),A.onBeforeRender(R,O,j,$,K,Le),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(R,O,j,$,A,Le),K.transparent===!0&&K.side===yi&&K.forceSinglePass===!1?(K.side=An,K.needsUpdate=!0,R.renderBufferDirect(j,O,$,K,A,Le),K.side=vs,K.needsUpdate=!0,R.renderBufferDirect(j,O,$,K,A,Le),K.side=yi):R.renderBufferDirect(j,O,$,K,A,Le),A.onAfterRender(R,O,j,$,K,Le)}function wm(A){let O=0;for(const j of A)j.texture!==null&&O++;return O}function Oo(A,O,j){O.isScene!==!0&&(O=Qe);const $=Ie.get(A),K=T.state.lights,Le=T.state.shadowsArray,Ge=K.state.version,Pe=ae.getParameters(A,K.state,Le,O,j,T.state.lightProbeGridArray),Fe=ae.getProgramCacheKey(Pe);let Xe=$.programs;$.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,$.fog=O.fog;const it=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;$.envMap=b.get(A.envMap||$.environment,it),$.envMapRotation=$.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Xe===void 0&&(A.addEventListener("dispose",st),Xe=new Map,$.programs=Xe,$.programVariants=new Map);let ut=Xe.get(Fe);if(ut!==void 0){if($.currentProgram===ut&&$.lightsStateVersion===Ge)return Tm(A,Pe),ut}else Pe.uniforms=ae.getUniforms(A),z!==null&&A.isNodeMaterial&&z.build(A,j,Pe),A.onBeforeCompile(Pe,R),ut=ae.acquireProgram(Pe,Fe),Xe.set(Fe,ut),$.uniforms=Pe.uniforms;const Ve=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ve.clippingPlanes=re.uniform),Tm(A,Pe),$.needsLights=Xy(A),$.lightsStateVersion=Ge,$.needsLights&&(Ve.ambientLightColor.value=K.state.ambient,Ve.lightProbe.value=K.state.probe,Ve.sunLights.value=K.state.sun,Ve.sunLightShadows.value=K.state.sunShadow,Ve.directionalLights.value=K.state.directional,Ve.directionalLightShadows.value=K.state.directionalShadow,Ve.spotLights.value=K.state.spot,Ve.spotLightShadows.value=K.state.spotShadow,Ve.rectAreaLights.value=K.state.rectArea,Ve.ltc_1.value=K.state.rectAreaLTC1,Ve.ltc_2.value=K.state.rectAreaLTC2,Ve.pointLights.value=K.state.point,Ve.pointLightShadows.value=K.state.pointShadow,Ve.hemisphereLights.value=K.state.hemi,Ve.sunShadowMatrix.value=K.state.sunShadowMatrix,Ve.sunShadowCascade.value=K.state.sunShadowCascade,Ve.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ve.spotLightMatrix.value=K.state.spotLightMatrix,Ve.spotLightMap.value=K.state.spotLightMap,Ve.pointShadowMatrix.value=K.state.pointShadowMatrix),$.numLightProbeGrids=wm(T.state.lightProbeGridArray),$.currentProgram=ut,$.uniformsList=null,ut}function Gy(A,O,j,$,K){const Le=Ie.get(A),Ge=Le.currentProgram.id+","+$+","+K;let Pe=Le.programVariants.get(Ge);return Pe===void 0?(Pe=Oo(A,O,j),Le.programVariants.set(Ge,Pe)):(Le.currentProgram=Pe,Le.uniformsList=null,Le.outputColorSpace=$,Le.toneMapping=K),Pe}function Em(A){if(A.uniformsList===null){const O=A.currentProgram.getUniforms();A.uniformsList=ku.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Tm(A,O){const j=Ie.get(A);j.outputColorSpace=O.outputColorSpace,j.batching=O.batching,j.batchingColor=O.batchingColor,j.instancing=O.instancing,j.instancingColor=O.instancingColor,j.instancingMorph=O.instancingMorph,j.skinning=O.skinning,j.morphTargets=O.morphTargets,j.morphNormals=O.morphNormals,j.morphColors=O.morphColors,j.morphTargetsCount=O.morphTargetsCount,j.numClippingPlanes=O.numClippingPlanes,j.numIntersection=O.numClipIntersection,j.vertexAlphas=O.vertexAlphas,j.vertexTangents=O.vertexTangents,j.toneMapping=O.toneMapping}function Vy(A,O,j,$,K){O.isScene!==!0&&(O=Qe),$e.resetTextureUnits();const Le=O.fog,Ge=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?O.environment:null,Pe=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ht.workingColorSpace,Fe=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Xe=b.get($.envMap||Ge,Fe),it=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ut=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ve=!!j.morphAttributes.position,ct=!!j.morphAttributes.normal,Wt=!!j.morphAttributes.color;let Tt=ir;$.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Tt=R.toneMapping);const wt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ln=wt!==void 0?wt.length:0,We=Ie.get($),yn=T.state.lights;if(ve===!0&&(he===!0||A!==q)){const Nt=A===q&&$.id===B;re.setState($,A,Nt)}let gt=!1,qr=!1;$.version===We.__version?We.needsLights&&We.lightsStateVersion!==yn.state.version||K.isBatchedMesh&&We.batching===!1||!K.isBatchedMesh&&We.batching===!0||K.isBatchedMesh&&We.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&We.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&We.instancing===!1||!K.isInstancedMesh&&We.instancing===!0||K.isSkinnedMesh&&We.skinning===!1||!K.isSkinnedMesh&&We.skinning===!0||K.isInstancedMesh&&We.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&We.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&We.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&We.instancingMorph===!1&&K.morphTexture!==null||We.envMap!==Xe||$.fog===!0&&We.fog!==Le||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==re.numPlanes||We.numIntersection!==re.numIntersection)||We.vertexAlphas!==it||We.vertexTangents!==ut||We.morphTargets!==Ve||We.morphNormals!==ct||We.morphColors!==Wt||We.morphTargetsCount!==ln||We.numLightProbeGrids!==wm(T.state.lightProbeGridArray)?gt=!0:(We.outputColorSpace!==Pe||We.toneMapping!==Tt)&&(qr=!0):(gt=!0,We.__version=$.version);let un=We.currentProgram;(gt===!0||qr===!0)&&(un=qr===!0?Gy($,O,K,Pe,Tt):Oo($,O,K),z&&$.isNodeMaterial&&z.onUpdateProgram($,un,We));let vl=!1,dr=!1,$r=!1;const dt=un.getUniforms(),tn=We.uniforms;if(de.useProgram(un.program)&&(vl=!0,dr=!0,$r=!0),$.id!==B&&(B=$.id,dr=!0),vl||q!==A){de.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),dt.setValue(P,"projectionMatrix",A.projectionMatrix),dt.setValue(P,"viewMatrix",A.matrixWorldInverse);const Jt=dt.map.cameraPosition;Jt!==void 0&&Jt.setValue(P,qe.setFromMatrixPosition(A.matrixWorld)),je.logarithmicDepthBuffer&&dt.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&dt.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,dr=!0,$r=!0)}if(We.needsLights&&(yn.state.sunShadowMap.length>0&&dt.setValue(P,"sunShadowMap",yn.state.sunShadowMap,$e),yn.state.directionalShadowMap.length>0&&dt.setValue(P,"directionalShadowMap",yn.state.directionalShadowMap,$e),yn.state.spotShadowMap.length>0&&dt.setValue(P,"spotShadowMap",yn.state.spotShadowMap,$e),yn.state.pointShadowMap.length>0&&dt.setValue(P,"pointShadowMap",yn.state.pointShadowMap,$e)),K.isSkinnedMesh){dt.setOptional(P,K,"bindMatrix"),dt.setOptional(P,K,"bindMatrixInverse");const Nt=K.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),dt.setValue(P,"boneTexture",Nt.boneTexture,$e))}K.isBatchedMesh&&(dt.setOptional(P,K,"batchingTexture"),dt.setValue(P,"batchingTexture",K._matricesTexture,$e),dt.setOptional(P,K,"batchingIdTexture"),dt.setValue(P,"batchingIdTexture",K._indirectTexture,$e),dt.setOptional(P,K,"batchingColorTexture"),K._colorsTexture!==null&&dt.setValue(P,"batchingColorTexture",K._colorsTexture,$e));const hi=j.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&ne.update(K,j,un),(dr||We.receiveShadow!==K.receiveShadow)&&(We.receiveShadow=K.receiveShadow,dt.setValue(P,"receiveShadow",K.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&O.environment!==null&&(tn.envMapIntensity.value=O.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Tb()),dr){if(dt.setValue(P,"toneMappingExposure",R.toneMappingExposure),We.needsLights&&Wy(tn,$r),Le&&$.fog===!0&&Ae.refreshFogUniforms(tn,Le),Ae.refreshMaterialUniforms(tn,$,ge,ce,T.state.transmissionRenderTarget[A.id]),We.needsLights&&We.numLightProbeGrids>0){const Nt=y;let Jt=0;for(const Wi of T.state.lightProbeGridArray)Wi.texture!==null&&(Nt.textures[Jt]=Wi.texture,Nt.min[Jt]=Wi.boundingBox.min,Nt.max[Jt]=Wi.boundingBox.max,Nt.resolution[Jt]=Wi.resolution,Jt++);for(const Wi in Nt)Nt[Wi].length=Jt;tn.probesSH.value=Nt.textures,tn.probesMin.value=Nt.min,tn.probesMax.value=Nt.max,tn.probesResolution.value=Nt.resolution}ku.upload(P,Em(We),tn,$e)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ku.upload(P,Em(We),tn,$e),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&dt.setValue(P,"center",K.center),dt.setValue(P,"modelViewMatrix",K.modelViewMatrix),dt.setValue(P,"normalMatrix",K.normalMatrix),dt.setValue(P,"modelMatrix",K.matrixWorld),$.uniformsGroups!==void 0){const Nt=$.uniformsGroups;for(let Jt=0,Wi=Nt.length;Jt<Wi;Jt++){const Rm=Nt[Jt];Z.update(Rm,un),Z.bind(Rm,un)}}return un}function Wy(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Xy(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,O,j){const $=Ie.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ie.get(A.texture).__webglTexture=O,Ie.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){const j=Ie.get(A);j.__webglFramebuffer=O,j.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,j=0){W=A,Q=O,H=j;let $=null,K=!1,Le=!1;if(A){const Pe=Ie.get(A);if(Pe.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(P.FRAMEBUFFER,Pe.__webglFramebuffer),J.copy(A.viewport),pe.copy(A.scissor),le=A.scissorTest,de.viewport(J),de.scissor(pe),de.setScissorTest(le),B=-1;return}else if(Pe.__webglFramebuffer===void 0)$e.setupRenderTarget(A);else if(Pe.__hasExternalTextures)$e.rebindTextures(A,Ie.get(A.texture).__webglTexture,Ie.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const it=A.depthTexture;if(Pe.__boundDepthTexture!==it){if(it!==null&&Ie.has(it)&&(A.width!==it.image.width||A.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(A)}}const Fe=A.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Le=!0);const Xe=Ie.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xe[O])?$=Xe[O][j]:$=Xe[O],K=!0):A.samples>0&&$e.useMultisampledRTT(A)===!1?$=Ie.get(A).__webglMultisampledFramebuffer:Array.isArray(Xe)?$=Xe[j]:$=Xe,J.copy(A.viewport),pe.copy(A.scissor),le=A.scissorTest}else J.copy(Te).multiplyScalar(ge).floor(),pe.copy(Oe).multiplyScalar(ge).floor(),le=Ce;if(j!==0&&($=Y),de.bindFramebuffer(P.FRAMEBUFFER,$)&&de.drawBuffers(A,$),de.viewport(J),de.scissor(pe),de.setScissorTest(le),K){const Pe=Ie.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,Pe.__webglTexture,j)}else if(Le){const Pe=O;for(let Fe=0;Fe<A.textures.length;Fe++){const Xe=Ie.get(A.textures[Fe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Fe,Xe.__webglTexture,j,Pe)}}else if(A!==null&&j!==0){const Pe=Ie.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Pe.__webglTexture,j)}B=-1};function Am(A){const O=Ie.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=je.textureFormatReadable(A.format),O.__typeReadable=je.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,j,$,K,Le,Ge,Pe=0){if(!(A&&A.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(Fe=Fe[Ge],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){de.bindFramebuffer(P.FRAMEBUFFER,Fe);try{const Xe=A.textures[Pe],it=Xe.format,ut=Xe.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Pe);const Ve=Am(Xe);if(Ve.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-$&&j>=0&&j<=A.height-K&&P.readPixels(O,j,$,K,Ee.convert(it),Ee.convert(ut),Le)}finally{const Xe=W!==null?Ie.get(W).__webglFramebuffer:null;de.bindFramebuffer(P.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(A,O,j,$,K,Le,Ge,Pe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(Fe=Fe[Ge],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(O>=0&&O<=A.width-$&&j>=0&&j<=A.height-K){de.bindFramebuffer(P.FRAMEBUFFER,Fe);const Xe=A.textures[Pe],it=Xe.format,ut=Xe.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Pe);const Ve=Am(Xe);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ct),P.bufferData(P.PIXEL_PACK_BUFFER,Le.byteLength,P.STREAM_READ),P.readPixels(O,j,$,K,Ee.convert(it),Ee.convert(ut),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);const Wt=W!==null?Ie.get(W).__webglFramebuffer:null;de.bindFramebuffer(P.FRAMEBUFFER,Wt);const Tt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ew(P,Tt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ct),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Le),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(ct),P.deleteSync(Tt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,j=0){const $=Math.pow(2,-j),K=Math.floor(A.image.width*$),Le=Math.floor(A.image.height*$),Ge=O!==null?O.x:0,Pe=O!==null?O.y:0;$e.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,j,0,0,Ge,Pe,K,Le),de.unbindTexture()},this.copyTextureToTexture=function(A,O,j=null,$=null,K=0,Le=0){let Ge,Pe,Fe,Xe,it,ut,Ve,ct,Wt;const Tt=A.isCompressedTexture?A.mipmaps[Le]:A.image;if(j!==null)Ge=j.max.x-j.min.x,Pe=j.max.y-j.min.y,Fe=j.isBox3?j.max.z-j.min.z:1,Xe=j.min.x,it=j.min.y,ut=j.isBox3?j.min.z:0;else{const dt=Math.pow(2,-K);Ge=Math.floor(Tt.width*dt),Pe=Math.floor(Tt.height*dt),A.isDataArrayTexture?Fe=Tt.depth:A.isData3DTexture?Fe=Math.floor(Tt.depth*dt):Fe=1,Xe=0,it=0,ut=0}$!==null?(Ve=$.x,ct=$.y,Wt=$.z):(Ve=0,ct=0,Wt=0);const wt=Ee.convert(O.format),ln=Ee.convert(O.type);let We;O.isData3DTexture?($e.setTexture3D(O,0),We=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?($e.setTexture2DArray(O,0),We=P.TEXTURE_2D_ARRAY):($e.setTexture2D(O,0),We=P.TEXTURE_2D),de.activeTexture(P.TEXTURE0),de.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),de.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),de.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);const yn=de.getParameter(P.UNPACK_ROW_LENGTH),gt=de.getParameter(P.UNPACK_IMAGE_HEIGHT),qr=de.getParameter(P.UNPACK_SKIP_PIXELS),un=de.getParameter(P.UNPACK_SKIP_ROWS),vl=de.getParameter(P.UNPACK_SKIP_IMAGES);de.pixelStorei(P.UNPACK_ROW_LENGTH,Tt.width),de.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Tt.height),de.pixelStorei(P.UNPACK_SKIP_PIXELS,Xe),de.pixelStorei(P.UNPACK_SKIP_ROWS,it),de.pixelStorei(P.UNPACK_SKIP_IMAGES,ut);const dr=A.isDataArrayTexture||A.isData3DTexture,$r=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){const dt=Ie.get(A),tn=Ie.get(O),hi=Ie.get(dt.__renderTarget),Nt=Ie.get(tn.__renderTarget);de.bindFramebuffer(P.READ_FRAMEBUFFER,hi.__webglFramebuffer),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Jt=0;Jt<Fe;Jt++)dr&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ie.get(A).__webglTexture,K,ut+Jt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ie.get(O).__webglTexture,Le,Wt+Jt)),P.blitFramebuffer(Xe,it,Xe+Ge,it+Pe,Ve,ct,Ve+Ge,ct+Pe,P.DEPTH_BUFFER_BIT,P.NEAREST);de.bindFramebuffer(P.READ_FRAMEBUFFER,null),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||Ie.has(A)){const dt=Ie.get(A),tn=Ie.get(O);de.bindFramebuffer(P.READ_FRAMEBUFFER,I),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,V);for(let hi=0;hi<Fe;hi++)dr?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,dt.__webglTexture,K,ut+hi):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,dt.__webglTexture,K),$r?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,tn.__webglTexture,Le,Wt+hi):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,tn.__webglTexture,Le),K!==0?P.blitFramebuffer(Xe,it,Xe+Ge,it+Pe,Ve,ct,Ve+Ge,ct+Pe,P.COLOR_BUFFER_BIT,P.NEAREST):$r?P.copyTexSubImage3D(We,Le,Ve,ct,Wt+hi,Xe,it,Ge,Pe):P.copyTexSubImage2D(We,Le,Ve,ct,Xe,it,Ge,Pe);de.bindFramebuffer(P.READ_FRAMEBUFFER,null),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else $r?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(We,Le,Ve,ct,Wt,Ge,Pe,Fe,wt,ln,Tt.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(We,Le,Ve,ct,Wt,Ge,Pe,Fe,wt,Tt.data):P.texSubImage3D(We,Le,Ve,ct,Wt,Ge,Pe,Fe,wt,ln,Tt):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Le,Ve,ct,Ge,Pe,wt,ln,Tt.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Le,Ve,ct,Tt.width,Tt.height,wt,Tt.data):P.texSubImage2D(P.TEXTURE_2D,Le,Ve,ct,Ge,Pe,wt,ln,Tt);de.pixelStorei(P.UNPACK_ROW_LENGTH,yn),de.pixelStorei(P.UNPACK_IMAGE_HEIGHT,gt),de.pixelStorei(P.UNPACK_SKIP_PIXELS,qr),de.pixelStorei(P.UNPACK_SKIP_ROWS,un),de.pixelStorei(P.UNPACK_SKIP_IMAGES,vl),Le===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&P.generateMipmap(We),de.unbindTexture()},this.initRenderTarget=function(A){Ie.get(A).__webglFramebuffer===void 0&&$e.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$e.setTextureCube(A,0):A.isData3DTexture?$e.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$e.setTexture2DArray(A,0):$e.setTexture2D(A,0),de.unbindTexture()},this.resetState=function(){Q=0,H=0,W=null,de.reset(),D.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}class Rb extends am{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new rn;e.deleteAttribute("uv");const t=new nt({side:An}),i=new nt,r=new dm(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new ft(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new pl(e,i,6),a=new kt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const l=new ft(e,Vs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const u=new ft(e,Vs(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const c=new ft(e,Vs(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);const h=new ft(e,Vs(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const d=new ft(e,Vs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const p=new ft(e,Vs(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Vs(n){return new vy({color:0,emissive:16777215,emissiveIntensity:n})}const Nn=30,us=11,bb=21,cs=[{from:0,caption:"HOLD ON!",yoink:"YOINK!",moon:1,worth:50},{from:6,caption:"CHEF HELPS!",yoink:"DOUBLE YOINK!",moon:1.2,worth:60},{from:12,caption:"NOW GRANDMA!",yoink:"TRIPLE YOINK!",moon:1.45,worth:80},{from:18,caption:"AND A HORSE!",yoink:"HORSE YOINK!",moon:1.75,worth:100},{from:24,caption:"BIG BUTLER!",yoink:"MEGA YOINK!",moon:2.1,worth:150}];function Iy(n){let e=0;return cs.forEach(({from:t},i)=>{n>=t&&(e=i)}),e}const Mc=(bb-us)/Nn,Cb=n=>us+Mc*Math.min(Nn,n),Sc=n=>us*n+Mc*n*n/2,Dy=n=>n<=0?0:(Math.sqrt(us*us+2*Mc*n)-us)/Mc,Uy=n=>196*Math.pow(2,n/12),Cn=Uy,Yg=[12,16,19,16,12,16,19,21,19,16,12,16,14,12,9,7,12,17,21,17,12,17,21,24,21,17,12,17,16,14,12,9,12,16,19,16,12,16,19,21,24,21,19,16,19,16,14,12,14,18,21,18,14,18,21,24,23,null,19,null,14,null,null,7],Zh=[0,5,0,7],qg=[12,16,19,24,19,24,28],$g=[7,6,5,4];function Pb(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.gain.value=0,i.connect(t);const r=e.createGain();r.gain.value=.8,r.connect(t);const s=e.createBuffer(1,e.sampleRate,e.sampleRate),o=s.getChannelData(0);for(let f=0;f<o.length;f+=1)o[f]=Math.random()*2-1;const a=e.createBufferSource();a.buffer=s,a.loop=!0;const l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=300,l.Q.value=.6;const u=e.createGain();u.gain.value=0,a.connect(l).connect(u).connect(t),a.start();const c=(f,m,x,y,w,T,_,S=.005)=>{const C=e.createOscillator();C.type=m,C.frequency.setValueAtTime(y,x),C.frequency.exponentialRampToValueAtTime(Math.max(20,w),x+T);const R=e.createGain();R.gain.setValueAtTime(1e-4,x),R.gain.exponentialRampToValueAtTime(_,x+S),R.gain.exponentialRampToValueAtTime(1e-4,x+T),C.connect(R).connect(f),C.start(x),C.stop(x+T+.02)},h=(f,m,x,y,w,T,_)=>{const S=e.createBufferSource();S.buffer=s,S.loop=!0;const C=e.createBiquadFilter();C.type=m,C.frequency.setValueAtTime(y,x),C.frequency.exponentialRampToValueAtTime(Math.max(30,w),x+T);const R=e.createGain();R.gain.setValueAtTime(_,x),R.gain.exponentialRampToValueAtTime(1e-4,x+T),S.connect(C).connect(R).connect(f),S.start(x,Math.random()*.5),S.stop(x+T+.02)},d=(f,m,x,y)=>{const w=e.createOscillator();w.type="sawtooth",w.frequency.setValueAtTime(m*.6,f),w.frequency.exponentialRampToValueAtTime(m*2.1,f+x*.35),w.frequency.exponentialRampToValueAtTime(m*1.3,f+x);const T=e.createOscillator();T.frequency.value=17;const _=e.createGain();_.gain.setValueAtTime(m*.5,f),_.gain.exponentialRampToValueAtTime(1,f+x),T.connect(_).connect(w.frequency);const S=e.createBiquadFilter();S.type="lowpass",S.frequency.value=m*6;const C=e.createGain();C.gain.setValueAtTime(y,f),C.gain.exponentialRampToValueAtTime(1e-4,f+x),w.connect(S).connect(C).connect(r),w.start(f),T.start(f),w.stop(f+x+.02),T.stop(f+x+.02)};let p=0,g=0,M=!1;const v=(f,m,x)=>{const y=_=>Uy(_+x),w=Math.floor(p/16)%4,T=Yg[p%Yg.length];if(T!==null&&(c(i,"sawtooth",f,y(T),y(T)*.995,.16,.085),c(i,"triangle",f,y(T+12),y(T+12),.09,.07)),p%4===0){const _=Zh[w]-24+(p%8===0?0:-5);c(i,"triangle",f,y(_)*1.04,y(_),.24,.42,.012),c(i,"square",f,y(_),y(_),.13,.05),c(i,"sine",f,120,45,.12,.3)}if(p%4===2){h(i,"highpass",f,1800,1400,.07,.16);for(const _ of[4,7])c(i,"square",f,y(Zh[w]+_),y(Zh[w]+_),.07,.035)}if(x>0&&p%8===4)for(const _ of[0,.012,.026])h(i,"bandpass",f+_,1500,1100,.08,.3);x>1&&p%4===0&&(c(i,"square",f,845,840,.09,.05),c(i,"square",f,565,560,.09,.05)),x>2&&p%4!==3&&c(i,"sine",f,p%4===0?420:330,150,.05,.24),m>.4&&p%2===1&&h(i,"highpass",f,6e3,6e3,.03,.08),p+=1};return{update(f,m,x,y,w){const T=e.currentTime;m&&!M&&(p=0,g=T+.05),M=m;const _=1-Math.exp(-f*8);if(i.gain.value+=((m?.62:0)-i.gain.value)*_,u.gain.value+=((m?.09+x*.09+y*.12:0)-u.gain.value)*_,l.frequency.value=260+x*240+y*300,!!m)for(g<T-.3&&(g=T);g<T+.12;)v(g,x,w),g+=60/(122+x*52)/4},play(f,m=0){const x=e.currentTime;switch(f){case"creak":c(r,"sawtooth",x,90,210,.4,.1,.1),c(r,"square",x,340,620,.38,.045,.2);break;case"yoink":d(x,150,.55,.42),h(r,"bandpass",x,500,2600,.22,.6);break;case"act":h(r,"highpass",x,7e3,2600,.7,.5),[0,4,7,12].forEach((y,w)=>c(r,"sawtooth",x+w*.06,Cn(y+m),Cn(y+m),w===3?.42:.1,.13)),c(r,"sine",x,150,40,.4,.6);break;case"horse":for(let y=0;y<9;y+=1){const w=1180*Math.pow(.91,y);c(r,"sawtooth",x+.1+y*.075,w*1.13,w*.9,.085,.15,.012)}h(r,"bandpass",x+.8,1700,420,.35,.3);break;case"boing":d(x,240,.34,.3);break;case"count":c(r,"square",x,660+m*110,660+m*110,.12,.14),c(r,"triangle",x,1320+m*220,1320+m*220,.2,.16);break;case"rank":[0,5,9].forEach((y,w)=>c(r,"triangle",x+w*.06,Cn(24+y),Cn(24+y),.18,.16));break;case"miss":c(r,"triangle",x,300,190,.14,.18);break;case"held":c(r,"square",x,520,520,.08,.09),c(r,"square",x+.08,780,780,.14,.09);break;case"buck":c(r,"sine",x,130,48,.16,.36),h(r,"lowpass",x,700,200,.1,.24);break;case"moon":c(r,"triangle",x,Cn(19+m*2),Cn(19+m*2),.16,.26),c(r,"sine",x+.05,Cn(26+m*2),Cn(26+m*2),.34,.24),h(r,"highpass",x,3e3,5200,.09,.2);break;case"swipe":h(r,"bandpass",x,700,2400,.16,.42);break;case"topple":c(r,"sine",x,95,34,.5,.55),h(r,"lowpass",x,1100,130,.5,.6);break;case"splat":c(r,"square",x,240,60,.2,.2),h(r,"lowpass",x,2600,240,.3,.8);break;case"fall":c(r,"sine",x,1250,170,.8,.32,.02),c(r,"triangle",x,1258,172,.8,.12,.02);break;case"thud":c(r,"sine",x,120,36,.3,.7),h(r,"lowpass",x,900,90,.25,.8),$g.forEach((y,w)=>{const T=w===$g.length-1;c(r,"sawtooth",x+.3+w*.2,Cn(y-12),Cn(y-12)*(T?.88:.99),T?.7:.19,.17,.02)});break;case"win":qg.forEach((y,w)=>{c(r,"square",x+w*.1,Cn(y),Cn(y),w===qg.length-1?.6:.12,.1),c(r,"triangle",x+w*.1,Cn(y-12),Cn(y-12),.16,.2)});break;case"go":c(r,"square",x,440,440,.08,.1),c(r,"square",x+.1,660,880,.2,.12);break}}}}function Bu(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new _n;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const h=n[c];let d=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(h.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,g,c),u+=g}}if(t){let c=0;const h=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+c);c+=n[d].attributes.position.count}l.setIndex(h)}for(const c in s){const h=Kg(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in o){const h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<h;++d){const p=[];for(let M=0;M<o[c].length;++M)p.push(o[c][M][d]);const g=Kg(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}}return l}function Kg(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new ki(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const h=l/t;for(let d=0,p=c.count;d<p;d++)for(let g=0;g<t;g++){const M=c.getComponent(d,g);a.setComponent(d+h,g,M)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}const Pn=12,Zd=7.6,gi=6.4,sl=n=>(n+.5)*Pn,Fy=n=>1+.3*Math.min(1,Dy(sl(n))/Nn),mm=n=>gi*Fy(n)+1.5-Zd,uu=Sc(Nn)+24,na=3.4,Jh=1.5;function Lb(n){const e=[];let t=8,i=n()<.5?-1:1;for(;(t+1)*Pn<uu;){e.push({slot:t,side:i});const a=t*Pn/uu,l=Math.max(3,Math.round(5-a*2.4+n()));t+=l,n()<(l>3?.7:.2)&&(i=-i)}const r=[];let s=(n()<.5?-1:1)*1.6,o=20;for(;o<uu-12;){const a=3+Math.floor(n()*2),l=(n()-.5)*1.6;for(let c=0;c<a&&o<uu-12;c+=1){const h=e.find(M=>Math.abs((M.slot+.5)*Pn-o)<9),d=Iy(Dy(o));h?s=-h.side*Math.min(na,Math.max(mm(h.slot)+.5,Math.abs(s))):d===cs.length-1&&Math.abs(s)<2?s=s<0?-2:2:Math.abs(s)<Jh&&(s=s<0?-Jh:Jh);const{moon:p,worth:g}=cs[d];r.push({at:o,x:s,y:3.55+(p-1)*.75+n()*.35,size:p,worth:g}),s=Math.max(-na,Math.min(na,s+l)),o+=4.6+d*.5}o+=5+n()*4;const u=1.6+n()*1.8;s+=s>na-u?-u:s<u-na?u:n()<.5?-u:u}return{moons:r,falls:e}}const Zg=4.2,La=1.45,Nb=3.5,Ib=1,Db=2,Ub=6.2,Jg=2.3,Fb=14,Ob=1e3,kb=1.05,Bb=2.4,zb=.4,Hb=.75,Gb=3.2,Vb=5;class Qg{constructor(e,t){this.random=e,this.events=t,this.time=0,this.slip=0,this.slipSpeed=0,this.lean=0,this.rugX=0,this.rugSpeed=0,this.travelled=0,this.speed=us,this.shove=0,this.kick=0,this.pullPhase="rest",this.pullSide=1,this.pullLeft=Jg,this.pullAt=0,this.score=0,this.moons=0,this.combo=0,this.bestCombo=0,this.run=0,this.pullsHeld=0,this.bumps=0,this.saves=0,this.act=0,this.lungeLeft=0,this.over=!1,this.taken=new Set,this.pullLength=Jg,this.comboLeft=0,this.sameSide=0,this.stillFor=0,this.lungeRest=0,this.lungeEmpty=!1,this.heldIn=0,this.savedRest=0,this.slippedUp=!1,this.points=0,this.buckPhase=0,this.nextMoon=0,this.nextCandle=0,this.nextFall=0,this.phaseA=e()*6.28,this.phaseB=e()*6.28,this.pullSide=e()<.5?-1:1,this.course=Lb(e)}get heat(){return Math.min(1,this.time/Nn)}get riderX(){return this.rugX+this.slip*La*.8}step(e,t,i){if(this.over)return;this.time+=e;const r=this.heat;this.speed=Cb(this.time),this.travelled=Sc(this.time);const s=Math.ceil(Nn-this.time);s<=3&&s>0&&s<Math.ceil(Nn-this.time+e)&&this.events.count(s),Iy(this.time)>this.act&&(this.act+=1,this.events.act(this.act)),this.lean+=(t-this.lean)*Math.min(1,e*11),this.stillFor=Math.abs(t)<.1?this.stillFor+e:0;const o=this.stillFor>5?2:1,a=Math.min(1,Math.max(0,(this.time-.8)/1.5)),l=Math.sin(this.time*2.3+this.phaseA)*.6+Math.sin(this.time*3.7+this.phaseB)*.4;this.shove=l*(.55+r*1.3)*a*o,this.buckPhase+=e*(1.5+r*1.1),this.kick=Math.max(0,this.kick-e*3.2),this.buckPhase>=1&&(this.buckPhase-=1,this.kick=1,this.events.buck()),this.pull(e,r,o);const u=this.shove+this.slip*Ib+this.lean*Nb-this.slipSpeed*Db;if(this.slipSpeed+=u*e,this.slip+=this.slipSpeed*e,this.savedRest=Math.max(0,this.savedRest-e),this.time<Fb&&Math.abs(this.slip)>.96){const h=Math.sign(this.slip);this.slip=h*.96,this.slipSpeed=-h*1.7,this.combo=0,this.slippedUp=!0,this.savedRest===0&&(this.saves+=1,this.savedRest=1.6,this.events.saved(h))}this.rugSpeed+=(this.lean*Ub-this.rugSpeed)*Math.min(1,e*7),this.rugX+=this.rugSpeed*e,Math.abs(this.rugX)>Zg&&(this.rugX=Math.sign(this.rugX)*Zg,this.rugSpeed=0),this.lungeRest=Math.max(0,this.lungeRest-e);const c=this.lungeLeft>0;this.lungeLeft=Math.max(0,this.lungeLeft-e),c&&this.lungeLeft===0&&this.lungeEmpty&&this.events.missed(),i&&this.lungeRest===0&&(this.lungeLeft=zb,this.lungeRest=Hb,this.lungeEmpty=!0,this.events.lunge()),this.passMoons(),this.passCandles(),this.combo>0&&(this.comboLeft-=e,this.comboLeft<=0&&(this.combo=0)),this.points+=e*10,this.score=Math.floor(this.points),Math.abs(this.slip)>1?(this.over=!0,this.events.fell(Math.sign(this.slip))):this.time>=Nn&&(this.over=!0,this.points+=Ob,this.score=Math.floor(this.points),this.events.lasted())}pull(e,t,i){this.pullLeft-=e,this.pullLeft<=0&&(this.pullPhase==="rest"?(this.sameSide>=2||this.random()<.6?(this.pullSide=-this.pullSide,this.sameSide=1):this.sameSide+=1,this.enter("windup",.62-t*.2),this.events.windup(this.pullSide)):this.pullPhase==="windup"?(this.enter("pull",.5),this.slippedUp=!1,this.events.pull(this.pullSide)):(this.enter("rest",2.1-t*1.15+this.random()*.5),this.heldIn=.35)),this.pullAt=1-Math.max(0,this.pullLeft)/this.pullLength,this.pullPhase==="pull"&&(this.shove+=this.pullSide*Math.sin(this.pullAt*Math.PI)*(3.1+t*3.6)*i),this.heldIn>0&&(this.heldIn-=e,this.heldIn<=0&&!this.slippedUp&&Math.abs(this.slip)<1&&(this.pullsHeld+=1,this.points+=50,this.events.held(50)))}enter(e,t){this.pullPhase=e,this.pullLeft=t,this.pullLength=t,this.pullAt=0}passMoons(){const{moons:e}=this.course,t=this.lungeLeft>0?Bb:kb,i=this.lungeLeft>0?2.2:.6;for(let r=this.nextMoon;r<e.length;r+=1){const s=e[r].at-this.travelled;if(s>i)break;if(s<-.8){this.nextMoon=r+1;continue}if(this.taken.has(r)||Math.abs(e[r].x-this.riderX)>t+(e[r].size-1)*.35)continue;this.taken.add(r),this.moons+=1,this.run=this.combo===0?1:this.run+1,this.lungeEmpty=!1,this.combo=Math.min(Vb,this.combo+1),this.bestCombo=Math.max(this.bestCombo,this.combo),this.comboLeft=Gb;const o=e[r].worth*this.combo;this.points+=o,this.events.moon(r,o)}}passCandles(){const{falls:e}=this.course;for(;this.nextFall<e.length&&sl(e[this.nextFall].slot)-this.travelled<Oy;)this.events.toppled(e[this.nextFall].side),this.nextFall+=1;for(;this.nextCandle<e.length&&sl(e[this.nextCandle].slot)-this.travelled<1;){const{side:t,slot:i}=e[this.nextCandle];this.nextCandle+=1,!(this.rugX*t<-mm(i))&&(this.bumps+=1,this.combo=0,this.kick=1,this.slipSpeed+=(this.slip===0?-t:Math.sign(this.slip))*1.15,this.events.bumped(t))}}}const cu=62,hu=46,Oy=33,Jd=[[0,"Carpet Burn"],[1500,"Doormat Deputy"],[3e3,"Lint Lassoer"],[5e3,"Shag Wrangler"],[8e3,"Tassel Tamer"],[12e3,"Sheriff of Shagpile"],[17e3,"Rug Whisperer"]];function jg(n){let e=0;return Jd.forEach(([t],i)=>{n>=t&&(e=i)}),e}function fr(n,e,t,i,r=!0){const s=n.canvas2d(e,t),o=s.getContext("2d");o&&i(o,e,t);const a=new Gw(s);return r&&(a.colorSpace=Wn),a.anisotropy=8,a}function Es(n,e,t,i,r){for(let s=0;s<i;s+=1){const o=Math.random()<.5?0:255;n.fillStyle=`rgba(${o}, ${o}, ${o}, ${(Math.random()*r).toFixed(3)})`,n.fillRect(Math.random()*e,Math.random()*t,1+Math.random()*2,1+Math.random()*2)}}function Rr(n,e,t,i,r,s){n.fillStyle=s,n.beginPath(),n.moveTo(e,t-r),n.lineTo(e+i,t),n.lineTo(e,t+r),n.lineTo(e-i,t),n.closePath(),n.fill()}function ky(n,e,t,i,r,s,o,a){n.font=`900 ${r}px Rockwell, "Roboto Slab", Georgia, "Times New Roman", serif`,n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=r*.2,n.strokeStyle=a,n.strokeText(e,t,i,s),n.fillStyle=o,n.fillText(e,t,i,s)}function Wb(n){return fr(n,512,720,(e,t,i)=>{const r=[[0,"#5a1022"],[14,"#f0c25a"],[22,"#17335c"],[70,"#f0c25a"],[78,"#a81c2e"]];for(const[l,u]of r)e.fillStyle=u,e.fillRect(l,l,t-l*2,i-l*2);for(let l=0;l<9;l+=1)for(const u of[46,i-46])Rr(e,46+l*((t-92)/8),u,17,17,l%2?"#f0c25a":"#e8e0cc");for(let l=1;l<13;l+=1)for(const u of[46,t-46])Rr(e,u,46+l*((i-92)/13),17,17,l%2?"#e8e0cc":"#f0c25a");const s=t/2,o=312,a=[[1,"#f0c25a"],[.93,"#17335c"],[.7,"#e8e0cc"],[.64,"#2f7d5b"],[.4,"#f0c25a"],[.34,"#a81c2e"],[.16,"#e8e0cc"]];for(const[l,u]of a)Rr(e,s,o,165*l,205*l,u);for(const[l,u]of[[130,135],[t-130,135],[130,470],[t-130,470]])Rr(e,l,u,34,42,"#17335c"),Rr(e,l,u,20,26,"#f0c25a");ky(e,"RUG RODEO",s,585,76,336,"#fff3d0","#17335c"),e.globalAlpha=.1,e.fillStyle="#000000";for(let l=0;l<i;l+=4)e.fillRect(0,l,t,1.6);e.globalAlpha=1,Es(e,t,i,9e3,.12)})}function gl(n){const e=fr(n,128,128,(t,i,r)=>{t.fillStyle="#777777",t.fillRect(0,0,i,r);for(let s=0;s<r;s+=8)for(let o=0;o<i;o+=8)t.fillStyle=(o+s)%16?"#aaaaaa":"#444444",t.fillRect(o+1,s+1,6,6);Es(t,i,r,900,.25)},!1);return e.wrapS=Zn,e.wrapT=Zn,e}function Xb(n){const e=fr(n,512,512,(t,i,r)=>{const s=i/2;["#8a5a3c","#2c1a2c","#2c1a2c","#8a5a3c"].forEach((a,l)=>{const u=l%2*s,c=Math.floor(l/2)*s;t.fillStyle=a,t.fillRect(u,c,s,s),t.lineWidth=1.5;for(let h=0;h<26;h+=1){t.strokeStyle=`rgba(${h%2?"0, 0, 0":"255, 220, 180"}, 0.07)`,t.beginPath();const d=c+h/26*s+Math.random()*6;t.moveTo(u,d),t.bezierCurveTo(u+s*.3,d+Math.random()*10,u+s*.6,d-Math.random()*10,u+s,d),t.stroke()}}),t.strokeStyle="rgba(12, 6, 12, 0.8)",t.lineWidth=4;for(const a of[0,s,i])t.beginPath(),t.moveTo(a,0),t.lineTo(a,r),t.stroke(),t.beginPath(),t.moveTo(0,a),t.lineTo(i,a),t.stroke();Es(t,i,r,3e3,.08)});return e.wrapS=Zn,e.wrapT=Zn,e}function Yb(n){const e=fr(n,256,256,(t,i,r)=>{t.fillStyle="#4c2140",t.fillRect(0,0,i,r),t.fillStyle="#5d2b4c",t.fillRect(0,0,i/2,r),t.fillStyle="#b58548",t.fillRect(0,0,3,r),t.fillRect(i/2,0,3,r);for(const s of[64,192])Rr(t,i*.25,s,12,30,"#a9763f"),Rr(t,i*.25,s+6,26,9,"#a9763f"),Rr(t,i*.75,s-64,5,12,"#a9763f");Es(t,i,r,1600,.1)});return e.wrapS=Zn,e.wrapT=Zn,e}function qb(n){const e=fr(n,256,256,(t,i,r)=>{t.fillStyle="#8fd3f0",t.fillRect(0,0,i,r),t.fillStyle="#fff3c4";for(let s=0;s<16;s+=1){const o=s%4*64+Math.floor(s/4)%2*32+14,a=Math.floor(s/4)*64+30;t.beginPath(),t.arc(o,a,13,.9,5.4),t.arc(o+6,a-2,9.5,5,1.2,!0),t.closePath(),t.fill()}Es(t,i,r,1400,.08)});return e.wrapS=Zn,e.wrapT=Zn,e}function _o(n){const e=fr(n,256,256,(t,i,r)=>{t.fillStyle="#fff0b8",t.fillRect(0,0,i,r);for(let s=0;s<26;s+=1)t.strokeStyle=s%2?"rgba(160, 110, 30, 0.22)":"rgba(255, 255, 255, 0.6)",t.lineWidth=1+Math.random()*2,t.beginPath(),t.moveTo(Math.random()*i,Math.random()*r),t.lineTo(Math.random()*i,Math.random()*r),t.stroke();Es(t,i,r,1500,.08)});return e.wrapS=Zn,e.wrapT=Zn,e}function $b(n){return fr(n,128,128,(e,t,i)=>{const r=e.createRadialGradient(t/2,i/2,0,t/2,i/2,t/2);r.addColorStop(0,"rgba(255, 255, 255, 0.9)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.35)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=r,e.fillRect(0,0,t,i)})}function Kb(n){return fr(n,256,64,(e,t,i)=>{e.fillStyle="rgba(255, 255, 255, 0.35)",e.fillRect(0,0,t,i),e.fillStyle="rgba(255, 255, 255, 1)";for(let r=-i;r<t;r+=42)e.beginPath(),e.moveTo(r,i),e.lineTo(r+i,0),e.lineTo(r+i+20,0),e.lineTo(r+20,i),e.closePath(),e.fill()})}function Zb(n){return fr(n,1024,208,(e,t,i)=>{e.fillStyle="#f0c25a",e.fillRect(0,0,t,i),e.fillStyle="#7d1226",e.fillRect(10,10,t-20,i-20),e.fillStyle="#a81c2e",e.fillRect(20,20,t-40,i-40);for(const r of[74,t-74]){e.save(),e.translate(r,i/2),e.fillStyle="#fff3d0",e.beginPath();for(let s=0;s<10;s+=1){const o=s%2?17:42,a=s/10*Math.PI*2-Math.PI/2;e.lineTo(Math.cos(a)*o,Math.sin(a)*o)}e.closePath(),e.fill(),e.restore()}ky(e,"RUG RODEO",t/2,i/2+6,158,750,"#fff3d0","#3a0a16"),Es(e,t,i,2600,.12)})}const Zi=11,yr=12.5,Qh=12,Jb=2,ev=26,jh=5,ol=16723746,al=2883430;function By(){const n=new hy;return n.absarc(0,0,.62,.75,Math.PI*2-.75,!1),n.absarc(.34,0,.44,Math.PI*2-1.3,1.3,!0),new fm(n,{depth:.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1,curveSegments:20}).translate(0,0,-.05)}function zy(n){return new nt({color:16771488,map:_o(n),roughness:.7,emissive:16762186,emissiveIntensity:.55})}function Qb(n){const e=new Mt,t=Xb(n),i=170;t.repeat.set(Zi*2/jh,i/jh);const r=new ft(new wi(Zi*2,i),new nt({map:t,bumpMap:t,bumpScale:.6,roughness:.34,metalness:.05}));r.rotation.x=-Math.PI/2,r.position.z=-i/2+25,r.receiveShadow=!0,e.add(r);const s=Yb(n);s.repeat.set(i/3,yr/3);const o=new nt({map:s,bumpMap:s,bumpScale:.5,roughness:.85});for(const le of[-1,1]){const k=new ft(new wi(i,yr),o);k.rotation.y=-le*Math.PI/2,k.position.set(le*Zi,yr/2,r.position.z),k.receiveShadow=!0,e.add(k)}const a=new ft(new wi(Zi*2,i),new nt({color:3808310,map:_o(n),roughness:.95}));a.rotation.x=Math.PI/2,a.position.set(0,yr,r.position.z),e.add(a);const l=(le,k,se,me)=>le.translate(k,se,me),u=[],c=[],h=[],d=[];for(const le of[-1,1]){const k=le*(Zi-.7);u.push(l(new At(.55,.65,yr-1.6,18),k,yr/2,0)),u.push(l(new rn(1.7,.8,1.7),k,.4,0)),u.push(l(new rn(1.8,.7,1.8),k,yr-.35,0)),c.push(l(new vo(.72,.13,8,20).rotateX(Math.PI/2),k,.95,0)),c.push(l(new vo(.64,.13,8,20).rotateX(Math.PI/2),k,yr-.9,0));const se=le*(Zi-.12);d.push(l(new rn(.1,5.4,3),se,5,Pn/2)),d.push(l(new At(1.5,1.5,.1,24,1).rotateZ(Math.PI/2),se,7.7,Pn/2));for(const me of[-1.5,0,1.5])c.push(l(new rn(.2,5.6,.12),se-le*.08,5,Pn/2+me));for(const me of[2.3,5,7.7])c.push(l(new rn(.2,.12,3.1),se-le*.08,me,Pn/2));for(const me of[-1,1])for(let ce=0;ce<4;ce+=1)h.push(l(new At(.16,.3,8.6,8),le*(Zi-.4),4.9,Pn/2+me*(1.75+ce*.32)));h.push(l(new rn(.7,.9,6),le*(Zi-.35),9.5,Pn/2)),c.push(l(new rn(.16,.18,Pn),le*(Zi-.08),1.7,0))}const p=_o(n),g=[[u,new nt({color:13482420,map:p,bumpMap:p,roughness:.75})],[c,new nt({color:14722622,bumpMap:p,roughness:.32,metalness:.85})],[h,new nt({color:10231612,bumpMap:p,roughness:.8})],[d,new nt({color:1780314,emissive:3362984,emissiveIntensity:.55,map:p,roughness:.15})]],M=g.map(([le])=>Bu(le)),v=[];for(let le=0;le<Qh;le+=1){const k=new Mt;g.forEach(([,se],me)=>{const ce=new ft(M[me],se);ce.castShadow=me===0,ce.receiveShadow=me<3,k.add(ce)}),e.add(k),v.push(k)}const f=_o(n),m=[[0,0],[1.5,0],[1.55,.25],[1.15,.45],[.92,.9],[.84,2.6],[.86,5.6],[.95,6],[.9,gi],[.55,gi-.18],[0,gi-.25]],x=[new xc(m.map(([le,k])=>new ye(le,k)),26)];for(let le=0;le<11;le+=1){const k=le*2.4,se=.7+le*37%10*.22;x.push(new Un(.16,se,4,8).translate(Math.cos(k)*.86,gi-.35-se/2,Math.sin(k)*.86)),x.push(new _t(.23,8,8).translate(Math.cos(k)*.88,gi-.4-se,Math.sin(k)*.88))}const y=Bu(x.map(le=>le.index?le.toNonIndexed():le)),w=new At(.07,.09,.6,6).translate(0,gi+.05,0),T=new nt({color:1708560,roughness:1}),_=new xc([[0,0],[.3,.22],[.36,.5],[.22,1],[.08,1.45],[0,1.7]].map(([le,k])=>new ye(le,k)),14),S=$b(n),C=Kb(n),R=[];for(const le of[-1,1]){const k=le<0?ol:al,se=new nt({color:le<0?11735068:817722,map:f,bumpMap:f,bumpScale:.8,roughness:.38,emissive:k,emissiveIntensity:.1}),me=new _c({color:new Ke(le<0?16752688:14221136).multiplyScalar(1.5),fog:!1}),ce=new ty({map:S,color:k,blending:od,depthWrite:!1,fog:!1}),ge=[];for(let Ue=0;Ue<Qh;Ue+=1){const et=new Mt,Te=new ft(y,se);Te.castShadow=!0,Te.receiveShadow=!0;const Oe=new ft(_,me);Oe.position.y=gi+.2;const Ce=new Ow(ce);Ce.position.y=gi+1,Ce.scale.setScalar(6),et.add(Te,new ft(w,T),Oe,Ce),e.add(et);const ie=new _c({map:C,color:k,transparent:!0,opacity:0,depthWrite:!1}),F=new ft(new wi(gi+1.4,2),ie);F.rotation.x=-Math.PI/2,F.visible=!1,e.add(F),ge.push({pivot:et,flame:Oe,halo:Ce,warning:F,warningMaterial:ie})}R.push(ge)}const L=By(),z=zy(n),Y=new nt({color:4860436,roughness:.8}),I=Bu([new _t(.06,8,8).translate(-.33,.14,.1),new vo(.13,.025,6,10,Math.PI*.8).rotateZ(Math.PI*1.1).translate(-.28,-.08,.09)]),V=new At(.018,.018,1,4).translate(0,.5,0),Q=new nt({color:16115400,roughness:1}),H=[];for(let le=0;le<ev;le+=1){const k=new Mt,se=new Mt,me=new ft(L,z);me.castShadow=!0,se.add(me,new ft(I,Y));const ce=new ft(V,Q);ce.position.y=.6,ce.scale.y=9,k.add(se,ce),k.visible=!1,e.add(k),H.push(k)}const W=[];for(const[le,k]of[[-1,-3],[1,-3],[-1,-24],[1,-24]]){const se=new dm(le<0?ol:al,k>-10?80:300,42,1.7);se.position.set(le*6.2,6.2,k),e.add(se),W.push(se)}let B={moons:[]},q=new Map,J=0;const pe=[];return{group:e,setCourse(le){B=le,q=new Map(le.falls.map(k=>[k.slot,k.side]))},hurdle(le,k,se){let me=0;const ce=J-k,ge=Math.floor(ce/Pn),Ue=q.get(ge);if(Ue!==void 0&&le*Ue>-mm(ge)){const et=Math.abs(sl(ge)-ce)/3.6;et<1&&(me=(1-et*et)*se)}return me},update(le,k,se,me,ce,ge){J=le;const Ue=n.reducedMotion?0:Math.max(0,me-1)*.022;t.offset.y=le/jh%1;const et=Math.floor(le/Pn)-Jb;for(let Te=0;Te<Qh;Te+=1){const Oe=et+Te,Ce=sl(Oe)-le;v[Te].position.z=-(Ce+Pn/2),R.forEach((ie,F)=>{const ve=F===0?-1:1,he=ie[Te],xe=Fy(Oe);he.pivot.position.set(ve*Zd,0,-Ce),he.pivot.scale.setScalar(ge&&q.get(Oe)===ve?xe*Math.max(.001,Math.min(1,(Ce+3.5)/2.5)):xe);let qe=Math.sin(k*7+Oe*1.3)*Ue;const ke=q.get(Oe)===ve;if(ke)if(qe=0,Ce<hu){const Ze=Math.min(1,(hu-Ce)/(hu-Oy));qe=Math.PI/2*Ze*Ze}else Ce<cu&&(qe=Math.sin(Ce*1.3)*.09*((cu-Ce)/(cu-hu)));he.pivot.rotation.z=ve*qe,he.pivot.position.y=ke?Math.sin(qe)*.85*xe:0;const Qe=1+Math.sin(k*11+Oe*2.1+F)*.1+Math.sin(k*17.3+Oe)*.06;he.flame.scale.set(1+ce*.5,Qe*(1+ce*.9),1+ce*.5),he.flame.rotation.z=-ve*qe*.8,he.flame.visible=!ke||Ce>2,he.halo.scale.setScalar(5.6+Qe+ce*4),he.warning.visible=ke&&Ce<cu&&Ce>-8,he.warning.visible&&(he.warning.position.set(ve*(Zd-(gi+1.4)*xe/2),.03,-Ce),he.warning.scale.setScalar(xe),he.warningMaterial.opacity=n.reducedMotion?.7:.55+.35*Math.sin(k*14))})}pe.length=0;for(let Te=0;Te<B.moons.length&&pe.length<ev;Te+=1){const Oe=B.moons[Te].at-le;Oe>-8&&Oe<95&&!se.has(Te)&&pe.push(Te)}H.forEach((Te,Oe)=>{if(Te.visible=Oe<pe.length,!Te.visible)return;const Ce=B.moons[pe[Oe]];Te.position.set(Ce.x,Ce.y,-(Ce.at-le)),Te.rotation.z=Math.sin(k*1.9+pe[Oe])*.05,Te.visible=!ge||Ce.at-le>1.5,Te.children[0].scale.setScalar(Ce.size),Te.children[1].position.y=Ce.size*.58,Te.children[0].rotation.y=Math.sin(k*2.2+pe[Oe]*1.7)*.45}),W.forEach((Te,Oe)=>{Te.intensity=(Oe<2?80:300)*(1+ce*.9)*(1+Math.sin(k*9+Oe*2)*.05+Math.sin(k*15.7+Oe)*.03)})}}}const jb=6;class e3{constructor(e){this.next=0,this.spare=new kt,this.colour=new Ke,this.count=e,this.place=new Float32Array(e*3),this.speed=new Float32Array(e*3),this.life=new Float32Array(e),this.size=new Float32Array(e),this.mesh=new pl(new wi(1,.7),new nt({roughness:.7,side:yi,emissive:16777215,emissiveIntensity:.06}),e),this.mesh.frustumCulled=!1;for(let t=0;t<e;t+=1)this.mesh.setColorAt(t,this.colour.set(16777215));this.clear()}clear(){this.life.fill(0),this.update(0,0)}burst(e,t,i,r,s){for(let o=0;o<t;o+=1){const a=this.next;this.next=(this.next+1)%this.count,this.place.set([e.x,e.y,e.z],a*3);const l=Math.random()*Math.PI*2,u=Math.random()*i;this.speed.set([Math.cos(l)*u,(.35+Math.random()*.9)*i,Math.sin(l)*u],a*3),this.life[a]=.9+Math.random()*.8,this.size[a]=r*(.6+Math.random()*.8),this.mesh.setColorAt(a,this.colour.set(s[o%s.length]))}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}update(e,t){for(let i=0;i<this.count;i+=1){const r=i*3;this.life[i]=Math.max(0,this.life[i]-e),this.life[i]>0&&(this.speed[r+1]-=9*e,this.place[r]+=this.speed[r]*e,this.place[r+1]+=this.speed[r+1]*e,this.place[r+2]+=(this.speed[r+2]+t*.8)*e,this.place[r+1]<.05&&(this.place[r+1]=.05,this.speed[r]*=.8,this.speed[r+1]=0)),this.spare.position.set(this.place[r],this.place[r+1],this.place[r+2]),this.spare.rotation.set(this.life[i]*9+i,this.life[i]*6+i*2,0),this.spare.scale.setScalar(Math.max(1e-4,Math.min(1,this.life[i]*3)*this.size[i]*Math.min(1,Math.max(0,(jb-this.place[r+2])/3)))),this.spare.updateMatrix(),this.mesh.setMatrixAt(i,this.spare.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}}const t3=new U(0,1,0),ef=new U;function hs(n,e,t,i=1){ef.subVectors(t,e);const r=Math.max(.01,ef.length());n.position.addVectors(e,t).multiplyScalar(.5),n.scale.set(i,r,i),n.quaternion.setFromUnitVectors(t3,ef.divideScalar(r))}const tv=(n,e,t,i)=>n+(e-n)*Math.min(1,t*i),ti=(n,e,t)=>Math.min(t,Math.max(e,n));function It(n,e,t=0,i=0,r=0){const s=new ft(n,e);return s.position.set(t,i,r),s.castShadow=!0,s.receiveShadow=!0,s}class wc{constructor(){this.pieces=new Map}add(e,t,i=0,r=0,s=0){const o=(t.index?t.toNonIndexed():t).translate(i,r,s),a=this.pieces.get(e);return a?a.push(o):this.pieces.set(e,[o]),this}into(e){this.pieces.forEach((t,i)=>e.add(It(Bu(t),i)))}}function gm(n,e){const t=new nt({color:16777215,roughness:.2,emissive:16777215,emissiveIntensity:.12}),i=new nt({color:657932,roughness:.15}),r=new Mt,s=[];for(const o of[-1,1]){r.add(It(new _t(n,16,14),t,o*e,0,0));const a=It(new _t(n*.48,12,10),i,o*e,0,n*.72);r.add(a),s.push(a)}return{group:r,pupils:s}}const jr=1.45;class n3{constructor(e){this.group=new Mt,this.over=new U,this.body=new Mt,this.head=new Mt,this.legs=[],this.hooves=[],this.stride=0,this.from=new U,this.to=new U;const t=gl(e);t.repeat.set(5,5);const i=new nt({color:12087612,bumpMap:t,bumpScale:.5,roughness:.7}),r=new nt({color:16769702,bumpMap:t,roughness:.9}),s=new nt({color:15781806,bumpMap:_o(e),roughness:.6}),o=new nt({color:2959930,bumpMap:t,roughness:.5}),a=new nt({color:14689374,bumpMap:t,roughness:.4}),l=new nt({color:14267242,bumpMap:t,roughness:.9}),u=new wc;u.add(i,new Un(.52,1.1,6,20).rotateX(Math.PI/2),0,0,0);for(const h of[-1,1])u.add(i,new _t(.4,16,14),h*.24,.08,.62);u.add(i,new Un(.28,.9,6,16).rotateX(-.35),0,.75,-.85),u.add(a,new vo(.55,.1,10,24),0,0,.1);for(let h=0;h<6;h+=1)u.add(r,new _t(.17,10,8),0,.42+h*.17,-.5-h*.075);u.into(this.body),this.head.position.set(0,1.5,-1.02);const c=new wc;c.add(i,new _t(.36,20,16)),c.add(i,new Un(.25,.4,6,16).rotateX(Math.PI/2+.3),0,-.12,.34),c.add(s,new _t(.29,18,14),0,-.24,.66),c.add(o,new _t(.05,8,8),-.11,-.16,.91),c.add(o,new _t(.05,8,8),.11,-.16,.91),c.add(s,new rn(.24,.1,.06),0,-.4,.86);for(const h of[-1,1])c.add(i,new Vc(.11,.36,10).rotateZ(-h*.35),h*.27,.38,-.04);c.add(r,new _t(.17,10,8),0,.27,.2),c.add(o,new At(.34,.34,.05,22),0,.38,-.02),c.add(o,new At(.24,.22,.42,20),0,.6,-.02),c.add(a,new At(.235,.23,.09,20),0,.45,-.02),c.into(this.head),this.eyes=gm(.17,.2),this.eyes.group.position.set(0,.12,.27),this.head.add(this.eyes.group),this.body.add(this.head),this.tail=It(new Un(.13,.8,5,12).translate(0,-.5,0),r,0,.28,1.02),this.body.add(this.tail),this.body.scale.setScalar(jr),this.group.add(this.body);for(let h=0;h<4;h+=1)this.legs.push(It(new At(.17*jr,.1*jr,1,12),i)),this.hooves.push(It(new At(.12*jr,.16*jr,.18*jr,14),o));this.rope=It(new At(.07,.07,1,8),l),this.group.add(...this.legs,...this.hooves,this.rope)}update(e,t){const{body:i}=this,{time:r,since:s}=t,o=t.how==="flop"?Math.min(1,s*2.2):0;this.stride+=e*t.hurry*(1-o);const a=Math.abs(Math.sin(this.stride*.5));i.position.set(t.x,(1.42+a*.28-o*.85)*jr+t.hop,t.z),i.rotation.set(Math.sin(this.stride*.5+.8)*.13*(1-o)+t.heave*.22,0,o*1.25),i.updateMatrixWorld();for(let l=0;l<4;l+=1){const u=l%2===0?-1:1,c=l>1?1:-1,h=this.stride*.5+(c>0?.9:3.4)+(u>0?.5:0);i.localToWorld(this.from.set(u*.27,-.2,c*.6)),o>0?i.localToWorld(this.to.set(u*.27+.1,-1.25+Math.sin(r*9+l*2)*.12,c*.9)):this.to.set(this.from.x+u*.06,.12+t.hop+Math.max(0,Math.cos(h))*.95,this.from.z+Math.sin(h)*1.25),hs(this.legs[l],this.from,this.to),this.hooves[l].position.copy(this.to)}this.head.rotation.set(.12+a*.16-t.heave*.3,Math.sin(r*2.1)*.22,Math.sin(r*5)*.1),this.tail.rotation.set(-.9-a*.5,0,Math.sin(r*9)*.45),this.eyes.pupils.forEach((l,u)=>l.position.setY(Math.sin(r*15+u*2.6)*.06)),this.rope.visible=t.how==="pull",i.localToWorld(this.from.set(0,.05,.75)),hs(this.rope,this.from,t.tied),i.localToWorld(this.over.set(0,2.6,-1))}}const oo=4.4,i3=10,r3=22,ia=20;class s3{constructor(e){this.group=new Mt,this.geometry=new wi(La*2,oo,i3,r3).rotateX(-Math.PI/2),this.pose={x:0,z:0,yaw:0,roll:0,pitch:0,lift:.5,ripple:.1,time:0},this.spare=new kt;const t=gl(e);t.repeat.set(6,9);const i=new nt({map:Wb(e),bumpMap:t,bumpScale:1.4,roughness:.92,side:yi});this.positions=this.geometry.getAttribute("position"),this.flat=new Float32Array(this.positions.count*2);for(let s=0;s<this.positions.count;s+=1)this.flat[s*2]=this.positions.getX(s),this.flat[s*2+1]=this.positions.getZ(s);const r=new ft(this.geometry,i);r.castShadow=!0,r.receiveShadow=!0,r.frustumCulled=!1,this.tassels=new pl(new Un(.035,.24,3,6).rotateX(Math.PI/2),new nt({color:15981722,bumpMap:t,roughness:.9}),ia*2),this.tassels.castShadow=!0,this.tassels.frustumCulled=!1,this.group.add(r,this.tassels)}height(e,t){const{ripple:i,time:r}=this.pose,s=.55+.45*Math.min(1,(t+oo/2)/oo);return(Math.sin(t*2.1+r*11)+Math.sin(t*1.2+e*1.4+r*7.3)*.6)*i*s}point(e,t,i){return i.set(e,this.height(e,t),t),this.group.localToWorld(i)}set(e){this.pose=e,this.group.position.set(e.x,e.lift,e.z),this.group.rotation.set(e.pitch,e.yaw,e.roll),this.group.updateMatrixWorld();for(let t=0;t<this.positions.count;t+=1)this.positions.setY(t,this.height(this.flat[t*2],this.flat[t*2+1]));this.positions.needsUpdate=!0,this.geometry.computeVertexNormals();for(let t=0;t<ia*2;t+=1){const i=t<ia?-1:1,r=-La+.07+t%ia/(ia-1)*(La*2-.14),s=i*oo/2;this.spare.position.set(r,this.height(r,s)-.03,s+i*.14),this.spare.rotation.set(i*(.25+Math.sin(e.time*13+t)*.25),0,0),this.spare.updateMatrix(),this.tassels.setMatrixAt(t,this.spare.matrix)}this.tassels.instanceMatrix.needsUpdate=!0}}function Hy(n,e,t,i,r,s,o){const a={arms:[],legs:[],hands:[],feet:[]};for(let l=0;l<2;l+=1)a.arms.push(It(new At(s*.85,s,1,10),e)),a.legs.push(It(new At(s*1.25,s*1.05,1,10),t)),a.hands.push(It(new _t(o,12,10),i)),a.feet.push(It(new Un(.13,.24,4,10).rotateX(Math.PI/2),r));return n.add(...a.arms,...a.legs,...a.hands,...a.feet),a}const ao=.86;class o3{constructor(e){this.group=new Mt,this.at=new U,this.crown=new U,this.body=new Mt,this.head=new Mt,this.hat=new Mt,this.from=new U,this.to=new U,this.reach=[new U(-1,1.2,0),new U(1,.7,.3)],this.feet=[new U,new U],this.launch=new U,this.headTurn=0;const t=gl(e);t.repeat.set(4,4);const i=qb(e);i.repeat.set(1.6,1.2);const r=new nt({map:i,bumpMap:t,roughness:.85}),s=new nt({color:9425904,bumpMap:t,roughness:.85}),o=new nt({color:15905930,roughness:.6}),a=new nt({color:9064226,bumpMap:t,bumpScale:.4,roughness:.65}),l=new nt({color:16765773,roughness:.4,metalness:.4});this.body.add(It(new Un(.36,.5,6,18),r,0,.45,0)),this.body.add(It(new _t(.42,20,16),r,0,.08,.1)),this.flap=new Mt,this.flap.position.set(0,.2,.5),this.flap.add(It(new rn(.56,.42,.04),s,0,-.2,0));for(const h of[-.21,.21])this.flap.add(It(new _t(.05,10,8),l,h,-.05,.03));this.body.add(this.flap),this.head.position.set(0,1.18,0),this.head.add(It(new _t(.34,22,18),o)),this.eyes=gm(.13,.14),this.eyes.group.position.set(0,.06,-.27),this.eyes.group.rotation.y=Math.PI,this.mouth=It(new _t(.1,12,10),new nt({color:5902104,roughness:.5}),0,-.15,-.28);for(const h of[-1,1])this.head.add(It(new _t(.09,10,8),o,h*.34,0,0));this.head.add(this.eyes.group,this.mouth);const u=It(new At(.62,.62,.05,28),a),c=u.geometry.getAttribute("position");for(let h=0;h<c.count;h+=1)c.setY(h,c.getY(h)+Math.pow(Math.abs(c.getX(h))/.62,2.4)*.26);u.geometry.computeVertexNormals(),this.hat.add(u,It(new At(.24,.32,.38,18),a,0,.2,0),It(new At(.325,.335,.08,18),l,0,.07,0)),this.head.add(this.hat),this.body.add(this.head),this.group.add(this.body),this.limbs=Hy(this.group,r,r,o,a,.13,.13)}spot(e,t,i,r){return r.set(e,t,i).applyQuaternion(this.body.quaternion).add(this.body.position)}update(e,t,i){const{time:r,since:s}=i,{body:o,feet:a,reach:l}=this,u=i.how==="fall";let c=i.panic>.55?Math.PI*(i.side<0?-.82:.82):i.lean*-.4,h=.2+i.kick*.18;if(u){const p=Math.min(s,ao)/ao,g=Math.max(0,s-ao);o.position.set(this.launch.x+i.side*(1.5*p+.35*(1-Math.exp(-g*4))),Ou.lerp(this.launch.y,.42,p*p)+Math.sin(p*Math.PI)*1.5+Math.abs(Math.sin(g*9))*.22*Math.exp(-g*5),this.launch.z+.9*p),o.rotation.set((-Math.PI/2-Math.PI*2)*p,0,i.side*-.35*p),c=0,h=.2+Math.sin(p*Math.PI)*1.4;for(let M=0;M<2;M+=1){const v=M===0?-1:1,f=g>0?Math.sin(r*5+M*2.4)*.12:Math.sin(r*26+M*3)*.3;this.spot(v*.32,-.62+Math.abs(f)*.3,g>0?.5+f:f,a[M]),this.spot(v*.95,.95+f,f*.4,l[M])}}else{const p=i.how==="win",g=p&&s<6?Math.abs(Math.sin(s*7))*.4:0;t.point(i.across-.4,.55,a[0]),t.point(i.across+.4,.25,a[1]),a[0].y+=.12+g*.6,a[1].y+=.12+g*.6,o.position.addVectors(a[0],a[1]).multiplyScalar(.5),o.position.y+=.7-i.kick*.2+g*.4,o.position.x+=i.lean*.3,o.rotation.set(-.16+i.kick*.22,0,-i.lean*.5+i.slipSpeed*.16+Math.sin(r*8)*.03),this.launch.copy(o.position);const M=.1+i.panic*.42;for(let v=0;v<2;v+=1){const f=v===0?-1:1,m=i.lunge>0&&f===i.lungeSide;p?this.to.set(f*.6,1.75,0):m?this.to.set(f*1.35,2.05,-.5):this.to.set(f*(.95+i.panic*.2),(v===0?1.35:.8)+Math.sin(r*(10+i.panic*12)+v*2.4)*M,Math.cos(r*9+v)*M*.7),this.spot(this.to.x,this.to.y,this.to.z,this.to),m&&i.grab&&this.to.lerp(i.grab,.92),l[v].lerp(this.to,e===0?1:Math.min(1,e*(m?40:22)))}}for(let p=0;p<2;p+=1){const g=p===0?-1:1;this.spot(g*.34,.78,0,this.from),hs(this.limbs.arms[p],this.from,l[p]),this.limbs.hands[p].position.copy(l[p]),this.spot(g*.2,0,.05,this.from),hs(this.limbs.legs[p],this.from,a[p]),this.limbs.feet[p].position.copy(a[p]),this.limbs.feet[p].quaternion.copy(u?o.quaternion:t.group.quaternion)}this.headTurn=tv(this.headTurn,c,13,e),this.head.rotation.set(u&&s>ao?.35:.1,this.headTurn,0),this.hat.position.y=tv(this.hat.position.y,h,18,e),this.hat.rotation.y=u?s*9*Math.max(0,1-s):0;const d=.05+i.panic*.07+i.lunge*.04;this.mouth.scale.set(.7+i.panic*.4,d*14,.6),this.eyes.pupils.forEach((p,g)=>p.position.setY(Math.sin(r*17+g*2)*.05*(.3+i.panic))),this.flap.rotation.x=-.12-i.kick*.9-Math.abs(Math.sin(r*6))*.25,this.at.copy(o.position),this.crown.set(0,.4,0),this.hat.updateWorldMatrix(!0,!1),this.hat.localToWorld(this.crown)}}const a3={butler:{coat:2959930,front:16184042,trim:14689374,hair:2759186,legs:2959930,feet:2759186,skin:15777952},chef:{coat:16052714,front:16776694,trim:16742943,hair:8008978,legs:4876940,feet:3351324,skin:14260850},grandma:{coat:15231654,front:16762076,trim:4838338,hair:14276326,legs:15915460,feet:4838338,skin:16043444}};class tf{constructor(e,t="butler"){this.role=t,this.group=new Mt,this.over=new U,this.grip=new U,this.body=new Mt,this.head=new Mt,this.brows=[],this.rope=null,this.calm=new Ke(15777952),this.cross=new Ke(16726562),this.from=new U,this.to=new U,this.stride=Math.random()*6;const i=a3[t],r=gl(e);r.repeat.set(4,4);const s=new nt({color:i.coat,bumpMap:r,roughness:.7}),o=new nt({color:i.front,bumpMap:_o(e),roughness:.6}),a=new nt({color:i.trim,bumpMap:r,roughness:.4}),l=new nt({color:i.hair,bumpMap:r,roughness:.6}),u=t==="butler"?s:new nt({color:i.legs,bumpMap:r,roughness:.7}),c=t==="butler"?l:new nt({color:i.feet,bumpMap:r,roughness:.6});this.calm.set(i.skin),this.face=new nt({color:this.calm,roughness:.55});const h=new wc;h.add(s,new _t(.66,22,18).scale(1,1.12,.92),0,.5,0),h.add(o,new _t(.5,20,16).scale(.8,1.25,.6),0,.62,.36),h.add(s,new _t(.44,20,16),0,1.02,-.04);for(const p of[.4,.62,.84])h.add(t==="butler"?l:a,new _t(t==="butler"?.045:.065,8,8),0,p,.68-Math.abs(p-.6)*.15);for(const p of[-1,1])t!=="grandma"&&h.add(a,new Vc(.14,.3,12).rotateZ(p*Math.PI/2),p*.13,1.2,.46),t==="butler"&&h.add(s,new rn(.34,.8,.06),p*.2,-.15,-.5);t==="grandma"&&h.add(s,new At(.6,.82,.62,22),0,.02,0),h.into(this.body),this.head.position.set(0,1.62,.06);const d=new wc;d.add(this.face,new _t(.42,24,20)),d.add(this.face,new _t(t==="chef"?.17:.13,12,10),0,-.02,.44),this.eyes=gm(.15,.16),this.eyes.group.position.set(0,.14,.33),this.head.add(this.eyes.group);for(const p of[-1,1]){t!=="grandma"&&d.add(l,new Un(.075,t==="chef"?.16:.3,4,10).rotateZ(p*(Math.PI/2-(t==="chef"?-.3:.35))),p*(t==="chef"?.14:.2),-.17,.4);const g=It(new Un(.045,.22,4,8).rotateZ(Math.PI/2),l,p*.17,.34,.4);this.brows.push(g),this.head.add(g)}if(t==="butler")d.add(s,new At(.56,.56,.06,26),0,.35,0),d.add(s,new At(.4,.36,.66,24),0,.7,0),d.add(a,new At(.385,.375,.13,24),0,.45,0);else if(t==="chef"){d.add(o,new At(.38,.36,.42,22),0,.5,0);for(let p=0;p<6;p+=1)d.add(o,new _t(.27,12,10),Math.cos(p*1.047)*.27,.84,Math.sin(p*1.047)*.27);d.add(o,new _t(.34,14,12),0,1,0)}else{d.add(l,new _t(.47,20,16),0,.12,-.12);for(let p=0;p<7;p+=1){const g=(p/6-.5)*2.7;d.add(a,new Un(.1,.2,4,10).rotateX(Math.PI/2),Math.sin(g)*.42,.22+Math.cos(g)*.36,0)}d.add(a,new Un(.05,.16,4,8).rotateZ(Math.PI/2),0,-.2,.38)}d.into(this.head),this.body.add(this.head),this.group.add(this.body),this.limbs=Hy(this.group,s,u,t==="butler"?o:this.face,c,.15,.2),t!=="butler"&&(this.rope=It(new At(.06,.06,1,8),new nt({color:14267242,bumpMap:r,roughness:.9})),this.group.add(this.rope))}spot(e,t,i,r){return r.set(e,t,i).multiplyScalar(this.body.scale.x).applyQuaternion(this.body.quaternion).add(this.body.position)}update(e,t,i){const{body:r,limbs:s}=this,{time:o,since:a,size:l}=i,u=i.how==="flop"?Math.min(1,a*2.6):0;this.stride+=e*i.hurry/Math.sqrt(l);const c=i.how==="gloat"?Math.abs(Math.sin(a*9+this.group.id))*.35:0;r.scale.setScalar(l),r.position.set(i.x,(.82+Math.abs(Math.sin(this.stride))*.08-i.windup*.2+c-u*.25)*l+i.hop,i.z),r.rotation.set(-.12+i.windup*.35-i.heave*.6-u*1.35,0,-i.side*(i.windup*.12+i.heave*.34));for(let h=0;h<2;h+=1){const d=h===0?-1:1;if(u>0)this.spot(d*.34,-.5,.35+Math.sin(o*14+h*3)*.2*Math.max(0,1.6-a),this.to);else{const g=this.stride+h*Math.PI;this.to.set(i.x+d*.27*l,(.13+c*.7+Math.max(0,Math.sin(g))*.36)*l+i.hop*1.12,i.z+(-.1+Math.cos(g)*.5)*l)}this.spot(d*.26,.05,0,this.from),hs(s.legs[h],this.from,this.to,l),s.feet[h].position.copy(this.to),s.feet[h].scale.setScalar(l),u>0?this.spot(d*1.15,1.2,.1,this.to):i.how==="gloat"&&this.role!=="butler"?this.spot(d*.8,1.9+Math.sin(o*14+h)*.2,.1,this.to):this.role==="butler"?t.point(d*.85,-oo/2+.05,this.to):this.spot(d*.14+.05,.72-i.heave*.25,1.02-i.heave*.35+h*.16,this.to),h===0?this.grip.copy(this.to):this.grip.lerp(this.to,.5),this.spot(d*.5,1.05,.1,this.from),hs(s.arms[h],this.from,this.to,l),s.hands[h].position.copy(this.to),s.hands[h].scale.setScalar(1+(l-1)*.6);const p=.3+i.windup*.45+i.heave*.3;this.brows[h].rotation.z=d*p*(i.how==="pull"?1:-.8),this.brows[h].position.y=.36-i.windup*.05+c*.2}this.rope&&(this.rope.visible=i.how==="pull",t.point(ti(i.x-t.group.position.x,-1.2,1.2),-oo/2,this.to),hs(this.rope,this.grip,this.to)),this.face.color.copy(this.calm).lerp(this.cross,Math.min(1,i.windup*.85+i.heave*.5)),this.head.rotation.set(.1-i.heave*.2,Math.sin(o*3)*.08,Math.sin(o*22)*.05*i.windup),this.eyes.pupils.forEach((h,d)=>h.position.setY(Math.sin(o*13+d*2.2)*.05-.02)),this.over.copy(r.position),this.over.y+=2.95*l}}const l3=1.75;class u3{constructor(e){this.group=new Mt,this.joined=[0,0,0],this.swell=0,this.tied=new U,this.butler=new tf(e),this.chef=new tf(e,"chef"),this.grandma=new tf(e,"grandma"),this.horse=new n3(e),this.group.add(this.butler.group,this.chef.group,this.grandma.group,this.horse.group)}reset(){this.joined=[0,0,0],this.swell=0}newest(e,t){return t.copy(e===1?this.chef.over:e===2?this.grandma.over:e===3?this.horse.over:this.butler.over)}update(e,t,i,r){const{how:s,since:o,windup:a,heave:l,side:u,hurry:c,time:h}=i;this.joined=this.joined.map((f,m)=>i.act>m?Math.min(1,f+e*.95):0),this.swell=i.act>3?Math.min(1,this.swell+e*.8):0;const d=s==="flop"?Math.max(0,this.swell-o*1.6):(Math.floor(this.swell*3)+Math.min(1,this.swell*3%1*3))/3,p=1+Math.min(1,d)*(l3-1)*(1+a*.14-l*.05),g=i.z-(p-1)*1.5;this.butler.update(e,t,{how:s,since:o,x:i.x,z:g,size:p,hop:r(i.x,g,2.1),windup:a,heave:l,side:u,hurry:c,time:h});const M=(f,m,x,y)=>{const w=this.joined[m];if(f.group.visible=w>0,w===0)return;const T=1-(1-w)*(1-w),_=ti(i.x+x*(2.3+(p-1)*1.1)+u*l*.4,-5.3,5.3),S=g-y-l*.35,C=x*9.6,R=C+(_-C)*T,L=S-(1-T)*5;f.update(e,t,{how:s,since:Math.max(0,o-.08*(m+1)),x:R,z:L,size:m===1?.88:1.04,hop:Math.max(r(R,L,2.1),Math.sin(w*Math.PI*3)*(1-w)*.9),windup:a*w,heave:l,side:u,hurry:c*(m===1?1.35:1.1),time:h+m*1.7})};M(this.chef,0,-1,1.5),M(this.grandma,1,1,1.9);const v=this.joined[2];if(this.horse.group.visible=v>0,v>0){const f=1-(1-v)*(1-v),m=i.x*.8,x=g-4.8-(p-1)*1.4-(1-f)*9;this.tied.set(i.x,1.25*p,g-.5*p),this.horse.update(e,{how:s,since:o,x:m+(1-f)*8,z:x-l*.9,hop:r(m,x,2.3),heave:l,hurry:c*1.25,time:h,tied:this.tied})}}}const c3='ui-rounded, "Arial Rounded MT Bold", "Trebuchet MS", system-ui, sans-serif',nv="#21101f",Ws="#fff3d0",h3="#ffd23f",iv=1.05;class f3{constructor(e){this.pops=[],this.headline=null,this.placed=[],this.seen=new U,this.canvas=e}clear(){var e;this.pops=[],this.headline=null,(e=this.canvas.getContext("2d"))==null||e.clearRect(0,0,this.canvas.width,this.canvas.height)}project(e,t){return this.seen.copy(e).project(t),{x:(this.seen.x*.5+.5)*this.canvas.width,y:(.5-this.seen.y*.5)*this.canvas.height}}shout(e,t=Ws,i=1,r=.95){this.headline&&this.headline.rank>i||(this.headline={text:e,colour:t,age:0,lasts:r,rank:i})}pop(e,t,i,r=Ws,s=1){const{x:o,y:a}=this.project(t,i);this.pops.length>4&&this.pops.shift(),this.pops.push({text:e,x:o,y:a,age:0,size:s,colour:r})}draw(e,t){const i=this.canvas.getContext("2d");if(!i)return;const{free:r,shape:s}=t.layout;i.clearRect(0,0,this.canvas.width,this.canvas.height);const o={left:r.left+8,top:r.top+6,right:r.right-8,bottom:r.bottom-6},a=o.right-o.left,l=o.bottom-o.top;if(a<60||l<60)return;i.textAlign="center",i.textBaseline="middle",i.lineJoin="round";const u=s==="wide"?34:24;if(this.placed=[],this.headline){const v=this.headline;if(v.age+=e,v.age>=v.lasts)this.headline=null;else{const f=Math.min(s==="wide"?104:s==="short"?58:64,l*.26),m=t.steady?1:1+Math.pow(Math.max(0,1-v.age*6),2)*.9+Math.sin(Math.min(1,v.age*3)*Math.PI)*.05,x=t.steady?0:Math.sin(v.age*46)*f*.06*Math.max(0,1-v.age*3);this.words(i,v.text,(o.left+o.right)/2+x,o.top+f*.66,f,v.colour,Math.min(1,(v.lasts-v.age)*6),o,m),o.top+=f*1.3}}const c=this.project(t.rider,t.camera),h=Math.min(s==="wide"?66:44,l*.2),d=Math.min(a/2-h,s==="wide"?250:170),p=d+h*.95,g=Math.min(Math.max(c.x,o.left+p),o.right-p),M=Math.min(Math.max(c.y-h*.4,o.top+h),o.bottom-h*2.4);for(const v of[-1,1]){const f=t.lean===v?t.urgency:0,m=Math.max(f,t.lesson*.95);if(m<.05)continue;const x=t.steady?0:Math.sin(t.time*(f>.2?20:7))*.5+.5;this.arrow(i,g+v*(d+x*h*.12),M,v,h*(.8+f*.25),m,f>.2?h3:Ws);const y=g+v*d;this.placed.push({left:y-h*.75,right:y+h*.75,top:M-h*.7,bottom:M+h*.7}),t.lesson>.3&&t.device==="keyboard"&&this.words(i,v<0?"A":"D",g+v*d,M+h*1.05,u*.8,Ws,t.lesson,o)}if(t.lesson>.3&&(t.device==="touch"?this.words(i,"Drag here to lean",o.left+a*.25,o.bottom-u,u*.75,Ws,t.lesson,o):this.words(i,t.device==="gamepad"?"Left stick to lean":"Lean!",g+d,M-h*1.15,u,Ws,t.lesson,o)),t.windup>0){const v=this.project(t.puller,t.camera);this.words(i,"!",v.x,v.y,u*(1.1+t.windup*1.1),"#ff5a3c",1,o)}this.pops=this.pops.filter(v=>v.age<iv);for(const v of this.pops){v.age+=e;const f=t.steady?1:Math.min(1,v.age*9)*(1+Math.max(0,.18-v.age)*2.4);this.words(i,v.text,v.x,v.y-v.age*46,u*v.size*f,v.colour,Math.min(1,(iv-v.age)*3),o,1,!0)}}words(e,t,i,r,s,o,a,l,u=1,c=!1){let h=Math.max(8,s);const d=()=>(e.font=`900 ${h.toFixed(1)}px ${c3}`,e.measureText(t).width+h*.3);let p=d();const g=l.right-l.left;p>g&&(h*=g/p,p=d());const M=Math.min(Math.max(i,l.left+p/2),l.right-p/2);let v=Math.min(Math.max(r,l.top+h*.65),l.bottom-h*.65);const f=()=>({left:M-p/2,right:M+p/2,top:v-h*.58,bottom:v+h*.58});if(c){for(let x=0;x<6;x+=1){const y=f(),w=this.placed.find(T=>T.left<y.right&&T.right>y.left&&T.top<y.bottom&&T.bottom>y.top);if(!w)break;v=w.bottom+h*.6}if(v>l.bottom-h*.5)return}this.placed.push(f());const m=Math.min(u,g/p);e.save(),e.translate(M,v+(m-1)*h*.65),e.scale(m,m),e.globalAlpha=Math.max(0,Math.min(1,a)),e.lineWidth=h*.24,e.strokeStyle=nv,e.strokeText(t,0,0),e.fillStyle=o,e.fillText(t,0,0),e.restore()}arrow(e,t,i,r,s,o,a){const l=[[.6,0],[-.05,-.55],[-.05,-.24],[-.6,-.24],[-.6,.24],[-.05,.24],[-.05,.55]];e.save(),e.translate(t,i),e.scale(r*s,s),e.globalAlpha=Math.min(1,o),e.beginPath(),l.forEach(([u,c],h)=>{h===0?e.moveTo(u,c):e.lineTo(u,c)}),e.closePath(),e.lineWidth=.16,e.strokeStyle=nv,e.stroke(),e.fillStyle=a,e.fill(),e.restore()}}const ra=8,Xs=24,rv=.33;class d3{constructor(e){this.count=0,this.pop=0,this.sway=0,this.swaySpeed=0,this.lastX=0,this.next=0,this.place=new Float32Array(Xs*3),this.speed=new Float32Array(Xs*3),this.life=new Float32Array(Xs),this.spare=new kt,this.top=new U,this.mesh=new pl(By(),zy(e),ra+Xs),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.clear()}clear(){this.count=0,this.life.fill(0)}add(){this.count=Math.min(ra,this.count+1),this.pop=1}drop(e){for(let t=0;t<e&&this.count>0;t+=1){this.count-=1;const i=this.next;this.next=(this.next+1)%Xs,this.place.set([this.top.x,this.top.y+this.count*rv,this.top.z],i*3),this.speed.set([(Math.random()-.5)*7,3+Math.random()*4,(Math.random()-.7)*4],i*3),this.life[i]=1.5}}get size(){return this.count}update(e,t,i,r){this.top.copy(t);const s=e>0?(t.x-this.lastX)/e:0;this.lastX=t.x,this.swaySpeed+=(-s*1.6-this.sway*42-this.swaySpeed*4.5)*e,this.sway=Math.max(-.3,Math.min(.3,this.sway+this.swaySpeed*e)),this.pop=Math.max(0,this.pop-e*5);for(let o=0;o<ra+Xs;o+=1){const{position:a,rotation:l,scale:u}=this.spare;if(o<ra){const c=o<this.count,h=o===this.count-1?1+this.pop*.9:1+this.pop*.12;a.set(t.x+this.sway*Math.pow(o+1,1.35)*.32+Math.sin(r*7+o*.8)*.012*o,t.y+.2+o*rv*(1+this.pop*.12),t.z+o%2*.05),l.set(0,o%2?Math.PI:0,(o%2?1:-1)*(.45+this.sway*(o+1)*.16)),u.setScalar(c?.4*h:1e-4)}else{const c=o-ra;this.life[c]=Math.max(0,this.life[c]-e),this.speed[c*3+1]-=12*e;for(let h=0;h<3;h+=1)this.place[c*3+h]+=(this.speed[c*3+h]+(h===2?i*.5:0))*e;a.set(this.place[c*3],Math.max(.2,this.place[c*3+1]),this.place[c*3+2]),l.set(this.life[c]*8+c,this.life[c]*5,c),u.setScalar(Math.max(1e-4,Math.min(1,this.life[c]*3)*.44))}this.spare.updateMatrix(),this.mesh.setMatrixAt(o,this.spare.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}}const sa=12.4,fu=2.7,nf=7.3,du=12.5,is=26,zu=4,rf=(is+zu)*2,p3=78,sv=21,m3=4,g3=[44,...cs.slice(1).map(({from:n})=>Sc(n)),Sc(Nn)];function v3(n){const e=new Mt,t=gl(n);t.repeat.set(12,3);const i=Zb(n),r=new nt({color:7222295,bumpMap:t,roughness:.8}),s=new nt({map:i,bumpMap:i,bumpScale:.6,roughness:.55,emissive:16777215,emissiveMap:i,emissiveIntensity:.62}),o=new nt({color:14267242,bumpMap:t,roughness:.9}),a=new nt({color:16777215,roughness:.3,emissive:16765562,emissiveIntensity:.5}),l=new rn(sa,fu,.24),u=new wi(sa-.3,fu-.3),c=new At(.07,.07,du-nf,8),h=new _t(.13,10,8),d=new kt,p=new Ke,g=[0,1].map(()=>{const M=new Mt,v=new Mt;v.position.y=nf-du,M.add(v);const f=new ft(l,r);f.castShadow=!0;const m=new ft(u,s);m.position.z=.13,v.add(f,m);for(const y of[-1,1]){const w=new ft(c,o);w.position.set(y*sa*.4,(du-nf)/2,0),v.add(w)}const x=new pl(h,a,rf);for(let y=0;y<rf;y+=1){const w=y<is*2,T=w?y%is:(y-is*2)%zu,_=(w?y<is:y-is*2<zu)?1:-1;w?d.position.set(((T+.5)/is-.5)*sa,_*fu/2,.16):d.position.set(_*sa/2,((T+.5)/zu-.5)*fu,.16),d.updateMatrix(),x.setMatrixAt(y,d.matrix),x.setColorAt(y,p.set(16777215))}return v.add(x),e.add(M),{gate:M,bulbs:x}});return{group:e,update(M,v,f,m){const x=g3.filter(y=>y-M>-9&&y-M<p3).slice(0,2);g.forEach(({gate:y,bulbs:w},T)=>{if(y.visible=T<x.length,!y.visible)return;const _=Math.min(1,Math.max(0,(sv-(x[T]-M))/(sv-m3)));y.position.set(0,du,-(x[T]-M)),y.rotation.x=_*_*(3-2*_)*1.42+(m?0:Math.sin(v*1.6+T)*.05*(1-_));for(let S=0;S<rf;S+=1){const C=m?.9:(S+Math.floor(v*(6+f*12)))%3===0?1:.28+f*.4;w.setColorAt(S,p.set(16769696).multiplyScalar(C*2.2))}w.instanceColor&&(w.instanceColor.needsUpdate=!0)}),s.emissiveIntensity=.62+(m?0:f*.35)}}}const _3=1.25,ov=1.35,x3=[16771488,16765527,16777215],sf=[ol,al,16765527,16777215,9425904],av=["WHOA!","SO CLOSE!","NOT YET!"],y3=["The butler pulled and you forgot to lean back.","The butler and the chef pulled. You did not lean back.","Grandma is stronger than she looks.","You were out-pulled by a horse in a top hat.","The butler got very big and you got very flat."],of=["#fff3d0","#ffb14a","#ff9ccf","#ffd23f","#ff7a5c"];function M3(n){const e=new am;e.background=new Ke(1838882),e.fog=new om(1838882,32,118);const t=new rl(n.renderer);e.environment=t.fromScene(new Rb,.04).texture,e.environmentIntensity=.32,t.dispose();const i=new Xn(50,1,.1,160),r=new yc(16769720,2.5);r.position.set(3,13,5),r.target.position.set(0,0,-5),r.castShadow=!0;const s=n.quality==="high"?2048:1024;r.shadow.mapSize.set(s,s),r.shadow.camera.left=-13,r.shadow.camera.right=13,r.shadow.camera.top=26,r.shadow.camera.bottom=-12,r.shadow.camera.far=50,r.shadow.bias=-6e-4,r.shadow.normalBias=.03,e.add(r,r.target,new _y(16763352,3806256,.5));const o=new yc(16773340,.9);e.add(o,o.target);const a=Qb(n),l=new s3(n),u=new o3(n),c=new u3(n),h=c.butler,d=new d3(n),p=v3(n),g=new e3(n.quality==="low"?90:220),M=new dm(16777215,0,16,1.6);e.add(a.group,p.group,l.group,u.group,c.group,d.mesh,g.mesh,M);const v=new f3(n.hud.canvas),f=Pb(n),m=new U,x=new U,y=new U,w=new U,T=new U;let _="attract",S=0,C=0,R=0,L=0,z=0,Y=0,I=0,V=0,Q=0,H=1,W=!1,B=!1,q="",J=-10,pe=0,le=0,k=0,se=0,me=50,ce=!1,ge=-1,Ue=0;const et=new U,Te=oe=>{n.reducedMotion||(V=Math.max(V,oe))},Oe=(oe,P,Ye,Be)=>v.pop(oe,P,i,Ye,Be),Ce=(oe,P,Ye,Be=0)=>{M.position.set(oe.x,Math.max(1.6,oe.y+.4),oe.z+.8),M.color.set(P),le=Ye*(n.reducedMotion?.2:1),pe=.34,n.reducedMotion||(k=Math.max(k,Be))},ie={act(oe){const{caption:P}=cs[oe];v.shout(P,of[oe],3,1.5),f.play("act",oe),oe===3&&f.play("horse"),Te(.3),m.set(F.rugX,5,-7),Ce(m,of[oe],260,1),g.burst(m,40,8,.26,sf)},saved(oe){f.play("boing"),Te(.22),v.shout(av[F.saves%av.length],"#ffe07a",2,.8),m.copy(u.at),Ce(m,16765503,60),m.x+=oe*.5,m.y=.8,g.burst(m,16,4,.16,[15981722,11017262]),d.drop(3)},count(oe){v.shout(`${oe}!`,"#ffd23f",4,.8),f.play("count",3-oe),k=n.reducedMotion?0:Math.max(k,.7)},windup(){f.play("creak")},pull(oe){f.play("yoink"),F.act>2&&f.play("horse"),Te(.3+F.act*.06),se=n.reducedMotion?0:1,m.copy(h.over),m.x+=oe*1.1,Ce(m,16738876,90+F.act*24,.4+F.act*.12),g.burst(m,6+F.act*5,5,.2,[15981722,16777215]),v.shout(cs[F.act].yoink,"#ff7a5c",1,.95)},held(oe){f.play("held"),m.copy(u.at),m.y+=1.9,Ce(m,10354608,40),Oe(`Still on! +${oe}`,m,"#9dffb0",.8)},buck(){f.play("buck"),Te(.09)},moon(oe,P){f.play("moon",F.combo);const Ye=F.course.moons[oe];m.set(Ye.x,Ye.y,-(Ye.at-F.travelled)),g.burst(m,10+F.act*4,3.4+F.act*.5,.16*Ye.size,x3),Ce(m,16765527,70+F.combo*14),d.add(),Ye.x!==F.riderX&&(H=Math.sign(Ye.x-F.riderX)),Oe(`+${P}`,m,"#ffe07a",.85+F.combo*.07+F.act*.08),F.combo===5&&F.run===5&&v.shout("MOON GREEDY!","#ffe07a",1,.8)},missed(){f.play("miss"),ge>=0&&Oe("Missed!",et,"#fff3d0",.8)},toppled(oe){f.play("topple"),Te(.14),m.set(oe*3.4,3.4,-30),Oe("TIMBER!",m,oe<0?"#ff8a78":"#8dffae",1)},bumped(oe){f.play("splat"),Te(.5),J=F.time,m.set(F.rugX,.8,-1.2),g.burst(m,34,6,.24,[oe<0?ol:al]),Ce(m,oe<0?ol:al,170,.6),d.drop(5),v.shout("WAXED!",oe<0?"#ff8a78":"#8dffae",2,.9)},lunge(){f.play("swipe"),ge=F.course.moons.findIndex((Be,je)=>!F.taken.has(je)&&Be.at>F.travelled-.5);const oe=ge<0?null:F.course.moons[ge],P=oe!==null&&oe.at-F.travelled<9&&Math.abs(oe.x-F.riderX)<4.2;H=(oe&&P?oe.x-F.riderX:F.lean)<0?-1:1,P||(ge=-1),ce=!0,m.copy(u.at),m.y+=1,Ce(m,16774096,26)},fell(oe){_="fall",C=0,W=!1,se=0,d.drop(99),Ce(u.at,16730668,150,1),v.shout("OFF YOU GO!","#ff9a5c",5,ao),F.time-J<1.1?q="A candle the size of a lamppost got you.":F.pullPhase==="pull"&&F.pullSide===oe?q=y3[F.act]:q="You ran out of rug. The butler sends his regards.",f.play("fall")},lasted(){_="win",C=0,q="Thirty seconds. The butler, the chef, grandma and the horse all need a lie down.",v.shout("YEE-HAW!","#ffd23f",5,ov),Ce(u.at,16765527,240,1),f.play("win"),m.set(F.rugX,2.4,-.5),g.burst(m,80,8,.24,sf)}};let F=new Qg(Math.random,ie);const ve=oe=>{const P=_==="ride"||_==="attract",Ye=P&&F.pullPhase==="windup"?F.pullAt:0,Be=P&&F.pullPhase==="pull"?Math.sin(Math.min(1,F.pullAt*1.15)*Math.PI):0,je=_==="fall"?1-Math.exp(-C*4):0,de=_==="win"?Math.max(0,1-C*2):1,rt=n.reducedMotion?.5:1;Q+=(F.pullSide*(Ye*.5+Be*1.5)-Q)*Math.min(1,oe*14);const Ie=Math.sin(S*5.1)*.05*de,$e=_==="attract"?0:F.act,b=.42+$e*.16,E=_==="ride"?a.hurdle(F.rugX,.4,1.5):0;if(l.set({x:F.rugX,z:-Be*.35-je*4.6,yaw:-Q*.14-F.rugSpeed*.025*de,roll:ti(-F.shove*.075-F.lean*.13,-.5,.5)*de*(1-je),pitch:(Ie+F.kick*(.1+$e*.02)*rt-Be*.08)*(1-je)+je*.55,lift:.52+E+F.kick*b*rt*de+Math.sin(S*4.3)*.05*de+je*.75-(_==="win"?Math.min(.35,C*.7):0),ripple:((.055+F.heat*.05+Be*.05)*de+.012)*(1+je*.7),time:S}),c.update(oe,l,{how:_==="fall"?"gloat":_==="win"?"flop":"pull",act:$e,since:C,x:F.rugX+Q,z:-3.6500000000000004-Be*.8-je*4.6-(_==="win"?Math.min(1.4,C*2.4):0),windup:Ye,heave:Be,side:F.pullSide,hurry:_==="win"?0:_==="fall"?9:11+F.heat*9,time:S},a.hurdle),ce){const X=ge<0?null:F.course.moons[ge];X?et.set(X.x,X.y,ti(-(X.at-F.travelled),-7,-.3)):et.set(u.at.x+H*1.6,u.at.y+2.3,u.at.z-.8)}u.update(oe,l,{how:_==="fall"||_==="win"?_:"ride",since:C,across:ti(F.slip,-1,1)*La*.8,lean:F.lean*de,slipSpeed:F.slipSpeed*de,panic:_==="win"?0:ti((Math.abs(F.slip)-.3)/.5,Be*.35,1),lunge:ce?1:0,lungeSide:H,grab:ce?et:null,side:Math.sign(F.slip)||1,kick:F.kick,time:S}),(F.lungeLeft===0||F.over)&&(ce=!1),d.update(oe,u.crown,L,S),k=Math.max(0,k-oe*2.2),pe=Math.max(0,pe-oe),M.intensity=le*(pe/.34),p.update(R,S,Math.max(k,_==="win"?1:0),n.reducedMotion),a.update(R,S,F.taken,$e,k,_==="fall"||_==="win"),g.update(oe,L)},he=(oe,P)=>{const Ye=i.aspect<.8;if(_==="attract"){const de=.72+(n.reducedMotion?0:Math.sin(S*.25)*.2),rt=Ye?0:3.6,Ie=Ye?9.8:9;w.set(F.rugX+Math.sin(de)*Ie,3,-1.4+Math.cos(de)*Ie),T.set(F.rugX-Math.cos(de)*rt,Ye?-3.5:1.3,-1.4+Math.sin(de)*rt)}else if(_==="fall"||_==="win"){const de=Ye?_==="fall"?10:13:_==="fall"?6.4:8,rt=Math.tan(Ou.degToRad(me/2))*i.aspect*de,Ie=u.at.x-(Ye?-.4:rt*.52);w.set(Ie,3,1.2+de),T.set(Ie,Ye?B?3-de*.76:1.6:_==="fall"?.5:.9,1.2)}else{const de=F.act+(F.act>3?1:0);w.set(F.rugX*.76+(Ye?1.1:2),(Ye?5.9:5.3)+de*.32,(Ye?8.4:7.9)+de*.34),T.set(F.rugX*.84-.1,(Ye?1.3:1.55)+de*.1,-4.4)}const Be=P?1:1-Math.exp(-oe*(_==="ride"?7:3.2));x.lerp(w,Be),y.lerp(T,Be),i.position.copy(x),V=Math.max(0,V-oe*1.1),V>0&&(i.position.x+=Math.sin(S*71)*V*.35,i.position.y+=Math.sin(S*83)*V*.3),se=Math.max(0,se-oe*3.4);const je=me*(1-se*.07);Math.abs(i.fov-je)>.01&&(i.fov=je,i.updateProjectionMatrix()),i.lookAt(y),o.position.copy(x),o.target.position.set(F.rugX,1,-2),_==="ride"&&!n.reducedMotion&&i.rotateZ(-F.lean*.035),i.updateMatrixWorld()},xe=()=>{n.hud.counter("score","Score",F.score.toLocaleString("en-US")),n.hud.counter("combo","Moon streak",`x${Math.max(1,F.combo)}`),n.hud.counter("time","Seconds left",String(Math.ceil(Math.max(0,Nn-F.time))));const oe=jg(F.score);oe>Ue&&(Ue=oe,n.hud.say(`Rank up: ${Jd[Ue][1]}`,1.8),_==="ride"&&f.play("rank")),n.hud.meter("grip","Grip",_==="fall"?0:1-Math.min(1,Math.abs(F.slip)))},qe=()=>{B=!0;const oe=_==="win";v.clear(),n.end({won:oe,title:Jd[jg(F.score)][1],reason:q,results:[{label:"Time on the rug",value:`${Math.min(Nn,F.time).toFixed(1)} s`},{label:"Paper moons",value:String(F.moons)},{label:"Best streak",value:`x${Math.max(1,F.bestCombo)}`},{label:"Pulls held",value:String(F.pullsHeld)}]})},ke=oe=>{C+=oe,L=F.speed*Math.max(0,1-C*(_==="fall"?1.15:.9)),R+=L*oe,F.kick=Math.max(0,F.kick-oe*3),_==="fall"&&!W&&C>ao&&(W=!0,f.play("thud"),Te(.45),m.copy(u.at),g.burst(m,26,4,.2,[13350042,10258288]),m.y+=1.4,B||v.shout("RUG BURN!","#ff9a5c",6,1),Ce(m,16757370,90)),_==="win"&&!n.reducedMotion&&C<5&&Math.random()<oe*5&&(m.set(F.rugX+(Math.random()-.5)*8,4+Math.random()*2,-2-Math.random()*5),g.burst(m,12,3,.22,sf))},Qe=oe=>{const P=S%3.4;F.pullPhase=P<2.3?"rest":P<2.85?"windup":"pull",F.pullAt=P<2.3?0:P<2.85?(P-2.3)/.55:(P-2.85)/.55,P<2.2&&(F.pullSide=Math.floor(S/3.4)%2?1:-1),F.lean=Math.sin(S*1.7)*.5,F.slip=Math.sin(S*1.7+2.6)*.62,F.kick=Math.max(0,1-S%.7*3),F.shove=Math.sin(S*2.3)*1.5,L=9,R=(R+L*oe)%400},Ze=oe=>{F=new Qg(Math.random,ie),a.setCourse(oe?F.course:{moons:F.course.moons,falls:[]}),R=0,g.clear(),c.reset(),d.clear(),ce=!1,pe=0,k=0,se=0,Ue=0};return Ze(!1),ve(0),he(0,!0),{scene:e,camera:i,start(){Ze(!0),v.clear(),_="ride",C=0,z=0,Y=1,I=0,V=0,Q=0,B=!1,W=!1,J=-10,n.hud.objective("Stay on the rug"),xe(),ve(0),he(0,!0),f.play("go"),v.shout(cs[0].caption,of[0],1,1.3)},update(oe,P){if(S+=oe,_==="ride"){z=ti(z+P.look.x*3.2,-1,1)*Math.exp(-oe*2.6);const rt=ti(P.move.x+z,-1,1);Math.abs(rt)>.3&&(I+=oe),(I>.5||F.time>4)&&(Y=Math.max(0,Y-oe*3)),F.step(oe,rt,P.pressed("jump")||P.pressed("primary")),R=F.travelled,L=F.speed}else ke(oe);ve(oe),he(oe,!1),xe();const Ye=_==="ride",Be=Math.abs(F.slip),je=Be>.42,de=F.pullPhase!=="rest"&&F.heat<.5;v.draw(oe,{layout:n.hud.layout(),camera:i,rider:u.at,lean:je?-Math.sign(F.slip):-F.pullSide,urgency:Ye?je?ti(.45+(Be-.42)*1.4,0,1):de?.7:0:0,lesson:Ye?Y:0,device:P.device,windup:Ye&&F.pullPhase==="windup"?.3+F.pullAt*.7:0,puller:h.over,steady:n.reducedMotion,time:S}),f.update(oe,Ye,F.heat,Ye?ti((Be-.4)/.6,0,1):0,F.act),!B&&(_==="fall"&&C>_3||_==="win"&&C>ov)&&qe()},idle(oe){S+=oe,_==="ride"&&(Ze(!1),_="attract"),_==="attract"?Qe(oe):ke(oe),ve(oe),he(oe,!1),f.update(oe,!1,0,0,0)},snapshot(){return{score:F.score,progress:Math.min(1,F.time/Nn),health:_==="fall"?0:ti(1-Math.abs(F.slip),.01,1),stats:{speed:F.speed,lean:F.lean,slip:F.slip,rugX:F.rugX,combo:F.combo,act:F.act+1,moons:F.moons,moonsOnHat:d.size,pullsHeld:F.pullsHeld,candlesHit:F.bumps,secondsLeft:Math.max(0,Nn-F.time),roundSeconds:Nn}}},resize(oe,P){const Ye=Math.tan(Ou.degToRad(23)),Be=Ou.radToDeg(2*Math.atan(Ye/(oe/Math.max(1,P))));me=ti(Be,50,74),i.fov=me,i.updateProjectionMatrix()}}}const S3={title:"Rug Rodeo",tagline:"Hold your horses. And the rug.",briefing:"The butler wants his rug back and you are standing on it. Lean to stay on for 30 seconds, grab the paper moons, and keep clear of the falling candles.",theme:{accent:"#e5383b",ink:"#fff3d0",surface:"#2a1230"},actions:{jump:"Grab"},setup:M3},w3=["primary","secondary","jump","dash","use"],lv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],uv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},pu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},E3={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},af=56,T3=.16;class A3{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,af);this.stickVector={x:s/a*(l/af),y:-o/a*(l/af)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var d,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const g of t)pu[g]&&a.add(pu[g]);for(const g of this.tapped)pu[g]&&a.add(pu[g]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const g of l){if(!g||!g.connected)continue;const M=w=>Math.abs(g.axes[w]??0)>T3?g.axes[w]:0,v=M(0),f=M(1),m=M(2),x=M(3);let y=v!==0||f!==0||m!==0||x!==0;i+=v,r-=f,s+=m*2.6*e,o-=x*1.8*e;for(const[w,T]of Object.entries(E3))(d=g.buttons[Number(w)])!=null&&d.pressed&&(a.add(T),y=!0);(p=g.buttons[9])!=null&&p.pressed&&(u=!0),y&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const R3=[],lf={items:R3},cv=lf==null?void 0:lf.items,vm=(Array.isArray(cv)?cv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),b3=new Set(vm.map(n=>n.id)),hv=vm.some(n=>n.kind==="coin"),mu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},C3={low:1,medium:1.5,high:2},P3={low:1e6,medium:16e5,high:16e5},Qd=new Set,Sn=n=>(n&&Qd.size<4e3&&Qd.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Qd],writable:!1,configurable:!1});function Ne(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function L3(n,e){var Ee;await mM();let t={...mu},i={},r=0;try{const D=JSON.parse(cn.loadSaved()||"{}");if(D&&typeof D=="object"){const Z=D.settings||{};t={volume:typeof Z.volume=="number"?Math.min(1,Math.max(0,Z.volume)):mu.volume,sensitivity:typeof Z.sensitivity=="number"?Math.min(3,Math.max(.2,Z.sensitivity)):mu.sensitivity,invertY:Z.invertY===!0,quality:["low","medium","high"].includes(Z.quality)?Z.quality:mu.quality,reducedMotion:typeof Z.reducedMotion=="boolean"?Z.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},D.store&&typeof D.store=="object"&&(i=D.store),typeof D.best=="number"&&Number.isFinite(D.best)&&(r=Math.max(0,Math.floor(D.best)))}}catch{}const s=()=>cn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Ne("canvas",{id:"toki-view",tabindex:0}),c=Ne("canvas",{id:"toki-hud-canvas"}),h=Ne("div",{class:"toki-objective"}),d=Ne("div",{class:"toki-meters"}),p=Ne("div",{class:"toki-counters"}),g=Ne("div",{class:"toki-say",role:"status"}),M=Ne("div",{class:"toki-crosshair",hidden:!0}),v=Ne("div",{class:"toki-say-room"},[g]),f=Ne("div",{id:"toki-hud"},[h,d,p,v,M]),m=Ne("div",{class:"toki-safe"}),x=Ne("div",{class:"toki-stick",hidden:!0},[Ne("div",{class:"toki-knob"})]),y=Ne("div",{class:"toki-touch-buttons",hidden:!0}),w=Ne("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ze()}),T=Ne("div",{id:"toki-screen",hidden:!0}),_=Ne("div",{id:"toki-shell"},[u,c,f,x,y,w,T,m]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const S=new Ab({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=bx,S.toneMapping=$p,S.info.autoReset=!1;let C=1,R=0,L=!1;const z=()=>{const D=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Z=Math.sqrt(P3[t.quality]/D),ue=Math.min(window.devicePixelRatio||1,C3[t.quality],Z)*C;Math.abs(ue-S.getPixelRatio())>.01&&S.setPixelRatio(ue)};z();const Y=new AudioContext,I=Y.createGain(),V=Y.createAnalyser();V.fftSize=512,I.gain.value=t.volume,I.connect(V),V.connect(Y.destination);const Q=new Float32Array(V.fftSize);let H=0;const W=new Map,B=new Map;let q=0,J=null,pe=!1;const le=[],k=()=>{const D=_.getBoundingClientRect(),Z=e.clientWidth||1,ue=e.clientHeight||1,G=jn=>{const ci=jn.getBoundingClientRect();return ci.width<1||ci.height<1?null:Object.freeze({left:Math.floor(ci.left-D.left),top:Math.floor(ci.top-D.top),right:Math.ceil(ci.right-D.left),bottom:Math.ceil(ci.bottom-D.top)})},_e=window.getComputedStyle(m),He=jn=>Math.max(0,Math.round(parseFloat(jn)||0)),we=Object.freeze({top:He(_e.paddingTop),right:He(_e.paddingRight),bottom:He(_e.paddingBottom),left:He(_e.paddingLeft)}),st=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),Et=G(h),Pt=G(d),Gt=G(p),xn=G(v),Bn=G(y),Vi=G(w);let Ri=we.left,Vt=we.top,zn=Z-we.right,ui=ue-we.bottom;for(const jn of[Et,Vi,Gt,Pt,xn])jn&&(jn.top+jn.bottom<ue?Vt=Math.max(Vt,jn.bottom):ui=Math.min(ui,jn.top));return Bn&&Bn.top<ui&&Bn.bottom>Vt&&((Bn.left-Ri)*(ui-Vt)>=(zn-Ri)*(Bn.top-Vt)?zn=Math.min(zn,Bn.left):ui=Bn.top),zn=Math.max(Ri,zn),ui=Math.max(Vt,ui),Object.freeze({width:Z,height:ue,shape:st==="upright"||st==="short"?st:"wide",touch:!w.hidden,inset:we,objective:Et,meters:Pt,counters:Gt,say:xn,actions:Bn,pause:Vi,free:Object.freeze({left:Ri,top:Vt,right:zn,bottom:ui})})},se={layout(){return J??(J=k())},onLayout(D){typeof D=="function"&&le.length<8&&le.push(D)},objective(D){h.textContent!==D&&(J=null),h.textContent=Sn(D),h.hidden=!D},meter(D,Z,ue){let G=W.get(D);if(ue===null){G==null||G.row.remove(),W.delete(D),J=null;return}if(!G){J=null;const _e=Ne("div",{class:"toki-meter-fill"}),He=Ne("div",{class:"toki-meter"},[Ne("span",{text:Sn(Z)}),Ne("div",{class:"toki-meter-track"},[_e])]);d.append(He),G={row:He,fill:_e},W.set(D,G)}G.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ue))*100)}%`},counter(D,Z,ue){let G=B.get(D);if(ue===null){G==null||G.row.remove(),B.delete(D),J=null;return}if(!G){J=null;const _e=Ne("strong"),He=Ne("div",{class:"toki-counter"},[Ne("span",{text:Sn(Z)}),_e]);p.append(He),G={row:He,value:_e},B.set(D,G)}G.value.textContent!==ue&&((G.value.textContent||"").length!==ue.length&&(J=null),G.value.textContent=Sn(ue))},say(D,Z=4){g.textContent=Sn(D),g.hidden=!D,J=null,window.clearTimeout(q),D&&(q=window.setTimeout(()=>{g.hidden=!0,J=null},Z*1e3))},crosshair(D){M.hidden=!D},canvas:c},me=()=>{var D;se.objective("");for(const Z of[...W.keys()])se.meter(Z,"",null);for(const Z of[...B.keys()])se.counter(Z,"",null);se.say(""),se.crosshair(!1),(D=c.getContext("2d"))==null||D.clearRect(0,0,c.width,c.height)};let ce=a?"preview":"title",ge=!1,Ue={title:"",reason:"",results:[],newBest:!1};const et=(D,Z)=>typeof D=="string"||typeof D=="number"?String(D).replace(/\s+/g," ").trim().slice(0,Z):"",Te={renderer:S,audio:{ctx:Y,out:I},hud:se,owns:D=>b3.has(D)&&cn.owns(D),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(D,Z){const ue=document.createElement("canvas");return ue.width=Math.max(1,Math.min(4096,Math.floor(D))),ue.height=Math.max(1,Math.min(4096,Math.floor(Z))),ue},end(D){if(ce!=="playing")return;ce="ended",ge=!!(D!=null&&D.won),Ce.releaseAll(),ve();const Z=Math.max(0,Math.floor(he.snapshot().score||0)),ue=(Array.isArray(D==null?void 0:D.results)?D.results:[]).slice(0,6).map(_e=>({label:et(_e==null?void 0:_e.label,24),value:et(_e==null?void 0:_e.value,24)})).filter(_e=>_e.label&&_e.value),G=Z>r;G&&(r=Z,s()),Ue={title:et(D==null?void 0:D.title,40),reason:et(D==null?void 0:D.reason,160),results:ue,newBest:G},cn.gameOver(Z,ge),fe("ended")},store:{get:D=>i[D],set(D,Z){D.length>32||Object.keys(i).length>=16&&!(D in i)||(i[D]=typeof Z=="string"?Z.slice(0,120):Z,s())}}};if(a){const D=(o.get("preview")||"").split(",").filter(Boolean);cn.setOwnedForPreview(D),f.hidden=!0;const Z=new am;Z.background=new Ke(1645345),Z.add(new _y(14673663,2105898,1.1));const ue=new yc(16777215,2.4);ue.position.set(3,5,4),ue.castShadow=!0,Z.add(ue);const G=new yc(10467327,1.2);G.position.set(-4,2,-3),Z.add(G);const _e=new ft(new um(1.6,48),new nt({color:2369070,roughness:.9}));_e.rotation.x=-Math.PI/2,_e.receiveShadow=!0,Z.add(_e);const He=n.preview?n.preview(Te,D):new Mt,we=new Yr().setFromObject(He),st=we.getSize(new U),Et=we.getCenter(new U),Pt=1.5/Math.max(st.x,st.y,st.z,.001),Gt=new Mt;He.position.sub(Et),Gt.add(He),Gt.scale.setScalar(Pt),Gt.position.y=st.y*Pt/2+.02,Z.add(Gt);const xn=new Xn(38,1,.1,50);xn.position.set(2.1,1.5,2.6),xn.lookAt(0,.7,0);const Bn=()=>{const Vt=e.clientWidth||1,zn=e.clientHeight||1;S.setSize(Vt,zn,!1),xn.aspect=Vt/zn,xn.updateProjectionMatrix()};new ResizeObserver(Bn).observe(e),Bn();let Vi=0;const Ri=Vt=>{l||(Gt.rotation.y=Vt*6e-4),S.info.reset(),S.render(Z,xn),Vi+=1,cn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Vi,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:_u,audioPeak:0,camera:[xn.position.x,xn.position.y,xn.position.z],yaw:0,pitch:0,device:"keyboard"}),Vi===3&&cn.ready(),window.requestAnimationFrame(Ri)};window.requestAnimationFrame(Ri);return}const Oe=w3.filter(D=>typeof n.actions[D]=="string"),Ce=new A3({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{ce==="playing"?Ze():ce==="paused"&&Be==="pause"&&oe()},onTouch:()=>{je=!0,de()},onStick:D=>{x.hidden=!D,D&&(x.style.left=`${D.x}px`,x.style.top=`${D.y}px`,x.firstElementChild.style.transform=`translate(${D.dx}px, ${D.dy}px)`)}});for(const D of Oe){const Z=Ne("button",{type:"button",class:`toki-touch toki-touch-${D}`,text:Sn(n.actions[D])}),ue=G=>_e=>{_e.preventDefault(),Ce.setTouchAction(D,G)};Z.addEventListener("pointerdown",ue(!0));for(const G of["pointerup","pointercancel","pointerleave"])Z.addEventListener(G,ue(!1));y.append(Z)}let ie=!1;const F=()=>{var D;if(Ce.device==="keyboard")try{const Z=u.requestPointerLock();(D=Z==null?void 0:Z.catch)==null||D.call(Z,()=>{})}catch{}},ve=()=>{document.pointerLockElement&&document.exitPointerLock(),ie=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?ie=!0:ie&&ce==="playing"&&(ie=!1,Ze())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ce==="playing"&&Ze()}),u.addEventListener("pointerdown",D=>{window.focus(),ce==="playing"&&D.pointerType==="mouse"&&F()});const he=n.setup(Te),xe={};for(const D of n.options||[])xe[D.id]=((Ee=D.choices[0])==null?void 0:Ee.id)??"";let qe=0,ke=0;const Qe=()=>{me(),Ce.releaseAll(),he.start({...xe}),qe=0,ke=0,H=0,ce="playing",fe(null),Y.resume(),cn.gameplayStart(),F(),L=!1,R=0},Ze=()=>{ce==="playing"&&(ce="paused",Ce.releaseAll(),ve(),Y.suspend(),fe("pause"))},oe=()=>{ce==="paused"&&(ce="playing",fe(null),Y.resume(),F())},P=()=>{me(),ce="title",Y.resume(),fe("title")};cn.onPause(()=>Ze()),cn.onContinue(()=>{ce!=="ended"||ge||!hv||!he.resume||(Ce.releaseAll(),he.resume(),ce="playing",fe(null),Y.resume())}),window.addEventListener("keydown",D=>{D.code!=="Enter"||D.repeat||Be!=="title"&&Be!=="ended"&&Be!=="pause"||(D.preventDefault(),Be==="pause"?oe():Qe())});const Ye=D=>{var Z;D&&(window.parent===window||(Z=navigator.userActivation)!=null&&Z.hasBeenActive)&&D.focus({preventScroll:!0})};let Be=null,je=!1;function de(){const D=je&&Be===null;y.hidden===D&&(J=null,pe=!0),y.hidden=!D,w.hidden=!D}let rt="title";const Ie=(D,Z,ue,G=!1)=>Ne("button",{id:D,type:"button",class:G?"toki-button toki-primary":"toki-button",text:Z,onclick:ue}),$e=(D,Z,ue,G)=>Ne("div",{class:"toki-field"},[Ne("span",{class:"toki-label",text:D}),Ne("div",{class:"toki-segmented",role:"group","aria-label":D},Z.map(_e=>Ne("button",{type:"button",class:"toki-segment","aria-pressed":String(ue()===_e.id),text:_e.label,onclick:()=>{G(_e.id),fe(Be)}})))]),b=(D,Z,ue,G,_e,He)=>{const we=Ne("input",{type:"range",min:Z,max:ue,step:G,value:_e,"aria-label":D,oninput:()=>{He(Number(we.value)),s()}});return Ne("label",{class:"toki-field"},[Ne("span",{class:"toki-label",text:D}),we])},E=(D,Z,ue)=>{const G=Ne("input",{type:"checkbox","aria-label":D,oninput:()=>{ue(G.checked),s()}});return G.checked=Z,Ne("label",{class:"toki-field toki-toggle"},[Ne("span",{class:"toki-label",text:D}),G])},X=()=>vm.length>0&&cn.hasStore()?Ie("toki-store","Store",()=>cn.openStore()):null;function fe(D){if(Be=D,de(),T.hidden=D===null,T.dataset.screen=D??"",f.hidden=ce!=="playing"&&ce!=="paused",J=null,D===null){T.replaceChildren(),Ye(u);return}let Z;if(D==="title")Z=Ne("div",{class:"toki-panel toki-title"},[Ne("h1",{text:Sn(n.title)}),Ne("p",{class:"toki-tagline",text:Sn(n.tagline)}),Ne("p",{class:"toki-briefing",text:Sn(n.briefing)}),...(n.options||[]).map(ue=>$e(Sn(ue.label),ue.choices.map(G=>({id:G.id,label:Sn(G.label)})),()=>xe[ue.id],G=>{xe[ue.id]=G})),Ne("div",{class:"toki-row"},[Ie("toki-play","Play",Qe,!0),X(),Ie("toki-settings","Settings",()=>{rt="title",fe("settings")}),Ie("toki-controls","Controls",()=>{rt="title",fe("controls")})])]);else if(D==="pause")Z=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Paused"}),Ne("div",{class:"toki-column"},[Ie("toki-resume","Resume",oe,!0),X(),Ie("toki-settings","Settings",()=>{rt="pause",fe("settings")}),Ie("toki-controls","Controls",()=>{rt="pause",fe("controls")}),Ie("toki-restart","Restart",Qe),Ie("toki-title","Quit to title",P)])]);else if(D==="ended"){const ue=Math.max(0,Math.floor(he.snapshot().score||0)),G=_e=>_e.toLocaleString("en-US");Z=Ne("div",{class:`toki-panel toki-ended ${ge?"toki-won":"toki-lost"}`},[Ne("p",{class:"toki-tagline",text:ge?"Run complete":"Run over"}),Ne("h2",{text:Sn(Ue.title)||(ge?"You made it":"Not this time")}),Ue.reason?Ne("p",{class:"toki-briefing",text:Sn(Ue.reason)}):null,Ne("div",{class:"toki-scoreline"},[Ne("div",{class:"toki-score"},[Ne("span",{class:"toki-label",text:"Score"}),Ne("strong",{text:G(ue)})]),Ne("div",{class:"toki-score toki-best"},[Ne("span",{class:"toki-label",text:Ue.newBest?"New best":"Best"}),Ne("strong",{text:G(Math.max(r,ue))})])]),Ue.results.length?Ne("dl",{class:"toki-results"},Ue.results.flatMap(_e=>[Ne("dt",{text:Sn(_e.label)}),Ne("dd",{text:Sn(_e.value)})])):null,Ne("div",{class:"toki-row"},[Ie("toki-again","Play again",Qe,!0),!ge&&hv&&he.resume&&cn.hasContinue()?Ie("toki-continue","Continue",()=>cn.offerContinue()):null,X(),Ie("toki-title","Title",P)])])}else if(D==="settings")Z=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Settings"}),b("Volume",0,1,.05,t.volume,ue=>{t.volume=ue,I.gain.value=ue}),b("Look sensitivity",.2,3,.1,t.sensitivity,ue=>{t.sensitivity=ue}),E("Invert look up and down",t.invertY,ue=>{t.invertY=ue}),$e("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,ue=>{t.quality=ue,S.shadowMap.enabled=ue!=="low",C=1,L=!1,R=0,z(),s()}),E("Reduce motion",t.reducedMotion,ue=>{t.reducedMotion=ue}),Ne("div",{class:"toki-row"},[Ie("toki-back","Back",()=>fe(rt),!0)])]);else{const ue=[["Move",lv[0][1],"Left stick"],["Look",lv[1][1],"Right stick"],...Oe.map(G=>[n.actions[G],uv[G].keyboard,uv[G].controller]),["Pause","Esc or P","Start"]];Z=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Controls"}),Ne("table",{class:"toki-table"},[Ne("thead",{},[Ne("tr",{},[Ne("th",{text:""}),Ne("th",{text:"Keyboard and mouse"}),Ne("th",{text:"Controller"})])]),Ne("tbody",{},ue.map(([G,_e,He])=>Ne("tr",{},[Ne("th",{text:G}),Ne("td",{text:_e}),Ne("td",{text:He})])))]),Ne("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ne("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ne("div",{class:"toki-row"},[Ie("toki-back","Back",()=>fe(rt),!0)])])}T.replaceChildren(Z),T.scrollTop=0,Ye(Z.querySelector(".toki-primary"))}const ae=()=>{var ue;const D=e.clientWidth||1,Z=e.clientHeight||1;z(),S.setSize(D,Z,!1),he.camera.aspect=D/Z,he.camera.updateProjectionMatrix(),c.width=D,c.height=Z,J=null,pe=!0,(ue=he.resize)==null||ue.call(he,D,Z)};new ResizeObserver(ae).observe(e),ae();const Ae=new U,Re=new U;let te=_u;const re=()=>{const D=he.scene,Z={..._u,environment:D.environment!==null,fog:D.fog!==null,post:typeof he.render=="function"};return D.traverseVisible(ue=>{if(ue instanceof Wc){Z.lights+=1,ue.castShadow&&(Z.shadowLights+=1);return}if(!(ue instanceof ft))return;Z.meshes+=1,ue.castShadow&&(Z.casters+=1);const G=Array.isArray(ue.material)?ue.material[0]:ue.material;G&&(G instanceof nt?(Z.lit+=1,(G.map||G.bumpMap||G.normalMap||G.roughnessMap)&&(Z.textured+=1),(G.bumpMap||G.normalMap)&&(Z.relief+=1),(Z.environment||G.envMap)&&(Z.reflecting+=1)):G instanceof vy||G instanceof RE||G instanceof xg?(Z.lit+=1,(G.map||G.bumpMap||G.normalMap)&&(Z.textured+=1),(G.bumpMap||G.normalMap)&&(Z.relief+=1),!(G instanceof xg)&&G.envMap&&(Z.reflecting+=1)):G instanceof _c?Z.unlit+=1:Z.custom+=1)}),Z},Se=[];let N=performance.now(),ne=0,ee=0;const be=D=>{var Et;const Z=(D-N)/1e3;N=D;const ue=Math.min(Math.max(Z,0),1/20);if(ee+=1,pe){pe=!1;const Pt=se.layout();for(const Gt of le)Gt(Pt)}ce==="playing"?(Ce.beginFrame(ue),he.update(ue,Ce),qe+=1,ke+=ue):(ce==="title"||ce==="ended")&&((Et=he.idle)==null||Et.call(he,ue)),S.info.reset(),he.render?he.render(S):S.render(he.scene,he.camera);const G=Z>.25;ce!=="paused"&&!G&&(Se.push(Z),Se.length>90&&Se.shift());const _e=Se.reduce((Pt,Gt)=>Pt+Gt,0)/Math.max(1,Se.length),He=_e>0?1/_e:0;if(ee%6===0&&Y.state==="running"){V.getFloatTimeDomainData(Q);let Pt=0;for(let Gt=0;Gt<Q.length;Gt+=1)Pt+=Q[Gt]*Q[Gt];H=Math.max(H,Math.sqrt(Pt/Q.length))}if(G)ne=0;else if(ce!=="paused"&&Se.length>=45&&!L){if(R>0)He<R*1.1&&(L=!0,C=1,z(),Se.length=0),R=0,ne=0;else if(ne=He<50?ne+Z:0,ne>1.5&&C>.5){const Pt=C===1;Pt&&(R=He),C=Math.max(.5,C*(Pt?.7:.85)),z(),ne=0,Se.length=0}}(ee===2||ee%60===0)&&(te=re());const we=he.snapshot();he.camera.getWorldPosition(Re),he.camera.getWorldDirection(Ae);const st={phase:ce,score:Math.max(0,Math.floor(we.score||0)),progress:Math.min(1,Math.max(0,we.progress||0)),health:Math.min(1,Math.max(0,we.health??1)),stats:we.stats||{},tick:qe,runSeconds:ke,fps:He,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:te,audioPeak:H,camera:[Re.x,Re.y,Re.z],yaw:Math.atan2(Ae.x,Ae.z),pitch:Math.asin(Math.max(-1,Math.min(1,Ae.y))),device:Ce.device};cn.report(st),ee===2&&cn.ready(),window.requestAnimationFrame(be)};fe("title"),window.requestAnimationFrame(be)}function N3(){const n=ma.useRef(null),e=ma.useRef(!1);return ma.useEffect(()=>{e.current||!n.current||(e.current=!0,L3(S3,n.current))},[]),wv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}Rx(document.getElementById("root")).render(wv.jsx(N3,{}));
