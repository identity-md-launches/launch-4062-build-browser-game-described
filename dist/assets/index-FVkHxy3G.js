(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Rv={exports:{}},Dc={},Cv={exports:{}},st={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dl=Symbol.for("react.element"),iM=Symbol.for("react.portal"),rM=Symbol.for("react.fragment"),sM=Symbol.for("react.strict_mode"),oM=Symbol.for("react.profiler"),aM=Symbol.for("react.provider"),lM=Symbol.for("react.context"),uM=Symbol.for("react.forward_ref"),cM=Symbol.for("react.suspense"),hM=Symbol.for("react.memo"),fM=Symbol.for("react.lazy"),Vm=Symbol.iterator;function dM(n){return n===null||typeof n!="object"?null:(n=Vm&&n[Vm]||n["@@iterator"],typeof n=="function"?n:null)}var Pv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Lv=Object.assign,Nv={};function Fo(n,e,t){this.props=n,this.context=e,this.refs=Nv,this.updater=t||Pv}Fo.prototype.isReactComponent={};Fo.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Fo.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Iv(){}Iv.prototype=Fo.prototype;function ap(n,e,t){this.props=n,this.context=e,this.refs=Nv,this.updater=t||Pv}var lp=ap.prototype=new Iv;lp.constructor=ap;Lv(lp,Fo.prototype);lp.isPureReactComponent=!0;var Wm=Array.isArray,Dv=Object.prototype.hasOwnProperty,up={current:null},Uv={key:!0,ref:!0,__self:!0,__source:!0};function Fv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Dv.call(e,i)&&!Uv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:dl,type:n,key:s,ref:o,props:r,_owner:up.current}}function pM(n,e){return{$$typeof:dl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function cp(n){return typeof n=="object"&&n!==null&&n.$$typeof===dl}function mM(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Xm=/\/+/g;function ih(n,e){return typeof n=="object"&&n!==null&&n.key!=null?mM(""+n.key):e.toString(36)}function Eu(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case dl:case iM:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+ih(o,0):i,Wm(r)?(t="",n!=null&&(t=n.replace(Xm,"$&/")+"/"),Eu(r,e,t,"",function(u){return u})):r!=null&&(cp(r)&&(r=pM(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Xm,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Wm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+ih(s,a);o+=Eu(s,e,t,l,r)}else if(l=dM(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+ih(s,a++),o+=Eu(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function wl(n,e,t){if(n==null)return n;var i=[],r=0;return Eu(n,i,"","",function(s){return e.call(t,s,r++)}),i}function gM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Pn={current:null},Tu={transition:null},vM={ReactCurrentDispatcher:Pn,ReactCurrentBatchConfig:Tu,ReactCurrentOwner:up};function Ov(){throw Error("act(...) is not supported in production builds of React.")}st.Children={map:wl,forEach:function(n,e,t){wl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return wl(n,function(){e++}),e},toArray:function(n){return wl(n,function(e){return e})||[]},only:function(n){if(!cp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};st.Component=Fo;st.Fragment=rM;st.Profiler=oM;st.PureComponent=ap;st.StrictMode=sM;st.Suspense=cM;st.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=vM;st.act=Ov;st.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Lv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=up.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)Dv.call(e,l)&&!Uv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:dl,type:n.type,key:r,ref:s,props:i,_owner:o}};st.createContext=function(n){return n={$$typeof:lM,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:aM,_context:n},n.Consumer=n};st.createElement=Fv;st.createFactory=function(n){var e=Fv.bind(null,n);return e.type=n,e};st.createRef=function(){return{current:null}};st.forwardRef=function(n){return{$$typeof:uM,render:n}};st.isValidElement=cp;st.lazy=function(n){return{$$typeof:fM,_payload:{_status:-1,_result:n},_init:gM}};st.memo=function(n,e){return{$$typeof:hM,type:n,compare:e===void 0?null:e}};st.startTransition=function(n){var e=Tu.transition;Tu.transition={};try{n()}finally{Tu.transition=e}};st.unstable_act=Ov;st.useCallback=function(n,e){return Pn.current.useCallback(n,e)};st.useContext=function(n){return Pn.current.useContext(n)};st.useDebugValue=function(){};st.useDeferredValue=function(n){return Pn.current.useDeferredValue(n)};st.useEffect=function(n,e){return Pn.current.useEffect(n,e)};st.useId=function(){return Pn.current.useId()};st.useImperativeHandle=function(n,e,t){return Pn.current.useImperativeHandle(n,e,t)};st.useInsertionEffect=function(n,e){return Pn.current.useInsertionEffect(n,e)};st.useLayoutEffect=function(n,e){return Pn.current.useLayoutEffect(n,e)};st.useMemo=function(n,e){return Pn.current.useMemo(n,e)};st.useReducer=function(n,e,t){return Pn.current.useReducer(n,e,t)};st.useRef=function(n){return Pn.current.useRef(n)};st.useState=function(n){return Pn.current.useState(n)};st.useSyncExternalStore=function(n,e,t){return Pn.current.useSyncExternalStore(n,e,t)};st.useTransition=function(){return Pn.current.useTransition()};st.version="18.3.1";Cv.exports=st;var ya=Cv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _M=ya,xM=Symbol.for("react.element"),yM=Symbol.for("react.fragment"),MM=Object.prototype.hasOwnProperty,SM=_M.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,wM={key:!0,ref:!0,__self:!0,__source:!0};function kv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)MM.call(e,i)&&!wM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:xM,type:n,key:s,ref:o,props:r,_owner:SM.current}}Dc.Fragment=yM;Dc.jsx=kv;Dc.jsxs=kv;Rv.exports=Dc;var Bv=Rv.exports;const Au={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},EM="arcade-sdk",TM="arcade-host",zv=2,_f=/^[a-z][a-z0-9-]{1,23}$/,Hv=4096;let bu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Au,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Ym=!1,xf=new Set,yf="",Mf=null,Ma=!1,Sf=null,ha=!1,Ru="",fa=null;function ns(n){window.parent!==window&&window.parent.postMessage({ns:EM,v:zv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==TM||e.v!==zv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(xf=new Set(e.owned.filter(t=>typeof t=="string"&&_f.test(t))),typeof e.saved=="string"&&e.saved.length<=Hv&&(yf=e.saved),ha=e.store===!0,Ru=typeof e.coin=="string"&&_f.test(e.coin)?e.coin:"",fa==null||fa(),fa=null):e.type==="continue"&&Ma&&Mf?(Ma=!1,Mf()):e.type==="pause"&&Sf&&Sf())});function AM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);fa=()=>{window.clearTimeout(t),e()},ns({type:"hello"})})}const fn={ready(){Ym||(Ym=!0,ns({type:"ready"}))},gameplayStart(){Ma=!1,ns({type:"gameplayStart"})},gameOver(n,e){Ma=!e,ns({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){bu=n},owns(n){return xf.has(n)},setOwnedForPreview(n){xf=new Set(n.filter(e=>_f.test(e)))},onContinue(n){Mf=n},onPause(n){Sf=n},hasStore(){return ha},hasContinue(){return ha&&Ru!==""},openStore(){ha&&ns({type:"store"})},offerContinue(){ha&&Ru&&Ma&&ns({type:"store",item:Ru})},loadSaved(){return yf},save(n){n.length>Hv||(yf=n,ns({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...bu,stats:{...bu.stats},camera:[...bu.camera]}),writable:!1,configurable:!1});var Gv={exports:{}},ei={},Vv={exports:{}},Wv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(W,B){var X=W.length;W.push(B);e:for(;0<X;){var j=X-1>>>1,_e=W[j];if(0<r(_e,B))W[j]=B,W[X]=_e,X=j;else break e}}function t(W){return W.length===0?null:W[0]}function i(W){if(W.length===0)return null;var B=W[0],X=W.pop();if(X!==B){W[0]=X;e:for(var j=0,_e=W.length,ke=_e>>>1;j<ke;){var J=2*(j+1)-1,Q=W[J],se=J+1,ce=W[se];if(0>r(Q,X))se<_e&&0>r(ce,Q)?(W[j]=ce,W[se]=X,j=se):(W[j]=Q,W[J]=X,j=J);else if(se<_e&&0>r(ce,X))W[j]=ce,W[se]=X,j=se;else break e}}return B}function r(W,B){var X=W.sortIndex-B.sortIndex;return X!==0?X:W.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,d=null,h=3,f=!1,g=!1,S=!1,_=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(W){for(var B=t(u);B!==null;){if(B.callback===null)i(u);else if(B.startTime<=W)i(u),B.sortIndex=B.expirationTime,e(l,B);else break;B=t(u)}}function x(W){if(S=!1,y(W),!g)if(t(l)!==null)g=!0,$(T);else{var B=t(u);B!==null&&H(x,B.startTime-W)}}function T(W,B){g=!1,S&&(S=!1,p(M),M=-1),f=!0;var X=h;try{for(y(B),d=t(l);d!==null&&(!(d.expirationTime>B)||W&&!P());){var j=d.callback;if(typeof j=="function"){d.callback=null,h=d.priorityLevel;var _e=j(d.expirationTime<=B);B=n.unstable_now(),typeof _e=="function"?d.callback=_e:d===t(l)&&i(l),y(B)}else i(l);d=t(l)}if(d!==null)var ke=!0;else{var J=t(u);J!==null&&H(x,J.startTime-B),ke=!1}return ke}finally{d=null,h=X,f=!1}}var A=!1,v=null,M=-1,C=5,E=-1;function P(){return!(n.unstable_now()-E<C)}function I(){if(v!==null){var W=n.unstable_now();E=W;var B=!0;try{B=v(!0,W)}finally{B?k():(A=!1,v=null)}}else A=!1}var k;if(typeof m=="function")k=function(){m(I)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,z=L.port2;L.port1.onmessage=I,k=function(){z.postMessage(null)}}else k=function(){_(I,0)};function $(W){v=W,A||(A=!0,k())}function H(W,B){M=_(function(){W(n.unstable_now())},B)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(W){W.callback=null},n.unstable_continueExecution=function(){g||f||(g=!0,$(T))},n.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<W?Math.floor(1e3/W):5},n.unstable_getCurrentPriorityLevel=function(){return h},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(W){switch(h){case 1:case 2:case 3:var B=3;break;default:B=h}var X=h;h=B;try{return W()}finally{h=X}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(W,B){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var X=h;h=W;try{return B()}finally{h=X}},n.unstable_scheduleCallback=function(W,B,X){var j=n.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?j+X:j):X=j,W){case 1:var _e=-1;break;case 2:_e=250;break;case 5:_e=1073741823;break;case 4:_e=1e4;break;default:_e=5e3}return _e=X+_e,W={id:c++,callback:B,priorityLevel:W,startTime:X,expirationTime:_e,sortIndex:-1},X>j?(W.sortIndex=X,e(u,W),t(l)===null&&W===t(u)&&(S?(p(M),M=-1):S=!0,H(x,X-j))):(W.sortIndex=_e,e(l,W),g||f||(g=!0,$(T))),W},n.unstable_shouldYield=P,n.unstable_wrapCallback=function(W){var B=h;return function(){var X=h;h=B;try{return W.apply(this,arguments)}finally{h=X}}}})(Wv);Vv.exports=Wv;var bM=Vv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var RM=ya,Qn=bM;function Ee(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Xv=new Set,Oa={};function ws(n,e){So(n,e),So(n+"Capture",e)}function So(n,e){for(Oa[n]=e,n=0;n<e.length;n++)Xv.add(e[n])}var lr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),wf=Object.prototype.hasOwnProperty,CM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,qm={},$m={};function PM(n){return wf.call($m,n)?!0:wf.call(qm,n)?!1:CM.test(n)?$m[n]=!0:(qm[n]=!0,!1)}function LM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function NM(n,e,t,i){if(e===null||typeof e>"u"||LM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Ln(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var ln={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){ln[n]=new Ln(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];ln[e]=new Ln(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){ln[n]=new Ln(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){ln[n]=new Ln(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){ln[n]=new Ln(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){ln[n]=new Ln(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){ln[n]=new Ln(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){ln[n]=new Ln(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){ln[n]=new Ln(n,5,!1,n.toLowerCase(),null,!1,!1)});var hp=/[\-:]([a-z])/g;function fp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(hp,fp);ln[e]=new Ln(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(hp,fp);ln[e]=new Ln(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(hp,fp);ln[e]=new Ln(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){ln[n]=new Ln(n,1,!1,n.toLowerCase(),null,!1,!1)});ln.xlinkHref=new Ln("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){ln[n]=new Ln(n,1,!1,n.toLowerCase(),null,!0,!0)});function dp(n,e,t,i){var r=ln.hasOwnProperty(e)?ln[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(NM(e,t,r,i)&&(t=null),i||r===null?PM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var fr=RM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,El=Symbol.for("react.element"),Zs=Symbol.for("react.portal"),Js=Symbol.for("react.fragment"),pp=Symbol.for("react.strict_mode"),Ef=Symbol.for("react.profiler"),Yv=Symbol.for("react.provider"),qv=Symbol.for("react.context"),mp=Symbol.for("react.forward_ref"),Tf=Symbol.for("react.suspense"),Af=Symbol.for("react.suspense_list"),gp=Symbol.for("react.memo"),Er=Symbol.for("react.lazy"),$v=Symbol.for("react.offscreen"),Km=Symbol.iterator;function Vo(n){return n===null||typeof n!="object"?null:(n=Km&&n[Km]||n["@@iterator"],typeof n=="function"?n:null)}var Bt=Object.assign,rh;function da(n){if(rh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);rh=e&&e[1]||""}return`
`+rh+n}var sh=!1;function oh(n,e){if(!n||sh)return"";sh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{sh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?da(n):""}function IM(n){switch(n.tag){case 5:return da(n.type);case 16:return da("Lazy");case 13:return da("Suspense");case 19:return da("SuspenseList");case 0:case 2:case 15:return n=oh(n.type,!1),n;case 11:return n=oh(n.type.render,!1),n;case 1:return n=oh(n.type,!0),n;default:return""}}function bf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Js:return"Fragment";case Zs:return"Portal";case Ef:return"Profiler";case pp:return"StrictMode";case Tf:return"Suspense";case Af:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case qv:return(n.displayName||"Context")+".Consumer";case Yv:return(n._context.displayName||"Context")+".Provider";case mp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case gp:return e=n.displayName||null,e!==null?e:bf(n.type)||"Memo";case Er:e=n._payload,n=n._init;try{return bf(n(e))}catch{}}return null}function DM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return bf(e);case 8:return e===pp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Vr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Kv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function UM(n){var e=Kv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Tl(n){n._valueTracker||(n._valueTracker=UM(n))}function Zv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Kv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Zu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Rf(n,e){var t=e.checked;return Bt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Zm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Vr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Jv(n,e){e=e.checked,e!=null&&dp(n,"checked",e,!1)}function Cf(n,e){Jv(n,e);var t=Vr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Pf(n,e.type,t):e.hasOwnProperty("defaultValue")&&Pf(n,e.type,Vr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Jm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Pf(n,e,t){(e!=="number"||Zu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var pa=Array.isArray;function co(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Vr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Lf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Ee(91));return Bt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Qm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Ee(92));if(pa(t)){if(1<t.length)throw Error(Ee(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Vr(t)}}function Qv(n,e){var t=Vr(e.value),i=Vr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function jm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function jv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Nf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?jv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Al,e_=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Al=Al||document.createElement("div"),Al.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Al.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function ka(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Sa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},FM=["Webkit","ms","Moz","O"];Object.keys(Sa).forEach(function(n){FM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Sa[e]=Sa[n]})});function t_(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Sa.hasOwnProperty(n)&&Sa[n]?(""+e).trim():e+"px"}function n_(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=t_(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var OM=Bt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function If(n,e){if(e){if(OM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Ee(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Ee(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Ee(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Ee(62))}}function Df(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Uf=null;function vp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ff=null,ho=null,fo=null;function e0(n){if(n=gl(n)){if(typeof Ff!="function")throw Error(Ee(280));var e=n.stateNode;e&&(e=Bc(e),Ff(n.stateNode,n.type,e))}}function i_(n){ho?fo?fo.push(n):fo=[n]:ho=n}function r_(){if(ho){var n=ho,e=fo;if(fo=ho=null,e0(n),e)for(n=0;n<e.length;n++)e0(e[n])}}function s_(n,e){return n(e)}function o_(){}var ah=!1;function a_(n,e,t){if(ah)return n(e,t);ah=!0;try{return s_(n,e,t)}finally{ah=!1,(ho!==null||fo!==null)&&(o_(),r_())}}function Ba(n,e){var t=n.stateNode;if(t===null)return null;var i=Bc(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Ee(231,e,typeof t));return t}var Of=!1;if(lr)try{var Wo={};Object.defineProperty(Wo,"passive",{get:function(){Of=!0}}),window.addEventListener("test",Wo,Wo),window.removeEventListener("test",Wo,Wo)}catch{Of=!1}function kM(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var wa=!1,Ju=null,Qu=!1,kf=null,BM={onError:function(n){wa=!0,Ju=n}};function zM(n,e,t,i,r,s,o,a,l){wa=!1,Ju=null,kM.apply(BM,arguments)}function HM(n,e,t,i,r,s,o,a,l){if(zM.apply(this,arguments),wa){if(wa){var u=Ju;wa=!1,Ju=null}else throw Error(Ee(198));Qu||(Qu=!0,kf=u)}}function Es(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function l_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function t0(n){if(Es(n)!==n)throw Error(Ee(188))}function GM(n){var e=n.alternate;if(!e){if(e=Es(n),e===null)throw Error(Ee(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return t0(r),n;if(s===i)return t0(r),e;s=s.sibling}throw Error(Ee(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Ee(189))}}if(t.alternate!==i)throw Error(Ee(190))}if(t.tag!==3)throw Error(Ee(188));return t.stateNode.current===t?n:e}function u_(n){return n=GM(n),n!==null?c_(n):null}function c_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=c_(n);if(e!==null)return e;n=n.sibling}return null}var h_=Qn.unstable_scheduleCallback,n0=Qn.unstable_cancelCallback,VM=Qn.unstable_shouldYield,WM=Qn.unstable_requestPaint,Gt=Qn.unstable_now,XM=Qn.unstable_getCurrentPriorityLevel,_p=Qn.unstable_ImmediatePriority,f_=Qn.unstable_UserBlockingPriority,ju=Qn.unstable_NormalPriority,YM=Qn.unstable_LowPriority,d_=Qn.unstable_IdlePriority,Uc=null,Bi=null;function qM(n){if(Bi&&typeof Bi.onCommitFiberRoot=="function")try{Bi.onCommitFiberRoot(Uc,n,void 0,(n.current.flags&128)===128)}catch{}}var bi=Math.clz32?Math.clz32:ZM,$M=Math.log,KM=Math.LN2;function ZM(n){return n>>>=0,n===0?32:31-($M(n)/KM|0)|0}var bl=64,Rl=4194304;function ma(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function ec(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=ma(a):(s&=o,s!==0&&(i=ma(s)))}else o=t&~r,o!==0?i=ma(o):s!==0&&(i=ma(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-bi(e),r=1<<t,i|=n[t],e&=~r;return i}function JM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function QM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-bi(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=JM(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Bf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function p_(){var n=bl;return bl<<=1,!(bl&4194240)&&(bl=64),n}function lh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function pl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-bi(e),n[e]=t}function jM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-bi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function xp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-bi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var yt=0;function m_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var g_,yp,v_,__,x_,zf=!1,Cl=[],Ur=null,Fr=null,Or=null,za=new Map,Ha=new Map,br=[],eS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function i0(n,e){switch(n){case"focusin":case"focusout":Ur=null;break;case"dragenter":case"dragleave":Fr=null;break;case"mouseover":case"mouseout":Or=null;break;case"pointerover":case"pointerout":za.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ha.delete(e.pointerId)}}function Xo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=gl(e),e!==null&&yp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function tS(n,e,t,i,r){switch(e){case"focusin":return Ur=Xo(Ur,n,e,t,i,r),!0;case"dragenter":return Fr=Xo(Fr,n,e,t,i,r),!0;case"mouseover":return Or=Xo(Or,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return za.set(s,Xo(za.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ha.set(s,Xo(Ha.get(s)||null,n,e,t,i,r)),!0}return!1}function y_(n){var e=os(n.target);if(e!==null){var t=Es(e);if(t!==null){if(e=t.tag,e===13){if(e=l_(t),e!==null){n.blockedOn=e,x_(n.priority,function(){v_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Cu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Hf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Uf=i,t.target.dispatchEvent(i),Uf=null}else return e=gl(t),e!==null&&yp(e),n.blockedOn=t,!1;e.shift()}return!0}function r0(n,e,t){Cu(n)&&t.delete(e)}function nS(){zf=!1,Ur!==null&&Cu(Ur)&&(Ur=null),Fr!==null&&Cu(Fr)&&(Fr=null),Or!==null&&Cu(Or)&&(Or=null),za.forEach(r0),Ha.forEach(r0)}function Yo(n,e){n.blockedOn===e&&(n.blockedOn=null,zf||(zf=!0,Qn.unstable_scheduleCallback(Qn.unstable_NormalPriority,nS)))}function Ga(n){function e(r){return Yo(r,n)}if(0<Cl.length){Yo(Cl[0],n);for(var t=1;t<Cl.length;t++){var i=Cl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Ur!==null&&Yo(Ur,n),Fr!==null&&Yo(Fr,n),Or!==null&&Yo(Or,n),za.forEach(e),Ha.forEach(e),t=0;t<br.length;t++)i=br[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<br.length&&(t=br[0],t.blockedOn===null);)y_(t),t.blockedOn===null&&br.shift()}var po=fr.ReactCurrentBatchConfig,tc=!0;function iS(n,e,t,i){var r=yt,s=po.transition;po.transition=null;try{yt=1,Mp(n,e,t,i)}finally{yt=r,po.transition=s}}function rS(n,e,t,i){var r=yt,s=po.transition;po.transition=null;try{yt=4,Mp(n,e,t,i)}finally{yt=r,po.transition=s}}function Mp(n,e,t,i){if(tc){var r=Hf(n,e,t,i);if(r===null)_h(n,e,i,nc,t),i0(n,i);else if(tS(r,n,e,t,i))i.stopPropagation();else if(i0(n,i),e&4&&-1<eS.indexOf(n)){for(;r!==null;){var s=gl(r);if(s!==null&&g_(s),s=Hf(n,e,t,i),s===null&&_h(n,e,i,nc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else _h(n,e,i,null,t)}}var nc=null;function Hf(n,e,t,i){if(nc=null,n=vp(i),n=os(n),n!==null)if(e=Es(n),e===null)n=null;else if(t=e.tag,t===13){if(n=l_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return nc=n,null}function M_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(XM()){case _p:return 1;case f_:return 4;case ju:case YM:return 16;case d_:return 536870912;default:return 16}default:return 16}}var Lr=null,Sp=null,Pu=null;function S_(){if(Pu)return Pu;var n,e=Sp,t=e.length,i,r="value"in Lr?Lr.value:Lr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Pu=r.slice(n,1<i?1-i:void 0)}function Lu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Pl(){return!0}function s0(){return!1}function ti(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Pl:s0,this.isPropagationStopped=s0,this}return Bt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Pl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Pl)},persist:function(){},isPersistent:Pl}),e}var Oo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wp=ti(Oo),ml=Bt({},Oo,{view:0,detail:0}),sS=ti(ml),uh,ch,qo,Fc=Bt({},ml,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ep,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==qo&&(qo&&n.type==="mousemove"?(uh=n.screenX-qo.screenX,ch=n.screenY-qo.screenY):ch=uh=0,qo=n),uh)},movementY:function(n){return"movementY"in n?n.movementY:ch}}),o0=ti(Fc),oS=Bt({},Fc,{dataTransfer:0}),aS=ti(oS),lS=Bt({},ml,{relatedTarget:0}),hh=ti(lS),uS=Bt({},Oo,{animationName:0,elapsedTime:0,pseudoElement:0}),cS=ti(uS),hS=Bt({},Oo,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),fS=ti(hS),dS=Bt({},Oo,{data:0}),a0=ti(dS),pS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},mS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},gS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=gS[n])?!!e[n]:!1}function Ep(){return vS}var _S=Bt({},ml,{key:function(n){if(n.key){var e=pS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Lu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?mS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ep,charCode:function(n){return n.type==="keypress"?Lu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Lu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),xS=ti(_S),yS=Bt({},Fc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),l0=ti(yS),MS=Bt({},ml,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ep}),SS=ti(MS),wS=Bt({},Oo,{propertyName:0,elapsedTime:0,pseudoElement:0}),ES=ti(wS),TS=Bt({},Fc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),AS=ti(TS),bS=[9,13,27,32],Tp=lr&&"CompositionEvent"in window,Ea=null;lr&&"documentMode"in document&&(Ea=document.documentMode);var RS=lr&&"TextEvent"in window&&!Ea,w_=lr&&(!Tp||Ea&&8<Ea&&11>=Ea),u0=" ",c0=!1;function E_(n,e){switch(n){case"keyup":return bS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function T_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Qs=!1;function CS(n,e){switch(n){case"compositionend":return T_(e);case"keypress":return e.which!==32?null:(c0=!0,u0);case"textInput":return n=e.data,n===u0&&c0?null:n;default:return null}}function PS(n,e){if(Qs)return n==="compositionend"||!Tp&&E_(n,e)?(n=S_(),Pu=Sp=Lr=null,Qs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return w_&&e.locale!=="ko"?null:e.data;default:return null}}var LS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function h0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!LS[n.type]:e==="textarea"}function A_(n,e,t,i){i_(i),e=ic(e,"onChange"),0<e.length&&(t=new wp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Ta=null,Va=null;function NS(n){O_(n,0)}function Oc(n){var e=to(n);if(Zv(e))return n}function IS(n,e){if(n==="change")return e}var b_=!1;if(lr){var fh;if(lr){var dh="oninput"in document;if(!dh){var f0=document.createElement("div");f0.setAttribute("oninput","return;"),dh=typeof f0.oninput=="function"}fh=dh}else fh=!1;b_=fh&&(!document.documentMode||9<document.documentMode)}function d0(){Ta&&(Ta.detachEvent("onpropertychange",R_),Va=Ta=null)}function R_(n){if(n.propertyName==="value"&&Oc(Va)){var e=[];A_(e,Va,n,vp(n)),a_(NS,e)}}function DS(n,e,t){n==="focusin"?(d0(),Ta=e,Va=t,Ta.attachEvent("onpropertychange",R_)):n==="focusout"&&d0()}function US(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Oc(Va)}function FS(n,e){if(n==="click")return Oc(e)}function OS(n,e){if(n==="input"||n==="change")return Oc(e)}function kS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Ci=typeof Object.is=="function"?Object.is:kS;function Wa(n,e){if(Ci(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!wf.call(e,r)||!Ci(n[r],e[r]))return!1}return!0}function p0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function m0(n,e){var t=p0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=p0(t)}}function C_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?C_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function P_(){for(var n=window,e=Zu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Zu(n.document)}return e}function Ap(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function BS(n){var e=P_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&C_(t.ownerDocument.documentElement,t)){if(i!==null&&Ap(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=m0(t,s);var o=m0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var zS=lr&&"documentMode"in document&&11>=document.documentMode,js=null,Gf=null,Aa=null,Vf=!1;function g0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Vf||js==null||js!==Zu(i)||(i=js,"selectionStart"in i&&Ap(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Aa&&Wa(Aa,i)||(Aa=i,i=ic(Gf,"onSelect"),0<i.length&&(e=new wp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=js)))}function Ll(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var eo={animationend:Ll("Animation","AnimationEnd"),animationiteration:Ll("Animation","AnimationIteration"),animationstart:Ll("Animation","AnimationStart"),transitionend:Ll("Transition","TransitionEnd")},ph={},L_={};lr&&(L_=document.createElement("div").style,"AnimationEvent"in window||(delete eo.animationend.animation,delete eo.animationiteration.animation,delete eo.animationstart.animation),"TransitionEvent"in window||delete eo.transitionend.transition);function kc(n){if(ph[n])return ph[n];if(!eo[n])return n;var e=eo[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in L_)return ph[n]=e[t];return n}var N_=kc("animationend"),I_=kc("animationiteration"),D_=kc("animationstart"),U_=kc("transitionend"),F_=new Map,v0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Yr(n,e){F_.set(n,e),ws(e,[n])}for(var mh=0;mh<v0.length;mh++){var gh=v0[mh],HS=gh.toLowerCase(),GS=gh[0].toUpperCase()+gh.slice(1);Yr(HS,"on"+GS)}Yr(N_,"onAnimationEnd");Yr(I_,"onAnimationIteration");Yr(D_,"onAnimationStart");Yr("dblclick","onDoubleClick");Yr("focusin","onFocus");Yr("focusout","onBlur");Yr(U_,"onTransitionEnd");So("onMouseEnter",["mouseout","mouseover"]);So("onMouseLeave",["mouseout","mouseover"]);So("onPointerEnter",["pointerout","pointerover"]);So("onPointerLeave",["pointerout","pointerover"]);ws("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ws("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ws("onBeforeInput",["compositionend","keypress","textInput","paste"]);ws("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ws("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ws("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ga="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),VS=new Set("cancel close invalid load scroll toggle".split(" ").concat(ga));function _0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,HM(i,e,void 0,n),n.currentTarget=null}function O_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;_0(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;_0(r,a,u),s=l}}}if(Qu)throw n=kf,Qu=!1,kf=null,n}function Rt(n,e){var t=e[$f];t===void 0&&(t=e[$f]=new Set);var i=n+"__bubble";t.has(i)||(k_(e,n,2,!1),t.add(i))}function vh(n,e,t){var i=0;e&&(i|=4),k_(t,n,i,e)}var Nl="_reactListening"+Math.random().toString(36).slice(2);function Xa(n){if(!n[Nl]){n[Nl]=!0,Xv.forEach(function(t){t!=="selectionchange"&&(VS.has(t)||vh(t,!1,n),vh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Nl]||(e[Nl]=!0,vh("selectionchange",!1,e))}}function k_(n,e,t,i){switch(M_(e)){case 1:var r=iS;break;case 4:r=rS;break;default:r=Mp}t=r.bind(null,e,t,n),r=void 0,!Of||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function _h(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=os(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}a_(function(){var u=s,c=vp(t),d=[];e:{var h=F_.get(n);if(h!==void 0){var f=wp,g=n;switch(n){case"keypress":if(Lu(t)===0)break e;case"keydown":case"keyup":f=xS;break;case"focusin":g="focus",f=hh;break;case"focusout":g="blur",f=hh;break;case"beforeblur":case"afterblur":f=hh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=o0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=aS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=SS;break;case N_:case I_:case D_:f=cS;break;case U_:f=ES;break;case"scroll":f=sS;break;case"wheel":f=AS;break;case"copy":case"cut":case"paste":f=fS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=l0}var S=(e&4)!==0,_=!S&&n==="scroll",p=S?h!==null?h+"Capture":null:h;S=[];for(var m=u,y;m!==null;){y=m;var x=y.stateNode;if(y.tag===5&&x!==null&&(y=x,p!==null&&(x=Ba(m,p),x!=null&&S.push(Ya(m,x,y)))),_)break;m=m.return}0<S.length&&(h=new f(h,g,null,t,c),d.push({event:h,listeners:S}))}}if(!(e&7)){e:{if(h=n==="mouseover"||n==="pointerover",f=n==="mouseout"||n==="pointerout",h&&t!==Uf&&(g=t.relatedTarget||t.fromElement)&&(os(g)||g[ur]))break e;if((f||h)&&(h=c.window===c?c:(h=c.ownerDocument)?h.defaultView||h.parentWindow:window,f?(g=t.relatedTarget||t.toElement,f=u,g=g?os(g):null,g!==null&&(_=Es(g),g!==_||g.tag!==5&&g.tag!==6)&&(g=null)):(f=null,g=u),f!==g)){if(S=o0,x="onMouseLeave",p="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(S=l0,x="onPointerLeave",p="onPointerEnter",m="pointer"),_=f==null?h:to(f),y=g==null?h:to(g),h=new S(x,m+"leave",f,t,c),h.target=_,h.relatedTarget=y,x=null,os(c)===u&&(S=new S(p,m+"enter",g,t,c),S.target=y,S.relatedTarget=_,x=S),_=x,f&&g)t:{for(S=f,p=g,m=0,y=S;y;y=bs(y))m++;for(y=0,x=p;x;x=bs(x))y++;for(;0<m-y;)S=bs(S),m--;for(;0<y-m;)p=bs(p),y--;for(;m--;){if(S===p||p!==null&&S===p.alternate)break t;S=bs(S),p=bs(p)}S=null}else S=null;f!==null&&x0(d,h,f,S,!1),g!==null&&_!==null&&x0(d,_,g,S,!0)}}e:{if(h=u?to(u):window,f=h.nodeName&&h.nodeName.toLowerCase(),f==="select"||f==="input"&&h.type==="file")var T=IS;else if(h0(h))if(b_)T=OS;else{T=US;var A=DS}else(f=h.nodeName)&&f.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(T=FS);if(T&&(T=T(n,u))){A_(d,T,t,c);break e}A&&A(n,h,u),n==="focusout"&&(A=h._wrapperState)&&A.controlled&&h.type==="number"&&Pf(h,"number",h.value)}switch(A=u?to(u):window,n){case"focusin":(h0(A)||A.contentEditable==="true")&&(js=A,Gf=u,Aa=null);break;case"focusout":Aa=Gf=js=null;break;case"mousedown":Vf=!0;break;case"contextmenu":case"mouseup":case"dragend":Vf=!1,g0(d,t,c);break;case"selectionchange":if(zS)break;case"keydown":case"keyup":g0(d,t,c)}var v;if(Tp)e:{switch(n){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Qs?E_(n,t)&&(M="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(M="onCompositionStart");M&&(w_&&t.locale!=="ko"&&(Qs||M!=="onCompositionStart"?M==="onCompositionEnd"&&Qs&&(v=S_()):(Lr=c,Sp="value"in Lr?Lr.value:Lr.textContent,Qs=!0)),A=ic(u,M),0<A.length&&(M=new a0(M,n,null,t,c),d.push({event:M,listeners:A}),v?M.data=v:(v=T_(t),v!==null&&(M.data=v)))),(v=RS?CS(n,t):PS(n,t))&&(u=ic(u,"onBeforeInput"),0<u.length&&(c=new a0("onBeforeInput","beforeinput",null,t,c),d.push({event:c,listeners:u}),c.data=v))}O_(d,e)})}function Ya(n,e,t){return{instance:n,listener:e,currentTarget:t}}function ic(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ba(n,t),s!=null&&i.unshift(Ya(n,s,r)),s=Ba(n,e),s!=null&&i.push(Ya(n,s,r))),n=n.return}return i}function bs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function x0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Ba(t,s),l!=null&&o.unshift(Ya(t,l,a))):r||(l=Ba(t,s),l!=null&&o.push(Ya(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var WS=/\r\n?/g,XS=/\u0000|\uFFFD/g;function y0(n){return(typeof n=="string"?n:""+n).replace(WS,`
`).replace(XS,"")}function Il(n,e,t){if(e=y0(e),y0(n)!==e&&t)throw Error(Ee(425))}function rc(){}var Wf=null,Xf=null;function Yf(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var qf=typeof setTimeout=="function"?setTimeout:void 0,YS=typeof clearTimeout=="function"?clearTimeout:void 0,M0=typeof Promise=="function"?Promise:void 0,qS=typeof queueMicrotask=="function"?queueMicrotask:typeof M0<"u"?function(n){return M0.resolve(null).then(n).catch($S)}:qf;function $S(n){setTimeout(function(){throw n})}function xh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Ga(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Ga(e)}function kr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function S0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var ko=Math.random().toString(36).slice(2),Oi="__reactFiber$"+ko,qa="__reactProps$"+ko,ur="__reactContainer$"+ko,$f="__reactEvents$"+ko,KS="__reactListeners$"+ko,ZS="__reactHandles$"+ko;function os(n){var e=n[Oi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[ur]||t[Oi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=S0(n);n!==null;){if(t=n[Oi])return t;n=S0(n)}return e}n=t,t=n.parentNode}return null}function gl(n){return n=n[Oi]||n[ur],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function to(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Ee(33))}function Bc(n){return n[qa]||null}var Kf=[],no=-1;function qr(n){return{current:n}}function Ct(n){0>no||(n.current=Kf[no],Kf[no]=null,no--)}function bt(n,e){no++,Kf[no]=n.current,n.current=e}var Wr={},xn=qr(Wr),kn=qr(!1),ms=Wr;function wo(n,e){var t=n.type.contextTypes;if(!t)return Wr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Bn(n){return n=n.childContextTypes,n!=null}function sc(){Ct(kn),Ct(xn)}function w0(n,e,t){if(xn.current!==Wr)throw Error(Ee(168));bt(xn,e),bt(kn,t)}function B_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Ee(108,DM(n)||"Unknown",r));return Bt({},t,i)}function oc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Wr,ms=xn.current,bt(xn,n),bt(kn,kn.current),!0}function E0(n,e,t){var i=n.stateNode;if(!i)throw Error(Ee(169));t?(n=B_(n,e,ms),i.__reactInternalMemoizedMergedChildContext=n,Ct(kn),Ct(xn),bt(xn,n)):Ct(kn),bt(kn,t)}var er=null,zc=!1,yh=!1;function z_(n){er===null?er=[n]:er.push(n)}function JS(n){zc=!0,z_(n)}function $r(){if(!yh&&er!==null){yh=!0;var n=0,e=yt;try{var t=er;for(yt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}er=null,zc=!1}catch(r){throw er!==null&&(er=er.slice(n+1)),h_(_p,$r),r}finally{yt=e,yh=!1}}return null}var io=[],ro=0,ac=null,lc=0,ri=[],si=0,gs=null,nr=1,ir="";function is(n,e){io[ro++]=lc,io[ro++]=ac,ac=n,lc=e}function H_(n,e,t){ri[si++]=nr,ri[si++]=ir,ri[si++]=gs,gs=n;var i=nr;n=ir;var r=32-bi(i)-1;i&=~(1<<r),t+=1;var s=32-bi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,nr=1<<32-bi(e)+r|t<<r|i,ir=s+n}else nr=1<<s|t<<r|i,ir=n}function bp(n){n.return!==null&&(is(n,1),H_(n,1,0))}function Rp(n){for(;n===ac;)ac=io[--ro],io[ro]=null,lc=io[--ro],io[ro]=null;for(;n===gs;)gs=ri[--si],ri[si]=null,ir=ri[--si],ri[si]=null,nr=ri[--si],ri[si]=null}var Jn=null,Kn=null,Lt=!1,Si=null;function G_(n,e){var t=ai(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function T0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Jn=n,Kn=kr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Jn=n,Kn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=gs!==null?{id:nr,overflow:ir}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=ai(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Jn=n,Kn=null,!0):!1;default:return!1}}function Zf(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Jf(n){if(Lt){var e=Kn;if(e){var t=e;if(!T0(n,e)){if(Zf(n))throw Error(Ee(418));e=kr(t.nextSibling);var i=Jn;e&&T0(n,e)?G_(i,t):(n.flags=n.flags&-4097|2,Lt=!1,Jn=n)}}else{if(Zf(n))throw Error(Ee(418));n.flags=n.flags&-4097|2,Lt=!1,Jn=n}}}function A0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Jn=n}function Dl(n){if(n!==Jn)return!1;if(!Lt)return A0(n),Lt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Yf(n.type,n.memoizedProps)),e&&(e=Kn)){if(Zf(n))throw V_(),Error(Ee(418));for(;e;)G_(n,e),e=kr(e.nextSibling)}if(A0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Ee(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Kn=kr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Kn=null}}else Kn=Jn?kr(n.stateNode.nextSibling):null;return!0}function V_(){for(var n=Kn;n;)n=kr(n.nextSibling)}function Eo(){Kn=Jn=null,Lt=!1}function Cp(n){Si===null?Si=[n]:Si.push(n)}var QS=fr.ReactCurrentBatchConfig;function $o(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Ee(309));var i=t.stateNode}if(!i)throw Error(Ee(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Ee(284));if(!t._owner)throw Error(Ee(290,n))}return n}function Ul(n,e){throw n=Object.prototype.toString.call(e),Error(Ee(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function b0(n){var e=n._init;return e(n._payload)}function W_(n){function e(p,m){if(n){var y=p.deletions;y===null?(p.deletions=[m],p.flags|=16):y.push(m)}}function t(p,m){if(!n)return null;for(;m!==null;)e(p,m),m=m.sibling;return null}function i(p,m){for(p=new Map;m!==null;)m.key!==null?p.set(m.key,m):p.set(m.index,m),m=m.sibling;return p}function r(p,m){return p=Gr(p,m),p.index=0,p.sibling=null,p}function s(p,m,y){return p.index=y,n?(y=p.alternate,y!==null?(y=y.index,y<m?(p.flags|=2,m):y):(p.flags|=2,m)):(p.flags|=1048576,m)}function o(p){return n&&p.alternate===null&&(p.flags|=2),p}function a(p,m,y,x){return m===null||m.tag!==6?(m=bh(y,p.mode,x),m.return=p,m):(m=r(m,y),m.return=p,m)}function l(p,m,y,x){var T=y.type;return T===Js?c(p,m,y.props.children,x,y.key):m!==null&&(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Er&&b0(T)===m.type)?(x=r(m,y.props),x.ref=$o(p,m,y),x.return=p,x):(x=ku(y.type,y.key,y.props,null,p.mode,x),x.ref=$o(p,m,y),x.return=p,x)}function u(p,m,y,x){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=Rh(y,p.mode,x),m.return=p,m):(m=r(m,y.children||[]),m.return=p,m)}function c(p,m,y,x,T){return m===null||m.tag!==7?(m=cs(y,p.mode,x,T),m.return=p,m):(m=r(m,y),m.return=p,m)}function d(p,m,y){if(typeof m=="string"&&m!==""||typeof m=="number")return m=bh(""+m,p.mode,y),m.return=p,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case El:return y=ku(m.type,m.key,m.props,null,p.mode,y),y.ref=$o(p,null,m),y.return=p,y;case Zs:return m=Rh(m,p.mode,y),m.return=p,m;case Er:var x=m._init;return d(p,x(m._payload),y)}if(pa(m)||Vo(m))return m=cs(m,p.mode,y,null),m.return=p,m;Ul(p,m)}return null}function h(p,m,y,x){var T=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return T!==null?null:a(p,m,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case El:return y.key===T?l(p,m,y,x):null;case Zs:return y.key===T?u(p,m,y,x):null;case Er:return T=y._init,h(p,m,T(y._payload),x)}if(pa(y)||Vo(y))return T!==null?null:c(p,m,y,x,null);Ul(p,y)}return null}function f(p,m,y,x,T){if(typeof x=="string"&&x!==""||typeof x=="number")return p=p.get(y)||null,a(m,p,""+x,T);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case El:return p=p.get(x.key===null?y:x.key)||null,l(m,p,x,T);case Zs:return p=p.get(x.key===null?y:x.key)||null,u(m,p,x,T);case Er:var A=x._init;return f(p,m,y,A(x._payload),T)}if(pa(x)||Vo(x))return p=p.get(y)||null,c(m,p,x,T,null);Ul(m,x)}return null}function g(p,m,y,x){for(var T=null,A=null,v=m,M=m=0,C=null;v!==null&&M<y.length;M++){v.index>M?(C=v,v=null):C=v.sibling;var E=h(p,v,y[M],x);if(E===null){v===null&&(v=C);break}n&&v&&E.alternate===null&&e(p,v),m=s(E,m,M),A===null?T=E:A.sibling=E,A=E,v=C}if(M===y.length)return t(p,v),Lt&&is(p,M),T;if(v===null){for(;M<y.length;M++)v=d(p,y[M],x),v!==null&&(m=s(v,m,M),A===null?T=v:A.sibling=v,A=v);return Lt&&is(p,M),T}for(v=i(p,v);M<y.length;M++)C=f(v,p,M,y[M],x),C!==null&&(n&&C.alternate!==null&&v.delete(C.key===null?M:C.key),m=s(C,m,M),A===null?T=C:A.sibling=C,A=C);return n&&v.forEach(function(P){return e(p,P)}),Lt&&is(p,M),T}function S(p,m,y,x){var T=Vo(y);if(typeof T!="function")throw Error(Ee(150));if(y=T.call(y),y==null)throw Error(Ee(151));for(var A=T=null,v=m,M=m=0,C=null,E=y.next();v!==null&&!E.done;M++,E=y.next()){v.index>M?(C=v,v=null):C=v.sibling;var P=h(p,v,E.value,x);if(P===null){v===null&&(v=C);break}n&&v&&P.alternate===null&&e(p,v),m=s(P,m,M),A===null?T=P:A.sibling=P,A=P,v=C}if(E.done)return t(p,v),Lt&&is(p,M),T;if(v===null){for(;!E.done;M++,E=y.next())E=d(p,E.value,x),E!==null&&(m=s(E,m,M),A===null?T=E:A.sibling=E,A=E);return Lt&&is(p,M),T}for(v=i(p,v);!E.done;M++,E=y.next())E=f(v,p,M,E.value,x),E!==null&&(n&&E.alternate!==null&&v.delete(E.key===null?M:E.key),m=s(E,m,M),A===null?T=E:A.sibling=E,A=E);return n&&v.forEach(function(I){return e(p,I)}),Lt&&is(p,M),T}function _(p,m,y,x){if(typeof y=="object"&&y!==null&&y.type===Js&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case El:e:{for(var T=y.key,A=m;A!==null;){if(A.key===T){if(T=y.type,T===Js){if(A.tag===7){t(p,A.sibling),m=r(A,y.props.children),m.return=p,p=m;break e}}else if(A.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Er&&b0(T)===A.type){t(p,A.sibling),m=r(A,y.props),m.ref=$o(p,A,y),m.return=p,p=m;break e}t(p,A);break}else e(p,A);A=A.sibling}y.type===Js?(m=cs(y.props.children,p.mode,x,y.key),m.return=p,p=m):(x=ku(y.type,y.key,y.props,null,p.mode,x),x.ref=$o(p,m,y),x.return=p,p=x)}return o(p);case Zs:e:{for(A=y.key;m!==null;){if(m.key===A)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){t(p,m.sibling),m=r(m,y.children||[]),m.return=p,p=m;break e}else{t(p,m);break}else e(p,m);m=m.sibling}m=Rh(y,p.mode,x),m.return=p,p=m}return o(p);case Er:return A=y._init,_(p,m,A(y._payload),x)}if(pa(y))return g(p,m,y,x);if(Vo(y))return S(p,m,y,x);Ul(p,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,m!==null&&m.tag===6?(t(p,m.sibling),m=r(m,y),m.return=p,p=m):(t(p,m),m=bh(y,p.mode,x),m.return=p,p=m),o(p)):t(p,m)}return _}var To=W_(!0),X_=W_(!1),uc=qr(null),cc=null,so=null,Pp=null;function Lp(){Pp=so=cc=null}function Np(n){var e=uc.current;Ct(uc),n._currentValue=e}function Qf(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function mo(n,e){cc=n,Pp=so=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Un=!0),n.firstContext=null)}function ui(n){var e=n._currentValue;if(Pp!==n)if(n={context:n,memoizedValue:e,next:null},so===null){if(cc===null)throw Error(Ee(308));so=n,cc.dependencies={lanes:0,firstContext:n}}else so=so.next=n;return e}var as=null;function Ip(n){as===null?as=[n]:as.push(n)}function Y_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Ip(e)):(t.next=r.next,r.next=t),e.interleaved=t,cr(n,i)}function cr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Tr=!1;function Dp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function q_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function sr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Br(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,dt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,cr(n,t)}return r=i.interleaved,r===null?(e.next=e,Ip(i)):(e.next=r.next,r.next=e),i.interleaved=e,cr(n,t)}function Nu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,xp(n,t)}}function R0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function hc(n,e,t,i){var r=n.updateQueue;Tr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;o=0,c=u=l=null,a=s;do{var h=a.lane,f=a.eventTime;if((i&h)===h){c!==null&&(c=c.next={eventTime:f,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,S=a;switch(h=e,f=t,S.tag){case 1:if(g=S.payload,typeof g=="function"){d=g.call(f,d,h);break e}d=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=S.payload,h=typeof g=="function"?g.call(f,d,h):g,h==null)break e;d=Bt({},d,h);break e;case 2:Tr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else f={eventTime:f,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=f,l=d):c=c.next=f,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(c===null&&(l=d),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);_s|=o,n.lanes=o,n.memoizedState=d}}function C0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Ee(191,r));r.call(i)}}}var vl={},zi=qr(vl),$a=qr(vl),Ka=qr(vl);function ls(n){if(n===vl)throw Error(Ee(174));return n}function Up(n,e){switch(bt(Ka,e),bt($a,n),bt(zi,vl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Nf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Nf(e,n)}Ct(zi),bt(zi,e)}function Ao(){Ct(zi),Ct($a),Ct(Ka)}function $_(n){ls(Ka.current);var e=ls(zi.current),t=Nf(e,n.type);e!==t&&(bt($a,n),bt(zi,t))}function Fp(n){$a.current===n&&(Ct(zi),Ct($a))}var Dt=qr(0);function fc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Mh=[];function Op(){for(var n=0;n<Mh.length;n++)Mh[n]._workInProgressVersionPrimary=null;Mh.length=0}var Iu=fr.ReactCurrentDispatcher,Sh=fr.ReactCurrentBatchConfig,vs=0,Ot=null,$t=null,en=null,dc=!1,ba=!1,Za=0,jS=0;function dn(){throw Error(Ee(321))}function kp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Ci(n[t],e[t]))return!1;return!0}function Bp(n,e,t,i,r,s){if(vs=s,Ot=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Iu.current=n===null||n.memoizedState===null?i1:r1,n=t(i,r),ba){s=0;do{if(ba=!1,Za=0,25<=s)throw Error(Ee(301));s+=1,en=$t=null,e.updateQueue=null,Iu.current=s1,n=t(i,r)}while(ba)}if(Iu.current=pc,e=$t!==null&&$t.next!==null,vs=0,en=$t=Ot=null,dc=!1,e)throw Error(Ee(300));return n}function zp(){var n=Za!==0;return Za=0,n}function Ui(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return en===null?Ot.memoizedState=en=n:en=en.next=n,en}function ci(){if($t===null){var n=Ot.alternate;n=n!==null?n.memoizedState:null}else n=$t.next;var e=en===null?Ot.memoizedState:en.next;if(e!==null)en=e,$t=n;else{if(n===null)throw Error(Ee(310));$t=n,n={memoizedState:$t.memoizedState,baseState:$t.baseState,baseQueue:$t.baseQueue,queue:$t.queue,next:null},en===null?Ot.memoizedState=en=n:en=en.next=n}return en}function Ja(n,e){return typeof e=="function"?e(n):e}function wh(n){var e=ci(),t=e.queue;if(t===null)throw Error(Ee(311));t.lastRenderedReducer=n;var i=$t,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((vs&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var d={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=d,o=i):l=l.next=d,Ot.lanes|=c,_s|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Ci(i,e.memoizedState)||(Un=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Ot.lanes|=s,_s|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Eh(n){var e=ci(),t=e.queue;if(t===null)throw Error(Ee(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Ci(s,e.memoizedState)||(Un=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function K_(){}function Z_(n,e){var t=Ot,i=ci(),r=e(),s=!Ci(i.memoizedState,r);if(s&&(i.memoizedState=r,Un=!0),i=i.queue,Hp(j_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||en!==null&&en.memoizedState.tag&1){if(t.flags|=2048,Qa(9,Q_.bind(null,t,i,r,e),void 0,null),tn===null)throw Error(Ee(349));vs&30||J_(t,e,r)}return r}function J_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Q_(n,e,t,i){e.value=t,e.getSnapshot=i,ex(e)&&tx(n)}function j_(n,e,t){return t(function(){ex(e)&&tx(n)})}function ex(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Ci(n,t)}catch{return!0}}function tx(n){var e=cr(n,1);e!==null&&Ri(e,n,1,-1)}function P0(n){var e=Ui();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ja,lastRenderedState:n},e.queue=n,n=n.dispatch=n1.bind(null,Ot,n),[e.memoizedState,n]}function Qa(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function nx(){return ci().memoizedState}function Du(n,e,t,i){var r=Ui();Ot.flags|=n,r.memoizedState=Qa(1|e,t,void 0,i===void 0?null:i)}function Hc(n,e,t,i){var r=ci();i=i===void 0?null:i;var s=void 0;if($t!==null){var o=$t.memoizedState;if(s=o.destroy,i!==null&&kp(i,o.deps)){r.memoizedState=Qa(e,t,s,i);return}}Ot.flags|=n,r.memoizedState=Qa(1|e,t,s,i)}function L0(n,e){return Du(8390656,8,n,e)}function Hp(n,e){return Hc(2048,8,n,e)}function ix(n,e){return Hc(4,2,n,e)}function rx(n,e){return Hc(4,4,n,e)}function sx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function ox(n,e,t){return t=t!=null?t.concat([n]):null,Hc(4,4,sx.bind(null,e,n),t)}function Gp(){}function ax(n,e){var t=ci();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&kp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function lx(n,e){var t=ci();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&kp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function ux(n,e,t){return vs&21?(Ci(t,e)||(t=p_(),Ot.lanes|=t,_s|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Un=!0),n.memoizedState=t)}function e1(n,e){var t=yt;yt=t!==0&&4>t?t:4,n(!0);var i=Sh.transition;Sh.transition={};try{n(!1),e()}finally{yt=t,Sh.transition=i}}function cx(){return ci().memoizedState}function t1(n,e,t){var i=Hr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},hx(n))fx(e,t);else if(t=Y_(n,e,t,i),t!==null){var r=An();Ri(t,n,i,r),dx(t,e,i)}}function n1(n,e,t){var i=Hr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(hx(n))fx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Ci(a,o)){var l=e.interleaved;l===null?(r.next=r,Ip(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=Y_(n,e,r,i),t!==null&&(r=An(),Ri(t,n,i,r),dx(t,e,i))}}function hx(n){var e=n.alternate;return n===Ot||e!==null&&e===Ot}function fx(n,e){ba=dc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function dx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,xp(n,t)}}var pc={readContext:ui,useCallback:dn,useContext:dn,useEffect:dn,useImperativeHandle:dn,useInsertionEffect:dn,useLayoutEffect:dn,useMemo:dn,useReducer:dn,useRef:dn,useState:dn,useDebugValue:dn,useDeferredValue:dn,useTransition:dn,useMutableSource:dn,useSyncExternalStore:dn,useId:dn,unstable_isNewReconciler:!1},i1={readContext:ui,useCallback:function(n,e){return Ui().memoizedState=[n,e===void 0?null:e],n},useContext:ui,useEffect:L0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Du(4194308,4,sx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Du(4194308,4,n,e)},useInsertionEffect:function(n,e){return Du(4,2,n,e)},useMemo:function(n,e){var t=Ui();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Ui();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=t1.bind(null,Ot,n),[i.memoizedState,n]},useRef:function(n){var e=Ui();return n={current:n},e.memoizedState=n},useState:P0,useDebugValue:Gp,useDeferredValue:function(n){return Ui().memoizedState=n},useTransition:function(){var n=P0(!1),e=n[0];return n=e1.bind(null,n[1]),Ui().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Ot,r=Ui();if(Lt){if(t===void 0)throw Error(Ee(407));t=t()}else{if(t=e(),tn===null)throw Error(Ee(349));vs&30||J_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,L0(j_.bind(null,i,s,n),[n]),i.flags|=2048,Qa(9,Q_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Ui(),e=tn.identifierPrefix;if(Lt){var t=ir,i=nr;t=(i&~(1<<32-bi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Za++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=jS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},r1={readContext:ui,useCallback:ax,useContext:ui,useEffect:Hp,useImperativeHandle:ox,useInsertionEffect:ix,useLayoutEffect:rx,useMemo:lx,useReducer:wh,useRef:nx,useState:function(){return wh(Ja)},useDebugValue:Gp,useDeferredValue:function(n){var e=ci();return ux(e,$t.memoizedState,n)},useTransition:function(){var n=wh(Ja)[0],e=ci().memoizedState;return[n,e]},useMutableSource:K_,useSyncExternalStore:Z_,useId:cx,unstable_isNewReconciler:!1},s1={readContext:ui,useCallback:ax,useContext:ui,useEffect:Hp,useImperativeHandle:ox,useInsertionEffect:ix,useLayoutEffect:rx,useMemo:lx,useReducer:Eh,useRef:nx,useState:function(){return Eh(Ja)},useDebugValue:Gp,useDeferredValue:function(n){var e=ci();return $t===null?e.memoizedState=n:ux(e,$t.memoizedState,n)},useTransition:function(){var n=Eh(Ja)[0],e=ci().memoizedState;return[n,e]},useMutableSource:K_,useSyncExternalStore:Z_,useId:cx,unstable_isNewReconciler:!1};function yi(n,e){if(n&&n.defaultProps){e=Bt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function jf(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Bt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Gc={isMounted:function(n){return(n=n._reactInternals)?Es(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=An(),r=Hr(n),s=sr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Br(n,s,r),e!==null&&(Ri(e,n,r,i),Nu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=An(),r=Hr(n),s=sr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Br(n,s,r),e!==null&&(Ri(e,n,r,i),Nu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=An(),i=Hr(n),r=sr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Br(n,r,i),e!==null&&(Ri(e,n,i,t),Nu(e,n,i))}};function N0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Wa(t,i)||!Wa(r,s):!0}function px(n,e,t){var i=!1,r=Wr,s=e.contextType;return typeof s=="object"&&s!==null?s=ui(s):(r=Bn(e)?ms:xn.current,i=e.contextTypes,s=(i=i!=null)?wo(n,r):Wr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Gc,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function I0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Gc.enqueueReplaceState(e,e.state,null)}function ed(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Dp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ui(s):(s=Bn(e)?ms:xn.current,r.context=wo(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(jf(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Gc.enqueueReplaceState(r,r.state,null),hc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function bo(n,e){try{var t="",i=e;do t+=IM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Th(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function td(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var o1=typeof WeakMap=="function"?WeakMap:Map;function mx(n,e,t){t=sr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){gc||(gc=!0,hd=i),td(n,e)},t}function gx(n,e,t){t=sr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){td(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){td(n,e),typeof i!="function"&&(zr===null?zr=new Set([this]):zr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function D0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new o1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=y1.bind(null,n,e,t),e.then(n,n))}function U0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function F0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=sr(-1,1),e.tag=2,Br(t,e,1))),t.lanes|=1),n)}var a1=fr.ReactCurrentOwner,Un=!1;function Tn(n,e,t,i){e.child=n===null?X_(e,null,t,i):To(e,n.child,t,i)}function O0(n,e,t,i,r){t=t.render;var s=e.ref;return mo(e,r),i=Bp(n,e,t,i,s,r),t=zp(),n!==null&&!Un?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,hr(n,e,r)):(Lt&&t&&bp(e),e.flags|=1,Tn(n,e,i,r),e.child)}function k0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Zp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,vx(n,e,s,i,r)):(n=ku(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Wa,t(o,i)&&n.ref===e.ref)return hr(n,e,r)}return e.flags|=1,n=Gr(s,i),n.ref=e.ref,n.return=e,e.child=n}function vx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Wa(s,i)&&n.ref===e.ref)if(Un=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Un=!0);else return e.lanes=n.lanes,hr(n,e,r)}return nd(n,e,t,i,r)}function _x(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},bt(ao,Xn),Xn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,bt(ao,Xn),Xn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,bt(ao,Xn),Xn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,bt(ao,Xn),Xn|=i;return Tn(n,e,r,t),e.child}function xx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function nd(n,e,t,i,r){var s=Bn(t)?ms:xn.current;return s=wo(e,s),mo(e,r),t=Bp(n,e,t,i,s,r),i=zp(),n!==null&&!Un?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,hr(n,e,r)):(Lt&&i&&bp(e),e.flags|=1,Tn(n,e,t,r),e.child)}function B0(n,e,t,i,r){if(Bn(t)){var s=!0;oc(e)}else s=!1;if(mo(e,r),e.stateNode===null)Uu(n,e),px(e,t,i),ed(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=ui(u):(u=Bn(t)?ms:xn.current,u=wo(e,u));var c=t.getDerivedStateFromProps,d=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&I0(e,o,i,u),Tr=!1;var h=e.memoizedState;o.state=h,hc(e,i,o,r),l=e.memoizedState,a!==i||h!==l||kn.current||Tr?(typeof c=="function"&&(jf(e,t,c,i),l=e.memoizedState),(a=Tr||N0(e,t,a,i,h,l,u))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,q_(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:yi(e.type,a),o.props=u,d=e.pendingProps,h=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=ui(l):(l=Bn(t)?ms:xn.current,l=wo(e,l));var f=t.getDerivedStateFromProps;(c=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||h!==l)&&I0(e,o,i,l),Tr=!1,h=e.memoizedState,o.state=h,hc(e,i,o,r);var g=e.memoizedState;a!==d||h!==g||kn.current||Tr?(typeof f=="function"&&(jf(e,t,f,i),g=e.memoizedState),(u=Tr||N0(e,t,u,i,h,g,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),i=!1)}return id(n,e,t,i,s,r)}function id(n,e,t,i,r,s){xx(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&E0(e,t,!1),hr(n,e,s);i=e.stateNode,a1.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=To(e,n.child,null,s),e.child=To(e,null,a,s)):Tn(n,e,a,s),e.memoizedState=i.state,r&&E0(e,t,!0),e.child}function yx(n){var e=n.stateNode;e.pendingContext?w0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&w0(n,e.context,!1),Up(n,e.containerInfo)}function z0(n,e,t,i,r){return Eo(),Cp(r),e.flags|=256,Tn(n,e,t,i),e.child}var rd={dehydrated:null,treeContext:null,retryLane:0};function sd(n){return{baseLanes:n,cachePool:null,transitions:null}}function Mx(n,e,t){var i=e.pendingProps,r=Dt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),bt(Dt,r&1),n===null)return Jf(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Xc(o,i,0,null),n=cs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=sd(t),e.memoizedState=rd,n):Vp(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return l1(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Gr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Gr(a,s):(s=cs(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?sd(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=rd,i}return s=n.child,n=s.sibling,i=Gr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Vp(n,e){return e=Xc({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Fl(n,e,t,i){return i!==null&&Cp(i),To(e,n.child,null,t),n=Vp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function l1(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Th(Error(Ee(422))),Fl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Xc({mode:"visible",children:i.children},r,0,null),s=cs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&To(e,n.child,null,o),e.child.memoizedState=sd(o),e.memoizedState=rd,s);if(!(e.mode&1))return Fl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Ee(419)),i=Th(s,i,void 0),Fl(n,e,o,i)}if(a=(o&n.childLanes)!==0,Un||a){if(i=tn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,cr(n,r),Ri(i,n,r,-1))}return Kp(),i=Th(Error(Ee(421))),Fl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=M1.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Kn=kr(r.nextSibling),Jn=e,Lt=!0,Si=null,n!==null&&(ri[si++]=nr,ri[si++]=ir,ri[si++]=gs,nr=n.id,ir=n.overflow,gs=e),e=Vp(e,i.children),e.flags|=4096,e)}function H0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Qf(n.return,e,t)}function Ah(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Sx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Tn(n,e,i.children,t),i=Dt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&H0(n,t,e);else if(n.tag===19)H0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(bt(Dt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&fc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Ah(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&fc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Ah(e,!0,t,null,s);break;case"together":Ah(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Uu(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function hr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),_s|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Ee(153));if(e.child!==null){for(n=e.child,t=Gr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Gr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function u1(n,e,t){switch(e.tag){case 3:yx(e),Eo();break;case 5:$_(e);break;case 1:Bn(e.type)&&oc(e);break;case 4:Up(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;bt(uc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(bt(Dt,Dt.current&1),e.flags|=128,null):t&e.child.childLanes?Mx(n,e,t):(bt(Dt,Dt.current&1),n=hr(n,e,t),n!==null?n.sibling:null);bt(Dt,Dt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Sx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),bt(Dt,Dt.current),i)break;return null;case 22:case 23:return e.lanes=0,_x(n,e,t)}return hr(n,e,t)}var wx,od,Ex,Tx;wx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};od=function(){};Ex=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ls(zi.current);var s=null;switch(t){case"input":r=Rf(n,r),i=Rf(n,i),s=[];break;case"select":r=Bt({},r,{value:void 0}),i=Bt({},i,{value:void 0}),s=[];break;case"textarea":r=Lf(n,r),i=Lf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=rc)}If(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Oa.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Oa.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Rt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Tx=function(n,e,t,i){t!==i&&(e.flags|=4)};function Ko(n,e){if(!Lt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function pn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function c1(n,e,t){var i=e.pendingProps;switch(Rp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return pn(e),null;case 1:return Bn(e.type)&&sc(),pn(e),null;case 3:return i=e.stateNode,Ao(),Ct(kn),Ct(xn),Op(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Dl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Si!==null&&(pd(Si),Si=null))),od(n,e),pn(e),null;case 5:Fp(e);var r=ls(Ka.current);if(t=e.type,n!==null&&e.stateNode!=null)Ex(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Ee(166));return pn(e),null}if(n=ls(zi.current),Dl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Oi]=e,i[qa]=s,n=(e.mode&1)!==0,t){case"dialog":Rt("cancel",i),Rt("close",i);break;case"iframe":case"object":case"embed":Rt("load",i);break;case"video":case"audio":for(r=0;r<ga.length;r++)Rt(ga[r],i);break;case"source":Rt("error",i);break;case"img":case"image":case"link":Rt("error",i),Rt("load",i);break;case"details":Rt("toggle",i);break;case"input":Zm(i,s),Rt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Rt("invalid",i);break;case"textarea":Qm(i,s),Rt("invalid",i)}If(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Il(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Il(i.textContent,a,n),r=["children",""+a]):Oa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Rt("scroll",i)}switch(t){case"input":Tl(i),Jm(i,s,!0);break;case"textarea":Tl(i),jm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=rc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=jv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Oi]=e,n[qa]=i,wx(n,e,!1,!1),e.stateNode=n;e:{switch(o=Df(t,i),t){case"dialog":Rt("cancel",n),Rt("close",n),r=i;break;case"iframe":case"object":case"embed":Rt("load",n),r=i;break;case"video":case"audio":for(r=0;r<ga.length;r++)Rt(ga[r],n);r=i;break;case"source":Rt("error",n),r=i;break;case"img":case"image":case"link":Rt("error",n),Rt("load",n),r=i;break;case"details":Rt("toggle",n),r=i;break;case"input":Zm(n,i),r=Rf(n,i),Rt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Bt({},i,{value:void 0}),Rt("invalid",n);break;case"textarea":Qm(n,i),r=Lf(n,i),Rt("invalid",n);break;default:r=i}If(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?n_(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&e_(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&ka(n,l):typeof l=="number"&&ka(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Oa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Rt("scroll",n):l!=null&&dp(n,s,l,o))}switch(t){case"input":Tl(n),Jm(n,i,!1);break;case"textarea":Tl(n),jm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Vr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?co(n,!!i.multiple,s,!1):i.defaultValue!=null&&co(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=rc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return pn(e),null;case 6:if(n&&e.stateNode!=null)Tx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Ee(166));if(t=ls(Ka.current),ls(zi.current),Dl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Oi]=e,(s=i.nodeValue!==t)&&(n=Jn,n!==null))switch(n.tag){case 3:Il(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Il(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Oi]=e,e.stateNode=i}return pn(e),null;case 13:if(Ct(Dt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Lt&&Kn!==null&&e.mode&1&&!(e.flags&128))V_(),Eo(),e.flags|=98560,s=!1;else if(s=Dl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Ee(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Ee(317));s[Oi]=e}else Eo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;pn(e),s=!1}else Si!==null&&(pd(Si),Si=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Dt.current&1?Kt===0&&(Kt=3):Kp())),e.updateQueue!==null&&(e.flags|=4),pn(e),null);case 4:return Ao(),od(n,e),n===null&&Xa(e.stateNode.containerInfo),pn(e),null;case 10:return Np(e.type._context),pn(e),null;case 17:return Bn(e.type)&&sc(),pn(e),null;case 19:if(Ct(Dt),s=e.memoizedState,s===null)return pn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Ko(s,!1);else{if(Kt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=fc(n),o!==null){for(e.flags|=128,Ko(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return bt(Dt,Dt.current&1|2),e.child}n=n.sibling}s.tail!==null&&Gt()>Ro&&(e.flags|=128,i=!0,Ko(s,!1),e.lanes=4194304)}else{if(!i)if(n=fc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Ko(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Lt)return pn(e),null}else 2*Gt()-s.renderingStartTime>Ro&&t!==1073741824&&(e.flags|=128,i=!0,Ko(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Gt(),e.sibling=null,t=Dt.current,bt(Dt,i?t&1|2:t&1),e):(pn(e),null);case 22:case 23:return $p(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Xn&1073741824&&(pn(e),e.subtreeFlags&6&&(e.flags|=8192)):pn(e),null;case 24:return null;case 25:return null}throw Error(Ee(156,e.tag))}function h1(n,e){switch(Rp(e),e.tag){case 1:return Bn(e.type)&&sc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Ao(),Ct(kn),Ct(xn),Op(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Fp(e),null;case 13:if(Ct(Dt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Ee(340));Eo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Ct(Dt),null;case 4:return Ao(),null;case 10:return Np(e.type._context),null;case 22:case 23:return $p(),null;case 24:return null;default:return null}}var Ol=!1,vn=!1,f1=typeof WeakSet=="function"?WeakSet:Set,ze=null;function oo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Ht(n,e,i)}else t.current=null}function ad(n,e,t){try{t()}catch(i){Ht(n,e,i)}}var G0=!1;function d1(n,e){if(Wf=tc,n=P_(),Ap(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,d=n,h=null;t:for(;;){for(var f;d!==t||r!==0&&d.nodeType!==3||(a=o+r),d!==s||i!==0&&d.nodeType!==3||(l=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(f=d.firstChild)!==null;)h=d,d=f;for(;;){if(d===n)break t;if(h===t&&++u===r&&(a=o),h===s&&++c===i&&(l=o),(f=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=f}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Xf={focusedElem:n,selectionRange:t},tc=!1,ze=e;ze!==null;)if(e=ze,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,ze=n;else for(;ze!==null;){e=ze;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var S=g.memoizedProps,_=g.memoizedState,p=e.stateNode,m=p.getSnapshotBeforeUpdate(e.elementType===e.type?S:yi(e.type,S),_);p.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Ee(163))}}catch(x){Ht(e,e.return,x)}if(n=e.sibling,n!==null){n.return=e.return,ze=n;break}ze=e.return}return g=G0,G0=!1,g}function Ra(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&ad(e,t,s)}r=r.next}while(r!==i)}}function Vc(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function ld(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Ax(n){var e=n.alternate;e!==null&&(n.alternate=null,Ax(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Oi],delete e[qa],delete e[$f],delete e[KS],delete e[ZS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function bx(n){return n.tag===5||n.tag===3||n.tag===4}function V0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||bx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function ud(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=rc));else if(i!==4&&(n=n.child,n!==null))for(ud(n,e,t),n=n.sibling;n!==null;)ud(n,e,t),n=n.sibling}function cd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(cd(n,e,t),n=n.sibling;n!==null;)cd(n,e,t),n=n.sibling}var rn=null,Mi=!1;function vr(n,e,t){for(t=t.child;t!==null;)Rx(n,e,t),t=t.sibling}function Rx(n,e,t){if(Bi&&typeof Bi.onCommitFiberUnmount=="function")try{Bi.onCommitFiberUnmount(Uc,t)}catch{}switch(t.tag){case 5:vn||oo(t,e);case 6:var i=rn,r=Mi;rn=null,vr(n,e,t),rn=i,Mi=r,rn!==null&&(Mi?(n=rn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):rn.removeChild(t.stateNode));break;case 18:rn!==null&&(Mi?(n=rn,t=t.stateNode,n.nodeType===8?xh(n.parentNode,t):n.nodeType===1&&xh(n,t),Ga(n)):xh(rn,t.stateNode));break;case 4:i=rn,r=Mi,rn=t.stateNode.containerInfo,Mi=!0,vr(n,e,t),rn=i,Mi=r;break;case 0:case 11:case 14:case 15:if(!vn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&ad(t,e,o),r=r.next}while(r!==i)}vr(n,e,t);break;case 1:if(!vn&&(oo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Ht(t,e,a)}vr(n,e,t);break;case 21:vr(n,e,t);break;case 22:t.mode&1?(vn=(i=vn)||t.memoizedState!==null,vr(n,e,t),vn=i):vr(n,e,t);break;default:vr(n,e,t)}}function W0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new f1),e.forEach(function(i){var r=S1.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function pi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:rn=a.stateNode,Mi=!1;break e;case 3:rn=a.stateNode.containerInfo,Mi=!0;break e;case 4:rn=a.stateNode.containerInfo,Mi=!0;break e}a=a.return}if(rn===null)throw Error(Ee(160));Rx(s,o,r),rn=null,Mi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Ht(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Cx(e,n),e=e.sibling}function Cx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(pi(e,n),Li(n),i&4){try{Ra(3,n,n.return),Vc(3,n)}catch(S){Ht(n,n.return,S)}try{Ra(5,n,n.return)}catch(S){Ht(n,n.return,S)}}break;case 1:pi(e,n),Li(n),i&512&&t!==null&&oo(t,t.return);break;case 5:if(pi(e,n),Li(n),i&512&&t!==null&&oo(t,t.return),n.flags&32){var r=n.stateNode;try{ka(r,"")}catch(S){Ht(n,n.return,S)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Jv(r,s),Df(a,o);var u=Df(a,s);for(o=0;o<l.length;o+=2){var c=l[o],d=l[o+1];c==="style"?n_(r,d):c==="dangerouslySetInnerHTML"?e_(r,d):c==="children"?ka(r,d):dp(r,c,d,u)}switch(a){case"input":Cf(r,s);break;case"textarea":Qv(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var f=s.value;f!=null?co(r,!!s.multiple,f,!1):h!==!!s.multiple&&(s.defaultValue!=null?co(r,!!s.multiple,s.defaultValue,!0):co(r,!!s.multiple,s.multiple?[]:"",!1))}r[qa]=s}catch(S){Ht(n,n.return,S)}}break;case 6:if(pi(e,n),Li(n),i&4){if(n.stateNode===null)throw Error(Ee(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(S){Ht(n,n.return,S)}}break;case 3:if(pi(e,n),Li(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Ga(e.containerInfo)}catch(S){Ht(n,n.return,S)}break;case 4:pi(e,n),Li(n);break;case 13:pi(e,n),Li(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Yp=Gt())),i&4&&W0(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(vn=(u=vn)||c,pi(e,n),vn=u):pi(e,n),Li(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(ze=n,c=n.child;c!==null;){for(d=ze=c;ze!==null;){switch(h=ze,f=h.child,h.tag){case 0:case 11:case 14:case 15:Ra(4,h,h.return);break;case 1:oo(h,h.return);var g=h.stateNode;if(typeof g.componentWillUnmount=="function"){i=h,t=h.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(S){Ht(i,t,S)}}break;case 5:oo(h,h.return);break;case 22:if(h.memoizedState!==null){Y0(d);continue}}f!==null?(f.return=h,ze=f):Y0(d)}c=c.sibling}e:for(c=null,d=n;;){if(d.tag===5){if(c===null){c=d;try{r=d.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=d.stateNode,l=d.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=t_("display",o))}catch(S){Ht(n,n.return,S)}}}else if(d.tag===6){if(c===null)try{d.stateNode.nodeValue=u?"":d.memoizedProps}catch(S){Ht(n,n.return,S)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===n)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===n)break e;for(;d.sibling===null;){if(d.return===null||d.return===n)break e;c===d&&(c=null),d=d.return}c===d&&(c=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:pi(e,n),Li(n),i&4&&W0(n);break;case 21:break;default:pi(e,n),Li(n)}}function Li(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(bx(t)){var i=t;break e}t=t.return}throw Error(Ee(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(ka(r,""),i.flags&=-33);var s=V0(n);cd(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=V0(n);ud(n,a,o);break;default:throw Error(Ee(161))}}catch(l){Ht(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function p1(n,e,t){ze=n,Px(n)}function Px(n,e,t){for(var i=(n.mode&1)!==0;ze!==null;){var r=ze,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Ol;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||vn;a=Ol;var u=vn;if(Ol=o,(vn=l)&&!u)for(ze=r;ze!==null;)o=ze,l=o.child,o.tag===22&&o.memoizedState!==null?q0(r):l!==null?(l.return=o,ze=l):q0(r);for(;s!==null;)ze=s,Px(s),s=s.sibling;ze=r,Ol=a,vn=u}X0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,ze=s):X0(n)}}function X0(n){for(;ze!==null;){var e=ze;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:vn||Vc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!vn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:yi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&C0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}C0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var d=c.dehydrated;d!==null&&Ga(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Ee(163))}vn||e.flags&512&&ld(e)}catch(h){Ht(e,e.return,h)}}if(e===n){ze=null;break}if(t=e.sibling,t!==null){t.return=e.return,ze=t;break}ze=e.return}}function Y0(n){for(;ze!==null;){var e=ze;if(e===n){ze=null;break}var t=e.sibling;if(t!==null){t.return=e.return,ze=t;break}ze=e.return}}function q0(n){for(;ze!==null;){var e=ze;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Vc(4,e)}catch(l){Ht(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Ht(e,r,l)}}var s=e.return;try{ld(e)}catch(l){Ht(e,s,l)}break;case 5:var o=e.return;try{ld(e)}catch(l){Ht(e,o,l)}}}catch(l){Ht(e,e.return,l)}if(e===n){ze=null;break}var a=e.sibling;if(a!==null){a.return=e.return,ze=a;break}ze=e.return}}var m1=Math.ceil,mc=fr.ReactCurrentDispatcher,Wp=fr.ReactCurrentOwner,li=fr.ReactCurrentBatchConfig,dt=0,tn=null,qt=null,an=0,Xn=0,ao=qr(0),Kt=0,ja=null,_s=0,Wc=0,Xp=0,Ca=null,In=null,Yp=0,Ro=1/0,ji=null,gc=!1,hd=null,zr=null,kl=!1,Nr=null,vc=0,Pa=0,fd=null,Fu=-1,Ou=0;function An(){return dt&6?Gt():Fu!==-1?Fu:Fu=Gt()}function Hr(n){return n.mode&1?dt&2&&an!==0?an&-an:QS.transition!==null?(Ou===0&&(Ou=p_()),Ou):(n=yt,n!==0||(n=window.event,n=n===void 0?16:M_(n.type)),n):1}function Ri(n,e,t,i){if(50<Pa)throw Pa=0,fd=null,Error(Ee(185));pl(n,t,i),(!(dt&2)||n!==tn)&&(n===tn&&(!(dt&2)&&(Wc|=t),Kt===4&&Rr(n,an)),zn(n,i),t===1&&dt===0&&!(e.mode&1)&&(Ro=Gt()+500,zc&&$r()))}function zn(n,e){var t=n.callbackNode;QM(n,e);var i=ec(n,n===tn?an:0);if(i===0)t!==null&&n0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&n0(t),e===1)n.tag===0?JS($0.bind(null,n)):z_($0.bind(null,n)),qS(function(){!(dt&6)&&$r()}),t=null;else{switch(m_(i)){case 1:t=_p;break;case 4:t=f_;break;case 16:t=ju;break;case 536870912:t=d_;break;default:t=ju}t=kx(t,Lx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Lx(n,e){if(Fu=-1,Ou=0,dt&6)throw Error(Ee(327));var t=n.callbackNode;if(go()&&n.callbackNode!==t)return null;var i=ec(n,n===tn?an:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=_c(n,i);else{e=i;var r=dt;dt|=2;var s=Ix();(tn!==n||an!==e)&&(ji=null,Ro=Gt()+500,us(n,e));do try{_1();break}catch(a){Nx(n,a)}while(!0);Lp(),mc.current=s,dt=r,qt!==null?e=0:(tn=null,an=0,e=Kt)}if(e!==0){if(e===2&&(r=Bf(n),r!==0&&(i=r,e=dd(n,r))),e===1)throw t=ja,us(n,0),Rr(n,i),zn(n,Gt()),t;if(e===6)Rr(n,i);else{if(r=n.current.alternate,!(i&30)&&!g1(r)&&(e=_c(n,i),e===2&&(s=Bf(n),s!==0&&(i=s,e=dd(n,s))),e===1))throw t=ja,us(n,0),Rr(n,i),zn(n,Gt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Ee(345));case 2:rs(n,In,ji);break;case 3:if(Rr(n,i),(i&130023424)===i&&(e=Yp+500-Gt(),10<e)){if(ec(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){An(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=qf(rs.bind(null,n,In,ji),e);break}rs(n,In,ji);break;case 4:if(Rr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-bi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Gt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*m1(i/1960))-i,10<i){n.timeoutHandle=qf(rs.bind(null,n,In,ji),i);break}rs(n,In,ji);break;case 5:rs(n,In,ji);break;default:throw Error(Ee(329))}}}return zn(n,Gt()),n.callbackNode===t?Lx.bind(null,n):null}function dd(n,e){var t=Ca;return n.current.memoizedState.isDehydrated&&(us(n,e).flags|=256),n=_c(n,e),n!==2&&(e=In,In=t,e!==null&&pd(e)),n}function pd(n){In===null?In=n:In.push.apply(In,n)}function g1(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Ci(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Rr(n,e){for(e&=~Xp,e&=~Wc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-bi(e),i=1<<t;n[t]=-1,e&=~i}}function $0(n){if(dt&6)throw Error(Ee(327));go();var e=ec(n,0);if(!(e&1))return zn(n,Gt()),null;var t=_c(n,e);if(n.tag!==0&&t===2){var i=Bf(n);i!==0&&(e=i,t=dd(n,i))}if(t===1)throw t=ja,us(n,0),Rr(n,e),zn(n,Gt()),t;if(t===6)throw Error(Ee(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,rs(n,In,ji),zn(n,Gt()),null}function qp(n,e){var t=dt;dt|=1;try{return n(e)}finally{dt=t,dt===0&&(Ro=Gt()+500,zc&&$r())}}function xs(n){Nr!==null&&Nr.tag===0&&!(dt&6)&&go();var e=dt;dt|=1;var t=li.transition,i=yt;try{if(li.transition=null,yt=1,n)return n()}finally{yt=i,li.transition=t,dt=e,!(dt&6)&&$r()}}function $p(){Xn=ao.current,Ct(ao)}function us(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,YS(t)),qt!==null)for(t=qt.return;t!==null;){var i=t;switch(Rp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&sc();break;case 3:Ao(),Ct(kn),Ct(xn),Op();break;case 5:Fp(i);break;case 4:Ao();break;case 13:Ct(Dt);break;case 19:Ct(Dt);break;case 10:Np(i.type._context);break;case 22:case 23:$p()}t=t.return}if(tn=n,qt=n=Gr(n.current,null),an=Xn=e,Kt=0,ja=null,Xp=Wc=_s=0,In=Ca=null,as!==null){for(e=0;e<as.length;e++)if(t=as[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}as=null}return n}function Nx(n,e){do{var t=qt;try{if(Lp(),Iu.current=pc,dc){for(var i=Ot.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}dc=!1}if(vs=0,en=$t=Ot=null,ba=!1,Za=0,Wp.current=null,t===null||t.return===null){Kt=1,ja=e,qt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=an,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,d=c.tag;if(!(c.mode&1)&&(d===0||d===11||d===15)){var h=c.alternate;h?(c.updateQueue=h.updateQueue,c.memoizedState=h.memoizedState,c.lanes=h.lanes):(c.updateQueue=null,c.memoizedState=null)}var f=U0(o);if(f!==null){f.flags&=-257,F0(f,o,a,s,e),f.mode&1&&D0(s,u,e),e=f,l=u;var g=e.updateQueue;if(g===null){var S=new Set;S.add(l),e.updateQueue=S}else g.add(l);break e}else{if(!(e&1)){D0(s,u,e),Kp();break e}l=Error(Ee(426))}}else if(Lt&&a.mode&1){var _=U0(o);if(_!==null){!(_.flags&65536)&&(_.flags|=256),F0(_,o,a,s,e),Cp(bo(l,a));break e}}s=l=bo(l,a),Kt!==4&&(Kt=2),Ca===null?Ca=[s]:Ca.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=mx(s,l,e);R0(s,p);break e;case 1:a=l;var m=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(zr===null||!zr.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var x=gx(s,a,e);R0(s,x);break e}}s=s.return}while(s!==null)}Ux(t)}catch(T){e=T,qt===t&&t!==null&&(qt=t=t.return);continue}break}while(!0)}function Ix(){var n=mc.current;return mc.current=pc,n===null?pc:n}function Kp(){(Kt===0||Kt===3||Kt===2)&&(Kt=4),tn===null||!(_s&268435455)&&!(Wc&268435455)||Rr(tn,an)}function _c(n,e){var t=dt;dt|=2;var i=Ix();(tn!==n||an!==e)&&(ji=null,us(n,e));do try{v1();break}catch(r){Nx(n,r)}while(!0);if(Lp(),dt=t,mc.current=i,qt!==null)throw Error(Ee(261));return tn=null,an=0,Kt}function v1(){for(;qt!==null;)Dx(qt)}function _1(){for(;qt!==null&&!VM();)Dx(qt)}function Dx(n){var e=Ox(n.alternate,n,Xn);n.memoizedProps=n.pendingProps,e===null?Ux(n):qt=e,Wp.current=null}function Ux(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=h1(t,e),t!==null){t.flags&=32767,qt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Kt=6,qt=null;return}}else if(t=c1(t,e,Xn),t!==null){qt=t;return}if(e=e.sibling,e!==null){qt=e;return}qt=e=n}while(e!==null);Kt===0&&(Kt=5)}function rs(n,e,t){var i=yt,r=li.transition;try{li.transition=null,yt=1,x1(n,e,t,i)}finally{li.transition=r,yt=i}return null}function x1(n,e,t,i){do go();while(Nr!==null);if(dt&6)throw Error(Ee(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Ee(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(jM(n,s),n===tn&&(qt=tn=null,an=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||kl||(kl=!0,kx(ju,function(){return go(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=li.transition,li.transition=null;var o=yt;yt=1;var a=dt;dt|=4,Wp.current=null,d1(n,t),Cx(t,n),BS(Xf),tc=!!Wf,Xf=Wf=null,n.current=t,p1(t),WM(),dt=a,yt=o,li.transition=s}else n.current=t;if(kl&&(kl=!1,Nr=n,vc=r),s=n.pendingLanes,s===0&&(zr=null),qM(t.stateNode),zn(n,Gt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(gc)throw gc=!1,n=hd,hd=null,n;return vc&1&&n.tag!==0&&go(),s=n.pendingLanes,s&1?n===fd?Pa++:(Pa=0,fd=n):Pa=0,$r(),null}function go(){if(Nr!==null){var n=m_(vc),e=li.transition,t=yt;try{if(li.transition=null,yt=16>n?16:n,Nr===null)var i=!1;else{if(n=Nr,Nr=null,vc=0,dt&6)throw Error(Ee(331));var r=dt;for(dt|=4,ze=n.current;ze!==null;){var s=ze,o=s.child;if(ze.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(ze=u;ze!==null;){var c=ze;switch(c.tag){case 0:case 11:case 15:Ra(8,c,s)}var d=c.child;if(d!==null)d.return=c,ze=d;else for(;ze!==null;){c=ze;var h=c.sibling,f=c.return;if(Ax(c),c===u){ze=null;break}if(h!==null){h.return=f,ze=h;break}ze=f}}}var g=s.alternate;if(g!==null){var S=g.child;if(S!==null){g.child=null;do{var _=S.sibling;S.sibling=null,S=_}while(S!==null)}}ze=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,ze=o;else e:for(;ze!==null;){if(s=ze,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ra(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,ze=p;break e}ze=s.return}}var m=n.current;for(ze=m;ze!==null;){o=ze;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,ze=y;else e:for(o=m;ze!==null;){if(a=ze,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Vc(9,a)}}catch(T){Ht(a,a.return,T)}if(a===o){ze=null;break e}var x=a.sibling;if(x!==null){x.return=a.return,ze=x;break e}ze=a.return}}if(dt=r,$r(),Bi&&typeof Bi.onPostCommitFiberRoot=="function")try{Bi.onPostCommitFiberRoot(Uc,n)}catch{}i=!0}return i}finally{yt=t,li.transition=e}}return!1}function K0(n,e,t){e=bo(t,e),e=mx(n,e,1),n=Br(n,e,1),e=An(),n!==null&&(pl(n,1,e),zn(n,e))}function Ht(n,e,t){if(n.tag===3)K0(n,n,t);else for(;e!==null;){if(e.tag===3){K0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(zr===null||!zr.has(i))){n=bo(t,n),n=gx(e,n,1),e=Br(e,n,1),n=An(),e!==null&&(pl(e,1,n),zn(e,n));break}}e=e.return}}function y1(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=An(),n.pingedLanes|=n.suspendedLanes&t,tn===n&&(an&t)===t&&(Kt===4||Kt===3&&(an&130023424)===an&&500>Gt()-Yp?us(n,0):Xp|=t),zn(n,e)}function Fx(n,e){e===0&&(n.mode&1?(e=Rl,Rl<<=1,!(Rl&130023424)&&(Rl=4194304)):e=1);var t=An();n=cr(n,e),n!==null&&(pl(n,e,t),zn(n,t))}function M1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Fx(n,t)}function S1(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Ee(314))}i!==null&&i.delete(e),Fx(n,t)}var Ox;Ox=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||kn.current)Un=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Un=!1,u1(n,e,t);Un=!!(n.flags&131072)}else Un=!1,Lt&&e.flags&1048576&&H_(e,lc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Uu(n,e),n=e.pendingProps;var r=wo(e,xn.current);mo(e,t),r=Bp(null,e,i,n,r,t);var s=zp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Bn(i)?(s=!0,oc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Dp(e),r.updater=Gc,e.stateNode=r,r._reactInternals=e,ed(e,i,n,t),e=id(null,e,i,!0,s,t)):(e.tag=0,Lt&&s&&bp(e),Tn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Uu(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=E1(i),n=yi(i,n),r){case 0:e=nd(null,e,i,n,t);break e;case 1:e=B0(null,e,i,n,t);break e;case 11:e=O0(null,e,i,n,t);break e;case 14:e=k0(null,e,i,yi(i.type,n),t);break e}throw Error(Ee(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),nd(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),B0(n,e,i,r,t);case 3:e:{if(yx(e),n===null)throw Error(Ee(387));i=e.pendingProps,s=e.memoizedState,r=s.element,q_(n,e),hc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=bo(Error(Ee(423)),e),e=z0(n,e,i,t,r);break e}else if(i!==r){r=bo(Error(Ee(424)),e),e=z0(n,e,i,t,r);break e}else for(Kn=kr(e.stateNode.containerInfo.firstChild),Jn=e,Lt=!0,Si=null,t=X_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Eo(),i===r){e=hr(n,e,t);break e}Tn(n,e,i,t)}e=e.child}return e;case 5:return $_(e),n===null&&Jf(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Yf(i,r)?o=null:s!==null&&Yf(i,s)&&(e.flags|=32),xx(n,e),Tn(n,e,o,t),e.child;case 6:return n===null&&Jf(e),null;case 13:return Mx(n,e,t);case 4:return Up(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=To(e,null,i,t):Tn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),O0(n,e,i,r,t);case 7:return Tn(n,e,e.pendingProps,t),e.child;case 8:return Tn(n,e,e.pendingProps.children,t),e.child;case 12:return Tn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,bt(uc,i._currentValue),i._currentValue=o,s!==null)if(Ci(s.value,o)){if(s.children===r.children&&!kn.current){e=hr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=sr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Qf(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Ee(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Qf(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Tn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,mo(e,t),r=ui(r),i=i(r),e.flags|=1,Tn(n,e,i,t),e.child;case 14:return i=e.type,r=yi(i,e.pendingProps),r=yi(i.type,r),k0(n,e,i,r,t);case 15:return vx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),Uu(n,e),e.tag=1,Bn(i)?(n=!0,oc(e)):n=!1,mo(e,t),px(e,i,r),ed(e,i,r,t),id(null,e,i,!0,n,t);case 19:return Sx(n,e,t);case 22:return _x(n,e,t)}throw Error(Ee(156,e.tag))};function kx(n,e){return h_(n,e)}function w1(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ai(n,e,t,i){return new w1(n,e,t,i)}function Zp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function E1(n){if(typeof n=="function")return Zp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===mp)return 11;if(n===gp)return 14}return 2}function Gr(n,e){var t=n.alternate;return t===null?(t=ai(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function ku(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Zp(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Js:return cs(t.children,r,s,e);case pp:o=8,r|=8;break;case Ef:return n=ai(12,t,e,r|2),n.elementType=Ef,n.lanes=s,n;case Tf:return n=ai(13,t,e,r),n.elementType=Tf,n.lanes=s,n;case Af:return n=ai(19,t,e,r),n.elementType=Af,n.lanes=s,n;case $v:return Xc(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Yv:o=10;break e;case qv:o=9;break e;case mp:o=11;break e;case gp:o=14;break e;case Er:o=16,i=null;break e}throw Error(Ee(130,n==null?n:typeof n,""))}return e=ai(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function cs(n,e,t,i){return n=ai(7,n,i,e),n.lanes=t,n}function Xc(n,e,t,i){return n=ai(22,n,i,e),n.elementType=$v,n.lanes=t,n.stateNode={isHidden:!1},n}function bh(n,e,t){return n=ai(6,n,null,e),n.lanes=t,n}function Rh(n,e,t){return e=ai(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function T1(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=lh(0),this.expirationTimes=lh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=lh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Jp(n,e,t,i,r,s,o,a,l){return n=new T1(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ai(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Dp(s),n}function A1(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Zs,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Bx(n){if(!n)return Wr;n=n._reactInternals;e:{if(Es(n)!==n||n.tag!==1)throw Error(Ee(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Bn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Ee(171))}if(n.tag===1){var t=n.type;if(Bn(t))return B_(n,t,e)}return e}function zx(n,e,t,i,r,s,o,a,l){return n=Jp(t,i,!0,n,r,s,o,a,l),n.context=Bx(null),t=n.current,i=An(),r=Hr(t),s=sr(i,r),s.callback=e??null,Br(t,s,r),n.current.lanes=r,pl(n,r,i),zn(n,i),n}function Yc(n,e,t,i){var r=e.current,s=An(),o=Hr(r);return t=Bx(t),e.context===null?e.context=t:e.pendingContext=t,e=sr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Br(r,e,o),n!==null&&(Ri(n,r,o,s),Nu(n,r,o)),o}function xc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Z0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Qp(n,e){Z0(n,e),(n=n.alternate)&&Z0(n,e)}function b1(){return null}var Hx=typeof reportError=="function"?reportError:function(n){console.error(n)};function jp(n){this._internalRoot=n}qc.prototype.render=jp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Ee(409));Yc(n,e,null,null)};qc.prototype.unmount=jp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;xs(function(){Yc(null,n,null,null)}),e[ur]=null}};function qc(n){this._internalRoot=n}qc.prototype.unstable_scheduleHydration=function(n){if(n){var e=__();n={blockedOn:null,target:n,priority:e};for(var t=0;t<br.length&&e!==0&&e<br[t].priority;t++);br.splice(t,0,n),t===0&&y_(n)}};function em(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function $c(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function J0(){}function R1(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=xc(o);s.call(u)}}var o=zx(e,i,n,0,null,!1,!1,"",J0);return n._reactRootContainer=o,n[ur]=o.current,Xa(n.nodeType===8?n.parentNode:n),xs(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=xc(l);a.call(u)}}var l=Jp(n,0,!1,null,null,!1,!1,"",J0);return n._reactRootContainer=l,n[ur]=l.current,Xa(n.nodeType===8?n.parentNode:n),xs(function(){Yc(e,l,t,i)}),l}function Kc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=xc(o);a.call(l)}}Yc(e,o,n,r)}else o=R1(t,e,n,r,i);return xc(o)}g_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=ma(e.pendingLanes);t!==0&&(xp(e,t|1),zn(e,Gt()),!(dt&6)&&(Ro=Gt()+500,$r()))}break;case 13:xs(function(){var i=cr(n,1);if(i!==null){var r=An();Ri(i,n,1,r)}}),Qp(n,1)}};yp=function(n){if(n.tag===13){var e=cr(n,134217728);if(e!==null){var t=An();Ri(e,n,134217728,t)}Qp(n,134217728)}};v_=function(n){if(n.tag===13){var e=Hr(n),t=cr(n,e);if(t!==null){var i=An();Ri(t,n,e,i)}Qp(n,e)}};__=function(){return yt};x_=function(n,e){var t=yt;try{return yt=n,e()}finally{yt=t}};Ff=function(n,e,t){switch(e){case"input":if(Cf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Bc(i);if(!r)throw Error(Ee(90));Zv(i),Cf(i,r)}}}break;case"textarea":Qv(n,t);break;case"select":e=t.value,e!=null&&co(n,!!t.multiple,e,!1)}};s_=qp;o_=xs;var C1={usingClientEntryPoint:!1,Events:[gl,to,Bc,i_,r_,qp]},Zo={findFiberByHostInstance:os,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},P1={bundleType:Zo.bundleType,version:Zo.version,rendererPackageName:Zo.rendererPackageName,rendererConfig:Zo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:fr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=u_(n),n===null?null:n.stateNode},findFiberByHostInstance:Zo.findFiberByHostInstance||b1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Bl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Bl.isDisabled&&Bl.supportsFiber)try{Uc=Bl.inject(P1),Bi=Bl}catch{}}ei.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=C1;ei.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!em(e))throw Error(Ee(200));return A1(n,e,null,t)};ei.createRoot=function(n,e){if(!em(n))throw Error(Ee(299));var t=!1,i="",r=Hx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Jp(n,1,!1,null,null,t,!1,i,r),n[ur]=e.current,Xa(n.nodeType===8?n.parentNode:n),new jp(e)};ei.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Ee(188)):(n=Object.keys(n).join(","),Error(Ee(268,n)));return n=u_(e),n=n===null?null:n.stateNode,n};ei.flushSync=function(n){return xs(n)};ei.hydrate=function(n,e,t){if(!$c(e))throw Error(Ee(200));return Kc(null,n,e,!0,t)};ei.hydrateRoot=function(n,e,t){if(!em(n))throw Error(Ee(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=Hx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=zx(e,null,n,1,t??null,r,!1,s,o),n[ur]=e.current,Xa(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new qc(e)};ei.render=function(n,e,t){if(!$c(e))throw Error(Ee(200));return Kc(null,n,e,!1,t)};ei.unmountComponentAtNode=function(n){if(!$c(n))throw Error(Ee(40));return n._reactRootContainer?(xs(function(){Kc(null,null,n,!1,function(){n._reactRootContainer=null,n[ur]=null})}),!0):!1};ei.unstable_batchedUpdates=qp;ei.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!$c(t))throw Error(Ee(200));if(n==null||n._reactInternals===void 0)throw Error(Ee(38));return Kc(n,e,t,!1,i)};ei.version="18.3.1-next-f1338f8080-20240426";function Gx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Gx)}catch(n){console.error(n)}}Gx(),Gv.exports=ei;var L1=Gv.exports,Vx,Q0=L1;Vx=Q0.createRoot,Q0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const tm="187",N1=0,j0=1,I1=2,Bu=1,Wx=2,va=3,ys=0,bn=1,wi=2,hs=0,La=1,yc=2,eg=3,tg=4,D1=5,Ks=100,U1=101,F1=102,O1=103,k1=104,B1=200,z1=201,H1=202,G1=203,Xx=204,Yx=205,V1=206,W1=207,X1=208,Y1=209,q1=210,$1=211,K1=212,Z1=213,J1=214,md=0,gd=1,vd=2,el=3,_d=4,xd=5,yd=6,Md=7,Zc=0,Q1=1,j1=2,or=0,nm=1,im=2,rm=3,Jc=4,sm=5,om=6,am=7,qx=300,Co=301,tl=302,Ch=303,Ph=304,jn=1e3,rr=1001,Sd=1002,on=1003,ew=1004,zl=1005,Fn=1006,Lh=1007,Ir=1008,$n=1009,$x=1010,Kx=1011,nl=1012,lm=1013,Gi=1014,Ei=1015,Rn=1016,um=1017,cm=1018,Po=1020,Zx=35902,Jx=35899,Qx=1021,jx=1022,ki=1023,Xr=1026,Dr=1027,hm=1028,fm=1029,Ms=1030,dm=1031,pm=1033,zu=33776,Hu=33777,Gu=33778,Vu=33779,wd=35840,Ed=35841,Td=35842,Ad=35843,bd=36196,Rd=37492,Cd=37496,Pd=37488,Ld=37489,Mc=37490,Nd=37491,Id=37808,Dd=37809,Ud=37810,Fd=37811,Od=37812,kd=37813,Bd=37814,zd=37815,Hd=37816,Gd=37817,Vd=37818,Wd=37819,Xd=37820,Yd=37821,qd=36492,$d=36494,Kd=36495,Zd=36283,Jd=36284,Sc=36285,Qd=36286,tw=3200,Lo=0,nw=1,Cr="",Yn="srgb",wc="srgb-linear",Ec="linear",vt="srgb",Nh=7680,iw=519,rw=512,sw=513,ow=514,ey=515,aw=516,lw=517,ty=518,ny=519,iy=35044,ng="300 es",Ti=2e3,il=2001;function uw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Tc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cw(){const n=Tc("canvas");return n.style.display="block",n}const ig={};function Ac(...n){const e="THREE."+n.shift();console.log(e,...n)}function ry(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=ry(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ft(...n){n=ry(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Wu(...n){const e=n.join(" ");e in ig||(ig[e]=!0,Je(...n))}function hw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const fw={[md]:md,[vd]:yd,[_d]:_d,[el]:xd,[gd]:gd,[yd]:vd,[Md]:Md,[xd]:el};class Ts{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let rg=1234567;const Na=Math.PI/180,rl=180/Math.PI;function dr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function mm(n,e){return(n%e+e)%e}function dw(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function pw(n,e,t){return n!==e?(t-n)/(e-n):0}function Ia(n,e,t){return(1-t)*n+t*e}function mw(n,e,t,i){return Ia(n,e,1-Math.exp(-t*i))}function gw(n,e=1){return e-Math.abs(mm(n,e*2)-e)}function vw(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function _w(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function xw(n,e){return n+Math.floor(Math.random()*(e-n+1))}function yw(n,e){return n+Math.random()*(e-n)}function Mw(n){return n*(.5-Math.random())}function Sw(n){n!==void 0&&(rg=n);let e=rg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ww(n){return n*Na}function Ew(n){return n*rl}function Tw(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Aw(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function sy(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bw(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),u=s((e+i)/2),c=o((e+i)/2),d=s((e-i)/2),h=o((e-i)/2),f=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*c,l*d,l*h,a*u);break;case"YZY":n.set(l*h,a*c,l*d,a*u);break;case"ZXZ":n.set(l*d,l*h,a*c,a*u);break;case"XZX":n.set(a*c,l*g,l*f,a*u);break;case"YXY":n.set(l*f,a*c,l*g,a*u);break;case"ZYZ":n.set(l*g,l*f,a*c,a*u);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Qc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gm(n,e){if(e.constructor===Float32Array)return n;const t=Qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function vm(n,e){if(e.constructor===Float32Array)return n;const t=Qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Xu={DEG2RAD:Na,RAD2DEG:rl,generateUUID:dr,clamp:rt,euclideanModulo:mm,mapLinear:dw,inverseLerp:pw,lerp:Ia,damp:mw,pingpong:gw,smoothstep:vw,smootherstep:_w,randInt:xw,randFloat:yw,randFloatSpread:Mw,seededRandom:Sw,degToRad:ww,radToDeg:Ew,isPowerOfTwo:Tw,ceilPowerOfTwo:Aw,floorPowerOfTwo:sy,setQuaternionFromProperEuler:bw,normalize:vm,denormalize:gm},Im=class Im{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Im.prototype.isVector2=!0;let me=Im;class Bo{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],d=i[r+3],h=s[o+0],f=s[o+1],g=s[o+2],S=s[o+3];if(d!==S||l!==h||u!==f||c!==g){let _=l*h+u*f+c*g+d*S;_<0&&(h=-h,f=-f,g=-g,S=-S,_=-_);let p=1-a;if(_<.9995){const m=Math.acos(_),y=Math.sin(m);p=Math.sin(p*m)/y,a=Math.sin(a*m)/y,l=l*p+h*a,u=u*p+f*a,c=c*p+g*a,d=d*p+S*a}else{l=l*p+h*a,u=u*p+f*a,c=c*p+g*a,d=d*p+S*a;const m=1/Math.sqrt(l*l+u*u+c*c+d*d);l*=m,u*=m,c*=m,d*=m}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],d=s[o],h=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+c*d+l*f-u*h,e[t+1]=l*g+c*h+u*d-a*f,e[t+2]=u*g+c*f+a*h-l*d,e[t+3]=c*g-a*d-l*h-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),d=a(s/2),h=l(i/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=h*c*d+u*f*g,this._y=u*f*d-h*c*g,this._z=u*c*g+h*f*d,this._w=u*c*d-h*f*g;break;case"YXZ":this._x=h*c*d+u*f*g,this._y=u*f*d-h*c*g,this._z=u*c*g-h*f*d,this._w=u*c*d+h*f*g;break;case"ZXY":this._x=h*c*d-u*f*g,this._y=u*f*d+h*c*g,this._z=u*c*g+h*f*d,this._w=u*c*d-h*f*g;break;case"ZYX":this._x=h*c*d-u*f*g,this._y=u*f*d+h*c*g,this._z=u*c*g-h*f*d,this._w=u*c*d+h*f*g;break;case"YZX":this._x=h*c*d+u*f*g,this._y=u*f*d+h*c*g,this._z=u*c*g-h*f*d,this._w=u*c*d-h*f*g;break;case"XZY":this._x=h*c*d-u*f*g,this._y=u*f*d-h*c*g,this._z=u*c*g+h*f*d,this._w=u*c*d+h*f*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],d=t[10],h=i+a+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(c-l)*f,this._y=(s-u)*f,this._z=(o-r)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(c-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+u)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(s-u)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(o-r)/f,this._x=(s+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Dm=class Dm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*u+o*d-a*c,this.y=i+l*c+a*u-s*d,this.z=r+l*d+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ih.copy(this).projectOnVector(e),this.sub(Ih)}reflect(e){return this.sub(Ih.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dm.prototype.isVector3=!0;let D=Dm;const Ih=new D,sg=new Bo,Um=class Um{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],d=i[7],h=i[2],f=i[5],g=i[8],S=r[0],_=r[3],p=r[6],m=r[1],y=r[4],x=r[7],T=r[2],A=r[5],v=r[8];return s[0]=o*S+a*m+l*T,s[3]=o*_+a*y+l*A,s[6]=o*p+a*x+l*v,s[1]=u*S+c*m+d*T,s[4]=u*_+c*y+d*A,s[7]=u*p+c*x+d*v,s[2]=h*S+f*m+g*T,s[5]=h*_+f*y+g*A,s[8]=h*p+f*x+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],d=c*o-a*u,h=a*l-c*s,f=u*s-o*l,g=t*d+i*h+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/g;return e[0]=d*S,e[1]=(r*u-c*i)*S,e[2]=(a*i-r*o)*S,e[3]=h*S,e[4]=(c*t-r*l)*S,e[5]=(r*s-a*t)*S,e[6]=f*S,e[7]=(i*l-u*t)*S,e[8]=(o*t-i*s)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return Wu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dh.makeScale(e,t)),this}rotate(e){return Wu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dh.makeRotation(-e)),this}translate(e,t){return Wu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Um.prototype.isMatrix3=!0;let je=Um;const Dh=new je,og=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ag=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rw(){const n={enabled:!0,workingColorSpace:wc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===vt&&(r.r=ar(r.r),r.g=ar(r.g),r.b=ar(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(r.r=vo(r.r),r.g=vo(r.g),r.b=vo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Cr?Ec:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wc]:{primaries:e,whitePoint:i,transfer:Ec,toXYZ:og,fromXYZ:ag,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:og,fromXYZ:ag,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),n}const lt=Rw();function ar(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Rs;class Cw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Rs===void 0&&(Rs=Tc("canvas")),Rs.width=e.width,Rs.height=e.height;const r=Rs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Rs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Tc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ar(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ar(t[i]/255)*255):t[i]=ar(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Pw=0;class _m{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pw++}),this.uuid=dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Uh(r[o].image)):s.push(Uh(r[o]))}else s=Uh(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Uh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let Lw=0;const Fh=new D;class _n extends Ts{constructor(e=_n.DEFAULT_IMAGE,t=_n.DEFAULT_MAPPING,i=rr,r=rr,s=Fn,o=Ir,a=ki,l=$n,u=_n.DEFAULT_ANISOTROPY,c=Cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lw++}),this.uuid=dr(),this.name="",this.source=new _m(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fh).x}get height(){return this.source.getSize(Fh).y}get depth(){return this.source.getSize(Fh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jn:e.x=e.x-Math.floor(e.x);break;case rr:e.x=e.x<0?0:1;break;case Sd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jn:e.y=e.y-Math.floor(e.y);break;case rr:e.y=e.y<0?0:1;break;case Sd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=qx;_n.DEFAULT_ANISOTROPY=1;const Fm=class Fm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],d=l[8],h=l[1],f=l[5],g=l[9],S=l[2],_=l[6],p=l[10];if(Math.abs(c-h)<.01&&Math.abs(d-S)<.01&&Math.abs(g-_)<.01){if(Math.abs(c+h)<.1&&Math.abs(d+S)<.1&&Math.abs(g+_)<.1&&Math.abs(u+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(u+1)/2,x=(f+1)/2,T=(p+1)/2,A=(c+h)/4,v=(d+S)/4,M=(g+_)/4;return y>x&&y>T?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=A/i,s=v/i):x>T?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=A/r,s=M/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=v/s,r=M/s),this.set(i,r,s,t),this}let m=Math.sqrt((_-g)*(_-g)+(d-S)*(d-S)+(h-c)*(h-c));return Math.abs(m)<.001&&(m=1),this.x=(_-g)/m,this.y=(d-S)/m,this.z=(h-c)/m,this.w=Math.acos((u+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fm.prototype.isVector4=!0;let Ut=Fm;class Nw extends Ts{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new _n({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new _m(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cn extends Nw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class oy extends _n{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Iw extends _n{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ic=class Ic{constructor(e,t,i,r,s,o,a,l,u,c,d,h,f,g,S,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,d,h,f,g,S,_)}set(e,t,i,r,s,o,a,l,u,c,d,h,f,g,S,_){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=u,p[6]=c,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=S,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ic().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Cs.setFromMatrixColumn(e,0).length(),s=1/Cs.setFromMatrixColumn(e,1).length(),o=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=o*c,f=o*d,g=a*c,S=a*d;t[0]=l*c,t[4]=-l*d,t[8]=u,t[1]=f+g*u,t[5]=h-S*u,t[9]=-a*l,t[2]=S-h*u,t[6]=g+f*u,t[10]=o*l}else if(e.order==="YXZ"){const h=l*c,f=l*d,g=u*c,S=u*d;t[0]=h+S*a,t[4]=g*a-f,t[8]=o*u,t[1]=o*d,t[5]=o*c,t[9]=-a,t[2]=f*a-g,t[6]=S+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*c,f=l*d,g=u*c,S=u*d;t[0]=h-S*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*c,t[9]=S-h*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*c,f=o*d,g=a*c,S=a*d;t[0]=l*c,t[4]=g*u-f,t[8]=h*u+S,t[1]=l*d,t[5]=S*u+h,t[9]=f*u-g,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,f=o*u,g=a*l,S=a*u;t[0]=l*c,t[4]=S-h*d,t[8]=g*d+f,t[1]=d,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=f*d+g,t[10]=h-S*d}else if(e.order==="XZY"){const h=o*l,f=o*u,g=a*l,S=a*u;t[0]=l*c,t[4]=-d,t[8]=u*c,t[1]=h*d+S,t[5]=o*c,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*c,t[10]=S*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dw,e,Uw)}lookAt(e,t,i){const r=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),_r.crossVectors(i,Vn),_r.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),_r.crossVectors(i,Vn)),_r.normalize(),Hl.crossVectors(Vn,_r),r[0]=_r.x,r[4]=Hl.x,r[8]=Vn.x,r[1]=_r.y,r[5]=Hl.y,r[9]=Vn.y,r[2]=_r.z,r[6]=Hl.z,r[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],d=i[5],h=i[9],f=i[13],g=i[2],S=i[6],_=i[10],p=i[14],m=i[3],y=i[7],x=i[11],T=i[15],A=r[0],v=r[4],M=r[8],C=r[12],E=r[1],P=r[5],I=r[9],k=r[13],L=r[2],z=r[6],$=r[10],H=r[14],W=r[3],B=r[7],X=r[11],j=r[15];return s[0]=o*A+a*E+l*L+u*W,s[4]=o*v+a*P+l*z+u*B,s[8]=o*M+a*I+l*$+u*X,s[12]=o*C+a*k+l*H+u*j,s[1]=c*A+d*E+h*L+f*W,s[5]=c*v+d*P+h*z+f*B,s[9]=c*M+d*I+h*$+f*X,s[13]=c*C+d*k+h*H+f*j,s[2]=g*A+S*E+_*L+p*W,s[6]=g*v+S*P+_*z+p*B,s[10]=g*M+S*I+_*$+p*X,s[14]=g*C+S*k+_*H+p*j,s[3]=m*A+y*E+x*L+T*W,s[7]=m*v+y*P+x*z+T*B,s[11]=m*M+y*I+x*$+T*X,s[15]=m*C+y*k+x*H+T*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],d=e[6],h=e[10],f=e[14],g=e[3],S=e[7],_=e[11],p=e[15],m=l*f-u*h,y=a*f-u*d,x=a*h-l*d,T=o*f-u*c,A=o*h-l*c,v=o*d-a*c;return t*(S*m-_*y+p*x)-i*(g*m-_*T+p*A)+r*(g*y-S*T+p*v)-s*(g*x-S*A+_*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],d=e[9],h=e[10],f=e[11],g=e[12],S=e[13],_=e[14],p=e[15],m=t*a-i*o,y=t*l-r*o,x=t*u-s*o,T=i*l-r*a,A=i*u-s*a,v=r*u-s*l,M=c*S-d*g,C=c*_-h*g,E=c*p-f*g,P=d*_-h*S,I=d*p-f*S,k=h*p-f*_,L=m*k-y*I+x*P+T*E-A*C+v*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/L;return e[0]=(a*k-l*I+u*P)*z,e[1]=(r*I-i*k-s*P)*z,e[2]=(S*v-_*A+p*T)*z,e[3]=(h*A-d*v-f*T)*z,e[4]=(l*E-o*k-u*C)*z,e[5]=(t*k-r*E+s*C)*z,e[6]=(_*x-g*v-p*y)*z,e[7]=(c*v-h*x+f*y)*z,e[8]=(o*I-a*E+u*M)*z,e[9]=(i*E-t*I-s*M)*z,e[10]=(g*A-S*x+p*m)*z,e[11]=(d*x-c*A-f*m)*z,e[12]=(a*C-o*P-l*M)*z,e[13]=(t*P-i*C+r*M)*z,e[14]=(S*y-g*T-_*m)*z,e[15]=(c*T-d*y+h*m)*z,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,d=a+a,h=s*u,f=s*c,g=s*d,S=o*c,_=o*d,p=a*d,m=l*u,y=l*c,x=l*d,T=i.x,A=i.y,v=i.z;return r[0]=(1-(S+p))*T,r[1]=(f+x)*T,r[2]=(g-y)*T,r[3]=0,r[4]=(f-x)*A,r[5]=(1-(h+p))*A,r[6]=(_+m)*A,r[7]=0,r[8]=(g+y)*v,r[9]=(_-m)*v,r[10]=(1-(h+S))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Cs.set(r[0],r[1],r[2]).length();const a=Cs.set(r[4],r[5],r[6]).length(),l=Cs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),mi.copy(this);const u=1/o,c=1/a,d=1/l;return mi.elements[0]*=u,mi.elements[1]*=u,mi.elements[2]*=u,mi.elements[4]*=c,mi.elements[5]*=c,mi.elements[6]*=c,mi.elements[8]*=d,mi.elements[9]*=d,mi.elements[10]*=d,t.setFromRotationMatrix(mi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Ti,l=!1){const u=this.elements,c=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r);let g,S;if(l)g=s/(o-s),S=o*s/(o-s);else if(a===Ti)g=-(o+s)/(o-s),S=-2*o*s/(o-s);else if(a===il)g=-o/(o-s),S=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=S,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ti,l=!1){const u=this.elements,c=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),f=-(i+r)/(i-r);let g,S;if(l)g=1/(o-s),S=o/(o-s);else if(a===Ti)g=-2/(o-s),S=-(o+s)/(o-s);else if(a===il)g=-1/(o-s),S=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=d,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=g,u[14]=S,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ic.prototype.isMatrix4=!0;let St=Ic;const Cs=new D,mi=new St,Dw=new D(0,0,0),Uw=new D(1,1,1),_r=new D,Hl=new D,Vn=new D,lg=new St,ug=new Bo;class Vi{constructor(e=0,t=0,i=0,r=Vi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ug.setFromEuler(this),this.setFromQuaternion(ug,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vi.DEFAULT_ORDER="XYZ";class ay{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Fw=0;const cg=new D,Ps=new Bo,qi=new St,Gl=new D,Jo=new D,Ow=new D,kw=new Bo,hg=new D(1,0,0),fg=new D(0,1,0),dg=new D(0,0,1),pg={type:"added"},Bw={type:"removed"},Ls={type:"childadded",child:null},Oh={type:"childremoved",child:null};class kt extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fw++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new D,t=new Vi,i=new Bo,r=new D(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new je}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ay,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(hg,e)}rotateY(e){return this.rotateOnAxis(fg,e)}rotateZ(e){return this.rotateOnAxis(dg,e)}translateOnAxis(e,t){return cg.copy(e).applyQuaternion(this.quaternion),this.position.add(cg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hg,e)}translateY(e){return this.translateOnAxis(fg,e)}translateZ(e){return this.translateOnAxis(dg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Gl.copy(e):Gl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Jo,Gl,this.up):qi.lookAt(Gl,Jo,this.up),this.quaternion.setFromRotationMatrix(qi),r&&(qi.extractRotation(r.matrixWorld),Ps.setFromRotationMatrix(qi),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pg),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bw),Oh.child=e,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pg),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,e,Ow),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,kw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const d=l[u];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}kt.DEFAULT_UP=new D(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Mt extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zw={type:"move"};class kh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const S of e.hand.values()){const _=t.getJointPose(S,i),p=this._getHandJoint(u,S);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}const c=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=c.position.distanceTo(d.position),f=.02,g=.005;u.inputState.pinching&&h>f+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=f-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Mt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ly={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},Vl={h:0,s:0,l:0};function Bh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class $e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=lt.workingColorSpace){if(e=mm(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Bh(o,s,e+1/3),this.g=Bh(o,s,e),this.b=Bh(o,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,t=Yn){function i(s){s!==void 0&&parseFloat(s)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yn){const i=ly[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=vo(e.r),this.g=vo(e.g),this.b=vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yn){return lt.workingToColorSpace(gn.copy(this),e),Math.round(rt(gn.r*255,0,255))*65536+Math.round(rt(gn.g*255,0,255))*256+Math.round(rt(gn.b*255,0,255))}getHexString(e=Yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(gn.copy(this),t);const i=gn.r,r=gn.g,s=gn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const d=o-a;switch(u=c<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Yn){lt.workingToColorSpace(gn.copy(this),e);const t=gn.r,i=gn.g,r=gn.b;return e!==Yn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(xr),this.setHSL(xr.h+e,xr.s+t,xr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xr),e.getHSL(Vl);const i=Ia(xr.h,Vl.h,t),r=Ia(xr.s,Vl.s,t),s=Ia(xr.l,Vl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new $e;$e.NAMES=ly;class xm{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=i}clone(){return new xm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ym extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const gi=new D,$i=new D,zh=new D,Ki=new D,Ns=new D,Is=new D,mg=new D,Hh=new D,Gh=new D,Vh=new D,Wh=new Ut,Xh=new Ut,Yh=new Ut;class oi{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),gi.subVectors(e,t),r.cross(gi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){gi.subVectors(r,t),$i.subVectors(i,t),zh.subVectors(e,t);const o=gi.dot(gi),a=gi.dot($i),l=gi.dot(zh),u=$i.dot($i),c=$i.dot(zh),d=o*u-a*a;if(d===0)return s.set(0,0,0),null;const h=1/d,f=(u*l-a*c)*h,g=(o*c-a*l)*h;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Wh.setScalar(0),Xh.setScalar(0),Yh.setScalar(0),Wh.fromBufferAttribute(e,t),Xh.fromBufferAttribute(e,i),Yh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Wh,s.x),o.addScaledVector(Xh,s.y),o.addScaledVector(Yh,s.z),o}static isFrontFacing(e,t,i,r){return gi.subVectors(i,t),$i.subVectors(e,t),gi.cross($i).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),gi.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return oi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return oi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return oi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return oi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return oi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ns.subVectors(r,i),Is.subVectors(s,i),Hh.subVectors(e,i);const l=Ns.dot(Hh),u=Is.dot(Hh);if(l<=0&&u<=0)return t.copy(i);Gh.subVectors(e,r);const c=Ns.dot(Gh),d=Is.dot(Gh);if(c>=0&&d<=c)return t.copy(r);const h=l*d-c*u;if(h<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(Ns,o);Vh.subVectors(e,s);const f=Ns.dot(Vh),g=Is.dot(Vh);if(g>=0&&f<=g)return t.copy(s);const S=f*u-l*g;if(S<=0&&u>=0&&g<=0)return a=u/(u-g),t.copy(i).addScaledVector(Is,a);const _=c*g-f*d;if(_<=0&&d-c>=0&&f-g>=0)return mg.subVectors(s,r),a=(d-c)/(d-c+(f-g)),t.copy(r).addScaledVector(mg,a);const p=1/(_+S+h);return o=S*p,a=h*p,t.copy(i).addScaledVector(Ns,o).addScaledVector(Is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Kr{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(s,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wl.copy(i.boundingBox)),Wl.applyMatrix4(e.matrixWorld),this.union(Wl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qo),Xl.subVectors(this.max,Qo),Ds.subVectors(e.a,Qo),Us.subVectors(e.b,Qo),Fs.subVectors(e.c,Qo),yr.subVectors(Us,Ds),Mr.subVectors(Fs,Us),Qr.subVectors(Ds,Fs);let t=[0,-yr.z,yr.y,0,-Mr.z,Mr.y,0,-Qr.z,Qr.y,yr.z,0,-yr.x,Mr.z,0,-Mr.x,Qr.z,0,-Qr.x,-yr.y,yr.x,0,-Mr.y,Mr.x,0,-Qr.y,Qr.x,0];return!qh(t,Ds,Us,Fs,Xl)||(t=[1,0,0,0,1,0,0,0,1],!qh(t,Ds,Us,Fs,Xl))?!1:(Yl.crossVectors(yr,Mr),t=[Yl.x,Yl.y,Yl.z],qh(t,Ds,Us,Fs,Xl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zi=[new D,new D,new D,new D,new D,new D,new D,new D],vi=new D,Wl=new Kr,Ds=new D,Us=new D,Fs=new D,yr=new D,Mr=new D,Qr=new D,Qo=new D,Xl=new D,Yl=new D,jr=new D;function qh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){jr.fromArray(n,s);const a=r.x*Math.abs(jr.x)+r.y*Math.abs(jr.y)+r.z*Math.abs(jr.z),l=e.dot(jr),u=t.dot(jr),c=i.dot(jr);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const Yt=new D,ql=new me;let Hw=0;class Hi extends Ts{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=iy,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=e!==void 0?Qc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ql.fromBufferAttribute(this,t),ql.applyMatrix3(e),this.setXY(t,ql.x,ql.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gm(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):vm(e,this.array)}}class uy extends Hi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class cy extends Hi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class gt extends Hi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Gw=new Kr,jo=new D,$h=new D;class _l{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Gw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jo.subVectors(e,this.center);const t=jo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(jo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($h.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jo.copy(e.center).add($h)),this.expandByPoint(jo.copy(e.center).sub($h))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Vw=0;const ii=new St,Kh=new kt,Os=new D,Wn=new Kr,ea=new Kr,jt=new D;class un extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vw++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uw(e)?cy:uy)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return Kh.lookAt(e),Kh.updateMatrix(),this.applyMatrix4(Kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Wn.setFromBufferAttribute(s),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _l);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ea.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(Wn.min,ea.min),Wn.expandByPoint(jt),jt.addVectors(Wn.max,ea.max),Wn.expandByPoint(jt)):(Wn.expandByPoint(ea.min),Wn.expandByPoint(ea.max))}Wn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)jt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(jt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)jt.fromBufferAttribute(a,u),l&&(Os.fromBufferAttribute(e,u),jt.add(Os)),r=Math.max(r,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Hi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new D,l[C]=new D;const c=new D,d=new D,h=new D,f=new me,g=new me,S=new me,_=new D,p=new D;function m(C,E,P){u[C]=u[E]=u[P]=1,c.fromBufferAttribute(i,C),d.fromBufferAttribute(i,E),h.fromBufferAttribute(i,P),f.fromBufferAttribute(s,C),g.fromBufferAttribute(s,E),S.fromBufferAttribute(s,P),d.sub(c),h.sub(c),g.sub(f),S.sub(f);const I=1/(g.x*S.y-S.x*g.y);isFinite(I)&&(_.copy(d).multiplyScalar(S.y).addScaledVector(h,-g.y).multiplyScalar(I),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-S.x).multiplyScalar(I),a[C].add(_),a[E].add(_),a[P].add(_),l[C].add(p),l[E].add(p),l[P].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,E=y.length;C<E;++C){const P=y[C],I=P.start,k=P.count;for(let L=I,z=I+k;L<z;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const x=new D,T=new D,A=new D,v=new D;function M(C){A.fromBufferAttribute(r,C),v.copy(A);const E=a[C];x.copy(E),x.sub(A.multiplyScalar(A.dot(E))).normalize(),T.crossVectors(v,E);const I=T.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,I)}for(let C=0,E=i.count;C<E;++C)u[C]&&M(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Hi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);const r=new D,s=new D,o=new D,a=new D,l=new D,u=new D,c=new D,d=new D;if(e)for(let h=0,f=e.count;h<f;h+=3){const g=e.getX(h+0),S=e.getX(h+1),_=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,S),o.fromBufferAttribute(t,_),c.subVectors(o,s),d.subVectors(r,s),c.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,S),u.fromBufferAttribute(i,_),a.add(c),l.add(c),u.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(_,u.x,u.y,u.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),c.subVectors(o,s),d.subVectors(r,s),c.cross(d),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,d=a.normalized,h=new u.constructor(l.length*c);let f=0,g=0;for(let S=0,_=l.length;S<_;S++){a.isInterleavedBufferAttribute?f=l[S]*a.data.stride+a.offset:f=l[S]*c;for(let p=0;p<c;p++)h[g++]=u[f++]}return new Hi(h,c,d)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new un,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,d=u.length;c<d;c++){const h=u[c],f=e(h,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let d=0,h=u.length;d<h;d++){const f=u[d];c.push(f.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],d=s[u];for(let h=0,f=d.length;h<f;h++)c.push(d[h].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ww{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=iy,this.updateRanges=[],this.version=0,this.uuid=dr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=gg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=gg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function gg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=dr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Sn=new D;class bc{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Qc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ac("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Hi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new bc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ac("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gm(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):vm(e,this.data.array)}}const Zh=new D,Xw=new D,Yw=new je;class Ar{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Zh.subVectors(i,t).cross(Xw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Zh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Yw.getNormalMatrix(e),r=this.coplanarPoint(Zh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let qw=0;class pr extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qw++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=La,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xx,this.blendDst=Yx,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=el,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nh,this.stencilZFail=Nh,this.stencilZPass=Nh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ar().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class hy extends pr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ks;const ta=new D,Bs=new D,zs=new D,Hs=new me,na=new me,fy=new St,$l=new D,ia=new D,Kl=new D,vg=new me,Jh=new me,_g=new me;class $w extends kt{constructor(e=new hy){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new un;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ww(t,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new bc(i,3,0,!1)),ks.setAttribute("uv",new bc(i,2,3,!1))}this.geometry=ks,this.material=e,this.center=new me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),fy.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-zs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Zl($l.set(-.5,-.5,0),zs,o,Bs,r,s),Zl(ia.set(.5,-.5,0),zs,o,Bs,r,s),Zl(Kl.set(.5,.5,0),zs,o,Bs,r,s),vg.set(0,0),Jh.set(1,0),_g.set(1,1);let a=e.ray.intersectTriangle($l,ia,Kl,!1,ta);if(a===null&&(Zl(ia.set(-.5,.5,0),zs,o,Bs,r,s),Jh.set(0,1),a=e.ray.intersectTriangle($l,Kl,ia,!1,ta),a===null))return;const l=e.ray.origin.distanceTo(ta);l<e.near||l>e.far||t.push({distance:l,point:ta.clone(),uv:oi.getInterpolation(ta,$l,ia,Kl,vg,Jh,_g,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Zl(n,e,t,i,r,s){Hs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(na.x=s*Hs.x-r*Hs.y,na.y=r*Hs.x+s*Hs.y):na.copy(Hs),n.copy(e),n.x+=na.x,n.y+=na.y,n.applyMatrix4(fy)}const Ji=new D,Qh=new D,Jl=new D,Ql=new D;class Kw{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Qh.copy(e).add(t).multiplyScalar(.5),Jl.copy(t).sub(e).normalize(),Ql.copy(this.origin).sub(Qh);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Jl),a=Ql.dot(this.direction),l=-Ql.dot(Jl),u=Ql.lengthSq(),c=Math.abs(1-o*o);let d,h,f,g;if(c>0)if(d=o*l-a,h=o*a-l,g=s*c,d>=0)if(h>=-g)if(h<=g){const S=1/c;d*=S,h*=S,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+u}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+u;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+u;else h<=-g?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+u):h<=g?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+u):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+u);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Qh).addScaledVector(Jl,h),f}intersectSphere(e,t){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);const i=Ji.dot(this.direction),r=Ji.dot(Ji)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),c>=0?(s=(e.min.y-h.y)*c,o=(e.max.y-h.y)*c):(s=(e.max.y-h.y)*c,o=(e.min.y-h.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,g=t.x-o.x,S=t.y-o.y,_=t.z-o.z,p=i.x-o.x,m=i.y-o.y,y=i.z-o.z,x=Math.abs(l),T=Math.abs(u),A=Math.abs(c);let v,M,C,E,P,I,k,L,z,$,H,W;if(x>=T&&x>=A?(C=l,I=d,z=g,W=p,l>=0?(v=u,M=c,E=h,P=f,k=S,L=_,$=m,H=y):(v=c,M=u,E=f,P=h,k=_,L=S,$=y,H=m)):T>=A?(C=u,I=h,z=S,W=m,u>=0?(v=c,M=l,E=f,P=d,k=_,L=g,$=y,H=p):(v=l,M=c,E=d,P=f,k=g,L=_,$=p,H=y)):(C=c,I=f,z=_,W=y,c>=0?(v=l,M=u,E=d,P=h,k=g,L=S,$=p,H=m):(v=u,M=l,E=h,P=d,k=S,L=g,$=m,H=p)),C===0)return null;const B=v/C,X=M/C,j=1/C,_e=E-B*I,ke=P-X*I,J=k-B*z,Q=L-X*z,se=$-B*W,ce=H-X*W,he=se*Q-ce*J,ve=_e*ce-ke*se,Ke=J*ke-Q*_e;if(r){if(he<0||ve<0||Ke<0)return null}else if((he<0||ve<0||Ke<0)&&(he>0||ve>0||Ke>0))return null;const Be=he+ve+Ke;if(Be===0)return null;const Ye=j*(he*I+ve*z+Ke*W);return(Be>0?Ye<0:Ye>0)?null:this.at(Ye/Be,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class sl extends pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xg=new St,es=new Kw,jl=new _l,yg=new D,eu=new D,tu=new D,nu=new D,jh=new D,iu=new D,Mg=new D,ru=new D;class ut extends kt{constructor(e=new un,t=new sl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){iu.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],d=s[l];c!==0&&(jh.fromBufferAttribute(d,e),o?iu.addScaledVector(jh,c):iu.addScaledVector(jh.sub(t),c))}t.add(iu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jl.copy(i.boundingSphere),jl.applyMatrix4(s),es.copy(e.ray).recast(e.near),!(jl.containsPoint(es.origin)===!1&&(es.intersectSphere(jl,yg)===null||es.origin.distanceToSquared(yg)>(e.far-e.near)**2))&&(xg.copy(s).invert(),es.copy(e.ray).applyMatrix4(xg),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,S=h.length;g<S;g++){const _=h[g],p=o[_.materialIndex],m=Math.max(_.start,f.start),y=Math.min(a.count,Math.min(_.start+_.count,f.start+f.count));for(let x=m,T=y;x<T;x+=3){const A=a.getX(x),v=a.getX(x+1),M=a.getX(x+2);r=su(this,p,e,i,u,c,d,A,v,M),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),S=Math.min(a.count,f.start+f.count);for(let _=g,p=S;_<p;_+=3){const m=a.getX(_),y=a.getX(_+1),x=a.getX(_+2);r=su(this,o,e,i,u,c,d,m,y,x),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,S=h.length;g<S;g++){const _=h[g],p=o[_.materialIndex],m=Math.max(_.start,f.start),y=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let x=m,T=y;x<T;x+=3){const A=x,v=x+1,M=x+2;r=su(this,p,e,i,u,c,d,A,v,M),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let _=g,p=S;_<p;_+=3){const m=_,y=_+1,x=_+2;r=su(this,o,e,i,u,c,d,m,y,x),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function Zw(n,e,t,i,r,s,o,a){let l;if(e.side===bn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ys,a),l===null)return null;ru.copy(a),ru.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(ru);return u<t.near||u>t.far?null:{distance:u,point:ru.clone(),object:n}}function su(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,eu),n.getVertexPosition(l,tu),n.getVertexPosition(u,nu);const c=Zw(n,e,t,i,eu,tu,nu,Mg);if(c){const d=new D;oi.getBarycoord(Mg,eu,tu,nu,d),r&&(c.uv=oi.getInterpolatedAttribute(r,a,l,u,d,new me)),s&&(c.uv1=oi.getInterpolatedAttribute(s,a,l,u,d,new me)),o&&(c.normal=oi.getInterpolatedAttribute(o,a,l,u,d,new D),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const h={a,b:l,c:u,normal:new D,materialIndex:0};oi.getNormal(eu,tu,nu,h.normal),c.face=h,c.barycoord=d}return c}class dy extends _n{constructor(e=null,t=1,i=1,r,s,o,a,l,u=on,c=on,d,h){super(null,o,a,l,u,c,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sg extends Hi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Gs=new St,wg=new St,ou=[],Eg=new Kr,Jw=new St,ra=new ut,sa=new _l;class xl extends ut{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Jw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gs),Eg.copy(e.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Eg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _l),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gs),sa.copy(e.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(i),e.ray.intersectsSphere(sa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Gs),wg.multiplyMatrices(i,Gs),ra.matrixWorld=wg,ra.raycast(e,ou);for(let o=0,a=ou.length;o<a;o++){const l=ou[o];l.instanceId=s,l.object=this,t.push(l)}ou.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Sg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new dy(new Float32Array(r*this.count),r,this.count,hm,Ei));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ts=new _l,Qw=new me(.5,.5),au=new D;class ol{constructor(e=new Ar,t=new Ar,i=new Ar,r=new Ar,s=new Ar,o=new Ar){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ti,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],d=s[5],h=s[6],f=s[7],g=s[8],S=s[9],_=s[10],p=s[11],m=s[12],y=s[13],x=s[14],T=s[15];if(r[0].setComponents(u-o,f-c,p-g,T-m).normalize(),r[1].setComponents(u+o,f+c,p+g,T+m).normalize(),r[2].setComponents(u+a,f+d,p+S,T+y).normalize(),r[3].setComponents(u-a,f-d,p-S,T-y).normalize(),i)r[4].setComponents(l,h,_,x).normalize(),r[5].setComponents(u-l,f-h,p-_,T-x).normalize();else if(r[4].setComponents(u-l,f-h,p-_,T-x).normalize(),t===Ti)r[5].setComponents(u+l,f+h,p+_,T+x).normalize();else if(t===il)r[5].setComponents(l,h,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);const t=Qw.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(au.x=r.normal.x>0?e.max.x:e.min.x,au.y=r.normal.y>0?e.max.y:e.min.y,au.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(au)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Tg=new St;class Mm{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Tg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new ol),i[r].setFromProjectionMatrix(Tg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ol),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Mm().copy(this)}}class py extends _n{constructor(e=[],t=Co,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class jw extends _n{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class No extends _n{constructor(e,t,i=Gi,r,s,o,a=on,l=on,u,c=Xr,d=1){if(c!==Xr&&c!==Dr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _m(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class my extends No{constructor(e,t=Gi,i=Co,r,s,o=on,a=on,l,u=Xr){const c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class gy extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class sn extends un{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],d=[];let h=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(d,2));function g(S,_,p,m,y,x,T,A,v,M,C){const E=x/v,P=T/M,I=x/2,k=T/2,L=A/2,z=v+1,$=M+1;let H=0,W=0;const B=new D;for(let X=0;X<$;X++){const j=X*P-k;for(let _e=0;_e<z;_e++){const ke=_e*E-I;B[S]=ke*m,B[_]=j*y,B[p]=L,u.push(B.x,B.y,B.z),B[S]=0,B[_]=0,B[p]=A>0?1:-1,c.push(B.x,B.y,B.z),d.push(_e/v),d.push(1-X/M),H+=1}}for(let X=0;X<M;X++)for(let j=0;j<v;j++){const _e=h+j+z*X,ke=h+j+z*(X+1),J=h+(j+1)+z*(X+1),Q=h+(j+1)+z*X;l.push(_e,ke,Q),l.push(ke,J,Q),W+=6}a.addGroup(f,W,C),f+=W,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class On extends un{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=t/2,d=Math.PI/2*e,h=t,f=2*d+h,g=i*2+s,S=r+1,_=new D,p=new D;for(let m=0;m<=g;m++){let y=0,x=0,T=0,A=0;if(m<=i){const C=m/i,E=C*Math.PI/2;x=-c-e*Math.cos(E),T=e*Math.sin(E),A=-e*Math.cos(E),y=C*d}else if(m<=i+s){const C=(m-i)/s;x=-c+C*t,T=e,A=0,y=d+C*h}else{const C=(m-i-s)/i,E=C*Math.PI/2;x=c+e*Math.sin(E),T=e*Math.cos(E),A=e*Math.sin(E),y=d+h+C*d}const v=Math.max(0,Math.min(1,y/f));let M=0;m===0?M=.5/r:m===g&&(M=-.5/r);for(let C=0;C<=r;C++){const E=C/r,P=E*Math.PI*2,I=Math.sin(P),k=Math.cos(P);p.x=-T*k,p.y=x,p.z=T*I,a.push(p.x,p.y,p.z),_.set(-T*k,A,T*I),_.normalize(),l.push(_.x,_.y,_.z),u.push(E+M,v)}if(m>0){const C=(m-1)*S;for(let E=0;E<r;E++){const P=C+E,I=C+E+1,k=m*S+E,L=m*S+E+1;o.push(P,I,k),o.push(I,L,k)}}}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new On(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Sm extends un{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new D,c=new me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const f=i+d/t*r;u.x=e*Math.cos(f),u.y=e*Math.sin(f),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[h]/e+1)/2,c.y=(o[h+1]/e+1)/2,l.push(c.x,c.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sm(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class At extends un{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],d=[],h=[],f=[];let g=0;const S=[],_=i/2;let p=0;m(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(f,2));function m(){const x=new D,T=new D;let A=0;const v=(t-e)/i;for(let M=0;M<=s;M++){const C=[],E=M/s,P=E*(t-e)+e;for(let I=0;I<=r;I++){const k=I/r,L=k*l+a,z=Math.sin(L),$=Math.cos(L);T.x=P*z,T.y=-E*i+_,T.z=P*$,d.push(T.x,T.y,T.z),x.set(z,v,$).normalize(),h.push(x.x,x.y,x.z),f.push(k,1-E),C.push(g++)}S.push(C)}for(let M=0;M<r;M++)for(let C=0;C<s;C++){const E=S[C][M],P=S[C+1][M],I=S[C+1][M+1],k=S[C][M+1];(e>0||C!==0)&&(c.push(E,P,k),A+=3),(t>0||C!==s-1)&&(c.push(P,I,k),A+=3)}u.addGroup(p,A,0),p+=A}function y(x){const T=g,A=new me,v=new D;let M=0;const C=x===!0?e:t,E=x===!0?1:-1;for(let I=1;I<=r;I++)d.push(0,_*E,0),h.push(0,E,0),f.push(.5,.5),g++;const P=g;for(let I=0;I<=r;I++){const L=I/r*l+a,z=Math.cos(L),$=Math.sin(L);v.x=C*$,v.y=_*E,v.z=C*z,d.push(v.x,v.y,v.z),h.push(0,E,0),A.x=z*.5+.5,A.y=$*.5*E+.5,f.push(A.x,A.y),g++}for(let I=0;I<r;I++){const k=T+I,L=P+I;x===!0?c.push(L,L+1,k):c.push(L+1,L,k),M+=3}u.addGroup(p,M,x===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class jc extends At{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new jc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],h=i[r+1]-c,f=(o-c)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new me:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new D,r=[],s=[],o=[],a=new D,l=new St;for(let f=0;f<=e;f++){const g=f/e;r[f]=this.getTangentAt(g,new D)}s[0]=new D,o[0]=new D;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),d<=u&&(u=d,i.set(0,1,0)),h<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(rt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(rt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class wm extends Wi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new me){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=u-this.aY;l=h*c-f*d+this.aX,u=h*d+f*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class eE extends wm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Em(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,d){let h=(o-s)/u-(a-s)/(u+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+d)+(l-a)/d;h*=c,f*=c,r(o,a,h,f)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Ag=new D,bg=new D,ef=new Em,tf=new Em,nf=new Em;class tE extends Wi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(bg.subVectors(r[0],r[1]).add(r[0]),u=bg);const d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(Ag.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Ag),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(d),f),S=Math.pow(d.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(c),f);S<1e-4&&(S=1),g<1e-4&&(g=S),_<1e-4&&(_=S),ef.initNonuniformCatmullRom(u.x,d.x,h.x,c.x,g,S,_),tf.initNonuniformCatmullRom(u.y,d.y,h.y,c.y,g,S,_),nf.initNonuniformCatmullRom(u.z,d.z,h.z,c.z,g,S,_)}else this.curveType==="catmullrom"&&(ef.initCatmullRom(u.x,d.x,h.x,c.x,this.tension),tf.initCatmullRom(u.y,d.y,h.y,c.y,this.tension),nf.initCatmullRom(u.z,d.z,h.z,c.z,this.tension));return i.set(ef.calc(l),tf.calc(l),nf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Rg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function nE(n,e){const t=1-n;return t*t*e}function iE(n,e){return 2*(1-n)*n*e}function rE(n,e){return n*n*e}function Da(n,e,t,i){return nE(n,e)+iE(n,t)+rE(n,i)}function sE(n,e){const t=1-n;return t*t*t*e}function oE(n,e){const t=1-n;return 3*t*t*n*e}function aE(n,e){return 3*(1-n)*n*n*e}function lE(n,e){return n*n*n*e}function Ua(n,e,t,i,r){return sE(n,e)+oE(n,t)+aE(n,i)+lE(n,r)}class vy extends Wi{constructor(e=new me,t=new me,i=new me,r=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new me){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ua(e,r.x,s.x,o.x,a.x),Ua(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class uE extends Wi{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ua(e,r.x,s.x,o.x,a.x),Ua(e,r.y,s.y,o.y,a.y),Ua(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _y extends Wi{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cE extends Wi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xy extends Wi{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Da(e,r.x,s.x,o.x),Da(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hE extends Wi{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Da(e,r.x,s.x,o.x),Da(e,r.y,s.y,o.y),Da(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yy extends Wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(Rg(a,l.x,u.x,c.x,d.x),Rg(a,l.y,u.y,c.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new me().fromArray(r))}return this}}var jd=Object.freeze({__proto__:null,ArcCurve:eE,CatmullRomCurve3:tE,CubicBezierCurve:vy,CubicBezierCurve3:uE,EllipseCurve:wm,LineCurve:_y,LineCurve3:cE,QuadraticBezierCurve:xy,QuadraticBezierCurve3:hE,SplineCurve:yy});class fE extends Wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jd[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new jd[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Cg extends fE{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new _y(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new xy(this.currentPoint.clone(),new me(e,t),new me(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new vy(this.currentPoint.clone(),new me(e,t),new me(i,r),new me(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new yy(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new wm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const d=u.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class My extends Cg{constructor(e){super(e),this.uuid=dr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Cg().fromJSON(r))}return this}}function dE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Sy(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=_E(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,d=l;for(let h=t;h<r;h+=t){const f=n[h],g=n[h+1];f<a&&(a=f),g<l&&(l=g),f>c&&(c=f),g>d&&(d=g)}u=Math.max(c-a,d-l),u=u!==0?32767/u:0}return al(s,o,t,a,l,u,0),o}function Sy(n,e,t,i,r){let s;if(r===CE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Pg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Pg(o/i|0,n[o],n[o+1],s);return s&&Io(s,s.next)&&(ul(s),s=s.next),s}function Ss(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Io(t,t.next)||Ft(t.prev,t,t.next)===0)){if(ul(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function al(n,e,t,i,r,s,o){if(!n)return;!o&&s&&wE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?mE(n,i,r,s):pE(n)){e.push(l.i,n.i,u.i),ul(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=gE(Ss(n),e),al(n,e,t,i,r,s,2)):o===2&&vE(n,e,t,i,r,s):al(Ss(n),e,t,i,r,s,1);break}}}function pE(n){const e=n.prev,t=n,i=n.next;if(Ft(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),d=Math.min(a,l,u),h=Math.max(r,s,o),f=Math.max(a,l,u);let g=i.next;for(;g!==e;){if(g.x>=c&&g.x<=h&&g.y>=d&&g.y<=f&&_a(r,a,s,l,o,u,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function mE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Ft(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,d=s.y,h=o.y,f=Math.min(a,l,u),g=Math.min(c,d,h),S=Math.max(a,l,u),_=Math.max(c,d,h),p=ep(f,g,e,t,i),m=ep(S,_,e,t,i);let y=n.prevZ,x=n.nextZ;for(;y&&y.z>=p&&x&&x.z<=m;){if(y.x>=f&&y.x<=S&&y.y>=g&&y.y<=_&&y!==r&&y!==o&&_a(a,c,l,d,u,h,y.x,y.y)&&Ft(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=S&&x.y>=g&&x.y<=_&&x!==r&&x!==o&&_a(a,c,l,d,u,h,x.x,x.y)&&Ft(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=S&&y.y>=g&&y.y<=_&&y!==r&&y!==o&&_a(a,c,l,d,u,h,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=m;){if(x.x>=f&&x.x<=S&&x.y>=g&&x.y<=_&&x!==r&&x!==o&&_a(a,c,l,d,u,h,x.x,x.y)&&Ft(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function gE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Io(i,r)&&Ey(i,t,t.next,r)&&ll(i,r)&&ll(r,i)&&(e.push(i.i,t.i,r.i),ul(t),ul(t.next),t=n=r),t=t.next}while(t!==n);return Ss(t)}function vE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&AE(o,a)){let l=Ty(o,a);o=Ss(o,o.next),l=Ss(l,l.next),al(o,e,t,i,r,s,0),al(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function _E(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=Sy(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(TE(u))}r.sort(xE);for(let s=0;s<r.length;s++)t=yE(r[s],t);return t}function xE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function yE(n,e){const t=ME(n,e);if(!t)return e;const i=Ty(t,n);return Ss(i,i.next),Ss(t,t.next)}function ME(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Io(n,t))return t;do{if(Io(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&wy(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const d=Math.abs(r-t.y)/(i-t.x);ll(t,n)&&(d<c||d===c&&(t.x>o.x||t.x===o.x&&SE(o,t)))&&(o=t,c=d)}t=t.next}while(t!==a);return o}function SE(n,e){return Ft(n.prev,n,e.prev)<0&&Ft(e.next,n,n.next)<0}function wE(n,e,t,i){let r=n;do r.z===0&&(r.z=ep(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,EE(r)}function EE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function ep(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function TE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function wy(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function _a(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&wy(n,e,t,i,r,s,o,a)}function AE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!bE(n,e)&&(ll(n,e)&&ll(e,n)&&RE(n,e)&&(Ft(n.prev,n,e.prev)||Ft(n,e.prev,e))||Io(n,e)&&Ft(n.prev,n,n.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Io(n,e){return n.x===e.x&&n.y===e.y}function Ey(n,e,t,i){const r=uu(Ft(n,e,t)),s=uu(Ft(n,e,i)),o=uu(Ft(t,i,n)),a=uu(Ft(t,i,e));return!!(r!==s&&o!==a||r===0&&lu(n,t,e)||s===0&&lu(n,i,e)||o===0&&lu(t,n,i)||a===0&&lu(t,e,i))}function lu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function uu(n){return n>0?1:n<0?-1:0}function bE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ey(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ll(n,e){return Ft(n.prev,n,n.next)<0?Ft(n,e,n.next)>=0&&Ft(n,n.prev,e)>=0:Ft(n,e,n.prev)<0||Ft(n,n.next,e)<0}function RE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ty(n,e){const t=tp(n.i,n.x,n.y),i=tp(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Pg(n,e,t,i){const r=tp(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ul(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function tp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function CE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class PE{static triangulate(e,t,i=2){return dE(e,t,i)}}class lo{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return lo.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Lg(e),Ng(i,e);let o=e.length;t.forEach(Lg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Ng(i,t[l]);const a=PE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Lg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ng(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Tm extends un{constructor(e=new My([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new gt(r,3)),this.setAttribute("uv",new gt(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:LE;let y,x=!1,T,A,v,M;if(p){y=p.getSpacedPoints(c),x=!0,h=!1;const ee=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(c,ee),A=new D,v=new D,M=new D}h||(_=0,f=0,g=0,S=0);const C=a.extractPoints(u);let E=C.shape;const P=C.holes;if(!lo.isClockWise(E)){E=E.reverse();for(let ee=0,fe=P.length;ee<fe;ee++){const ge=P[ee];lo.isClockWise(ge)&&(P[ee]=ge.reverse())}}function k(ee){const ge=10000000000000001e-36;let pe=ee[0];for(let ye=1;ye<=ee.length;ye++){const Fe=ye%ee.length,Oe=ee[Fe],Y=Oe.x-pe.x,qe=Oe.y-pe.y,Qe=Y*Y+qe*qe,F=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(pe.x),Math.abs(pe.y)),_t=ge*F*F;if(Qe<=_t){ee.splice(Fe,1),ye--;continue}pe=Oe}}k(E),P.forEach(k);const L=P.length,z=E;for(let ee=0;ee<L;ee++){const fe=P[ee];E=E.concat(fe)}function $(ee,fe,ge){return fe||ft("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(fe,ge)}const H=E.length;function W(ee,fe,ge){let pe,ye,Fe;const Oe=ee.x-fe.x,Y=ee.y-fe.y,qe=ge.x-ee.x,Qe=ge.y-ee.y,F=Oe*Oe+Y*Y,_t=Oe*Qe-Y*qe;if(Math.abs(_t)>Number.EPSILON){const Ze=Math.sqrt(F),ct=Math.sqrt(qe*qe+Qe*Qe),Re=fe.x-Y/Ze,pt=fe.y+Oe/Ze,Ue=ge.x-Qe/ct,te=ge.y+qe/ct,R=((Ue-Re)*Qe-(te-pt)*qe)/(Oe*Qe-Y*qe);pe=Re+Oe*R-ee.x,ye=pt+Y*R-ee.y;const w=pe*pe+ye*ye;if(w<=2)return new me(pe,ye);Fe=Math.sqrt(w/2)}else{let Ze=!1;Oe>Number.EPSILON?qe>Number.EPSILON&&(Ze=!0):Oe<-Number.EPSILON?qe<-Number.EPSILON&&(Ze=!0):Math.sign(Y)===Math.sign(Qe)&&(Ze=!0),Ze?(pe=-Y,ye=Oe,Fe=Math.sqrt(F)):(pe=Oe,ye=Y,Fe=Math.sqrt(F/2))}return new me(pe/Fe,ye/Fe)}const B=[];for(let ee=0,fe=z.length,ge=fe-1,pe=ee+1;ee<fe;ee++,ge++,pe++)ge===fe&&(ge=0),pe===fe&&(pe=0),B[ee]=W(z[ee],z[ge],z[pe]);const X=[];let j,_e=B.concat();for(let ee=0,fe=L;ee<fe;ee++){const ge=P[ee];j=[];for(let pe=0,ye=ge.length,Fe=ye-1,Oe=pe+1;pe<ye;pe++,Fe++,Oe++)Fe===ye&&(Fe=0),Oe===ye&&(Oe=0),j[pe]=W(ge[pe],ge[Fe],ge[Oe]);X.push(j),_e=_e.concat(j)}let ke;if(_===0)ke=lo.triangulateShape(z,P);else{const ee=[],fe=[];for(let ge=0;ge<_;ge++){const pe=ge/_,ye=f*Math.cos(pe*Math.PI/2),Fe=g*Math.sin(pe*Math.PI/2)+S;for(let Oe=0,Y=z.length;Oe<Y;Oe++){const qe=$(z[Oe],B[Oe],Fe);ve(qe.x,qe.y,-ye),pe===0&&ee.push(qe)}for(let Oe=0,Y=L;Oe<Y;Oe++){const qe=P[Oe];j=X[Oe];const Qe=[];for(let F=0,_t=qe.length;F<_t;F++){const Ze=$(qe[F],j[F],Fe);ve(Ze.x,Ze.y,-ye),pe===0&&Qe.push(Ze)}pe===0&&fe.push(Qe)}}ke=lo.triangulateShape(ee,fe)}const J=ke.length,Q=g+S;for(let ee=0;ee<H;ee++){const fe=h?$(E[ee],_e[ee],Q):E[ee];x?(v.copy(T.normals[0]).multiplyScalar(fe.x),A.copy(T.binormals[0]).multiplyScalar(fe.y),M.copy(y[0]).add(v).add(A),ve(M.x,M.y,M.z)):ve(fe.x,fe.y,0)}for(let ee=1;ee<=c;ee++)for(let fe=0;fe<H;fe++){const ge=h?$(E[fe],_e[fe],Q):E[fe];x?(v.copy(T.normals[ee]).multiplyScalar(ge.x),A.copy(T.binormals[ee]).multiplyScalar(ge.y),M.copy(y[ee]).add(v).add(A),ve(M.x,M.y,M.z)):ve(ge.x,ge.y,d/c*ee)}for(let ee=_-1;ee>=0;ee--){const fe=ee/_,ge=f*Math.cos(fe*Math.PI/2),pe=g*Math.sin(fe*Math.PI/2)+S;for(let ye=0,Fe=z.length;ye<Fe;ye++){const Oe=$(z[ye],B[ye],pe);ve(Oe.x,Oe.y,d+ge)}for(let ye=0,Fe=P.length;ye<Fe;ye++){const Oe=P[ye];j=X[ye];for(let Y=0,qe=Oe.length;Y<qe;Y++){const Qe=$(Oe[Y],j[Y],pe);x?ve(Qe.x,Qe.y+y[c-1].y,y[c-1].x+ge):ve(Qe.x,Qe.y,d+ge)}}}se(),ce();function se(){const ee=r.length/3;if(h){let fe=0,ge=H*fe;for(let pe=0;pe<J;pe++){const ye=ke[pe];Ke(ye[2]+ge,ye[1]+ge,ye[0]+ge)}fe=c+_*2,ge=H*fe;for(let pe=0;pe<J;pe++){const ye=ke[pe];Ke(ye[0]+ge,ye[1]+ge,ye[2]+ge)}}else{for(let fe=0;fe<J;fe++){const ge=ke[fe];Ke(ge[2],ge[1],ge[0])}for(let fe=0;fe<J;fe++){const ge=ke[fe];Ke(ge[0]+H*c,ge[1]+H*c,ge[2]+H*c)}}i.addGroup(ee,r.length/3-ee,0)}function ce(){const ee=r.length/3;let fe=0;he(z,fe),fe+=z.length;for(let ge=0,pe=P.length;ge<pe;ge++){const ye=P[ge];he(ye,fe),fe+=ye.length}i.addGroup(ee,r.length/3-ee,1)}function he(ee,fe){let ge=ee.length;for(;--ge>=0;){const pe=ge;let ye=ge-1;ye<0&&(ye=ee.length-1);for(let Fe=0,Oe=c+_*2;Fe<Oe;Fe++){const Y=H*Fe,qe=H*(Fe+1),Qe=fe+pe+Y,F=fe+ye+Y,_t=fe+ye+qe,Ze=fe+pe+qe;Be(Qe,F,_t,Ze)}}}function ve(ee,fe,ge){l.push(ee),l.push(fe),l.push(ge)}function Ke(ee,fe,ge){Ye(ee),Ye(fe),Ye(ge);const pe=r.length/3,ye=m.generateTopUV(i,r,pe-3,pe-2,pe-1);Pe(ye[0]),Pe(ye[1]),Pe(ye[2])}function Be(ee,fe,ge,pe){Ye(ee),Ye(fe),Ye(pe),Ye(fe),Ye(ge),Ye(pe);const ye=r.length/3,Fe=m.generateSideWallUV(i,r,ye-6,ye-3,ye-2,ye-1);Pe(Fe[0]),Pe(Fe[1]),Pe(Fe[3]),Pe(Fe[1]),Pe(Fe[2]),Pe(Fe[3])}function Ye(ee){r.push(l[ee*3+0]),r.push(l[ee*3+1]),r.push(l[ee*3+2])}function Pe(ee){s.push(ee.x),s.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return NE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new jd[r.type]().fromJSON(r)),new Tm(i,e.options)}}const LE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new me(s,o),new me(a,l),new me(u,c)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],d=e[i*3+2],h=e[r*3],f=e[r*3+1],g=e[r*3+2],S=e[s*3],_=e[s*3+1],p=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new me(o,1-l),new me(u,1-d),new me(h,1-g),new me(S,1-p)]:[new me(a,1-l),new me(c,1-d),new me(f,1-g),new me(_,1-p)]}};function NE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Rc extends un{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=rt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/t,d=new D,h=new me,f=new D,g=new D,S=new D;let _=0,p=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:_=e[m+1].x-e[m].x,p=e[m+1].y-e[m].y,f.x=p*1,f.y=-_,f.z=p*0,S.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:_=e[m+1].x-e[m].x,p=e[m+1].y-e[m].y,f.x=p*1,f.y=-_,f.z=p*0,g.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),l.push(f.x,f.y,f.z),S.copy(g)}for(let m=0;m<=t;m++){const y=i+m*c*r,x=Math.sin(y),T=Math.cos(y);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*x,d.y=e[A].y,d.z=e[A].x*T,o.push(d.x,d.y,d.z),h.x=m/t,h.y=A/(e.length-1),a.push(h.x,h.y);const v=l[3*A+0]*x,M=l[3*A+1],C=l[3*A+0]*T;u.push(v,M,C)}}for(let m=0;m<t;m++)for(let y=0;y<e.length-1;y++){const x=y+m*e.length,T=x,A=x+e.length,v=x+e.length+1,M=x+1;s.push(T,A,M),s.push(v,M,A)}this.setIndex(s),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(a,2)),this.setAttribute("normal",new gt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rc(e.points,e.segments,e.phiStart,e.phiLength)}}class Ai extends un{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,d=e/a,h=t/l,f=[],g=[],S=[],_=[];for(let p=0;p<c;p++){const m=p*h-o;for(let y=0;y<u;y++){const x=y*d-s;g.push(x,-m,0),S.push(0,0,1),_.push(y/a),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let m=0;m<a;m++){const y=m+u*p,x=m+u*(p+1),T=m+1+u*(p+1),A=m+1+u*p;f.push(y,x,A),f.push(x,T,A)}this.setIndex(f),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(S,3)),this.setAttribute("uv",new gt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ai(e.width,e.height,e.widthSegments,e.heightSegments)}}class xt extends un{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],d=new D,h=new D,f=[],g=[],S=[],_=[];for(let p=0;p<=i;p++){const m=[],y=p/i,x=o+y*a,T=e*Math.cos(x),A=Math.sqrt(e*e-T*T);let v=0;p===0&&o===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){const C=M/t,E=r+C*s;d.x=-A*Math.cos(E),d.y=T,d.z=A*Math.sin(E),g.push(d.x,d.y,d.z),h.copy(d).normalize(),S.push(h.x,h.y,h.z),_.push(C+v,1-y),m.push(u++)}c.push(m)}for(let p=0;p<i;p++)for(let m=0;m<t;m++){const y=c[p][m+1],x=c[p][m],T=c[p+1][m],A=c[p+1][m+1];(p!==0||o>0)&&f.push(y,x,A),(p!==i-1||l<Math.PI)&&f.push(x,T,A)}this.setIndex(f),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(S,3)),this.setAttribute("uv",new gt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class _o extends un{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],d=[],h=new D,f=new D,g=new D;for(let S=0;S<=i;S++){const _=o+S/i*a;for(let p=0;p<=r;p++){const m=p/r*s;f.x=(e+t*Math.cos(_))*Math.cos(m),f.y=(e+t*Math.cos(_))*Math.sin(m),f.z=t*Math.sin(_),u.push(f.x,f.y,f.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),g.subVectors(f,h).normalize(),c.push(g.x,g.y,g.z),d.push(p/r),d.push(S/i)}}for(let S=1;S<=i;S++)for(let _=1;_<=r;_++){const p=(r+1)*S+_-1,m=(r+1)*(S-1)+_-1,y=(r+1)*(S-1)+_,x=(r+1)*S+_;l.push(p,m,x),l.push(m,y,x)}this.setIndex(l),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _o(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Do(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Ig(r))r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Ig(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function En(n){const e={};for(let t=0;t<n.length;t++){const i=Do(n[t]);for(const r in i)e[r]=i[r]}return e}function Ig(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function IE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ay(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const cl={clone:Do,merge:En};var DE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,UE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zn extends pr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=DE,this.fragmentShader=UE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Do(e.uniforms),this.uniformsGroups=IE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(r.value);break;case"v2":this.uniforms[i].value=new me().fromArray(r.value);break;case"v3":this.uniforms[i].value=new D().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(r.value);break;case"m3":this.uniforms[i].value=new je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new St().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class by extends Zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class et extends pr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class FE extends pr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $e(16777215),this.specular=new $e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Zc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Dg extends pr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new $e(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Ry extends pr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Zc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class OE extends pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kE extends pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class eh extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Cy extends eh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const rf=new St,Ug=new D,Fg=new D;class Py{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ol,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ug.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ug),Fg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){rf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(rf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===il||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(rf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const cu=new D,hu=new Bo,Ni=new D;class Ly extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cu,hu,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cu,hu,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(cu,hu,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cu,hu,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Sr=new D,Og=new me,kg=new me;class qn extends Ly{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=rl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rl*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,t){return this.getViewBounds(e,Og,kg),t.subVectors(kg,Og)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Na*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class BE extends Py{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}}class Am extends eh{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new BE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class bm extends Ly{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class zE extends Py{constructor(){super(new bm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cc extends eh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new zE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Vs=-90,Ws=1;class np extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new qn(Vs,Ws,e,t);r.layers=this.layers,this.add(r);const s=new qn(Vs,Ws,e,t);s.layers=this.layers,this.add(s);const o=new qn(Vs,Ws,e,t);o.layers=this.layers,this.add(o);const a=new qn(Vs,Ws,e,t);a.layers=this.layers,this.add(a);const l=new qn(Vs,Ws,e,t);l.layers=this.layers,this.add(l);const u=new qn(Vs,Ws,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===il)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class HE extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class GE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=VE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function VE(){this._document.hidden===!1&&this.reset()}function Bg(n,e,t,i){const r=WE(i);switch(t){case Qx:return n*e;case hm:return n*e/r.components*r.byteLength;case fm:return n*e/r.components*r.byteLength;case Ms:return n*e*2/r.components*r.byteLength;case dm:return n*e*2/r.components*r.byteLength;case jx:return n*e*3/r.components*r.byteLength;case ki:return n*e*4/r.components*r.byteLength;case pm:return n*e*4/r.components*r.byteLength;case zu:case Hu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gu:case Vu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ed:case Ad:return Math.max(n,16)*Math.max(e,8)/4;case wd:case Td:return Math.max(n,8)*Math.max(e,8)/2;case bd:case Rd:case Pd:case Ld:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cd:case Mc:case Nd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Id:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ud:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Od:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case kd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Bd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case zd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Hd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Wd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Yd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case qd:case $d:case Kd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Zd:case Jd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Sc:case Qd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function WE(n){switch(n){case $n:case $x:return{byteLength:1,components:1};case nl:case Kx:case Rn:return{byteLength:2,components:1};case um:case cm:return{byteLength:2,components:4};case Gi:case lm:case Ei:return{byteLength:4,components:1};case Zx:case Jx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tm}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ny(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function XE(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,d=u.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,u,c),a.onUploadCallback();let f;if(u instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=n.SHORT;else if(u instanceof Uint32Array)f=n.UNSIGNED_INT;else if(u instanceof Int32Array)f=n.INT;else if(u instanceof Int8Array)f=n.BYTE;else if(u instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,u){const c=l.array,d=l.updateRanges;if(n.bindBuffer(u,a),d.length===0)n.bufferSubData(u,0,c);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){const g=d[h],S=d[f];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++h,d[h]=S)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){const S=d[f];n.bufferSubData(u,S.start*c.BYTES_PER_ELEMENT,c,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var YE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qE=`#ifdef USE_ALPHAHASH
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
#endif`,$E=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,KE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ZE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,JE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,QE=`#ifdef USE_AOMAP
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
#endif`,jE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eT=`#ifdef USE_BATCHING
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
#endif`,tT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sT=`#ifdef USE_IRIDESCENCE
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
#endif`,oT=`#ifdef USE_BUMPMAP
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
#endif`,aT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mT=`#define PI 3.141592653589793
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
} // validated`,gT=`vec3 transformedNormal = objectNormal;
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
#endif`,vT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_T=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,MT="gl_FragColor = linearToOutputTexel( gl_FragColor );",ST=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wT=`#ifdef USE_ENVMAP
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
#endif`,ET=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,TT=`#ifdef USE_ENVMAP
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
#endif`,AT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bT=`#ifdef USE_ENVMAP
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
#endif`,RT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,CT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,PT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,LT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,NT=`#ifdef USE_GRADIENTMAP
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
}`,IT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,DT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,UT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,FT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,OT=`#ifdef USE_ENVMAP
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
#endif`,kT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,BT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,HT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,GT=`PhysicalMaterial material;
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
#endif`,VT=`uniform sampler2D dfgLUT;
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
}`,WT=`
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
#endif`,XT=`#if defined( RE_IndirectDiffuse )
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
#endif`,YT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$T=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,KT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,QT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tA=`#if defined( USE_POINTS_UV )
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
#endif`,nA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sA=`#if defined( USE_MORPHCOLORS )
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
#endif`,oA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aA=`#ifdef USE_MORPHTARGETS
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
#endif`,lA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pA=`#ifdef USE_NORMALMAP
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
#endif`,mA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_A=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,MA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,SA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,EA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,AA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,PA=`float getShadowMask() {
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
}`,LA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,NA=`#ifdef USE_SKINNING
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
#endif`,IA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DA=`#ifdef USE_SKINNING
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
#endif`,UA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,FA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,OA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,BA=`#ifdef USE_TRANSMISSION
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
#endif`,zA=`#ifdef USE_TRANSMISSION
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
#endif`,HA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const XA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,YA=`uniform sampler2D t2D;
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
}`,qA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$A=`uniform float backgroundBlurriness;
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
}`,KA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JA=`#include <common>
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
}`,QA=`#if DEPTH_PACKING == 3200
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
}`,jA=`#define DISTANCE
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
}`,e2=`#define DISTANCE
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
}`,t2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i2=`uniform float scale;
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
}`,r2=`uniform vec3 diffuse;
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
}`,s2=`#include <common>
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
}`,o2=`uniform vec3 diffuse;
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
}`,a2=`#define LAMBERT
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
}`,l2=`#define LAMBERT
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
}`,u2=`#define MATCAP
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
}`,c2=`#define MATCAP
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
}`,h2=`#define NORMAL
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
}`,f2=`#define NORMAL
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
}`,d2=`#define PHONG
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
}`,p2=`#define PHONG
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
}`,m2=`#define STANDARD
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
}`,g2=`#define STANDARD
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
}`,v2=`#define TOON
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
}`,_2=`#define TOON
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
}`,x2=`uniform float size;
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
}`,y2=`uniform vec3 diffuse;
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
}`,M2=`#include <common>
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
}`,S2=`uniform vec3 color;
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
}`,w2=`uniform float rotation;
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
}`,E2=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:YE,alphahash_pars_fragment:qE,alphamap_fragment:$E,alphamap_pars_fragment:KE,alphatest_fragment:ZE,alphatest_pars_fragment:JE,aomap_fragment:QE,aomap_pars_fragment:jE,batching_pars_vertex:eT,batching_vertex:tT,begin_vertex:nT,beginnormal_vertex:iT,bsdfs:rT,iridescence_fragment:sT,bumpmap_pars_fragment:oT,clipping_planes_fragment:aT,clipping_planes_pars_fragment:lT,clipping_planes_pars_vertex:uT,clipping_planes_vertex:cT,color_fragment:hT,color_pars_fragment:fT,color_pars_vertex:dT,color_vertex:pT,common:mT,defaultnormal_vertex:gT,displacementmap_pars_vertex:vT,displacementmap_vertex:_T,emissivemap_fragment:xT,emissivemap_pars_fragment:yT,colorspace_fragment:MT,colorspace_pars_fragment:ST,envmap_fragment:wT,envmap_common_pars_fragment:ET,envmap_pars_fragment:TT,envmap_pars_vertex:AT,envmap_physical_pars_fragment:OT,envmap_vertex:bT,fog_vertex:RT,fog_pars_vertex:CT,fog_fragment:PT,fog_pars_fragment:LT,gradientmap_pars_fragment:NT,lightmap_pars_fragment:IT,lights_lambert_fragment:DT,lights_lambert_pars_fragment:UT,lights_pars_begin:FT,lights_toon_fragment:kT,lights_toon_pars_fragment:BT,lights_phong_fragment:zT,lights_phong_pars_fragment:HT,lights_physical_fragment:GT,lights_physical_pars_fragment:VT,lights_fragment_begin:WT,lights_fragment_maps:XT,lights_fragment_end:YT,lightprobes_pars_fragment:qT,logdepthbuf_fragment:$T,logdepthbuf_pars_fragment:KT,logdepthbuf_pars_vertex:ZT,logdepthbuf_vertex:JT,map_fragment:QT,map_pars_fragment:jT,map_particle_fragment:eA,map_particle_pars_fragment:tA,metalnessmap_fragment:nA,metalnessmap_pars_fragment:iA,morphinstance_vertex:rA,morphcolor_vertex:sA,morphnormal_vertex:oA,morphtarget_pars_vertex:aA,morphtarget_vertex:lA,normal_fragment_begin:uA,normal_fragment_maps:cA,normal_pars_fragment:hA,normal_pars_vertex:fA,normal_vertex:dA,normalmap_pars_fragment:pA,clearcoat_normal_fragment_begin:mA,clearcoat_normal_fragment_maps:gA,clearcoat_pars_fragment:vA,iridescence_pars_fragment:_A,opaque_fragment:xA,packing:yA,premultiplied_alpha_fragment:MA,project_vertex:SA,dithering_fragment:wA,dithering_pars_fragment:EA,roughnessmap_fragment:TA,roughnessmap_pars_fragment:AA,shadowmap_pars_fragment:bA,shadowmap_pars_vertex:RA,shadowmap_vertex:CA,shadowmask_pars_fragment:PA,skinbase_vertex:LA,skinning_pars_vertex:NA,skinning_vertex:IA,skinnormal_vertex:DA,specularmap_fragment:UA,specularmap_pars_fragment:FA,tonemapping_fragment:OA,tonemapping_pars_fragment:kA,transmission_fragment:BA,transmission_pars_fragment:zA,uv_pars_fragment:HA,uv_pars_vertex:GA,uv_vertex:VA,worldpos_vertex:WA,background_vert:XA,background_frag:YA,backgroundCube_vert:qA,backgroundCube_frag:$A,cube_vert:KA,cube_frag:ZA,depth_vert:JA,depth_frag:QA,distance_vert:jA,distance_frag:e2,equirect_vert:t2,equirect_frag:n2,linedashed_vert:i2,linedashed_frag:r2,meshbasic_vert:s2,meshbasic_frag:o2,meshlambert_vert:a2,meshlambert_frag:l2,meshmatcap_vert:u2,meshmatcap_frag:c2,meshnormal_vert:h2,meshnormal_frag:f2,meshphong_vert:d2,meshphong_frag:p2,meshphysical_vert:m2,meshphysical_frag:g2,meshtoon_vert:v2,meshtoon_frag:_2,points_vert:x2,points_frag:y2,shadow_vert:M2,shadow_frag:S2,sprite_vert:w2,sprite_frag:E2},Ie={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Fi={basic:{uniforms:En([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:En([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:En([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:En([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:En([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new $e(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:En([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:En([Ie.points,Ie.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:En([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:En([Ie.common,Ie.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:En([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:En([Ie.sprite,Ie.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:En([Ie.common,Ie.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:En([Ie.lights,Ie.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Fi.physical={uniforms:En([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const fu={r:0,b:0,g:0},T2=new St,Iy=new je;Iy.set(-1,0,0,0,1,0,0,0,1);function A2(n,e,t,i,r,s){const o=new $e(0);let a=r===!0?0:1,l,u,c=null,d=0,h=null;function f(m){let y=m.isScene===!0?m.background:null;if(y&&y.isTexture){const x=m.backgroundBlurriness>0;y=e.get(y,x)}return y}function g(m){let y=!1;const x=f(m);x===null?_(o,a):x&&x.isColor&&(_(x,1),y=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(m,y){const x=f(y);x&&x.isCubeTexture?(u===void 0&&(u=new ut(new sn(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Do(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(T2.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Iy),u.material.toneMapped=lt.getTransfer(x.colorSpace)!==vt,(c!==x||d!==x.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,c=x,d=x.version,h=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ut(new Ai(2,2),new Zn({name:"BackgroundMaterial",uniforms:Do(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=lt.getTransfer(x.colorSpace)!==vt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||d!==x.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,c=x,d=x.version,h=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,y){m.getRGB(fu,Ay(n)),t.buffers.color.setClear(fu.r,fu.g,fu.b,y,s)}function p(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,y=1){o.set(m),a=y,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,_(o,a)},render:g,addToRenderList:S,dispose:p}}function b2(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(P,I,k,L,z){let $=!1;const H=d(P,L,k,I);s!==H&&(s=H,u(s.object)),$=f(P,L,k,z),$&&g(P,L,k,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,x(P,I,k,L),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function u(P){return n.bindVertexArray(P)}function c(P){return n.deleteVertexArray(P)}function d(P,I,k,L){const z=L.wireframe===!0;let $=i[I.id];$===void 0&&($={},i[I.id]=$);const H=P.isInstancedMesh===!0?P.id:0;let W=$[H];W===void 0&&(W={},$[H]=W);let B=W[k.id];B===void 0&&(B={},W[k.id]=B);let X=B[z];return X===void 0&&(X=h(l()),B[z]=X),X}function h(P){const I=[],k=[],L=[];for(let z=0;z<t;z++)I[z]=0,k[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:L,object:P,attributes:{},index:null}}function f(P,I,k,L){const z=s.attributes,$=I.attributes;let H=0;const W=k.getAttributes();for(const B in W)if(W[B].location>=0){const j=z[B];let _e=$[B];if(_e===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(_e=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(_e=P.instanceColor)),j===void 0||j.attribute!==_e||_e&&j.data!==_e.data)return!0;H++}return s.attributesNum!==H||s.index!==L}function g(P,I,k,L){const z={},$=I.attributes;let H=0;const W=k.getAttributes();for(const B in W)if(W[B].location>=0){let j=$[B];j===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(j=P.instanceColor));const _e={};_e.attribute=j,j&&j.data&&(_e.data=j.data),z[B]=_e,H++}s.attributes=z,s.attributesNum=H,s.index=L}function S(){const P=s.newAttributes;for(let I=0,k=P.length;I<k;I++)P[I]=0}function _(P){p(P,0)}function p(P,I){const k=s.newAttributes,L=s.enabledAttributes,z=s.attributeDivisors;k[P]=1,L[P]===0&&(n.enableVertexAttribArray(P),L[P]=1),z[P]!==I&&(n.vertexAttribDivisor(P,I),z[P]=I)}function m(){const P=s.newAttributes,I=s.enabledAttributes;for(let k=0,L=I.length;k<L;k++)I[k]!==P[k]&&(n.disableVertexAttribArray(k),I[k]=0)}function y(P,I,k,L,z,$,H){H===!0?n.vertexAttribIPointer(P,I,k,z,$):n.vertexAttribPointer(P,I,k,L,z,$)}function x(P,I,k,L){S();const z=L.attributes,$=k.getAttributes(),H=I.defaultAttributeValues;for(const W in $){const B=$[W];if(B.location>=0){let X=z[W];if(X===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(X=P.instanceColor)),X!==void 0){const j=X.normalized,_e=X.itemSize,ke=e.get(X);if(ke===void 0)continue;const J=ke.buffer,Q=ke.type,se=ke.bytesPerElement,ce=Q===n.INT||Q===n.UNSIGNED_INT||X.gpuType===lm;if(X.isInterleavedBufferAttribute){const he=X.data,ve=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Ke=X.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Be=0;Be<B.locationSize;Be++)p(B.location+Be,he.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Be=0;Be<B.locationSize;Be++)_(B.location+Be);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Be=0;Be<B.locationSize;Be++)y(B.location+Be,_e/B.locationSize,Q,j,ve*se,(Ke+_e/B.locationSize*Be)*se,ce)}else{if(X.isInstancedBufferAttribute){for(let he=0;he<B.locationSize;he++)p(B.location+he,X.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let he=0;he<B.locationSize;he++)_(B.location+he);n.bindBuffer(n.ARRAY_BUFFER,J);for(let he=0;he<B.locationSize;he++)y(B.location+he,_e/B.locationSize,Q,j,_e*se,_e/B.locationSize*he*se,ce)}}else if(H!==void 0){const j=H[W];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(B.location,j);break;case 3:n.vertexAttrib3fv(B.location,j);break;case 4:n.vertexAttrib4fv(B.location,j);break;default:n.vertexAttrib1fv(B.location,j)}}}}m()}function T(){C();for(const P in i){const I=i[P];for(const k in I){const L=I[k];for(const z in L){const $=L[z];for(const H in $)c($[H].object),delete $[H];delete L[z]}}delete i[P]}}function A(P){if(i[P.id]===void 0)return;const I=i[P.id];for(const k in I){const L=I[k];for(const z in L){const $=L[z];for(const H in $)c($[H].object),delete $[H];delete L[z]}}delete i[P.id]}function v(P){for(const I in i){const k=i[I];for(const L in k){const z=k[L];if(z[P.id]===void 0)continue;const $=z[P.id];for(const H in $)c($[H].object),delete $[H];delete z[P.id]}}}function M(P){for(const I in i){const k=i[I],L=P.isInstancedMesh===!0?P.id:0,z=k[L];if(z!==void 0){for(const $ in z){const H=z[$];for(const W in H)c(H[W].object),delete H[W];delete z[$]}delete k[L],Object.keys(k).length===0&&delete i[I]}}}function C(){E(),o=!0,s!==r&&(s=r,u(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:S,enableAttribute:_,disableUnusedAttributes:m}}function R2(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let h=0;for(let f=0;f<c;f++)h+=u[f];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function C2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(v){return!(v!==ki&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const M=v===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==$n&&v!==Ei&&!M&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(Je("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:x,maxSamples:T,samples:A}}function P2(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Ar,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||i!==0||r;return r=h,i=d.length,f},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=c(d,h,0)},this.setState=function(d,h,f){const g=d.clippingPlanes,S=d.clipIntersection,_=d.clipShadows,p=n.get(d);if(!r||g===null||g.length===0||s&&!_)s?c(null):u();else{const m=s?0:i,y=m*4;let x=p.clippingState||null;l.value=x,x=c(g,h,y,f);for(let T=0;T!==y;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,h,f,g){const S=d!==null?d.length:0;let _=null;if(S!==0){if(_=l.value,g!==!0||_===null){const p=f+S*4,m=h.matrixWorldInverse;a.getNormalMatrix(m),(_===null||_.length<p)&&(_=new Float32Array(p));for(let y=0,x=f;y!==S;++y,x+=4)o.copy(d[y]).applyMatrix4(m,a),o.normal.toArray(_,x),_[x+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,_}}class Rm extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new py(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new sn(5,5,5),s=new Zn({name:"CubemapFromEquirect",uniforms:Do(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:hs});s.uniforms.tEquirect.value=t;const o=new ut(r,s),a=t.minFilter;return t.minFilter===Ir&&(t.minFilter=Fn),new np(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const zg=256,L2=3,N2=20,Dy=256,Uy=16,I2=3,D2=new D,U2=new $e;class hl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new np(1,10,null),this._boxMesh=new ut(new sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=D2}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(U2));const _=new np(i,r,c);return _.position.copy(a),_.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=S,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zg,sy(e))}_fromTexture(e,t){e.mapping===Co||e.mapping===tl?this._setSize(e.image.length===0?zg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Hg(e,!1,!1),i=Math.log2(e)-L2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Hg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Co||e.mapping===tl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=F2(),this._integrationMaterial=O2());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Uy);for(let o=0;o<=i;o++){const a=hl.lodToRoughness(o,i);if(o>i-I2)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Dy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=k2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Hg(n,e,t){return new Rm(n,{minFilter:Ir,generateMipmaps:e,type:Rn,colorSpace:wc,depthBuffer:t})}function yl(n,e,t){return new Zn({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:bn,blending:hs,depthTest:!1,depthWrite:!1})}function F2(){return yl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dy}u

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
	`)}function O2(){return yl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uy}},`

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
	`)}function k2(){return yl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N2}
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
	`)}function Gg(){return yl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vg(){return yl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function B2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){const f=h.mapping;if(f===Ch||f===Ph)if(e.has(h)){const g=e.get(h).texture;return a(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const S=new Rm(g.height);return S.fromEquirectangularTexture(n,h),e.set(h,S),h.addEventListener("dispose",u),a(S.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,g=f===Ch||f===Ph,S=f===Co||f===tl;if(g||S){let _=t.get(h);const p=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new hl(n)),_=g?i.fromEquirectangular(h,_):i.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,t.set(h,_),_.texture;if(_!==void 0)return _.texture;{const m=h.image;return g&&m&&m.height>0||S&&m&&l(m)?(i===null&&(i=new hl(n)),_=g?i.fromEquirectangular(h):i.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,t.set(h,_),h.addEventListener("dispose",c),_.texture):null}}}return h}function a(h,f){return f===Ch?h.mapping=Co:f===Ph&&(h.mapping=tl),h}function l(h){let f=0;const g=6;for(let S=0;S<g;S++)h[S]!==void 0&&f++;return f===g}function u(h){const f=h.target;f.removeEventListener("dispose",u);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function c(h){const f=h.target;f.removeEventListener("dispose",c);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function z2(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Wu("WebGLRenderer: "+i+" extension not supported."),r}}}function H2(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const _ in g.attributes)e.remove(g.attributes[_]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const S=s.get(g);S&&(e.remove(S),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,S){return r[S.id]!==void 0||(S.addEventListener("dispose",a),r[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function c(g){const S=g.attributes;for(const _ in S)e.update(S[_],n.ARRAY_BUFFER)}function d(g){const S=g.index,_=g.attributes.position;let p=0;if(_===void 0)return;const m=S!==null?S.array.length:_.array.length/3-1,y=_.count>=65535?cy:uy,x=new y(Math.ceil(m/3)*6,1),T=x.array;if(S!==null){const v=S.array;p=S.version;for(let M=0,C=0;M<m;M+=3){const E=v[M+0],P=v[M+1],I=v[M+2];T[C++]=E,T[C++]=P,T[C++]=P,T[C++]=I,T[C++]=I,T[C++]=E}}else{p=_.version;for(let v=0,M=0;v<m;v+=3){const C=v+0,E=v+1,P=v+2;T[M++]=C,T[M++]=E,T[M++]=E,T[M++]=P,T[M++]=P,T[M++]=C}}x.version=p;const A=s.get(g);A&&e.remove(A),s.set(g,x)}function h(g){const S=s.get(g);if(S){const _=g.index;_!==null&&S.version<_.version&&d(g)}else d(g);return s.get(g)}function f(){for(const g in r){const S=r[g].deref();S!==void 0&&l(S)}}return{get:u,update:c,getWireframeAttribute:h,dispose:f}}function G2(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,s,d*o),t.update(h,i,1)}function u(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,s,d*o,f),t.update(h,i,f))}function c(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,f);let S=0;for(let _=0;_<f;_++)S+=h[_];t.update(S,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function V2(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:ft("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function W2(n,e,t){const i=new WeakMap,r=new Ut;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=c!==void 0?c.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let E=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",E)};var f=E;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,S=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),S===!0&&(x=2),_===!0&&(x=3);let T=a.attributes.position.count*x,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const v=new Float32Array(T*A*4*d),M=new oy(v,T,A,d);M.type=Ei,M.needsUpdate=!0;const C=x*4;for(let P=0;P<d;P++){const I=p[P],k=m[P],L=y[P],z=T*A*4*P;for(let $=0;$<I.count;$++){const H=$*C;g===!0&&(r.fromBufferAttribute(I,$),v[z+H+0]=r.x,v[z+H+1]=r.y,v[z+H+2]=r.z,v[z+H+3]=0),S===!0&&(r.fromBufferAttribute(k,$),v[z+H+4]=r.x,v[z+H+5]=r.y,v[z+H+6]=r.z,v[z+H+7]=0),_===!0&&(r.fromBufferAttribute(L,$),v[z+H+8]=r.x,v[z+H+9]=r.y,v[z+H+10]=r.z,v[z+H+11]=L.itemSize===4?r.w:1)}}h={count:d,texture:M,size:new me(T,A)},i.set(a,h),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let _=0;_<u.length;_++)g+=u[_];const S=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",S),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function X2(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,d=u.geometry,h=e.get(u,d);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const f=u.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const Y2={[nm]:"LINEAR_TONE_MAPPING",[im]:"REINHARD_TONE_MAPPING",[rm]:"CINEON_TONE_MAPPING",[Jc]:"ACES_FILMIC_TONE_MAPPING",[om]:"AGX_TONE_MAPPING",[am]:"NEUTRAL_TONE_MAPPING",[sm]:"CUSTOM_TONE_MAPPING"};function q2(n,e,t,i,r,s){const o=new Cn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new un;c.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new gt([0,2,0,0,2,0],2));const d=new by({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ut(c,d),f=new bm(-1,1,1,-1,0,1);let g=null,S=null,_=!1,p,m=null,y=[],x=!1;this.setSize=function(T,A){o.setSize(T,A),a!==null&&a.setSize(T,A),l!==null&&l.setSize(T,A);for(let v=0;v<y.length;v++){const M=y[v];M.setSize&&M.setSize(T,A)}},this.setEffects=function(T){y=T,x=y.length>0&&y[0].isRenderPass===!0;const A=o.width,v=o.height;y.length>0&&a===null&&(a=new Cn(A,v,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(A,v,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&y.some(C=>C.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&u===null&&(u=new No(A,v),s===!0&&(u.format=Dr,u.type=Po)),o.dispose(),o.depthTexture=M?u:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let C=0;C<y.length;C++){const E=y[C];E.setSize&&E.setSize(A,v),M&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(u)}},this.begin=function(T,A){if(_||T.toneMapping===or&&y.length===0)return!1;if(m=A,A!==null){const v=A.width,M=A.height;(o.width!==v||o.height!==M)&&this.setSize(v,M)}return x===!1&&T.setRenderTarget(o),p=T.toneMapping,T.toneMapping=or,!0},this.hasRenderPass=function(){return x},this.end=function(T,A){T.toneMapping=p,_=!0;let v=o,M=a;for(let C=0;C<y.length;C++){const E=y[C];E.enabled!==!1&&(E.render(T,M,v,A),E.needsSwap!==!1&&(v=M,M=M===a?l:a))}if(g!==T.outputColorSpace||S!==T.toneMapping){g=T.outputColorSpace,S=T.toneMapping,d.defines={},lt.getTransfer(g)===vt&&(d.defines.SRGB_TRANSFER="");const C=Y2[S];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(m),T.render(h,f),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const Fy=new _n,Oy=new No(1,1),ky=new my(1),By=new oy,zy=new Iw,Hy=new py,Wg=[],Xg=[],Yg=new Float32Array(16),qg=new Float32Array(9),$g=new Float32Array(4);function zo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Wg[r];if(s===void 0&&(s=new Float32Array(r),Wg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function th(n,e){let t=Xg[e];t===void 0&&(t=new Int32Array(e),Xg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function K2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function Z2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function J2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function Q2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;$g.set(i),n.uniformMatrix2fv(this.addr,!1,$g),Jt(t,i)}}function j2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;qg.set(i),n.uniformMatrix3fv(this.addr,!1,qg),Jt(t,i)}}function eb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;Yg.set(i),n.uniformMatrix4fv(this.addr,!1,Yg),Jt(t,i)}}function tb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function nb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function ib(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function rb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function sb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ob(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function ab(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function lb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function nh(n){return n.version===0&&(n.compareFunction=ny,n.needsUpdate=!0),n}function ub(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=nh(Oy):s=Fy,t.setTexture2D(e||s,r)}function cb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||zy,r)}function hb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=nh(ky):s=Hy,t.setTextureCube(e||s,r)}function fb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||By,r)}function db(n){switch(n){case 5126:return $2;case 35664:return K2;case 35665:return Z2;case 35666:return J2;case 35674:return Q2;case 35675:return j2;case 35676:return eb;case 5124:case 35670:return tb;case 35667:case 35671:return nb;case 35668:case 35672:return ib;case 35669:case 35673:return rb;case 5125:return sb;case 36294:return ob;case 36295:return ab;case 36296:return lb;case 35678:case 36198:case 36298:case 36306:case 35682:return ub;case 35679:case 36299:case 36307:return cb;case 35680:case 36300:case 36308:case 36293:return hb;case 36289:case 36303:case 36311:case 36292:return fb}}function pb(n,e){n.uniform1fv(this.addr,e)}function mb(n,e){const t=zo(e,this.size,2);n.uniform2fv(this.addr,t)}function gb(n,e){const t=zo(e,this.size,3);n.uniform3fv(this.addr,t)}function vb(n,e){const t=zo(e,this.size,4);n.uniform4fv(this.addr,t)}function _b(n,e){const t=zo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function xb(n,e){const t=zo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function yb(n,e){const t=zo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Mb(n,e){n.uniform1iv(this.addr,e)}function Sb(n,e){n.uniform2iv(this.addr,e)}function wb(n,e){n.uniform3iv(this.addr,e)}function Eb(n,e){n.uniform4iv(this.addr,e)}function Tb(n,e){n.uniform1uiv(this.addr,e)}function Ab(n,e){n.uniform2uiv(this.addr,e)}function bb(n,e){n.uniform3uiv(this.addr,e)}function Rb(n,e){n.uniform4uiv(this.addr,e)}function Cb(n,e,t){const i=this.cache,r=e.length,s=th(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Jt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=nh(Oy):o=Fy;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Pb(n,e,t){const i=this.cache,r=e.length,s=th(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Jt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||zy,s[o])}function Lb(n,e,t){const i=this.cache,r=e.length,s=th(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Jt(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=nh(ky):o=Hy;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function Nb(n,e,t){const i=this.cache,r=e.length,s=th(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Jt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||By,s[o])}function Ib(n){switch(n){case 5126:return pb;case 35664:return mb;case 35665:return gb;case 35666:return vb;case 35674:return _b;case 35675:return xb;case 35676:return yb;case 5124:case 35670:return Mb;case 35667:case 35671:return Sb;case 35668:case 35672:return wb;case 35669:case 35673:return Eb;case 5125:return Tb;case 36294:return Ab;case 36295:return bb;case 36296:return Rb;case 35678:case 36198:case 36298:case 36306:case 35682:return Cb;case 35679:case 36299:case 36307:return Pb;case 35680:case 36300:case 36308:case 36293:return Lb;case 36289:case 36303:case 36311:case 36292:return Nb}}class Db{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=db(t.type)}}class Ub{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ib(t.type)}}class Fb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const sf=/(\w+)(\])?(\[|\.)?/g;function Kg(n,e){n.seq.push(e),n.map[e.id]=e}function Ob(n,e,t){const i=n.name,r=i.length;for(sf.lastIndex=0;;){const s=sf.exec(i),o=sf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Kg(t,u===void 0?new Db(a,n,e):new Ub(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Fb(a),Kg(t,d)),t=d}}}class Yu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Ob(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Zg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const kb=37297;let Bb=0;function zb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Jg=new je;function Hb(n){lt._getMatrix(Jg,lt.workingColorSpace,n);const e=`mat3( ${Jg.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case Ec:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Qg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+zb(n.getShaderSource(e),a)}else return s}function Gb(n,e){const t=Hb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Vb={[nm]:"Linear",[im]:"Reinhard",[rm]:"Cineon",[Jc]:"ACESFilmic",[om]:"AgX",[am]:"Neutral",[sm]:"Custom"};function Wb(n,e){const t=Vb[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const du=new D;function Xb(){lt.getLuminanceCoefficients(du);const n=du.x.toFixed(4),e=du.y.toFixed(4),t=du.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function qb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $b(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function xa(n){return n!==""}function jg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ev(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Kb=/^[ \t]*#include +<([\w\d./]+)>/gm;function ip(n){return n.replace(Kb,Zb)}function Zb(n,e){const t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ip(t)}const Jb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tv(n){return n.replace(Jb,Qb)}function Qb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function nv(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const jb={[Bu]:"SHADOWMAP_TYPE_PCF",[va]:"SHADOWMAP_TYPE_VSM"};function eR(n){return jb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const tR={[tl]:"ENVMAP_MODE_REFRACTION"};function nR(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":tR[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const iR={[Zc]:"ENVMAP_BLENDING_MULTIPLY",[Q1]:"ENVMAP_BLENDING_MIX",[j1]:"ENVMAP_BLENDING_ADD"};function rR(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":iR[n.combine]||"ENVMAP_BLENDING_NONE"}function sR(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=eR(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=nR(t),d=rR(t),h=Yb(t),f=qb(s),g=r.createProgram();let S,_,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xa).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xa).join(`
`),_.length>0&&(_+=`
`)):(S=[nv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),_=[nv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==or?"#define TONE_MAPPING":"",t.toneMapping!==or?it.tonemapping_pars_fragment:"",t.toneMapping!==or?Wb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Gb("linearToOutputTexel",t.outputColorSpace),Xb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),o=ip(o),o=jg(o,t),o=ev(o,t),a=ip(a),a=jg(a,t),a=ev(a,t),o=tv(o),a=tv(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",t.glslVersion===ng?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ng?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const m=p+S+o,y=p+_+a,x=Zg(r,r.VERTEX_SHADER,m),T=Zg(r,r.FRAGMENT_SHADER,y);r.attachShader(g,x),r.attachShader(g,T),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function A(E){if(n.debug.checkShaderErrors){const P=r.getProgramInfoLog(g)||"",I=r.getShaderInfoLog(x)||"",k=r.getShaderInfoLog(T)||"",L=P.trim(),z=I.trim(),$=k.trim();let H=!0,W=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,x,T);else{const B=Qg(r,x,"vertex"),X=Qg(r,T,"fragment");ft("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+B+`
`+X)}else L!==""?Je("WebGLProgram: Program Info Log:",L):(z===""||$==="")&&(W=!1);W&&(E.diagnostics={runnable:H,programLog:L,vertexShader:{log:z,prefix:S},fragmentShader:{log:$,prefix:_}})}r.deleteShader(x),r.deleteShader(T),v=new Yu(r,g),M=$b(r,g)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(g,kb)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=T,this}let oR=0;class aR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new lR(e),t.set(e,i)),i}}class lR{constructor(e){this.id=oR++,this.code=e,this.usedTimes=0}}function uR(n){return n===Ms||n===Mc||n===Sc}function cR(n,e,t,i,r,s){const o=new ay,a=new aR,l=new Set,u=[],c=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,M,C,E,P,I){const k=E.fog,L=P.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=e.get(v.envMap||z,$),W=h[v.type];let B=i.precision;v.precision!==null&&(B=i.getMaxPrecision(v.precision),B!==v.precision&&Je("WebGLProgram.getParameters:",v.precision,"not supported, using",B,"instead."));const X=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,j=X!==void 0?X.length:0;let _e=0;L.morphAttributes.position!==void 0&&(_e=1),L.morphAttributes.normal!==void 0&&(_e=2),L.morphAttributes.color!==void 0&&(_e=3);let ke,J,Q,se;if(W){const Te=Fi[W];ke=Te.vertexShader,J=Te.fragmentShader}else{ke=v.vertexShader,J=v.fragmentShader;const Te=a.getVertexShaderStage(v),nt=a.getFragmentShaderStage(v);a.update(v,Te,nt),Q=Te.id,se=nt.id}const ce=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),ve=P.isInstancedMesh===!0,Ke=P.isBatchedMesh===!0,Be=!!v.map,Ye=!!v.matcap,Pe=!!H,ee=Pe&&H.isPMREMTexture===!0,fe=!!v.aoMap,ge=!!v.lightMap,pe=!!v.bumpMap&&v.wireframe===!1,ye=!!v.normalMap,Fe=!!v.displacementMap,Oe=!!v.emissiveMap,Y=!!v.metalnessMap,qe=!!v.roughnessMap,Qe=v.anisotropy>0,F=v.clearcoat>0,_t=v.diffuseRoughness>0,Ze=v.dispersion>0,ct=v.retroreflectivity>0,Re=v.iridescence>0,pt=v.sheen>0,Ue=v.transmission>0,te=Qe&&!!v.anisotropyMap,R=F&&!!v.clearcoatMap,w=F&&!!v.clearcoatNormalMap,G=F&&!!v.clearcoatRoughnessMap,ue=_t&&!!v.diffuseRoughnessMap,ie=Re&&!!v.iridescenceMap,xe=Re&&!!v.iridescenceThicknessMap,Se=pt&&!!v.sheenColorMap,oe=pt&&!!v.sheenRoughnessMap,le=!!v.specularMap,we=!!v.specularColorMap,N=!!v.specularIntensityMap,ae=Ue&&!!v.transmissionMap,re=Ue&&!!v.thicknessMap,be=!!v.gradientMap,Ae=!!v.alphaMap,U=v.alphaTest>0,Z=!!v.alphaHash,de=!!v.extensions;let V=or;v.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(V=n.toneMapping);const Me=ee?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,He={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:ke,fragmentShader:J,defines:v.defines,customVertexShaderID:Q,customFragmentShaderID:se,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:B,batching:Ke,batchingColor:Ke&&P._colorsTexture!==null,instancing:ve,instancingColor:ve&&P.instanceColor!==null,instancingMorph:ve&&P.morphTexture!==null,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Be,matcap:Ye,envMap:Pe,envMapMode:Pe&&H.mapping,envMapPMREM:ee,envMapMaxLod:ee?Me.length-1:null,envMapSize:ee?Me[0].width:null,aoMap:fe,lightMap:ge,bumpMap:pe,normalMap:ye,displacementMap:Fe,emissiveMap:Oe,normalMapObjectSpace:ye&&v.normalMapType===nw,normalMapTangentSpace:ye&&v.normalMapType===Lo,packedNormalMap:ye&&v.normalMapType===Lo&&uR(v.normalMap.format),metalnessMap:Y,roughnessMap:qe,anisotropy:Qe,anisotropyMap:te,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:_t,diffuseRoughnessMap:ue,dispersion:Ze,retroreflection:ct,iridescence:Re,iridescenceMap:ie,iridescenceThicknessMap:xe,sheen:pt,sheenColorMap:Se,sheenRoughnessMap:oe,specularMap:le,specularColorMap:we,specularIntensityMap:N,transmission:Ue,transmissionMap:ae,thicknessMap:re,gradientMap:be,opaque:v.transparent===!1&&v.blending===La&&v.alphaToCoverage===!1,alphaMap:Ae,alphaTest:U,alphaHash:Z,combine:v.combine,mapUv:Be&&f(v.map.channel),aoMapUv:fe&&f(v.aoMap.channel),lightMapUv:ge&&f(v.lightMap.channel),bumpMapUv:pe&&f(v.bumpMap.channel),normalMapUv:ye&&f(v.normalMap.channel),displacementMapUv:Fe&&f(v.displacementMap.channel),emissiveMapUv:Oe&&f(v.emissiveMap.channel),metalnessMapUv:Y&&f(v.metalnessMap.channel),roughnessMapUv:qe&&f(v.roughnessMap.channel),anisotropyMapUv:te&&f(v.anisotropyMap.channel),clearcoatMapUv:R&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:oe&&f(v.sheenRoughnessMap.channel),specularMapUv:le&&f(v.specularMap.channel),specularColorMapUv:we&&f(v.specularColorMap.channel),specularIntensityMapUv:N&&f(v.specularIntensityMap.channel),transmissionMapUv:ae&&f(v.transmissionMap.channel),thicknessMapUv:re&&f(v.thicknessMap.channel),alphaMapUv:Ae&&f(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ye||Qe),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Be||Ae),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&ye===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:_e,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:I.filter(Te=>Te.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:V,decodeVideoTexture:Be&&v.map.isVideoTexture===!0&&lt.getTransfer(v.map.colorSpace)===vt,decodeVideoTextureEmissive:Oe&&v.emissiveMap.isVideoTexture===!0&&lt.getTransfer(v.emissiveMap.colorSpace)===vt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===wi,flipSided:v.side===bn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:de&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&v.extensions.multiDraw===!0||Ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function S(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)M.push(C),M.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(_(M,v),p(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function _(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function p(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function m(v){const M=h[v.type];let C;if(M){const E=Fi[M];C=cl.clone(E.uniforms)}else C=v.uniforms;return C}function y(v,M){let C=c.get(M);return C!==void 0?++C.usedTimes:(C=new sR(n,M,v,r),u.push(C),c.set(M,C)),C}function x(v){if(--v.usedTimes===0){const M=u.indexOf(v);u[M]=u[u.length-1],u.pop(),c.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function A(){a.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:m,acquireProgram:y,releaseProgram:x,releaseShaderCache:T,programs:u,dispose:A}}function hR(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function fR(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function iv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function rv(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,g,S,_,p){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:g,materialVariant:o(h),groupOrder:S,renderOrder:h.renderOrder,z:_,group:p},n[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=g,m.materialVariant=o(h),m.groupOrder=S,m.renderOrder=h.renderOrder,m.z=_,m.group=p),e++,m}function l(h,f,g,S,_,p,m){m.reversedDepth===!0&&(_=-_);const y=a(h,f,g,S,_,p);g.transmission>0?i.push(y):g.transparent===!0?r.push(y):t.push(y)}function u(h,f,g,S,_,p){const m=a(h,f,g,S,_,p);g.transmission>0?i.unshift(m):g.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,f){t.length>1&&t.sort(h||fR),i.length>1&&i.sort(f||iv),r.length>1&&r.sort(f||iv)}function d(){for(let h=e,f=n.length;h<f;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:d,sort:c}}function dR(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new rv,n.set(i,[o])):r>=s.length?(o=new rv,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function pR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new $e};break;case"SpotLight":t={position:new D,direction:new D,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function mR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let gR=0;function vR(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _R(n){const e=new pR,t=mR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new D);const r=new D,s=new St,o=new St;function a(u){let c=0,d=0,h=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let f=0,g=0,S=0,_=0,p=0,m=0,y=0,x=0,T=0,A=0,v=0,M=0,C=0,E=0;u.sort(vR);for(let I=0,k=u.length;I<k;I++){const L=u[I],z=L.color,$=L.intensity,H=L.distance;let W=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ms?W=L.shadow.map.texture:W=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)c+=z.r*$,d+=z.g*$,h+=z.b*$;else if(L.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(L.sh.coefficients[B],$);E++}else if(L.isSunLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const X=L.shadow,j=t.get(L);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[g]=j,i.sunShadowMap[g]=W;const _e=X.getViewportCount();for(let ke=0;ke<_e;ke++)i.sunShadowMatrix[S+ke]=X.getMatrix(ke),i.sunShadowCascade[S+ke]=X._cascadeData[ke];S+=_e,g++}i.sun[f]=B,f++}else if(L.isDirectionalLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const X=L.shadow,j=t.get(L);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.directionalShadow[_]=j,i.directionalShadowMap[_]=W,i.directionalShadowMatrix[_]=L.shadow.matrix,T++}i.directional[_]=B,_++}else if(L.isSpotLight){const B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(z).multiplyScalar($),B.distance=H,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,i.spot[m]=B;const X=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,X.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[m]=X.matrix,L.castShadow){const j=t.get(L);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.spotShadow[m]=j,i.spotShadowMap[m]=W,v++}m++}else if(L.isRectAreaLight){const B=e.get(L);B.color.copy(z).multiplyScalar($),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=B,y++}else if(L.isPointLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){const X=L.shadow,j=t.get(L);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,i.pointShadow[p]=j,i.pointShadowMap[p]=W,i.pointShadowMatrix[p]=L.shadow.matrix,A++}i.point[p]=B,p++}else if(L.isHemisphereLight){const B=e.get(L);B.skyColor.copy(L.color).multiplyScalar($),B.groundColor.copy(L.groundColor).multiplyScalar($),i.hemi[x]=B,x++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=h;const P=i.hash;(P.sunLength!==f||P.directionalLength!==_||P.pointLength!==p||P.spotLength!==m||P.rectAreaLength!==y||P.hemiLength!==x||P.numSunShadows!==g||P.numDirectionalShadows!==T||P.numPointShadows!==A||P.numSpotShadows!==v||P.numSpotMaps!==M||P.numLightProbes!==E)&&(i.sun.length=f,i.directional.length=_,i.spot.length=m,i.rectArea.length=y,i.point.length=p,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=E,P.sunLength=f,P.directionalLength=_,P.pointLength=p,P.spotLength=m,P.rectAreaLength=y,P.hemiLength=x,P.numSunShadows=g,P.numDirectionalShadows=T,P.numPointShadows=A,P.numSpotShadows=v,P.numSpotMaps=M,P.numLightProbes=E,i.version=gR++)}function l(u,c){let d=0,h=0,f=0,g=0,S=0,_=0;const p=c.matrixWorldInverse;for(let m=0,y=u.length;m<y;m++){const x=u[m];if(x.isSunLight){const T=i.sun[d];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(p),d++}else if(x.isDirectionalLight){const T=i.directional[h];T.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),h++}else if(x.isSpotLight){const T=i.spot[g];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),g++}else if(x.isRectAreaLight){const T=i.rectArea[S];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),o.identity(),s.copy(x.matrixWorld),s.premultiply(p),o.extractRotation(s),T.halfWidth.set(x.width*.5,0,0),T.halfHeight.set(0,x.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),S++}else if(x.isPointLight){const T=i.point[f];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){const T=i.hemi[_];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:i}}function sv(n){const e=new _R(n),t=[],i=[],r=[];function s(d){c.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function u(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function xR(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new sv(n),e.set(r,[a])):s>=o.length?(a=new sv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const yR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MR=`uniform sampler2D shadow_pass;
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
}`,SR=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],wR=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],ov=new St,oa=new D,of=new D;function ER(n,e,t){let i=new ol;const r=new me,s=new me,o=new Ut,a=new OE,l=new kE,u={},c=t.maxTextureSize,d={[ys]:bn,[bn]:ys,[wi]:wi},h=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:yR,fragmentShader:MR}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new un;g.setAttribute("position",new Hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new ut(g,h),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bu;let p=this.type;this.render=function(A,v,M){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||A.length===0)return;this.type===Wx&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bu);const C=n.getRenderTarget(),E=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),I=n.state;I.setBlending(hs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const k=p!==this.type;k&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=A.length;L<z;L++){const $=A[L],H=$.shadow;if(H===void 0){Je("WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const W=H.getFrameExtents();r.multiply(W),s.copy(H.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/W.x),r.x=s.x*W.x,H.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/W.y),r.y=s.y*W.y,H.mapSize.y=s.y));const B=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=B,H.map===null||k===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===va){if($.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Cn(r.x,r.y,{format:Ms,type:Rn,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),H.map.texture.name=$.name+".shadowMap",H.map.depthTexture=new No(r.x,r.y,Ei),H.map.depthTexture.name=$.name+".shadowMapDepth",H.map.depthTexture.format=Xr,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=on,H.map.depthTexture.magFilter=on}else $.isPointLight?(H.map=new Rm(r.x),H.map.depthTexture=new my(r.x,Gi)):(H.map=new Cn(r.x,r.y),H.map.depthTexture=new No(r.x,r.y,Gi)),H.map.depthTexture.name=$.name+".shadowMap",H.map.depthTexture.format=Xr,this.type===Bu?(H.map.depthTexture.compareFunction=B?ty:ey,H.map.depthTexture.minFilter=Fn,H.map.depthTexture.magFilter=Fn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=on,H.map.depthTexture.magFilter=on);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);const X=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();$.isPointLight!==!0&&H.updateMatrices($,M);const j=H.camera.layers.mask&4294967294?H.camera.layers:M.layers;for(let _e=0;_e<X;_e++){const ke=H.getCamera(_e);if($.isPointLight){const J=H.camera,Q=H.matrix,se=$.distance||J.far;se!==J.far&&(J.far=se,J.updateProjectionMatrix()),oa.setFromMatrixPosition($.matrixWorld),J.position.copy(oa),of.copy(J.position),of.add(SR[_e]),J.up.copy(wR[_e]),J.lookAt(of),J.updateMatrixWorld(),Q.makeTranslation(-oa.x,-oa.y,-oa.z),ov.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(ov,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,_e),n.clear();else{_e===0&&(n.setRenderTarget(H.map),n.clear());const J=H.getViewport(_e);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),I.viewport(o)}i=H.getFrustum(_e),x(v,M,ke,$,j,this.type)}H.isPointLightShadow!==!0&&this.type===va&&m(H,M),H.needsUpdate=!1}p=this.type,_.needsUpdate=!1,n.setRenderTarget(C,E,P)};function m(A,v){const M=e.update(S);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new Cn(r.x,r.y,{format:Ms,type:Rn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(v,null,M,h,S,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(v,null,M,f,S,null)}function y(A,v,M,C){let E=null;const P=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)E=P;else if(E=M.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const I=E.uuid,k=v.uuid;let L=u[I];L===void 0&&(L={},u[I]=L);let z=L[k];z===void 0&&(z=E.clone(),L[k]=z,v.addEventListener("dispose",T)),E=z}if(E.visible=v.visible,E.wireframe=v.wireframe,C===va?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:d[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const I=n.properties.get(E);I.light=M}return E}function x(A,v,M,C,E,P){if(A.visible===!1)return;if(A.layers.test(E)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===va)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);const L=e.update(A),z=A.material;if(Array.isArray(z)){const $=L.groups;for(let H=0,W=$.length;H<W;H++){const B=$[H],X=z[B.materialIndex];if(X&&X.visible){const j=y(A,X,C,P);A.onBeforeShadow(n,A,v,M,L,j,B),n.renderBufferDirect(M,null,L,j,A,B),A.onAfterShadow(n,A,v,M,L,j,B)}}}else if(z.visible){const $=y(A,z,C,P);A.onBeforeShadow(n,A,v,M,L,$,null),n.renderBufferDirect(M,null,L,$,A,null),A.onAfterShadow(n,A,v,M,L,$,null)}}const k=A.children;for(let L=0,z=k.length;L<z;L++)x(k[L],v,M,C,E,P)}function T(A){A.target.removeEventListener("dispose",T);for(const M in u){const C=u[M],E=A.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function TR(n,e){function t(){let N=!1;const ae=new Ut;let re=null;const be=new Ut(0,0,0,0);return{setMask:function(Ae){re!==Ae&&!N&&(n.colorMask(Ae,Ae,Ae,Ae),re=Ae)},setLocked:function(Ae){N=Ae},setClear:function(Ae,U,Z,de,V){V===!0&&(Ae*=de,U*=de,Z*=de),ae.set(Ae,U,Z,de),be.equals(ae)===!1&&(n.clearColor(Ae,U,Z,de),be.copy(ae))},reset:function(){N=!1,re=null,be.set(-1,0,0,0)}}}function i(){let N=!1,ae=!1,re=null,be=null,Ae=null;return{setReversed:function(U){if(ae!==U){const Z=e.get("EXT_clip_control");U?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT),ae=U;const de=Ae;Ae=null,this.setClear(de)}},getReversed:function(){return ae},setTest:function(U){U?he(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(U){re!==U&&!N&&(n.depthMask(U),re=U)},setFunc:function(U){if(ae&&(U=fw[U]),be!==U){switch(U){case md:n.depthFunc(n.NEVER);break;case gd:n.depthFunc(n.ALWAYS);break;case vd:n.depthFunc(n.LESS);break;case el:n.depthFunc(n.LEQUAL);break;case _d:n.depthFunc(n.EQUAL);break;case xd:n.depthFunc(n.GEQUAL);break;case yd:n.depthFunc(n.GREATER);break;case Md:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=U}},setLocked:function(U){N=U},setClear:function(U){Ae!==U&&(Ae=U,ae&&(U=1-U),n.clearDepth(U))},reset:function(){N=!1,re=null,be=null,Ae=null,ae=!1}}}function r(){let N=!1,ae=null,re=null,be=null,Ae=null,U=null,Z=null,de=null,V=null;return{setTest:function(Me){N||(Me?he(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(Me){ae!==Me&&!N&&(n.stencilMask(Me),ae=Me)},setFunc:function(Me,He,Te){(re!==Me||be!==He||Ae!==Te)&&(n.stencilFunc(Me,He,Te),re=Me,be=He,Ae=Te)},setOp:function(Me,He,Te){(U!==Me||Z!==He||de!==Te)&&(n.stencilOp(Me,He,Te),U=Me,Z=He,de=Te)},setLocked:function(Me){N=Me},setClear:function(Me){V!==Me&&(n.clearStencil(Me),V=Me)},reset:function(){N=!1,ae=null,re=null,be=null,Ae=null,U=null,Z=null,de=null,V=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},d={},h={},f=new WeakMap,g=[],S=null,_=!1,p=null,m=null,y=null,x=null,T=null,A=null,v=null,M=new $e(0,0,0),C=0,E=!1,P=null,I=null,k=null,L=null,z=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,W=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=W>=1):B.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=W>=2);let X=null,j={};const _e=n.getParameter(n.SCISSOR_BOX),ke=n.getParameter(n.VIEWPORT),J=new Ut().fromArray(_e),Q=new Ut().fromArray(ke);function se(N,ae,re,be){const Ae=new Uint8Array(4),U=n.createTexture();n.bindTexture(N,U),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Z=0;Z<re;Z++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(ae+Z,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return U}const ce={};ce[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(n.DEPTH_TEST),o.setFunc(el),pe(!1),ye(j0),he(n.CULL_FACE),fe(hs);function he(N){c[N]!==!0&&(n.enable(N),c[N]=!0)}function ve(N){c[N]!==!1&&(n.disable(N),c[N]=!1)}function Ke(N,ae){return h[N]!==ae?(n.bindFramebuffer(N,ae),h[N]=ae,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ae),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function Be(N,ae){let re=g,be=!1;if(N){re=f.get(ae),re===void 0&&(re=[],f.set(ae,re));const Ae=N.textures;if(re.length!==Ae.length||re[0]!==n.COLOR_ATTACHMENT0){for(let U=0,Z=Ae.length;U<Z;U++)re[U]=n.COLOR_ATTACHMENT0+U;re.length=Ae.length,be=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,be=!0);be&&n.drawBuffers(re)}function Ye(N){return S!==N?(n.useProgram(N),S=N,!0):!1}const Pe={[Ks]:n.FUNC_ADD,[U1]:n.FUNC_SUBTRACT,[F1]:n.FUNC_REVERSE_SUBTRACT};Pe[O1]=n.MIN,Pe[k1]=n.MAX;const ee={[B1]:n.ZERO,[z1]:n.ONE,[H1]:n.SRC_COLOR,[Xx]:n.SRC_ALPHA,[q1]:n.SRC_ALPHA_SATURATE,[X1]:n.DST_COLOR,[V1]:n.DST_ALPHA,[G1]:n.ONE_MINUS_SRC_COLOR,[Yx]:n.ONE_MINUS_SRC_ALPHA,[Y1]:n.ONE_MINUS_DST_COLOR,[W1]:n.ONE_MINUS_DST_ALPHA,[$1]:n.CONSTANT_COLOR,[K1]:n.ONE_MINUS_CONSTANT_COLOR,[Z1]:n.CONSTANT_ALPHA,[J1]:n.ONE_MINUS_CONSTANT_ALPHA};function fe(N,ae,re,be,Ae,U,Z,de,V,Me){if(N===hs){_===!0&&(ve(n.BLEND),_=!1);return}if(_===!1&&(he(n.BLEND),_=!0),N!==D1){if(N!==p||Me!==E){if((m!==Ks||T!==Ks)&&(n.blendEquation(n.FUNC_ADD),m=Ks,T=Ks),Me)switch(N){case La:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yc:n.blendFunc(n.ONE,n.ONE);break;case eg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ft("WebGLState: Invalid blending: ",N);break}else switch(N){case La:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case eg:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tg:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",N);break}y=null,x=null,A=null,v=null,M.set(0,0,0),C=0,p=N,E=Me}return}Ae=Ae||ae,U=U||re,Z=Z||be,(ae!==m||Ae!==T)&&(n.blendEquationSeparate(Pe[ae],Pe[Ae]),m=ae,T=Ae),(re!==y||be!==x||U!==A||Z!==v)&&(n.blendFuncSeparate(ee[re],ee[be],ee[U],ee[Z]),y=re,x=be,A=U,v=Z),(de.equals(M)===!1||V!==C)&&(n.blendColor(de.r,de.g,de.b,V),M.copy(de),C=V),p=N,E=!1}function ge(N,ae){N.side===wi?ve(n.CULL_FACE):he(n.CULL_FACE);let re=N.side===bn;ae&&(re=!re),pe(re),N.blending===La&&N.transparent===!1?fe(hs):fe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const be=N.stencilWrite;a.setTest(be),be&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Oe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(N){P!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),P=N)}function ye(N){N!==N1?(he(n.CULL_FACE),N!==I&&(N===j0?n.cullFace(n.BACK):N===I1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),I=N}function Fe(N){N!==k&&(H&&n.lineWidth(N),k=N)}function Oe(N,ae,re){N?(he(n.POLYGON_OFFSET_FILL),(L!==ae||z!==re)&&(L=ae,z=re,o.getReversed()&&(ae=-ae,re=-re),n.polygonOffset(ae,re))):ve(n.POLYGON_OFFSET_FILL)}function Y(N){N?he(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function qe(N){N===void 0&&(N=n.TEXTURE0+$-1),X!==N&&(n.activeTexture(N),X=N)}function Qe(N,ae,re){re===void 0&&(X===null?re=n.TEXTURE0+$-1:re=X);let be=j[re];be===void 0&&(be={type:void 0,texture:void 0},j[re]=be),(be.type!==N||be.texture!==ae)&&(X!==re&&(n.activeTexture(re),X=re),n.bindTexture(N,ae||ce[N]),be.type=N,be.texture=ae)}function F(){const N=j[X];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function _t(){try{n.compressedTexImage2D(...arguments)}catch(N){ft("WebGLState:",N)}}function Ze(){try{n.compressedTexImage3D(...arguments)}catch(N){ft("WebGLState:",N)}}function ct(){try{n.texSubImage2D(...arguments)}catch(N){ft("WebGLState:",N)}}function Re(){try{n.texSubImage3D(...arguments)}catch(N){ft("WebGLState:",N)}}function pt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){ft("WebGLState:",N)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(N){ft("WebGLState:",N)}}function te(){try{n.texStorage2D(...arguments)}catch(N){ft("WebGLState:",N)}}function R(){try{n.texStorage3D(...arguments)}catch(N){ft("WebGLState:",N)}}function w(){try{n.texImage2D(...arguments)}catch(N){ft("WebGLState:",N)}}function G(){try{n.texImage3D(...arguments)}catch(N){ft("WebGLState:",N)}}function ue(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function ie(N,ae){d[N]!==ae&&(n.pixelStorei(N,ae),d[N]=ae)}function xe(N){J.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function Se(N){Q.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Q.copy(N))}function oe(N,ae){let re=u.get(ae);re===void 0&&(re=new WeakMap,u.set(ae,re));let be=re.get(N);be===void 0&&(be=n.getUniformBlockIndex(ae,N.name),n.uniformBlockBinding(ae,be,be),re.set(N,be))}function le(N,ae,re){const Ae=u.get(ae).get(N);l[Ae]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ae,re),l[Ae]=re)}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},d={},X=null,j={},h={},l={},f=new WeakMap,g=[],S=null,_=!1,p=null,m=null,y=null,x=null,T=null,A=null,v=null,M=new $e(0,0,0),C=0,E=!1,P=null,I=null,k=null,L=null,z=null,J.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:he,disable:ve,bindFramebuffer:Ke,drawBuffers:Be,useProgram:Ye,setBlending:fe,setMaterial:ge,setFlipSided:pe,setCullFace:ye,setLineWidth:Fe,setPolygonOffset:Oe,setScissorTest:Y,activeTexture:qe,bindTexture:Qe,unbindTexture:F,compressedTexImage2D:_t,compressedTexImage3D:Ze,texImage2D:w,texImage3D:G,pixelStorei:ie,getParameter:ue,updateUBOMapping:oe,uniformBlockBinding:le,texStorage2D:te,texStorage3D:R,texSubImage2D:ct,texSubImage3D:Re,compressedTexSubImage2D:pt,compressedTexSubImage3D:Ue,scissor:xe,viewport:Se,reset:we}}function AR(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new me,c=new WeakMap,d=new Set;let h;const f=new WeakMap,g=new Set,S=new FinalizationRegistry(R=>g.delete(R));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,w){return _?new OffscreenCanvas(R,w):Tc("canvas")}function m(R,w,G){let ue=1;const ie=te(R);if((ie.width>G||ie.height>G)&&(ue=G/Math.max(ie.width,ie.height)),ue<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const xe=Math.floor(ue*ie.width),Se=Math.floor(ue*ie.height);h===void 0&&(h=p(xe,Se));const oe=w?p(xe,Se):h;return oe.width=xe,oe.height=Se,oe.getContext("2d").drawImage(R,0,0,xe,Se),Je("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+xe+"x"+Se+")."),oe}else return"data"in R&&Je("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),R;return R}function y(R){return R.generateMipmaps}function x(R){n.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(R,w,G,ue,ie,xe=!1){if(R!==null){if(n[R]!==void 0)return n[R];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Se;ue&&(Se=e.get("EXT_texture_norm16"),Se||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=w;if(w===n.RED&&(G===n.FLOAT&&(oe=n.R32F),G===n.HALF_FLOAT&&(oe=n.R16F),G===n.UNSIGNED_BYTE&&(oe=n.R8),G===n.UNSIGNED_SHORT&&Se&&(oe=Se.R16_EXT),G===n.SHORT&&Se&&(oe=Se.R16_SNORM_EXT)),w===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(oe=n.R8UI),G===n.UNSIGNED_SHORT&&(oe=n.R16UI),G===n.UNSIGNED_INT&&(oe=n.R32UI),G===n.BYTE&&(oe=n.R8I),G===n.SHORT&&(oe=n.R16I),G===n.INT&&(oe=n.R32I)),w===n.RG&&(G===n.FLOAT&&(oe=n.RG32F),G===n.HALF_FLOAT&&(oe=n.RG16F),G===n.UNSIGNED_BYTE&&(oe=n.RG8),G===n.UNSIGNED_SHORT&&Se&&(oe=Se.RG16_EXT),G===n.SHORT&&Se&&(oe=Se.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(oe=n.RG8UI),G===n.UNSIGNED_SHORT&&(oe=n.RG16UI),G===n.UNSIGNED_INT&&(oe=n.RG32UI),G===n.BYTE&&(oe=n.RG8I),G===n.SHORT&&(oe=n.RG16I),G===n.INT&&(oe=n.RG32I)),w===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),G===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),G===n.UNSIGNED_INT&&(oe=n.RGB32UI),G===n.BYTE&&(oe=n.RGB8I),G===n.SHORT&&(oe=n.RGB16I),G===n.INT&&(oe=n.RGB32I)),w===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),G===n.UNSIGNED_INT&&(oe=n.RGBA32UI),G===n.BYTE&&(oe=n.RGBA8I),G===n.SHORT&&(oe=n.RGBA16I),G===n.INT&&(oe=n.RGBA32I)),w===n.RGB&&(G===n.UNSIGNED_SHORT&&Se&&(oe=Se.RGB16_EXT),G===n.SHORT&&Se&&(oe=Se.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),w===n.RGBA){const le=xe?Ec:lt.getTransfer(ie);G===n.FLOAT&&(oe=n.RGBA32F),G===n.HALF_FLOAT&&(oe=n.RGBA16F),G===n.UNSIGNED_BYTE&&(oe=le===vt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&Se&&(oe=Se.RGBA16_EXT),G===n.SHORT&&Se&&(oe=Se.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function v(R,w){let G;return R?w===null||w===Gi||w===Po?G=n.DEPTH24_STENCIL8:w===Ei?G=n.DEPTH32F_STENCIL8:w===nl&&(G=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gi||w===Po?G=n.DEPTH_COMPONENT24:w===Ei?G=n.DEPTH_COMPONENT32F:w===nl&&(G=n.DEPTH_COMPONENT16),G}function M(R,w){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==on&&R.minFilter!==Fn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){const w=new WeakRef(R);i.get(R).__ref=w,g.add(w),S.register(R,w,w)}function E(R){const w=i.get(R).__ref;w!==void 0&&(g.delete(w),S.unregister(w))}function P(R){k(R.target)}function I(R){L(R.target)}function k(R){R.removeEventListener("dispose",P),E(R),$(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&d.delete(R)}function L(R){R.removeEventListener("dispose",I),E(R),W(R)}function z(){for(const R of g){const w=R.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):k(w))}g.clear(),d.clear()}function $(R){const w=i.get(R);if(w.__webglInit===void 0)return;const G=R.source,ue=f.get(G);if(ue){const ie=ue[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&H(R),Object.keys(ue).length===0&&f.delete(G)}i.remove(R)}function H(R){const w=i.get(R);n.deleteTexture(w.__webglTexture);const G=R.source,ue=f.get(G);delete ue[w.__cacheKey],o.memory.textures--}function W(R){const w=i.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();const G=R.depthTexture;if(G&&G.renderTarget===R&&k(G),R.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let xe=0;xe<w.__webglFramebuffer[ie].length;xe++)n.deleteFramebuffer(w.__webglFramebuffer[ie][xe]);else n.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)n.deleteFramebuffer(w.__webglFramebuffer[ie]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ue=R.textures;for(let ie=0,xe=ue.length;ie<xe;ie++){const Se=i.get(ue[ie]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),o.memory.textures--),i.remove(ue[ie])}i.remove(R)}let B=0;function X(){B=0}function j(){return B}function _e(R){B=R}function ke(){const R=B;return R>=r.maxTextures&&Je("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,R}function J(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function Q(R,w){const G=i.get(R);if(R.isVideoTexture&&pt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){const ue=R.image;if(ue===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(G,R,w);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+w)}function se(R,w){const G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){ge(G,R,w);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+w)}function ce(R,w){const G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){ge(G,R,w);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+w)}function he(R,w){const G=i.get(R);if(R.version>0&&G.__version!==R.version){pe(G,R,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+w)}const ve={[jn]:n.REPEAT,[rr]:n.CLAMP_TO_EDGE,[Sd]:n.MIRRORED_REPEAT},Ke={[on]:n.NEAREST,[ew]:n.NEAREST_MIPMAP_NEAREST,[zl]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[Lh]:n.LINEAR_MIPMAP_NEAREST,[Ir]:n.LINEAR_MIPMAP_LINEAR},Be={[rw]:n.NEVER,[ny]:n.ALWAYS,[sw]:n.LESS,[ey]:n.LEQUAL,[ow]:n.EQUAL,[ty]:n.GEQUAL,[aw]:n.GREATER,[lw]:n.NOTEQUAL};function Ye(R,w){if(w.type===Ei&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Fn||w.magFilter===Lh||w.magFilter===zl||w.magFilter===Ir||w.minFilter===Fn||w.minFilter===Lh||w.minFilter===zl||w.minFilter===Ir)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ve[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ve[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ve[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ke[w.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ke[w.minFilter]),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Be[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===on||w.minFilter!==zl&&w.minFilter!==Ir||w.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Pe(R,w){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",P),C(w));const ue=w.source;let ie=f.get(ue);ie===void 0&&(ie={},f.set(ue,ie));const xe=J(w);if(xe!==R.__cacheKey){ie[xe]===void 0&&(ie[xe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ie[xe].usedTimes++;const Se=ie[R.__cacheKey];Se!==void 0&&(ie[R.__cacheKey].usedTimes--,Se.usedTimes===0&&H(w)),R.__cacheKey=xe,R.__webglTexture=ie[xe].texture}return G}function ee(R,w,G){return Math.floor(Math.floor(R/G)/w)}function fe(R,w,G,ue){const xe=R.updateRanges;if(xe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,G,ue,w.data);else{xe.sort((N,ae)=>N.start-ae.start);let Se=0;for(let N=1;N<xe.length;N++){const ae=xe[Se],re=xe[N],be=ae.start+ae.count,Ae=ee(re.start,w.width,4),U=ee(ae.start,w.width,4);re.start<=be+1&&Ae===U&&ee(re.start+re.count-1,w.width,4)===Ae?ae.count=Math.max(ae.count,re.start+re.count-ae.start):(++Se,xe[Se]=re)}xe.length=Se+1;const oe=t.getParameter(n.UNPACK_ROW_LENGTH),le=t.getParameter(n.UNPACK_SKIP_PIXELS),we=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let N=0,ae=xe.length;N<ae;N++){const re=xe[N],be=Math.floor(re.start/4),Ae=Math.ceil(re.count/4),U=be%w.width,Z=Math.floor(be/w.width),de=Ae,V=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,U),t.pixelStorei(n.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(n.TEXTURE_2D,0,U,Z,de,V,G,ue,w.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function ge(R,w,G){let ue=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ue=n.TEXTURE_3D);const ie=Pe(R,w),xe=w.source;t.bindTexture(ue,R.__webglTexture,n.TEXTURE0+G);const Se=i.get(xe);if(xe.version!==Se.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const V=lt.getPrimaries(lt.workingColorSpace),Me=w.colorSpace===Cr?null:lt.getPrimaries(w.colorSpace),He=w.colorSpace===Cr||V===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let le=m(w.image,!1,r.maxTextureSize);le=Ue(w,le);const we=s.convert(w.format,w.colorSpace),N=s.convert(w.type);let ae=A(w.internalFormat,we,N,w.normalized,w.colorSpace,w.isVideoTexture);Ye(ue,w);let re;const be=w.mipmaps,Ae=w.isVideoTexture!==!0,U=Se.__version===void 0||ie===!0,Z=xe.dataReady,de=M(w,le);if(w.isDepthTexture)ae=v(w.format===Dr,w.type),U&&(Ae?t.texStorage2D(n.TEXTURE_2D,1,ae,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,ae,le.width,le.height,0,we,N,null));else if(w.isDataTexture)if(be.length>0){Ae&&U&&t.texStorage2D(n.TEXTURE_2D,de,ae,be[0].width,be[0].height);for(let V=0,Me=be.length;V<Me;V++)re=be[V],Ae?Z&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,re.width,re.height,we,N,re.data):t.texImage2D(n.TEXTURE_2D,V,ae,re.width,re.height,0,we,N,re.data);w.generateMipmaps=!1}else Ae?(U&&t.texStorage2D(n.TEXTURE_2D,de,ae,le.width,le.height),Z&&fe(w,le,we,N)):t.texImage2D(n.TEXTURE_2D,0,ae,le.width,le.height,0,we,N,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ae&&U&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,ae,be[0].width,be[0].height,le.depth);for(let V=0,Me=be.length;V<Me;V++)if(re=be[V],w.format!==ki)if(we!==null)if(Ae){if(Z)if(w.layerUpdates.size>0){const He=Bg(re.width,re.height,w.format,w.type);for(const Te of w.layerUpdates){const nt=re.data.subarray(Te*He/re.data.BYTES_PER_ELEMENT,(Te+1)*He/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,Te,re.width,re.height,1,we,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,re.width,re.height,le.depth,we,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,V,ae,re.width,re.height,le.depth,0,re.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,re.width,re.height,le.depth,we,N,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,V,ae,re.width,re.height,le.depth,0,we,N,re.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ae&&U&&t.texStorage2D(n.TEXTURE_2D,de,ae,be[0].width,be[0].height);for(let V=0,Me=be.length;V<Me;V++)re=be[V],w.format!==ki?we!==null?Ae?Z&&t.compressedTexSubImage2D(n.TEXTURE_2D,V,0,0,re.width,re.height,we,re.data):t.compressedTexImage2D(n.TEXTURE_2D,V,ae,re.width,re.height,0,re.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Z&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,re.width,re.height,we,N,re.data):t.texImage2D(n.TEXTURE_2D,V,ae,re.width,re.height,0,we,N,re.data)}else if(w.isDataArrayTexture)if(Ae){if(U&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,ae,le.width,le.height,le.depth),Z)if(w.layerUpdates.size>0){const V=Bg(le.width,le.height,w.format,w.type);for(const Me of w.layerUpdates){const He=le.data.subarray(Me*V/le.data.BYTES_PER_ELEMENT,(Me+1)*V/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,le.width,le.height,1,we,N,He)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,we,N,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ae,le.width,le.height,le.depth,0,we,N,le.data);else if(w.isData3DTexture)Ae?(U&&t.texStorage3D(n.TEXTURE_3D,de,ae,le.width,le.height,le.depth),Z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,we,N,le.data)):t.texImage3D(n.TEXTURE_3D,0,ae,le.width,le.height,le.depth,0,we,N,le.data);else if(w.isFramebufferTexture){if(U)if(Ae)t.texStorage2D(n.TEXTURE_2D,de,ae,le.width,le.height);else{let V=le.width,Me=le.height;for(let He=0;He<de;He++)t.texImage2D(n.TEXTURE_2D,He,ae,V,Me,0,we,N,null),V>>=1,Me>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const V=n.canvas;if(V.hasAttribute("layoutsubtree")||V.setAttribute("layoutsubtree","true"),le.parentNode!==V){V.appendChild(le),d.add(w),V.onpaint=Me=>{const He=Me.changedElements;for(const Te of d)He.includes(Te.image)&&(Te.needsUpdate=!0)},V.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,le);else{const He=n.RGBA,Te=n.RGBA,nt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,He,Te,nt,le)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(be.length>0){if(Ae&&U){const V=te(be[0]);t.texStorage2D(n.TEXTURE_2D,de,ae,V.width,V.height)}for(let V=0,Me=be.length;V<Me;V++)re=be[V],Ae?Z&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,we,N,re):t.texImage2D(n.TEXTURE_2D,V,ae,we,N,re);w.generateMipmaps=!1}else if(Ae){if(U){const V=te(le);t.texStorage2D(n.TEXTURE_2D,de,ae,V.width,V.height)}Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,N,le)}else t.texImage2D(n.TEXTURE_2D,0,ae,we,N,le);y(w)&&w.mipmapsAutoUpdate===!0&&x(ue),Se.__version=xe.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function pe(R,w,G){if(w.image.length!==6)return;const ue=Pe(R,w),ie=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);const xe=i.get(ie);if(ie.version!==xe.__version||ue===!0){t.activeTexture(n.TEXTURE0+G);const Se=lt.getPrimaries(lt.workingColorSpace),oe=w.colorSpace===Cr?null:lt.getPrimaries(w.colorSpace),le=w.colorSpace===Cr||Se===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);const we=w.isCompressedTexture||w.image[0].isCompressedTexture,N=w.image[0]&&w.image[0].isDataTexture,ae=[];for(let Te=0;Te<6;Te++)!we&&!N?ae[Te]=m(w.image[Te],!0,r.maxCubemapSize):ae[Te]=N?w.image[Te].image:w.image[Te],ae[Te]=Ue(w,ae[Te]);const re=ae[0],be=s.convert(w.format,w.colorSpace),Ae=s.convert(w.type);let U=A(w.internalFormat,be,Ae,w.normalized,w.colorSpace);const Z=w.isVideoTexture!==!0,de=xe.__version===void 0||ue===!0,V=ie.dataReady;let Me=M(w,re);Ye(n.TEXTURE_CUBE_MAP,w);let He;if(w.isDepthTexture){if(U=v(w.format===Dr,w.type),de)if(Z)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,U,re.width,re.height);else for(let Te=0;Te<6;Te++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,U,re.width,re.height,0,be,Ae,null)}else if(we){Z&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,U,re.width,re.height);for(let Te=0;Te<6;Te++){He=ae[Te].mipmaps;for(let nt=0;nt<He.length;nt++){const Et=He[nt];w.format!==ki?be!==null?Z?V&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt,0,0,Et.width,Et.height,be,Et.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt,U,Et.width,Et.height,0,Et.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt,0,0,Et.width,Et.height,be,Ae,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt,U,Et.width,Et.height,0,be,Ae,Et.data)}}}else{if(He=w.mipmaps,Z&&de){He.length>0&&Me++;const Te=te(ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,U,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(N){Z?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ae[Te].width,ae[Te].height,be,Ae,ae[Te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,U,ae[Te].width,ae[Te].height,0,be,Ae,ae[Te].data);for(let nt=0;nt<He.length;nt++){const Pt=He[nt].image[Te].image;Z?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt+1,0,0,Pt.width,Pt.height,be,Ae,Pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt+1,U,Pt.width,Pt.height,0,be,Ae,Pt.data)}}else{Z?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,be,Ae,ae[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,U,be,Ae,ae[Te]);for(let nt=0;nt<He.length;nt++){const Et=He[nt];Z?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt+1,0,0,be,Ae,Et.image[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt+1,U,be,Ae,Et.image[Te])}}}y(w)&&w.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),xe.__version=ie.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ye(R,w,G,ue,ie,xe){const Se=s.convert(G.format,G.colorSpace),oe=s.convert(G.type),le=A(G.internalFormat,Se,oe,G.normalized,G.colorSpace),we=i.get(w),N=i.get(G);if(N.__renderTarget=w,!we.__hasExternalTextures){const ae=Math.max(1,w.width>>xe),re=Math.max(1,w.height>>xe);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,xe,le,ae,re,w.depth,0,Se,oe,null):t.texImage2D(ie,xe,le,ae,re,0,Se,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Re(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ie,N.__webglTexture,0,ct(w)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,ie,N.__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(R,w,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer){const ue=w.depthTexture,ie=ue&&ue.isDepthTexture?ue.type:null,xe=v(w.stencilBuffer,ie),Se=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Re(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(w),xe,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(w),xe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,xe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,R)}else{const ue=w.textures;for(let ie=0;ie<ue.length;ie++){const xe=ue[ie],Se=s.convert(xe.format,xe.colorSpace),oe=s.convert(xe.type),le=A(xe.internalFormat,Se,oe,xe.normalized,xe.colorSpace);Re(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(w),le,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(w),le,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,le,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(R,w,G){const ue=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=i.get(w.depthTexture);ie.__renderTarget=w;const xe=ue?w.depthTexture.image[0]:w.depthTexture.image;(!ie.__webglTexture||xe.width!==w.width||xe.height!==w.height)&&(xe.width=w.width,xe.height=w.height,w.depthTexture.needsUpdate=!0),ue?he(w.depthTexture,0):Q(w.depthTexture,0);const Se=ie.__webglTexture,oe=ct(w),le=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,we=w.depthTexture.format===Dr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Xr)Re(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,le,Se,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,we,le,Se,0);else if(w.depthTexture.format===Dr)Re(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,le,Se,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,we,le,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Y(R){const w=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const ue=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ue){const ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ue.removeEventListener("dispose",ie)};ue.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=ue}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let ue=0;ue<6;ue++)Oe(w.__webglFramebuffer[ue],R,ue);else R.texture.mipmaps.length>0?Oe(w.__webglFramebuffer[0],R,0):Oe(w.__webglFramebuffer,R,0);else if(G){w.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ue]),w.__webglDepthbuffer[ue]===void 0)w.__webglDepthbuffer[ue]=n.createRenderbuffer(),Fe(w.__webglDepthbuffer[ue],R,!1);else{const ie=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,xe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Fe(w.__webglDepthbuffer,R,!1);else{const ie=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,xe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(R,w,G){const ue=i.get(R);w!==void 0&&ye(ue.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Y(R)}function Qe(R){const w=R.texture,G=i.get(R),ue=i.get(w);R.addEventListener("dispose",I),C(R);const ie=R.textures,xe=R.isWebGLCubeRenderTarget===!0,Se=ie.length>1;if(Se||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=w.version,o.memory.textures++),xe){G.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(w.mipmaps.length>0){G.__webglFramebuffer[oe]=[];for(let le=0;le<w.mipmaps.length;le++)G.__webglFramebuffer[oe][le]=n.createFramebuffer()}else G.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let oe=0;oe<w.mipmaps.length;oe++)G.__webglFramebuffer[oe]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Se)for(let oe=0,le=ie.length;oe<le;oe++){const we=i.get(ie[oe]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Re(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let oe=0;oe<ie.length;oe++){const le=ie[oe];G.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[oe]);const we=s.convert(le.format,le.colorSpace),N=s.convert(le.type),ae=A(le.internalFormat,we,N,le.normalized,le.colorSpace,R.isXRRenderTarget===!0),re=ct(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,ae,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,G.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),Ye(n.TEXTURE_CUBE_MAP,w);for(let oe=0;oe<6;oe++)if(w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)ye(G.__webglFramebuffer[oe][le],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,le);else ye(G.__webglFramebuffer[oe],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);y(w)?x(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let oe=0,le=ie.length;oe<le;oe++){const we=ie[oe],N=i.get(we);let ae=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ae=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,N.__webglTexture),Ye(ae,we),ye(G.__webglFramebuffer,R,we,n.COLOR_ATTACHMENT0+oe,ae,0),y(we)&&x(ae)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,ue.__webglTexture),Ye(oe,w),w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)ye(G.__webglFramebuffer[le],R,w,n.COLOR_ATTACHMENT0,oe,le);else ye(G.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,oe,0);y(w)?x(oe):w.mipmaps.length>0&&n.texParameteri(oe,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Y(R)}function F(R){const w=R.textures;for(let G=0,ue=w.length;G<ue;G++){const ie=w[G];if(y(ie)&&ie.mipmapsAutoUpdate===!0){const xe=T(R),Se=i.get(ie).__webglTexture;t.bindTexture(xe,Se),x(xe),t.unbindTexture()}}}const _t=[];function Ze(R){if(R.samples>0){if(Re(R)===!1){const w=R.textures,G=R.width,ue=R.height;let ie=n.COLOR_BUFFER_BIT;const xe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(R),oe=w.length>1;if(oe)for(let we=0;we<w.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let we=0;we<w.length;we++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[we]);const N=i.get(w[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,G,ue,0,0,G,ue,ie,n.NEAREST),l===!0&&(_t.length=0,_t.push(n.COLOR_ATTACHMENT0+we),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&_t.push(xe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let we=0;we<w.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Se.__webglColorRenderbuffer[we]);const N=i.get(w[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ct(R){return Math.min(r.maxSamples,R.samples)}function Re(R){const w=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function pt(R){const w=o.render.frame;c.get(R)!==w&&(c.set(R,w),R.update())}function Ue(R,w){const G=R.colorSpace,ue=R.format,ie=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==wc&&G!==Cr&&(lt.getTransfer(G)===vt?(ue!==ki||ie!==$n)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",G)),w}function te(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=ke,this.resetTextureUnits=X,this.getTextureUnits=j,this.setTextureUnits=_e,this.setTexture2D=Q,this.setTexture2DArray=se,this.setTexture3D=ce,this.setTextureCube=he,this.rebindTextures=qe,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Re,this.dispose=z}function bR(n,e){function t(i,r=Cr){let s;const o=lt.getTransfer(r);if(i===$n)return n.UNSIGNED_BYTE;if(i===um)return n.UNSIGNED_SHORT_4_4_4_4;if(i===cm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zx)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Jx)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$x)return n.BYTE;if(i===Kx)return n.SHORT;if(i===nl)return n.UNSIGNED_SHORT;if(i===lm)return n.INT;if(i===Gi)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===Rn)return n.HALF_FLOAT;if(i===Qx)return n.ALPHA;if(i===jx)return n.RGB;if(i===ki)return n.RGBA;if(i===Xr)return n.DEPTH_COMPONENT;if(i===Dr)return n.DEPTH_STENCIL;if(i===hm)return n.RED;if(i===fm)return n.RED_INTEGER;if(i===Ms)return n.RG;if(i===dm)return n.RG_INTEGER;if(i===pm)return n.RGBA_INTEGER;if(i===zu||i===Hu||i===Gu||i===Vu)if(o===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===zu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===zu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wd||i===Ed||i===Td||i===Ad)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===wd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ed)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Td)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ad)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bd||i===Rd||i===Cd||i===Pd||i===Ld||i===Mc||i===Nd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===bd||i===Rd)return o===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Cd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pd)return s.COMPRESSED_R11_EAC;if(i===Ld)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Mc)return s.COMPRESSED_RG11_EAC;if(i===Nd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Id||i===Dd||i===Ud||i===Fd||i===Od||i===kd||i===Bd||i===zd||i===Hd||i===Gd||i===Vd||i===Wd||i===Xd||i===Yd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Id)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ud)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Od)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qd||i===$d||i===Kd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===qd)return o===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$d)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zd||i===Jd||i===Sc||i===Qd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Zd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Jd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Po?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const RR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,CR=`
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

}`;class PR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new gy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Zn({vertexShader:RR,fragmentShader:CR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class LR extends Ts{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,d=null,h=null,f=null,g=null;const S=typeof XRWebGLBinding<"u",_=new PR,p={},m=t.getContextAttributes();let y=null,x=null;const T=[],A=[],v=new me;let M=null,C=null;const E=new qn;E.viewport=new Ut;const P=new qn;P.viewport=new Ut;const I=[E,P],k=new HE;let L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Q=T[J];return Q===void 0&&(Q=new kh,T[J]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(J){let Q=T[J];return Q===void 0&&(Q=new kh,T[J]=Q),Q.getGripSpace()},this.getHand=function(J){let Q=T[J];return Q===void 0&&(Q=new kh,T[J]=Q),Q.getHandSpace()};function $(J){const Q=A.indexOf(J.inputSource);if(Q===-1)return;const se=T[Q];se!==void 0&&(se.update(J.inputSource,J.frame,u||o),se.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",W);for(let J=0;J<T.length;J++){const Q=A[J];Q!==null&&(A[J]=null,T[J].disconnect(Q))}L=null,z=null,_.reset();for(const J in p)delete p[J];if(e.setRenderTarget(y),f=null,h=null,d=null,r=null,x=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),C!==null){const J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",H),r.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ce=null,he=null;m.depth&&(he=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=m.stencil?Dr:Xr,ce=m.stencil?Po:Gi);const ve={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(ve),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new Cn(h.textureWidth,h.textureHeight,{format:ki,type:$n,depthTexture:new No(h.textureWidth,h.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Cn(f.framebufferWidth,f.framebufferHeight,{format:ki,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),ke.setContext(r),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(J){for(let Q=0;Q<J.removed.length;Q++){const se=J.removed[Q],ce=A.indexOf(se);ce>=0&&(A[ce]=null,T[ce].disconnect(se))}for(let Q=0;Q<J.added.length;Q++){const se=J.added[Q];let ce=A.indexOf(se);if(ce===-1){for(let ve=0;ve<T.length;ve++)if(ve>=A.length){A.push(se),ce=ve;break}else if(A[ve]===null){A[ve]=se,ce=ve;break}if(ce===-1)break}const he=T[ce];he&&he.connect(se)}}function B(J,Q){Q===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Q.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let Q=J.near,se=J.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(se=_.depthFar)),k.near=P.near=E.near=Q,k.far=P.far=E.far=se,(L!==k.near||z!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),L=k.near,z=k.far),k.layers.mask=J.layers.mask|6,E.layers.mask=k.layers.mask&-5,P.layers.mask=k.layers.mask&-3;const ce=J.parent,he=k.cameras;B(k,ce);for(let ve=0;ve<he.length;ve++)B(he[ve],ce);k.projectionMatrix.copy(E.projectionMatrix),k.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),X(J,k,ce)};function X(J,Q,se){se===null?J.matrix.copy(Q.matrixWorld):(J.matrix.copy(se.matrixWorld),J.matrix.invert(),J.matrix.multiply(Q.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Q.projectionMatrix),J.projectionMatrixInverse.copy(Q.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=rl*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(k)},this.getCameraTexture=function(J){return p[J]};let j=null;function _e(J,Q){if(c=Q.getViewerPose(u||o),g=Q,c!==null){const se=c.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ce=!1;se.length!==k.cameras.length&&(k.cameras.length=0,ce=!0);for(let Be=0;Be<se.length;Be++){const Ye=se[Be];let Pe=null;if(f!==null)Pe=f.getViewport(Ye);else{const fe=d.getViewSubImage(h,Ye);Pe=fe.viewport,Be===0&&(e.setRenderTargetTextures(x,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(x))}let ee=I[Be];ee===void 0&&(ee=new qn,ee.layers.enable(Be),ee.viewport=new Ut,I[Be]=ee),ee.matrix.fromArray(Ye.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Ye.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Be===0&&(k.matrix.copy(ee.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ce===!0&&k.cameras.push(ee)}const he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){d=i.getBinding();const Be=d.getDepthInformation(se[0]);Be&&Be.isValid&&Be.texture&&_.init(Be,r.renderState)}if(he&&he.includes("camera-access")&&S){e.state.unbindTexture(),d=i.getBinding();for(let Be=0;Be<se.length;Be++){const Ye=se[Be].camera;if(Ye){let Pe=p[Ye];Pe||(Pe=new gy,p[Ye]=Pe);const ee=d.getCameraImage(Ye);Pe.sourceTexture=ee}}}}for(let se=0;se<T.length;se++){const ce=A[se],he=T[se];ce!==null&&he!==void 0&&he.update(ce,Q,u||o)}j&&j(J,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}const ke=new Ny;ke.setAnimationLoop(_e),this.setAnimationLoop=function(J){j=J},this.dispose=function(){}}}const NR=new St,Gy=new je;Gy.set(-1,0,0,0,1,0,0,0,1);function IR(n,e){function t(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function i(_,p){p.color.getRGB(_.fogColor.value,Ay(n)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function r(_,p,m,y,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(_,p):p.isMeshLambertMaterial?(s(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(_,p),d(_,p)):p.isMeshPhongMaterial?(s(_,p),c(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(_,p),h(_,p),p.isMeshPhysicalMaterial&&f(_,p,x)):p.isMeshMatcapMaterial?(s(_,p),g(_,p)):p.isMeshDepthMaterial?s(_,p):p.isMeshDistanceMaterial?(s(_,p),S(_,p)):p.isMeshNormalMaterial?s(_,p):p.isLineBasicMaterial?(o(_,p),p.isLineDashedMaterial&&a(_,p)):p.isPointsMaterial?l(_,p,m,y):p.isSpriteMaterial?u(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,t(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===bn&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,t(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===bn&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,t(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,t(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);const m=e.get(p),y=m.envMap,x=m.envMapRotation;y&&(_.envMap.value=y,_.envMapRotation.value.setFromMatrix4(NR.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Gy),_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,_.aoMapTransform))}function o(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform))}function a(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,m,y){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*m,_.scale.value=y*.5,p.map&&(_.map.value=p.map,t(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function u(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function d(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function h(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function f(_,p,m){_.ior.value=p.ior,p.diffuseRoughness>0&&(_.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.retroreflectivity>0&&(_.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=m.texture,_.transmissionSamplerSize.value.set(m.width,m.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,p){p.matcap&&(_.matcap.value=p.matcap)}function S(_,p){const m=e.get(p).light;_.referencePosition.value.setFromMatrixPosition(m.matrixWorld),_.nearDistance.value=m.shadow.camera.near,_.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function DR(n,e,t,i){let r={},s={};function o(m,y){const x=y.program;i.uniformBlockBinding(m,x,r[m.id])}function a(m,y){let x=r[m.id];x===void 0&&(g(m),x=l(m),r[m.id]=x,m.addEventListener("dispose",_));const T=y.program;i.updateUBOMapping(m,T);const A=e.render.frame;s[m.id]!==A&&(u(m),s[m.id]=A)}function l(m){const y=n.createBuffer(),x=m.__size,T=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,T),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function u(m){const y=r[m.id],x=m.uniforms,T=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,v=x.length;A<v;A++){const M=x[A];if(Array.isArray(M))for(let C=0,E=M.length;C<E;C++)c(M[C],A,C,T);else c(M,A,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(m,y,x,T){if(h(m,y,x,T)===!0){const A=m.__offset,v=m.value;if(Array.isArray(v)){let M=0;for(let C=0;C<v.length;C++){const E=v[C],P=S(E,!0);d(E,m.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,m.__data)}}function d(m,y,x){typeof m=="number"||typeof m=="boolean"?y[x]=m:m.isMatrix3?(y[x]=m.elements[0],y[x+1]=m.elements[1],y[x+2]=m.elements[2],y[x+3]=0,y[x+4]=m.elements[3],y[x+5]=m.elements[4],y[x+6]=m.elements[5],y[x+7]=0,y[x+8]=m.elements[6],y[x+9]=m.elements[7],y[x+10]=m.elements[8],y[x+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-x),x):m.toArray(y,x)}function h(m,y,x,T){const A=m.value,v=y+"_"+x;if(Array.isArray(A)){T[v]===void 0&&(T[v]=[]);const M=T[v];let C=!1;for(let E=0;E<A.length;E++)f(A[E],M,E)===!0&&(C=!0);return C}return f(A,T,v)}function f(m,y,x){if(y[x]===void 0)return typeof m=="number"||typeof m=="boolean"?y[x]=m:ArrayBuffer.isView(m)?y[x]=m.slice():y[x]=m.clone(),!0;{const T=y[x];if(typeof m=="number"||typeof m=="boolean"){if(T!==m)return y[x]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(T.equals(m)===!1)return T.copy(m),!0}}return!1}function g(m){const y=m.uniforms;let x=0;const T=16;for(let v=0,M=y.length;v<M;v++){const C=Array.isArray(y[v])?y[v]:[y[v]];for(let E=0,P=C.length;E<P;E++){const I=C[E],k=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(y[v])||Array.isArray(I.value);let z=x;for(let H=0,W=k.length;H<W;H++){const B=k[H],X=S(B,L),j=x%T,_e=j%X.boundary,ke=j+_e;x+=_e,ke!==0&&T-ke<X.storage&&(x+=T-ke),H===0&&(z=x),x+=X.storage}const $=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new $((x-z)/Float32Array.BYTES_PER_ELEMENT),I.__offset=z}}const A=x%T;return A>0&&(x+=T-A),m.__size=x,m.__cache={},this}function S(m,y){const x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=16,x.storage=48):m.isMatrix4?(x.boundary=16,x.storage=64):m.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(x.boundary=16,x.storage=m.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function _(m){const y=m.target;y.removeEventListener("dispose",_),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:p}}const UR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ii=null;function FR(){return Ii===null&&(Ii=new dy(UR,16,16,Ms,Rn),Ii.name="DFG_LUT",Ii.minFilter=Fn,Ii.magFilter=Fn,Ii.wrapS=rr,Ii.wrapT=rr,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}class OR{constructor(e={}){const{canvas:t=cw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=$n}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const S=f,_=new Set([pm,dm,fm]),p=new Set([$n,Gi,nl,Po,um,cm]),m=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let T=null,A=null;const v=[],M=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=or,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let P=!1,I=null,k=null,L=null,z=null;this._outputColorSpace=Yn;let $=0,H=0,W=null,B=-1,X=null;const j=new Ut,_e=new Ut;let ke=null;const J=new $e(0);let Q=0,se=t.width,ce=t.height,he=1,ve=null,Ke=null;const Be=new Ut(0,0,se,ce),Ye=new Ut(0,0,se,ce);let Pe=!1;const ee=new ol,fe=new Mm;let ge=!1,pe=!1;const ye=new St,Fe=new D,Oe=new Ut,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function Qe(){return W===null?he:1}let F=i;function _t(b,O){return t.getContext(b,O)}let Ze,ct,Re,pt,Ue,te,R,w,G,ue,ie,xe,Se,oe,le,we,N,ae,re,be,Ae,U,Z;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tm}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Te,!1),F===null){const O="webgl2";if(F=_t(O,b),F===null)throw _t(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(b){throw t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ft("WebGLRenderer: "+b.message),b}function de(){Ze=new z2(F),Ze.init(),Ae=new bR(F,Ze),ct=new C2(F,Ze,e,Ae),Re=new TR(F,Ze),ct.reversedDepthBuffer&&h&&Re.buffers.depth.setReversed(!0),k=F.createFramebuffer(),L=F.createFramebuffer(),z=F.createFramebuffer(),pt=new V2(F),Ue=new hR,te=new AR(F,Ze,Re,Ue,ct,Ae,pt),R=new B2(E),w=new XE(F),U=new b2(F,w),G=new H2(F,w,pt,U),ue=new X2(F,G,w,U,pt),ae=new W2(F,ct,te),le=new P2(Ue),ie=new cR(E,R,Ze,ct,U,le),xe=new IR(E,Ue),Se=new dR,oe=new xR(Ze),N=new A2(E,R,Re,ue,g,l),we=new ER(E,ue,ct),Z=new DR(F,pt,ct,Re),re=new R2(F,Ze,pt),be=new G2(F,Ze,pt),pt.programs=ie.programs,E.capabilities=ct,E.extensions=Ze,E.properties=Ue,E.renderLists=Se,E.shadowMap=we,E.state=Re,E.info=pt}S!==$n&&(C=new q2(S,t.width,t.height,a,r,s));const V=new LR(E,F);this.xr=V,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const b=Ze.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ze.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(b){b!==void 0&&(he=b,this.setSize(se,ce,!1))},this.getSize=function(b){return b.set(se,ce)},this.setSize=function(b,O,ne=!0){if(V.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}se=b,ce=O,t.width=Math.floor(b*he),t.height=Math.floor(O*he),ne===!0&&(t.style.width=b+"px",t.style.height=O+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(se*he,ce*he).floor()},this.setDrawingBufferSize=function(b,O,ne){se=b,ce=O,he=ne,t.width=Math.floor(b*ne),t.height=Math.floor(O*ne),this.setViewport(0,0,b,O)},this.setEffects=function(b){if(S===$n){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let O=0;O<b.length;O++)if(b[O].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(j)},this.getViewport=function(b){return b.copy(Be)},this.setViewport=function(b,O,ne,q){b.isVector4?Be.set(b.x,b.y,b.z,b.w):Be.set(b,O,ne,q),Re.viewport(j.copy(Be).multiplyScalar(Qe()).round())},this.getScissor=function(b){return b.copy(Ye)},this.setScissor=function(b,O,ne,q){b.isVector4?Ye.set(b.x,b.y,b.z,b.w):Ye.set(b,O,ne,q),Re.scissor(_e.copy(Ye).multiplyScalar(Qe()).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(b){Re.setScissorTest(Pe=b)},this.setOpaqueSort=function(b){ve=b},this.setTransparentSort=function(b){Ke=b},this.getClearColor=function(b){return b.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,ne=!0){let q=0;if(b){let K=!1;if(W!==null){const Le=W.texture.format;K=_.has(Le)}if(K){const Le=W.texture.type,Ge=p.has(Le),Ce=N.getClearColor(),De=N.getClearAlpha(),Xe=Ce.r,tt=Ce.g,ot=Ce.b;Ge?(m[0]=Xe,m[1]=tt,m[2]=ot,m[3]=De,F.clearBufferuiv(F.COLOR,0,m)):(y[0]=Xe,y[1]=tt,y[2]=ot,y[3]=De,F.clearBufferiv(F.COLOR,0,y))}else q|=F.COLOR_BUFFER_BIT}O&&(q|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),I=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),N.dispose(),Se.dispose(),oe.dispose(),te.dispose(),Ue.dispose(),R.dispose(),ue.dispose(),G.dispose(),U.dispose(),Z.dispose(),ie.dispose(),V.dispose(),V.removeEventListener("sessionstart",Xi),V.removeEventListener("sessionend",Pi),Wt.stop()};function Me(b){b.preventDefault(),Ac("WebGLRenderer: Context Lost."),P=!0}function He(){Ac("WebGLRenderer: Context Restored."),P=!1;const b=pt.autoReset,O=we.enabled,ne=we.autoUpdate,q=we.needsUpdate,K=we.type;de(),pt.autoReset=b,we.enabled=O,we.autoUpdate=ne,we.needsUpdate=q,we.type=K}function Te(b){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function nt(b){const O=b.target;O.removeEventListener("dispose",nt),Et(O)}function Et(b){Pt(b),Ue.remove(b)}function Pt(b){const O=Ue.get(b).programs;O!==void 0&&(O.forEach(function(ne){ie.releaseProgram(ne)}),b.isShaderMaterial&&ie.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,ne,q,K,Le){O===null&&(O=Y);const Ge=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ce=eM(b,O,ne,q,K);Re.setMaterial(q,Ge);let De=ne.index,Xe=1;if(q.wireframe===!0){if(De=G.getWireframeAttribute(ne),De===void 0)return;Xe=2}const tt=ne.drawRange,ot=ne.attributes.position;let Ve=tt.start*Xe,at=(tt.start+tt.count)*Xe;Le!==null&&(Ve=Math.max(Ve,Le.start*Xe),at=Math.min(at,(Le.start+Le.count)*Xe)),De!==null?(Ve=Math.max(Ve,0),at=Math.min(at,De.count)):ot!=null&&(Ve=Math.max(Ve,0),at=Math.min(at,ot.count));const Xt=at-Ve;if(Xt<0||Xt===1/0)return;U.setup(K,q,Ce,ne,De);let Tt,wt=re;if(De!==null&&(Tt=w.get(De),wt=be,wt.setIndex(Tt)),K.isMesh)q.wireframe===!0?(Re.setLineWidth(q.wireframeLinewidth*Qe()),wt.setMode(F.LINES)):wt.setMode(F.TRIANGLES);else if(K.isLine){let cn=q.linewidth;cn===void 0&&(cn=1),Re.setLineWidth(cn*Qe()),K.isLineSegments?wt.setMode(F.LINES):K.isLineLoop?wt.setMode(F.LINE_LOOP):wt.setMode(F.LINE_STRIP)}else K.isPoints?wt.setMode(F.POINTS):K.isSprite&&wt.setMode(F.TRIANGLES);if(K.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))wt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const cn=K._multiDrawStarts,We=K._multiDrawCounts,Mn=K._multiDrawCount,mt=De?w.get(De).bytesPerElement:1,Zr=Ue.get(q).currentProgram.getUniforms();for(let hn=0;hn<Mn;hn++)Zr.setValue(F,"_gl_DrawID",hn),wt.render(cn[hn]/mt,We[hn])}else if(K.isInstancedMesh)wt.renderInstances(Ve,Xt,K.count);else if(ne.isInstancedBufferGeometry){const cn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,We=Math.min(ne.instanceCount,cn);wt.renderInstances(Ve,Xt,We)}else wt.render(Ve,Xt)};function Vt(b,O,ne,q){I!==null&&b.isNodeMaterial&&I.setObject(q,b),ge===!0&&le.setState(b,ne,!1),b.transparent===!0&&b.side===wi&&b.forceSinglePass===!1?(b.side=bn,b.needsUpdate=!0,Go(b,O,q),b.side=ys,b.needsUpdate=!0,Go(b,O,q),b.side=wi):Go(b,O,q)}this.compile=function(b,O,ne=null){ne===null&&(ne=b),I!==null&&I.renderStart(b,O,ne),A=oe.get(ne),A.init(O),M.push(A),ne.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(A.pushLight(K),K.castShadow&&A.pushShadow(K))}),b!==ne&&b.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(A.pushLight(K),K.castShadow&&A.pushShadow(K))}),A.setupLights(),I!==null&&I.updateLights(A.state.lightsArray),pe=this.localClippingEnabled,ge=le.init(this.clippingPlanes,pe),ge===!0&&le.setGlobalState(this.clippingPlanes,O),I!==null&&we.render(A.state.shadowsArray,ne,O);const q=new Set;return b.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Le=K.material;if(Le)if(Array.isArray(Le))for(let Ge=0;Ge<Le.length;Ge++){const Ce=Le[Ge];Vt(Ce,ne,O,K),q.add(Ce)}else Vt(Le,ne,O,K),q.add(Le)}),A=M.pop(),I!==null&&I.renderEnd(),q},this.compileAsync=function(b,O,ne=null){const q=this.compile(b,O,ne);return new Promise(K=>{function Le(){if(q.forEach(function(Ge){const De=Ue.get(Ge).currentProgram;(De===void 0||De.isReady())&&q.delete(Ge)}),q.size===0){K(b);return}setTimeout(Le,10)}Ze.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let yn=null;function Hn(b){yn&&yn(b)}function Xi(){Wt.stop()}function Pi(){Wt.start()}const Wt=new Ny;Wt.setAnimationLoop(Hn),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(b){yn=b,V.setAnimationLoop(b),b===null?Wt.stop():Wt.start()},V.addEventListener("sessionstart",Xi),V.addEventListener("sessionend",Pi),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(b,O);const ne=V.enabled===!0&&V.isPresenting===!0,q=C!==null&&(W===null||ne)&&C.begin(E,W);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(V.cameraAutoUpdate===!0&&V.updateCamera(O),O=V.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,O,W),A=oe.get(b,M.length),A.init(O),A.state.textureUnits=te.getTextureUnits(),M.push(A),ye.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?fe.setFromArrayCamera(O):ee.setFromProjectionMatrix(ye,Ti,O.reversedDepth),pe=this.localClippingEnabled,ge=le.init(this.clippingPlanes,pe),T=Se.get(b,v.length),T.init(),v.push(T),this.info.render.frame++,V.enabled===!0&&V.isPresenting===!0){const Ge=E.xr.getDepthSensingMesh();Ge!==null&&Gn(Ge,O,-1/0,E.sortObjects)}Gn(b,O,0,E.sortObjects),T.finish(),I!==null&&I.updateLights(A.state.lightsArray),E.sortObjects===!0&&T.sort(ve,Ke),qe=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,qe&&N.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),ge===!0&&le.beginShadows();const K=A.state.shadowsArray;if(we.render(K,b,O),ge===!0&&le.endShadows(),(q&&C.hasRenderPass())===!1){const Ge=T.opaque,Ce=T.transmissive;if(A.setupLights(),O.isArrayCamera){const De=O.cameras;if(Ce.length>0)for(let Xe=0,tt=De.length;Xe<tt;Xe++){const ot=De[Xe];ni(Ge,Ce,b,ot)}qe&&N.render(b);for(let Xe=0,tt=De.length;Xe<tt;Xe++){const ot=De[Xe];hi(T,b,ot,ot.viewport)}}else Ce.length>0&&ni(Ge,Ce,b,O),qe&&N.render(b),hi(T,b,O)}W!==null&&H===0&&(te.updateMultisampleRenderTarget(W),te.updateRenderTargetMipmap(W)),q&&C.end(E),b.isScene===!0&&b.onAfterRender(E,b,O),U.resetDefaultState(),B=-1,X=null,M.pop(),M.length>0?(A=M[M.length-1],te.setTextureUnits(A.state.textureUnits),ge===!0&&le.setGlobalState(E.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,I!==null&&I.renderEnd()};function Gn(b,O,ne,q){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)ne=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){const Ge=O.isArrayCamera?fe:ee;if(!b.frustumCulled||b.intersectsFrustum(Ge)){q&&Oe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ye);const Ce=ue.update(b),De=b.material;De.visible&&T.push(b,Ce,De,ne,Oe.z,null,O)}}else if(b.isMesh||b.isLine||b.isPoints){const Ge=O.isArrayCamera?fe:ee;if(!b.frustumCulled||b.intersectsFrustum(Ge)){const Ce=ue.update(b),De=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Oe.copy(b.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Oe.copy(Ce.boundingSphere.center)),Oe.applyMatrix4(b.matrixWorld).applyMatrix4(ye)),Array.isArray(De)){const Xe=Ce.groups;for(let tt=0,ot=Xe.length;tt<ot;tt++){const Ve=Xe[tt],at=De[Ve.materialIndex];at&&at.visible&&T.push(b,Ce,at,ne,Oe.z,Ve,O)}}else De.visible&&T.push(b,Ce,De,ne,Oe.z,null,O)}}}const Le=b.children;for(let Ge=0,Ce=Le.length;Ge<Ce;Ge++)Gn(Le[Ge],O,ne,q)}function hi(b,O,ne,q){const{opaque:K,transmissive:Le,transparent:Ge}=b;A.setupLightsView(ne),ge===!0&&le.setGlobalState(E.clippingPlanes,ne),q&&Re.viewport(j.copy(q)),K.length>0&&fi(K,O,ne),Le.length>0&&fi(Le,O,ne),Ge.length>0&&fi(Ge,O,ne),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function ni(b,O,ne,q){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[q.id]===void 0){const Ve=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[q.id]=new Cn(1,1,{generateMipmaps:!0,type:Ve?Rn:$n,minFilter:Ir,samples:Math.max(4,ct.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}const Le=A.state.transmissionRenderTarget[q.id],Ge=q.viewport||j;Le.setSize(Ge.z*E.transmissionResolutionScale,Ge.w*E.transmissionResolutionScale);const Ce=E.getRenderTarget(),De=E.getActiveCubeFace(),Xe=E.getActiveMipmapLevel();E.setRenderTarget(Le),E.getClearColor(J),Q=E.getClearAlpha(),Q<1&&E.setClearColor(16777215,.5),E.clear(),qe&&N.render(ne);const tt=E.toneMapping;E.toneMapping=or;const ot=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),A.setupLightsView(q),ge===!0&&le.setGlobalState(E.clippingPlanes,q),fi(b,ne,q),te.updateMultisampleRenderTarget(Le),te.updateRenderTargetMipmap(Le),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let at=0,Xt=O.length;at<Xt;at++){const Tt=O[at],{object:wt,geometry:cn,material:We,group:Mn}=Tt;if(We.side===wi&&wt.layers.test(q.layers)){const mt=We.side;We.side=bn,We.needsUpdate=!0,Om(wt,ne,q,cn,We,Mn),We.side=mt,We.needsUpdate=!0,Ve=!0}}Ve===!0&&(te.updateMultisampleRenderTarget(Le),te.updateRenderTargetMipmap(Le))}E.setRenderTarget(Ce,De,Xe),E.setClearColor(J,Q),ot!==void 0&&(q.viewport=ot),E.toneMapping=tt}function fi(b,O,ne){const q=O.isScene===!0?O.overrideMaterial:null;for(let K=0,Le=b.length;K<Le;K++){const Ge=b[K],{object:Ce,geometry:De,group:Xe}=Ge;let tt=Ge.material;tt.allowOverride===!0&&q!==null&&(tt=q),Ce.layers.test(ne.layers)&&Om(Ce,O,ne,De,tt,Xe)}}function Om(b,O,ne,q,K,Le){I!==null&&K.isNodeMaterial&&I.setObject(b,K),b.onBeforeRender(E,O,ne,q,K,Le),b.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),K.onBeforeRender(E,O,ne,q,b,Le),K.transparent===!0&&K.side===wi&&K.forceSinglePass===!1?(K.side=bn,K.needsUpdate=!0,E.renderBufferDirect(ne,O,q,K,b,Le),K.side=ys,K.needsUpdate=!0,E.renderBufferDirect(ne,O,q,K,b,Le),K.side=wi):E.renderBufferDirect(ne,O,q,K,b,Le),b.onAfterRender(E,O,ne,q,K,Le)}function km(b){let O=0;for(const ne of b)ne.texture!==null&&O++;return O}function Go(b,O,ne){O.isScene!==!0&&(O=Y);const q=Ue.get(b),K=A.state.lights,Le=A.state.shadowsArray,Ge=K.state.version,Ce=ie.getParameters(b,K.state,Le,O,ne,A.state.lightProbeGridArray),De=ie.getProgramCacheKey(Ce);let Xe=q.programs;q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;const tt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;q.envMap=R.get(b.envMap||q.environment,tt),q.envMapRotation=q.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Xe===void 0&&(b.addEventListener("dispose",nt),Xe=new Map,q.programs=Xe,q.programVariants=new Map);let ot=Xe.get(De);if(ot!==void 0){if(q.currentProgram===ot&&q.lightsStateVersion===Ge)return zm(b,Ce),ot}else Ce.uniforms=ie.getUniforms(b),I!==null&&b.isNodeMaterial&&I.build(b,ne,Ce),b.onBeforeCompile(Ce,E),ot=ie.acquireProgram(Ce,De),Xe.set(De,ot),q.uniforms=Ce.uniforms;const Ve=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ve.clippingPlanes=le.uniform),zm(b,Ce),q.needsLights=nM(b),q.lightsStateVersion=Ge,q.needsLights&&(Ve.ambientLightColor.value=K.state.ambient,Ve.lightProbe.value=K.state.probe,Ve.sunLights.value=K.state.sun,Ve.sunLightShadows.value=K.state.sunShadow,Ve.directionalLights.value=K.state.directional,Ve.directionalLightShadows.value=K.state.directionalShadow,Ve.spotLights.value=K.state.spot,Ve.spotLightShadows.value=K.state.spotShadow,Ve.rectAreaLights.value=K.state.rectArea,Ve.ltc_1.value=K.state.rectAreaLTC1,Ve.ltc_2.value=K.state.rectAreaLTC2,Ve.pointLights.value=K.state.point,Ve.pointLightShadows.value=K.state.pointShadow,Ve.hemisphereLights.value=K.state.hemi,Ve.sunShadowMatrix.value=K.state.sunShadowMatrix,Ve.sunShadowCascade.value=K.state.sunShadowCascade,Ve.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ve.spotLightMatrix.value=K.state.spotLightMatrix,Ve.spotLightMap.value=K.state.spotLightMap,Ve.pointShadowMatrix.value=K.state.pointShadowMatrix),q.numLightProbeGrids=km(A.state.lightProbeGridArray),q.currentProgram=ot,q.uniformsList=null,ot}function jy(b,O,ne,q,K){const Le=Ue.get(b),Ge=Le.currentProgram.id+","+q+","+K;let Ce=Le.programVariants.get(Ge);return Ce===void 0?(Ce=Go(b,O,ne),Le.programVariants.set(Ge,Ce)):(Le.currentProgram=Ce,Le.uniformsList=null,Le.outputColorSpace=q,Le.toneMapping=K),Ce}function Bm(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=Yu.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function zm(b,O){const ne=Ue.get(b);ne.outputColorSpace=O.outputColorSpace,ne.batching=O.batching,ne.batchingColor=O.batchingColor,ne.instancing=O.instancing,ne.instancingColor=O.instancingColor,ne.instancingMorph=O.instancingMorph,ne.skinning=O.skinning,ne.morphTargets=O.morphTargets,ne.morphNormals=O.morphNormals,ne.morphColors=O.morphColors,ne.morphTargetsCount=O.morphTargetsCount,ne.numClippingPlanes=O.numClippingPlanes,ne.numIntersection=O.numClipIntersection,ne.vertexAlphas=O.vertexAlphas,ne.vertexTangents=O.vertexTangents,ne.toneMapping=O.toneMapping}function eM(b,O,ne,q,K){O.isScene!==!0&&(O=Y),te.resetTextureUnits();const Le=O.fog,Ge=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,Ce=W===null?E.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:lt.workingColorSpace,De=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Xe=R.get(q.envMap||Ge,De),tt=q.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,ot=!!ne.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ve=!!ne.morphAttributes.position,at=!!ne.morphAttributes.normal,Xt=!!ne.morphAttributes.color;let Tt=or;q.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Tt=E.toneMapping);const wt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,cn=wt!==void 0?wt.length:0,We=Ue.get(q),Mn=A.state.lights;if(ge===!0&&(pe===!0||b!==X)){const Nt=b===X&&q.id===B;le.setState(q,b,Nt)}let mt=!1,Zr=!1;q.version===We.__version?We.needsLights&&We.lightsStateVersion!==Mn.state.version||K.isBatchedMesh&&We.batching===!1||!K.isBatchedMesh&&We.batching===!0||K.isBatchedMesh&&We.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&We.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&We.instancing===!1||!K.isInstancedMesh&&We.instancing===!0||K.isSkinnedMesh&&We.skinning===!1||!K.isSkinnedMesh&&We.skinning===!0||K.isInstancedMesh&&We.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&We.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&We.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&We.instancingMorph===!1&&K.morphTexture!==null||We.envMap!==Xe||q.fog===!0&&We.fog!==Le||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==le.numPlanes||We.numIntersection!==le.numIntersection)||We.vertexAlphas!==tt||We.vertexTangents!==ot||We.morphTargets!==Ve||We.morphNormals!==at||We.morphColors!==Xt||We.morphTargetsCount!==cn||We.numLightProbeGrids!==km(A.state.lightProbeGridArray)?mt=!0:(We.outputColorSpace!==Ce||We.toneMapping!==Tt)&&(Zr=!0):(mt=!0,We.__version=q.version);let hn=We.currentProgram;(mt===!0||Zr===!0)&&(hn=Zr===!0?jy(q,O,K,Ce,Tt):Go(q,O,K),I&&q.isNodeMaterial&&I.onUpdateProgram(q,hn,We));let Sl=!1,gr=!1,Jr=!1;const ht=hn.getUniforms(),nn=We.uniforms;if(Re.useProgram(hn.program)&&(Sl=!0,gr=!0,Jr=!0),q.id!==B&&(B=q.id,gr=!0),Sl||X!==b){Re.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ht.setValue(F,"projectionMatrix",b.projectionMatrix),ht.setValue(F,"viewMatrix",b.matrixWorldInverse);const Qt=ht.map.cameraPosition;Qt!==void 0&&Qt.setValue(F,Fe.setFromMatrixPosition(b.matrixWorld)),ct.logarithmicDepthBuffer&&ht.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ht.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),X!==b&&(X=b,gr=!0,Jr=!0)}if(We.needsLights&&(Mn.state.sunShadowMap.length>0&&ht.setValue(F,"sunShadowMap",Mn.state.sunShadowMap,te),Mn.state.directionalShadowMap.length>0&&ht.setValue(F,"directionalShadowMap",Mn.state.directionalShadowMap,te),Mn.state.spotShadowMap.length>0&&ht.setValue(F,"spotShadowMap",Mn.state.spotShadowMap,te),Mn.state.pointShadowMap.length>0&&ht.setValue(F,"pointShadowMap",Mn.state.pointShadowMap,te)),K.isSkinnedMesh){ht.setOptional(F,K,"bindMatrix"),ht.setOptional(F,K,"bindMatrixInverse");const Nt=K.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),ht.setValue(F,"boneTexture",Nt.boneTexture,te))}K.isBatchedMesh&&(ht.setOptional(F,K,"batchingTexture"),ht.setValue(F,"batchingTexture",K._matricesTexture,te),ht.setOptional(F,K,"batchingIdTexture"),ht.setValue(F,"batchingIdTexture",K._indirectTexture,te),ht.setOptional(F,K,"batchingColorTexture"),K._colorsTexture!==null&&ht.setValue(F,"batchingColorTexture",K._colorsTexture,te));const di=ne.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&ae.update(K,ne,hn),(gr||We.receiveShadow!==K.receiveShadow)&&(We.receiveShadow=K.receiveShadow,ht.setValue(F,"receiveShadow",K.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(nn.envMapIntensity.value=O.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=FR()),gr){if(ht.setValue(F,"toneMappingExposure",E.toneMappingExposure),We.needsLights&&tM(nn,Jr),Le&&q.fog===!0&&xe.refreshFogUniforms(nn,Le),xe.refreshMaterialUniforms(nn,q,he,ce,A.state.transmissionRenderTarget[b.id]),We.needsLights&&We.numLightProbeGrids>0){const Nt=x;let Qt=0;for(const Yi of A.state.lightProbeGridArray)Yi.texture!==null&&(Nt.textures[Qt]=Yi.texture,Nt.min[Qt]=Yi.boundingBox.min,Nt.max[Qt]=Yi.boundingBox.max,Nt.resolution[Qt]=Yi.resolution,Qt++);for(const Yi in Nt)Nt[Yi].length=Qt;nn.probesSH.value=Nt.textures,nn.probesMin.value=Nt.min,nn.probesMax.value=Nt.max,nn.probesResolution.value=Nt.resolution}Yu.upload(F,Bm(We),nn,te)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Yu.upload(F,Bm(We),nn,te),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ht.setValue(F,"center",K.center),ht.setValue(F,"modelViewMatrix",K.modelViewMatrix),ht.setValue(F,"normalMatrix",K.normalMatrix),ht.setValue(F,"modelMatrix",K.matrixWorld),q.uniformsGroups!==void 0){const Nt=q.uniformsGroups;for(let Qt=0,Yi=Nt.length;Qt<Yi;Qt++){const Gm=Nt[Qt];Z.update(Gm,hn),Z.bind(Gm,hn)}}return hn}function tM(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.sunLights.needsUpdate=O,b.sunLightShadows.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function nM(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(b,O,ne){const q=Ue.get(b);q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ue.get(b.texture).__webglTexture=O,Ue.get(b.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:ne,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){const ne=Ue.get(b);ne.__webglFramebuffer=O,ne.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,ne=0){W=b,$=O,H=ne;let q=null,K=!1,Le=!1;if(b){const Ce=Ue.get(b);if(Ce.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(F.FRAMEBUFFER,Ce.__webglFramebuffer),j.copy(b.viewport),_e.copy(b.scissor),ke=b.scissorTest,Re.viewport(j),Re.scissor(_e),Re.setScissorTest(ke),B=-1;return}else if(Ce.__webglFramebuffer===void 0)te.setupRenderTarget(b);else if(Ce.__hasExternalTextures)te.rebindTextures(b,Ue.get(b.texture).__webglTexture,Ue.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const tt=b.depthTexture;if(Ce.__boundDepthTexture!==tt){if(tt!==null&&Ue.has(tt)&&(b.width!==tt.image.width||b.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(b)}}const De=b.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Le=!0);const Xe=Ue.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Xe[O])?q=Xe[O][ne]:q=Xe[O],K=!0):b.samples>0&&te.useMultisampledRTT(b)===!1?q=Ue.get(b).__webglMultisampledFramebuffer:Array.isArray(Xe)?q=Xe[ne]:q=Xe,j.copy(b.viewport),_e.copy(b.scissor),ke=b.scissorTest}else j.copy(Be).multiplyScalar(he).floor(),_e.copy(Ye).multiplyScalar(he).floor(),ke=Pe;if(ne!==0&&(q=k),Re.bindFramebuffer(F.FRAMEBUFFER,q)&&Re.drawBuffers(b,q),Re.viewport(j),Re.scissor(_e),Re.setScissorTest(ke),K){const Ce=Ue.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ce.__webglTexture,ne)}else if(Le){const Ce=O;for(let De=0;De<b.textures.length;De++){const Xe=Ue.get(b.textures[De]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+De,Xe.__webglTexture,ne,Ce)}}else if(b!==null&&ne!==0){const Ce=Ue.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ce.__webglTexture,ne)}B=-1};function Hm(b){const O=Ue.get(b);return(O.__readFormat!==b.format||O.__readType!==b.type)&&(O.__readFormat=b.format,O.__readType=b.type,O.__formatReadable=ct.textureFormatReadable(b.format),O.__typeReadable=ct.textureTypeReadable(b.type)),O}this.readRenderTargetPixels=function(b,O,ne,q,K,Le,Ge,Ce=0){if(!(b&&b.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ge!==void 0&&(De=De[Ge],Array.isArray(De)&&(De=De[0])),De){Re.bindFramebuffer(F.FRAMEBUFFER,De);try{const Xe=b.textures[Ce],tt=Xe.format,ot=Xe.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ce);const Ve=Hm(Xe);if(Ve.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-q&&ne>=0&&ne<=b.height-K&&F.readPixels(O,ne,q,K,Ae.convert(tt),Ae.convert(ot),Le)}finally{const Xe=W!==null?Ue.get(W).__webglFramebuffer:null;Re.bindFramebuffer(F.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(b,O,ne,q,K,Le,Ge,Ce=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ge!==void 0&&(De=De[Ge],Array.isArray(De)&&(De=De[0])),De)if(O>=0&&O<=b.width-q&&ne>=0&&ne<=b.height-K){Re.bindFramebuffer(F.FRAMEBUFFER,De);const Xe=b.textures[Ce],tt=Xe.format,ot=Xe.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ce);const Ve=Hm(Xe);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,at),F.bufferData(F.PIXEL_PACK_BUFFER,Le.byteLength,F.STREAM_READ),F.readPixels(O,ne,q,K,Ae.convert(tt),Ae.convert(ot),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Xt=W!==null?Ue.get(W).__webglFramebuffer:null;Re.bindFramebuffer(F.FRAMEBUFFER,Xt);const Tt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await hw(F,Tt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,at),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Le),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(at),F.deleteSync(Tt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,ne=0){const q=Math.pow(2,-ne),K=Math.floor(b.image.width*q),Le=Math.floor(b.image.height*q),Ge=O!==null?O.x:0,Ce=O!==null?O.y:0;te.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,ne,0,0,Ge,Ce,K,Le),Re.unbindTexture()},this.copyTextureToTexture=function(b,O,ne=null,q=null,K=0,Le=0){let Ge,Ce,De,Xe,tt,ot,Ve,at,Xt;const Tt=b.isCompressedTexture?b.mipmaps[Le]:b.image;if(ne!==null)Ge=ne.max.x-ne.min.x,Ce=ne.max.y-ne.min.y,De=ne.isBox3?ne.max.z-ne.min.z:1,Xe=ne.min.x,tt=ne.min.y,ot=ne.isBox3?ne.min.z:0;else{const ht=Math.pow(2,-K);Ge=Math.floor(Tt.width*ht),Ce=Math.floor(Tt.height*ht),b.isDataArrayTexture?De=Tt.depth:b.isData3DTexture?De=Math.floor(Tt.depth*ht):De=1,Xe=0,tt=0,ot=0}q!==null?(Ve=q.x,at=q.y,Xt=q.z):(Ve=0,at=0,Xt=0);const wt=Ae.convert(O.format),cn=Ae.convert(O.type);let We;O.isData3DTexture?(te.setTexture3D(O,0),We=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(te.setTexture2DArray(O,0),We=F.TEXTURE_2D_ARRAY):(te.setTexture2D(O,0),We=F.TEXTURE_2D),Re.activeTexture(F.TEXTURE0),Re.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),Re.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Re.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);const Mn=Re.getParameter(F.UNPACK_ROW_LENGTH),mt=Re.getParameter(F.UNPACK_IMAGE_HEIGHT),Zr=Re.getParameter(F.UNPACK_SKIP_PIXELS),hn=Re.getParameter(F.UNPACK_SKIP_ROWS),Sl=Re.getParameter(F.UNPACK_SKIP_IMAGES);Re.pixelStorei(F.UNPACK_ROW_LENGTH,Tt.width),Re.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Tt.height),Re.pixelStorei(F.UNPACK_SKIP_PIXELS,Xe),Re.pixelStorei(F.UNPACK_SKIP_ROWS,tt),Re.pixelStorei(F.UNPACK_SKIP_IMAGES,ot);const gr=b.isDataArrayTexture||b.isData3DTexture,Jr=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){const ht=Ue.get(b),nn=Ue.get(O),di=Ue.get(ht.__renderTarget),Nt=Ue.get(nn.__renderTarget);Re.bindFramebuffer(F.READ_FRAMEBUFFER,di.__webglFramebuffer),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Qt=0;Qt<De;Qt++)gr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ue.get(b).__webglTexture,K,ot+Qt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ue.get(O).__webglTexture,Le,Xt+Qt)),F.blitFramebuffer(Xe,tt,Xe+Ge,tt+Ce,Ve,at,Ve+Ge,at+Ce,F.DEPTH_BUFFER_BIT,F.NEAREST);Re.bindFramebuffer(F.READ_FRAMEBUFFER,null),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(K!==0||b.isRenderTargetTexture||Ue.has(b)){const ht=Ue.get(b),nn=Ue.get(O);Re.bindFramebuffer(F.READ_FRAMEBUFFER,L),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let di=0;di<De;di++)gr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ht.__webglTexture,K,ot+di):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ht.__webglTexture,K),Jr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,nn.__webglTexture,Le,Xt+di):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,nn.__webglTexture,Le),K!==0?F.blitFramebuffer(Xe,tt,Xe+Ge,tt+Ce,Ve,at,Ve+Ge,at+Ce,F.COLOR_BUFFER_BIT,F.NEAREST):Jr?F.copyTexSubImage3D(We,Le,Ve,at,Xt+di,Xe,tt,Ge,Ce):F.copyTexSubImage2D(We,Le,Ve,at,Xe,tt,Ge,Ce);Re.bindFramebuffer(F.READ_FRAMEBUFFER,null),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Jr?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(We,Le,Ve,at,Xt,Ge,Ce,De,wt,cn,Tt.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(We,Le,Ve,at,Xt,Ge,Ce,De,wt,Tt.data):F.texSubImage3D(We,Le,Ve,at,Xt,Ge,Ce,De,wt,cn,Tt):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Le,Ve,at,Ge,Ce,wt,cn,Tt.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Le,Ve,at,Tt.width,Tt.height,wt,Tt.data):F.texSubImage2D(F.TEXTURE_2D,Le,Ve,at,Ge,Ce,wt,cn,Tt);Re.pixelStorei(F.UNPACK_ROW_LENGTH,Mn),Re.pixelStorei(F.UNPACK_IMAGE_HEIGHT,mt),Re.pixelStorei(F.UNPACK_SKIP_PIXELS,Zr),Re.pixelStorei(F.UNPACK_SKIP_ROWS,hn),Re.pixelStorei(F.UNPACK_SKIP_IMAGES,Sl),Le===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(We),Re.unbindTexture()},this.initRenderTarget=function(b){Ue.get(b).__webglFramebuffer===void 0&&te.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?te.setTextureCube(b,0):b.isData3DTexture?te.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?te.setTexture2DArray(b,0):te.setTexture2D(b,0),Re.unbindTexture()},this.resetState=function(){$=0,H=0,W=null,Re.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}class kR extends ym{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new sn;e.deleteAttribute("uv");const t=new et({side:bn}),i=new et,r=new Am(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new ut(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new xl(e,i,6),a=new kt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const l=new ut(e,Xs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const u=new ut(e,Xs(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const c=new ut(e,Xs(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);const d=new ut(e,Xs(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);const h=new ut(e,Xs(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const f=new ut(e,Xs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Xs(n){return new Ry({color:0,emissive:16777215,emissiveIntensity:n})}const qu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ho{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const BR=new bm(-1,1,1,-1,0,1);class zR extends un{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}}const HR=new zR;class Cm{constructor(e){this._mesh=new ut(HR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,BR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Vy extends Ho{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Zn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cl.clone(e.uniforms),this.material=new Zn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Cm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class av extends Ho{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class GR extends Ho{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class VR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new me);this._width=i.width,this._height=i.height,t=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vy(qu),this.copyPass.material.blending=hs,this.timer=new GE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}av!==void 0&&(o instanceof av?i=!0:o instanceof GR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const pu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class WR extends Ho{constructor(){super(),this.isOutputPass=!0,this.uniforms=cl.clone(pu.uniforms),this.material=new by({name:pu.name,uniforms:this.uniforms,vertexShader:pu.vertexShader,fragmentShader:pu.fragmentShader}),this._fsQuad=new Cm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},lt.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===im?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Jc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===om?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===am?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===sm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class XR extends Ho{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new $e}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const YR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $e(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Uo extends Ho{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new $e(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(s,o,{type:Rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const d=new Cn(s,o,{type:Rn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new Cn(s,o,{type:Rn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+c,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=YR;this.highPassUniforms=cl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Zn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new me(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cl.clone(qu.uniforms),this.blendMaterial=new Zn({uniforms:this.copyUniforms,vertexShader:qu.vertexShader,fragmentShader:qu.fragmentShader,premultipliedAlpha:!0,blending:yc,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $e,this._oldClearAlpha=1,this._basic=new sl,this._fsQuad=new Cm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new me(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Uo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Uo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new Zn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Zn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Uo.BlurDirectionX=new me(1,0);Uo.BlurDirectionY=new me(0,1);const Dn=30,fs=11,qR=21,ds=[{from:0,caption:"HOLD ON!",yoink:"YOINK!",moon:1,worth:50},{from:6,caption:"CHEF HELPS!",yoink:"DOUBLE YOINK!",moon:1.2,worth:60},{from:12,caption:"NOW GRANDMA!",yoink:"TRIPLE YOINK!",moon:1.45,worth:80},{from:18,caption:"AND A HORSE!",yoink:"HORSE YOINK!",moon:1.75,worth:100},{from:24,caption:"BIG BUTLER!",yoink:"MEGA YOINK!",moon:2.1,worth:150}];function Wy(n){let e=0;return ds.forEach(({from:t},i)=>{n>=t&&(e=i)}),e}const Pc=(qR-fs)/Dn,$R=n=>fs+Pc*Math.min(Dn,n),Lc=n=>fs*n+Pc*n*n/2,Xy=n=>n<=0?0:(Math.sqrt(fs*fs+2*Pc*n)-fs)/Pc,Yy=n=>196*Math.pow(2,n/12),zt=Yy,mu=[12,16,19,16,12,16,19,21,19,16,12,16,14,12,9,7,12,17,21,17,12,17,21,24,21,17,12,17,16,14,12,9,12,16,19,16,12,16,19,21,24,21,19,16,19,16,14,12,14,18,21,18,14,18,21,24,23,null,19,null,14,null,null,7],gu=[0,5,0,7],lv=[12,16,19,24,19,24,28],uv=[7,6,5,4];function KR(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.gain.value=0;const r=e.createDynamicsCompressor();r.threshold.value=-16,r.knee.value=8,r.ratio.value=9,r.attack.value=.003,r.release.value=.14;const s=e.createGain();s.gain.value=1.35,r.connect(s).connect(t),i.connect(r);const o=e.createGain();o.gain.value=.95,o.connect(r);const a=e.createGain();for(const[M,C]of[[720,1.5],[1180,.9],[2600,.35]]){const E=e.createBiquadFilter();E.type="bandpass",E.frequency.value=M,E.Q.value=5;const P=e.createGain();P.gain.value=C,a.connect(E).connect(P).connect(o)}const l=e.createBuffer(1,e.sampleRate,e.sampleRate),u=l.getChannelData(0);for(let M=0;M<u.length;M+=1)u[M]=Math.random()*2-1;const c=e.createBufferSource();c.buffer=l,c.loop=!0;const d=e.createBiquadFilter();d.type="bandpass",d.frequency.value=300,d.Q.value=.6;const h=e.createGain();h.gain.value=0,c.connect(d).connect(h).connect(r),c.start();const f=(M,C,E,P,I,k,L,z=.005)=>{const $=e.createOscillator();$.type=C,$.frequency.setValueAtTime(P,E),$.frequency.exponentialRampToValueAtTime(Math.max(20,I),E+k);const H=e.createGain();H.gain.setValueAtTime(1e-4,E),H.gain.exponentialRampToValueAtTime(L,E+z),H.gain.exponentialRampToValueAtTime(1e-4,E+k),$.connect(H).connect(M),$.start(E),$.stop(E+k+.02)},g=(M,C,E,P,I,k,L)=>{const z=e.createBufferSource();z.buffer=l,z.loop=!0;const $=e.createBiquadFilter();$.type=C,$.frequency.setValueAtTime(P,E),$.frequency.exponentialRampToValueAtTime(Math.max(30,I),E+k);const H=e.createGain();H.gain.setValueAtTime(L,E),H.gain.exponentialRampToValueAtTime(1e-4,E+k),z.connect($).connect(H).connect(M),z.start(E,Math.random()*.5),z.stop(E+k+.02)},S=(M,C,E,P)=>{const I=e.createOscillator();I.type="sawtooth",I.frequency.setValueAtTime(C*.6,M),I.frequency.exponentialRampToValueAtTime(C*2.1,M+E*.35),I.frequency.exponentialRampToValueAtTime(C*1.3,M+E);const k=e.createOscillator();k.frequency.value=17;const L=e.createGain();L.gain.setValueAtTime(C*.5,M),L.gain.exponentialRampToValueAtTime(1,M+E),k.connect(L).connect(I.frequency);const z=e.createBiquadFilter();z.type="lowpass",z.frequency.value=C*6;const $=e.createGain();$.gain.setValueAtTime(P,M),$.gain.exponentialRampToValueAtTime(1e-4,M+E),I.connect(z).connect($).connect(o),I.start(M),k.start(M),I.stop(M+E+.02),k.stop(M+E+.02)},_=(M,C,E,P,I)=>{for(const[k,L]of[1,1.19,1.52,.76,2.03].entries())f(a,"sawtooth",M+k*.018,C*L,E*L,P*(.85+k%3*.08),I,.09)},p=(M,C,E,P)=>{for(let I=0;I<C;I+=1)f(a,"sawtooth",M+I*.13,E*(1.12-I*.045),E*(.86-I*.045),.1,P,.012),g(a,"bandpass",M+I*.13,1500,900,.05,P*.6)};let m=0,y=0,x=!1,T=9;const A=(M,C,E)=>{const P=L=>Yy(L+E),I=Math.floor(m/16)%4,k=mu[m%mu.length];if(k!==null&&(f(i,"sawtooth",M,P(k),P(k)*.995,.16,.085),f(i,"triangle",M,P(k+12),P(k+12),.09,.07)),m%4===0){const L=gu[I]-24+(m%8===0?0:-5);f(i,"triangle",M,P(L)*1.04,P(L),.24,.42,.012),f(i,"square",M,P(L),P(L),.13,.05),f(i,"sine",M,120,45,.12,.3)}if(m%4===2){g(i,"highpass",M,1800,1400,.07,.16);for(const L of[4,7])f(i,"square",M,P(gu[I]+L),P(gu[I]+L),.07,.035)}if(E>0&&m%8===4)for(const L of[0,.012,.026])g(i,"bandpass",M+L,1500,1100,.08,.3);E>1&&m%4===0&&(f(i,"square",M,845,840,.09,.05),f(i,"square",M,565,560,.09,.05)),E>2&&m%4!==3&&f(i,"sine",M,m%4===0?420:330,150,.05,.24),C>.4&&m%2===1&&g(i,"highpass",M,6e3,6e3,.03,.08),m+=1},v=M=>{const C=Math.floor(m/16)%4;if(m%4===0){const P=gu[C]-24+(m%8===0?0:-5);f(i,"triangle",M,zt(P)*1.03,zt(P),.34,.5,.015)}m%4===2&&g(i,"highpass",M,2600,1900,.06,.1);const E=mu[m%mu.length];E!==null&&m%2===0&&f(i,"triangle",M,zt(E),zt(E),.26,.2,.008),m+=1};return{update(M,C,E,P,I){const k=e.currentTime;C&&!x&&(m=0,y=k+.05),T=C?0:T+M;const L=!C&&T>2.2;L&&T-M<=2.2&&(m=0,y=k+.05),x=C;const z=1-Math.exp(-M*8);if(i.gain.value+=((C?.8:L?.5:0)-i.gain.value)*z,h.gain.value+=((C?.09+E*.09+P*.12:0)-h.gain.value)*z,d.frequency.value=260+E*240+P*300,y<k-.3&&(y=k),L)for(;y<k+.12;)v(y),y+=60/92/4;if(C)for(;y<k+.12;)A(y,E,I),y+=60/(122+E*52)/4},play(M,C=0){const E=e.currentTime;switch(M){case"creak":f(o,"sawtooth",E,90,210,.4,.1,.1),f(o,"square",E,340,620,.38,.045,.2);break;case"yoink":S(E,150,.55,.42),g(o,"bandpass",E,500,2600,.22,.6),f(o,"sine",E,170,42,.3,.6),_(E+.03,190,250,.24,.1);break;case"act":g(o,"highpass",E,7e3,2600,.7,.5),[0,4,7,12].forEach((P,I)=>f(o,"sawtooth",E+I*.06,zt(P+C),zt(P+C),I===3?.42:.1,.13)),f(o,"sine",E,150,40,.4,.6);break;case"horse":for(let P=0;P<9;P+=1){const I=1180*Math.pow(.91,P);f(o,"sawtooth",E+.1+P*.075,I*1.13,I*.9,.085,.15,.012)}g(o,"bandpass",E+.8,1700,420,.35,.3);break;case"boing":S(E,240,.34,.34),_(E+.05,260,390,.5,.1);break;case"count":f(o,"square",E,660+C*110,660+C*110,.12,.14),f(o,"triangle",E,1320+C*220,1320+C*220,.2,.16);break;case"rank":[0,5,9].forEach((P,I)=>f(o,"triangle",E+I*.06,zt(24+P),zt(24+P),.18,.16));break;case"held":f(o,"square",E,520,520,.08,.09),f(o,"square",E+.08,780,780,.14,.09);break;case"buck":f(o,"sine",E,130,48,.16,.36),g(o,"lowpass",E,700,200,.1,.24),f(o,"triangle",E+.02,zt(12+C%4*2),zt(19+C%4*2),.09,.13),f(o,"triangle",E+.11,zt(17+C%4*2),zt(10+C%4*2),.1,.09);break;case"moon":f(o,"triangle",E,zt(19+C*2),zt(19+C*2),.16,.26),f(o,"sine",E+.05,zt(26+C*2),zt(26+C*2),.34,.24),g(o,"highpass",E,3e3,5200,.09,.2);break;case"topple":f(o,"sine",E,95,34,.5,.6),g(o,"lowpass",E,1100,130,.5,.6);break;case"splat":f(o,"square",E,240,60,.2,.2),g(o,"lowpass",E,2600,240,.3,.8),S(E+.04,110,.4,.3),_(E+.08,330,210,.45,.1);break;case"fall":f(o,"sine",E,1250,170,.8,.32,.02),f(o,"triangle",E,1258,172,.8,.12,.02),_(E,420,240,.8,.12);break;case"thud":f(o,"sine",E,120,36,.3,.7),g(o,"lowpass",E,900,90,.25,.8),p(E+1.15,6,205,.34),uv.forEach((P,I)=>{const k=I===uv.length-1;f(o,"sawtooth",E+.3+I*.2,zt(P-12),zt(P-12)*(k?.88:.99),k?.7:.19,.17,.02)});break;case"win":lv.forEach((P,I)=>{f(o,"square",E+I*.1,zt(P),zt(P),I===lv.length-1?.6:.12,.1),f(o,"triangle",E+I*.1,zt(P-12),zt(P-12),.16,.2)}),_(E+.1,300,430,1.3,.13);for(let P=0;P<26;P+=1)g(o,"bandpass",E+.3+P*.055+Math.random()*.03,1700,1100,.06,.26*(1-P/34));break;case"go":f(o,"square",E,440,440,.08,.1),f(o,"square",E+.1,660,880,.2,.12),_(E+.1,240,400,.6,.1);break}}}}function $u(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new un;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const d=n[c];let h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(d.attributes[g]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in d.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(d.morphAttributes[g]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,g,c),u+=g}}if(t){let c=0;const d=[];for(let h=0;h<n.length;++h){const f=n[h].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+c);c+=n[h].attributes.position.count}l.setIndex(d)}for(const c in s){const d=cv(s[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(const c in o){const d=o[c][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let h=0;h<d;++h){const f=[];for(let S=0;S<o[c].length;++S)f.push(o[c][S][h]);const g=cv(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}}return l}function cv(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new Hi(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const d=l/t;for(let h=0,f=c.count;h<f;h++)for(let g=0;g<t;g++){const S=c.getComponent(h,g);a.setComponent(h+d,g,S)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}const Nn=12,rp=7.6,_i=6.4,fl=n=>(n+.5)*Nn,qy=n=>1+.3*Math.min(1,Xy(fl(n))/Dn),Pm=n=>_i*qy(n)+1.5-rp,vu=Lc(Dn)+24,aa=3.4,af=1.5;function ZR(n){const e=[];let t=8,i=n()<.5?-1:1;for(;(t+1)*Nn<vu;){e.push({slot:t,side:i});const a=t*Nn/vu,l=Math.max(3,Math.round(5-a*2.4+n()));t+=l,n()<(l>3?.7:.2)&&(i=-i)}const r=[];let s=(n()<.5?-1:1)*1.6,o=20;for(;o<vu-12;){const a=3+Math.floor(n()*2),l=(n()-.5)*1.6;for(let c=0;c<a&&o<vu-12;c+=1){const d=e.find(S=>Math.abs((S.slot+.5)*Nn-o)<9),h=Wy(Xy(o));d?s=-d.side*Math.min(aa,Math.max(Pm(d.slot)+.5,Math.abs(s))):h===ds.length-1&&Math.abs(s)<2?s=s<0?-2:2:Math.abs(s)<af&&(s=s<0?-af:af);const{moon:f,worth:g}=ds[h];r.push({at:o,x:s,y:3.55+(f-1)*.75+n()*.35,size:f,worth:g}),s=Math.max(-aa,Math.min(aa,s+l)),o+=4.6+h*.5}o+=5+n()*4;const u=1.6+n()*1.8;s+=s>aa-u?-u:s<u-aa?u:n()<.5?-u:u}return{moons:r,falls:e}}const hv=4.2,Fa=1.45,JR=3.5,QR=1,jR=2,eC=6.2,fv=2.3,tC=3,nC=14,lf=5,iC=9,rC=1e3,sC=1.45,oC=3.2,aC=5;class dv{constructor(e,t){this.random=e,this.events=t,this.time=0,this.slip=0,this.slipSpeed=0,this.lean=0,this.rugX=0,this.rugSpeed=0,this.travelled=0,this.speed=fs,this.shove=0,this.kick=0,this.pullPhase="rest",this.pullSide=1,this.pullLeft=fv,this.pullAt=0,this.score=0,this.moons=0,this.combo=0,this.bestCombo=0,this.run=0,this.pullsHeld=0,this.bumps=0,this.saves=0,this.act=0,this.over=!1,this.taken=new Set,this.pullLength=fv,this.comboLeft=0,this.sameSide=0,this.stillFor=0,this.heldIn=0,this.savedRest=0,this.slippedUp=!1,this.points=0,this.buckPhase=0,this.nextMoon=0,this.nextCandle=0,this.nextFall=0,this.phaseA=e()*6.28,this.phaseB=e()*6.28,this.pullSide=e()<.5?-1:1,this.course=ZR(e)}get heat(){return Math.min(1,this.time/Dn)}get riderX(){return this.rugX+this.slip*Fa*.8}get outward(){return Math.sign(this.slip)||this.pullSide}inReach(e){return Math.abs(e.x-this.riderX)<=sC+(e.size-1)*.35}step(e,t){if(this.over)return;this.time+=e;const i=this.heat;this.speed=$R(this.time),this.travelled=Lc(this.time);const r=Math.ceil(Dn-this.time);r<=3&&r>0&&r<Math.ceil(Dn-this.time+e)&&this.events.count(r),Wy(this.time)>this.act&&(this.act+=1,this.events.act(this.act)),this.lean+=(t-this.lean)*Math.min(1,e*11),this.stillFor=Math.abs(t)<.1?this.stillFor+e:0;const s=this.stillFor>lf?2:1,o=Math.min(1,Math.max(0,(this.time-.8)/1.5)),a=Math.sin(this.time*2.3+this.phaseA)*.6+Math.sin(this.time*3.7+this.phaseB)*.4;this.shove=a*(.55+i*1.3)*o*s,this.buckPhase+=e*(1.5+i*1.1),this.kick=Math.max(0,this.kick-e*3.2),this.buckPhase>=1&&(this.buckPhase-=1,this.kick=1,this.events.buck()),this.pull(e,i,s),this.stillFor>lf&&(this.shove+=this.outward*(this.stillFor-lf)*.6);const l=this.shove+this.slip*QR+this.lean*JR-this.slipSpeed*jR;if(this.slipSpeed+=l*e,this.slip+=this.slipSpeed*e,this.savedRest=Math.max(0,this.savedRest-e),this.time<nC&&this.stillFor<iC&&(this.savedRest>0||this.saves<tC)&&Math.abs(this.slip)>.96){const c=Math.sign(this.slip);this.slip=c*.96,this.slipSpeed=-c*1.7,this.combo=0,this.slippedUp=!0,this.savedRest===0&&(this.saves+=1,this.savedRest=1.6,this.events.saved(c))}this.rugSpeed+=(this.lean*eC-this.rugSpeed)*Math.min(1,e*7),this.rugX+=this.rugSpeed*e,Math.abs(this.rugX)>hv&&(this.rugX=Math.sign(this.rugX)*hv,this.rugSpeed=0),this.passMoons(),this.passCandles(),this.combo>0&&(this.comboLeft-=e,this.comboLeft<=0&&(this.combo=0)),this.points+=e*10,this.score=Math.floor(this.points),Math.abs(this.slip)>1?(this.over=!0,this.events.fell(Math.sign(this.slip))):this.time>=Dn&&(this.over=!0,this.points+=rC,this.score=Math.floor(this.points),this.events.lasted())}pull(e,t,i){this.pullLeft-=e,this.pullLeft<=0&&(this.pullPhase==="rest"?(this.sameSide>=2||this.random()<.6?(this.pullSide=-this.pullSide,this.sameSide=1):this.sameSide+=1,this.enter("windup",.62-t*.2),this.events.windup(this.pullSide)):this.pullPhase==="windup"?(this.enter("pull",.5),this.slippedUp=!1,this.events.pull(this.pullSide)):(this.enter("rest",2.1-t*1.15+this.random()*.5),this.heldIn=.35)),this.pullAt=1-Math.max(0,this.pullLeft)/this.pullLength,this.pullPhase==="pull"&&(this.shove+=this.pullSide*Math.sin(this.pullAt*Math.PI)*(3.1+t*3.6)*i),this.heldIn>0&&(this.heldIn-=e,this.heldIn<=0&&!this.slippedUp&&Math.abs(this.slip)<1&&(this.pullsHeld+=1,this.points+=50,this.events.held(50)))}enter(e,t){this.pullPhase=e,this.pullLeft=t,this.pullLength=t,this.pullAt=0}passMoons(){const{moons:e}=this.course;for(let t=this.nextMoon;t<e.length;t+=1){const i=e[t].at-this.travelled;if(i>.6)break;if(i<-.8){this.nextMoon=t+1;continue}if(this.taken.has(t)||!this.inReach(e[t]))continue;this.taken.add(t),this.moons+=1,this.run=this.combo===0?1:this.run+1,this.combo=Math.min(aC,this.combo+1),this.bestCombo=Math.max(this.bestCombo,this.combo),this.comboLeft=oC;const r=e[t].worth*this.combo;this.points+=r,this.events.moon(t,r)}}passCandles(){const{falls:e}=this.course;for(;this.nextFall<e.length&&fl(e[this.nextFall].slot)-this.travelled<$y;)this.events.toppled(e[this.nextFall].side),this.nextFall+=1;for(;this.nextCandle<e.length&&fl(e[this.nextCandle].slot)-this.travelled<1;){const{side:t,slot:i}=e[this.nextCandle];this.nextCandle+=1,!(this.rugX*t<-Pm(i))&&(this.bumps+=1,this.combo=0,this.kick=1,this.slipSpeed+=(this.slip===0?-t:Math.sign(this.slip))*1.15,this.events.bumped(t))}}}const _u=62,xu=46,$y=33,sp=[[0,"Carpet Burn"],[1500,"Doormat Deputy"],[3e3,"Lint Lassoer"],[5e3,"Shag Wrangler"],[8e3,"Tassel Tamer"],[12e3,"Sheriff of Shagpile"],[17e3,"Rug Whisperer"]];function pv(n){let e=0;return sp.forEach(([t],i)=>{n>=t&&(e=i)}),e}function mr(n,e,t,i,r=!0){const s=n.canvas2d(e,t),o=s.getContext("2d");o&&i(o,e,t);const a=new jw(s);return r&&(a.colorSpace=Yn),a.anisotropy=8,a}function As(n,e,t,i,r){for(let s=0;s<i;s+=1){const o=Math.random()<.5?0:255;n.fillStyle=`rgba(${o}, ${o}, ${o}, ${(Math.random()*r).toFixed(3)})`,n.fillRect(Math.random()*e,Math.random()*t,1+Math.random()*2,1+Math.random()*2)}}function Pr(n,e,t,i,r,s){n.fillStyle=s,n.beginPath(),n.moveTo(e,t-r),n.lineTo(e+i,t),n.lineTo(e,t+r),n.lineTo(e-i,t),n.closePath(),n.fill()}function Ky(n,e,t,i,r,s,o,a){n.font=`900 ${r}px Rockwell, "Roboto Slab", Georgia, "Times New Roman", serif`,n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=r*.2,n.strokeStyle=a,n.strokeText(e,t,i,s),n.fillStyle=o,n.fillText(e,t,i,s)}function lC(n){return mr(n,512,720,(e,t,i)=>{const r=[[0,"#5a1022"],[14,"#f0c25a"],[22,"#17335c"],[70,"#f0c25a"],[78,"#a81c2e"]];for(const[l,u]of r)e.fillStyle=u,e.fillRect(l,l,t-l*2,i-l*2);for(let l=0;l<9;l+=1)for(const u of[46,i-46])Pr(e,46+l*((t-92)/8),u,17,17,l%2?"#f0c25a":"#e8e0cc");for(let l=1;l<13;l+=1)for(const u of[46,t-46])Pr(e,u,46+l*((i-92)/13),17,17,l%2?"#e8e0cc":"#f0c25a");const s=t/2,o=312,a=[[1,"#f0c25a"],[.93,"#17335c"],[.7,"#e8e0cc"],[.64,"#2f7d5b"],[.4,"#f0c25a"],[.34,"#a81c2e"],[.16,"#e8e0cc"]];for(const[l,u]of a)Pr(e,s,o,165*l,205*l,u);for(const[l,u]of[[130,135],[t-130,135],[130,470],[t-130,470]])Pr(e,l,u,34,42,"#17335c"),Pr(e,l,u,20,26,"#f0c25a");Ky(e,"RUG RODEO",s,585,76,336,"#fff3d0","#17335c"),e.globalAlpha=.1,e.fillStyle="#000000";for(let l=0;l<i;l+=4)e.fillRect(0,l,t,1.6);e.globalAlpha=1,As(e,t,i,9e3,.12)})}function Ml(n){const e=mr(n,128,128,(t,i,r)=>{t.fillStyle="#777777",t.fillRect(0,0,i,r);for(let s=0;s<r;s+=8)for(let o=0;o<i;o+=8)t.fillStyle=(o+s)%16?"#aaaaaa":"#444444",t.fillRect(o+1,s+1,6,6);As(t,i,r,900,.25)},!1);return e.wrapS=jn,e.wrapT=jn,e}function uC(n){const e=mr(n,512,512,(t,i,r)=>{const s=i/2;["#8a5a3c","#2c1a2c","#2c1a2c","#8a5a3c"].forEach((a,l)=>{const u=l%2*s,c=Math.floor(l/2)*s;t.fillStyle=a,t.fillRect(u,c,s,s),t.lineWidth=1.5;for(let d=0;d<26;d+=1){t.strokeStyle=`rgba(${d%2?"0, 0, 0":"255, 220, 180"}, 0.07)`,t.beginPath();const h=c+d/26*s+Math.random()*6;t.moveTo(u,h),t.bezierCurveTo(u+s*.3,h+Math.random()*10,u+s*.6,h-Math.random()*10,u+s,h),t.stroke()}}),t.strokeStyle="rgba(12, 6, 12, 0.8)",t.lineWidth=4;for(const a of[0,s,i])t.beginPath(),t.moveTo(a,0),t.lineTo(a,r),t.stroke(),t.beginPath(),t.moveTo(0,a),t.lineTo(i,a),t.stroke();As(t,i,r,3e3,.08)});return e.wrapS=jn,e.wrapT=jn,e}function cC(n){const e=mr(n,256,256,(t,i,r)=>{t.fillStyle="#4c2140",t.fillRect(0,0,i,r),t.fillStyle="#5d2b4c",t.fillRect(0,0,i/2,r),t.fillStyle="#b58548",t.fillRect(0,0,3,r),t.fillRect(i/2,0,3,r);for(const s of[64,192])Pr(t,i*.25,s,12,30,"#a9763f"),Pr(t,i*.25,s+6,26,9,"#a9763f"),Pr(t,i*.75,s-64,5,12,"#a9763f");As(t,i,r,1600,.1)});return e.wrapS=jn,e.wrapT=jn,e}function hC(n){const e=mr(n,256,256,(t,i,r)=>{t.fillStyle="#8fd3f0",t.fillRect(0,0,i,r),t.fillStyle="#fff3c4";for(let s=0;s<16;s+=1){const o=s%4*64+Math.floor(s/4)%2*32+14,a=Math.floor(s/4)*64+30;t.beginPath(),t.arc(o,a,13,.9,5.4),t.arc(o+6,a-2,9.5,5,1.2,!0),t.closePath(),t.fill()}As(t,i,r,1400,.08)});return e.wrapS=jn,e.wrapT=jn,e}function xo(n){const e=mr(n,256,256,(t,i,r)=>{t.fillStyle="#fff0b8",t.fillRect(0,0,i,r);for(let s=0;s<26;s+=1)t.strokeStyle=s%2?"rgba(160, 110, 30, 0.22)":"rgba(255, 255, 255, 0.6)",t.lineWidth=1+Math.random()*2,t.beginPath(),t.moveTo(Math.random()*i,Math.random()*r),t.lineTo(Math.random()*i,Math.random()*r),t.stroke();As(t,i,r,1500,.08)});return e.wrapS=jn,e.wrapT=jn,e}function fC(n){return mr(n,128,128,(e,t,i)=>{const r=e.createRadialGradient(t/2,i/2,0,t/2,i/2,t/2);r.addColorStop(0,"rgba(255, 255, 255, 0.9)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.35)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=r,e.fillRect(0,0,t,i)})}function dC(n){return mr(n,256,64,(e,t,i)=>{e.fillStyle="rgba(255, 255, 255, 0.35)",e.fillRect(0,0,t,i),e.fillStyle="rgba(255, 255, 255, 1)";for(let r=-i;r<t;r+=42)e.beginPath(),e.moveTo(r,i),e.lineTo(r+i,0),e.lineTo(r+i+20,0),e.lineTo(r+20,i),e.closePath(),e.fill()})}function pC(n){return mr(n,1024,208,(e,t,i)=>{e.fillStyle="#f0c25a",e.fillRect(0,0,t,i),e.fillStyle="#7d1226",e.fillRect(10,10,t-20,i-20),e.fillStyle="#a81c2e",e.fillRect(20,20,t-40,i-40);for(const r of[74,t-74]){e.save(),e.translate(r,i/2),e.fillStyle="#fff3d0",e.beginPath();for(let s=0;s<10;s+=1){const o=s%2?17:42,a=s/10*Math.PI*2-Math.PI/2;e.lineTo(Math.cos(a)*o,Math.sin(a)*o)}e.closePath(),e.fill(),e.restore()}Ky(e,"RUG RODEO",t/2,i/2+6,158,750,"#fff3d0","#3a0a16"),As(e,t,i,2600,.12)})}const Qi=11,wr=12.5,Ys=12,mC=2,mv=26,uf=5,yo=16723746,Mo=2883430;function Zy(){const n=new My;return n.absarc(0,0,.62,.75,Math.PI*2-.75,!1),n.absarc(.34,0,.44,Math.PI*2-1.3,1.3,!0),new Tm(n,{depth:.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1,curveSegments:20}).translate(0,0,-.05)}function Jy(n){return new et({color:16771488,map:xo(n),roughness:.7,emissive:16762186,emissiveIntensity:.55})}function gC(n){const e=new Mt,t=uC(n),i=170;t.repeat.set(Qi*2/uf,i/uf);const r=new ut(new Ai(Qi*2,i),new et({map:t,bumpMap:t,bumpScale:.6,roughness:.34,metalness:.05}));r.rotation.x=-Math.PI/2,r.position.z=-i/2+25,r.receiveShadow=!0,e.add(r);const s=cC(n);s.repeat.set(i/3,wr/3);const o=new et({map:s,bumpMap:s,bumpScale:.5,roughness:.85});for(const Q of[-1,1]){const se=new ut(new Ai(i,wr),o);se.rotation.y=-Q*Math.PI/2,se.position.set(Q*Qi,wr/2,r.position.z),se.receiveShadow=!0,e.add(se)}const a=new ut(new Ai(Qi*2,i),new et({color:3808310,map:xo(n),roughness:.95}));a.rotation.x=Math.PI/2,a.position.set(0,wr,r.position.z),e.add(a);const l=(Q,se,ce,he)=>Q.translate(se,ce,he),u=[],c=[],d=[],h=[];for(const Q of[-1,1]){const se=Q*(Qi-.7);u.push(l(new At(.55,.65,wr-1.6,18),se,wr/2,0)),u.push(l(new sn(1.7,.8,1.7),se,.4,0)),u.push(l(new sn(1.8,.7,1.8),se,wr-.35,0)),c.push(l(new _o(.72,.13,8,20).rotateX(Math.PI/2),se,.95,0)),c.push(l(new _o(.64,.13,8,20).rotateX(Math.PI/2),se,wr-.9,0));const ce=Q*(Qi-.12);h.push(l(new sn(.1,5.4,3),ce,5,Nn/2)),h.push(l(new At(1.5,1.5,.1,24,1).rotateZ(Math.PI/2),ce,7.7,Nn/2));for(const he of[-1.5,0,1.5])c.push(l(new sn(.2,5.6,.12),ce-Q*.08,5,Nn/2+he));for(const he of[2.3,5,7.7])c.push(l(new sn(.2,.12,3.1),ce-Q*.08,he,Nn/2));for(const he of[-1,1])for(let ve=0;ve<4;ve+=1)d.push(l(new At(.16,.3,8.6,8),Q*(Qi-.4),4.9,Nn/2+he*(1.75+ve*.32)));d.push(l(new sn(.7,.9,6),Q*(Qi-.35),9.5,Nn/2)),c.push(l(new sn(.16,.18,Nn),Q*(Qi-.08),1.7,0))}const f=xo(n),g=[[u,new et({color:13482420,map:f,bumpMap:f,roughness:.75})],[c,new et({color:14722622,bumpMap:f,roughness:.32,metalness:.85})],[d,new et({color:10231612,bumpMap:f,roughness:.8})],[h,new et({color:1780314,emissive:3362984,emissiveIntensity:.55,map:f,roughness:.15})]],S=g.map(([Q])=>$u(Q)),_=[];for(let Q=0;Q<Ys;Q+=1){const se=new Mt;g.forEach(([,ce],he)=>{const ve=new ut(S[he],ce);ve.castShadow=he===0,ve.receiveShadow=he<3,se.add(ve)}),e.add(se),_.push(se)}const p=xo(n),m=[[0,0],[1.5,0],[1.55,.25],[1.15,.45],[.92,.9],[.84,2.6],[.86,5.6],[.95,6],[.9,_i],[.55,_i-.18],[0,_i-.25]],y=[new Rc(m.map(([Q,se])=>new me(Q,se)),26)];for(let Q=0;Q<11;Q+=1){const se=Q*2.4,ce=.7+Q*37%10*.22;y.push(new On(.16,ce,4,8).translate(Math.cos(se)*.86,_i-.35-ce/2,Math.sin(se)*.86)),y.push(new xt(.23,8,8).translate(Math.cos(se)*.88,_i-.4-ce,Math.sin(se)*.88))}const x=$u(y.map(Q=>Q.index?Q.toNonIndexed():Q)),T=new At(.07,.09,.6,6).translate(0,_i+.05,0),A=new et({color:1708560,roughness:1}),v=new Rc([[0,0],[.3,.22],[.36,.5],[.22,1],[.08,1.45],[0,1.7]].map(([Q,se])=>new me(Q,se)),14),M=fC(n),C=dC(n),E=[];for(const Q of[-1,1]){const se=Q<0?yo:Mo,ce=new et({color:Q<0?11735068:817722,map:p,bumpMap:p,bumpScale:.8,roughness:.38,emissive:se,emissiveIntensity:.1}),he=new sl({color:new $e(Q<0?16752688:14221136).multiplyScalar(2.4),fog:!1}),ve=new hy({map:M,color:se,blending:yc,depthWrite:!1,fog:!1}),Ke=[];for(let Be=0;Be<Ys;Be+=1){const Ye=new Mt,Pe=new ut(x,ce);Pe.castShadow=!0,Pe.receiveShadow=!0;const ee=new ut(v,he);ee.position.y=_i+.2;const fe=new $w(ve);fe.position.y=_i+1,fe.scale.setScalar(6),Ye.add(Pe,new ut(T,A),ee,fe),e.add(Ye);const ge=new sl({map:C,color:se,transparent:!0,opacity:0,depthWrite:!1}),pe=new ut(new Ai(_i+1.4,2),ge);pe.rotation.x=-Math.PI/2,pe.visible=!1,e.add(pe),Ke.push({pivot:Ye,flame:ee,halo:fe,warning:pe,warningMaterial:ge})}E.push(Ke)}const P=Zy(),I=Jy(n),k=new et({color:4860436,roughness:.8}),L=$u([new xt(.06,8,8).translate(-.33,.14,.1),new _o(.13,.025,6,10,Math.PI*.8).rotateZ(Math.PI*1.1).translate(-.28,-.08,.09)]),z=new At(.018,.018,1,4).translate(0,.5,0),$=new et({color:16115400,roughness:1}),H=[];for(let Q=0;Q<mv;Q+=1){const se=new Mt,ce=new Mt,he=new ut(P,I);he.castShadow=!0,ce.add(he,new ut(L,k));const ve=new ut(z,$);ve.position.y=.6,ve.scale.y=9,se.add(ce,ve),se.visible=!1,e.add(se),H.push(se)}const W=[];for(const[Q,se]of[[-1,-3],[1,-3],[-1,-24],[1,-24]]){const ce=new Am(Q<0?yo:Mo,se>-10?80:300,42,1.7);ce.position.set(Q*6.2,6.2,se),e.add(ce),W.push(ce)}let B={moons:[]},X=new Map,j=0,_e=Ys,ke=0;const J=[];return{group:e,lamplight:1,setCourse(Q){B=Q,X=new Map(Q.falls.map(se=>[se.slot,se.side]))},thin(Q){_e=Q?Ys-4:Ys,_.forEach((se,ce)=>{se.visible=ce<_e}),E.forEach(se=>se.forEach(({pivot:ce},he)=>{ce.visible=he<_e}))},hurdle(Q,se,ce){let he=0;const ve=j-se,Ke=Math.floor(ve/Nn),Be=X.get(Ke);if(Be!==void 0&&Q*Be>-Pm(Ke)){const Ye=Math.abs(fl(Ke)-ve)/3.6;Ye<1&&(he=(1-Ye*Ye)*ce)}return he},update(Q,se,ce,he,ve,Ke){j=Q,ke=Ke?Math.min(1,ke+.06):0;const Be=n.reducedMotion?0:Math.max(0,he-1)*.022;t.offset.y=Q/uf%1;const Ye=Math.floor(Q/Nn)-mC;for(let Pe=0;Pe<Ys;Pe+=1){const ee=Ye+Pe,fe=fl(ee)-Q;_[Pe].position.z=-(fe+Nn/2),E.forEach((ge,pe)=>{const ye=pe===0?-1:1,Fe=ge[Pe],Oe=qy(ee);Fe.pivot.position.set(ye*rp,0,-fe);const Y=Math.max(.001,Math.min(1,(fe+(X.get(ee)===ye?3.5:1.5))/2.5));Fe.pivot.scale.setScalar(Oe*(1+(Y-1)*ke));let qe=Math.sin(se*7+ee*1.3)*Be;const Qe=X.get(ee)===ye;if(Qe)if(qe=0,fe<xu){const _t=Math.min(1,(xu-fe)/(xu-$y));qe=Math.PI/2*_t*_t}else fe<_u&&(qe=Math.sin(fe*1.3)*.09*((_u-fe)/(_u-xu)));Fe.pivot.rotation.z=ye*qe,Fe.pivot.position.y=Qe?Math.sin(qe)*.85*Oe:0;const F=1+Math.sin(se*11+ee*2.1+pe)*.1+Math.sin(se*17.3+ee)*.06;Fe.flame.scale.set(1+ve*.5,F*(1+ve*.9),1+ve*.5),Fe.flame.rotation.z=-ye*qe*.8,Fe.flame.visible=!Qe||fe>2,Fe.halo.scale.setScalar(5.6+F+ve*4),Fe.warning.visible=Pe<_e&&Qe&&fe<_u&&fe>-8,Fe.warning.visible&&(Fe.warning.position.set(ye*(rp-(_i+1.4)*Oe/2),.03,-fe),Fe.warning.scale.setScalar(Oe),Fe.warningMaterial.opacity=n.reducedMotion?.7:.55+.35*Math.sin(se*14))})}J.length=0;for(let Pe=0;Pe<B.moons.length&&J.length<mv;Pe+=1){const ee=B.moons[Pe].at-Q;ee>-8&&ee<95&&!ce.has(Pe)&&J.push(Pe)}H.forEach((Pe,ee)=>{if(Pe.visible=ee<J.length,!Pe.visible)return;const fe=B.moons[J[ee]];Pe.position.set(fe.x,fe.y,-(fe.at-Q)),Pe.rotation.z=Math.sin(se*2.4+J[ee])*.09,Pe.visible=!Ke||fe.at-Q>1.5;const ge=fe.at-Q,pe=Math.max(0,1-Math.abs(ge-3)/6),ye=Math.min(1,Math.max(.001,(ge+3.4)/2.6));Pe.children[0].scale.setScalar(fe.size*ye*(1+pe*.12*Math.sin(se*13))),Pe.children[1].visible=ye>.9,Pe.children[1].position.y=fe.size*.58,Pe.children[0].rotation.y=Math.sin(se*2.2+J[ee]*1.7)*.45}),W.forEach((Pe,ee)=>{Pe.intensity=(ee<2?80*this.lamplight:300)*(1+ve*.9)*(1+Math.sin(se*9+ee*2)*.05+Math.sin(se*15.7+ee)*.03)})}}}const vC=6;class _C{constructor(e){this.next=0,this.spare=new kt,this.colour=new $e,this.count=e,this.limit=e,this.place=new Float32Array(e*3),this.speed=new Float32Array(e*3),this.life=new Float32Array(e),this.size=new Float32Array(e),this.mesh=new xl(new Ai(1,.7),new et({roughness:.7,side:wi,emissive:16777215,emissiveIntensity:.06}),e),this.mesh.frustumCulled=!1;for(let t=0;t<e;t+=1)this.mesh.setColorAt(t,this.colour.set(16777215));this.clear()}clear(){this.life.fill(0),this.update(0,0)}burst(e,t,i,r,s){for(let o=0;o<t;o+=1){const a=this.next;this.next=(this.next+1)%this.limit,this.place.set([e.x,e.y,e.z],a*3);const l=Math.random()*Math.PI*2,u=Math.random()*i;this.speed.set([Math.cos(l)*u,(.35+Math.random()*.9)*i,Math.sin(l)*u],a*3),this.life[a]=.9+Math.random()*.8,this.size[a]=r*(.6+Math.random()*.8),this.mesh.setColorAt(a,this.colour.set(s[o%s.length]))}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}update(e,t){for(let i=0;i<this.count;i+=1){const r=i*3;this.life[i]=Math.max(0,this.life[i]-e),this.life[i]>0&&(this.speed[r+1]-=9*e,this.place[r]+=this.speed[r]*e,this.place[r+1]+=this.speed[r+1]*e,this.place[r+2]+=(this.speed[r+2]+t*.8)*e,this.place[r+1]<.05&&(this.place[r+1]=.05,this.speed[r]*=.8,this.speed[r+1]=0)),this.spare.position.set(this.place[r],this.place[r+1],this.place[r+2]),this.spare.rotation.set(this.life[i]*9+i,this.life[i]*6+i*2,0),this.spare.scale.setScalar(Math.max(1e-4,Math.min(1,this.life[i]*3)*this.size[i]*Math.min(1,Math.max(0,(vC-this.place[r+2])/3)))),this.spare.updateMatrix(),this.mesh.setMatrixAt(i,this.spare.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}}const xC=new D(0,1,0),cf=new D;function ps(n,e,t,i=1){cf.subVectors(t,e);const r=Math.max(.01,cf.length());n.position.addVectors(e,t).multiplyScalar(.5),n.scale.set(i,r,i),n.quaternion.setFromUnitVectors(xC,cf.divideScalar(r))}const gv=(n,e,t,i)=>n+(e-n)*Math.min(1,t*i),xi=(n,e,t)=>Math.min(t,Math.max(e,n));function It(n,e,t=0,i=0,r=0){const s=new ut(n,e);return s.position.set(t,i,r),s.castShadow=!0,s.receiveShadow=!0,s}class Nc{constructor(){this.pieces=new Map}add(e,t,i=0,r=0,s=0){const o=(t.index?t.toNonIndexed():t).translate(i,r,s),a=this.pieces.get(e);return a?a.push(o):this.pieces.set(e,[o]),this}into(e){this.pieces.forEach((t,i)=>e.add(It($u(t),i)))}}function Lm(n,e){const t=new et({color:16777215,roughness:.2,emissive:16777215,emissiveIntensity:.12}),i=new et({color:657932,roughness:.15}),r=new Mt,s=[];for(const o of[-1,1]){r.add(It(new xt(n,16,14),t,o*e,0,0));const a=It(new xt(n*.48,12,10),i,o*e,0,n*.72);r.add(a),s.push(a)}return{group:r,pupils:s}}const Di=1.45;class yC{constructor(e){this.group=new Mt,this.over=new D,this.body=new Mt,this.head=new Mt,this.legs=[],this.hooves=[],this.stride=0,this.from=new D,this.to=new D;const t=Ml(e);t.repeat.set(5,5);const i=new et({color:12087612,bumpMap:t,bumpScale:.5,roughness:.7}),r=new et({color:16769702,bumpMap:t,roughness:.9}),s=new et({color:15781806,bumpMap:xo(e),roughness:.6}),o=new et({color:2959930,bumpMap:t,roughness:.5}),a=new et({color:14689374,bumpMap:t,roughness:.4}),l=new et({color:14267242,bumpMap:t,roughness:.9}),u=new Nc;u.add(i,new On(.52,1.1,6,20).rotateX(Math.PI/2),0,0,0);for(const d of[-1,1])u.add(i,new xt(.4,16,14),d*.24,.08,.62);u.add(i,new On(.28,.9,6,16).rotateX(-.35),0,.75,-.85),u.add(a,new _o(.55,.1,10,24),0,0,.1);for(let d=0;d<6;d+=1)u.add(r,new xt(.17,10,8),0,.42+d*.17,-.5-d*.075);u.into(this.body),this.head.position.set(0,1.5,-1.02);const c=new Nc;c.add(i,new xt(.36,20,16)),c.add(i,new On(.25,.4,6,16).rotateX(Math.PI/2+.3),0,-.12,.34),c.add(s,new xt(.29,18,14),0,-.24,.66),c.add(o,new xt(.05,8,8),-.11,-.16,.91),c.add(o,new xt(.05,8,8),.11,-.16,.91),c.add(s,new sn(.24,.1,.06),0,-.4,.86);for(const d of[-1,1])c.add(i,new jc(.11,.36,10).rotateZ(-d*.35),d*.27,.38,-.04);c.add(r,new xt(.17,10,8),0,.27,.2),c.add(o,new At(.34,.34,.05,22),0,.38,-.02),c.add(o,new At(.24,.22,.42,20),0,.6,-.02),c.add(a,new At(.235,.23,.09,20),0,.45,-.02),c.into(this.head),this.eyes=Lm(.17,.2),this.eyes.group.position.set(0,.12,.27),this.head.add(this.eyes.group),this.body.add(this.head),this.tail=It(new On(.13,.8,5,12).translate(0,-.5,0),r,0,.28,1.02),this.body.add(this.tail),this.body.scale.setScalar(Di),this.group.add(this.body);for(let d=0;d<4;d+=1)this.legs.push(It(new At(.17*Di,.1*Di,1,12),i)),this.hooves.push(It(new At(.12*Di,.16*Di,.18*Di,14),o));this.rope=It(new At(.07,.07,1,8),l),this.group.add(...this.legs,...this.hooves,this.rope)}update(e,t){const{body:i}=this,{time:r,since:s}=t,o=t.how==="flop"?Math.min(1,s*2.2):0;this.stride+=e*t.hurry*(1-o);const a=Math.abs(Math.sin(this.stride*.5));i.position.set(t.x,(1.42+a*.28-o*.85)*Di+t.hop,t.z),i.rotation.set(Math.sin(this.stride*.5+.8)*.13*(1-o)+t.heave*.22,0,o*1.25);const l=(a-.5)*.2*(1-o);i.scale.set(Di*(1-l*.5),Di*(1-l*.6),Di*(1+l)),i.updateMatrixWorld();for(let u=0;u<4;u+=1){const c=u%2===0?-1:1,d=u>1?1:-1,h=this.stride*.5+(d>0?.9:3.4)+(c>0?.5:0);i.localToWorld(this.from.set(c*.27,-.2,d*.6)),o>0?i.localToWorld(this.to.set(c*.27+.1,-1.25+Math.sin(r*9+u*2)*.12,d*.9)):this.to.set(this.from.x+c*.06,.12+t.hop+Math.max(0,Math.cos(h))*.95,this.from.z+Math.sin(h)*1.25),ps(this.legs[u],this.from,this.to),this.hooves[u].position.copy(this.to)}this.head.rotation.set(.12+a*.16-t.heave*.3,Math.sin(r*2.1)*.22,Math.sin(r*5)*.1),this.tail.rotation.set(-.9-a*.5,0,Math.sin(r*9)*.45),this.eyes.group.scale.setScalar(1+t.heave*.5),this.eyes.pupils.forEach((u,c)=>u.position.setY(Math.sin(r*15+c*2.6)*.06)),this.rope.visible=t.how==="pull",i.localToWorld(this.from.set(0,.05,.75)),ps(this.rope,this.from,t.tied),i.localToWorld(this.over.set(0,2.6,-1))}}const tr=4.4,MC=10,SC=22,la=20;class wC{constructor(e){this.group=new Mt,this.geometry=new Ai(Fa*2,tr,MC,SC).rotateX(-Math.PI/2),this.pose={x:0,z:0,yaw:0,roll:0,pitch:0,lift:.5,ripple:.1,snap:0,time:0},this.spare=new kt;const t=Ml(e);t.repeat.set(6,9);const i=new et({map:lC(e),bumpMap:t,bumpScale:1.4,roughness:.92,side:wi});this.positions=this.geometry.getAttribute("position"),this.flat=new Float32Array(this.positions.count*2);for(let s=0;s<this.positions.count;s+=1)this.flat[s*2]=this.positions.getX(s),this.flat[s*2+1]=this.positions.getZ(s);const r=new ut(this.geometry,i);r.castShadow=!0,r.receiveShadow=!0,r.frustumCulled=!1,this.tassels=new xl(new On(.035,.24,3,6).rotateX(Math.PI/2),new et({color:15981722,bumpMap:t,roughness:.9}),la*2),this.tassels.castShadow=!0,this.tassels.frustumCulled=!1,this.group.add(r,this.tassels)}height(e,t){const{ripple:i,snap:r,time:s}=this.pose,o=.55+.45*Math.min(1,(t+tr/2)/tr),a=t+tr/2-r*(tr+1.6)+.5;return(r>0?Math.exp(-a*a*2.6)*.46:0)+(Math.sin(t*2.1+s*11)+Math.sin(t*1.2+e*1.4+s*7.3)*.6)*i*o}point(e,t,i){return i.set(e,this.height(e,t),t),this.group.localToWorld(i)}set(e){this.pose=e,this.group.position.set(e.x,e.lift,e.z),this.group.rotation.set(e.pitch,e.yaw,e.roll),this.group.updateMatrixWorld();for(let t=0;t<this.positions.count;t+=1)this.positions.setY(t,this.height(this.flat[t*2],this.flat[t*2+1]));this.positions.needsUpdate=!0,this.geometry.computeVertexNormals();for(let t=0;t<la*2;t+=1){const i=t<la?-1:1,r=-Fa+.07+t%la/(la-1)*(Fa*2-.14),s=i*tr/2;this.spare.position.set(r,this.height(r,s)-.03,s+i*.14),this.spare.rotation.set(i*(.25+Math.sin(e.time*13+t)*.25),0,0),this.spare.updateMatrix(),this.tassels.setMatrixAt(t,this.spare.matrix)}this.tassels.instanceMatrix.needsUpdate=!0}}function Qy(n,e,t,i,r,s,o){const a={arms:[],legs:[],hands:[],feet:[]};for(let l=0;l<2;l+=1)a.arms.push(It(new At(s*.85,s,1,10),e)),a.legs.push(It(new At(s*1.25,s*1.05,1,10),t)),a.hands.push(It(new xt(o,12,10),i)),a.feet.push(It(new On(.13,.24,4,10).rotateX(Math.PI/2),r));return n.add(...a.arms,...a.legs,...a.hands,...a.feet),a}const uo=.86;class EC{constructor(e){this.group=new Mt,this.at=new D,this.crown=new D,this.body=new Mt,this.head=new Mt,this.hat=new Mt,this.from=new D,this.to=new D,this.reach=[new D(-1,1.2,0),new D(1,.7,.3)],this.feet=[new D,new D],this.launch=new D,this.headTurn=0;const t=Ml(e);t.repeat.set(4,4);const i=hC(e);i.repeat.set(1.6,1.2);const r=new et({map:i,bumpMap:t,roughness:.85}),s=new et({color:9425904,bumpMap:t,roughness:.85}),o=new et({color:15905930,roughness:.6}),a=new et({color:9064226,bumpMap:t,bumpScale:.4,roughness:.65}),l=new et({color:16765773,roughness:.4,metalness:.4});this.body.add(It(new On(.36,.5,6,18),r,0,.45,0)),this.body.add(It(new xt(.42,20,16),r,0,.08,.1)),this.flap=new Mt,this.flap.position.set(0,.2,.5),this.flap.add(It(new sn(.56,.42,.04),s,0,-.2,0));for(const d of[-.21,.21])this.flap.add(It(new xt(.05,10,8),l,d,-.05,.03));this.body.add(this.flap),this.head.position.set(0,1.18,0),this.head.add(It(new xt(.34,22,18),o)),this.eyes=Lm(.13,.14),this.eyes.group.position.set(0,.06,-.27),this.eyes.group.rotation.y=Math.PI,this.mouth=It(new xt(.1,12,10),new et({color:5902104,roughness:.5}),0,-.15,-.28);for(const d of[-1,1])this.head.add(It(new xt(.09,10,8),o,d*.34,0,0));this.head.add(this.eyes.group,this.mouth);const u=It(new At(.62,.62,.05,28),a),c=u.geometry.getAttribute("position");for(let d=0;d<c.count;d+=1)c.setY(d,c.getY(d)+Math.pow(Math.abs(c.getX(d))/.62,2.4)*.26);u.geometry.computeVertexNormals(),this.hat.add(u,It(new At(.24,.32,.38,18),a,0,.2,0),It(new At(.325,.335,.08,18),l,0,.07,0)),this.head.add(this.hat),this.body.add(this.head),this.group.add(this.body),this.limbs=Qy(this.group,r,r,o,a,.13,.13)}spot(e,t,i,r){return r.set(e,t,i).multiply(this.body.scale).applyQuaternion(this.body.quaternion).add(this.body.position)}update(e,t,i){const{time:r,since:s}=i,{body:o,feet:a,reach:l}=this,u=i.how==="fall";let c=i.panic>.55?Math.PI*(i.side<0?-.82:.82):i.lean*-.4,d=.2+i.kick*.18;if(u){const f=Math.min(s,uo)/uo,g=Math.max(0,s-uo),S=g>0?Math.exp(-g*5.5)*Math.cos(g*15):0,_=Math.sin(f*Math.PI)*.3;o.scale.set(1-_*.4+S*.45,1+_+S*.25,1-_*.4-S*.6),o.position.set(this.launch.x+i.side*(1.5*f+.35*(1-Math.exp(-g*4))),Xu.lerp(this.launch.y,.42,f*f)+Math.sin(f*Math.PI)*1.5+Math.abs(Math.sin(g*9))*.22*Math.exp(-g*5),this.launch.z+.9*f),o.rotation.set((-Math.PI/2-Math.PI*2)*f,0,i.side*-.35*f),c=0,d=.2+Math.sin(f*Math.PI)*1.4;for(let p=0;p<2;p+=1){const m=p===0?-1:1,y=g>0?Math.sin(r*5+p*2.4)*.12:Math.sin(r*26+p*3)*.3;this.spot(m*.32,-.62+Math.abs(y)*.3,g>0?.5+y:y,a[p]),this.spot(m*.95,.95+y,y*.4,l[p])}}else{const f=i.how==="win",g=f&&s<6?Math.abs(Math.sin(s*7))*.4:0;t.point(i.across-.4,.55,a[0]),t.point(i.across+.4,.25,a[1]),a[0].y+=.12+g*.6,a[1].y+=.12+g*.6;const S=f?(.5-g/.4)*.3*Math.max(0,Math.min(1,6-s)):i.kick*Math.cos((1-i.kick)*6.5)*.3-(i.reachFor?.16:0);o.scale.set(1+S*.75,1-S,1+S*.75),o.position.addVectors(a[0],a[1]).multiplyScalar(.5),o.position.y+=.7-i.kick*.2+g*.4,o.position.x+=i.lean*.3,o.rotation.set(-.16+i.kick*.22,0,-i.lean*.5+i.slipSpeed*.16+Math.sin(r*8)*.03),this.launch.copy(o.position);const _=.1+i.panic*.42;for(let p=0;p<2;p+=1){const m=p===0?-1:1,y=i.reachFor!==null&&m===i.reachSide;f?this.to.set(m*.6,1.75,0):y?this.to.set(m*1.35,2.05,-.5):this.to.set(m*(.95+i.panic*.2),(p===0?1.35:.8)+Math.sin(r*(10+i.panic*12)+p*2.4)*_,Math.cos(r*9+p)*_*.7),this.spot(this.to.x,this.to.y,this.to.z,this.to),y&&i.reachFor&&this.to.lerp(i.reachFor,.92),l[p].lerp(this.to,e===0?1:Math.min(1,e*(y?40:22)))}}for(let f=0;f<2;f+=1){const g=f===0?-1:1;this.spot(g*.34,.78,0,this.from),ps(this.limbs.arms[f],this.from,l[f]),this.limbs.hands[f].position.copy(l[f]),this.spot(g*.2,0,.05,this.from),ps(this.limbs.legs[f],this.from,a[f]),this.limbs.feet[f].position.copy(a[f]),this.limbs.feet[f].quaternion.copy(u?o.quaternion:t.group.quaternion)}this.headTurn=gv(this.headTurn,c,13,e),this.head.rotation.set(u&&s>uo?.35:.1,this.headTurn,0),this.hat.position.y=gv(this.hat.position.y,d,18,e),this.hat.rotation.y=u?s*9*Math.max(0,1-s):0;const h=.05+i.panic*.07+(i.reachFor?.04:0);this.mouth.scale.set(.7+i.panic*.4,h*14,.6),this.eyes.group.scale.setScalar(1+i.panic*.5+(i.reachFor?.2:0)),this.eyes.pupils.forEach((f,g)=>f.position.setY(Math.sin(r*17+g*2)*.05*(.3+i.panic))),this.flap.rotation.x=-.12-i.kick*.9-Math.abs(Math.sin(r*6))*.25,this.at.copy(o.position),this.crown.set(0,.4,0),this.hat.updateWorldMatrix(!0,!1),this.hat.localToWorld(this.crown)}}const TC={butler:{coat:2959930,front:16184042,trim:14689374,hair:2759186,legs:2959930,feet:2759186,skin:15777952},chef:{coat:16052714,front:16776694,trim:16742943,hair:8008978,legs:4876940,feet:3351324,skin:14260850},grandma:{coat:15231654,front:16762076,trim:4838338,hair:14276326,legs:15915460,feet:4838338,skin:16043444}};class hf{constructor(e,t="butler"){this.role=t,this.group=new Mt,this.over=new D,this.grip=new D,this.body=new Mt,this.head=new Mt,this.brows=[],this.rope=null,this.calm=new $e(15777952),this.cross=new $e(16726562),this.from=new D,this.to=new D,this.stride=Math.random()*6;const i=TC[t],r=Ml(e);r.repeat.set(4,4);const s=new et({color:i.coat,bumpMap:r,roughness:.7}),o=new et({color:i.front,bumpMap:xo(e),roughness:.6}),a=new et({color:i.trim,bumpMap:r,roughness:.4}),l=new et({color:i.hair,bumpMap:r,roughness:.6}),u=t==="butler"?s:new et({color:i.legs,bumpMap:r,roughness:.7}),c=t==="butler"?l:new et({color:i.feet,bumpMap:r,roughness:.6});this.calm.set(i.skin),this.face=new et({color:this.calm,roughness:.55});const d=new Nc;d.add(s,new xt(.66,22,18).scale(1,1.12,.92),0,.5,0),d.add(o,new xt(.5,20,16).scale(.8,1.25,.6),0,.62,.36),d.add(s,new xt(.44,20,16),0,1.02,-.04);for(const f of[.4,.62,.84])d.add(t==="butler"?l:a,new xt(t==="butler"?.045:.065,8,8),0,f,.68-Math.abs(f-.6)*.15);for(const f of[-1,1])t!=="grandma"&&d.add(a,new jc(.14,.3,12).rotateZ(f*Math.PI/2),f*.13,1.2,.46),t==="butler"&&d.add(s,new sn(.34,.8,.06),f*.2,-.15,-.5);t==="grandma"&&d.add(s,new At(.6,.82,.62,22),0,.02,0),d.into(this.body),this.head.position.set(0,1.62,.06);const h=new Nc;h.add(this.face,new xt(.42,24,20)),h.add(this.face,new xt(t==="chef"?.17:.13,12,10),0,-.02,.44),this.eyes=Lm(.15,.16),this.eyes.group.position.set(0,.14,.33),this.head.add(this.eyes.group);for(const f of[-1,1]){t!=="grandma"&&h.add(l,new On(.075,t==="chef"?.16:.3,4,10).rotateZ(f*(Math.PI/2-(t==="chef"?-.3:.35))),f*(t==="chef"?.14:.2),-.17,.4);const g=It(new On(.045,.22,4,8).rotateZ(Math.PI/2),l,f*.17,.34,.4);this.brows.push(g),this.head.add(g)}if(t==="butler")h.add(s,new At(.56,.56,.06,26),0,.35,0),h.add(s,new At(.4,.36,.66,24),0,.7,0),h.add(a,new At(.385,.375,.13,24),0,.45,0);else if(t==="chef"){h.add(o,new At(.38,.36,.42,22),0,.5,0);for(let f=0;f<6;f+=1)h.add(o,new xt(.27,12,10),Math.cos(f*1.047)*.27,.84,Math.sin(f*1.047)*.27);h.add(o,new xt(.34,14,12),0,1,0)}else{h.add(l,new xt(.47,20,16),0,.12,-.12);for(let f=0;f<7;f+=1){const g=(f/6-.5)*2.7;h.add(a,new On(.1,.2,4,10).rotateX(Math.PI/2),Math.sin(g)*.42,.22+Math.cos(g)*.36,0)}h.add(a,new On(.05,.16,4,8).rotateZ(Math.PI/2),0,-.2,.38)}h.into(this.head),this.body.add(this.head),this.group.add(this.body),this.limbs=Qy(this.group,s,u,t==="butler"?o:this.face,c,.15,.2),t!=="butler"&&(this.rope=It(new At(.06,.06,1,8),new et({color:14267242,bumpMap:r,roughness:.9})),this.group.add(this.rope))}spot(e,t,i,r){return r.set(e,t,i).multiply(this.body.scale).applyQuaternion(this.body.quaternion).add(this.body.position)}update(e,t,i){const{body:r,limbs:s}=this,{time:o,since:a,size:l}=i,u=i.how==="flop"?Math.min(1,a*2.6):0;this.stride+=e*i.hurry/Math.sqrt(l);const c=i.how==="gloat"?Math.abs(Math.sin(a*9+this.group.id))*.35:0,d=i.how==="flop"?.22*Math.exp(-a*3):i.how==="gloat"?.16-c*.9:i.windup*.26-i.heave*.26;r.scale.set(l*(1+d*.7),l*(1-d),l*(1+d*.7)),r.position.set(i.x,(.82+Math.abs(Math.sin(this.stride))*.08-i.windup*.2+c-u*.25)*l+i.hop,i.z),r.rotation.set(-.12+i.windup*.35-i.heave*.6-u*1.35,0,-i.side*(i.windup*.12+i.heave*.34));for(let h=0;h<2;h+=1){const f=h===0?-1:1;if(u>0)this.spot(f*.34,-.5,.35+Math.sin(o*14+h*3)*.2*Math.max(0,1.6-a),this.to);else{const S=this.stride+h*Math.PI;this.to.set(i.x+f*.27*l,(.13+c*.7+Math.max(0,Math.sin(S))*.36)*l+i.hop*1.12,i.z+(-.1+Math.cos(S)*.5)*l)}this.spot(f*.26,.05,0,this.from),ps(s.legs[h],this.from,this.to,l),s.feet[h].position.copy(this.to),s.feet[h].scale.setScalar(l),u>0?this.spot(f*1.15,1.2,.1,this.to):i.how==="gloat"&&this.role!=="butler"?this.spot(f*.8,1.9+Math.sin(o*14+h)*.2,.1,this.to):this.role==="butler"?t.point(f*.85,-tr/2+.05,this.to):this.spot(f*.14+.05,.72-i.heave*.25,1.02-i.heave*.35+h*.16,this.to),h===0?this.grip.copy(this.to):this.grip.lerp(this.to,.5),this.spot(f*.5,1.05,.1,this.from),ps(s.arms[h],this.from,this.to,l),s.hands[h].position.copy(this.to),s.hands[h].scale.setScalar(1+(l-1)*.6);const g=.3+i.windup*.45+i.heave*.3;this.brows[h].rotation.z=f*g*(i.how==="pull"?1:-.8),this.brows[h].position.y=.36-i.windup*.05+c*.2}this.rope&&(this.rope.visible=i.how==="pull",t.point(xi(i.x-t.group.position.x,-1.2,1.2),-tr/2,this.to),ps(this.rope,this.grip,this.to)),this.face.color.copy(this.calm).lerp(this.cross,Math.min(1,i.windup*.85+i.heave*.5)),this.head.rotation.set(.1-i.heave*.2,Math.sin(o*3)*.08,Math.sin(o*22)*.05*i.windup),this.eyes.group.scale.setScalar(1+i.heave*.55+i.windup*.2),this.eyes.pupils.forEach((h,f)=>h.position.setY(Math.sin(o*13+f*2.2)*.05-.02)),this.over.copy(r.position),this.over.y+=2.95*l}}const AC=1.75;class bC{constructor(e){this.group=new Mt,this.joined=[0,0,0],this.swell=0,this.tied=new D,this.butler=new hf(e),this.chef=new hf(e,"chef"),this.grandma=new hf(e,"grandma"),this.horse=new yC(e),this.group.add(this.butler.group,this.chef.group,this.grandma.group,this.horse.group)}reset(){this.joined=[0,0,0],this.swell=0}newest(e,t){return t.copy(e===1?this.chef.over:e===2?this.grandma.over:e===3?this.horse.over:this.butler.over)}update(e,t,i,r){const{how:s,since:o,windup:a,heave:l,side:u,hurry:c,time:d}=i;this.joined=this.joined.map((p,m)=>i.act>m?Math.min(1,p+e*.95):0),this.swell=i.act>3?Math.min(1,this.swell+e*.8):0;const h=s==="flop"?Math.max(0,this.swell-o*1.6):(Math.floor(this.swell*3)+Math.min(1,this.swell*3%1*3))/3,f=1+Math.min(1,h)*(AC-1)*(1+a*.14-l*.05),g=i.z-(f-1)*1.5;this.butler.update(e,t,{how:s,since:o,x:i.x,z:g,size:f,hop:r(i.x,g,2.1),windup:a,heave:l,side:u,hurry:c,time:d});const S=(p,m,y,x)=>{const T=this.joined[m];if(p.group.visible=T>0,T===0)return;const A=1-(1-T)*(1-T),v=xi(i.x+y*(2.3+(f-1)*1.1)+u*l*.4,-5.3,5.3),M=g-x-l*.35,C=y*9.6,E=C+(v-C)*A,P=M-(1-A)*5;p.update(e,t,{how:s,since:Math.max(0,o-.08*(m+1)),x:E,z:P,size:m===1?.88:1.04,hop:Math.max(r(E,P,2.1),Math.sin(T*Math.PI*3)*(1-T)*.9),windup:a*T,heave:l,side:u,hurry:c*(m===1?1.35:1.1),time:d+m*1.7})};S(this.chef,0,-1,1.5),S(this.grandma,1,1,1.9);const _=this.joined[2];if(this.horse.group.visible=_>0,_>0){const p=1-(1-_)*(1-_),m=i.x*.8,y=g-4.8-(f-1)*1.4-(1-p)*9;this.tied.set(i.x,1.25*f,g-.5*f),this.horse.update(e,{how:s,since:o,x:m+(1-p)*8,z:y-l*.9,hop:r(m,y,2.3),heave:l,hurry:c*1.25,time:d,tied:this.tied})}}}const RC='ui-rounded, "Arial Rounded MT Bold", "Trebuchet MS", system-ui, sans-serif',vv="#21101f",qs="#fff3d0",CC="#ffd23f",_v=1.05;class PC{constructor(e){this.pops=[],this.headline=null,this.second=null,this.tilt=1,this.placed=[],this.seen=new D,this.canvas=e}clear(){var e;this.pops=[],this.headline=null,this.second=null,(e=this.canvas.getContext("2d"))==null||e.clearRect(0,0,this.canvas.width,this.canvas.height)}project(e,t){return this.seen.copy(e).project(t),{x:(this.seen.x*.5+.5)*this.canvas.width,y:(.5-this.seen.y*.5)*this.canvas.height}}shout(e,t=qs,i=1,r=.95){this.tilt=-this.tilt;const s={text:e,colour:t,age:0,lasts:r,rank:i,tilt:this.tilt,side:null},o=this.headline,a=o!==null&&o.rank>i?s:o;a!==s&&(this.headline=s),a&&(!this.second||this.second.rank<=a.rank)&&(this.second=a)}pop(e,t,i,r=qs,s=1,o=46){const{x:a,y:l}=this.project(t,i);this.pops.length>5&&this.pops.shift(),this.pops.push({text:e,x:a,y:l,age:0,size:s,colour:r,rise:o})}draw(e,t){const i=this.canvas.getContext("2d");if(!i)return;const{free:r,shape:s}=t.layout;i.clearRect(0,0,this.canvas.width,this.canvas.height);const o={left:r.left+8,top:r.top+6,right:r.right-8,bottom:r.bottom-6},a=o.right-o.left,l=o.bottom-o.top;if(a<60||l<60)return;i.textAlign="center",i.textBaseline="middle",i.lineJoin="round";const u=s==="wide"?34:24;this.placed=[];const c=this.project(t.rider,t.camera),d=this.project(this.seen.copy(t.rider).setY(t.rider.y+1.75),t.camera),h=Math.max(20,c.y-d.y),f=o.top,g=Math.min(s==="wide"?104:s==="short"?58:64,l*.26);for(const x of[this.headline,this.second]){if(!x)continue;const T=x===this.headline;if(x.age+=e,x.age>=x.lasts)T?this.headline=null:this.second=null;else{const A=T?g:g*.62;o.top=T?f:f+g*1.36;const v=t.steady?1:1+Math.pow(Math.max(0,1-x.age*6),2)*.9+Math.sin(Math.min(1,x.age*3)*Math.PI)*.05,M=t.steady?0:Math.sin(x.age*46)*A*.06*Math.max(0,1-x.age*3),C=(o.left+o.right)/2;!T&&x.side===null&&(x.side=d.y-h*.3>o.top+A*1.4?0:c.x>C?-1:1);const E=C+(T?0:(x.side??0)*a);this.words(i,x.text,E+M,o.top+A*.66,A,x.colour,Math.min(1,(x.lasts-x.age)*6),o,T?v:Math.min(v,1.2),!1,x.tilt*.035),o.top+=A*1.36}}const S=Math.min(s==="wide"?66:44,l*.2),_=Math.min(a/2-S,s==="wide"?250:170),p=_+S*.95,m=Math.min(Math.max(c.x,o.left+p),o.right-p),y=Math.min(Math.max(c.y-S*.4,o.top+S),o.bottom-S*2.4);for(const x of[-1,1]){const T=t.lean===x?t.urgency:0,A=Math.max(T,t.lesson*.95);if(A<.05)continue;const v=t.steady?0:Math.sin(t.time*(T>.2?20:7))*.5+.5;this.arrow(i,m+x*(_+v*S*.12),y,x,S*(.8+T*.25),A*2.2,T>.2?CC:qs);const M=m+x*_;this.placed.push({left:M-S*.75,right:M+S*.75,top:y-S*.7,bottom:y+S*.7}),t.lesson>.3&&t.device==="keyboard"&&this.words(i,x<0?"A":"D",m+x*_,y+S*1.05,u*.8,qs,t.lesson,o)}if(t.lesson>.3&&(t.device==="touch"?this.words(i,"Drag here to lean",o.left+a*.25,o.bottom-u,u*.75,qs,t.lesson,o):this.words(i,t.device==="gamepad"?"Left stick to lean":"Lean!",m+_,y-S*1.15,u,qs,t.lesson,o)),t.windup>0){const x=this.project(t.puller,t.camera),T=t.steady?0:Math.sin(t.time*60)*t.windup*5;this.words(i,`H${"N".repeat(1+Math.floor(t.windup*4))}G!`,x.x+T,x.y,u*(.8+t.windup*.75),"#ff7a5c",1,o)}this.placed.push({left:c.x-h*.42,right:c.x+h*.42,top:d.y,bottom:c.y+h*.2}),this.pops=this.pops.filter(x=>x.age<_v);for(const x of this.pops){x.age+=e;const T=t.steady?1:Math.min(1,x.age*9)*(1+Math.max(0,.18-x.age)*2.4);this.words(i,x.text,x.x,x.y-x.age*x.rise,u*x.size*T,x.colour,Math.min(1,(_v-x.age)*3),o,1,!0)}}words(e,t,i,r,s,o,a,l,u=1,c=!1,d=0){let h=Math.max(8,s);const f=()=>(e.font=`900 ${h.toFixed(1)}px ${RC}`,e.measureText(t).width+h*.3);let g=f();const S=l.right-l.left;g>S&&(h*=S/g,g=f());const _=Math.min(u,S/g),p=g*Math.max(1,_)/2,m=Math.min(Math.max(i,l.left+p),l.right-p);let y=Math.min(Math.max(r,l.top+h*.65),l.bottom-h*.65);const x=()=>({left:m-g/2,right:m+g/2,top:y-h*.58,bottom:y+h*.58});if(c){const T=y;let A=!1;for(const v of[-1,1]){y=T;for(let M=0;M<7&&!A;M+=1){const C=x(),E=this.placed.find(P=>P.left<C.right&&P.right>C.left&&P.top<C.bottom&&P.bottom>C.top);E?y=v<0?E.top-h*.6:E.bottom+h*.6:A=!0}if(A&&y>l.top+h*.5&&y<l.bottom-h*.5)break;A=!1}if(!A)return}this.placed.push(x()),e.save(),e.translate(m,y+(_-1)*h*.65),e.rotate(d*Math.min(1,h*3.4/g)),e.scale(_,_),e.globalAlpha=Math.max(0,Math.min(1,a)),e.lineWidth=h*.24,e.strokeStyle=vv,e.strokeText(t,0,0),e.fillStyle=o,e.fillText(t,0,0),e.restore()}arrow(e,t,i,r,s,o,a){const l=[[.6,0],[-.05,-.55],[-.05,-.24],[-.6,-.24],[-.6,.24],[-.05,.24],[-.05,.55]];e.save(),e.translate(t,i),e.scale(r*s,s),e.globalAlpha=Math.min(1,o),e.beginPath(),l.forEach(([u,c],d)=>{d===0?e.moveTo(u,c):e.lineTo(u,c)}),e.closePath(),e.lineWidth=.16,e.strokeStyle=vv,e.stroke(),e.fillStyle=a,e.fill(),e.restore()}}const ua=8,$s=24,xv=.33;class LC{constructor(e){this.count=0,this.pop=0,this.sway=0,this.swaySpeed=0,this.lastX=0,this.next=0,this.place=new Float32Array($s*3),this.speed=new Float32Array($s*3),this.life=new Float32Array($s),this.spare=new kt,this.top=new D,this.mesh=new xl(Zy(),Jy(e),ua+$s),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.clear()}clear(){this.count=0,this.life.fill(0)}add(){this.count=Math.min(ua,this.count+1),this.pop=1}cheer(){this.pop=1}drop(e){for(let t=0;t<e&&this.count>0;t+=1){this.count-=1;const i=this.next;this.next=(this.next+1)%$s,this.place.set([this.top.x,this.top.y+this.count*xv,this.top.z],i*3),this.speed.set([(Math.random()-.5)*7,3+Math.random()*4,(Math.random()-.7)*4],i*3),this.life[i]=1.5}}get size(){return this.count}update(e,t,i,r){this.top.copy(t);const s=e>0?(t.x-this.lastX)/e:0;this.lastX=t.x,this.swaySpeed+=(-s*1.6-this.sway*42-this.swaySpeed*4.5)*e,this.sway=Math.max(-.3,Math.min(.3,this.sway+this.swaySpeed*e)),this.pop=Math.max(0,this.pop-e*5);for(let o=0;o<ua+$s;o+=1){const{position:a,rotation:l,scale:u}=this.spare;if(o<ua){const c=o<this.count,d=o===this.count-1?1+this.pop*.9:1+this.pop*.12;a.set(t.x+this.sway*Math.pow(o+1,1.35)*.32+Math.sin(r*7+o*.8)*.012*o,t.y+.2+o*xv*(1+this.pop*.12),t.z+o%2*.05),l.set(0,o%2?Math.PI:0,(o%2?1:-1)*(.45+this.sway*(o+1)*.16)),u.setScalar(c?.4*d:1e-4)}else{const c=o-ua;this.life[c]=Math.max(0,this.life[c]-e),this.speed[c*3+1]-=12*e;for(let d=0;d<3;d+=1)this.place[c*3+d]+=(this.speed[c*3+d]+(d===2?i*.5:0))*e;a.set(this.place[c*3],Math.max(.2,this.place[c*3+1]),this.place[c*3+2]),l.set(this.life[c]*8+c,this.life[c]*5,c),u.setScalar(Math.max(1e-4,Math.min(1,this.life[c]*3)*.44))}this.spare.updateMatrix(),this.mesh.setMatrixAt(o,this.spare.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}}const ca=12.4,yu=2.7,ff=7.3,Mu=12.5,ss=26,Ku=4,df=(ss+Ku)*2,NC=78,yv=21,IC=4,DC=[44,...ds.slice(1).map(({from:n})=>Lc(n)),Lc(Dn)];function UC(n){const e=new Mt,t=Ml(n);t.repeat.set(12,3);const i=pC(n),r=new et({color:7222295,bumpMap:t,roughness:.8}),s=new et({map:i,bumpMap:i,bumpScale:.6,roughness:.55,emissive:16777215,emissiveMap:i,emissiveIntensity:.62}),o=new et({color:14267242,bumpMap:t,roughness:.9}),a=new et({color:16777215,roughness:.3,emissive:16765562,emissiveIntensity:.5}),l=new sn(ca,yu,.24),u=new Ai(ca-.3,yu-.3),c=new At(.07,.07,Mu-ff,8),d=new xt(.13,10,8),h=new kt,f=new $e,g=[0,1].map(()=>{const S=new Mt,_=new Mt;_.position.y=ff-Mu,S.add(_);const p=new ut(l,r);p.castShadow=!0;const m=new ut(u,s);m.position.z=.13,_.add(p,m);for(const x of[-1,1]){const T=new ut(c,o);T.position.set(x*ca*.4,(Mu-ff)/2,0),_.add(T)}const y=new xl(d,a,df);for(let x=0;x<df;x+=1){const T=x<ss*2,A=T?x%ss:(x-ss*2)%Ku,v=(T?x<ss:x-ss*2<Ku)?1:-1;T?h.position.set(((A+.5)/ss-.5)*ca,v*yu/2,.16):h.position.set(v*ca/2,((A+.5)/Ku-.5)*yu,.16),h.updateMatrix(),y.setMatrixAt(x,h.matrix),y.setColorAt(x,f.set(16777215))}return _.add(y),e.add(S),{gate:S,bulbs:y}});return{group:e,update(S,_,p,m){const y=DC.filter(x=>x-S>-9&&x-S<NC).slice(0,2);g.forEach(({gate:x,bulbs:T},A)=>{if(x.visible=A<y.length,!x.visible)return;const v=Math.min(1,Math.max(0,(yv-(y[A]-S))/(yv-IC)));x.position.set(0,Mu,-(y[A]-S)),x.rotation.x=v*v*(3-2*v)*1.42+(m?0:Math.sin(_*1.6+A)*.05*(1-v));for(let M=0;M<df;M+=1){const C=m?.9:(M+Math.floor(_*(6+p*12)))%3===0?1:.28+p*.4;T.setColorAt(M,f.set(16769696).multiplyScalar(C*2.2))}T.instanceColor&&(T.instanceColor.needsUpdate=!0)}),s.emissiveIntensity=.62+(m?0:p*.35)}}}const FC=1.25,Mv=1.35,OC=.3,kC=.16,BC=6.42,zC=2.5,HC=[16771488,16765527,16777215],pf=[yo,Mo,16765527,16777215,9425904],Sv=["Boing!","Hup!","Bonk!","Wheee!","Oof!"],wv=["WHOA!","SO CLOSE!","LAST TASSEL!"],GC=["The butler pulled and you forgot to lean back.","The butler and the chef pulled. You did not lean back.","Grandma is stronger than she looks.","You were out-pulled by a horse in a top hat.","The butler got very big and you got very flat."],mf=["#fff3d0","#ffb14a","#ff9ccf","#ffd23f","#ff7a5c"],VC={uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; void main() { vec4 c = texture2D(tDiffuse, vUv); gl_FragColor = vec4(min(c.rgb, vec3(2.6)), 1.0); }"};function WC(n){const e=new ym;e.background=new $e(1838882);const t=new xm(1838882,32,118);e.fog=t;const i=new hl(n.renderer);e.environment=i.fromScene(new kR,.04).texture,e.environmentIntensity=.32,i.dispose();const r=new qn(50,1,.1,160),s=new Cc(16769720,2.5);s.position.set(3,13,5),s.target.position.set(0,0,-5),s.castShadow=!0,s.shadow.camera.left=-13,s.shadow.camera.right=13,s.shadow.camera.top=26,s.shadow.camera.bottom=-12,s.shadow.camera.far=50,s.shadow.bias=-6e-4,s.shadow.normalBias=.03,e.add(s,s.target,new Cy(16763352,3806256,.5));const o=new Cc(16773340,.9);e.add(o,o.target);const a=gC(n),l=new wC(n),u=new EC(n),c=new bC(n),d=c.butler,h=new LC(n),f=UC(n),g=new _C(260),S=new Am(16777215,0,16,1.6);e.add(a.group,f.group,l.group,u.group,c.group,h.mesh,g.mesh,S);const _=new PC(n.hud.canvas),p=KR(n),m=new D,y=new D,x=new D,T=new D,A=new D;let v="attract",M=0,C=0,E=0,P=0,I=0,k=0,L=0,z=0,$=0,H=1,W=!1,B=!1,X="",j=-10,_e=0,ke=0,J=0,Q=0,se=50,ce=0,he="",ve=null;const Ke=new me,Be=new me;let Ye=0,Pe=!1,ee=0;const fe=new D,ge=te=>{n.reducedMotion||(z=Math.max(z,te))},pe=(te,R,w,G)=>_.pop(te,R,r,w,G),ye=()=>{var R;if(he===n.quality)return;he=n.quality;const te=he==="high"?2048:1024;s.shadow.mapSize.set(te,te),(R=s.shadow.map)==null||R.dispose(),s.shadow.map=null,g.limit=he==="low"?90:he==="medium"?180:260,a.thin(he==="low"),t.near=he==="low"?22:32,t.far=he==="low"?70:118,ve==null||ve.passes.forEach(w=>w.dispose()),ve==null||ve.dispose(),ve=null},Fe=(te,R,w,G=0)=>{S.position.set(te.x,Math.max(2.6,te.y+1.6),te.z+2.4),S.color.set(R),ke=Math.min(48,w*.42)*(n.reducedMotion?.2:1),_e=.34,n.reducedMotion||(J=Math.max(J,G))},Oe={act(te){const{caption:R}=ds[te];_.shout(R,mf[te],4,1.5),p.play("act",te),te===3&&p.play("horse"),ge(.3),m.set(Y.rugX,5,-7),Fe(m,mf[te],260,1),g.burst(m,40,8,.26,pf)},saved(te){p.play("boing"),ge(.22),_.shout(wv[(Y.saves-1)%wv.length],"#ffe07a",2,.8),m.copy(u.at),Fe(m,16765503,60),m.x+=te*.5,m.y=.8,g.burst(m,22,5,.2,[15981722,11017262]),h.drop(3)},count(te){_.shout(`${te}!`,"#ffd23f",5,.8),p.play("count",3-te),J=n.reducedMotion?0:Math.max(J,.7)},windup(){p.play("creak")},pull(te){p.play("yoink"),Y.act>2&&p.play("horse"),ge(.3+Y.act*.06),Q=n.reducedMotion?0:1,m.copy(d.over),m.x+=te*1.1,Fe(m,16738876,90+Y.act*24,.4+Y.act*.12),g.burst(m,6+Y.act*5,5,.2,[15981722,16777215]),_.shout(ds[Y.act].yoink,"#ff7a5c",1,.95)},held(te){p.play("held"),m.copy(u.at),m.y+=1.9,Fe(m,10354608,40),pe(`Still on! +${te}`,m,"#9dffb0",.8)},buck(){p.play("buck",ce),ge(.12),l.group.localToWorld(m.set(ce%2?.9:-.9,.1,tr/2+.3)),g.burst(m,4,2.4,.12,[13350042,15981722]),_.pop(Sv[ce%Sv.length],m,r,"#fff3d0",.62,-30),ce+=1},moon(te,R){p.play("moon",Y.combo);const w=Y.course.moons[te];m.set(w.x,w.y,-(w.at-Y.travelled)),g.burst(m,10+Y.act*4,3.4+Y.act*.5,.16*w.size,HC),Fe(m,16765527,70+Y.combo*14),h.add(),fe.copy(m),H=w.x<Y.riderX?-1:1,Ye=kC,pe(`+${R}`,m,"#ffe07a",.85+Y.combo*.07+Y.act*.08),Y.combo===5&&Y.run===5&&_.shout("MOON GREEDY!","#ffe07a",1,.8)},toppled(te){p.play("topple"),ge(.14),m.set(te*3.4,3.4,-30),pe("TIMBER!",m,te<0?"#ff8a78":"#8dffae",1.15),m.set(te*1.5,.6,-30),g.burst(m,22,8,.6,[te<0?yo:Mo]),n.reducedMotion||(J=Math.max(J,.5))},bumped(te){p.play("splat"),ge(.5),j=Y.time,m.set(Y.rugX,.8,-1.2),g.burst(m,34,6,.24,[te<0?yo:Mo]),Fe(m,te<0?yo:Mo,170,.6),h.drop(5),_.shout("WAXED!",te<0?"#ff8a78":"#8dffae",3,.9)},fell(te){v="fall",C=0,W=!1,Q=0,h.drop(99),Fe(u.at,16730668,150,1),_.shout("OFF YOU GO!","#ff9a5c",6,uo),Y.time-j<1.1?X="A candle the size of a lamppost got you.":Y.pullPhase==="pull"&&Y.pullSide===te?X=GC[Y.act]:X="You ran out of rug. The butler sends his regards.",p.play("fall")},lasted(){v="win",C=0,X="Thirty seconds. The butler, the chef, grandma and the horse all need a lie down.",_.shout("YEE-HAW!","#ffd23f",6,Mv),m.set(Y.rugX,6,3),Fe(m,16765527,150,1),p.play("win"),m.set(Y.rugX,4.6,-1.5),g.burst(m,110,9,.26,pf)}};let Y=new dv(Math.random,Oe);const qe=te=>{const R=v==="ride"||v==="attract",w=R&&Y.pullPhase==="windup"?Y.pullAt:0,G=R&&Y.pullPhase==="pull"?Math.sin(Math.min(1,Y.pullAt*1.15)*Math.PI):0,ue=v==="fall"?1-Math.exp(-C*4):0,ie=v==="win"?Math.max(0,1-C*2):1,xe=n.reducedMotion?.5:1;$+=(Y.pullSide*(w*.5+G*1.5)-$)*Math.min(1,te*14);const Se=Math.sin(M*5.1)*.05*ie,oe=v==="attract"?0:Y.act,le=.42+oe*.16,we=v==="ride"?a.hurdle(Y.rugX,.4,1.5):0;l.set({x:Y.rugX,z:-G*.35-ue*4.6,yaw:-$*.14-Y.rugSpeed*.025*ie,roll:xi(-Y.shove*.075-Y.lean*.13,-.5,.5)*ie*(1-ue),pitch:(Se+Y.kick*(.1+oe*.02)*xe-G*.08)*(1-ue)+ue*.55,lift:.52+we+Y.kick*le*xe*ie+Math.sin(M*4.3)*.05*ie+ue*.75-(v==="win"?Math.min(.35,C*.7):0),snap:R&&Y.pullPhase==="pull"?Y.pullAt:0,ripple:((.055+Y.heat*.05+G*.05)*ie+.012)*(1+ue*.7),time:M}),c.update(te,l,{how:v==="fall"?"gloat":v==="win"?"flop":"pull",act:oe,since:C,x:Y.rugX+$,z:-3.6500000000000004-G*.8-ue*4.6-(v==="win"?Math.min(1.4,C*2.4):0),windup:w,heave:G,side:Y.pullSide,hurry:v==="win"?0:v==="fall"?9:11+Y.heat*9,time:M},a.hurdle),Ye=Math.max(0,Ye-te);let N=Ye>0&&v==="ride";if(v==="ride"&&!N){const ae=Y.course.moons.find((re,be)=>!Y.taken.has(be)&&re.at>Y.travelled);ae&&ae.at-Y.travelled<Y.speed*OC&&Y.inReach(ae)&&(N=!0,H=ae.x<Y.riderX?-1:1,fe.set(ae.x,ae.y,-(ae.at-Y.travelled)))}u.update(te,l,{how:v==="fall"||v==="win"?v:"ride",since:C,across:xi(Y.slip,-1,1)*Fa*.8,lean:Y.lean*ie,slipSpeed:Y.slipSpeed*ie,panic:v==="win"?0:xi((Math.abs(Y.slip)-.3)/.5,G*.35,1),reachSide:H,reachFor:N?fe:null,side:Math.sign(Y.slip)||1,kick:Y.kick,time:M}),h.update(te,u.crown,P,M),J=Math.max(0,J-te*2.2),_e=Math.max(0,_e-te),S.intensity=ke*(_e/.34),a.lamplight=v==="attract"?.4:1,f.update(E,M,Math.max(J,v==="win"?1:0),n.reducedMotion),a.update(E,M,Y.taken,oe,J,v==="fall"||v==="win"),g.update(te,P)},Qe=(te,R)=>{const w=r.aspect<.8;if(v==="attract"){const ie=.72+(n.reducedMotion?0:Math.sin(M*.25)*.2),xe=n.hud.layout().shape==="short",Se=w?0:xe?5.3:3.6,oe=w?9.8:xe?10:9;T.set(Y.rugX+Math.sin(ie)*oe,3,-1.4+Math.cos(ie)*oe),A.set(Y.rugX-Math.cos(ie)*Se,w?-3.5:1.3,-1.4+Math.sin(ie)*Se)}else if(v==="fall"||v==="win"){const ie=w?v==="fall"?10:B?16.5:13:v==="fall"?6.4:8,xe=Math.tan(Xu.degToRad(se/2))*r.aspect*ie,Se=u.at.x-(w?-.4:xe*.52);T.set(Se,3,1.2+ie),A.set(Se,w?B?3-ie*(v==="fall"?.84:.7):1.6:v==="fall"?.5:.9,1.2)}else{const ie=Y.act+(Y.act>3?1:0);T.set(Y.rugX*.76+(w?1.1:2),(w?5.9:5.3)+ie*.32,(w?8.4:7.9)+ie*.34),A.set(Y.rugX*.84-.1,(w?1.3:1.55)+ie*.1,-4.4)}const G=R?1:1-Math.exp(-te*(v==="ride"?7:3.2));y.lerp(T,G),x.lerp(A,G),r.position.copy(y),z=Math.max(0,z-te*1.1),z>0&&(r.position.x+=Math.sin(M*71)*z*.35,r.position.y+=Math.sin(M*83)*z*.3),Q=Math.max(0,Q-te*3.4);const ue=se*(1-Q*.07);Math.abs(r.fov-ue)>.01&&(r.fov=ue,r.updateProjectionMatrix()),r.lookAt(x),o.position.copy(y),o.target.position.set(Y.rugX,1,-2),o.intensity=v==="ride"?1.1:1.7,v==="ride"&&!n.reducedMotion&&r.rotateZ(-Y.lean*.035),r.updateMatrixWorld()},F=te=>te===0?"0":`x${te}`,_t=()=>{n.hud.counter("score","Score",Y.score.toLocaleString("en-US")),n.hud.counter("combo","Moon streak",F(Y.combo)),n.hud.counter("time","Seconds left",String(Math.ceil(Math.max(0,Dn-Y.time))));const te=pv(Y.score);te>ee&&(ee=te,n.hud.say(`Rank up: ${sp[ee][1]}`,1.8),v==="ride"&&(p.play("rank"),h.cheer(),g.burst(u.crown,18,5,.2,[16765527,16777215]))),n.hud.meter("grip","Grip",v==="fall"?0:1-Math.min(1,Math.abs(Y.slip)))},Ze=()=>{B=!0;const te=v==="win";_.clear(),n.end({won:te,title:sp[pv(Y.score)][1],reason:X,results:[{label:"Time on the rug",value:`${Math.min(Dn,Y.time).toFixed(1)} s`},{label:"Paper moons",value:String(Y.moons)},{label:"Best streak",value:F(Y.bestCombo)},{label:"Pulls held",value:String(Y.pullsHeld)}]})},ct=te=>{C+=te,P=Y.speed*Math.max(0,1-C*(v==="fall"?1.15:.9)),E+=P*te,Y.kick=Math.max(0,Y.kick-te*3),v==="fall"&&!W&&C>uo&&(W=!0,p.play("thud"),ge(.45),m.copy(u.at),g.burst(m,26,4,.2,[13350042,10258288]),m.y+=1.4,B||_.shout("RUG BURN!","#ff9a5c",7,1),Fe(m,16757370,90)),v==="win"&&!n.reducedMotion&&C<5&&Math.random()<te*5&&(m.set(Y.rugX+(Math.random()-.5)*8,4+Math.random()*2,-2-Math.random()*5),g.burst(m,12,3,.22,pf))},Re=te=>{const R=M%3.4;Y.pullPhase=R<2.3?"rest":R<2.85?"windup":"pull",Y.pullAt=R<2.3?0:R<2.85?(R-2.3)/.55:(R-2.85)/.55,R<2.2&&(Y.pullSide=Math.floor(M/3.4)%2?1:-1),Y.lean=Math.sin(M*1.7)*.5,Y.slip=Math.sin(M*1.7+2.6)*.62,Y.kick=Math.max(0,1-M%.7*3),Y.shove=Math.sin(M*2.3)*1.5,P=9,E=(E+P*te)%400},pt=()=>{Pe=!0,M=BC;for(let te=0;te<12;te+=1)Re(0),qe(1/20)},Ue=te=>{Y=new dv(Math.random,Oe),a.setCourse(te?Y.course:{moons:Y.course.moons,falls:[]}),E=0,g.clear(),c.reset(),h.clear(),Ye=0,Pe=!1,_e=0,J=0,Q=0,ee=0};return ye(),Ue(!1),qe(0),Qe(0,!0),{scene:e,camera:r,start(){ye(),ce=0,Ue(!0),_.clear(),v="ride",C=0,I=0,k=1,L=0,z=0,$=0,B=!1,W=!1,j=-10,n.hud.objective("Stay on the rug"),_t(),qe(0),Qe(0,!0),p.play("go"),_.shout(ds[0].caption,mf[0],1,1.3)},update(te,R){if(M+=te,v==="ride"){I=xi(I+R.look.x*3.2,-1,1)*Math.exp(-te*2.6);const xe=xi(R.move.x+I,-1,1);Math.abs(xe)>.3&&(L+=te),(L>.5||Y.time>4)&&(k=Math.max(0,k-te*3)),Y.step(te,xe),E=Y.travelled,P=Y.speed}else ct(te);qe(te),Qe(te,!1),_t();const w=v==="ride",G=Math.abs(Y.slip),ue=G>.42,ie=Y.pullPhase!=="rest"&&Y.heat<.5;_.draw(te,{layout:n.hud.layout(),camera:r,rider:u.at,lean:ue?-Math.sign(Y.slip):-Y.pullSide,urgency:w?ue?xi(.45+(G-.42)*1.4,0,1):ie?.7:0:0,lesson:w?k:0,device:R.device,windup:w&&Y.pullPhase==="windup"?.3+Y.pullAt*.7:0,puller:d.over,steady:n.reducedMotion,time:M}),p.update(te,w,Y.heat,w?xi((G-.4)/.6,0,1):0,Y.act),!B&&(v==="fall"&&C>FC||v==="win"&&C>Mv)&&Ze()},idle(te){v==="ride"&&(Ue(!1),v="attract"),n.reducedMotion&&(v==="attract"||C>zC)?(v==="attract"&&!Pe&&pt(),Qe(v==="attract"?1:te,v==="attract")):(Pe=!1,M+=te,v==="attract"?Re(te):ct(te),qe(te),Qe(te,!1)),p.update(te,!1,0,0,0)},snapshot(){return{score:Y.score,progress:Math.min(1,Y.time/Dn),health:v==="fall"?0:xi(1-Math.abs(Y.slip),.01,1),stats:{speed:Y.speed,lean:Y.lean,slip:Y.slip,rugX:Y.rugX,combo:Y.combo,act:Y.act+1,moons:Y.moons,moonsOnHat:h.size,pullsHeld:Y.pullsHeld,candlesHit:Y.bumps,secondsLeft:Math.max(0,Dn-Y.time),roundSeconds:Dn}}},render(te){if(ye(),n.quality==="low"){te.render(e,r);return}if(te.getDrawingBufferSize(Ke),!ve){const R=new Cn(Ke.x,Ke.y,{type:Rn,samples:n.quality==="high"?4:2});ve=new VR(te,R),ve.setPixelRatio(1),ve.addPass(new XR(e,r)),ve.addPass(new Vy(VC)),ve.addPass(new Uo(new me(Ke.x/2,Ke.y/2),.2,.15,1.5)),ve.addPass(new WR),Be.set(0,0)}Be.equals(Ke)||(Be.copy(Ke),ve.setSize(Ke.x,Ke.y)),ve.render()},resize(te,R){const w=Math.tan(Xu.degToRad(23)),G=Xu.radToDeg(2*Math.atan(w/(te/Math.max(1,R))));se=xi(G,50,74),r.fov=se,r.updateProjectionMatrix()}}}const XC={title:"Rug Rodeo",tagline:"Hold your horses. And the rug.",briefing:"The butler wants his rug back and you are standing on it. Lean to stay on for 30 seconds, lean under the paper moons to grab them, and keep clear of the falling candles.",theme:{accent:"#e5383b",ink:"#fff3d0",surface:"#2a1230"},actions:{},setup:WC},YC=["primary","secondary","jump","dash","use"],Ev=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Tv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Su={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},qC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},gf=56,$C=.16;class KC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,gf);this.stickVector={x:s/a*(l/gf),y:-o/a*(l/gf)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,f;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const g of t)Su[g]&&a.add(Su[g]);for(const g of this.tapped)Su[g]&&a.add(Su[g]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const g of l){if(!g||!g.connected)continue;const S=T=>Math.abs(g.axes[T]??0)>$C?g.axes[T]:0,_=S(0),p=S(1),m=S(2),y=S(3);let x=_!==0||p!==0||m!==0||y!==0;i+=_,r-=p,s+=m*2.6*e,o-=y*1.8*e;for(const[T,A]of Object.entries(qC))(h=g.buttons[Number(T)])!=null&&h.pressed&&(a.add(A),x=!0);(f=g.buttons[9])!=null&&f.pressed&&(u=!0),x&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const d=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*d,y:o*d*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const ZC=[],vf={items:ZC},Av=vf==null?void 0:vf.items,Nm=(Array.isArray(Av)?Av:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),JC=new Set(Nm.map(n=>n.id)),bv=Nm.some(n=>n.kind==="coin"),wu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},QC={low:1,medium:1.5,high:2},jC={low:1e6,medium:16e5,high:16e5},op=new Set,wn=n=>(n&&op.size<4e3&&op.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...op],writable:!1,configurable:!1});function Ne(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function e3(n,e){var Ae;await AM();let t={...wu},i={},r=0;try{const U=JSON.parse(fn.loadSaved()||"{}");if(U&&typeof U=="object"){const Z=U.settings||{};t={volume:typeof Z.volume=="number"?Math.min(1,Math.max(0,Z.volume)):wu.volume,sensitivity:typeof Z.sensitivity=="number"?Math.min(3,Math.max(.2,Z.sensitivity)):wu.sensitivity,invertY:Z.invertY===!0,quality:["low","medium","high"].includes(Z.quality)?Z.quality:wu.quality,reducedMotion:typeof Z.reducedMotion=="boolean"?Z.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},U.store&&typeof U.store=="object"&&(i=U.store),typeof U.best=="number"&&Number.isFinite(U.best)&&(r=Math.max(0,Math.floor(U.best)))}}catch{}const s=()=>fn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Ne("canvas",{id:"toki-view",tabindex:0}),c=Ne("canvas",{id:"toki-hud-canvas"}),d=Ne("div",{class:"toki-objective"}),h=Ne("div",{class:"toki-meters"}),f=Ne("div",{class:"toki-counters"}),g=Ne("div",{class:"toki-say",role:"status"}),S=Ne("div",{class:"toki-crosshair",hidden:!0}),_=Ne("div",{class:"toki-say-room"},[g]),p=Ne("div",{id:"toki-hud"},[d,h,f,_,S]),m=Ne("div",{class:"toki-safe"}),y=Ne("div",{class:"toki-stick",hidden:!0},[Ne("div",{class:"toki-knob"})]),x=Ne("div",{class:"toki-touch-buttons",hidden:!0}),T=Ne("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>qe()}),A=Ne("div",{id:"toki-screen",hidden:!0}),v=Ne("div",{id:"toki-shell"},[u,c,p,y,x,T,A,m]);v.style.setProperty("--accent",n.theme.accent),v.style.setProperty("--ink",n.theme.ink),v.style.setProperty("--surface",n.theme.surface),e.replaceChildren(v),document.title=n.title;const M=new OR({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});M.shadowMap.enabled=t.quality!=="low",M.shadowMap.type=Wx,M.toneMapping=Jc,M.info.autoReset=!1;let C=1,E=0,P=!1;const I=()=>{const U=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Z=Math.sqrt(jC[t.quality]/U),de=Math.min(window.devicePixelRatio||1,QC[t.quality],Z)*C;Math.abs(de-M.getPixelRatio())>.01&&M.setPixelRatio(de)};I();const k=new AudioContext,L=k.createGain(),z=k.createAnalyser();z.fftSize=512,L.gain.value=t.volume,L.connect(z),z.connect(k.destination);const $=new Float32Array(z.fftSize);let H=0;const W=new Map,B=new Map;let X=0,j=null,_e=!1;const ke=[],J=()=>{const U=v.getBoundingClientRect(),Z=e.clientWidth||1,de=e.clientHeight||1,V=ni=>{const fi=ni.getBoundingClientRect();return fi.width<1||fi.height<1?null:Object.freeze({left:Math.floor(fi.left-U.left),top:Math.floor(fi.top-U.top),right:Math.ceil(fi.right-U.left),bottom:Math.ceil(fi.bottom-U.top)})},Me=window.getComputedStyle(m),He=ni=>Math.max(0,Math.round(parseFloat(ni)||0)),Te=Object.freeze({top:He(Me.paddingTop),right:He(Me.paddingRight),bottom:He(Me.paddingBottom),left:He(Me.paddingLeft)}),nt=window.getComputedStyle(v).getPropertyValue("--toki-shape").trim(),Et=V(d),Pt=V(h),Vt=V(f),yn=V(_),Hn=V(x),Xi=V(T);let Pi=Te.left,Wt=Te.top,Gn=Z-Te.right,hi=de-Te.bottom;for(const ni of[Et,Xi,Vt,Pt,yn])ni&&(ni.top+ni.bottom<de?Wt=Math.max(Wt,ni.bottom):hi=Math.min(hi,ni.top));return Hn&&Hn.top<hi&&Hn.bottom>Wt&&((Hn.left-Pi)*(hi-Wt)>=(Gn-Pi)*(Hn.top-Wt)?Gn=Math.min(Gn,Hn.left):hi=Hn.top),Gn=Math.max(Pi,Gn),hi=Math.max(Wt,hi),Object.freeze({width:Z,height:de,shape:nt==="upright"||nt==="short"?nt:"wide",touch:!T.hidden,inset:Te,objective:Et,meters:Pt,counters:Vt,say:yn,actions:Hn,pause:Xi,free:Object.freeze({left:Pi,top:Wt,right:Gn,bottom:hi})})},Q={layout(){return j??(j=J())},onLayout(U){typeof U=="function"&&ke.length<8&&ke.push(U)},objective(U){d.textContent!==U&&(j=null),d.textContent=wn(U),d.hidden=!U},meter(U,Z,de){let V=W.get(U);if(de===null){V==null||V.row.remove(),W.delete(U),j=null;return}if(!V){j=null;const Me=Ne("div",{class:"toki-meter-fill"}),He=Ne("div",{class:"toki-meter"},[Ne("span",{text:wn(Z)}),Ne("div",{class:"toki-meter-track"},[Me])]);h.append(He),V={row:He,fill:Me},W.set(U,V)}V.fill.style.width=`${Math.round(Math.min(1,Math.max(0,de))*100)}%`},counter(U,Z,de){let V=B.get(U);if(de===null){V==null||V.row.remove(),B.delete(U),j=null;return}if(!V){j=null;const Me=Ne("strong"),He=Ne("div",{class:"toki-counter"},[Ne("span",{text:wn(Z)}),Me]);f.append(He),V={row:He,value:Me},B.set(U,V)}V.value.textContent!==de&&((V.value.textContent||"").length!==de.length&&(j=null),V.value.textContent=wn(de))},say(U,Z=4){g.textContent=wn(U),g.hidden=!U,j=null,window.clearTimeout(X),U&&(X=window.setTimeout(()=>{g.hidden=!0,j=null},Z*1e3))},crosshair(U){S.hidden=!U},canvas:c},se=()=>{var U;Q.objective("");for(const Z of[...W.keys()])Q.meter(Z,"",null);for(const Z of[...B.keys()])Q.counter(Z,"",null);Q.say(""),Q.crosshair(!1),(U=c.getContext("2d"))==null||U.clearRect(0,0,c.width,c.height)};let ce=a?"preview":"title",he=!1,ve={title:"",reason:"",results:[],newBest:!1};const Ke=(U,Z)=>typeof U=="string"||typeof U=="number"?String(U).replace(/\s+/g," ").trim().slice(0,Z):"",Be={renderer:M,audio:{ctx:k,out:L},hud:Q,owns:U=>JC.has(U)&&fn.owns(U),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(U,Z){const de=document.createElement("canvas");return de.width=Math.max(1,Math.min(4096,Math.floor(U))),de.height=Math.max(1,Math.min(4096,Math.floor(Z))),de},end(U){if(ce!=="playing")return;ce="ended",he=!!(U!=null&&U.won),Pe.releaseAll(),ge();const Z=Math.max(0,Math.floor(pe.snapshot().score||0)),de=(Array.isArray(U==null?void 0:U.results)?U.results:[]).slice(0,6).map(Me=>({label:Ke(Me==null?void 0:Me.label,24),value:Ke(Me==null?void 0:Me.value,24)})).filter(Me=>Me.label&&Me.value),V=Z>r;V&&(r=Z,s()),ve={title:Ke(U==null?void 0:U.title,40),reason:Ke(U==null?void 0:U.reason,160),results:de,newBest:V},fn.gameOver(Z,he),ue("ended")},store:{get:U=>i[U],set(U,Z){U.length>32||Object.keys(i).length>=16&&!(U in i)||(i[U]=typeof Z=="string"?Z.slice(0,120):Z,s())}}};if(a){const U=(o.get("preview")||"").split(",").filter(Boolean);fn.setOwnedForPreview(U),p.hidden=!0;const Z=new ym;Z.background=new $e(1645345),Z.add(new Cy(14673663,2105898,1.1));const de=new Cc(16777215,2.4);de.position.set(3,5,4),de.castShadow=!0,Z.add(de);const V=new Cc(10467327,1.2);V.position.set(-4,2,-3),Z.add(V);const Me=new ut(new Sm(1.6,48),new et({color:2369070,roughness:.9}));Me.rotation.x=-Math.PI/2,Me.receiveShadow=!0,Z.add(Me);const He=n.preview?n.preview(Be,U):new Mt,Te=new Kr().setFromObject(He),nt=Te.getSize(new D),Et=Te.getCenter(new D),Pt=1.5/Math.max(nt.x,nt.y,nt.z,.001),Vt=new Mt;He.position.sub(Et),Vt.add(He),Vt.scale.setScalar(Pt),Vt.position.y=nt.y*Pt/2+.02,Z.add(Vt);const yn=new qn(38,1,.1,50);yn.position.set(2.1,1.5,2.6),yn.lookAt(0,.7,0);const Hn=()=>{const Wt=e.clientWidth||1,Gn=e.clientHeight||1;M.setSize(Wt,Gn,!1),yn.aspect=Wt/Gn,yn.updateProjectionMatrix()};new ResizeObserver(Hn).observe(e),Hn();let Xi=0;const Pi=Wt=>{l||(Vt.rotation.y=Wt*6e-4),M.info.reset(),M.render(Z,yn),Xi+=1,fn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Xi,runSeconds:0,fps:0,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:!0,look:Au,audioPeak:0,camera:[yn.position.x,yn.position.y,yn.position.z],yaw:0,pitch:0,device:"keyboard"}),Xi===3&&fn.ready(),window.requestAnimationFrame(Pi)};window.requestAnimationFrame(Pi);return}const Ye=YC.filter(U=>typeof n.actions[U]=="string"),Pe=new KC({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{ce==="playing"?qe():ce==="paused"&&Ze==="pause"&&Qe()},onTouch:()=>{ct=!0,Re()},onStick:U=>{y.hidden=!U,U&&(y.style.left=`${U.x}px`,y.style.top=`${U.y}px`,y.firstElementChild.style.transform=`translate(${U.dx}px, ${U.dy}px)`)}});for(const U of Ye){const Z=Ne("button",{type:"button",class:`toki-touch toki-touch-${U}`,text:wn(n.actions[U])}),de=V=>Me=>{Me.preventDefault(),Pe.setTouchAction(U,V)};Z.addEventListener("pointerdown",de(!0));for(const V of["pointerup","pointercancel","pointerleave"])Z.addEventListener(V,de(!1));x.append(Z)}let ee=!1;const fe=()=>{var U;if(Pe.device==="keyboard")try{const Z=u.requestPointerLock();(U=Z==null?void 0:Z.catch)==null||U.call(Z,()=>{})}catch{}},ge=()=>{document.pointerLockElement&&document.exitPointerLock(),ee=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?ee=!0:ee&&ce==="playing"&&(ee=!1,qe())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ce==="playing"&&qe()}),u.addEventListener("pointerdown",U=>{window.focus(),ce==="playing"&&U.pointerType==="mouse"&&fe()});const pe=n.setup(Be),ye={};for(const U of n.options||[])ye[U.id]=((Ae=U.choices[0])==null?void 0:Ae.id)??"";let Fe=0,Oe=0;const Y=()=>{se(),Pe.releaseAll(),pe.start({...ye}),Fe=0,Oe=0,H=0,ce="playing",ue(null),k.resume(),fn.gameplayStart(),fe(),P=!1,E=0},qe=()=>{ce==="playing"&&(ce="paused",Pe.releaseAll(),ge(),k.suspend(),ue("pause"))},Qe=()=>{ce==="paused"&&(ce="playing",ue(null),k.resume(),fe())},F=()=>{se(),ce="title",k.resume(),ue("title")};fn.onPause(()=>qe()),fn.onContinue(()=>{ce!=="ended"||he||!bv||!pe.resume||(Pe.releaseAll(),pe.resume(),ce="playing",ue(null),k.resume())}),window.addEventListener("keydown",U=>{U.code!=="Enter"||U.repeat||Ze!=="title"&&Ze!=="ended"&&Ze!=="pause"||(U.preventDefault(),Ze==="pause"?Qe():Y())});const _t=U=>{var Z;U&&(window.parent===window||(Z=navigator.userActivation)!=null&&Z.hasBeenActive)&&U.focus({preventScroll:!0})};let Ze=null,ct=!1;function Re(){const U=ct&&Ze===null;x.hidden===U&&(j=null,_e=!0),x.hidden=!U,T.hidden=!U}let pt="title";const Ue=(U,Z,de,V=!1)=>Ne("button",{id:U,type:"button",class:V?"toki-button toki-primary":"toki-button",text:Z,onclick:de}),te=(U,Z,de,V)=>Ne("div",{class:"toki-field"},[Ne("span",{class:"toki-label",text:U}),Ne("div",{class:"toki-segmented",role:"group","aria-label":U},Z.map(Me=>Ne("button",{type:"button",class:"toki-segment","aria-pressed":String(de()===Me.id),text:Me.label,onclick:()=>{V(Me.id),ue(Ze)}})))]),R=(U,Z,de,V,Me,He)=>{const Te=Ne("input",{type:"range",min:Z,max:de,step:V,value:Me,"aria-label":U,oninput:()=>{He(Number(Te.value)),s()}});return Ne("label",{class:"toki-field"},[Ne("span",{class:"toki-label",text:U}),Te])},w=(U,Z,de)=>{const V=Ne("input",{type:"checkbox","aria-label":U,oninput:()=>{de(V.checked),s()}});return V.checked=Z,Ne("label",{class:"toki-field toki-toggle"},[Ne("span",{class:"toki-label",text:U}),V])},G=()=>Nm.length>0&&fn.hasStore()?Ue("toki-store","Store",()=>fn.openStore()):null;function ue(U){if(Ze=U,Re(),A.hidden=U===null,A.dataset.screen=U??"",p.hidden=ce!=="playing"&&ce!=="paused",j=null,U===null){A.replaceChildren(),_t(u);return}let Z;if(U==="title")Z=Ne("div",{class:"toki-panel toki-title"},[Ne("h1",{text:wn(n.title)}),Ne("p",{class:"toki-tagline",text:wn(n.tagline)}),Ne("p",{class:"toki-briefing",text:wn(n.briefing)}),...(n.options||[]).map(de=>te(wn(de.label),de.choices.map(V=>({id:V.id,label:wn(V.label)})),()=>ye[de.id],V=>{ye[de.id]=V})),Ne("div",{class:"toki-row"},[Ue("toki-play","Play",Y,!0),G(),Ue("toki-settings","Settings",()=>{pt="title",ue("settings")}),Ue("toki-controls","Controls",()=>{pt="title",ue("controls")})])]);else if(U==="pause")Z=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Paused"}),Ne("div",{class:"toki-column"},[Ue("toki-resume","Resume",Qe,!0),G(),Ue("toki-settings","Settings",()=>{pt="pause",ue("settings")}),Ue("toki-controls","Controls",()=>{pt="pause",ue("controls")}),Ue("toki-restart","Restart",Y),Ue("toki-title","Quit to title",F)])]);else if(U==="ended"){const de=Math.max(0,Math.floor(pe.snapshot().score||0)),V=Me=>Me.toLocaleString("en-US");Z=Ne("div",{class:`toki-panel toki-ended ${he?"toki-won":"toki-lost"}`},[Ne("p",{class:"toki-tagline",text:he?"Run complete":"Run over"}),Ne("h2",{text:wn(ve.title)||(he?"You made it":"Not this time")}),ve.reason?Ne("p",{class:"toki-briefing",text:wn(ve.reason)}):null,Ne("div",{class:"toki-scoreline"},[Ne("div",{class:"toki-score"},[Ne("span",{class:"toki-label",text:"Score"}),Ne("strong",{text:V(de)})]),Ne("div",{class:"toki-score toki-best"},[Ne("span",{class:"toki-label",text:ve.newBest?"New best":"Best"}),Ne("strong",{text:V(Math.max(r,de))})])]),ve.results.length?Ne("dl",{class:"toki-results"},ve.results.flatMap(Me=>[Ne("dt",{text:wn(Me.label)}),Ne("dd",{text:wn(Me.value)})])):null,Ne("div",{class:"toki-row"},[Ue("toki-again","Play again",Y,!0),!he&&bv&&pe.resume&&fn.hasContinue()?Ue("toki-continue","Continue",()=>fn.offerContinue()):null,G(),Ue("toki-title","Title",F)])])}else if(U==="settings")Z=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Settings"}),R("Volume",0,1,.05,t.volume,de=>{t.volume=de,L.gain.value=de}),R("Look sensitivity",.2,3,.1,t.sensitivity,de=>{t.sensitivity=de}),w("Invert look up and down",t.invertY,de=>{t.invertY=de}),te("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,de=>{t.quality=de,M.shadowMap.enabled=de!=="low",C=1,P=!1,E=0,I(),s()}),w("Reduce motion",t.reducedMotion,de=>{t.reducedMotion=de}),Ne("div",{class:"toki-row"},[Ue("toki-back","Back",()=>ue(pt),!0)])]);else{const de=[["Move",Ev[0][1],"Left stick"],["Look",Ev[1][1],"Right stick"],...Ye.map(V=>[n.actions[V],Tv[V].keyboard,Tv[V].controller]),["Pause","Esc or P","Start"]];Z=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Controls"}),Ne("table",{class:"toki-table"},[Ne("thead",{},[Ne("tr",{},[Ne("th",{text:""}),Ne("th",{text:"Keyboard and mouse"}),Ne("th",{text:"Controller"})])]),Ne("tbody",{},de.map(([V,Me,He])=>Ne("tr",{},[Ne("th",{text:V}),Ne("td",{text:Me}),Ne("td",{text:He})])))]),Ne("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ne("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ne("div",{class:"toki-row"},[Ue("toki-back","Back",()=>ue(pt),!0)])])}A.replaceChildren(Z),A.scrollTop=0,_t(Z.querySelector(".toki-primary"))}const ie=()=>{var de;const U=e.clientWidth||1,Z=e.clientHeight||1;I(),M.setSize(U,Z,!1),pe.camera.aspect=U/Z,pe.camera.updateProjectionMatrix(),c.width=U,c.height=Z,j=null,_e=!0,(de=pe.resize)==null||de.call(pe,U,Z)};new ResizeObserver(ie).observe(e),ie();const xe=new D,Se=new D;let oe=Au;const le=()=>{const U=pe.scene,Z={...Au,environment:U.environment!==null,fog:U.fog!==null,post:typeof pe.render=="function"};return U.traverseVisible(de=>{if(de instanceof eh){Z.lights+=1,de.castShadow&&(Z.shadowLights+=1);return}if(!(de instanceof ut))return;Z.meshes+=1,de.castShadow&&(Z.casters+=1);const V=Array.isArray(de.material)?de.material[0]:de.material;V&&(V instanceof et?(Z.lit+=1,(V.map||V.bumpMap||V.normalMap||V.roughnessMap)&&(Z.textured+=1),(V.bumpMap||V.normalMap)&&(Z.relief+=1),(Z.environment||V.envMap)&&(Z.reflecting+=1)):V instanceof Ry||V instanceof FE||V instanceof Dg?(Z.lit+=1,(V.map||V.bumpMap||V.normalMap)&&(Z.textured+=1),(V.bumpMap||V.normalMap)&&(Z.relief+=1),!(V instanceof Dg)&&V.envMap&&(Z.reflecting+=1)):V instanceof sl?Z.unlit+=1:Z.custom+=1)}),Z},we=[];let N=performance.now(),ae=0,re=0;const be=U=>{var Et;const Z=(U-N)/1e3;N=U;const de=Math.min(Math.max(Z,0),1/20);if(re+=1,_e){_e=!1;const Pt=Q.layout();for(const Vt of ke)Vt(Pt)}ce==="playing"?(Pe.beginFrame(de),pe.update(de,Pe),Fe+=1,Oe+=de):(ce==="title"||ce==="ended")&&((Et=pe.idle)==null||Et.call(pe,de)),M.info.reset(),pe.render?pe.render(M):M.render(pe.scene,pe.camera);const V=Z>.25;ce!=="paused"&&!V&&(we.push(Z),we.length>90&&we.shift());const Me=we.reduce((Pt,Vt)=>Pt+Vt,0)/Math.max(1,we.length),He=Me>0?1/Me:0;if(re%6===0&&k.state==="running"){z.getFloatTimeDomainData($);let Pt=0;for(let Vt=0;Vt<$.length;Vt+=1)Pt+=$[Vt]*$[Vt];H=Math.max(H,Math.sqrt(Pt/$.length))}if(V)ae=0;else if(ce!=="paused"&&we.length>=45&&!P){if(E>0)He<E*1.1&&(P=!0,C=1,I(),we.length=0),E=0,ae=0;else if(ae=He<50?ae+Z:0,ae>1.5&&C>.5){const Pt=C===1;Pt&&(E=He),C=Math.max(.5,C*(Pt?.7:.85)),I(),ae=0,we.length=0}}(re===2||re%60===0)&&(oe=le());const Te=pe.snapshot();pe.camera.getWorldPosition(Se),pe.camera.getWorldDirection(xe);const nt={phase:ce,score:Math.max(0,Math.floor(Te.score||0)),progress:Math.min(1,Math.max(0,Te.progress||0)),health:Math.min(1,Math.max(0,Te.health??1)),stats:Te.stats||{},tick:Fe,runSeconds:Oe,fps:He,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:M.shadowMap.enabled,look:oe,audioPeak:H,camera:[Se.x,Se.y,Se.z],yaw:Math.atan2(xe.x,xe.z),pitch:Math.asin(Math.max(-1,Math.min(1,xe.y))),device:Pe.device};fn.report(nt),re===2&&fn.ready(),window.requestAnimationFrame(be)};ue("title"),window.requestAnimationFrame(be)}function t3(){const n=ya.useRef(null),e=ya.useRef(!1);return ya.useEffect(()=>{e.current||!n.current||(e.current=!0,e3(XC,n.current))},[]),Bv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}Vx(document.getElementById("root")).render(Bv.jsx(t3,{}));
