var sE=Object.defineProperty;var oE=(o,e,i)=>e in o?sE(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var Wi=(o,e,i)=>oE(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var pd={exports:{}},fl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v_;function lE(){if(v_)return fl;v_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:r,key:h,ref:l!==void 0?l:null,props:c}}return fl.Fragment=e,fl.jsx=i,fl.jsxs=i,fl}var __;function uE(){return __||(__=1,pd.exports=lE()),pd.exports}var se=uE(),md={exports:{}},le={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x_;function cE(){if(x_)return le;x_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),S=Symbol.iterator;function E(D){return D===null||typeof D!="object"?null:(D=S&&D[S]||D["@@iterator"],typeof D=="function"?D:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,y={};function I(D,j,vt){this.props=D,this.context=j,this.refs=y,this.updater=vt||A}I.prototype.isReactComponent={},I.prototype.setState=function(D,j){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,j,"setState")},I.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function U(){}U.prototype=I.prototype;function w(D,j,vt){this.props=D,this.context=j,this.refs=y,this.updater=vt||A}var V=w.prototype=new U;V.constructor=w,M(V,I.prototype),V.isPureReactComponent=!0;var O=Array.isArray;function z(){}var G={H:null,A:null,T:null,S:null},L=Object.prototype.hasOwnProperty;function R(D,j,vt){var lt=vt.ref;return{$$typeof:o,type:D,key:j,ref:lt!==void 0?lt:null,props:vt}}function F(D,j){return R(D.type,j,D.props)}function ft(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function K(D){var j={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(vt){return j[vt]})}var ut=/\/+/g;function ct(D,j){return typeof D=="object"&&D!==null&&D.key!=null?K(""+D.key):j.toString(36)}function X(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(z,z):(D.status="pending",D.then(function(j){D.status==="pending"&&(D.status="fulfilled",D.value=j)},function(j){D.status==="pending"&&(D.status="rejected",D.reason=j)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function at(D,j,vt,lt,Dt){var Yt=typeof D;(Yt==="undefined"||Yt==="boolean")&&(D=null);var Ct=!1;if(D===null)Ct=!0;else switch(Yt){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(D.$$typeof){case o:case e:Ct=!0;break;case v:return Ct=D._init,at(Ct(D._payload),j,vt,lt,Dt)}}if(Ct)return Dt=Dt(D),Ct=lt===""?"."+ct(D,0):lt,O(Dt)?(vt="",Ct!=null&&(vt=Ct.replace(ut,"$&/")+"/"),at(Dt,j,vt,"",function(xt){return xt})):Dt!=null&&(ft(Dt)&&(Dt=F(Dt,vt+(Dt.key==null||D&&D.key===Dt.key?"":(""+Dt.key).replace(ut,"$&/")+"/")+Ct)),j.push(Dt)),1;Ct=0;var Rt=lt===""?".":lt+":";if(O(D))for(var ot=0;ot<D.length;ot++)lt=D[ot],Yt=Rt+ct(lt,ot),Ct+=at(lt,j,vt,Yt,Dt);else if(ot=E(D),typeof ot=="function")for(D=ot.call(D),ot=0;!(lt=D.next()).done;)lt=lt.value,Yt=Rt+ct(lt,ot++),Ct+=at(lt,j,vt,Yt,Dt);else if(Yt==="object"){if(typeof D.then=="function")return at(X(D),j,vt,lt,Dt);throw j=String(D),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function Q(D,j,vt){if(D==null)return D;var lt=[],Dt=0;return at(D,lt,"","",function(Yt){return j.call(vt,Yt,Dt++)}),lt}function St(D){if(D._status===-1){var j=D._result,vt=j();vt.then(function(lt){(D._status===0||D._status===-1)&&(D._status=1,D._result=lt,vt.status===void 0&&(vt.status="fulfilled",vt.value=lt))},function(lt){(D._status===0||D._status===-1)&&(D._status=2,D._result=lt,vt.status===void 0&&(vt.status="rejected",vt.reason=lt))}),D._status===-1&&(D._status=0,D._result=vt)}if(D._status===1)return D._result.default;throw D._result}var Et=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)};function wt(D){var j=G.T,vt={};vt.types=j!==null?j.types:null,G.T=vt;try{var lt=D(),Dt=G.S;Dt!==null&&Dt(vt,lt),typeof lt=="object"&&lt!==null&&typeof lt.then=="function"&&lt.then(z,Et)}catch(Yt){Et(Yt)}finally{j!==null&&vt.types!==null&&(j.types=vt.types),G.T=j}}function te(D){var j=G.T;if(j!==null){var vt=j.types;vt===null?j.types=[D]:vt.indexOf(D)===-1&&vt.push(D)}else wt(te.bind(null,D))}var fe={map:Q,forEach:function(D,j,vt){Q(D,function(){j.apply(this,arguments)},vt)},count:function(D){var j=0;return Q(D,function(){j++}),j},toArray:function(D){return Q(D,function(j){return j})||[]},only:function(D){if(!ft(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return le.Activity=m,le.Children=fe,le.Component=I,le.Fragment=i,le.Profiler=l,le.PureComponent=w,le.StrictMode=r,le.Suspense=p,le.ViewTransition=_,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=G,le.__COMPILER_RUNTIME={__proto__:null,c:function(D){return G.H.useMemoCache(D)}},le.addTransitionType=te,le.cache=function(D){return function(){return D.apply(null,arguments)}},le.cacheSignal=function(){return null},le.cloneElement=function(D,j,vt){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var lt=M({},D.props),Dt=D.key;if(j!=null)for(Yt in j.key!==void 0&&(Dt=""+j.key),j)!L.call(j,Yt)||Yt==="key"||Yt==="__self"||Yt==="__source"||Yt==="ref"&&j.ref===void 0||(lt[Yt]=j[Yt]);var Yt=arguments.length-2;if(Yt===1)lt.children=vt;else if(1<Yt){for(var Ct=Array(Yt),Rt=0;Rt<Yt;Rt++)Ct[Rt]=arguments[Rt+2];lt.children=Ct}return R(D.type,Dt,lt)},le.createContext=function(D){return D={$$typeof:h,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:c,_context:D},D},le.createElement=function(D,j,vt){var lt,Dt={},Yt=null;if(j!=null)for(lt in j.key!==void 0&&(Yt=""+j.key),j)L.call(j,lt)&&lt!=="key"&&lt!=="__self"&&lt!=="__source"&&(Dt[lt]=j[lt]);var Ct=arguments.length-2;if(Ct===1)Dt.children=vt;else if(1<Ct){for(var Rt=Array(Ct),ot=0;ot<Ct;ot++)Rt[ot]=arguments[ot+2];Dt.children=Rt}if(D&&D.defaultProps)for(lt in Ct=D.defaultProps,Ct)Dt[lt]===void 0&&(Dt[lt]=Ct[lt]);return R(D,Yt,Dt)},le.createRef=function(){return{current:null}},le.forwardRef=function(D){return{$$typeof:d,render:D}},le.isValidElement=ft,le.lazy=function(D){return{$$typeof:v,_payload:{_status:-1,_result:D},_init:St}},le.memo=function(D,j){return{$$typeof:g,type:D,compare:j===void 0?null:j}},le.startTransition=wt,le.unstable_useCacheRefresh=function(){return G.H.useCacheRefresh()},le.use=function(D){return G.H.use(D)},le.useActionState=function(D,j,vt){return G.H.useActionState(D,j,vt)},le.useCallback=function(D,j){return G.H.useCallback(D,j)},le.useContext=function(D){return G.H.useContext(D)},le.useDebugValue=function(){},le.useDeferredValue=function(D,j){return G.H.useDeferredValue(D,j)},le.useEffect=function(D,j){return G.H.useEffect(D,j)},le.useEffectEvent=function(D){return G.H.useEffectEvent(D)},le.useId=function(){return G.H.useId()},le.useImperativeHandle=function(D,j,vt){return G.H.useImperativeHandle(D,j,vt)},le.useInsertionEffect=function(D,j){return G.H.useInsertionEffect(D,j)},le.useLayoutEffect=function(D,j){return G.H.useLayoutEffect(D,j)},le.useMemo=function(D,j){return G.H.useMemo(D,j)},le.useOptimistic=function(D,j){return G.H.useOptimistic(D,j)},le.useReducer=function(D,j,vt){return G.H.useReducer(D,j,vt)},le.useRef=function(D){return G.H.useRef(D)},le.useState=function(D){return G.H.useState(D)},le.useSyncExternalStore=function(D,j,vt){return G.H.useSyncExternalStore(D,j,vt)},le.useTransition=function(){return G.H.useTransition()},le.version="19.3.1",le}var y_;function Yp(){return y_||(y_=1,md.exports=cE()),md.exports}var an=Yp(),gd={exports:{}},hl={},vd={exports:{}},_d={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var S_;function fE(){return S_||(S_=1,(function(o){function e(X,at){var Q=X.length;X.push(at);t:for(;0<Q;){var St=Q-1>>>1,Et=X[St];if(0<l(Et,at))X[St]=at,X[Q]=Et,Q=St;else break t}}function i(X){return X.length===0?null:X[0]}function r(X){if(X.length===0)return null;var at=X[0],Q=X.pop();if(Q!==at){X[0]=Q;t:for(var St=0,Et=X.length,wt=Et>>>1;St<wt;){var te=2*(St+1)-1,fe=X[te],D=te+1,j=X[D];if(0>l(fe,Q))D<Et&&0>l(j,fe)?(X[St]=j,X[D]=Q,St=D):(X[St]=fe,X[te]=Q,St=te);else if(D<Et&&0>l(j,Q))X[St]=j,X[D]=Q,St=D;else break t}}return at}function l(X,at){var Q=X.sortIndex-at.sortIndex;return Q!==0?Q:X.id-at.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],g=[],v=1,m=null,_=3,S=!1,E=!1,A=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function w(X){for(var at=i(g);at!==null;){if(at.callback===null)r(g);else if(at.startTime<=X)r(g),at.sortIndex=at.expirationTime,e(p,at);else break;at=i(g)}}function V(X){if(A=!1,w(X),!E)if(i(p)!==null)E=!0,O||(O=!0,ft());else{var at=i(g);at!==null&&ct(V,at.startTime-X)}}var O=!1,z=-1,G=5,L=-1;function R(){return M?!0:!(o.unstable_now()-L<G)}function F(){if(M=!1,O){var X=o.unstable_now();L=X;var at=!0;try{t:{E=!1,A&&(A=!1,I(z),z=-1),S=!0;var Q=_;try{e:{for(w(X),m=i(p);m!==null&&!(m.expirationTime>X&&R());){var St=m.callback;if(typeof St=="function"){m.callback=null,_=m.priorityLevel;var Et=St(m.expirationTime<=X);if(X=o.unstable_now(),typeof Et=="function"){m.callback=Et,w(X),at=!0;break e}m===i(p)&&r(p),w(X)}else r(p);m=i(p)}if(m!==null)at=!0;else{var wt=i(g);wt!==null&&ct(V,wt.startTime-X),at=!1}}break t}finally{m=null,_=Q,S=!1}at=void 0}}finally{at?ft():O=!1}}}var ft;if(typeof U=="function")ft=function(){U(F)};else if(typeof MessageChannel<"u"){var K=new MessageChannel,ut=K.port2;K.port1.onmessage=F,ft=function(){ut.postMessage(null)}}else ft=function(){y(F,0)};function ct(X,at){z=y(function(){X(o.unstable_now())},at)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(X){X.callback=null},o.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):G=0<X?Math.floor(1e3/X):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(X){switch(_){case 1:case 2:case 3:var at=3;break;default:at=_}var Q=_;_=at;try{return X()}finally{_=Q}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(X,at){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var Q=_;_=X;try{return at()}finally{_=Q}},o.unstable_scheduleCallback=function(X,at,Q){var St=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?St+Q:St):Q=St,X){case 1:var Et=-1;break;case 2:Et=250;break;case 5:Et=1073741823;break;case 4:Et=1e4;break;default:Et=5e3}return Et=Q+Et,X={id:v++,callback:at,priorityLevel:X,startTime:Q,expirationTime:Et,sortIndex:-1},Q>St?(X.sortIndex=Q,e(g,X),i(p)===null&&X===i(g)&&(A?(I(z),z=-1):A=!0,ct(V,Q-St))):(X.sortIndex=Et,e(p,X),E||S||(E=!0,O||(O=!0,ft()))),X},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(X){var at=_;return function(){var Q=_;_=at;try{return X.apply(this,arguments)}finally{_=Q}}}})(_d)),_d}var M_;function hE(){return M_||(M_=1,vd.exports=fE()),vd.exports}var xd={exports:{}},Un={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var E_;function dE(){if(E_)return Un;E_=1;var o=Yp();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)m+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,_){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:v,containerInfo:m,implementation:_}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Un.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Un.browser=function(v){return{$$typeof:c,_reason:v}},Un.createPortal=function(v,m){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,_)},Un.flushSync=function(v){var m=p.T,_=r.p;try{if(p.T=null,r.p=2,v)return v()}finally{p.T=m,r.p=_,r.d.f()}},Un.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(v,m))},Un.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},Un.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var _=m.as,S=g(_,m.crossOrigin),E=typeof m.integrity=="string"?m.integrity:void 0,A=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;_==="style"?r.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:S,integrity:E,fetchPriority:A}):_==="script"&&r.d.X(v,{crossOrigin:S,integrity:E,fetchPriority:A,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Un.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var _=g(m.as,m.crossOrigin);r.d.M(v,{crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&r.d.M(v)},Un.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var _=m.as,S=g(_,m.crossOrigin);r.d.L(v,_,{crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Un.preloadModule=function(v,m){if(typeof v=="string")if(m){var _=g(m.as,m.crossOrigin);r.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else r.d.m(v)},Un.requestFormReset=function(v){r.d.r(v)},Un.unstable_batchedUpdates=function(v,m){return v(m)},Un.useFormState=function(v,m,_){return p.H.useFormState(v,m,_)},Un.useFormStatus=function(){return p.H.useHostTransitionStatus()},Un.version="19.3.1",Un}var T_;function pE(){if(T_)return xd.exports;T_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),xd.exports=dE(),xd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var b_;function mE(){if(b_)return hl;b_=1;var o=hE(),e=Yp(),i=pE();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(r(188))}function g(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),t;if(f===s)return p(u),n;f=f.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=f;else{for(var x=!1,T=u.child;T;){if(T===a){x=!0,a=u,s=f;break}if(T===s){x=!0,s=u,a=f;break}T=T.sibling}if(!x){for(T=f.child;T;){if(T===a){x=!0,a=f,s=u;break}if(T===s){x=!0,s=f,a=u;break}T=T.sibling}if(!x)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,s,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,s,u,f))return!0;t=t.sibling}return!1}function _(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=_(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,s))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var y=null,I=null;function U(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function w(t,n,a){return t===a?(I=t,!1):t===n?(I!==null&&(y=t),!0):!1}function V(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function O(t,n,a){for(var s=0,u=t;u;u=a(u))s++;u=0;for(var f=n;f;f=a(f))u++;for(;0<s-u;)t=a(t),s--;for(;0<u-s;)n=a(n),u--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var z=Object.assign,G=Symbol.for("react.element"),L=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),ft=Symbol.for("react.strict_mode"),K=Symbol.for("react.profiler"),ut=Symbol.for("react.consumer"),ct=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),at=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),St=Symbol.for("react.memo"),Et=Symbol.for("react.lazy"),wt=Symbol.for("react.activity"),te=Symbol.for("react.legacy_hidden"),fe=Symbol.for("react.memo_cache_sentinel"),D=Symbol.for("react.view_transition"),j=Symbol.for("react.recoverable"),vt=Symbol.iterator;function lt(t){return t===null||typeof t!="object"?null:(t=vt&&t[vt]||t["@@iterator"],typeof t=="function"?t:null)}var Dt=Symbol.for("react.client.reference");function Yt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Dt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case K:return"Profiler";case ft:return"StrictMode";case at:return"Suspense";case Q:return"SuspenseList";case wt:return"Activity";case D:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case ct:return t.displayName||"Context";case ut:return(t._context.displayName||"Context")+".Consumer";case X:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case St:return n=t.displayName||null,n!==null?n:Yt(t.type)||"Memo";case Et:n=t._payload,t=t._init;try{return Yt(t(n))}catch{}}return null}var Ct=Array.isArray,Rt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ot=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,xt={pending:!1,data:null,method:null,action:null},P=[],Zt=-1;function Tt(t){return{current:t}}function Ut(t){0>Zt||(t.current=P[Zt],P[Zt]=null,Zt--)}function _t(t,n){Zt++,P[Zt]=t.current,t.current=n}var Kt=Tt(null),Bt=Tt(null),N=Tt(null),b=Tt(null);function nt(t,n){switch(_t(N,n),_t(Bt,t),_t(Kt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Av(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Av(n),t=Rv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ut(Kt),_t(Kt,t)}function pt(){Ut(Kt),Ut(Bt),Ut(N)}function Mt(t){var n=t.memoizedState;n!==null&&(Bs._currentValue=n.memoizedState,_t(b,t)),n=Kt.current;var a=Rv(n,t.type);n!==a&&(_t(Bt,t),_t(Kt,a))}function gt(t){Bt.current===t&&(Ut(Kt),Ut(Bt)),b.current===t&&(Ut(b),Bs._currentValue=xt)}var Qt,It;function Ft(t){if(Qt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Qt=n&&n[1]||"",It=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Qt+t+It}var ge=!1;function At(t,n){if(!t||ge)return"";ge=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var mt=function(){throw Error()};if(Object.defineProperty(mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(mt,[])}catch(Pt){var q=Pt}Reflect.construct(t,[],mt)}else{try{mt.call()}catch(Pt){q=Pt}mt=!1;try{var et=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),mt=!0,new t}finally{mt&&(et!==void 0?Object.defineProperty(t.prototype,"props",et):delete t.prototype.props)}}}else{try{throw Error()}catch(Pt){q=Pt}(mt=t())&&typeof mt.catch=="function"&&mt.catch(function(){})}}catch(Pt){if(Pt&&q&&typeof Pt.stack=="string")return[Pt.stack,q.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=s.DetermineComponentFrameRoot(),x=f[0],T=f[1];if(x&&T){var B=x.split(`
`),W=T.split(`
`);for(u=s=0;s<B.length&&!B[s].includes("DetermineComponentFrameRoot");)s++;for(;u<W.length&&!W[u].includes("DetermineComponentFrameRoot");)u++;if(s===B.length||u===W.length)for(s=B.length-1,u=W.length-1;1<=s&&0<=u&&B[s]!==W[u];)u--;for(;1<=s&&0<=u;s--,u--)if(B[s]!==W[u]){if(s!==1||u!==1)do if(s--,u--,0>u||B[s]!==W[u]){var it=`
`+B[s].replace(" at new "," at ");return t.displayName&&it.includes("<anonymous>")&&(it=it.replace("<anonymous>",t.displayName)),it}while(1<=s&&0<=u);break}}}finally{ge=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ft(a):""}function Wt(t,n){switch(t.tag){case 26:case 27:case 5:return Ft(t.type);case 16:return Ft("Lazy");case 13:return t.child!==n&&n!==null?Ft("Suspense Fallback"):Ft("Suspense");case 19:return Ft("SuspenseList");case 0:case 15:return At(t.type,!1);case 11:return At(t.type.render,!1);case 1:return At(t.type,!0);case 31:return Ft("Activity");case 30:return Ft("ViewTransition");default:return""}}function ie(t){try{var n="",a=null;do n+=Wt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var re=Object.prototype.hasOwnProperty,qt=o.unstable_scheduleCallback,ye=o.unstable_cancelCallback,he=o.unstable_shouldYield,Fe=o.unstable_requestPaint,k=o.unstable_now,Gt=o.unstable_getCurrentPriorityLevel,ht=o.unstable_ImmediatePriority,yt=o.unstable_UserBlockingPriority,Vt=o.unstable_NormalPriority,Xt=o.unstable_LowPriority,ue=o.unstable_IdlePriority,je=o.log,vn=o.unstable_setDisableYieldValue,Re=null,We=null;function _n(t){if(typeof je=="function"&&vn(t),We&&typeof We.setStrictMode=="function")try{We.setStrictMode(Re,t)}catch{}}var Ln=Math.clz32?Math.clz32:yo,Ll=Math.log,ia=Math.LN2;function yo(t){return t>>>=0,t===0?32:31-(Ll(t)/ia|0)|0}var pr=256,mr=262144,aa=4194304;function Pi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ra(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var u=0,f=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var T=s&134217727;return T!==0?(s=T&~f,s!==0?u=Pi(s):(x&=T,x!==0?u=Pi(x):a||(a=T&~t,a!==0&&(u=Pi(a))))):(T=s&~f,T!==0?u=Pi(T):x!==0?u=Pi(x):a||(a=s&~t,a!==0&&(u=Pi(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Ua(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function So(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-Ln(a),u=1<<s;n|=t[s],a&=~u}return n}function Gc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ol(){var t=aa;return aa<<=1,(aa&62914560)===0&&(aa=4194304),t}function Mo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function gr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Vc(t,n,a,s,u,f){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var T=t.entanglements,B=t.expirationTimes,W=t.hiddenUpdates;for(a=x&~a;0<a;){var it=31-Ln(a),mt=1<<it;T[it]=0,B[it]=-1;var q=W[it];if(q!==null)for(W[it]=null,it=0;it<q.length;it++){var et=q[it];et!==null&&(et.lane&=-536870913)}a&=~mt}s!==0&&Pl(t,s,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(x&~n))}function Pl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Ln(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function C(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-Ln(a),u=1<<s;u&n|t[s]&n&&(t[s]|=n),a&=~u}}function Z(t,n){var a=n&-n;return a=(a&42)!==0?1:rt(a),(a&(t.suspendedLanes|n))!==0?0:a}function rt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function st(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function J(){var t=ot.p;return t!==0?t:(t=window.event,t===void 0?32:c_(t.type))}function bt(t,n){var a=ot.p;try{return ot.p=t,n()}finally{ot.p=a}}var Ot=Math.random().toString(36).slice(2),Nt="__reactFiber$"+Ot,zt="__reactProps$"+Ot,ne="__reactContainer$"+Ot,oe="__reactEvents$"+Ot,ee="__reactListeners$"+Ot,Ce="__reactHandles$"+Ot,De="__reactResources$"+Ot,ke="__reactMarker$"+Ot,Ge="__reactLoad$"+Ot;function Se(t){delete t[Nt],delete t[zt],delete t[ee],delete t[Ce]}function Jt(t){var n;if(n=t[Nt])return n;for(var a=t.parentNode;a;){if(n=a[ne]||a[Nt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=kv(t);t!==null;){if(a=t[Nt])return a;t=kv(t)}return n}t=a,a=t.parentNode}return null}function Qe(t){if(t=t[Nt]||t[ne]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Te(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function xn(t){var n=t[De];return n||(n=t[De]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ze(t){t[ke]=!0}function On(t){t[Ge]=void 0}var Na=new Set,Ve={};function on(t,n){dn(t,n),dn(t+"Capture",n)}function dn(t,n){for(Ve[t]=n,t=0;t<n.length;t++)Na.add(n[t])}var Tn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),bn={},ts={};function sa(t){return re.call(ts,t)?!0:re.call(bn,t)?!1:Tn.test(t)?ts[t]=!0:(bn[t]=!0,!1)}var Ne=!1;function hm(){var t=Ne;return Ne=!1,t}function zl(t,n,a){if(sa(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Bl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function oa(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ti(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function dm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ay(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,f=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Xc(t){if(!t._valueTracker){var n=dm(t)?"checked":"value";t._valueTracker=Ay(t,n,""+t[n])}}function pm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=dm(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var Ry=/[\n"\\]/g;function fi(t){return t.replace(Ry,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function kc(t,n,a,s,u,f,x,T){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ti(n)):t.value!==""+ti(n)&&(t.value=""+ti(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?x==="number"&&t.value==n?qc(t,ti(t.value)):qc(t,ti(n)):a!=null?qc(t,ti(a)):s!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+ti(T):t.removeAttribute("name")}function mm(t,n,a,s,u,f,x,T){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Xc(t);return}a=a!=null?""+ti(a):"",n=n!=null?""+ti(n):a,T||n===t.value||(t.value=n),t.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=T?t.checked:!!s,t.defaultChecked=!!s,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),Xc(t)}function qc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function es(t,n,a,s){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ti(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,s&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function gm(t,n,a){if(n!=null&&(n=""+ti(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ti(a):""}function vm(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Ct(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ti(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Xc(t)}function ns(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Cy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function _m(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||Cy.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function xm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",Ne=!0);for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&(_m(t,u,s),Ne=!0)}else for(var f in n)n.hasOwnProperty(f)&&_m(t,f,n[f])}function Yc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Dy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Il(t){return Dy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function zi(){}var Wc=null;function Zc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var is=null,as=null;function ym(t){var n=Qe(t);if(n&&(t=n.stateNode)){var a=t[zt]||null;t:switch(t=n.stateNode,n.type){case"input":if(kc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+fi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var u=s[zt]||null;if(!u)throw Error(r(90));kc(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&pm(s)}break t;case"textarea":gm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&es(t,!!a.multiple,n,!1)}}}var jc=!1;function Sm(t,n,a){if(jc)return t(n,a);jc=!0;try{var s=t(n);return s}finally{if(jc=!1,(is!==null||as!==null)&&(Iu(),is&&(n=is,t=as,as=is=null,ym(n),t)))for(n=0;n<t.length;n++)ym(t[n])}}function Eo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[zt]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var la=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Qc=!1;if(la)try{var To={};Object.defineProperty(To,"passive",{get:function(){Qc=!0}}),window.addEventListener("test",To,To),window.removeEventListener("test",To,To)}catch{Qc=!1}var La=null,Kc=null,Fl=null;function Mm(){if(Fl)return Fl;var t,n=Kc,a=n.length,s,u="value"in La?La.value:La.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var x=a-t;for(s=1;s<=x&&n[a-s]===u[f-s];s++);return Fl=u.slice(t,1<s?1-s:void 0)}function Hl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Gl(){return!0}function Em(){return!1}function In(t){function n(a,s,u,f,x){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(f):f[T]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Gl:Em,this.isPropagationStopped=Em,this}return z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Gl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Gl)},persist:function(){},isPersistent:Gl}),n}var Oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vl=In(Oa),bo=z({},Oa,{view:0,detail:0}),Uy=In(bo),Jc,$c,Ao,Xl=z({},bo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ef,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ao&&(Ao&&t.type==="mousemove"?(Jc=t.screenX-Ao.screenX,$c=t.screenY-Ao.screenY):$c=Jc=0,Ao=t),Jc)},movementY:function(t){return"movementY"in t?t.movementY:$c}}),Tm=In(Xl),Ny=z({},Xl,{dataTransfer:0}),Ly=In(Ny),Oy=z({},bo,{relatedTarget:0}),tf=In(Oy),Py=z({},Oa,{animationName:0,elapsedTime:0,pseudoElement:0}),zy=In(Py),By=z({},Oa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Iy=In(By),Fy=z({},Oa,{data:0}),bm=In(Fy),Hy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Gy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Vy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Xy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Vy[t])?!!n[t]:!1}function ef(){return Xy}var ky=z({},bo,{key:function(t){if(t.key){var n=Hy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Hl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Gy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ef,charCode:function(t){return t.type==="keypress"?Hl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Hl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),qy=In(ky),Yy=z({},Xl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Am=In(Yy),Wy=z({},Oa,{submitter:0}),Zy=In(Wy),jy=z({},bo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ef}),Qy=In(jy),Ky=z({},Oa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Jy=In(Ky),$y=z({},Xl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),tS=In($y),eS=z({},Oa,{newState:0,oldState:0,source:0}),nS=In(eS),iS=[9,13,27,32],nf=la&&"CompositionEvent"in window,Ro=null;la&&"documentMode"in document&&(Ro=document.documentMode);var aS=la&&"TextEvent"in window&&!Ro,Rm=la&&(!nf||Ro&&8<Ro&&11>=Ro),Cm=" ",wm=!1;function Dm(t,n){switch(t){case"keyup":return iS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Um(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var rs=!1;function rS(t,n){switch(t){case"compositionend":return Um(n);case"keypress":return n.which!==32?null:(wm=!0,Cm);case"textInput":return t=n.data,t===Cm&&wm?null:t;default:return null}}function sS(t,n){if(rs)return t==="compositionend"||!nf&&Dm(t,n)?(t=Mm(),Fl=Kc=La=null,rs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Rm&&n.locale!=="ko"?null:n.data;default:return null}}var oS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Nm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!oS[t.type]:n==="textarea"}function Lm(t,n,a,s){is?as?as.push(s):as=[s]:is=s,n=ku(n,"onChange"),0<n.length&&(a=new Vl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Co=null,wo=null;function lS(t){yv(t,0)}function kl(t){var n=Te(t);if(pm(n))return t}function Om(t,n){if(t==="change")return n}var Pm=!1;if(la){var af;if(la){var rf="oninput"in document;if(!rf){var zm=document.createElement("div");zm.setAttribute("oninput","return;"),rf=typeof zm.oninput=="function"}af=rf}else af=!1;Pm=af&&(!document.documentMode||9<document.documentMode)}function Bm(){Co&&(Co.detachEvent("onpropertychange",Im),wo=Co=null)}function Im(t){if(t.propertyName==="value"&&kl(wo)){var n=[];Lm(n,wo,t,Zc(t)),Sm(lS,n)}}function uS(t,n,a){t==="focusin"?(Bm(),Co=n,wo=a,Co.attachEvent("onpropertychange",Im)):t==="focusout"&&Bm()}function cS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return kl(wo)}function fS(t,n){if(t==="click")return kl(n)}function hS(t,n){if(t==="input"||t==="change")return kl(n)}function dS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ei=typeof Object.is=="function"?Object.is:dS;function Do(t,n){if(ei(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!re.call(n,u)||!ei(t[u],n[u]))return!1}return!0}function sf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Fm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Hm(t,n){var a=Fm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Fm(a)}}function Gm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Gm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Vm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=sf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=sf(t.document)}return n}function of(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var pS=la&&"documentMode"in document&&11>=document.documentMode,ss=null,lf=null,Uo=null,uf=!1;function Xm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;uf||ss==null||ss!==sf(s)||(s=ss,"selectionStart"in s&&of(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Uo&&Do(Uo,s)||(Uo=s,s=ku(lf,"onSelect"),0<s.length&&(n=new Vl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=ss)))}function vr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var os={animationend:vr("Animation","AnimationEnd"),animationiteration:vr("Animation","AnimationIteration"),animationstart:vr("Animation","AnimationStart"),transitionrun:vr("Transition","TransitionRun"),transitionstart:vr("Transition","TransitionStart"),transitioncancel:vr("Transition","TransitionCancel"),transitionend:vr("Transition","TransitionEnd")},cf={},km={};la&&(km=document.createElement("div").style,"AnimationEvent"in window||(delete os.animationend.animation,delete os.animationiteration.animation,delete os.animationstart.animation),"TransitionEvent"in window||delete os.transitionend.transition);function _r(t){if(cf[t])return cf[t];if(!os[t])return t;var n=os[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in km)return cf[t]=n[a];return t}var qm=_r("animationend"),Ym=_r("animationiteration"),Wm=_r("animationstart"),mS=_r("transitionrun"),gS=_r("transitionstart"),vS=_r("transitioncancel"),Zm=_r("transitionend"),jm=new Map,ff="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ff.push("scrollEnd");function Ei(t,n){jm.set(t,n),on(n,[t])}var _S=0;function ua(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ri.identifierPrefix;var a=_S++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Qm(t){if(t==null||typeof t=="string")return t;var n=null,a=Rs;if(a!==null)for(var s=0;s<a.length;s++){var u=t[a[s]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function ca(t,n){return t=Qm(t),n=Qm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var ql=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},hi=[],ls=0,hf=0;function Yl(){for(var t=ls,n=hf=ls=0;n<t;){var a=hi[n];hi[n++]=null;var s=hi[n];hi[n++]=null;var u=hi[n];hi[n++]=null;var f=hi[n];if(hi[n++]=null,s!==null&&u!==null){var x=s.pending;x===null?u.next=u:(u.next=x.next,x.next=u),s.pending=u}f!==0&&Km(a,u,f)}}function Wl(t,n,a,s){hi[ls++]=t,hi[ls++]=n,hi[ls++]=a,hi[ls++]=s,hf|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function df(t,n,a,s){return Wl(t,n,a,s),Zl(t)}function xr(t,n){return Wl(t,null,null,n),Zl(t)}function Km(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,s=f.alternate,s!==null&&(s.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-Ln(a),t=f.hiddenUpdates,s=t[u],s===null?t[u]=[n]:s.push(n),n.lane=a|536870912),f):null}function Zl(t){if(50<$o)throw $o=0,Bu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var us={};function xS(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yn(t,n,a,s){return new xS(t,n,a,s)}function pf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function fa(t,n){var a=t.alternate;return a===null?(a=Yn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Jm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function jl(t,n,a,s,u,f){var x=0;if(s=t,typeof s=="function")pf(s)&&(x=1);else if(typeof s=="string")x=WM(t,a,Kt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case wt:return t=Yn(31,a,n,u),t.elementType=wt,t.lanes=f,t;case F:return yr(a.children,u,f,n);case ft:x=8,u|=24;break;case K:return t=Yn(12,a,n,u|2),t.elementType=K,t.lanes=f,t;case at:return t=Yn(13,a,n,u),t.elementType=at,t.lanes=f,t;case Q:return t=Yn(19,a,n,u),t.elementType=Q,t.lanes=f,t;case te:case D:return t=u|32,t=Yn(30,a,n,t),t.elementType=D,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case ct:x=10;break t;case ut:x=9;break t;case X:x=11;break t;case St:x=14;break t;case Et:x=16,s=null;break t}x=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Yn(x,a,n,u),n.elementType=t,n.type=s,n.lanes=f,n}function yr(t,n,a,s){return t=Yn(7,t,s,n),t.lanes=a,t}function mf(t,n,a){return t=Yn(6,t,null,n),t.lanes=a,t}function $m(t){var n=Yn(18,null,null,0);return n.stateNode=t,n}function gf(t,n,a){return n=Yn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var tg=new WeakMap;function di(t,n){if(typeof t=="object"&&t!==null){var a=tg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ie(n)},tg.set(t,n),n)}return{value:t,source:n,stack:ie(n)}}var cs=[],fs=0,Ql=null,No=0,pi=[],mi=0,Pa=null,Bi=1,Ii="";function ha(t,n){cs[fs++]=No,cs[fs++]=Ql,Ql=t,No=n}function eg(t,n,a){pi[mi++]=Bi,pi[mi++]=Ii,pi[mi++]=Pa,Pa=t;var s=Bi;t=Ii;var u=32-Ln(s)-1;s&=~(1<<u),a+=1;var f=32-Ln(n)+u;if(30<f){var x=u-u%5;f=(s&(1<<x)-1).toString(32),s>>=x,u-=x,Bi=1<<32-Ln(n)+u|a<<u|s,Ii=f+t}else Bi=1<<f|a<<u|s,Ii=t}function Kl(t){t.return!==null&&(ha(t,1),eg(t,1,0))}function vf(t){for(;t===Ql;)Ql=cs[--fs],cs[fs]=null,No=cs[--fs],cs[fs]=null;for(;t===Pa;)Pa=pi[--mi],pi[mi]=null,Ii=pi[--mi],pi[mi]=null,Bi=pi[--mi],pi[mi]=null}function ng(t,n){pi[mi++]=Bi,pi[mi++]=Ii,pi[mi++]=Pa,Bi=n.id,Ii=n.overflow,Pa=t}var yn=null,qe=null,_e=!1,za=null,gi=!1,_f=Error(r(519));function Ba(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Lo(di(n,t)),_f}function ig(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Nt]=t,n[zt]=s,a){case"dialog":Ee("cancel",n),Ee("close",n);break;case"iframe":case"object":case"embed":Ee("load",n);break;case"video":case"audio":for(a=0;a<el.length;a++)Ee(el[a],n);break;case"source":Ee("error",n);break;case"img":case"image":case"link":Ee("error",n),Ee("load",n);break;case"details":Ee("toggle",n);break;case"input":Ee("invalid",n),mm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Ee("invalid",n);break;case"textarea":Ee("invalid",n),vm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||Tv(n.textContent,a)?(s.popover!=null&&(Ee("beforetoggle",n),Ee("toggle",n)),s.onScroll!=null&&Ee("scroll",n),s.onScrollEnd!=null&&Ee("scrollend",n),s.onClick!=null&&(n.onclick=zi),n=!0):n=!1,n||Ba(t,!0)}function Jl(t){for(yn=t.return;yn;)switch(yn.tag){case 5:case 31:case 13:gi=!1;return;case 27:case 3:gi=!0;return;default:yn=yn.return}}function hs(t){if(t!==yn)return!1;if(!_e)return Jl(t),_e=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Zh(t.type,t.memoizedProps)),a=!a),a&&qe&&Ba(t),Jl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));qe=Xv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));qe=Xv(t)}else n===27?(n=qe,$a(t.type)?(t=id,id=null,qe=t):qe=n):qe=yn?_i(t.stateNode.nextSibling):null;return!0}function Sr(){qe=yn=null,_e=!1}function xf(){var t=za;return t!==null&&(jn===null?jn=t:jn.push.apply(jn,t),za=null),t}function Lo(t){za===null?za=[t]:za.push(t)}var yf=Tt(null),Mr=null,da=null;function Ia(t,n,a){_t(yf,n._currentValue),n._currentValue=a}function pa(t){t._currentValue=yf.current,Ut(yf)}function $l(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function Sf(t,n,a,s){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var x=u.child;f=f.firstContext;t:for(;f!==null;){var T=f;f=u;for(var B=0;B<n.length;B++)if(T.context===n[B]){f.lanes|=a,T=f.alternate,T!==null&&(T.lanes|=a),$l(f.return,a,t),s||(x=null);break t}f=T.next}}else if(u.tag===18){if(x=u.return,x===null)throw Error(r(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),$l(x,a,t),x=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,x=u.alternate,x!==null&&(x.lanes|=a),$l(u.return,a,t),x=u.child,x=x!==null?x.sibling:null):x=u.child;if(x!==null)x.return=u;else for(x=u;x!==null;){if(x===t){x=null;break}if(u=x.sibling,u!==null){u.return=x.return,x=u;break}x=x.return}u=x}}function Er(t,n,a,s){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var x=u.alternate;if(x===null)throw Error(r(387));if(x=x.memoizedProps,x!==null){var T=u.type;ei(u.pendingProps.value,x.value)||(t!==null?t.push(T):t=[T])}}else if(u===b.current){if(x=u.alternate,x===null)throw Error(r(387));x.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Bs):t=[Bs])}u=u.return}return t!==null&&Sf(n,t,a,s),n.flags|=262144,t!==null}function tu(t){for(t=t.firstContext;t!==null;){if(!ei(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Tr(t){Mr=t,da=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function An(t){return ag(Mr,t)}function eu(t,n){return Mr===null&&Tr(t),ag(t,n)}function ag(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},da===null){if(t===null)throw Error(r(308));da=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else da=da.next=n;return a}var yS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},SS=o.unstable_scheduleCallback,MS=o.unstable_NormalPriority,ln={$$typeof:ct,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Mf(){return{controller:new yS,data:new Map,refCount:0}}function Oo(t){t.refCount--,t.refCount===0&&SS(MS,function(){t.controller.abort()})}function rg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Po=null;function ES(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var zo=null,Ef=0,br=0,ds=null;function TS(t,n){if(zo===null){var a=zo=[];Ef=0,br=Fh(),ds={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Ef++,n.then(sg,sg),n}function sg(){if(--Ef===0&&(Po=null,zo!==null)){ds!==null&&(ds.status="fulfilled");var t=zo;zo=null,br=0,ds=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function bS(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var og=Rt.S;Rt.S=function(t,n){if($0=k(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&TS(t,n),Po!==null)for(var a=Us;a!==null;)rg(a,Po),a=a.next;if(a=t.types,a!==null){for(var s=Us;s!==null;)rg(s,a),s=s.next;if(br!==0){s=Po,s===null&&(s=Po=[]);for(var u=0;u<a.length;u++){var f=a[u];s.indexOf(f)===-1&&s.push(f)}}}og!==null&&og(t,n)};var Ar=Tt(null);function Tf(){var t=Ar.current;return t!==null?t:Xe.pooledCache}function nu(t,n){n===null?_t(Ar,Ar.current):_t(Ar,n.pool)}function lg(){var t=Tf();return t===null?null:{parent:ln._currentValue,pool:t}}var ps=Error(r(460)),bf=Error(r(474)),iu=Error(r(542)),au={then:function(){}};function ug(t){return t=t.status,t==="fulfilled"||t==="rejected"}function cg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(zi,zi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,hg(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(zi,zi);else{if(t=Xe,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,hg(t),t}throw Cr=n,ps}}function Rr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Cr=a,ps):a}}var Cr=null;function fg(){if(Cr===null)throw Error(r(459));var t=Cr;return Cr=null,t}function hg(t){if(t===ps||t===iu)throw Error(r(483))}var ms=null,Bo=0;function ru(t){var n=Bo;return Bo+=1,ms===null&&(ms=[]),cg(ms,t,n)}function Fa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function su(t,n){throw n.$$typeof===G?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function dg(t){function n(Y,H){if(t){var tt=Y.deletions;tt===null?(Y.deletions=[H],Y.flags|=16):tt.push(H)}}function a(Y,H){if(!t)return null;for(;H!==null;)n(Y,H),H=H.sibling;return null}function s(Y){for(var H=new Map;Y!==null;)Y.key===null?H.set(Y.index,Y):H.set(Y.key,Y),Y=Y.sibling;return H}function u(Y,H){return Y=fa(Y,H),Y.index=0,Y.sibling=null,Y}function f(Y,H,tt){return Y.index=tt,t?(tt=Y.alternate,tt!==null?(tt=tt.index,tt<H?(Y.flags|=2,H):tt):(Y.flags|=134217730,H)):(Y.flags|=1048576,H)}function x(Y){return t&&Y.alternate===null&&(Y.flags|=134217730),Y}function T(Y,H,tt,dt){return H===null||H.tag!==6?(H=mf(tt,Y.mode,dt),H.return=Y,H):(H=u(H,tt),H.return=Y,H)}function B(Y,H,tt,dt){var kt=tt.type;return kt===F?(Y=it(Y,H,tt.props.children,dt,tt.key),Fa(Y,tt),Y):H!==null&&(H.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===Et&&Rr(kt)===H.type)?(H=u(H,tt.props),Fa(H,tt),H.return=Y,H):(H=jl(tt.type,tt.key,tt.props,null,Y.mode,dt),Fa(H,tt),H.return=Y,H)}function W(Y,H,tt,dt){return H===null||H.tag!==4||H.stateNode.containerInfo!==tt.containerInfo||H.stateNode.implementation!==tt.implementation?(H=gf(tt,Y.mode,dt),H.return=Y,H):(H=u(H,tt.children||[]),H.return=Y,H)}function it(Y,H,tt,dt,kt){return H===null||H.tag!==7?(H=yr(tt,Y.mode,dt,kt),H.return=Y,H):(H=u(H,tt),H.return=Y,H)}function mt(Y,H,tt){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return H=mf(""+H,Y.mode,tt),H.return=Y,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case L:return tt=jl(H.type,H.key,H.props,null,Y.mode,tt),Fa(tt,H),tt.return=Y,tt;case R:return H=gf(H,Y.mode,tt),H.return=Y,H;case Et:return H=Rr(H),mt(Y,H,tt)}if(Ct(H)||lt(H))return H=yr(H,Y.mode,tt,null),H.return=Y,H;if(typeof H.then=="function")return mt(Y,ru(H),tt);if(H.$$typeof===ct)return mt(Y,eu(Y,H),tt);su(Y,H)}return null}function q(Y,H,tt,dt){var kt=H!==null?H.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return kt!==null?null:T(Y,H,""+tt,dt);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case L:return tt.key===kt?B(Y,H,tt,dt):null;case R:return tt.key===kt?W(Y,H,tt,dt):null;case Et:return tt=Rr(tt),q(Y,H,tt,dt)}if(Ct(tt)||lt(tt))return kt!==null?null:it(Y,H,tt,dt,null);if(typeof tt.then=="function")return q(Y,H,ru(tt),dt);if(tt.$$typeof===ct)return q(Y,H,eu(Y,tt),dt);su(Y,tt)}return null}function et(Y,H,tt,dt,kt){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return Y=Y.get(tt)||null,T(H,Y,""+dt,kt);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case L:return Y=Y.get(dt.key===null?tt:dt.key)||null,B(H,Y,dt,kt);case R:return Y=Y.get(dt.key===null?tt:dt.key)||null,W(H,Y,dt,kt);case Et:return dt=Rr(dt),et(Y,H,tt,dt,kt)}if(Ct(dt)||lt(dt))return Y=Y.get(tt)||null,it(H,Y,dt,kt,null);if(typeof dt.then=="function")return et(Y,H,tt,ru(dt),kt);if(dt.$$typeof===ct)return et(Y,H,tt,eu(H,dt),kt);su(H,dt)}return null}function Pt(Y,H,tt,dt){for(var kt=null,Ae=null,$t=H,ae=H=0,fn=null;$t!==null&&ae<tt.length;ae++){$t.index>ae?(fn=$t,$t=null):fn=$t.sibling;var we=q(Y,$t,tt[ae],dt);if(we===null){$t===null&&($t=fn);break}t&&$t&&we.alternate===null&&n(Y,$t),H=f(we,H,ae),Ae===null?kt=we:Ae.sibling=we,Ae=we,$t=fn}if(ae===tt.length)return a(Y,$t),_e&&ha(Y,ae),kt;if($t===null){for(;ae<tt.length;ae++)$t=mt(Y,tt[ae],dt),$t!==null&&(H=f($t,H,ae),Ae===null?kt=$t:Ae.sibling=$t,Ae=$t);return _e&&ha(Y,ae),kt}for($t=s($t);ae<tt.length;ae++)fn=et($t,Y,ae,tt[ae],dt),fn!==null&&(t&&(we=fn.alternate,we!==null&&$t.delete(we.key===null?ae:we.key)),H=f(fn,H,ae),Ae===null?kt=fn:Ae.sibling=fn,Ae=fn);return t&&$t.forEach(function(ar){return n(Y,ar)}),_e&&ha(Y,ae),kt}function jt(Y,H,tt,dt){if(tt==null)throw Error(r(151));for(var kt=null,Ae=null,$t=H,ae=H=0,fn=null,we=tt.next();$t!==null&&!we.done;ae++,we=tt.next()){$t.index>ae?(fn=$t,$t=null):fn=$t.sibling;var ar=q(Y,$t,we.value,dt);if(ar===null){$t===null&&($t=fn);break}t&&$t&&ar.alternate===null&&n(Y,$t),H=f(ar,H,ae),Ae===null?kt=ar:Ae.sibling=ar,Ae=ar,$t=fn}if(we.done)return a(Y,$t),_e&&ha(Y,ae),kt;if($t===null){for(;!we.done;ae++,we=tt.next())we=mt(Y,we.value,dt),we!==null&&(H=f(we,H,ae),Ae===null?kt=we:Ae.sibling=we,Ae=we);return _e&&ha(Y,ae),kt}for($t=s($t);!we.done;ae++,we=tt.next())we=et($t,Y,ae,we.value,dt),we!==null&&(t&&(fn=we.alternate,fn!==null&&$t.delete(fn.key===null?ae:fn.key)),H=f(we,H,ae),Ae===null?kt=we:Ae.sibling=we,Ae=we);return t&&$t.forEach(function(rE){return n(Y,rE)}),_e&&ha(Y,ae),kt}function pe(Y,H,tt,dt){if(typeof tt=="object"&&tt!==null&&tt.type===F&&tt.key===null&&tt.props.ref===void 0&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case L:t:{for(var kt=tt.key;H!==null;){if(H.key===kt){if(kt=tt.type,kt===F){if(H.tag===7){a(Y,H.sibling),dt=u(H,tt.props.children),Fa(dt,tt),dt.return=Y,Y=dt;break t}}else if(H.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===Et&&Rr(kt)===H.type){a(Y,H.sibling),dt=u(H,tt.props),Fa(dt,tt),dt.return=Y,Y=dt;break t}a(Y,H);break}else n(Y,H);H=H.sibling}tt.type===F?(dt=yr(tt.props.children,Y.mode,dt,tt.key),Fa(dt,tt),dt.return=Y,Y=dt):(dt=jl(tt.type,tt.key,tt.props,null,Y.mode,dt),Fa(dt,tt),dt.return=Y,Y=dt)}return x(Y);case R:t:{for(kt=tt.key;H!==null;){if(H.key===kt)if(H.tag===4&&H.stateNode.containerInfo===tt.containerInfo&&H.stateNode.implementation===tt.implementation){a(Y,H.sibling),dt=u(H,tt.children||[]),dt.return=Y,Y=dt;break t}else{a(Y,H);break}else n(Y,H);H=H.sibling}dt=gf(tt,Y.mode,dt),dt.return=Y,Y=dt}return x(Y);case Et:return tt=Rr(tt),pe(Y,H,tt,dt)}if(Ct(tt))return Pt(Y,H,tt,dt);if(lt(tt)){if(kt=lt(tt),typeof kt!="function")throw Error(r(150));return tt=kt.call(tt),jt(Y,H,tt,dt)}if(typeof tt.then=="function")return pe(Y,H,ru(tt),dt);if(tt.$$typeof===ct)return pe(Y,H,eu(Y,tt),dt);su(Y,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,H!==null&&H.tag===6?(a(Y,H.sibling),dt=u(H,tt),dt.return=Y,Y=dt):(a(Y,H),dt=mf(tt,Y.mode,dt),dt.return=Y,Y=dt),x(Y)):a(Y,H)}return function(Y,H,tt,dt){try{Bo=0;var kt=pe(Y,H,tt,dt);return ms=null,kt}catch($t){if($t===ps||$t===iu)throw $t;var Ae=Yn(29,$t,null,Y.mode);return Ae.lanes=dt,Ae.return=Y,Ae}finally{}}}var wr=dg(!0),pg=dg(!1),Ha=!1;function Af(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Rf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ga(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Va(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Le&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=Zl(t),Km(t,null,a),n}return Wl(t,s,n,a),Zl(t)}function Io(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,C(t,a)}}function Cf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var wf=!1;function Fo(){if(wf){var t=ds;if(t!==null)throw t}}function Ho(t,n,a,s){wf=!1;var u=t.updateQueue;Ha=!1;var f=u.firstBaseUpdate,x=u.lastBaseUpdate,T=u.shared.pending;if(T!==null){u.shared.pending=null;var B=T,W=B.next;B.next=null,x===null?f=W:x.next=W,x=B;var it=t.alternate;it!==null&&(it=it.updateQueue,T=it.lastBaseUpdate,T!==x&&(T===null?it.firstBaseUpdate=W:T.next=W,it.lastBaseUpdate=B))}if(f!==null){var mt=u.baseState;x=0,it=W=B=null,T=f;do{var q=T.lane&-536870913,et=q!==T.lane;if(et?(be&q)===q:(s&q)===q){q!==0&&q===br&&(wf=!0),it!==null&&(it=it.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var Pt=t,jt=T;q=n;var pe=a;switch(jt.tag){case 1:if(Pt=jt.payload,typeof Pt=="function"){mt=Pt.call(pe,mt,q);break t}mt=Pt;break t;case 3:Pt.flags=Pt.flags&-65537|128;case 0:if(Pt=jt.payload,q=typeof Pt=="function"?Pt.call(pe,mt,q):Pt,q==null)break t;mt=z({},mt,q);break t;case 2:Ha=!0}}q=T.callback,q!==null&&(t.flags|=64,et&&(t.flags|=8192),et=u.callbacks,et===null?u.callbacks=[q]:et.push(q))}else et={lane:q,tag:T.tag,payload:T.payload,callback:T.callback,next:null},it===null?(W=it=et,B=mt):it=it.next=et,x|=q;if(T=T.next,T===null){if(T=u.shared.pending,T===null)break;et=T,T=et.next,et.next=null,u.lastBaseUpdate=et,u.shared.pending=null}}while(!0);it===null&&(B=mt),u.baseState=B,u.firstBaseUpdate=W,u.lastBaseUpdate=it,f===null&&(u.shared.lanes=0),ja|=x,t.lanes=x,t.memoizedState=mt}}function mg(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function gg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)mg(a[t],n)}var Xa=Tt(null),ou=Tt(0);function vg(t,n){t=xa,_t(ou,t),_t(Xa,n),xa=t|n.baseLanes}function Df(){_t(ou,xa),_t(Xa,Xa.current)}function Uf(){xa=ou.current,Ut(Xa),Ut(ou)}var Rn=Tt(null),Pn=null;function ka(t){var n=t.alternate;_t(Cn,Cn.current&1),_t(Rn,t),Pn===null&&(n===null||Xa.current!==null||n.memoizedState!==null)&&(Pn=t)}function Nf(t){_t(Cn,Cn.current),_t(Rn,t),Pn===null&&(Pn=t)}function _g(t){t.tag===22?(_t(Cn,Cn.current),_t(Rn,t),Pn===null&&(Pn=t)):qa()}function qa(){_t(Cn,Cn.current),_t(Rn,Rn.current)}function ni(t){Ut(Rn),Pn===t&&(Pn=null),Ut(Cn)}var Cn=Tt(0);function Go(t,n){_t(Rn,Rn.current),_t(Cn,n)}function Lf(t){Ut(Cn),Ut(Rn),Pn===t&&(Pn=null)}function lu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ed(a)||nd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ma=0,de=null,He=null,un=null,uu=!1,gs=!1,Dr=!1,cu=0,Vo=0,vs=null,AS=0;function en(){throw Error(r(321))}function Of(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ei(t[a],n[a]))return!1;return!0}function Pf(t,n,a,s,u,f){return ma=f,de=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Rt.H=t===null||t.memoizedState===null?e0:n0,Dr=!1,f=a(s,u),Dr=!1,gs&&(f=yg(n,a,s,u)),xg(t),f}function xg(t){Rt.H=vu;var n=He!==null&&He.next!==null;if(ma=0,un=He=de=null,uu=!1,Vo=0,vs=null,n)throw Error(r(300));t===null||cn||(t=t.dependencies,t!==null&&tu(t)&&(cn=!0))}function yg(t,n,a,s){de=t;var u=0;do{if(gs&&(vs=null),Vo=0,gs=!1,25<=u)throw Error(r(301));if(u+=1,un=He=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Rt.H=OS,f=n(a,s)}while(gs);return f}function RS(){var t=Rt.H,n=t.useState()[0];return n=typeof n.then=="function"?Xo(n):n,t=t.useState()[0],(He!==null?He.memoizedState:null)!==t&&(de.flags|=1024),n}function zf(){var t=cu!==0;return cu=0,t}function Bf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function If(t){if(uu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}uu=!1}ma=0,un=He=de=null,gs=!1,Vo=cu=0,vs=null}function Fn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?de.memoizedState=un=t:un=un.next=t,un}function sn(){if(He===null){var t=de.alternate;t=t!==null?t.memoizedState:null}else t=He.next;var n=un===null?de.memoizedState:un.next;if(n!==null)un=n,He=t;else{if(t===null)throw de.alternate===null?Error(r(467)):Error(r(310));He=t,t={memoizedState:He.memoizedState,baseState:He.baseState,baseQueue:He.baseQueue,queue:He.queue,next:null},un===null?de.memoizedState=un=t:un=un.next=t}return un}function fu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Xo(t){var n=Vo;return Vo+=1,vs===null&&(vs=[]),t=cg(vs,t,n),n=de,(un===null?n.memoizedState:un.next)===null&&(n=n.alternate,Rt.H=n===null||n.memoizedState===null?e0:n0),t}function hu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Xo(t);if(t.$$typeof===j)return;if(t.$$typeof===ct)return An(t)}throw Error(r(438,String(t)))}function Ff(t){var n=null,a=de.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=de.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=fu(),de.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=fe;return n.index++,a}function ga(t,n){return typeof n=="function"?n(t):n}function du(t){var n=sn();return Hf(n,He,t)}function Hf(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=t.baseQueue,f=s.pending;if(f!==null){if(u!==null){var x=u.next;u.next=f.next,f.next=x}n.baseQueue=u=f,s.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var T=x=null,B=null,W=n,it=!1;do{var mt=W.lane&-536870913;if(mt!==W.lane?(be&mt)===mt:(ma&mt)===mt){var q=W.revertLane;if(q===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null}),mt===br&&(it=!0);else if((ma&q)===q){W=W.next,q===br&&(it=!0);continue}else mt={lane:0,revertLane:W.revertLane,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},B===null?(T=B=mt,x=f):B=B.next=mt,de.lanes|=q,ja|=q;mt=W.action,Dr&&a(f,mt),f=W.hasEagerState?W.eagerState:a(f,mt)}else q={lane:mt,revertLane:W.revertLane,gesture:W.gesture,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},B===null?(T=B=q,x=f):B=B.next=q,de.lanes|=mt,ja|=mt;W=W.next}while(W!==null&&W!==n);if(B===null?x=f:B.next=T,!ei(f,t.memoizedState)&&(cn=!0,it&&(a=ds,a!==null)))throw a;t.memoizedState=f,t.baseState=x,t.baseQueue=B,s.lastRenderedState=f}return u===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Gf(t){var n=sn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var x=u=u.next;do f=t(f,x.action),x=x.next;while(x!==u);ei(f,n.memoizedState)||(cn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,s]}function Sg(t,n,a){var s=de,u=sn(),f=_e;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var x=!ei((He||u).memoizedState,a);if(x&&(u.memoizedState=a,cn=!0),u=u.queue,kf(Tg.bind(null,s,u,t),[t]),t=u.getSnapshot!==n||x||un!==null&&(un.memoizedState.tag&1)!==0,_s(t?9:8,{destroy:void 0},Eg.bind(null,s,u,a,n),null),t){if(s.flags|=2048,Xe===null)throw Error(r(349));f||(ma&127)!==0||Mg(s,n,a)}return a}function Mg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=de.updateQueue,n===null?(n=fu(),de.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Eg(t,n,a,s){n.value=a,n.getSnapshot=s,bg(n)&&Ag(t)}function Tg(t,n,a){return a(function(){bg(n)&&Ag(t)})}function bg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ei(t,a)}catch{return!0}}function Ag(t){var n=xr(t,2);n!==null&&Qn(n,t,2)}function Vf(t){var n=Fn();if(typeof t=="function"){var a=t;if(t=a(),Dr){_n(!0);try{a()}finally{_n(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ga,lastRenderedState:t},n}function Rg(t,n,a,s){return t.baseState=a,Hf(t,He,typeof s=="function"?s:ga)}function CS(t,n,a,s,u){if(gu(t))throw Error(r(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};Rt.T!==null?a(!0):f.isTransition=!1,s(f),a=n.pending,a===null?(f.next=n.pending=f,Cg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Cg(t,n){var a=n.action,s=n.payload,u=t.state;if(n.isTransition){var f=Rt.T,x={};x.types=f!==null?f.types:null,Rt.T=x;try{var T=a(u,s),B=Rt.S;B!==null&&B(x,T),wg(t,n,T)}catch(W){Xf(t,n,W)}finally{f!==null&&x.types!==null&&(f.types=x.types),Rt.T=f}}else try{f=a(u,s),wg(t,n,f)}catch(W){Xf(t,n,W)}}function wg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){Dg(t,n,s)},function(s){return Xf(t,n,s)}):Dg(t,n,a)}function Dg(t,n,a){n.status="fulfilled",n.value=a,Ug(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Cg(t,a)))}function Xf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,Ug(n),n=n.next;while(n!==s)}t.action=null}function Ug(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Ng(t,n){return n}function Lg(t,n){if(_e){var a=Xe.formState;if(a!==null){t:{var s=de;if(_e){if(qe){e:{for(var u=qe,f=gi;u.nodeType!==8;){if(!f){u=null;break e}if(u=_i(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){qe=_i(u.nextSibling),s=u.data==="F!";break t}}Ba(s)}s=!1}s&&(n=a[0])}}return a=Fn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ng,lastRenderedState:n},a.queue=s,a=Jg.bind(null,de,s),s.dispatch=a,s=Vf(!1),f=jf.bind(null,de,!1,s.queue),s=Fn(),u={state:n,dispatch:null,action:t,pending:null},s.queue=u,a=CS.bind(null,de,u,f,a),u.dispatch=a,s.memoizedState=t,[n,a,!1]}function Og(t){var n=sn();return Pg(n,He,t)}function Pg(t,n,a){if(n=Hf(t,n,Ng)[0],t=du(ga)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Xo(n)}catch(x){throw x===ps?iu:x}else s=n;n=sn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(de.flags|=2048,_s(9,{destroy:void 0},wS.bind(null,u,a),null)),[s,f,t]}function wS(t,n){t.action=n}function zg(t){var n=sn(),a=He;if(a!==null)return Pg(n,a,t);sn(),n=n.memoizedState,a=sn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function _s(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=de.updateQueue,n===null&&(n=fu(),de.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function Bg(){return sn().memoizedState}function pu(t,n,a,s){var u=Fn();de.flags|=t,u.memoizedState=_s(1|n,{destroy:void 0},a,s===void 0?null:s)}function mu(t,n,a,s){var u=sn();s=s===void 0?null:s;var f=u.memoizedState.inst;He!==null&&s!==null&&Of(s,He.memoizedState.deps)?u.memoizedState=_s(n,f,a,s):(de.flags|=t,u.memoizedState=_s(1|n,f,a,s))}function Ig(t,n){pu(8390656,8,t,n)}function kf(t,n){mu(2048,8,t,n)}function DS(t){de.flags|=4;var n=de.updateQueue;if(n===null)n=fu(),de.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Fg(t){var n=sn().memoizedState;return DS({ref:n,nextImpl:t}),function(){if((Le&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Hg(t,n){return mu(4,2,t,n)}function Gg(t,n){return mu(4,4,t,n)}function Vg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Xg(t,n,a){a=a!=null?a.concat([t]):null,mu(4,4,Vg.bind(null,n,t),a)}function qf(){}function kg(t,n){var a=sn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Of(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function qg(t,n){var a=sn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Of(n,s[1]))return s[0];if(s=t(),Dr){_n(!0);try{t()}finally{_n(!1)}}return a.memoizedState=[s,n],s}function Yf(t,n,a){return a===void 0||(ma&1073741824)!==0&&(be&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=ev(),de.lanes|=t,ja|=t,a)}function Yg(t,n,a,s){return ei(a,n)?a:Xa.current!==null?(t=Yf(t,a,s),ei(t,n)||(cn=!0),t):(ma&106)===0||(ma&1073741824)!==0&&(be&261930)===0?(cn=!0,t.memoizedState=a):(t=ev(),de.lanes|=t,ja|=t,n)}function Wg(t,n,a,s,u){var f=ot.p;ot.p=f!==0&&8>f?f:8;var x=Rt.T,T={};T.types=x!==null?x.types:null,Rt.T=T,jf(t,!1,n,a);try{var B=u(),W=Rt.S;if(W!==null&&W(T,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var it=bS(B,s);ko(t,n,it,si(t))}else ko(t,n,s,si(t))}catch(mt){ko(t,n,{then:function(){},status:"rejected",reason:mt},si())}finally{ot.p=f,x!==null&&T.types!==null&&(x.types=T.types),Rt.T=x}}function US(){}function Wf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var u=Zg(t).queue;Wg(t,u,n,xt,a===null?US:function(){return jg(t),a(s)})}function Zg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:xt,baseState:xt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ga,lastRenderedState:xt},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ga,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function jg(t){var n=Zg(t);n.next===null&&(n=t.alternate.memoizedState),ko(t,n.next.queue,{},si())}function Zf(){return An(Bs)}function Qg(){return sn().memoizedState}function Kg(){return sn().memoizedState}function NS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=si();t=Ga(a);var s=Va(n,t,a);s!==null&&(Qn(s,n,a),Io(s,n,a)),n={cache:Mf()},t.payload=n;return}n=n.return}}function LS(t,n,a){var s=si();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},gu(t)?$g(n,a):(a=df(t,n,a,s),a!==null&&(Qn(a,t,s),t0(a,n,s)))}function Jg(t,n,a){var s=si();ko(t,n,a,s)}function ko(t,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(gu(t))$g(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,T=f(x,a);if(u.hasEagerState=!0,u.eagerState=T,ei(T,x))return Wl(t,n,u,0),Xe===null&&Yl(),!1}catch{}finally{}if(a=df(t,n,u,s),a!==null)return Qn(a,t,s),t0(a,n,s),!0}return!1}function jf(t,n,a,s){if(s={lane:2,revertLane:Fh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},gu(t)){if(n)throw Error(r(479))}else n=df(t,a,s,2),n!==null&&Qn(n,t,2)}function gu(t){var n=t.alternate;return t===de||n!==null&&n===de}function $g(t,n){gs=uu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function t0(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,C(t,a)}}var vu={readContext:An,use:hu,useCallback:en,useContext:en,useEffect:en,useImperativeHandle:en,useLayoutEffect:en,useInsertionEffect:en,useMemo:en,useReducer:en,useRef:en,useState:en,useDebugValue:en,useDeferredValue:en,useTransition:en,useSyncExternalStore:en,useId:en,useHostTransitionStatus:en,useFormState:en,useActionState:en,useOptimistic:en,useMemoCache:en,useCacheRefresh:en,useEffectEvent:en},e0={readContext:An,use:hu,useCallback:function(t,n){return Fn().memoizedState=[t,n===void 0?null:n],t},useContext:An,useEffect:Ig,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,pu(4194308,4,Vg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return pu(4194308,4,t,n)},useInsertionEffect:function(t,n){pu(4,2,t,n)},useMemo:function(t,n){var a=Fn();n=n===void 0?null:n;var s=t();if(Dr){_n(!0);try{t()}finally{_n(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Fn();if(a!==void 0){var u=a(n);if(Dr){_n(!0);try{a(n)}finally{_n(!1)}}}else u=n;return s.memoizedState=s.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},s.queue=t,t=t.dispatch=LS.bind(null,de,t),[s.memoizedState,t]},useRef:function(t){var n=Fn();return t={current:t},n.memoizedState=t},useState:function(t){t=Vf(t);var n=t.queue,a=Jg.bind(null,de,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:qf,useDeferredValue:function(t,n){var a=Fn();return Yf(a,t,n)},useTransition:function(){var t=Vf(!1);return t=Wg.bind(null,de,t.queue,!0,!1),Fn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=de,u=Fn();if(_e){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Xe===null)throw Error(r(349));(be&127)!==0||Mg(s,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,Ig(Tg.bind(null,s,f,t),[t]),s.flags|=2048,_s(9,{destroy:void 0},Eg.bind(null,s,f,a,n),null),a},useId:function(){var t=Fn(),n=Xe.identifierPrefix;if(_e){var a=Ii,s=Bi;a=(s&~(1<<32-Ln(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=cu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=AS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Zf,useFormState:Lg,useActionState:Lg,useOptimistic:function(t){var n=Fn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=jf.bind(null,de,!0,a),a.dispatch=n,[t,n]},useMemoCache:Ff,useCacheRefresh:function(){return Fn().memoizedState=NS.bind(null,de)},useEffectEvent:function(t){var n=Fn(),a={impl:t};return n.memoizedState=a,function(){if((Le&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},n0={readContext:An,use:hu,useCallback:kg,useContext:An,useEffect:kf,useImperativeHandle:Xg,useInsertionEffect:Hg,useLayoutEffect:Gg,useMemo:qg,useReducer:du,useRef:Bg,useState:function(){return du(ga)},useDebugValue:qf,useDeferredValue:function(t,n){var a=sn();return Yg(a,He.memoizedState,t,n)},useTransition:function(){var t=du(ga)[0],n=sn().memoizedState;return[typeof t=="boolean"?t:Xo(t),n]},useSyncExternalStore:Sg,useId:Qg,useHostTransitionStatus:Zf,useFormState:Og,useActionState:Og,useOptimistic:function(t,n){var a=sn();return Rg(a,He,t,n)},useMemoCache:Ff,useCacheRefresh:Kg,useEffectEvent:Fg},OS={readContext:An,use:hu,useCallback:kg,useContext:An,useEffect:kf,useImperativeHandle:Xg,useInsertionEffect:Hg,useLayoutEffect:Gg,useMemo:qg,useReducer:Gf,useRef:Bg,useState:function(){return Gf(ga)},useDebugValue:qf,useDeferredValue:function(t,n){var a=sn();return He===null?Yf(a,t,n):Yg(a,He.memoizedState,t,n)},useTransition:function(){var t=Gf(ga)[0],n=sn().memoizedState;return[typeof t=="boolean"?t:Xo(t),n]},useSyncExternalStore:Sg,useId:Qg,useHostTransitionStatus:Zf,useFormState:zg,useActionState:zg,useOptimistic:function(t,n){var a=sn();return He!==null?Rg(a,He,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Ff,useCacheRefresh:Kg,useEffectEvent:Fg};function Qf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:z({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Kf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=si(),u=Ga(s);u.payload=n,a!=null&&(u.callback=a),n=Va(t,u,s),n!==null&&(Qn(n,t,s),Io(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=si(),u=Ga(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Va(t,u,s),n!==null&&(Qn(n,t,s),Io(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=si(),s=Ga(a);s.tag=2,n!=null&&(s.callback=n),n=Va(t,s,a),n!==null&&(Qn(n,t,a),Io(n,t,a))}};function i0(t,n,a,s,u,f,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,f,x):n.prototype&&n.prototype.isPureReactComponent?!Do(a,s)||!Do(u,f):!0}function a0(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Kf.enqueueReplaceState(n,n.state,null)}function Ur(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=z({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function r0(t){ql(t)}function s0(t){console.error(t)}function o0(t){ql(t)}function _u(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function l0(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Jf(t,n,a){return a=Ga(a),a.tag=3,a.payload={element:null},a.callback=function(){_u(t,n)},a}function u0(t){return t=Ga(t),t.tag=3,t}function c0(t,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=s.value;t.payload=function(){return u(f)},t.callback=function(){l0(n,a,s)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){l0(n,a,s),typeof u!="function"&&(Qa===null?Qa=new Set([this]):Qa.add(this));var T=s.stack;this.componentDidCatch(s.value,{componentStack:T!==null?T:""})})}function PS(t,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Er(n,a,u,!0),a=Rn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Pn===null?Fu():a.alternate===null&&nn===0&&(nn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===au?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),zh(t,s,u)),!1;case 22:return a.flags|=65536,s===au?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),zh(t,s,u)),!1}throw Error(r(435,a.tag))}return zh(t,s,u),Fu(),!1}if(_e)return n=Rn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==_f&&(t=Error(r(422),{cause:s}),Lo(di(t,a)))):(s!==_f&&(n=Error(r(423),{cause:s}),Lo(di(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,s=di(s,a),u=Jf(t.stateNode,s,u),Cf(t,u),nn!==4&&(nn=2)),!1;var f=Error(r(520),{cause:s});if(f=di(f,a),Jo===null?Jo=[f]:Jo.push(f),nn!==4&&(nn=2),n===null)return!0;s=di(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=Jf(a.stateNode,s,t),Cf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Qa===null||!Qa.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=u0(u),c0(u,t,a,s),Cf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var $f=Error(r(461)),cn=!1;function pn(t,n,a,s){n.child=t===null?pg(n,null,a,s):wr(n,t.child,a,s)}function f0(t,n,a,s,u){a=a.render;var f=n.ref;if("ref"in s){var x={};for(var T in s)T!=="ref"&&(x[T]=s[T])}else x=s;return Tr(n),s=Pf(t,n,a,x,f,u),T=zf(),t!==null&&!cn?(Bf(t,n,u),va(t,n,u)):(_e&&T&&Kl(n),n.flags|=1,pn(t,n,s,u),n.child)}function h0(t,n,a,s,u){if(t===null){var f=a.type;return typeof f=="function"&&!pf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,d0(t,n,f,s,u)):(t=jl(a.type,null,s,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!oh(t,u)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:Do,a(x,s)&&t.ref===n.ref)return va(t,n,u)}return n.flags|=1,t=fa(f,s),t.ref=n.ref,t.return=n,n.child=t}function d0(t,n,a,s,u){if(t!==null){var f=t.memoizedProps;if(Do(f,s)&&t.ref===n.ref)if(cn=!1,n.pendingProps=s=f,oh(t,u))(t.flags&131072)!==0&&(cn=!0);else return n.lanes=t.lanes,va(t,n,u)}return th(t,n,a,s,u)}function p0(t,n,a,s){var u=s.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(s=n.child=t.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~f}else s=0,n.child=null;return m0(t,n,f,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&nu(n,f!==null?f.cachePool:null),f!==null?vg(n,f):Df(),_g(n);else return s=n.lanes=536870912,m0(t,n,f!==null?f.baseLanes|a:a,a,s)}else f!==null?(nu(n,f.cachePool),vg(n,f),qa(),n.memoizedState=null):(t!==null&&nu(n,null),Df(),qa());return pn(t,n,u,a),n.child}function qo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function m0(t,n,a,s,u){var f=Tf();return f=f===null?null:{parent:ln._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&nu(n,null),Df(),_g(n),t!==null&&Er(t,n,s,!0),n.childLanes=u,null}function xu(t,n){return n=yu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function g0(t,n,a){return wr(n,t.child,null,a),t=xu(n,n.pendingProps),t.flags|=2,ni(n),n.memoizedState=null,t}function zS(t,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(_e){if(s.mode==="hidden")return t=xu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},qo(null,t);if(Nf(n),(t=qe)?(t=Vv(t,gi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Bi,overflow:Ii}:null,retryLane:536870912,hydrationErrors:null},a=$m(t),a.return=n,n.child=a,yn=n,qe=null)):t=null,t===null)throw Ba(n);return n.lanes=536870912,null}return xu(n,s)}var f=t.memoizedState;if(f!==null){var x=f.dehydrated;if(Nf(n),u)if(n.flags&256)n.flags&=-257,n=g0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(cn||Er(t,n,a,!1),u=(a&t.childLanes)!==0,cn||u){if(Xa.current===null){if(s=Xe,s!==null&&(x=Z(s,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,xr(t,x),Qn(s,t,x),$f;Fu()}n=g0(t,n,a)}else t=f.treeContext,qe=_i(x.nextSibling),yn=n,_e=!0,za=null,gi=!1,t!==null&&ng(n,t),n=xu(n,s),n.flags|=134221824;return n}return t=fa(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function xs(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function th(t,n,a,s,u){return Tr(n),a=Pf(t,n,a,s,void 0,u),s=zf(),t!==null&&!cn?(Bf(t,n,u),va(t,n,u)):(_e&&s&&Kl(n),n.flags|=1,pn(t,n,a,u),n.child)}function v0(t,n,a,s,u,f){return Tr(n),n.updateQueue=null,a=yg(n,s,a,u),xg(t),s=zf(),t!==null&&!cn?(Bf(t,n,f),va(t,n,f)):(_e&&s&&Kl(n),n.flags|=1,pn(t,n,a,f),n.child)}function _0(t,n,a,s,u){if(Tr(n),n.stateNode===null){var f=us,x=a.contextType;typeof x=="object"&&x!==null&&(f=An(x)),f=new a(s,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Kf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=s,f.state=n.memoizedState,f.refs={},Af(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?An(x):us,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(Qf(n,a,x,s),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&Kf.enqueueReplaceState(f,f.state,null),Ho(n,s,f,u),Fo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){f=n.stateNode;var T=n.memoizedProps,B=Ur(a,T);f.props=B;var W=f.context,it=a.contextType;x=us,typeof it=="object"&&it!==null&&(x=An(it));var mt=a.getDerivedStateFromProps;it=typeof mt=="function"||typeof f.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,it||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(T||W!==x)&&a0(n,f,s,x),Ha=!1;var q=n.memoizedState;f.state=q,Ho(n,s,f,u),Fo(),W=n.memoizedState,T||q!==W||Ha?(typeof mt=="function"&&(Qf(n,a,mt,s),W=n.memoizedState),(B=Ha||i0(n,a,B,s,q,W,x))?(it||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=W),f.props=s,f.state=W,f.context=x,s=B):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,Rf(t,n),x=n.memoizedProps,it=Ur(a,x),f.props=it,mt=n.pendingProps,q=f.context,W=a.contextType,B=us,typeof W=="object"&&W!==null&&(B=An(W)),T=a.getDerivedStateFromProps,(W=typeof T=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==mt||q!==B)&&a0(n,f,s,B),Ha=!1,q=n.memoizedState,f.state=q,Ho(n,s,f,u),Fo();var et=n.memoizedState;x!==mt||q!==et||Ha||t!==null&&t.dependencies!==null&&tu(t.dependencies)?(typeof T=="function"&&(Qf(n,a,T,s),et=n.memoizedState),(it=Ha||i0(n,a,it,s,q,et,B)||t!==null&&t.dependencies!==null&&tu(t.dependencies))?(W||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,et,B),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,et,B)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=et),f.props=s,f.state=et,f.context=B,s=it):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),s=!1)}return f=s,xs(t,n),s=(n.flags&128)!==0,f||s?(f=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&s?(n.child=wr(n,t.child,null,u),n.child=wr(n,null,a,u)):pn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=va(t,n,u),t}function x0(t,n,a,s){return Sr(),n.flags|=256,pn(t,n,a,s),n.child}var eh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function nh(t){return{baseLanes:t,cachePool:lg()}}function ih(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ri),t}function y0(t,n,a){var s=n.pendingProps,u=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=t!==null&&t.memoizedState===null?!1:(Cn.current&2)!==0),x&&(u=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(_e){if(u?ka(n):qa(),(t=qe)?(t=Vv(t,gi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Bi,overflow:Ii}:null,retryLane:536870912,hydrationErrors:null},a=$m(t),a.return=n,n.child=a,yn=n,qe=null)):t=null,t===null)throw Ba(n);return nd(t)?n.lanes=32:n.lanes=536870912,null}return f=s.children,s=s.fallback,u?(qa(),u=n.mode,f=yu({mode:"hidden",children:f},u),s=yr(s,u,a,null),f.return=n,s.return=n,f.sibling=s,n.child=f,s=n.child,s.memoizedState=nh(a),s.childLanes=ih(t,x,a),n.memoizedState=eh,qo(null,s)):(ka(n),ah(n,f))}var T=t.memoizedState;if(T!==null){var B=T.dehydrated;if(B!==null)return BS(t,n,f,x,s,B,T,a)}return u?(qa(),u=s.fallback,f=n.mode,T=t.child,B=T.sibling,s=fa(T,{mode:"hidden",children:s.children}),s.subtreeFlags=T.subtreeFlags&1206910976,B!==null?u=fa(B,u):(u=yr(u,f,a,null),u.flags|=2),u.return=n,s.return=n,s.sibling=u,n.child=s,qo(null,s),s=n.child,u=t.child.memoizedState,u===null?u=nh(a):(f=u.cachePool,f!==null?(T=ln._currentValue,f=f.parent!==T?{parent:T,pool:T}:f):f=lg(),u={baseLanes:u.baseLanes|a,cachePool:f}),s.memoizedState=u,s.childLanes=ih(t,x,a),n.memoizedState=eh,qo(t.child,s)):(ka(n),a=t.child,t=a.sibling,a=fa(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function ah(t,n){return n=yu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function yu(t,n){return t=Yn(22,t,null,n),t.lanes=0,t}function Su(t,n,a){return wr(n,t.child,null,a),t=ah(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function BS(t,n,a,s,u,f,x,T){if(a)return n.flags&256?(ka(n),n.flags&=-257,Su(t,n,T)):n.memoizedState!==null?(qa(),n.child=t.child,n.flags|=128,null):(qa(),f=u.fallback,x=n.mode,u=yu({mode:"visible",children:u.children},x),f=yr(f,x,T,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,wr(n,t.child,null,T),u=n.child,u.memoizedState=nh(T),u.childLanes=ih(t,s,T),n.memoizedState=eh,qo(null,u));if(ka(n),nd(f)){if(s=f.nextSibling&&f.nextSibling.dataset,s)var B=s.dgst;return s=B,s!==""&&(u=Error(r(419)),u.stack="",u.digest=s,Lo({value:u,source:null,stack:null})),Su(t,n,T)}if(cn||Er(t,n,T,!1),s=(T&t.childLanes)!==0,cn||s){if(Xa.current!==null)return Su(t,n,T);if(s=Xe,s!==null&&(u=Z(s,T),u!==0&&u!==x.retryLane))throw x.retryLane=u,xr(t,u),Qn(s,t,u),$f;return ed(f)||Fu(),Su(t,n,T)}return ed(f)?(n.flags|=192,n.child=t.child,null):(t=x.treeContext,qe=_i(f.nextSibling),yn=n,_e=!0,za=null,gi=!1,t!==null&&ng(n,t),n=ah(n,u.children),n.flags|=134221824,n)}function S0(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),$l(t.return,n,a)}function M0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&lu(a)===null&&(n=t),t=t.sibling}return n}function Mu(t,n,a,s,u,f){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=s,x.tail=a,x.tailMode=u,x.treeForkCount=f)}function rh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function sh(t,n,a){var s=n.pendingProps,u=s.revealOrder,f=s.tail;s=s.children;var x=Cn.current;if(n.flags&128)return Go(n,x),null;var T=(x&2)!==0;if(T?(x=x&1|2,n.flags|=128):x&=1,Go(n,x),u==="backwards"&&t!==null?(rh(t),pn(t,n,s,a),rh(t)):pn(t,n,s,a),s=_e?No:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&S0(t,a,n);else if(t.tag===19)S0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=M0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,rh(n)),Mu(n,!0,u,null,f,s);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&lu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Mu(n,!0,a,null,f,s);break;case"together":Mu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=M0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Mu(n,!1,u,a,f,s)}return n.child}function E0(t,n,a){var s=n.pendingProps;return Ia(n,n.type,s.value),pn(t,n,s.children,a),n.child}function va(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ja|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Er(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=fa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=fa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function oh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&tu(t)))}function IS(t,n,a){switch(n.tag){case 3:nt(n,n.stateNode.containerInfo),Ia(n,ln,t.memoizedState.cache),Sr();break;case 27:case 5:Mt(n);break;case 4:nt(n,n.stateNode.containerInfo);break;case 10:Ia(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Nf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return ka(n),n.flags|=128,null;s=Er(t,n,a,!1);var u=n.child.childLanes;return s||(a&u)!==0?y0(t,n,a):(ka(n),t=va(t,n,a),t!==null?t.sibling:null)}ka(n);break;case 19:if(n.flags&128)return sh(t,n,a);if(u=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Er(t,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return sh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Go(n,Cn.current),s)break;return null;case 22:return n.lanes=0,p0(t,n,a,n.pendingProps);case 24:Ia(n,ln,t.memoizedState.cache)}return va(t,n,a)}function T0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)cn=!0;else{if(!oh(t,a)&&(n.flags&128)===0)return cn=!1,IS(t,n,a);cn=(t.flags&131072)!==0}else cn=!1,_e&&(n.flags&1048576)!==0&&eg(n,No,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Rr(n.elementType),n.type=t,typeof t=="function")pf(t)?(s=Ur(t,s),n.tag=1,n=_0(null,n,t,s,a)):(n.tag=0,n=th(null,n,t,s,a));else{if(t!=null){var u=t.$$typeof;if(u===X){n.tag=11,n=f0(null,n,t,s,a);break t}else if(u===St){n.tag=14,n=h0(null,n,t,s,a);break t}else if(u===ct){n.tag=10,n.type=t,n=E0(null,n,a);break t}}throw n=Yt(t)||t,Error(r(306,n,""))}}return n;case 0:return th(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=Ur(s,n.pendingProps),_0(t,n,s,u,a);case 3:t:{if(nt(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var f=n.memoizedState;u=f.element,Rf(t,n),Ho(n,s,null,a);var x=n.memoizedState;if(s=x.cache,Ia(n,ln,s),s!==f.cache&&Sf(n,[ln],a,!0),Fo(),s=x.element,f.isDehydrated)if(f={element:s,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=x0(t,n,s,a);break t}else if(s!==u){u=di(Error(r(424)),n),Lo(u),n=x0(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(qe=_i(t.firstChild),yn=n,_e=!0,za=null,gi=!0,a=pg(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Sr(),s===u){n=va(t,n,a);break t}pn(t,n,s,a)}n=n.child}return n;case 26:return xs(t,n),t===null?(a=jv(n.type,null,n.pendingProps,null))?n.memoizedState=a:_e||(n.stateNode=Cv(n.type,n.pendingProps,N.current,n)):n.memoizedState=jv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Mt(n),t===null&&_e&&(s=n.stateNode=qv(n.type,n.pendingProps,N.current),yn=n,gi=!0,u=qe,$a(n.type)?(id=u,qe=_i(s.firstChild)):qe=u),pn(t,n,n.pendingProps.children,a),xs(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&_e&&((u=s=qe)&&(s=NM(s,n.type,n.pendingProps,gi),s!==null?(n.stateNode=s,yn=n,qe=_i(s.firstChild),gi=!1,u=!0):u=!1),u||Ba(n)),Mt(n),u=n.type,f=n.pendingProps,x=t!==null?t.memoizedProps:null,s=f.children,Zh(u,f)?s=null:x!==null&&Zh(u,x)&&(n.flags|=32),n.memoizedState!==null&&(u=Pf(t,n,RS,null,null,a),Bs._currentValue=u),xs(t,n),pn(t,n,s,a),n.child;case 6:return t===null&&_e&&((t=a=qe)&&(a=LM(a,n.pendingProps,gi),a!==null?(n.stateNode=a,yn=n,qe=null,t=!0):t=!1),t||Ba(n)),null;case 13:return y0(t,n,a);case 4:return nt(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=wr(n,null,s,a):pn(t,n,s,a),n.child;case 11:return f0(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,xs(t,n),pn(t,n,s,a),n.child;case 8:return pn(t,n,n.pendingProps.children,a),n.child;case 12:return pn(t,n,n.pendingProps.children,a),n.child;case 10:return E0(t,n,a);case 9:return u=n.type._context,s=n.pendingProps.children,Tr(n),u=An(u),s=s(u),n.flags|=1,pn(t,n,s,a),n.child;case 14:return h0(t,n,n.type,n.pendingProps,a);case 15:return d0(t,n,n.type,n.pendingProps,a);case 19:return sh(t,n,a);case 31:return zS(t,n,a);case 22:return p0(t,n,a,n.pendingProps);case 24:return Tr(n),s=An(ln),t===null?(u=Tf(),u===null&&(u=Xe,f=Mf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:s,cache:u},Af(n),Ia(n,ln,u)):((t.lanes&a)!==0&&(Rf(t,n),Ho(n,null,null,a),Fo()),u=t.memoizedState,f=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ia(n,ln,s)):(s=f.cache,Ia(n,ln,s),s!==u.cache&&Sf(n,[ln],a,!0))),pn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:_e&&Kl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:xs(t,n),pn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function _a(t){t.flags|=4}function lh(t,n,a,s,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?$v(n,s):$v(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(rv())t.flags|=8192;else throw Cr=au,bf}else t.flags&=-16777217}function b0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!t_(n))if(rv())t.flags|=8192;else throw Cr=au,bf}function Eu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ol():536870912,t.lanes|=n,Ts|=n)}function Yo(t,n){if(!_e)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Ye(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&1206910976,s|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function FS(t,n,a){var s=n.pendingProps;switch(vf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ye(n),null;case 1:return Ye(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),pa(ln),pt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(hs(n)?_a(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,xf())),Ye(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(_a(n),f!==null?(Ye(n),b0(n,f)):(Ye(n),lh(n,u,null,s,a))):f?f!==t.memoizedState?(_a(n),Ye(n),b0(n,f)):(Ye(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&_a(n),Ye(n),lh(n,u,t,s,a)),null;case 27:if(gt(n),a=N.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&_a(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ye(n),n.subtreeFlags&=-33554433,null}t=Kt.current,hs(n)?ig(n):(t=qv(u,s,a),n.stateNode=t,_a(n))}return Ye(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&_a(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ye(n),n.subtreeFlags&=-33554433,null}if(f=Kt.current,hs(n))ig(n);else{var x=il(N.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof s.is=="string"?x.createElement("select",{is:s.is}):x.createElement("select"),s.multiple?f.multiple=!0:s.size&&(f.size=s.size);break;default:f=typeof s.is=="string"?x.createElement(u,{is:s.is}):x.createElement(u)}}f[Nt]=n,f[zt]=s;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(Dn(f,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&_a(n)}}return Ye(n),n.subtreeFlags&=-33554433,lh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&_a(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=N.current,hs(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,u=yn,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}t[Nt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||Tv(t.nodeValue,a)),t||Ba(n,!0)}else t=il(t).createTextNode(s),t[Nt]=n,n.stateNode=t}return Ye(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=hs(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Nt]=n}else Sr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ye(n),t=!1}else a=xf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ni(n),n):(ni(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Ye(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=hs(n),s!==null&&s.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[Nt]=n}else Sr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ye(n),u=!1}else u=xf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ni(n),n):(ni(n),null)}return ni(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),f=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(f=s.memoizedState.cachePool.pool),f!==u&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Eu(n,n.updateQueue),Ye(n),null);case 4:return pt(),t===null&&Xh(n.stateNode.containerInfo),n.flags|=67108864,Ye(n),null;case 10:return pa(n.type),Ye(n),null;case 19:if(Lf(n),s=n.memoizedState,s===null)return Ye(n),null;if(u=(n.flags&128)!==0,f=s.rendering,f===null)if(u)Yo(s,!1);else{if(nn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=lu(t),f!==null){for(n.flags|=128,Yo(s,!1),t=f.updateQueue,n.updateQueue=t,Eu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Jm(a,t),a=a.sibling;return Go(n,Cn.current&1|2),_e&&ha(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&k()>Pu&&(n.flags|=128,u=!0,Yo(s,!1),n.lanes=4194304)}else{if(!u)if(t=lu(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Eu(n,t),Yo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!f.alternate&&!_e)return Ye(n),null}else 2*k()-s.renderingStartTime>Pu&&a!==536870912&&(n.flags|=128,u=!0,Yo(s,!1),n.lanes=4194304);s.isBackwards?(f.sibling=n.child,n.child=f):(t=s.last,t!==null?t.sibling=f:n.child=f,s.last=f)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=k(),t.sibling=null,f=Cn.current,f=u?f&1|2:f&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||_e?Go(n,f):(a=f,_t(Rn,n),_t(Cn,a),Pn===null&&(Pn=n)),_e&&ha(n,s.treeForkCount),t}return Ye(n),null;case 22:case 23:return ni(n),Uf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Ye(n),n.subtreeFlags&6&&(n.flags|=8192)):Ye(n),a=n.updateQueue,a!==null&&Eu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Ut(Ar),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),pa(ln),Ye(n),null;case 25:return null;case 30:return n.flags|=33554432,Ye(n),null}throw Error(r(156,n.tag))}function HS(t,n){switch(vf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return pa(ln),pt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(ni(n),n.alternate===null)throw Error(r(340));Sr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ni(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Sr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Lf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return pt(),null;case 10:return pa(n.type),null;case 22:case 23:return ni(n),Uf(),t!==null&&Ut(Ar),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return pa(ln),null;case 25:return null;default:return null}}function A0(t,n){switch(vf(n),n.tag){case 3:pa(ln),pt();break;case 26:case 27:case 5:gt(n);break;case 4:pt();break;case 31:n.memoizedState!==null&&ni(n);break;case 13:ni(n);break;case 19:Lf(n);break;case 10:pa(n.type);break;case 22:case 23:ni(n),Uf(),t!==null&&Ut(Ar);break;case 24:pa(ln)}}function Wo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&t)===t){s=void 0;var f=a.create,x=a.inst;s=f(),x.destroy=s}a=a.next}while(a!==u)}}catch(T){ze(n,n.return,T)}}function Ya(t,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var f=u.next;s=f;do{if((s.tag&t)===t){var x=s.inst,T=x.destroy;if(T!==void 0){x.destroy=void 0,u=n;var B=a,W=T;try{W()}catch(it){ze(u,B,it)}}}s=s.next}while(s!==f)}}catch(it){ze(n,n.return,it)}}function R0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{gg(n,a)}catch(s){ze(t,t.return,s)}}}function C0(t,n,a){a.props=Ur(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){ze(t,n,s)}}function Fi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var u=t.stateNode,f=ua(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=Pv(f)),s=u.ref;break;case 7:if(t.stateNode===null){var x=new oi(t);m(t.child,!1,DM,x,void 0,void 0),t.stateNode=x}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(T){ze(t,n,T)}}function wn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){ze(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){ze(t,n,u)}else a.current=null}function Tu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Gv(t.stateNode,n[a])}function w0(t){for(var n=t.return;n!==null&&(ch(n)&&Gv(t.stateNode,n.stateNode),!uh(n));)n=n.return}function Zo(t){for(var n=t.return;n!==null&&(ch(n)&&UM(t.stateNode,n.stateNode),!uh(n));)n=n.return}function uh(t){return t.tag===5||t.tag===3||t.tag===27}function ch(t){return t&&t.tag===7&&t.stateNode!==null}function fh(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){ze(t,t.return,u)}}function hh(t,n,a){try{var s=t.stateNode;hM(s,t.type,a,n),s[zt]=n}catch(u){ze(t,t.return,u)}}function D0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&$a(t.type)||t.tag===4}function dh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||D0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&$a(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ph(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=zi)),Tu(t,s),Ne=!0;else if(u!==4&&(u===27&&(Tu(t,s),s=null,$a(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(ph(t,n,a,s),t=t.sibling;t!==null;)ph(t,n,a,s),t=t.sibling}function bu(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Tu(t,s),Ne=!0;else if(u!==4&&(u===27&&(Tu(t,s),s=null,$a(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(bu(t,n,a,s),t=t.sibling;t!==null;)bu(t,n,a,s),t=t.sibling}function U0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Dn(n,s,a),n[Nt]=t,n[zt]=a}catch(f){ze(t,t.return,f)}}var Au=!1,ii=null;function N0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Au=!0)}var Hi=null;function L0(){var t=Hi;return Hi=null,t}var Wn=0;function ys(t,n,a,s,u){return Wn=0,O0(t.child,n,a,s,u)}function O0(t,n,a,s,u){for(var f=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(s!==null){var T=Kh(x);s.push(T),T.view&&(f=!0)}else f||Kh(x).view&&(f=!0);Au=!0,Lv(x,Wn===0?n:n+"_"+Wn,a),Wn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||O0(t.child,n,a,s,u)&&(f=!0));t=t.sibling}return f}function Gi(t,n){for(;t!==null;)t.tag===5?Ov(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Gi(t.child,n)),t=t.sibling}function Ru(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ru(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=ca(n.default,n.share),n!=="none"&&(ys(t,a,n,null,!1)||Gi(t.child,!1))}t=t.sibling}}function mh(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,u=ua(s,a),f=ca(s.default,a.paired?s.share:s.enter);f!=="none"?ys(t,u,f,null,!1)?(Ru(t),a.paired||n||Cs(t,s.onEnter)):Gi(t.child,!1):Ru(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)mh(t,n),t=t.sibling;else Ru(t)}function gh(t){if(ii!==null&&ii.size!==0){var n=ii;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var u=n.get(s);if(u!==void 0){var f=ca(a.default,a.share);if(f!=="none"&&(ys(t,s,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Cs(t,a.onShare)):Gi(t.child,!1)),n.delete(s),n.size===0)break}}}gh(t)}t=t.sibling}}}function vh(t){if(t.tag===30){var n=t.memoizedProps,a=ua(n,t.stateNode),s=ii!==null?ii.get(a):void 0,u=ca(n.default,s!==void 0?n.share:n.exit);u!=="none"&&(ys(t,a,u,null,!1)?s!==void 0?(u=t.stateNode,s.paired=u,u.paired=s,ii.delete(a),Cs(t,n.onShare)):Cs(t,n.onExit):Gi(t.child,!1)),ii!==null&&gh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)vh(t),t=t.sibling;else ii!==null&&gh(t)}function P0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ua(n,t.stateNode);n=ca(n.default,n.update),t.flags&=-5,n!=="none"&&ys(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&P0(t);t=t.sibling}}function _h(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Gi(t.child,!1))}_h(t)}t=t.sibling}}function Cu(t){if(t.tag===30)t.stateNode.paired=null,Gi(t.child,!1),_h(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Cu(t),t=t.sibling;else _h(t)}function z0(t){for(t=t.child;t!==null;)t.tag===30?Gi(t.child,!1):(t.subtreeFlags&33554432)!==0&&z0(t),t=t.sibling}function xh(t,n,a,s,u,f,x){for(var T=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(f!==null&&Wn<f.length){var W=f[Wn],it=Kh(B);(W.view||it.view)&&(T=!0);var mt;if(mt=(t.flags&4)===0)if(it.clip)mt=!0;else{mt=W.rect;var q=it.rect;mt=mt.y!==q.y||mt.x!==q.x||mt.height!==q.height||mt.width!==q.width}mt&&(t.flags|=4),it.abs?it=!W.abs:(W=W.rect,it=it.rect,it=W.height!==it.height||W.width!==it.width),it&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Lv(B,Wn===0?a:a+"_"+Wn,u),T&&(t.flags&4)!==0||(Hi===null&&(Hi=[]),Hi.push(B,Wn===0?s:s+"_"+Wn,n.memoizedProps)),Wn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?t.flags|=n.flags&32:xh(t,n.child,a,s,u,f,x)&&(T=!0));n=n.sibling}return T}function B0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,u=ua(a,s),f=ca(a.default,a.update),x;x=t.memoizedState,t.memoizedState=null,s=t;var T=t.child;Wn=0,u=xh(s,T,u,u,f,x,!1),(t.flags&4)!==0&&u&&Cs(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&B0(t);t=t.sibling}}var Sn=!1,Oe=!1,Vi=!1,yh=!1,I0=typeof WeakSet=="function"?WeakSet:Set,Mn=null,Xi=!1,jo=!1,wu=!1,Sh=!1;function GS(t,n,a){if(t=t.containerInfo,Yh=Is,t=Vm(t),of(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var u=s.getSelection&&s.getSelection();if(u&&u.rangeCount!==0){s=u.anchorNode;var f=u.anchorOffset,x=u.focusNode;u=u.focusOffset;try{s.nodeType,x.nodeType}catch{s=null;break t}var T=0,B=-1,W=-1,it=0,mt=0,q=t,et=null;e:for(;;){for(var Pt;q!==s||f!==0&&q.nodeType!==3||(B=T+f),q!==x||u!==0&&q.nodeType!==3||(W=T+u),q.nodeType===3&&(T+=q.nodeValue.length),(Pt=q.firstChild)!==null;)et=q,q=Pt;for(;;){if(q===t)break e;if(et===s&&++it===f&&(B=T),et===x&&++mt===u&&(W=T),(Pt=q.nextSibling)!==null)break;q=et,et=q.parentNode}q=Pt}s=B===-1||W===-1?null:{start:B,end:W}}else s=null}s=s||{start:0,end:0}}else s=null;for(Wh={focusedElem:t,selectionRange:s},Is=!1,a=(a&335544064)===a,Mn=n,n=a?9270:1024;Mn!==null;){if(t=Mn,a&&(s=t.deletions,s!==null))for(f=0;f<s.length;f++)a&&vh(s[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&N0(t),Du(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&vh(s),Du(a);continue}else if(s!==null&&s.memoizedState!==null){a&&N0(t),Du(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Mn=s):(a&&P0(t),Du(a))}}ii=null}function Du(t){for(;Mn!==null;){var n=Mn,a=t,s=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&s!==null){a=void 0,u=s.memoizedProps,s=s.memoizedState;var f=n.stateNode;try{var x=Ur(n.type,u);a=f.getSnapshotBeforeUpdate(x,s),f.__reactInternalSnapshotBeforeUpdate=a}catch(T){ze(n,n.return,T)}}break;case 3:if((u&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)td(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":td(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=ua(s.memoizedProps,s.stateNode),u=n.memoizedProps,u=ca(u.default,u.update),u!=="none"&&ys(s,a,u,s.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Mn=s;break}Mn=n.return}}function F0(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:ki(t,a),s&4&&Wo(5,a);break;case 1:if(ki(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){ze(a,a.return,x)}else{var u=Ur(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){ze(a,a.return,x)}}s&64&&R0(a),s&512&&Fi(a,a.return);break;case 3:if(ki(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{gg(t,n)}catch(x){ze(a,a.return,x)}}break;case 27:n===null&&s&4&&U0(a);case 26:case 5:ki(t,a),n===null&&s&4&&fh(a),s&512&&Fi(a,a.return);break;case 12:ki(t,a);break;case 31:ki(t,a),s&4&&X0(t,a);break;case 13:ki(t,a),s&4&&k0(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=$S.bind(null,a),OM(t,a))));break;case 22:if(s=a.memoizedState!==null||Sn,!s){var f=n!==null&&n.memoizedState!==null||Oe;n=Sn,u=Oe,Sn=s,(Oe=f)&&!u?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Ai(t,a,s)):ki(t,a),Sn=n,Oe=u}break;case 30:ki(t,a),s&512&&Fi(a,a.return);break;case 7:s&512&&Fi(a,a.return);default:ki(t,a)}}function Mh(t,n){for(t=t.child;t!==null;)H0(t,n),t=t.sibling}function H0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,x=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(B){ze(t,t.return,B)}Eh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ne=!0}catch(B){ze(t,t.return,B)}break;case 18:try{var T=t.stateNode;n?Nv(T,!0):Nv(t.stateNode,!1)}catch(B){ze(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&Mh(t,n);break;default:Mh(t,n)}}function Eh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:H0(a,s);break t;case 22:a.memoizedState===null&&Eh(a,s);break t;default:Eh(a,s)}}t=t.sibling}}function G0(t){var n=t.alternate;n!==null&&(t.alternate=null,G0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Se(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Ke=null,Zn=!1;function Ti(t,n,a){for(a=a.child;a!==null;)V0(t,n,a),a=a.sibling}function V0(t,n,a){if(We&&typeof We.onCommitFiberUnmount=="function")try{We.onCommitFiberUnmount(Re,a)}catch{}switch(a.tag){case 26:Oe||wn(a,n),Ti(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Oe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Oe||wn(a,n),Zo(a);var s=Ke,u=Zn;$a(a.type)&&(Ke=a.stateNode,Zn=!1),Ti(t,n,a),Yv(a.stateNode,a.type,a.memoizedProps),Ke=s,Zn=u;break;case 5:Oe||wn(a,n),Zo(a);case 6:if(a.tag===6&&Zo(a),s=Ke,u=Zn,Ke=null,Ti(t,n,a),Ke=s,Zn=u,Ke!==null)if(Zn)try{(Ke.nodeType===9?Ke.body:Ke.nodeName==="HTML"?Ke.ownerDocument.body:Ke).removeChild(a.stateNode),Ne=!0}catch(f){ze(a,n,f)}else try{Ke.removeChild(a.stateNode),Ne=!0}catch(f){ze(a,n,f)}break;case 18:Ke!==null&&(Zn?(t=Ke,Uv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Fs(t)):Uv(Ke,a.stateNode));break;case 4:s=Ke,u=Zn,Ke=a.stateNode.containerInfo,Zn=!0,Ti(t,n,a),Ke=s,Zn=u;break;case 0:case 11:case 14:case 15:Ya(2,a,n),Oe||Ya(4,a,n),Ti(t,n,a);break;case 1:Oe||(wn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&C0(a,n,s)),Ti(t,n,a);break;case 21:Ti(t,n,a);break;case 22:Oe=(s=Oe)||a.memoizedState!==null,Ti(t,n,a),Oe=s;break;case 30:wn(a,n),Ti(t,n,a);break;case 7:Oe||wn(a,n),Ti(t,n,a);break;default:Ti(t,n,a)}}function X0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Fs(t)}catch(a){ze(n,n.return,a)}}}function k0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Fs(t)}catch(a){ze(n,n.return,a)}}function VS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new I0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new I0),n;default:throw Error(r(435,t.tag))}}function Uu(t,n){var a=VS(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=tM.bind(null,t,s);s.then(u,u)}})}function Hn(t,n,a){var s=n.deletions;if(s!==null)for(var u=0;u<s.length;u++){var f=s[u],x=t,T=n,B=T;t:for(;B!==null;){switch(B.tag){case 27:if($a(B.type)){Ke=B.stateNode,Zn=!1;break t}break;case 5:Ke=B.stateNode,Zn=!1;break t;case 3:case 4:Ke=B.stateNode.containerInfo,Zn=!0;break t}B=B.return}if(Ke===null)throw Error(r(160));V0(x,T,f),Ke=null,Zn=!1,x=f.alternate,x!==null&&(x.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)q0(n,t,a),n=n.sibling}var bi=null;function q0(t,n,a){var s=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var f=0;f<s.length;f++){var x=s[f];x.ref.impl=x.nextImpl}Hn(n,t,a),Gn(t),u&4&&(Ya(3,t,t.return),Wo(3,t),Ya(5,t,t.return));break;case 1:Hn(n,t,a),Gn(t),u&512&&(Oe||s===null||wn(s,s.return)),u&64&&Sn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=bi,Hn(n,t,a),Gn(t),u&512&&(Oe||s===null||wn(s,s.return)),u&4)if(u=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(Sn)t.stateNode=Cv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":s=u.getElementsByTagName("title")[0],(!s||s[ke]||s[Nt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=u.createElement(n),u.head.insertBefore(s,u.querySelector("head > title"))),Dn(s,n,a),s[Nt]=t,Ze(s),n=s;break t;case"link":if(f=Jv("link","href",u).get(n+(a.href||""))){for(x=0;x<f.length;x++)if(s=f[x],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(x,1);break e}}s=u.createElement(n),Dn(s,n,a),u.head.appendChild(s);break;case"meta":if(f=Jv("meta","content",u).get(n+(a.content||""))){for(x=0;x<f.length;x++)if(s=f[x],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(x,1);break e}}s=u.createElement(n),Dn(s,n,a),u.head.appendChild(s);break;default:throw Error(r(468,n))}s[Nt]=t,Ze(s),n=s}t.stateNode=n}else Sn||od(f,t.type,t.stateNode);else t.stateNode=Kv(f,a,t.memoizedProps);else u!==a?(u===null?(n=s.stateNode,n===null||Oe||n.parentNode.removeChild(n)):u.count--,a===null?Sn||od(f,t.type,t.stateNode):Kv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&hh(t,t.memoizedProps,s.memoizedProps);break;case 27:Hn(n,t,a),Gn(t),u&512&&(Oe||s===null||wn(s,s.return)),s!==null&&u&4&&hh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(f=Vi,Vi=!1,Hn(n,t,a),Vi=f,Gn(t),u&512&&(Oe||s===null||wn(s,s.return)),t.flags&32){n=t.stateNode;try{ns(n,""),Ne=!0}catch(it){ze(t,t.return,it)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,hh(t,n,s!==null?s.memoizedProps:n)),u&1024&&(yh=!0);break;case 6:if(Hn(n,t,a),Gn(t),u&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ne=!0}catch(it){ze(t,t.return,it)}}break;case 3:if(Ne=!1,Yu=null,f=bi,bi=al(n.containerInfo),Hn(n,t,a),bi=f,Gn(t),u&4&&s!==null&&s.memoizedState.isDehydrated)try{Fs(n.containerInfo)}catch(it){ze(t,t.return,it)}yh&&(yh=!1,Y0(t)),Ne=!1;break;case 4:u=Vi,Vi=Sn,s=hm(),f=bi,bi=al(t.stateNode.containerInfo),Hn(n,t,a),Gn(t),bi=f,Ne&&jo&&(wu=!0),Ne=s,Vi=u;break;case 12:Hn(n,t,a),Gn(t);break;case 31:Hn(n,t,a),Gn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Uu(t,n)));break;case 13:Hn(n,t,a),Gn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Ou=k()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Uu(t,n)));break;case 22:f=t.memoizedState!==null,x=s!==null&&s.memoizedState!==null;var T=Sn,B=Oe,W=Vi;Sn=T||f,Vi=W||f,Oe=B||x,Hn(n,t,a),Oe=B,Vi=W,Sn=T,Gn(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||s===null||x||Sn||Oe||(n=x||Oe,a=Sn,s=Oe,Sn=f||Sn,Oe=n,Wa(t,2),Sn=a,Oe=s),!f&&Vi||Mh(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Uu(t,a))));break;case 19:Hn(n,t,a),Gn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Uu(t,n)));break;case 30:u&512&&(Oe||s===null||wn(s,s.return)),u=hm(),f=jo,x=(a&335544064)===a,T=t.memoizedProps,jo=x&&ca(T.default,T.update)!=="none",Hn(n,t,a),Gn(t),x&&s!==null&&Ne&&(t.flags|=4),jo=f,Ne=u;break;case 21:break;case 7:u&512&&(Oe||s===null||wn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Hn(n,t,a),Gn(t)}}function Gn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(D0(s)){a=s;break}s=s.return}s=null;for(var u=t.return;u!==null;){if(ch(u)){var f=u.stateNode;s===null?s=[f]:s.push(f)}if(uh(u))break;u=u.return}var x=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var T=a.stateNode,B=dh(t);bu(t,B,T,x);break;case 5:var W=a.stateNode;a.flags&32&&(ns(W,""),a.flags&=-33);var it=dh(t);bu(t,it,W,x);break;case 3:case 4:var mt=a.stateNode.containerInfo,q=dh(t);ph(t,q,mt,x);break;default:throw Error(r(161))}}catch(et){ze(t,t.return,et)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Y0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Y0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Is=!0,n.reset(),Is=!1),t=t.sibling}}function Ss(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)W0(n,t),n=n.sibling;else B0(n)}function W0(t,n){var a=t.alternate;if(a===null)mh(t,!1);else switch(t.tag){case 3:if(Sh=Xi=!1,L0(),Ss(n,t),!Xi&&!wu){if(t=Hi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var u=t[s+1];Ov(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Sh=!0}Hi=null;break;case 5:Ss(n,t);break;case 4:s=Xi,Xi=!1,Ss(n,t),Xi&&(wu=!0),Xi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?mh(t,!1):Ss(n,t));break;case 30:s=Xi,u=L0(),Xi=!1,Ss(n,t),Xi&&(t.flags|=4);var f=t.memoizedProps,x=t.stateNode;n=ua(f,x),x=ua(a.memoizedProps,x);var T=ca(f.default,f.update);T==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Wn=0,n=xh(t,a,n,x,T,f,!0),Wn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Cs(t,t.memoizedProps.onUpdate),Hi=u):u!==null&&(u.push.apply(u,Hi),Hi=u),Xi=(t.flags&32)!==0?!0:s;break;default:Ss(n,t)}}function ki(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)F0(t,n.alternate,n),n=n.sibling}function Wa(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Ya(4,a,a.return),Wa(a,s);break;case 1:wn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&C0(a,a.return,u),Wa(a,s);break;case 27:(s&2)!==0&&Yv(a.stateNode,a.type,a.memoizedProps);case 5:wn(a,a.return),a.tag!==5&&a.tag!==27||Zo(a),Wa(a,s);break;case 6:Zo(a);break;case 26:wn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Oe||u.parentNode.removeChild(u),Wa(a,s);break;case 22:a.memoizedState===null&&Wa(a,s);break;case 30:wn(a,a.return),Wa(a,s);break;case 7:wn(a,a.return);default:Wa(a,s)}t=t.sibling}}function Ai(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,u=t,f=n,x=f.flags,T=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Ai(u,f,a),Wo(4,f);break;case 1:if(Ai(u,f,a),s=f,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(it){ze(s,s.return,it)}if(s=f,u=s.updateQueue,u!==null){var B=s.stateNode;try{var W=u.shared.hiddenCallbacks;if(W!==null)for(u.shared.hiddenCallbacks=null,u=0;u<W.length;u++)mg(W[u],B)}catch(it){ze(s,s.return,it)}}T&&x&64&&R0(f),Fi(f,f.return);break;case 27:(a&2)!==0&&U0(f);case 5:f.tag!==5&&f.tag!==27||w0(f),Ai(u,f,a),T&&s===null&&x&4&&fh(f),Fi(f,f.return);break;case 6:w0(f);break;case 26:B=f.stateNode,f.memoizedState!==null||B===null||Sn||od(al(B.ownerDocument),f.type,B),Ai(u,f,a),T&&s===null&&x&4&&fh(f),Fi(f,f.return);break;case 12:Ai(u,f,a);break;case 31:Ai(u,f,a),T&&x&4&&X0(u,f);break;case 13:Ai(u,f,a),T&&x&4&&k0(u,f);break;case 22:f.memoizedState===null&&Ai(u,f,a),Fi(f,f.return);break;case 30:Ai(u,f,a),Fi(f,f.return);break;case 7:Fi(f,f.return);default:Ai(u,f,a)}n=n.sibling}}function Th(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Oo(a))}function bh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Oo(t))}function vi(t,n,a,s){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)Z0(t,n,a,s),n=n.sibling;else u&&z0(n)}function Z0(t,n,a,s){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Cu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:vi(t,n,a,s),f&2048&&Wo(9,n);break;case 1:vi(t,n,a,s);break;case 3:vi(t,n,a,s),u&&Sh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Oo(f)));break;case 12:if(f&2048){vi(t,n,a,s),f=n.stateNode;try{var x=n.memoizedProps,T=x.id,B=x.onPostCommit;typeof B=="function"&&B(T,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(W){ze(n,n.return,W)}}else vi(t,n,a,s);break;case 31:vi(t,n,a,s);break;case 13:vi(t,n,a,s);break;case 23:break;case 22:x=n.stateNode,T=n.alternate,n.memoizedState!==null?(u&&T!==null&&T.memoizedState===null&&Cu(T),x._visibility&2?vi(t,n,a,s):Qo(t,n)):(u&&T!==null&&T.memoizedState!==null&&Cu(n),x._visibility&2?vi(t,n,a,s):(x._visibility|=2,Ms(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Th(T,n);break;case 24:vi(t,n,a,s),f&2048&&bh(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(Gi(f.child,!0),Gi(n.child,!0))),vi(t,n,a,s);break;default:vi(t,n,a,s)}}function Ms(t,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,x=n,T=a,B=s,W=x.flags;switch(x.tag){case 0:case 11:case 15:Ms(f,x,T,B,u),Wo(8,x);break;case 23:break;case 22:var it=x.stateNode;x.memoizedState!==null?it._visibility&2?Ms(f,x,T,B,u):Qo(f,x):(it._visibility|=2,Ms(f,x,T,B,u)),u&&W&2048&&Th(x.alternate,x);break;case 24:Ms(f,x,T,B,u),u&&W&2048&&bh(x.alternate,x);break;default:Ms(f,x,T,B,u)}n=n.sibling}}function Qo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,u=s.flags;switch(s.tag){case 22:Qo(a,s),u&2048&&Th(s.alternate,s);break;case 24:Qo(a,s),u&2048&&bh(s.alternate,s);break;default:Qo(a,s)}n=n.sibling}}var Nr=8192;function Lr(t,n,a){if(t.subtreeFlags&Nr)for(t=t.child;t!==null;)j0(t,n,a),t=t.sibling}function j0(t,n,a){switch(t.tag){case 26:Lr(t,n,a),t.flags&Nr&&(t.memoizedState!==null?ZM(a,bi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&n_(a,t)));break;case 5:Lr(t,n,a),t.flags&Nr&&(t=t.stateNode,(n&335544128)===n&&n_(a,t));break;case 3:case 4:var s=bi;bi=al(t.stateNode.containerInfo),Lr(t,n,a),bi=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Nr,Nr=16777216,Lr(t,n,a),Nr=s):Lr(t,n,a));break;case 30:if((t.flags&Nr)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var u=t.stateNode;u.paired=null,ii===null&&(ii=new Map),ii.set(s,u)}Lr(t,n,a);break;default:Lr(t,n,a)}}function Q0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Ko(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Mn=s,J0(s,t)}Q0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)K0(t),t=t.sibling}function K0(t){switch(t.tag){case 0:case 11:case 15:Ko(t),t.flags&2048&&Ya(9,t,t.return);break;case 3:Ko(t);break;case 12:Ko(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Nu(t)):Ko(t);break;default:Ko(t)}}function Nu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Mn=s,J0(s,t)}Q0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ya(8,n,n.return),Nu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Nu(n));break;default:Nu(n)}t=t.sibling}}function J0(t,n){for(;Mn!==null;){var a=Mn;switch(a.tag){case 0:case 11:case 15:Ya(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Oo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Mn=s;else t:for(a=t;Mn!==null;){s=Mn;var u=s.sibling,f=s.return;if(G0(s),s===a){Mn=null;break t}if(u!==null){u.return=f,Mn=u;break t}Mn=f}}}var XS={getCacheForType:function(t){var n=An(ln),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return An(ln).controller.signal}},kS=typeof WeakMap=="function"?WeakMap:Map,Le=0,Xe=null,Me=null,be=0,Pe=0,ai=null,Za=!1,Es=!1,Ah=!1,xa=0,nn=0,ja=0,Or=0,Lu=0,ri=0,Ts=0,Jo=null,jn=null,Rh=!1,Ou=0,$0=0,Pu=1/0,zu=null,Qa=null,Je=0,Ri=null,Pr=null,qi=0,Ch=0,wh=null,tv=null,bs=null,As=null,Rs=null,$o=0,Bu=null;function si(){return(Le&2)!==0&&be!==0?be&-be:Rt.T!==null?Fh():J()}function ev(){if(ri===0)if((be&536870912)===0||_e){var t=mr;mr<<=1,(mr&3932160)===0&&(mr=262144),ri=t}else ri=536870912;return t=Rn.current,t!==null&&(t.flags|=32),ri}function Cs(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=Pv(ua(t.memoizedProps,a))),As===null&&(As=[]),As.push(n.bind(null,s))}}function Qn(t,n,a){(t===Xe&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)&&(ws(t,0),Ka(t,be,ri,!1)),gr(t,a),((Le&2)===0||t!==Xe)&&(t===Xe&&((Le&2)===0&&(Or|=a),nn===4&&Ka(t,be,ri,!1)),Yi(t))}function nv(t,n,a){if((Le&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ua(t,n),u=s?WS(t,n):Uh(t,n,!0),f=s;do{if(u===0){Es&&!s&&Ka(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!qS(a)){u=Uh(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var T=t;u=Jo;var B=T.current.memoizedState.isDehydrated;if(B&&(ws(T,x).flags|=256),x=Uh(T,x,!1),x!==2&&x!==6){if(Ah&&!B){T.errorRecoveryDisabledLanes|=f,Or|=f,u=4;break t}f=jn,jn=u,f!==null&&(jn===null?jn=f:jn.push.apply(jn,f))}u=x}if(f=!1,u!==2)continue}}if(u===1){ws(t,0),Ka(t,n,0,!0);break}t:{switch(s=t,f=u,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ka(s,n,ri,!Za);break t;case 2:jn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Ou+300-k(),10<u)){if(Ka(s,n,ri,!Za),ra(s,0,!0)!==0)break t;qi=n,s.timeoutHandle=Qh(iv.bind(null,s,a,jn,zu,Rh,n,ri,Or,Ts,Za,f,"Throttled",-0,0),u);break t}iv(s,a,jn,zu,Rh,n,ri,Or,Ts,Za,f,null,-0,0)}}break}while(!0);Yi(t)}function iv(t,n,a,s,u,f,x,T,B,W,it,mt,q,et){t.timeoutHandle=-1;var Pt=n.subtreeFlags,jt=(f&335544064)===f;if(mt=null,(jt||Pt&8192||(Pt&16785408)===16785408)&&(mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:zi},ii=null,j0(n,f,mt),jt&&(Pt=mt,jt=t.containerInfo,jt=(jt.nodeType===9?jt:jt.ownerDocument).__reactViewTransition,jt!=null&&(Pt.count++,Pt.waitingForViewTransition=!0,Pt=ol.bind(Pt),jt.finished.then(Pt,Pt))),Pt=(f&62914560)===f?Ou-k():(f&4194048)===f?$0-k():0,Pt=jM(mt,Pt),Pt!==null)){qi=f,t.cancelPendingCommit=Pt(fv.bind(null,t,n,f,a,s,u,x,T,B,W,it,mt,null,q,et)),Ka(t,f,x,!W);return}fv(t,n,f,a,s,u,x,T,B,W,it,mt)}function qS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],f=u.getSnapshot;u=u.value;try{if(!ei(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ka(t,n,a,s){n=So(t,n),n&=~Lu,n&=~Or,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var u=n;0<u;){var f=31-Ln(u),x=1<<f;s[f]=-1,u&=~x}a!==0&&Pl(t,a,n)}function Iu(){return(Le&6)===0?(tl(0),!1):!0}function Dh(){if(Me!==null){if(Pe===0)var t=Me.return;else t=Me,da=Mr=null,If(t),ms=null,Bo=0,t=Me;for(;t!==null;)A0(t.alternate,t),t=t.return;Me=null}}function ws(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,mM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),qi=0,Dh(),Xe=t,Me=a=fa(t.current,null),be=n,Pe=0,ai=null,Za=!1,Es=Ua(t,n),Ah=!1,Ts=ri=Lu=Or=ja=nn=0,jn=Jo=null,Rh=!1,xa=So(t,n),Yl(),a}function av(t,n){de=null,Rt.H=vu,n===ps||n===iu?(n=fg(),Pe=3):n===bf?(n=fg(),Pe=4):Pe=n===$f?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ai=n,Me===null&&(nn=1,_u(t,di(n,t.current)))}function rv(){var t=Rn.current;return t===null?!0:(be&4194048)===be?Pn===null:(be&62914560)===be||(be&536870912)!==0?t===Pn:!1}function sv(){var t=Rt.H;return Rt.H=vu,t===null?vu:t}function ov(){var t=Rt.A;return Rt.A=XS,t}function Fu(){nn=4,Za||(be&4194048)!==be&&Rn.current!==null||(Es=!0),(ja&134217727)===0&&(Or&134217727)===0||Xe===null||Ka(Xe,be,ri,!1)}function Uh(t,n,a){var s=Le;Le|=2;var u=sv(),f=ov();(Xe!==t||be!==n)&&(zu=null,ws(t,n)),n=!1;var x=nn;t:do try{if(Pe!==0&&Me!==null){var T=Me,B=ai;switch(Pe){case 8:Dh(),x=6;break t;case 3:case 2:case 9:case 6:Rn.current===null&&(n=!0);var W=Pe;if(Pe=0,ai=null,Ds(t,T,B,W),a&&Es){x=0;break t}break;default:W=Pe,Pe=0,ai=null,Ds(t,T,B,W)}}YS(),x=nn;break}catch(it){av(t,it)}while(!0);return n&&t.shellSuspendCounter++,da=Mr=null,Le=s,Rt.H=u,Rt.A=f,Me===null&&(Xe=null,be=0,Yl()),x}function YS(){for(;Me!==null;)lv(Me)}function WS(t,n){var a=Le;Le|=2;var s=sv(),u=ov();Xe!==t||be!==n?(zu=null,Pu=k()+500,ws(t,n)):Es=Ua(t,n);t:do try{if(Pe!==0&&Me!==null){n=Me;var f=ai;e:switch(Pe){case 1:Pe=0,ai=null,Ds(t,n,f,1);break;case 2:case 9:if(ug(f)){Pe=0,ai=null,uv(n);break}n=function(){Pe!==2&&Pe!==9||Xe!==t||(Pe=7),Yi(t)},f.then(n,n);break t;case 3:Pe=7;break t;case 4:Pe=5;break t;case 7:ug(f)?(Pe=0,ai=null,uv(n)):(Pe=0,ai=null,Ds(t,n,f,7));break;case 5:var x=null;switch(Me.tag){case 26:x=Me.memoizedState;case 5:case 27:var T=Me;if(x?t_(x):T.stateNode.complete){Pe=0,ai=null;var B=T.sibling;if(B!==null)Me=B;else{var W=T.return;W!==null?(Me=W,Hu(W)):Me=null}break e}}Pe=0,ai=null,Ds(t,n,f,5);break;case 6:Pe=0,ai=null,Ds(t,n,f,6);break;case 8:Dh(),nn=6;break t;default:throw Error(r(462))}}ZS();break}catch(it){av(t,it)}while(!0);return da=Mr=null,Rt.H=s,Rt.A=u,Le=a,Me!==null?0:(Xe=null,be=0,Yl(),nn)}function ZS(){for(;Me!==null&&!he();)lv(Me)}function lv(t){var n=T0(t.alternate,t,xa);t.memoizedProps=t.pendingProps,n===null?Hu(t):Me=n}function uv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=v0(a,n,n.pendingProps,n.type,void 0,be);break;case 11:n=v0(a,n,n.pendingProps,n.type.render,n.ref,be);break;case 5:If(n);var s=n;s===yn&&(_e?(Jl(s),s.tag===5&&s.stateNode!=null&&(qe=s.stateNode)):(Jl(s),_e=!0));default:A0(a,n),n=Me=Jm(n,xa),n=T0(a,n,xa)}t.memoizedProps=t.pendingProps,n===null?Hu(t):Me=n}function Ds(t,n,a,s){da=Mr=null,If(n),ms=null,Bo=0;var u=n.return;try{if(PS(t,u,n,a,be)){nn=1,_u(t,di(a,t.current)),Me=null;return}}catch(f){if(u!==null)throw Me=u,f;nn=1,_u(t,di(a,t.current)),Me=null;return}n.flags&32768?(_e||s===1?t=!0:Es||(be&536870912)!==0?t=!1:(Za=t=!0,(s===2||s===9||s===3||s===6)&&(s=Rn.current,s!==null&&s.tag===13&&(s.flags|=16384))),cv(n,t)):Hu(n)}function Hu(t){var n=t;do{if((n.flags&32768)!==0){cv(n,Za);return}t=n.return;var a=FS(n.alternate,n,xa);if(a!==null){Me=a;return}if(n=n.sibling,n!==null){Me=n;return}Me=n=t}while(n!==null);nn===0&&(nn=5)}function cv(t,n){do{var a=HS(t.alternate,t);if(a!==null){a.flags&=32767,Me=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Me=t;return}Me=t=a}while(t!==null);nn=6,Me=null}function fv(t,n,a,s,u,f,x,T,B,W,it,mt){t.cancelPendingCommit=null;do Gu();while(Je!==0);if((Le&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Xe&&(Me=Xe=null,be=0),Pr=n,Ri=t,qi=a,wh=u,tv=s,jS(t,n,a,x,T,B,mt)}}function jS(t,n,a,s,u,f,x){var T=n.lanes|n.childLanes;if(Ch=T,T|=hf,Vc(t,a,T,s,u,f),As=null,(a&335544064)===a?(Rs=ES(t),s=10262):(Rs=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,eM(Vt,function(){return Ph(),null})):(t.callbackNode=null,t.callbackPriority=0),Au=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Rt.T,Rt.T=null,u=ot.p,ot.p=2,f=Le,Le|=4;try{GS(t,n,a)}finally{Le=f,ot.p=u,Rt.T=s}}Je=1,Au?bs=SM(x,t.containerInfo,Rs,Nh,Lh,KS,Oh,Ph,QS):(Nh(),Lh(),Oh())}function QS(t){if(Je!==0){var n=Ri.onRecoverableError;n(t,{componentStack:null})}}function KS(){Je===3&&(Je=0,W0(Pr,Ri),Je=4)}function Nh(){if(Je===1){Je=0;var t=Ri,n=Pr,a=qi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Rt.T,Rt.T=null;var u=ot.p;ot.p=2;var f=Le;Le|=4;try{jo=wu=!1,q0(n,t,a),a=Wh;var x=Vm(t.containerInfo),T=a.focusedElem,B=a.selectionRange;if(x!==T&&T&&T.ownerDocument&&Gm(T.ownerDocument.documentElement,T)){if(B!==null&&of(T)){var W=B.start,it=B.end;if(it===void 0&&(it=W),"selectionStart"in T)T.selectionStart=W,T.selectionEnd=Math.min(it,T.value.length);else{var mt=T.ownerDocument||document,q=mt&&mt.defaultView||window;if(q.getSelection){var et=q.getSelection(),Pt=T.textContent.length,jt=Math.min(B.start,Pt),pe=B.end===void 0?jt:Math.min(B.end,Pt);!et.extend&&jt>pe&&(x=pe,pe=jt,jt=x);var Y=Hm(T,jt),H=Hm(T,pe);if(Y&&H&&(et.rangeCount!==1||et.anchorNode!==Y.node||et.anchorOffset!==Y.offset||et.focusNode!==H.node||et.focusOffset!==H.offset)){var tt=mt.createRange();tt.setStart(Y.node,Y.offset),et.removeAllRanges(),jt>pe?(et.addRange(tt),et.extend(H.node,H.offset)):(tt.setEnd(H.node,H.offset),et.addRange(tt))}}}}for(mt=[],et=T;et=et.parentNode;)et.nodeType===1&&mt.push({element:et,left:et.scrollLeft,top:et.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<mt.length;T++){var dt=mt[T];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}Is=!!Yh,Wh=Yh=null}finally{Le=f,ot.p=u,Rt.T=s}}t.current=n,Je=2}}function Lh(){if(Je===2){Je=0;var t=Ri,n=Pr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Rt.T,Rt.T=null;var s=ot.p;ot.p=2;var u=Le;Le|=4;try{F0(t,n.alternate,n)}finally{Le=u,ot.p=s,Rt.T=a}}Je=3}}function Oh(){if(Je===4||Je===3){Je=0;var t=bs;bs=null,Fe();var n=Ri,a=Pr,s=qi,u=tv,f=(s&335544064)===s?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?Je=5:(Je=0,Pr=Ri=null,hv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Qa=null),st(s),a=a.stateNode,We&&typeof We.onCommitFiberRoot=="function")try{We.onCommitFiberRoot(Re,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Rt.T,f=ot.p,ot.p=2,Rt.T=null;try{for(var x=n.onRecoverableError,T=0;T<u.length;T++){var B=u[T];x(B.value,{componentStack:B.stack})}}finally{Rt.T=a,ot.p=f}}if(u=As,x=Rs,Rs=null,u!==null&&(As=null,x===null&&(x=[]),t!==null))for(B=0;B<u.length;B++)a=(0,u[B])(x),a!==void 0&&t.finished.finally(a);(qi&3)!==0&&Gu(),Yi(n),f=n.pendingLanes,(s&261930)!==0&&(f&42)!==0?n===Bu?$o++:($o=0,Bu=n):($o=0,Bu=null),tl(0)}}function hv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Oo(n)))}function Gu(){return bs!==null&&(bs.skipTransition(),bs=null),Nh(),Lh(),Oh(),Ph()}function Ph(){if(Je!==5)return!1;var t=Ri,n=Ch;Ch=0;var a=st(qi),s=Rt.T,u=ot.p;try{ot.p=32>a?32:a,Rt.T=null,a=wh,wh=null;var f=Ri,x=qi;if(Je=0,Pr=Ri=null,qi=0,(Le&6)!==0)throw Error(r(331));var T=Le;if(Le|=4,K0(f.current),Z0(f,f.current,x,a),Le=T,tl(0,!1),We&&typeof We.onPostCommitFiberRoot=="function")try{We.onPostCommitFiberRoot(Re,f)}catch{}return!0}finally{ot.p=u,Rt.T=s,hv(t,n)}}function dv(t,n,a){n=di(a,n),n=Jf(t.stateNode,n,2),t=Va(t,n,2),t!==null&&(gr(t,2),Yi(t))}function ze(t,n,a){if(t.tag===3)dv(t,t,a);else for(;n!==null;){if(n.tag===3){dv(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Qa===null||!Qa.has(s))){t=di(a,t),a=u0(2),s=Va(n,a,2),s!==null&&(c0(a,s,n,t),gr(s,2),Yi(s));break}}n=n.return}}function zh(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new kS;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(Ah=!0,u.add(a),t=JS.bind(null,t,n,a),n.then(t,t))}function JS(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Xe===t&&(be&a)===a&&((nn===4||nn===3&&(be&62914560)===be&&300>k()-Ou)&&(Le&2)===0?ws(t,0):Lu|=a,Ts===be&&(Ts=0)),Yi(t)}function pv(t,n){n===0&&(n=Ol()),t=xr(t,n),t!==null&&(gr(t,n),Yi(t))}function $S(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),pv(t,a)}function tM(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),pv(t,a)}function eM(t,n){return qt(t,n)}var Us=null,Ns=null,Bh=!1,Vu=!1,Ih=!1,Ja=0;function Yi(t){t!==Ns&&t.next===null&&(Ns===null?Us=Ns=t:Ns=Ns.next=t),Vu=!0,Bh||(Bh=!0,iM())}function tl(t,n){if(!Ih&&Vu){Ih=!0;do for(var a=!1,s=Us;s!==null;){if(t!==0){var u=s.pendingLanes;if(u===0)var f=0;else{var x=s.suspendedLanes,T=s.pingedLanes;f=(1<<31-Ln(42|t)+1)-1,f&=u&~(x&~T),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,_v(s,f))}else f=be,f=ra(s,s===Xe?f:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(f&3)===0||Ua(s,f)||(a=!0,_v(s,f));s=s.next}while(a);Ih=!1}}function nM(){mv()}function mv(){Vu=Bh=!1;var t=0;Ja!==0&&pM()&&(t=Ja);for(var n=k(),a=null,s=Us;s!==null;){var u=s.next,f=gv(s,n);f===0?(s.next=null,a===null?Us=u:a.next=u,u===null&&(Ns=a)):(a=s,(t!==0||(f&3)!==0)&&(Vu=!0)),s=u}Je!==0&&Je!==5||tl(t),Ja!==0&&(Ja=0)}function gv(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var x=31-Ln(f),T=1<<x,B=u[x];B===-1?((T&a)===0||(T&s)!==0)&&(u[x]=Gc(T,n)):B<=n&&(t.expiredLanes|=T),f&=~T}if(n=Xe,a=be,a=ra(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&ye(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ua(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&ye(s),st(a)){case 2:case 8:a=yt;break;case 32:a=Vt;break;case 268435456:a=ue;break;default:a=Vt}return s=vv.bind(null,t),a=qt(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&ye(s),t.callbackPriority=2,t.callbackNode=null,2}function vv(t,n){if(Je!==0&&Je!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Gu()&&t.callbackNode!==a)return null;var s=be;return s=ra(t,t===Xe?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(nv(t,s,n),gv(t,k()),t.callbackNode!=null&&t.callbackNode===a?vv.bind(null,t):null)}function _v(t,n){if(Gu())return null;nv(t,n,!0)}function iM(){gM(function(){(Le&6)!==0?qt(ht,nM):mv()})}function Fh(){if(Ja===0){var t=br;t===0&&(t=pr,pr<<=1,(pr&261888)===0&&(pr=256)),Ja=t}return Ja}function xv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Il(t)}function aM(t,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var f=xv((u[zt]||null).action),x=s.submitter;x&&(n=(n=x[zt]||null)?xv(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var T=new Vl("action","action",null,s,u);t.push({event:T,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Ja!==0){var B=new FormData(u,x);Wf(a,{pending:!0,data:B,method:u.method,action:f},null,B)}}else typeof f=="function"&&(T.preventDefault(),B=new FormData(u,x),Wf(a,{pending:!0,data:B,method:u.method,action:f},f,B))},currentTarget:u}]})}}for(var Hh=0;Hh<ff.length;Hh++){var Gh=ff[Hh],rM=Gh.toLowerCase(),sM=Gh[0].toUpperCase()+Gh.slice(1);Ei(rM,"on"+sM)}Ei(qm,"onAnimationEnd"),Ei(Ym,"onAnimationIteration"),Ei(Wm,"onAnimationStart"),Ei("dblclick","onDoubleClick"),Ei("focusin","onFocus"),Ei("focusout","onBlur"),Ei(mS,"onTransitionRun"),Ei(gS,"onTransitionStart"),Ei(vS,"onTransitionCancel"),Ei(Zm,"onTransitionEnd"),dn("onMouseEnter",["mouseout","mouseover"]),dn("onMouseLeave",["mouseout","mouseover"]),dn("onPointerEnter",["pointerout","pointerover"]),dn("onPointerLeave",["pointerout","pointerover"]),on("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),on("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),on("onBeforeInput",["compositionend","keypress","textInput","paste"]),on("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var el="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),oM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(el));function yv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],u=s.event;s=s.listeners;t:{var f=void 0;if(n)for(var x=s.length-1;0<=x;x--){var T=s[x],B=T.instance,W=T.currentTarget;if(T=T.listener,B!==f&&u.isPropagationStopped())break t;f=T,u.currentTarget=W;try{f(u)}catch(it){ql(it)}u.currentTarget=null,f=B}else for(x=0;x<s.length;x++){if(T=s[x],B=T.instance,W=T.currentTarget,T=T.listener,B!==f&&u.isPropagationStopped())break t;f=T,u.currentTarget=W;try{f(u)}catch(it){ql(it)}u.currentTarget=null,f=B}}}}function Ee(t,n){var a=n[oe];a===void 0&&(a=n[oe]=new Set);var s=t+"__bubble";a.has(s)||(Sv(n,t,2,!1),a.add(s))}function Vh(t,n,a){var s=0;n&&(s|=4),Sv(a,t,s,n)}var Xu="_reactListening"+Math.random().toString(36).slice(2);function Xh(t){if(!t[Xu]){t[Xu]=!0,Na.forEach(function(a){a!=="selectionchange"&&(oM.has(a)||Vh(a,!1,t),Vh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Xu]||(n[Xu]=!0,Vh("selectionchange",!1,n))}}function Sv(t,n,a,s){switch(c_(n)){case 2:var u=$M;break;case 8:u=tE;break;default:u=ud}a=u.bind(null,n,a,t),u=void 0,!Qc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function kh(t,n,a,s,u){var f=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var x=s.tag;if(x===3||x===4){var T=s.stateNode.containerInfo;if(T===u)break;if(x===4)for(x=s.return;x!==null;){var B=x.tag;if((B===3||B===4)&&x.stateNode.containerInfo===u)return;x=x.return}for(;T!==null;){if(x=Jt(T),x===null)return;if(B=x.tag,B===5||B===6||B===26||B===27){s=f=x;continue t}T=T.parentNode}}s=s.return}Sm(function(){var W=f,it=Zc(a),mt=[];t:{var q=jm.get(t);if(q!==void 0){var et=Vl,Pt=t;switch(t){case"keypress":if(Hl(a)===0)break t;case"keydown":case"keyup":et=qy;break;case"focusin":Pt="focus",et=tf;break;case"focusout":Pt="blur",et=tf;break;case"beforeblur":case"afterblur":et=tf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=Tm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=Ly;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=Qy;break;case qm:case Ym:case Wm:et=zy;break;case Zm:et=Jy;break;case"scroll":case"scrollend":et=Uy;break;case"wheel":et=tS;break;case"copy":case"cut":case"paste":et=Iy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=Am;break;case"submit":et=Zy;break;case"toggle":case"beforetoggle":et=nS}var jt=(n&4)!==0,pe=!jt&&(t==="scroll"||t==="scrollend"),Y=jt?q!==null?q+"Capture":null:q;jt=[];for(var H=W,tt;H!==null;){var dt=H;if(tt=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||tt===null||Y===null||(dt=Eo(H,Y),dt!=null&&jt.push(nl(H,dt,tt))),pe)break;H=H.return}0<jt.length&&(q=new et(q,Pt,null,a,it),mt.push({event:q,listeners:jt}))}}if((n&7)===0){t:{if(et=t==="mouseover"||t==="pointerover",q=t==="mouseout"||t==="pointerout",et&&a!==Wc&&(Pt=a.relatedTarget||a.fromElement)&&(Jt(Pt)||Pt[ne]))break t;(q||et)&&(Pt=it.window===it?it:(et=it.ownerDocument)?et.defaultView||et.parentWindow:window,q?(et=a.relatedTarget||a.toElement,q=W,et=et?Jt(et):null,et!==null&&(pe=c(et),jt=et.tag,et!==pe||jt!==5&&jt!==27&&jt!==6)&&(et=null)):(q=null,et=W),q!==et&&(jt=Tm,dt="onMouseLeave",Y="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(jt=Am,dt="onPointerLeave",Y="onPointerEnter",H="pointer"),pe=q==null?Pt:Te(q),tt=et==null?Pt:Te(et),Pt=new jt(dt,H+"leave",q,a,it),Pt.target=pe,Pt.relatedTarget=tt,dt=null,Jt(it)===W&&(jt=new jt(Y,H+"enter",et,a,it),jt.target=tt,jt.relatedTarget=pe,dt=jt),pe=dt,jt=q&&et?O(q,et,lM):null,q!==null&&Mv(mt,Pt,q,jt,!1),et!==null&&pe!==null&&Mv(mt,pe,et,jt,!0)))}t:{if(q=W?Te(W):window,et=q.nodeName&&q.nodeName.toLowerCase(),et==="select"||et==="input"&&q.type==="file")var kt=Om;else if(Nm(q))if(Pm)kt=hS;else{kt=cS;var Ae=uS}else et=q.nodeName,!et||et.toLowerCase()!=="input"||q.type!=="checkbox"&&q.type!=="radio"?W&&Yc(W.elementType)&&(kt=Om):kt=fS;if(kt&&(kt=kt(t,W))){Lm(mt,kt,a,it);break t}Ae&&Ae(t,q,W)}switch(Ae=W?Te(W):window,t){case"focusin":(Nm(Ae)||Ae.contentEditable==="true")&&(ss=Ae,lf=W,Uo=null);break;case"focusout":Uo=lf=ss=null;break;case"mousedown":uf=!0;break;case"contextmenu":case"mouseup":case"dragend":uf=!1,Xm(mt,a,it);break;case"selectionchange":if(pS)break;case"keydown":case"keyup":Xm(mt,a,it)}var $t;if(nf)t:{switch(t){case"compositionstart":var ae="onCompositionStart";break t;case"compositionend":ae="onCompositionEnd";break t;case"compositionupdate":ae="onCompositionUpdate";break t}ae=void 0}else rs?Dm(t,a)&&(ae="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ae="onCompositionStart");ae&&(Rm&&a.locale!=="ko"&&(rs||ae!=="onCompositionStart"?ae==="onCompositionEnd"&&rs&&($t=Mm()):(La=it,Kc="value"in La?La.value:La.textContent,rs=!0)),Ae=ku(W,ae),0<Ae.length&&(ae=new bm(ae,t,null,a,it),mt.push({event:ae,listeners:Ae}),$t?ae.data=$t:($t=Um(a),$t!==null&&(ae.data=$t)))),($t=aS?rS(t,a):sS(t,a))&&(ae=ku(W,"onBeforeInput"),0<ae.length&&(Ae=new bm("onBeforeInput","beforeinput",null,a,it),mt.push({event:Ae,listeners:ae}),Ae.data=$t)),aM(mt,t,W,a,it)}yv(mt,n)})}function nl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function ku(t,n){for(var a=n+"Capture",s=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Eo(t,a),u!=null&&s.unshift(nl(t,u,f)),u=Eo(t,n),u!=null&&s.push(nl(t,u,f))),t.tag===3)return s;t=t.return}return[]}function lM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Mv(t,n,a,s,u){for(var f=n._reactName,x=[];a!==null&&a!==s;){var T=a,B=T.alternate,W=T.stateNode;if(T=T.tag,B!==null&&B===s)break;T!==5&&T!==26&&T!==27||W===null||(B=W,u?(W=Eo(a,f),W!=null&&x.unshift(nl(a,W,B))):u||(W=Eo(a,f),W!=null&&x.push(nl(a,W,B)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var uM=/\r\n?/g,cM=/\u0000|\uFFFD/g;function Ev(t){return(typeof t=="string"?t:""+t).replace(uM,`
`).replace(cM,"")}function Tv(t,n){return n=Ev(n),Ev(t)===n}function Be(t,n,a,s,u,f){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||ns(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&ns(t,""+s);else return;break;case"className":Bl(t,"class",s);break;case"tabIndex":Bl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Bl(t,a,s);break;case"style":xm(t,s,f);return;case"data":if(n!=="object"){Bl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Il(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Be(t,n,"name",u.name,u,null),Be(t,n,"formEncType",u.formEncType,u,null),Be(t,n,"formMethod",u.formMethod,u,null),Be(t,n,"formTarget",u.formTarget,u,null)):(Be(t,n,"encType",u.encType,u,null),Be(t,n,"method",u.method,u,null),Be(t,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Il(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=zi);return;case"onScroll":s!=null&&Ee("scroll",t);return;case"onScrollEnd":s!=null&&Ee("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Il(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Ee("beforetoggle",t),Ee("toggle",t),zl(t,"popover",s);break;case"xlinkActuate":oa(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":oa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":oa(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":oa(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":oa(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":oa(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":oa(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":oa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":oa(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":zl(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=wy.get(a)||a,zl(t,a,s);else return}Ne=!0}function qh(t,n,a,s,u,f){switch(a){case"style":xm(t,s,f);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")ns(t,s);else if(typeof s=="number"||typeof s=="bigint")ns(t,""+s);else return;break;case"onScroll":s!=null&&Ee("scroll",t);return;case"onScrollEnd":s!=null&&Ee("scrollend",t);return;case"onClick":s!=null&&(t.onclick=zi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ve.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[zt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,s,u);break t}Ne=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):zl(t,a,s)}return}Ne=!0}function Dn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ee("error",t),Ee("load",t);var s=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Be(t,n,f,x,a,null)}}u&&Be(t,n,"srcSet",a.srcSet,a,null),s&&Be(t,n,"src",a.src,a,null);return;case"input":Ee("invalid",t);var T=f=x=u=null,B=null,W=null;for(s in a)if(a.hasOwnProperty(s)){var it=a[s];if(it!=null)switch(s){case"name":u=it;break;case"type":x=it;break;case"checked":B=it;break;case"defaultChecked":W=it;break;case"value":f=it;break;case"defaultValue":T=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(r(137,n));break;default:Be(t,n,s,it,a,null)}}mm(t,f,T,B,W,x,u,!1);return;case"select":Ee("invalid",t),s=x=f=null;for(u in a)if(a.hasOwnProperty(u)&&(T=a[u],T!=null))switch(u){case"value":f=T;break;case"defaultValue":x=T;break;case"multiple":s=T;default:Be(t,n,u,T,a,null)}n=f,a=x,t.multiple=!!s,n!=null?es(t,!!s,n,!1):a!=null&&es(t,!!s,a,!0);return;case"textarea":Ee("invalid",t),f=u=s=null;for(x in a)if(a.hasOwnProperty(x)&&(T=a[x],T!=null))switch(x){case"value":s=T;break;case"defaultValue":u=T;break;case"children":f=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(r(91));break;default:Be(t,n,x,T,a,null)}vm(t,s,u,f);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(s=a[B],s!=null))switch(B){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Be(t,n,B,s,a,null)}return;case"dialog":Ee("beforetoggle",t),Ee("toggle",t),Ee("cancel",t),Ee("close",t);break;case"iframe":case"object":Ee("load",t);break;case"video":case"audio":for(s=0;s<el.length;s++)Ee(el[s],t);break;case"image":Ee("error",t),Ee("load",t);break;case"details":Ee("toggle",t);break;case"embed":case"source":case"link":Ee("error",t),Ee("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(W in a)if(a.hasOwnProperty(W)&&(s=a[W],s!=null))switch(W){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Be(t,n,W,s,a,null)}return;default:if(Yc(n)){for(it in a)a.hasOwnProperty(it)&&(s=a[it],s!==void 0&&qh(t,n,it,s,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(s=a[T],s!=null&&Be(t,n,T,s,a,null))}var fM={};function hM(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,x=null,T=null,B=null,W=null,it=null;for(et in a){var mt=a[et];if(a.hasOwnProperty(et)&&mt!=null)switch(et){case"checked":break;case"value":break;case"defaultValue":B=mt;default:s.hasOwnProperty(et)||Be(t,n,et,null,s,mt)}}for(var q in s){var et=s[q];if(mt=a[q],s.hasOwnProperty(q)&&(et!=null||mt!=null))switch(q){case"type":et!==mt&&(Ne=!0),f=et;break;case"name":et!==mt&&(Ne=!0),u=et;break;case"checked":et!==mt&&(Ne=!0),W=et;break;case"defaultChecked":et!==mt&&(Ne=!0),it=et;break;case"value":et!==mt&&(Ne=!0),x=et;break;case"defaultValue":et!==mt&&(Ne=!0),T=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(r(137,n));break;default:et!==mt&&Be(t,n,q,et,s,mt)}}kc(t,x,T,B,W,it,f,u);return;case"select":et=x=T=q=null;for(f in a)if(B=a[f],a.hasOwnProperty(f)&&B!=null)switch(f){case"value":break;case"multiple":et=B;default:s.hasOwnProperty(f)||Be(t,n,f,null,s,B)}for(u in s)if(f=s[u],B=a[u],s.hasOwnProperty(u)&&(f!=null||B!=null))switch(u){case"value":f!==B&&(Ne=!0),q=f;break;case"defaultValue":f!==B&&(Ne=!0),T=f;break;case"multiple":f!==B&&(Ne=!0),x=f;default:f!==B&&Be(t,n,u,f,s,B)}n=T,a=x,s=et,q!=null?es(t,!!a,q,!1):!!s!=!!a&&(n!=null?es(t,!!a,n,!0):es(t,!!a,a?[]:"",!1));return;case"textarea":et=q=null;for(T in a)if(u=a[T],a.hasOwnProperty(T)&&u!=null&&!s.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Be(t,n,T,null,s,u)}for(x in s)if(u=s[x],f=a[x],s.hasOwnProperty(x)&&(u!=null||f!=null))switch(x){case"value":u!==f&&(Ne=!0),q=u;break;case"defaultValue":u!==f&&(Ne=!0),et=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==f&&Be(t,n,x,u,s,f)}gm(t,q,et);return;case"option":for(var Pt in a)if(q=a[Pt],a.hasOwnProperty(Pt)&&q!=null&&!s.hasOwnProperty(Pt))switch(Pt){case"selected":t.selected=!1;break;default:Be(t,n,Pt,null,s,q)}for(B in s)if(q=s[B],et=a[B],s.hasOwnProperty(B)&&q!==et&&(q!=null||et!=null))switch(B){case"selected":q!==et&&(Ne=!0),t.selected=q&&typeof q!="function"&&typeof q!="symbol";break;default:Be(t,n,B,q,s,et)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var jt in a)q=a[jt],a.hasOwnProperty(jt)&&q!=null&&!s.hasOwnProperty(jt)&&Be(t,n,jt,null,s,q);for(W in s)if(q=s[W],et=a[W],s.hasOwnProperty(W)&&q!==et&&(q!=null||et!=null))switch(W){case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(r(137,n));break;default:Be(t,n,W,q,s,et)}return;default:if(Yc(n)){for(var pe in a)q=a[pe],a.hasOwnProperty(pe)&&q!==void 0&&!s.hasOwnProperty(pe)&&qh(t,n,pe,void 0,s,q);for(it in s)q=s[it],et=a[it],!s.hasOwnProperty(it)||q===et||q===void 0&&et===void 0||qh(t,n,it,q,s,et);return}}for(var Y in a)q=a[Y],a.hasOwnProperty(Y)&&q!=null&&!s.hasOwnProperty(Y)&&Be(t,n,Y,null,s,q);for(mt in s)q=s[mt],et=a[mt],!s.hasOwnProperty(mt)||q===et||q==null&&et==null||Be(t,n,mt,q,s,et)}function bv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function dM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],f=u.transferSize,x=u.initiatorType,T=u.duration;if(f&&T&&bv(x)){for(x=0,T=u.responseEnd,s+=1;s<a.length;s++){var B=a[s],W=B.startTime;if(W>T)break;var it=B.transferSize,mt=B.initiatorType;it&&bv(mt)&&(B=B.responseEnd,x+=it*(B<T?1:(T-W)/(B-W)))}if(--s,n+=8*(f+x)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Yh=null,Wh=null;function il(t){return t.nodeType===9?t:t.ownerDocument}function Av(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Rv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Cv(t,n,a,s){return a=il(a).createElement(t),a[Nt]=s,a[zt]=n,Dn(a,t,n),Ze(a),a}function Zh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var jh=null;function pM(){var t=window.event;return t&&t.type==="popstate"?t===jh?!1:(jh=t,!0):(jh=null,!1)}var Qh=typeof setTimeout=="function"?setTimeout:void 0,mM=typeof clearTimeout=="function"?clearTimeout:void 0,wv=typeof Promise=="function"?Promise:void 0,Dv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Qh,gM=typeof queueMicrotask=="function"?queueMicrotask:typeof wv<"u"?function(t){return wv.resolve(null).then(t).catch(vM)}:Qh;function vM(t){setTimeout(function(){throw t})}function $a(t){return t==="head"}function Uv(t,n){var a=n,s=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(u),Fs(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")ad(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,ad(a);for(var f=a.firstChild;f;){var x=f.nextSibling,T=f.nodeName;f[ke]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&ad(t.ownerDocument.body);a=u}while(a);Fs(n)}function Nv(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function Lv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var u=s=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Ov(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function _M(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Kh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return _M(n,a,t)}function xM(t){return t.documentElement.clientHeight}function yM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function SM(t,n,a,s,u,f,x,T,B){var W=n.nodeType===9?n:n.ownerDocument;try{var it=W.startViewTransition({update:function(){var q=W.defaultView,et=q.navigation&&q.navigation.transition,Pt=W.fonts.status;s();var jt=[];if(Pt==="loaded"&&(xM(W),W.fonts.status==="loading"&&jt.push(W.fonts.ready)),Pt=jt.length,t!==null)for(var pe=t.suspenseyImages,Y=0,H=0;H<pe.length;H++){var tt=pe[H];if(!tt.complete){var dt=tt.getBoundingClientRect();if(0<dt.bottom&&0<dt.right&&dt.top<q.innerHeight&&dt.left<q.innerWidth){if(Y+=e_(tt),Y>Wu){jt.length=Pt;break}tt=new Promise(yM.bind(tt)),jt.push(tt)}}}if(0<jt.length)return q=Promise.race([Promise.all(jt),new Promise(function(kt){return setTimeout(kt,500)})]).then(u,u),(et?Promise.allSettled([et.finished,q]):q).then(f,f);if(u(),et)return et.finished.then(f,f);f()},types:a});W.__reactViewTransition=it;var mt=[];return it.ready.then(function(){for(var q=W.documentElement.getAnimations({subtree:!0}),et=0;et<q.length;et++){var Pt=q[et],jt=Pt.effect,pe=jt.pseudoElement;if(pe!=null&&pe.startsWith("::view-transition")){mt.push(Pt),Pt=jt.getKeyframes();for(var Y=pe=void 0,H=!0,tt=0;tt<Pt.length;tt++){var dt=Pt[tt],kt=dt.width;if(pe===void 0)pe=kt;else if(pe!==kt){H=!1;break}if(kt=dt.height,Y===void 0)Y=kt;else if(Y!==kt){H=!1;break}delete dt.width,delete dt.height,dt.transform==="none"&&delete dt.transform}H&&pe!==void 0&&Y!==void 0&&(jt.setKeyframes(Pt),H=getComputedStyle(jt.target,jt.pseudoElement),H.width!==pe||H.height!==Y)&&(H=Pt[0],H.width=pe,H.height=Y,H=Pt[Pt.length-1],H.width=pe,H.height=Y,jt.setKeyframes(Pt))}}x()},function(q){W.__reactViewTransition===it&&(W.__reactViewTransition=null);try{if(typeof q=="object"&&q!==null)switch(q.name){case"InvalidStateError":(q.message==="View transition was skipped because document visibility state is hidden."||q.message==="Skipping view transition because document visibility state has become hidden."||q.message==="Skipping view transition because viewport size changed."||q.message==="Transition was aborted because of invalid state")&&(q=null)}q!==null&&B(q)}finally{s(),u(),x()}}),it.finished.finally(function(){for(var q=0;q<mt.length;q++)mt[q].cancel();W.__reactViewTransition===it&&(W.__reactViewTransition=null),T()}),it}catch{return s(),u(),x(),null}}function zr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}zr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:z({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},zr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&s.push(a[u])}return s},zr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pv(t){return{name:t,group:new zr("group",t),imagePair:new zr("image-pair",t),old:new zr("old",t),new:new zr("new",t)}}function oi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}oi.prototype.addEventListener=function(t,n,a){var s=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Bv(f,t,n,a)===-1){var x=this,T=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(T=function(B){x.removeEventListener(t,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),s!==null&&(u=x.removeEventListener.bind(x,t,n,a),s.addEventListener("abort",u,{once:!0}),u=s.removeEventListener.bind(s,"abort",u)),s=Ls(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:T,cleanup:u}),m(this._fragmentFiber.child,!1,MM,t,T,s)}this._eventListeners=f}};function MM(t,n,a,s){return M(t).addEventListener(n,a,s),!1}oi.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=Bv(s,t,n,a),n!==-1)){var u=s[n];a=u.attachedListener;var f=u.cleanup;u=Ls(u.optionsOrUseCapture),m(this._fragmentFiber.child,!1,EM,t,a,u),s.splice(n,1),f!==null&&f()}};function EM(t,n,a,s){return M(t).removeEventListener(n,a,s),!1}function Ls(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function zv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Bv(t,n,a,s){if(t.length===0)return-1;s=zv(s);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&zv(f.optionsOrUseCapture)===s)return u}return-1}oi.prototype.dispatchEvent=function(t){var n=_(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];s.addEventListener(f.type,f.attachedListener,Ls(f.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],s.removeEventListener(f.type,f.attachedListener,Ls(f.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},oi.prototype.focus=function(t){m(this._fragmentFiber.child,!0,Iv,t,void 0,void 0)};function Iv(t,n){return t.tag===6?!1:(t=M(t),PM(t,n))}oi.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,Jh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Iv(n[a],t);a--);};function Jh(t,n){return n.push(t),!1}oi.prototype.blur=function(){var t=_(this._fragmentFiber);t!==null&&(t=M(t),t=il(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,TM,t,void 0,void 0))};function TM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}oi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,bM,t,void 0,void 0)};function bM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}oi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,AM,t,void 0,void 0);for(var a=n=0;a<Ci.length;a++){var s=Ci[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Ci[n++]=s}Ci.length=n}};function AM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Ci=[],$h=!1;function RM(t,n,a){Ci.push({fragmentInstance:t,observer:n,instance:a}),$h||($h=!0,zM(function(){$h=!1;var s=Ci;Ci=[];for(var u=0;u<s.length;u++){var f=s[u];f.observer.unobserve(f.instance)}}))}oi.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,CM,t,void 0,void 0),t};function CM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}oi.prototype.getRootNode=function(t){var n=_(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},oi.prototype.compareDocumentPosition=function(t){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,Jh,a,void 0,void 0);var s=M(n);if(a.length===0){if(a=s,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=s=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:s;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(t),T=u.compareDocumentPosition(t),B=x&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=s&&f&&x&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||f&&u===t||B||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||wM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function wM(t,n,a,s,u){var f=Jt(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=_(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=O(a,f,V),n===null?n=!1:(m(n,!0,U,f,a),f=y,y=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===s)&&(n=O(s,f,V),n===null?n=!1:(m(n,!0,w,f,s),f=y,I=y=null,n=f!==null)),n):!1}function Fv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}oi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];m(this._fragmentFiber.child,!1,Jh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=E(this._fragmentFiber);if(s=a?s[1]||s[0]||_(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=M(s),Fv(t,a);return}if(s=M(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var u=n[s];u.tag===6?(u=M(u),Fv(u,a)):M(u).scrollIntoView(t),s+=a?-1:1}};function DM(t,n){return t=M(t),Hv(t,n),!1}function Hv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Gv(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.addEventListener(u.type,u.attachedListener,Ls(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var x=0,T=0;T<Ci.length;T++){var B=Ci[T];(B.fragmentInstance!==n||B.observer!==f||B.instance!==t)&&(Ci[x++]=B)}Ci.length=x,f.observe(t)}),Hv(t,n))}function UM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.removeEventListener(u.type,u.attachedListener,Ls(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?RM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function td(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":td(a),Se(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function NM(t,n,a,s){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[ke])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=_i(t.nextSibling),t===null)break}return null}function LM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=_i(t.nextSibling),t===null))return null;return t}function Vv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=_i(t.nextSibling),t===null))return null;return t}function ed(t){return t.data==="$?"||t.data==="$~"}function nd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function OM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function _i(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var id=null;function Xv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return _i(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function kv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function PM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function zM(t){Dv(function(){Dv(function(n){return t(n)})})}function qv(t,n,a){switch(n=il(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Yv(t,n,a){for(var s in a){var u=a[s];a.hasOwnProperty(s)&&u!=null&&Be(t,n,s,null,fM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===zi&&(t.onclick=null),Se(t)}function ad(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Se(t)}var xi=new Map,Wv=new Set;function al(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ya=ot.d;ot.d={f:BM,r:IM,D:FM,C:HM,L:GM,m:VM,X:kM,S:XM,M:qM};function BM(){var t=ya.f(),n=Iu();return t||n}function IM(t){var n=Qe(t);n!==null&&n.tag===5&&n.type==="form"?jg(n):ya.r(t)}var Os=typeof document>"u"?null:document;function Zv(t,n,a){var s=Os;if(s&&typeof n=="string"&&n){var u=fi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Wv.has(u)||(Wv.add(u),t={rel:t,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),Dn(n,"link",t),Ze(n),s.head.appendChild(n)))}}function FM(t){ya.D(t),Zv("dns-prefetch",t,null)}function HM(t,n){ya.C(t,n),Zv("preconnect",t,n)}function GM(t,n,a){ya.L(t,n,a);var s=Os;if(s&&t&&n){var u='link[rel="preload"][as="'+fi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+fi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+fi(a.imageSizes)+'"]')):u+='[href="'+fi(t)+'"]';var f=u;switch(n){case"style":f=Ps(t);break;case"script":f=zs(t)}if(!(xi.has(f)||(t=z({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),xi.set(f,t),s.querySelector(u)!==null||n==="style"&&s.querySelector(rl(f))||n==="script"&&s.querySelector(sl(f))))){var x=s.createElement("link");Dn(x,"link",t),n==="style"&&(x[Ge]=!0,x.onload=x.onerror=function(){On(x)}),Ze(x),s.head.appendChild(x)}}}function VM(t,n){ya.m(t,n);var a=Os;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+fi(s)+'"][href="'+fi(t)+'"]',f=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=zs(t)}if(!xi.has(f)&&(t=z({rel:"modulepreload",href:t},n),xi.set(f,t),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(sl(f)))return}s=a.createElement("link"),Dn(s,"link",t),Ze(s),a.head.appendChild(s)}}}function XM(t,n,a){ya.S(t,n,a);var s=Os;if(s&&t){var u=xn(s).hoistableStyles,f=Ps(t);n=n||"default";var x=u.get(f);if(!x){var T={loading:0,preload:null};if(x=s.querySelector(rl(f)))T.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":n},a),(a=xi.get(f))&&rd(t,a);var B=x=s.createElement("link");Ze(B),Dn(B,"link",t),B._p=new Promise(function(W,it){B.onload=W,B.onerror=it}),B.addEventListener("load",function(){T.loading|=1}),B.addEventListener("error",function(){T.loading|=2}),T.loading|=4,qu(x,n,s)}x={type:"stylesheet",instance:x,count:1,state:T},u.set(f,x)}}}function kM(t,n){ya.X(t,n);var a=Os;if(a&&t){var s=xn(a).hoistableScripts,u=zs(t),f=s.get(u);f||(f=a.querySelector(sl(u)),f||(t=z({src:t,async:!0},n),(n=xi.get(u))&&sd(t,n),f=a.createElement("script"),Ze(f),Dn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function qM(t,n){ya.M(t,n);var a=Os;if(a&&t){var s=xn(a).hoistableScripts,u=zs(t),f=s.get(u);f||(f=a.querySelector(sl(u)),f||(t=z({src:t,async:!0,type:"module"},n),(n=xi.get(u))&&sd(t,n),f=a.createElement("script"),Ze(f),Dn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function jv(t,n,a,s){var u=(u=N.current)?al(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Ps(a.href),n=xn(u).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Ps(a.href);var f=xn(u).hoistableStyles,x=f.get(t);if(x||(u=u.ownerDocument||u,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,x),(f=u.querySelector(rl(t)))?f._p||(x.instance=f,x.state.loading=5):(f=xi.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},xi.set(t,f)),YM(u,t,f,x.state))),n&&s===null)throw Error(r(528,""));return x}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=zs(a),n=xn(u).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Ps(t){return'href="'+fi(t)+'"'}function rl(t){return'link[rel="stylesheet"]['+t+"]"}function Qv(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function YM(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ge]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Ge]=!0,n.onload=n.onerror=On.bind(null,n),Dn(n,"link",a),Ze(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function zs(t){return'[src="'+fi(t)+'"]'}function sl(t){return"script[async]"+t}function Kv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+fi(a.href)+'"]');if(s)return n.instance=s,Ze(s),s;var u=z({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Ze(s),Dn(s,"style",u),qu(s,a.precedence,t),n.instance=s;case"stylesheet":u=Ps(a.href);var f=t.querySelector(rl(u));if(f)return n.state.loading|=4,n.instance=f,Ze(f),f;s=Qv(a),(u=xi.get(u))&&rd(s,u),f=(t.ownerDocument||t).createElement("link"),Ze(f);var x=f;return x._p=new Promise(function(T,B){x.onload=T,x.onerror=B}),Dn(f,"link",s),n.state.loading|=4,qu(f,a.precedence,t),n.instance=f;case"script":return f=zs(a.src),(u=t.querySelector(sl(f)))?(n.instance=u,Ze(u),u):(s=a,(u=xi.get(f))&&(s=z({},a),sd(s,u)),t=t.ownerDocument||t,u=t.createElement("script"),Ze(u),Dn(u,"link",s),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,qu(s,a.precedence,t));return n.instance}function qu(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,f=u,x=0;x<s.length;x++){var T=s[x];if(T.dataset.precedence===n)f=T;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function rd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function sd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Yu=null;function Jv(t,n,a){if(Yu===null){var s=new Map,u=Yu=new Map;u.set(a,s)}else u=Yu,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[ke]||f[Nt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=t+x;var T=s.get(x);T?T.push(f):s.set(x,[f])}}return s}function od(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function WM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function $v(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function t_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function e_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function n_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=e_(n),t.suspenseyImages.push(n)),t=QM.bind(t),n.decode().then(t,t))}function ZM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Ps(s.href),f=n.querySelector(rl(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ol.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Ze(f);return}f=n.ownerDocument||n,s=Qv(s),(u=xi.get(u))&&rd(s,u),f=f.createElement("link"),Ze(f);var x=f;x._p=new Promise(function(T,B){x.onload=T,x.onerror=B}),Dn(f,"link",s),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ol.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Wu=0;function jM(t,n){return t.stylesheets&&t.count===0&&ju(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&ju(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Wu===0&&(Wu=62500*dM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ju(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Wu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function i_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)ju(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ol(){this.count--,i_(this)}function QM(){this.imgCount--,i_(this)}var Zu=null;function ju(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Zu=new Map,n.forEach(KM,t),Zu=null,ol.call(t))}function KM(t,n){if(!(n.state.loading&4)){var a=Zu.get(t);if(a)var s=a.get(null);else{a=new Map,Zu.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var x=u[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),s=x)}s&&a.set(null,s)}u=n.instance,x=u.getAttribute("data-precedence"),f=a.get(x)||s,f===s&&a.set(null,u),a.set(x,u),this.count++,s=ol.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Bs={$$typeof:ct,Provider:null,Consumer:null,_currentValue:xt,_currentValue2:xt,_threadCount:0};function JM(t,n,a,s,u,f,x,T,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Mo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mo(0),this.hiddenUpdates=Mo(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function a_(t,n,a,s,u,f,x,T,B,W,it,mt){return t=new JM(t,n,a,x,B,W,it,mt,T),n=1,f===!0&&(n|=24),f=Yn(3,null,null,n),t.current=f,f.stateNode=t,n=Mf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:s,isDehydrated:a,cache:n},Af(f),t}function r_(t){return t?(t=us,t):us}function s_(t,n,a,s,u,f){u=r_(u),s.context===null?s.context=u:s.pendingContext=u,s=Ga(n),s.payload={element:a},f=f===void 0?null:f,f!==null&&(s.callback=f),a=Va(t,s,n),a!==null&&(Qn(a,t,n),Io(a,t,n))}function o_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function ld(t,n){o_(t,n),(t=t.alternate)&&o_(t,n)}function l_(t){if(t.tag===13||t.tag===31){var n=xr(t,67108864);n!==null&&Qn(n,t,67108864),ld(t,67108864)}}function u_(t){if(t.tag===13||t.tag===31){var n=si();n=rt(n);var a=xr(t,n);a!==null&&Qn(a,t,n),ld(t,n)}}var Is=!0;function $M(t,n,a,s){var u=Rt.T;Rt.T=null;var f=ot.p;try{ot.p=2,ud(t,n,a,s)}finally{ot.p=f,Rt.T=u}}function tE(t,n,a,s){var u=Rt.T;Rt.T=null;var f=ot.p;try{ot.p=8,ud(t,n,a,s)}finally{ot.p=f,Rt.T=u}}function ud(t,n,a,s){if(Is){var u=cd(s);if(u===null)kh(t,n,s,Qu,a),f_(t,s);else if(nE(u,t,n,a,s))s.stopPropagation();else if(f_(t,s),n&4&&-1<eE.indexOf(t)){for(;u!==null;){var f=Qe(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=Pi(f.pendingLanes);if(x!==0){var T=f;for(T.pendingLanes|=2,T.entangledLanes|=2;x;){var B=1<<31-Ln(x);T.entanglements[1]|=B,x&=~B}Yi(f),(Le&6)===0&&(Pu=k()+500,tl(0))}}break;case 31:case 13:T=xr(f,2),T!==null&&Qn(T,f,2),Iu(),ld(f,2)}if(f=cd(s),f===null&&kh(t,n,s,Qu,a),f===u)break;u=f}u!==null&&s.stopPropagation()}else kh(t,n,s,null,a)}}function cd(t){return t=Zc(t),fd(t)}var Qu=null;function fd(t){if(Qu=null,t=Jt(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Qu=t,null}function c_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Gt()){case ht:return 2;case yt:return 8;case Vt:case Xt:return 32;case ue:return 268435456;default:return 32}default:return 32}}var hd=!1,tr=null,er=null,nr=null,ll=new Map,ul=new Map,ir=[],eE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function f_(t,n){switch(t){case"focusin":case"focusout":tr=null;break;case"dragenter":case"dragleave":er=null;break;case"mouseover":case"mouseout":nr=null;break;case"pointerover":case"pointerout":ll.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ul.delete(n.pointerId)}}function cl(t,n,a,s,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:f,targetContainers:[u]},n!==null&&(n=Qe(n),n!==null&&l_(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function nE(t,n,a,s,u){switch(n){case"focusin":return tr=cl(tr,t,n,a,s,u),!0;case"dragenter":return er=cl(er,t,n,a,s,u),!0;case"mouseover":return nr=cl(nr,t,n,a,s,u),!0;case"pointerover":var f=u.pointerId;return ll.set(f,cl(ll.get(f)||null,t,n,a,s,u)),!0;case"gotpointercapture":return f=u.pointerId,ul.set(f,cl(ul.get(f)||null,t,n,a,s,u)),!0}return!1}function h_(t){var n=Jt(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,bt(t.priority,function(){u_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,bt(t.priority,function(){u_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ku(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=cd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Wc=s,a.target.dispatchEvent(s),Wc=null}else return n=Qe(a),n!==null&&l_(n),t.blockedOn=a,!1;n.shift()}return!0}function d_(t,n,a){Ku(t)&&a.delete(n)}function iE(){hd=!1,tr!==null&&Ku(tr)&&(tr=null),er!==null&&Ku(er)&&(er=null),nr!==null&&Ku(nr)&&(nr=null),ll.forEach(d_),ul.forEach(d_)}function Ju(t,n){t.blockedOn===n&&(t.blockedOn=null,hd||(hd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,iE)))}var $u=null;function p_(t){$u!==t&&($u=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){$u===t&&($u=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],u=t[n+2];if(typeof s!="function"){if(fd(s||a)===null)continue;break}var f=Qe(a);f!==null&&(t.splice(n,3),n-=3,Wf(f,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function Fs(t){function n(B){return Ju(B,t)}tr!==null&&Ju(tr,t),er!==null&&Ju(er,t),nr!==null&&Ju(nr,t),ll.forEach(n),ul.forEach(n);for(var a=0;a<ir.length;a++){var s=ir[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<ir.length&&(a=ir[0],a.blockedOn===null);)h_(a),a.blockedOn===null&&ir.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],f=a[s+1],x=u[zt]||null;if(typeof f=="function")x||p_(a);else if(x){var T=null;if(f&&f.hasAttribute("formAction")){if(u=f,x=f[zt]||null)T=x.formAction;else if(fd(u)!==null)continue}else T=x.action;typeof T=="function"?a[s+1]=T:(a.splice(s,3),s-=3),p_(a)}}}function m_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return u=x})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function dd(t){this._internalRoot=t}tc.prototype.render=dd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=si();s_(a,s,t,n,null,null)},tc.prototype.unmount=dd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;s_(t.current,2,null,t,null,null),Iu(),n[ne]=null}};function tc(t){this._internalRoot=t}tc.prototype.unstable_scheduleHydration=function(t){if(t){var n=J();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ir.length&&n!==0&&n<ir[a].priority;a++);ir.splice(a,0,t),a===0&&h_(t)}};var g_=e.version;if(g_!=="19.3.1")throw Error(r(527,g_,"19.3.1"));ot.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=g(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var aE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Rt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ec=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ec.isDisabled&&ec.supportsFiber)try{Re=ec.inject(aE),We=ec}catch{}}return hl.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",u=r0,f=s0,x=o0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=a_(t,1,!1,null,null,a,s,null,u,f,x,m_),t[ne]=n.current,Xh(t),new dd(n)},hl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,u="",f=r0,x=s0,T=o0,B=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=a_(t,1,!0,n,a??null,s,u,B,f,x,T,m_),n.context=r_(null),a=n.current,s=si(),s=rt(s),u=Ga(s),u.callback=null,Va(a,u,s),a=s,n.current.lanes=a,gr(n,a),Yi(n),t[ne]=n.current,Xh(t),new tc(n)},hl.version="19.3.1",hl}var A_;function gE(){if(A_)return gd.exports;A_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),gd.exports=mE(),gd.exports}var vE=gE();const Lc=[{id:"70s-funk",title:"70s Funk",bpm:122,url:"./tracks/70s-funk.mp3",accent:"#ff5eb8"},{id:"french-house",title:"French House",bpm:124,url:"./tracks/french-house.mp3",accent:"#5e8dff"},{id:"city-pop",title:"80s City Pop",bpm:118,url:"./tracks/city-pop.mp3",accent:"#ff9b54"},{id:"85-tokyo-neon",title:"85 Tokyo Neon",bpm:121,url:"./tracks/85-tokyo-neon.mp3",accent:"#3be8ff"},{id:"italo-disco",title:"Italo Disco",bpm:126,url:"./tracks/italo-disco.mp3",accent:"#a970ff"}];class _E{constructor(){Wi(this,"g",null);Wi(this,"track",Lc[0]);Wi(this,"playing",!1);Wi(this,"muted",!1);Wi(this,"progress",0);Wi(this,"lastP",-1);Wi(this,"lastMuted",!1);Wi(this,"smoothBass",0);Wi(this,"peakBeat",0)}init(){if(this.g)return this.g;const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;const i=new e,r=new Audio;r.crossOrigin="anonymous",r.loop=!0,r.preload="auto",r.src=this.track.url;const l=i.createMediaElementSource(r),c=i.createGain(),h=i.createBiquadFilter(),d=i.createBiquadFilter();h.type=d.type="lowpass",h.frequency.value=185,d.frequency.value=210,h.Q.value=.85,d.Q.value=.65;const p=Math.floor(i.sampleRate*.65),g=i.createBuffer(2,p,i.sampleRate);for(let U=0;U<2;U++){const w=g.getChannelData(U);for(let V=0,O=0;V<p;V++)O+=.22*((Math.random()*2-1)*Math.pow(1-V/p,2.6)-O),w[V]=O*.58}const v=i.createConvolver();v.buffer=g;const m=i.createGain(),_=i.createGain(),S=i.createGain();S.gain.value=1e-4;const E=i.createDynamicsCompressor();E.threshold.value=-10,E.ratio.value=3;const A=i.createAnalyser();A.fftSize=256,A.smoothingTimeConstant=.55,l.connect(c).connect(h).connect(d),d.connect(m).connect(S),d.connect(v).connect(_).connect(S),S.connect(E).connect(A).connect(i.destination);const M=i.createGain();M.gain.value=.36,M.connect(i.destination);const y=i.createBuffer(1,Math.floor(i.sampleRate*.04),i.sampleRate),I=y.getChannelData(0);for(let U=0;U<I.length;U++)I[U]=Math.random()*2-1;return this.g={ctx:i,el:r,master:S,sw:c,f1:h,f2:d,dry:m,wet:_,foley:M,analyser:A,freq:new Uint8Array(new ArrayBuffer(A.frequencyBinCount)),noise:y},this.g}unlock(){const e=this.init();(e==null?void 0:e.ctx.state)==="suspended"&&e.ctx.resume().then(()=>{this.progress>.025&&!this.playing&&this.start(),this.lastP=-1,this.updateProgress(this.progress)})}setMuted(e){this.muted=e,this.updateProgress(this.progress)}selectTrack(e){const i=Lc.find(c=>c.id===e);if(!i||i.id===this.track.id)return;this.track=i;const r=this.init();if(!r)return;const l=r.ctx.currentTime;r.sw.gain.cancelScheduledValues(l),r.sw.gain.setValueAtTime(r.sw.gain.value,l),r.sw.gain.linearRampToValueAtTime(.001,l+.075),window.setTimeout(()=>{if(!this.g||this.track.id!==i.id)return;this.g.el.src=i.url,this.g.el.currentTime=0,(this.playing||this.progress>.025)&&(this.playing=!0,this.g.el.play().catch(()=>{}));const c=this.g.ctx.currentTime;this.g.sw.gain.cancelScheduledValues(c),this.g.sw.gain.setValueAtTime(.001,c),this.g.sw.gain.linearRampToValueAtTime(1,c+.14)},80)}updateProgress(e){this.progress=Math.max(0,Math.min(1,e)),this.progress>.025&&!this.playing&&this.g?this.start():this.progress<=.006&&this.playing&&this.stop();const i=this.g;if(!i||Math.abs(this.progress-this.lastP)<.001&&this.muted===this.lastMuted)return;this.lastP=this.progress,this.lastMuted=this.muted;const r=i.ctx.currentTime,l=Math.max(3200,i.ctx.sampleRate*.45),c=Math.min(185*Math.pow(100,Math.pow(this.progress,1.35)),l);i.f1.frequency.setTargetAtTime(c,r,.035),i.f2.frequency.setTargetAtTime(Math.min(c*1.12,l),r,.035),i.f1.Q.setTargetAtTime(.72+Math.sin(this.progress*Math.PI)*1.05,r,.035),i.wet.gain.setTargetAtTime(.14+Math.sin(this.progress*Math.PI)*.32,r,.035),i.dry.gain.setTargetAtTime(.7+this.progress*.28,r,.035),i.master.gain.setTargetAtTime(this.muted?1e-4:Math.max(1e-4,Math.pow(this.progress,.72)*.78),r,.035)}playSwitchClick(e){if(this.muted)return;const i=this.init();if(!i)return;i.ctx.state==="suspended"&&i.ctx.resume();const r=i.ctx.currentTime,l=i.ctx.createOscillator(),c=i.ctx.createGain();l.type="triangle",l.frequency.setValueAtTime(e?300:230,r),l.frequency.exponentialRampToValueAtTime(e?110:85,r+.05),c.gain.setValueAtTime(.001,r),c.gain.linearRampToValueAtTime(.24,r+.004),c.gain.exponentialRampToValueAtTime(.001,r+.07),l.connect(c).connect(i.foley),l.start(r),l.stop(r+.075);const h=i.ctx.createBufferSource();h.buffer=i.noise;const d=i.ctx.createBiquadFilter();d.type="bandpass",d.frequency.value=e?2300:1650,d.Q.value=3;const p=i.ctx.createGain();p.gain.setValueAtTime(.14,r),p.gain.exponentialRampToValueAtTime(.001,r+.02),h.connect(d).connect(p).connect(i.foley),h.start(r),h.stop(r+.024)}sampleBeatPulse(e){if(this.peakBeat*=Math.exp(-e*11.2),this.g&&this.playing&&!this.muted){this.g.analyser.getByteFrequencyData(this.g.freq);const i=(this.g.freq[0]*1.15+this.g.freq[1]+this.g.freq[2]*.55)/688.5,r=Math.min(1,Math.max(0,i-this.smoothBass*.88)*4.4+Math.max(0,i-.54)*1.45);this.smoothBass+=(i-this.smoothBass)*(1-Math.exp(-e*7.2)),r>this.peakBeat&&(this.peakBeat=r)}return Math.min(1,this.peakBeat)}injectVisualBeat(e=.9){e>this.peakBeat&&(this.peakBeat=e)}start(){!this.g||this.playing||(this.playing=!0,this.g.el.play().catch(()=>{this.playing=!1}))}stop(){var e;this.playing&&(this.playing=!1,(e=this.g)==null||e.el.pause())}dispose(){this.stop(),this.g&&(this.g.el.src="",this.g.ctx.close(),this.g=null)}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wp="174",xE=0,R_=1,yE=2,Nx=1,SE=2,Zi=3,dr=0,Kn=1,Qi=2,Ca=0,ao=1,tp=2,C_=3,w_=4,ME=5,Wr=100,EE=101,TE=102,bE=103,AE=104,RE=200,CE=201,wE=202,DE=203,ep=204,np=205,UE=206,NE=207,LE=208,OE=209,PE=210,zE=211,BE=212,IE=213,FE=214,ip=0,ap=1,rp=2,oo=3,sp=4,op=5,lp=6,up=7,Lx=0,HE=1,GE=2,hr=0,Ox=1,Px=2,zx=3,Bx=4,Ix=5,Zp=6,Fx=7,Hx=300,lo=301,uo=302,cp=303,fp=304,Bc=306,hp=1e3,jr=1001,dp=1002,Oi=1003,VE=1004,nc=1005,Ki=1006,yd=1007,Qr=1008,Da=1009,Gx=1010,Vx=1011,El=1012,jp=1013,Kr=1014,Aa=1015,Ji=1016,Qp=1017,Kp=1018,co=1020,Xx=35902,kx=1021,qx=1022,Li=1023,Yx=1024,Wx=1025,ro=1026,fo=1027,Zx=1028,Jp=1029,jx=1030,$p=1031,tm=1033,Rc=33776,Cc=33777,wc=33778,Dc=33779,pp=35840,mp=35841,gp=35842,vp=35843,_p=36196,xp=37492,yp=37496,Sp=37808,Mp=37809,Ep=37810,Tp=37811,bp=37812,Ap=37813,Rp=37814,Cp=37815,wp=37816,Dp=37817,Up=37818,Np=37819,Lp=37820,Op=37821,Uc=36492,Pp=36494,zp=36495,Qx=36283,Bp=36284,Ip=36285,Fp=36286,XE=3200,kE=3201,Kx=0,qE=1,fr="",ci="srgb",ho="srgb-linear",Oc="linear",Ie="srgb",Hs=7680,D_=519,YE=512,WE=513,ZE=514,Jx=515,jE=516,QE=517,KE=518,JE=519,U_=35044,N_="300 es",Ra=2e3,Pc=2001;class go{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let L_=1234567;const _l=Math.PI/180,Tl=180/Math.PI;function $r(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(zn[o&255]+zn[o>>8&255]+zn[o>>16&255]+zn[o>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[i&63|128]+zn[i>>8&255]+"-"+zn[i>>16&255]+zn[i>>24&255]+zn[r&255]+zn[r>>8&255]+zn[r>>16&255]+zn[r>>24&255]).toLowerCase()}function xe(o,e,i){return Math.max(e,Math.min(i,o))}function em(o,e){return(o%e+e)%e}function $E(o,e,i,r,l){return r+(o-e)*(l-r)/(i-e)}function tT(o,e,i){return o!==e?(i-o)/(e-o):0}function xl(o,e,i){return(1-i)*o+i*e}function eT(o,e,i,r){return xl(o,e,1-Math.exp(-i*r))}function nT(o,e=1){return e-Math.abs(em(o,e*2)-e)}function iT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function aT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function rT(o,e){return o+Math.floor(Math.random()*(e-o+1))}function sT(o,e){return o+Math.random()*(e-o)}function oT(o){return o*(.5-Math.random())}function lT(o){o!==void 0&&(L_=o);let e=L_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function uT(o){return o*_l}function cT(o){return o*Tl}function fT(o){return(o&o-1)===0&&o!==0}function hT(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function dT(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function pT(o,e,i,r,l){const c=Math.cos,h=Math.sin,d=c(i/2),p=h(i/2),g=c((e+r)/2),v=h((e+r)/2),m=c((e-r)/2),_=h((e-r)/2),S=c((r-e)/2),E=h((r-e)/2);switch(l){case"XYX":o.set(d*v,p*m,p*_,d*g);break;case"YZY":o.set(p*_,d*v,p*m,d*g);break;case"ZXZ":o.set(p*m,p*_,d*v,d*g);break;case"XZX":o.set(d*v,p*E,p*S,d*g);break;case"YXY":o.set(p*S,d*v,p*E,d*g);break;case"ZYZ":o.set(p*E,p*S,d*v,d*g);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function eo(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Vn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Br={DEG2RAD:_l,RAD2DEG:Tl,generateUUID:$r,clamp:xe,euclideanModulo:em,mapLinear:$E,inverseLerp:tT,lerp:xl,damp:eT,pingpong:nT,smoothstep:iT,smootherstep:aT,randInt:rT,randFloat:sT,randFloatSpread:oT,seededRandom:lT,degToRad:uT,radToDeg:cT,isPowerOfTwo:fT,ceilPowerOfTwo:hT,floorPowerOfTwo:dT,setQuaternionFromProperEuler:pT,normalize:Vn,denormalize:eo};class Lt{constructor(e=0,i=0){Lt.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=xe(this.x,e.x,i.x),this.y=xe(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=xe(this.x,e,i),this.y=xe(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(xe(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(xe(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*r-h*l+e.x,this.y=c*l+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class me{constructor(e,i,r,l,c,h,d,p,g){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,h,d,p,g)}set(e,i,r,l,c,h,d,p,g){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=c,v[5]=p,v[6]=r,v[7]=h,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,h=r[0],d=r[3],p=r[6],g=r[1],v=r[4],m=r[7],_=r[2],S=r[5],E=r[8],A=l[0],M=l[3],y=l[6],I=l[1],U=l[4],w=l[7],V=l[2],O=l[5],z=l[8];return c[0]=h*A+d*I+p*V,c[3]=h*M+d*U+p*O,c[6]=h*y+d*w+p*z,c[1]=g*A+v*I+m*V,c[4]=g*M+v*U+m*O,c[7]=g*y+v*w+m*z,c[2]=_*A+S*I+E*V,c[5]=_*M+S*U+E*O,c[8]=_*y+S*w+E*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8];return i*h*v-i*d*g-r*c*v+r*d*p+l*c*g-l*h*p}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8],m=v*h-d*g,_=d*p-v*c,S=g*c-h*p,E=i*m+r*_+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=m*A,e[1]=(l*g-v*r)*A,e[2]=(d*r-l*h)*A,e[3]=_*A,e[4]=(v*i-l*p)*A,e[5]=(l*c-d*i)*A,e[6]=S*A,e[7]=(r*p-g*i)*A,e[8]=(h*i-r*c)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,c,h,d){const p=Math.cos(c),g=Math.sin(c);return this.set(r*p,r*g,-r*(p*h+g*d)+h+e,-l*g,l*p,-l*(-g*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Sd.makeScale(e,i)),this}rotate(e){return this.premultiply(Sd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Sd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Sd=new me;function $x(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function zc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function mT(){const o=zc("canvas");return o.style.display="block",o}const O_={};function kr(o){o in O_||(O_[o]=!0,console.warn(o))}function gT(o,e,i){return new Promise(function(r,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}function vT(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function _T(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const P_=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),z_=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xT(){const o={enabled:!0,workingColorSpace:ho,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===Ie&&(l.r=wa(l.r),l.g=wa(l.g),l.b=wa(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ie&&(l.r=so(l.r),l.g=so(l.g),l.b=so(l.b))),l},fromWorkingColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},toWorkingColorSpace:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===fr?Oc:this.spaces[l].transfer},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[ho]:{primaries:e,whitePoint:r,transfer:Oc,toXYZ:P_,fromXYZ:z_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:e,whitePoint:r,transfer:Ie,toXYZ:P_,fromXYZ:z_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}}),o}const Ue=xT();function wa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function so(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Gs;class yT{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gs===void 0&&(Gs=zc("canvas")),Gs.width=e.width,Gs.height=e.height;const r=Gs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Gs}return i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=zc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=wa(c[h]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(wa(i[r]/255)*255):i[r]=wa(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ST=0;class nm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ST++}),this.uuid=$r(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(Md(l[h].image)):c.push(Md(l[h]))}else c=Md(l);r.url=c}return i||(e.images[this.uuid]=r),r}}function Md(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?yT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let MT=0;class Jn extends go{constructor(e=Jn.DEFAULT_IMAGE,i=Jn.DEFAULT_MAPPING,r=jr,l=jr,c=Ki,h=Qr,d=Li,p=Da,g=Jn.DEFAULT_ANISOTROPY,v=fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:MT++}),this.uuid=$r(),this.name="",this.source=new nm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hp:e.x=e.x-Math.floor(e.x);break;case jr:e.x=e.x<0?0:1;break;case dp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hp:e.y=e.y-Math.floor(e.y);break;case jr:e.y=e.y<0?0:1;break;case dp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=Hx;Jn.DEFAULT_ANISOTROPY=1;class rn{constructor(e=0,i=0,r=0,l=1){rn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,c;const p=e.elements,g=p[0],v=p[4],m=p[8],_=p[1],S=p[5],E=p[9],A=p[2],M=p[6],y=p[10];if(Math.abs(v-_)<.01&&Math.abs(m-A)<.01&&Math.abs(E-M)<.01){if(Math.abs(v+_)<.1&&Math.abs(m+A)<.1&&Math.abs(E+M)<.1&&Math.abs(g+S+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(g+1)/2,w=(S+1)/2,V=(y+1)/2,O=(v+_)/4,z=(m+A)/4,G=(E+M)/4;return U>w&&U>V?U<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(U),l=O/r,c=z/r):w>V?w<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(w),r=O/l,c=G/l):V<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(V),r=z/c,l=G/c),this.set(r,l,c,i),this}let I=Math.sqrt((M-E)*(M-E)+(m-A)*(m-A)+(_-v)*(_-v));return Math.abs(I)<.001&&(I=1),this.x=(M-E)/I,this.y=(m-A)/I,this.z=(_-v)/I,this.w=Math.acos((g+S+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=xe(this.x,e.x,i.x),this.y=xe(this.y,e.y,i.y),this.z=xe(this.z,e.z,i.z),this.w=xe(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=xe(this.x,e,i),this.y=xe(this.y,e,i),this.z=xe(this.z,e,i),this.w=xe(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(xe(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ET extends go{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new rn(0,0,e,i),this.scissorTest=!1,this.viewport=new rn(0,0,e,i);const l={width:e,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const c=new Jn(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);c.flipY=!1,c.generateMipmaps=r.generateMipmaps,c.internalFormat=r.internalFormat,this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new nm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mi extends ET{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class ty extends Jn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class TT extends Jn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wl{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,c,h,d){let p=r[l+0],g=r[l+1],v=r[l+2],m=r[l+3];const _=c[h+0],S=c[h+1],E=c[h+2],A=c[h+3];if(d===0){e[i+0]=p,e[i+1]=g,e[i+2]=v,e[i+3]=m;return}if(d===1){e[i+0]=_,e[i+1]=S,e[i+2]=E,e[i+3]=A;return}if(m!==A||p!==_||g!==S||v!==E){let M=1-d;const y=p*_+g*S+v*E+m*A,I=y>=0?1:-1,U=1-y*y;if(U>Number.EPSILON){const V=Math.sqrt(U),O=Math.atan2(V,y*I);M=Math.sin(M*O)/V,d=Math.sin(d*O)/V}const w=d*I;if(p=p*M+_*w,g=g*M+S*w,v=v*M+E*w,m=m*M+A*w,M===1-d){const V=1/Math.sqrt(p*p+g*g+v*v+m*m);p*=V,g*=V,v*=V,m*=V}}e[i]=p,e[i+1]=g,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,r,l,c,h){const d=r[l],p=r[l+1],g=r[l+2],v=r[l+3],m=c[h],_=c[h+1],S=c[h+2],E=c[h+3];return e[i]=d*E+v*m+p*S-g*_,e[i+1]=p*E+v*_+g*m-d*S,e[i+2]=g*E+v*S+d*_-p*m,e[i+3]=v*E-d*m-p*_-g*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,p=Math.sin,g=d(r/2),v=d(l/2),m=d(c/2),_=p(r/2),S=p(l/2),E=p(c/2);switch(h){case"XYZ":this._x=_*v*m+g*S*E,this._y=g*S*m-_*v*E,this._z=g*v*E+_*S*m,this._w=g*v*m-_*S*E;break;case"YXZ":this._x=_*v*m+g*S*E,this._y=g*S*m-_*v*E,this._z=g*v*E-_*S*m,this._w=g*v*m+_*S*E;break;case"ZXY":this._x=_*v*m-g*S*E,this._y=g*S*m+_*v*E,this._z=g*v*E+_*S*m,this._w=g*v*m-_*S*E;break;case"ZYX":this._x=_*v*m-g*S*E,this._y=g*S*m+_*v*E,this._z=g*v*E-_*S*m,this._w=g*v*m+_*S*E;break;case"YZX":this._x=_*v*m+g*S*E,this._y=g*S*m+_*v*E,this._z=g*v*E-_*S*m,this._w=g*v*m-_*S*E;break;case"XZY":this._x=_*v*m-g*S*E,this._y=g*S*m-_*v*E,this._z=g*v*E+_*S*m,this._w=g*v*m+_*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],c=i[8],h=i[1],d=i[5],p=i[9],g=i[2],v=i[6],m=i[10],_=r+d+m;if(_>0){const S=.5/Math.sqrt(_+1);this._w=.25/S,this._x=(v-p)*S,this._y=(c-g)*S,this._z=(h-l)*S}else if(r>d&&r>m){const S=2*Math.sqrt(1+r-d-m);this._w=(v-p)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(c+g)/S}else if(d>m){const S=2*Math.sqrt(1+d-r-m);this._w=(c-g)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(p+v)/S}else{const S=2*Math.sqrt(1+m-r-d);this._w=(h-l)/S,this._x=(c+g)/S,this._y=(p+v)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xe(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,c=e._z,h=e._w,d=i._x,p=i._y,g=i._z,v=i._w;return this._x=r*v+h*d+l*g-c*p,this._y=l*v+h*p+c*d-r*g,this._z=c*v+h*g+r*p-l*d,this._w=h*v-r*d-l*p-c*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,l=this._y,c=this._z,h=this._w;let d=h*e._w+r*e._x+l*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=l,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*r+i*this._x,this._y=S*l+i*this._y,this._z=S*c+i*this._z,this.normalize(),this}const g=Math.sqrt(p),v=Math.atan2(g,d),m=Math.sin((1-i)*v)/g,_=Math.sin(i*v)/g;return this._w=h*m+this._w*_,this._x=r*m+this._x*_,this._y=l*m+this._y*_,this._z=c*m+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(e=0,i=0,r=0){$.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(B_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(B_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,c=e.x,h=e.y,d=e.z,p=e.w,g=2*(h*l-d*r),v=2*(d*i-c*l),m=2*(c*r-h*i);return this.x=i+p*g+h*m-d*v,this.y=r+p*v+d*g-c*m,this.z=l+p*m+c*v-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=xe(this.x,e.x,i.x),this.y=xe(this.y,e.y,i.y),this.z=xe(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=xe(this.x,e,i),this.y=xe(this.y,e,i),this.z=xe(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(xe(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,c=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*h-r*p,this.z=r*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Ed.copy(this).projectOnVector(e),this.sub(Ed)}reflect(e){return this.sub(Ed.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(xe(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ed=new $,B_=new wl;class Dl{constructor(e=new $(1/0,1/0,1/0),i=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(wi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(wi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=wi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,wi):wi.fromBufferAttribute(c,h),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ic.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ic.copy(r.boundingBox)),ic.applyMatrix4(e.matrixWorld),this.union(ic)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dl),ac.subVectors(this.max,dl),Vs.subVectors(e.a,dl),Xs.subVectors(e.b,dl),ks.subVectors(e.c,dl),rr.subVectors(Xs,Vs),sr.subVectors(ks,Xs),Ir.subVectors(Vs,ks);let i=[0,-rr.z,rr.y,0,-sr.z,sr.y,0,-Ir.z,Ir.y,rr.z,0,-rr.x,sr.z,0,-sr.x,Ir.z,0,-Ir.x,-rr.y,rr.x,0,-sr.y,sr.x,0,-Ir.y,Ir.x,0];return!Td(i,Vs,Xs,ks,ac)||(i=[1,0,0,0,1,0,0,0,1],!Td(i,Vs,Xs,ks,ac))?!1:(rc.crossVectors(rr,sr),i=[rc.x,rc.y,rc.z],Td(i,Vs,Xs,ks,ac))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Sa=[new $,new $,new $,new $,new $,new $,new $,new $],wi=new $,ic=new Dl,Vs=new $,Xs=new $,ks=new $,rr=new $,sr=new $,Ir=new $,dl=new $,ac=new $,rc=new $,Fr=new $;function Td(o,e,i,r,l){for(let c=0,h=o.length-3;c<=h;c+=3){Fr.fromArray(o,c);const d=l.x*Math.abs(Fr.x)+l.y*Math.abs(Fr.y)+l.z*Math.abs(Fr.z),p=e.dot(Fr),g=i.dot(Fr),v=r.dot(Fr);if(Math.max(-Math.max(p,g,v),Math.min(p,g,v))>d)return!1}return!0}const bT=new Dl,pl=new $,bd=new $;class im{constructor(e=new $,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):bT.setFromPoints(e).getCenter(r);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pl.subVectors(e,this.center);const i=pl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(pl,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pl.copy(e.center).add(bd)),this.expandByPoint(pl.copy(e.center).sub(bd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ma=new $,Ad=new $,sc=new $,or=new $,Rd=new $,oc=new $,Cd=new $;class AT{constructor(e=new $,i=new $(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ma)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Ma.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Ma.copy(this.origin).addScaledVector(this.direction,i),Ma.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Ad.copy(e).add(i).multiplyScalar(.5),sc.copy(i).sub(e).normalize(),or.copy(this.origin).sub(Ad);const c=e.distanceTo(i)*.5,h=-this.direction.dot(sc),d=or.dot(this.direction),p=-or.dot(sc),g=or.lengthSq(),v=Math.abs(1-h*h);let m,_,S,E;if(v>0)if(m=h*p-d,_=h*d-p,E=c*v,m>=0)if(_>=-E)if(_<=E){const A=1/v;m*=A,_*=A,S=m*(m+h*_+2*d)+_*(h*m+_+2*p)+g}else _=c,m=Math.max(0,-(h*_+d)),S=-m*m+_*(_+2*p)+g;else _=-c,m=Math.max(0,-(h*_+d)),S=-m*m+_*(_+2*p)+g;else _<=-E?(m=Math.max(0,-(-h*c+d)),_=m>0?-c:Math.min(Math.max(-c,-p),c),S=-m*m+_*(_+2*p)+g):_<=E?(m=0,_=Math.min(Math.max(-c,-p),c),S=_*(_+2*p)+g):(m=Math.max(0,-(h*c+d)),_=m>0?c:Math.min(Math.max(-c,-p),c),S=-m*m+_*(_+2*p)+g);else _=h>0?-c:c,m=Math.max(0,-(h*_+d)),S=-m*m+_*(_+2*p)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Ad).addScaledVector(sc,_),S}intersectSphere(e,i){Ma.subVectors(e.center,this.origin);const r=Ma.dot(this.direction),l=Ma.dot(Ma)-r*r,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=r-h,p=r+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,c,h,d,p;const g=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,_=this.origin;return g>=0?(r=(e.min.x-_.x)*g,l=(e.max.x-_.x)*g):(r=(e.max.x-_.x)*g,l=(e.min.x-_.x)*g),v>=0?(c=(e.min.y-_.y)*v,h=(e.max.y-_.y)*v):(c=(e.max.y-_.y)*v,h=(e.min.y-_.y)*v),r>h||c>l||((c>r||isNaN(r))&&(r=c),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-_.z)*m,p=(e.max.z-_.z)*m):(d=(e.max.z-_.z)*m,p=(e.min.z-_.z)*m),r>p||d>l)||((d>r||r!==r)&&(r=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,Ma)!==null}intersectTriangle(e,i,r,l,c){Rd.subVectors(i,e),oc.subVectors(r,e),Cd.crossVectors(Rd,oc);let h=this.direction.dot(Cd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;or.subVectors(this.origin,e);const p=d*this.direction.dot(oc.crossVectors(or,oc));if(p<0)return null;const g=d*this.direction.dot(Rd.cross(or));if(g<0||p+g>h)return null;const v=-d*or.dot(Cd);return v<0?null:this.at(v/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tn{constructor(e,i,r,l,c,h,d,p,g,v,m,_,S,E,A,M){tn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,h,d,p,g,v,m,_,S,E,A,M)}set(e,i,r,l,c,h,d,p,g,v,m,_,S,E,A,M){const y=this.elements;return y[0]=e,y[4]=i,y[8]=r,y[12]=l,y[1]=c,y[5]=h,y[9]=d,y[13]=p,y[2]=g,y[6]=v,y[10]=m,y[14]=_,y[3]=S,y[7]=E,y[11]=A,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tn().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/qs.setFromMatrixColumn(e,0).length(),c=1/qs.setFromMatrixColumn(e,1).length(),h=1/qs.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,c=e.z,h=Math.cos(r),d=Math.sin(r),p=Math.cos(l),g=Math.sin(l),v=Math.cos(c),m=Math.sin(c);if(e.order==="XYZ"){const _=h*v,S=h*m,E=d*v,A=d*m;i[0]=p*v,i[4]=-p*m,i[8]=g,i[1]=S+E*g,i[5]=_-A*g,i[9]=-d*p,i[2]=A-_*g,i[6]=E+S*g,i[10]=h*p}else if(e.order==="YXZ"){const _=p*v,S=p*m,E=g*v,A=g*m;i[0]=_+A*d,i[4]=E*d-S,i[8]=h*g,i[1]=h*m,i[5]=h*v,i[9]=-d,i[2]=S*d-E,i[6]=A+_*d,i[10]=h*p}else if(e.order==="ZXY"){const _=p*v,S=p*m,E=g*v,A=g*m;i[0]=_-A*d,i[4]=-h*m,i[8]=E+S*d,i[1]=S+E*d,i[5]=h*v,i[9]=A-_*d,i[2]=-h*g,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const _=h*v,S=h*m,E=d*v,A=d*m;i[0]=p*v,i[4]=E*g-S,i[8]=_*g+A,i[1]=p*m,i[5]=A*g+_,i[9]=S*g-E,i[2]=-g,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const _=h*p,S=h*g,E=d*p,A=d*g;i[0]=p*v,i[4]=A-_*m,i[8]=E*m+S,i[1]=m,i[5]=h*v,i[9]=-d*v,i[2]=-g*v,i[6]=S*m+E,i[10]=_-A*m}else if(e.order==="XZY"){const _=h*p,S=h*g,E=d*p,A=d*g;i[0]=p*v,i[4]=-m,i[8]=g*v,i[1]=_*m+A,i[5]=h*v,i[9]=S*m-E,i[2]=E*m-S,i[6]=d*v,i[10]=A*m+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(RT,e,CT)}lookAt(e,i,r){const l=this.elements;return li.subVectors(e,i),li.lengthSq()===0&&(li.z=1),li.normalize(),lr.crossVectors(r,li),lr.lengthSq()===0&&(Math.abs(r.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),lr.crossVectors(r,li)),lr.normalize(),lc.crossVectors(li,lr),l[0]=lr.x,l[4]=lc.x,l[8]=li.x,l[1]=lr.y,l[5]=lc.y,l[9]=li.y,l[2]=lr.z,l[6]=lc.z,l[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,h=r[0],d=r[4],p=r[8],g=r[12],v=r[1],m=r[5],_=r[9],S=r[13],E=r[2],A=r[6],M=r[10],y=r[14],I=r[3],U=r[7],w=r[11],V=r[15],O=l[0],z=l[4],G=l[8],L=l[12],R=l[1],F=l[5],ft=l[9],K=l[13],ut=l[2],ct=l[6],X=l[10],at=l[14],Q=l[3],St=l[7],Et=l[11],wt=l[15];return c[0]=h*O+d*R+p*ut+g*Q,c[4]=h*z+d*F+p*ct+g*St,c[8]=h*G+d*ft+p*X+g*Et,c[12]=h*L+d*K+p*at+g*wt,c[1]=v*O+m*R+_*ut+S*Q,c[5]=v*z+m*F+_*ct+S*St,c[9]=v*G+m*ft+_*X+S*Et,c[13]=v*L+m*K+_*at+S*wt,c[2]=E*O+A*R+M*ut+y*Q,c[6]=E*z+A*F+M*ct+y*St,c[10]=E*G+A*ft+M*X+y*Et,c[14]=E*L+A*K+M*at+y*wt,c[3]=I*O+U*R+w*ut+V*Q,c[7]=I*z+U*F+w*ct+V*St,c[11]=I*G+U*ft+w*X+V*Et,c[15]=I*L+U*K+w*at+V*wt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],c=e[12],h=e[1],d=e[5],p=e[9],g=e[13],v=e[2],m=e[6],_=e[10],S=e[14],E=e[3],A=e[7],M=e[11],y=e[15];return E*(+c*p*m-l*g*m-c*d*_+r*g*_+l*d*S-r*p*S)+A*(+i*p*S-i*g*_+c*h*_-l*h*S+l*g*v-c*p*v)+M*(+i*g*m-i*d*S-c*h*m+r*h*S+c*d*v-r*g*v)+y*(-l*d*v-i*p*m+i*d*_+l*h*m-r*h*_+r*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8],m=e[9],_=e[10],S=e[11],E=e[12],A=e[13],M=e[14],y=e[15],I=m*M*g-A*_*g+A*p*S-d*M*S-m*p*y+d*_*y,U=E*_*g-v*M*g-E*p*S+h*M*S+v*p*y-h*_*y,w=v*A*g-E*m*g+E*d*S-h*A*S-v*d*y+h*m*y,V=E*m*p-v*A*p-E*d*_+h*A*_+v*d*M-h*m*M,O=i*I+r*U+l*w+c*V;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/O;return e[0]=I*z,e[1]=(A*_*c-m*M*c-A*l*S+r*M*S+m*l*y-r*_*y)*z,e[2]=(d*M*c-A*p*c+A*l*g-r*M*g-d*l*y+r*p*y)*z,e[3]=(m*p*c-d*_*c-m*l*g+r*_*g+d*l*S-r*p*S)*z,e[4]=U*z,e[5]=(v*M*c-E*_*c+E*l*S-i*M*S-v*l*y+i*_*y)*z,e[6]=(E*p*c-h*M*c-E*l*g+i*M*g+h*l*y-i*p*y)*z,e[7]=(h*_*c-v*p*c+v*l*g-i*_*g-h*l*S+i*p*S)*z,e[8]=w*z,e[9]=(E*m*c-v*A*c-E*r*S+i*A*S+v*r*y-i*m*y)*z,e[10]=(h*A*c-E*d*c+E*r*g-i*A*g-h*r*y+i*d*y)*z,e[11]=(v*d*c-h*m*c-v*r*g+i*m*g+h*r*S-i*d*S)*z,e[12]=V*z,e[13]=(v*A*l-E*m*l+E*r*_-i*A*_-v*r*M+i*m*M)*z,e[14]=(E*d*l-h*A*l-E*r*p+i*A*p+h*r*M-i*d*M)*z,e[15]=(h*m*l-v*d*l+v*r*p-i*m*p-h*r*_+i*d*_)*z,this}scale(e){const i=this.elements,r=e.x,l=e.y,c=e.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,h=e.x,d=e.y,p=e.z,g=c*h,v=c*d;return this.set(g*h+r,g*d-l*p,g*p+l*d,0,g*d+l*p,v*d+r,v*p-l*h,0,g*p-l*d,v*p+l*h,c*p*p+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,c,h){return this.set(1,r,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,c=i._x,h=i._y,d=i._z,p=i._w,g=c+c,v=h+h,m=d+d,_=c*g,S=c*v,E=c*m,A=h*v,M=h*m,y=d*m,I=p*g,U=p*v,w=p*m,V=r.x,O=r.y,z=r.z;return l[0]=(1-(A+y))*V,l[1]=(S+w)*V,l[2]=(E-U)*V,l[3]=0,l[4]=(S-w)*O,l[5]=(1-(_+y))*O,l[6]=(M+I)*O,l[7]=0,l[8]=(E+U)*z,l[9]=(M-I)*z,l[10]=(1-(_+A))*z,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let c=qs.set(l[0],l[1],l[2]).length();const h=qs.set(l[4],l[5],l[6]).length(),d=qs.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Di.copy(this);const g=1/c,v=1/h,m=1/d;return Di.elements[0]*=g,Di.elements[1]*=g,Di.elements[2]*=g,Di.elements[4]*=v,Di.elements[5]*=v,Di.elements[6]*=v,Di.elements[8]*=m,Di.elements[9]*=m,Di.elements[10]*=m,i.setFromRotationMatrix(Di),r.x=c,r.y=h,r.z=d,this}makePerspective(e,i,r,l,c,h,d=Ra){const p=this.elements,g=2*c/(i-e),v=2*c/(r-l),m=(i+e)/(i-e),_=(r+l)/(r-l);let S,E;if(d===Ra)S=-(h+c)/(h-c),E=-2*h*c/(h-c);else if(d===Pc)S=-h/(h-c),E=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=v,p[9]=_,p[13]=0,p[2]=0,p[6]=0,p[10]=S,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,l,c,h,d=Ra){const p=this.elements,g=1/(i-e),v=1/(r-l),m=1/(h-c),_=(i+e)*g,S=(r+l)*v;let E,A;if(d===Ra)E=(h+c)*m,A=-2*m;else if(d===Pc)E=c*m,A=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-_,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-S,p[2]=0,p[6]=0,p[10]=A,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const qs=new $,Di=new tn,RT=new $(0,0,0),CT=new $(1,1,1),lr=new $,lc=new $,li=new $,I_=new tn,F_=new wl;class ta{constructor(e=0,i=0,r=0,l=ta.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],p=l[1],g=l[5],v=l[9],m=l[2],_=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,S),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(_,g),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-m,c),this._z=0);break;case"ZXY":this._x=Math.asin(xe(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-m,S),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-xe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(_,S),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(xe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-m,c)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(_,g),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return I_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(I_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return F_.setFromEuler(this),this.setFromQuaternion(F_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ta.DEFAULT_ORDER="XYZ";class ey{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let wT=0;const H_=new $,Ys=new wl,Ea=new tn,uc=new $,ml=new $,DT=new $,UT=new wl,G_=new $(1,0,0),V_=new $(0,1,0),X_=new $(0,0,1),k_={type:"added"},NT={type:"removed"},Ws={type:"childadded",child:null},wd={type:"childremoved",child:null};class Nn extends go{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wT++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nn.DEFAULT_UP.clone();const e=new $,i=new ta,r=new wl,l=new $(1,1,1);function c(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new tn},normalMatrix:{value:new me}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=Nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ey,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Ys.setFromAxisAngle(e,i),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,i){return Ys.setFromAxisAngle(e,i),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(G_,e)}rotateY(e){return this.rotateOnAxis(V_,e)}rotateZ(e){return this.rotateOnAxis(X_,e)}translateOnAxis(e,i){return H_.copy(e).applyQuaternion(this.quaternion),this.position.add(H_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(G_,e)}translateY(e){return this.translateOnAxis(V_,e)}translateZ(e){return this.translateOnAxis(X_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ea.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?uc.copy(e):uc.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),ml.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ea.lookAt(ml,uc,this.up):Ea.lookAt(uc,ml,this.up),this.quaternion.setFromRotationMatrix(Ea),l&&(Ea.extractRotation(l.matrixWorld),Ys.setFromRotationMatrix(Ea),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(k_),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(NT),wd.child=e,this.dispatchEvent(wd),wd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ea.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ea.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ea),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(k_),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,e,DT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,UT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let g=0,v=p.length;g<v;g++){const m=p[g];c(e.shapes,m)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,g=this.material.length;p<g;p++)d.push(c(e.materials,this.material[p]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),g=h(e.textures),v=h(e.images),m=h(e.shapes),_=h(e.skeletons),S=h(e.animations),E=h(e.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),g.length>0&&(r.textures=g),v.length>0&&(r.images=v),m.length>0&&(r.shapes=m),_.length>0&&(r.skeletons=_),S.length>0&&(r.animations=S),E.length>0&&(r.nodes=E)}return r.object=l,r;function h(d){const p=[];for(const g in d){const v=d[g];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}Nn.DEFAULT_UP=new $(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ui=new $,Ta=new $,Dd=new $,ba=new $,Zs=new $,js=new $,q_=new $,Ud=new $,Nd=new $,Ld=new $,Od=new rn,Pd=new rn,zd=new rn;class Ni{constructor(e=new $,i=new $,r=new $){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Ui.subVectors(e,i),l.cross(Ui);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,r,l,c){Ui.subVectors(l,i),Ta.subVectors(r,i),Dd.subVectors(e,i);const h=Ui.dot(Ui),d=Ui.dot(Ta),p=Ui.dot(Dd),g=Ta.dot(Ta),v=Ta.dot(Dd),m=h*g-d*d;if(m===0)return c.set(0,0,0),null;const _=1/m,S=(g*p-d*v)*_,E=(h*v-d*p)*_;return c.set(1-S-E,E,S)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,ba)===null?!1:ba.x>=0&&ba.y>=0&&ba.x+ba.y<=1}static getInterpolation(e,i,r,l,c,h,d,p){return this.getBarycoord(e,i,r,l,ba)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,ba.x),p.addScaledVector(h,ba.y),p.addScaledVector(d,ba.z),p)}static getInterpolatedAttribute(e,i,r,l,c,h){return Od.setScalar(0),Pd.setScalar(0),zd.setScalar(0),Od.fromBufferAttribute(e,i),Pd.fromBufferAttribute(e,r),zd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Od,c.x),h.addScaledVector(Pd,c.y),h.addScaledVector(zd,c.z),h}static isFrontFacing(e,i,r,l){return Ui.subVectors(r,i),Ta.subVectors(e,i),Ui.cross(Ta).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),Ta.subVectors(this.a,this.b),Ui.cross(Ta).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ni.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,c){return Ni.getInterpolation(e,this.a,this.b,this.c,i,r,l,c)}containsPoint(e){return Ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,c=this.c;let h,d;Zs.subVectors(l,r),js.subVectors(c,r),Ud.subVectors(e,r);const p=Zs.dot(Ud),g=js.dot(Ud);if(p<=0&&g<=0)return i.copy(r);Nd.subVectors(e,l);const v=Zs.dot(Nd),m=js.dot(Nd);if(v>=0&&m<=v)return i.copy(l);const _=p*m-v*g;if(_<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(r).addScaledVector(Zs,h);Ld.subVectors(e,c);const S=Zs.dot(Ld),E=js.dot(Ld);if(E>=0&&S<=E)return i.copy(c);const A=S*g-p*E;if(A<=0&&g>=0&&E<=0)return d=g/(g-E),i.copy(r).addScaledVector(js,d);const M=v*E-S*m;if(M<=0&&m-v>=0&&S-E>=0)return q_.subVectors(c,l),d=(m-v)/(m-v+(S-E)),i.copy(l).addScaledVector(q_,d);const y=1/(M+A+_);return h=A*y,d=_*y,i.copy(r).addScaledVector(Zs,h).addScaledVector(js,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ny={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ur={h:0,s:0,l:0},cc={h:0,s:0,l:0};function Bd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class ce{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ue.toWorkingColorSpace(this,i),this}setRGB(e,i,r,l=Ue.workingColorSpace){return this.r=e,this.g=i,this.b=r,Ue.toWorkingColorSpace(this,l),this}setHSL(e,i,r,l=Ue.workingColorSpace){if(e=em(e,1),i=xe(i,0,1),r=xe(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,h=2*r-c;this.r=Bd(h,c,e+1/3),this.g=Bd(h,c,e),this.b=Bd(h,c,e-1/3)}return Ue.toWorkingColorSpace(this,l),this}setStyle(e,i=ci){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ci){const r=ny[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wa(e.r),this.g=wa(e.g),this.b=wa(e.b),this}copyLinearToSRGB(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ci){return Ue.fromWorkingColorSpace(Bn.copy(this),e),Math.round(xe(Bn.r*255,0,255))*65536+Math.round(xe(Bn.g*255,0,255))*256+Math.round(xe(Bn.b*255,0,255))}getHexString(e=ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ue.workingColorSpace){Ue.fromWorkingColorSpace(Bn.copy(this),i);const r=Bn.r,l=Bn.g,c=Bn.b,h=Math.max(r,l,c),d=Math.min(r,l,c);let p,g;const v=(d+h)/2;if(d===h)p=0,g=0;else{const m=h-d;switch(g=v<=.5?m/(h+d):m/(2-h-d),h){case r:p=(l-c)/m+(l<c?6:0);break;case l:p=(c-r)/m+2;break;case c:p=(r-l)/m+4;break}p/=6}return e.h=p,e.s=g,e.l=v,e}getRGB(e,i=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(Bn.copy(this),i),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=ci){Ue.fromWorkingColorSpace(Bn.copy(this),e);const i=Bn.r,r=Bn.g,l=Bn.b;return e!==ci?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(ur),this.setHSL(ur.h+e,ur.s+i,ur.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(ur),e.getHSL(cc);const r=xl(ur.h,cc.h,i),l=xl(ur.s,cc.s,i),c=xl(ur.l,cc.l,i);return this.setHSL(r,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new ce;ce.NAMES=ny;let LT=0;class Ul extends go{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:LT++}),this.uuid=$r(),this.name="",this.type="Material",this.blending=ao,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ep,this.blendDst=np,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=D_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ao&&(r.blending=this.blending),this.side!==dr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==ep&&(r.blendSrc=this.blendSrc),this.blendDst!==np&&(r.blendDst=this.blendDst),this.blendEquation!==Wr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==oo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==D_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(r.textures=c),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ic extends Ul{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.combine=Lx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new $,fc=new Lt;let OT=0;class $i{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:OT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=U_,this.updateRanges=[],this.gpuType=Aa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)fc.fromBufferAttribute(this,i),fc.applyMatrix3(e),this.setXY(i,fc.x,fc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix3(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix4(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)hn.fromBufferAttribute(this,i),hn.applyNormalMatrix(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)hn.fromBufferAttribute(this,i),hn.transformDirection(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=eo(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Vn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=eo(i,this.array)),i}setX(e,i){return this.normalized&&(i=Vn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=eo(i,this.array)),i}setY(e,i){return this.normalized&&(i=Vn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=eo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Vn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=eo(i,this.array)),i}setW(e,i){return this.normalized&&(i=Vn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Vn(i,this.array),r=Vn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=Vn(i,this.array),r=Vn(r,this.array),l=Vn(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e*=this.itemSize,this.normalized&&(i=Vn(i,this.array),r=Vn(r,this.array),l=Vn(l,this.array),c=Vn(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==U_&&(e.usage=this.usage),e}}class iy extends $i{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class ay extends $i{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class $n extends $i{constructor(e,i,r){super(new Float32Array(e),i,r)}}let PT=0;const yi=new tn,Id=new Nn,Qs=new $,ui=new Dl,gl=new Dl,En=new $;class ea extends go{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:PT++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($x(e)?ay:iy)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new me().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,i,r){return yi.makeTranslation(e,i,r),this.applyMatrix4(yi),this}scale(e,i,r){return yi.makeScale(e,i,r),this.applyMatrix4(yi),this}lookAt(e){return Id.lookAt(e),Id.updateMatrix(),this.applyMatrix4(Id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new $n(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];ui.setFromBufferAttribute(c),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new im);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const r=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];gl.setFromBufferAttribute(d),this.morphTargetsRelative?(En.addVectors(ui.min,gl.min),ui.expandByPoint(En),En.addVectors(ui.max,gl.max),ui.expandByPoint(En)):(ui.expandByPoint(gl.min),ui.expandByPoint(gl.max))}ui.getCenter(r);let l=0;for(let c=0,h=e.count;c<h;c++)En.fromBufferAttribute(e,c),l=Math.max(l,r.distanceToSquared(En));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],p=this.morphTargetsRelative;for(let g=0,v=d.count;g<v;g++)En.fromBufferAttribute(d,g),p&&(Qs.fromBufferAttribute(e,g),En.add(Qs)),l=Math.max(l,r.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $i(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let G=0;G<r.count;G++)d[G]=new $,p[G]=new $;const g=new $,v=new $,m=new $,_=new Lt,S=new Lt,E=new Lt,A=new $,M=new $;function y(G,L,R){g.fromBufferAttribute(r,G),v.fromBufferAttribute(r,L),m.fromBufferAttribute(r,R),_.fromBufferAttribute(c,G),S.fromBufferAttribute(c,L),E.fromBufferAttribute(c,R),v.sub(g),m.sub(g),S.sub(_),E.sub(_);const F=1/(S.x*E.y-E.x*S.y);isFinite(F)&&(A.copy(v).multiplyScalar(E.y).addScaledVector(m,-S.y).multiplyScalar(F),M.copy(m).multiplyScalar(S.x).addScaledVector(v,-E.x).multiplyScalar(F),d[G].add(A),d[L].add(A),d[R].add(A),p[G].add(M),p[L].add(M),p[R].add(M))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let G=0,L=I.length;G<L;++G){const R=I[G],F=R.start,ft=R.count;for(let K=F,ut=F+ft;K<ut;K+=3)y(e.getX(K+0),e.getX(K+1),e.getX(K+2))}const U=new $,w=new $,V=new $,O=new $;function z(G){V.fromBufferAttribute(l,G),O.copy(V);const L=d[G];U.copy(L),U.sub(V.multiplyScalar(V.dot(L))).normalize(),w.crossVectors(O,L);const F=w.dot(p[G])<0?-1:1;h.setXYZW(G,U.x,U.y,U.z,F)}for(let G=0,L=I.length;G<L;++G){const R=I[G],F=R.start,ft=R.count;for(let K=F,ut=F+ft;K<ut;K+=3)z(e.getX(K+0)),z(e.getX(K+1)),z(e.getX(K+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new $i(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let _=0,S=r.count;_<S;_++)r.setXYZ(_,0,0,0);const l=new $,c=new $,h=new $,d=new $,p=new $,g=new $,v=new $,m=new $;if(e)for(let _=0,S=e.count;_<S;_+=3){const E=e.getX(_+0),A=e.getX(_+1),M=e.getX(_+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,M),v.subVectors(h,c),m.subVectors(l,c),v.cross(m),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,A),g.fromBufferAttribute(r,M),d.add(v),p.add(v),g.add(v),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(A,p.x,p.y,p.z),r.setXYZ(M,g.x,g.y,g.z)}else for(let _=0,S=i.count;_<S;_+=3)l.fromBufferAttribute(i,_+0),c.fromBufferAttribute(i,_+1),h.fromBufferAttribute(i,_+2),v.subVectors(h,c),m.subVectors(l,c),v.cross(m),r.setXYZ(_+0,v.x,v.y,v.z),r.setXYZ(_+1,v.x,v.y,v.z),r.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)En.fromBufferAttribute(e,i),En.normalize(),e.setXYZ(i,En.x,En.y,En.z)}toNonIndexed(){function e(d,p){const g=d.array,v=d.itemSize,m=d.normalized,_=new g.constructor(p.length*v);let S=0,E=0;for(let A=0,M=p.length;A<M;A++){d.isInterleavedBufferAttribute?S=p[A]*d.data.stride+d.offset:S=p[A]*v;for(let y=0;y<v;y++)_[E++]=g[S++]}return new $i(_,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ea,r=this.index.array,l=this.attributes;for(const d in l){const p=l[d],g=e(p,r);i.setAttribute(d,g)}const c=this.morphAttributes;for(const d in c){const p=[],g=c[d];for(let v=0,m=g.length;v<m;v++){const _=g[v],S=e(_,r);p.push(S)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const g=h[d];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const g=r[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],v=[];for(let m=0,_=g.length;m<_;m++){const S=g[m];v.push(S.toJSON(e.data))}v.length>0&&(l[p]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(i));const l=e.attributes;for(const g in l){const v=l[g];this.setAttribute(g,v.clone(i))}const c=e.morphAttributes;for(const g in c){const v=[],m=c[g];for(let _=0,S=m.length;_<S;_++)v.push(m[_].clone(i));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,v=h.length;g<v;g++){const m=h[g];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Y_=new tn,Hr=new AT,hc=new im,W_=new $,dc=new $,pc=new $,mc=new $,Fd=new $,gc=new $,Z_=new $,vc=new $;class kn extends Nn{constructor(e=new ea,i=new Ic){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){gc.set(0,0,0);for(let p=0,g=c.length;p<g;p++){const v=d[p],m=c[p];v!==0&&(Fd.fromBufferAttribute(m,e),h?gc.addScaledVector(Fd,v):gc.addScaledVector(Fd.sub(i),v))}i.add(gc)}return i}raycast(e,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),hc.copy(r.boundingSphere),hc.applyMatrix4(c),Hr.copy(e.ray).recast(e.near),!(hc.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(hc,W_)===null||Hr.origin.distanceToSquared(W_)>(e.far-e.near)**2))&&(Y_.copy(c).invert(),Hr.copy(e.ray).applyMatrix4(Y_),!(r.boundingBox!==null&&Hr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Hr)))}_computeIntersections(e,i,r){let l;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,g=c.attributes.uv,v=c.attributes.uv1,m=c.attributes.normal,_=c.groups,S=c.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,A=_.length;E<A;E++){const M=_[E],y=h[M.materialIndex],I=Math.max(M.start,S.start),U=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let w=I,V=U;w<V;w+=3){const O=d.getX(w),z=d.getX(w+1),G=d.getX(w+2);l=_c(this,y,e,r,g,v,m,O,z,G),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),A=Math.min(d.count,S.start+S.count);for(let M=E,y=A;M<y;M+=3){const I=d.getX(M),U=d.getX(M+1),w=d.getX(M+2);l=_c(this,h,e,r,g,v,m,I,U,w),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,A=_.length;E<A;E++){const M=_[E],y=h[M.materialIndex],I=Math.max(M.start,S.start),U=Math.min(p.count,Math.min(M.start+M.count,S.start+S.count));for(let w=I,V=U;w<V;w+=3){const O=w,z=w+1,G=w+2;l=_c(this,y,e,r,g,v,m,O,z,G),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),A=Math.min(p.count,S.start+S.count);for(let M=E,y=A;M<y;M+=3){const I=M,U=M+1,w=M+2;l=_c(this,h,e,r,g,v,m,I,U,w),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function zT(o,e,i,r,l,c,h,d){let p;if(e.side===Kn?p=r.intersectTriangle(h,c,l,!0,d):p=r.intersectTriangle(l,c,h,e.side===dr,d),p===null)return null;vc.copy(d),vc.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(vc);return g<i.near||g>i.far?null:{distance:g,point:vc.clone(),object:o}}function _c(o,e,i,r,l,c,h,d,p,g){o.getVertexPosition(d,dc),o.getVertexPosition(p,pc),o.getVertexPosition(g,mc);const v=zT(o,e,i,r,dc,pc,mc,Z_);if(v){const m=new $;Ni.getBarycoord(Z_,dc,pc,mc,m),l&&(v.uv=Ni.getInterpolatedAttribute(l,d,p,g,m,new Lt)),c&&(v.uv1=Ni.getInterpolatedAttribute(c,d,p,g,m,new Lt)),h&&(v.normal=Ni.getInterpolatedAttribute(h,d,p,g,m,new $),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const _={a:d,b:p,c:g,normal:new $,materialIndex:0};Ni.getNormal(dc,pc,mc,_.normal),v.face=_,v.barycoord=m}return v}class Nl extends ea{constructor(e=1,i=1,r=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const p=[],g=[],v=[],m=[];let _=0,S=0;E("z","y","x",-1,-1,r,i,e,h,c,0),E("z","y","x",1,-1,r,i,-e,h,c,1),E("x","z","y",1,1,e,r,i,l,h,2),E("x","z","y",1,-1,e,r,-i,l,h,3),E("x","y","z",1,-1,e,i,r,l,c,4),E("x","y","z",-1,-1,e,i,-r,l,c,5),this.setIndex(p),this.setAttribute("position",new $n(g,3)),this.setAttribute("normal",new $n(v,3)),this.setAttribute("uv",new $n(m,2));function E(A,M,y,I,U,w,V,O,z,G,L){const R=w/z,F=V/G,ft=w/2,K=V/2,ut=O/2,ct=z+1,X=G+1;let at=0,Q=0;const St=new $;for(let Et=0;Et<X;Et++){const wt=Et*F-K;for(let te=0;te<ct;te++){const fe=te*R-ft;St[A]=fe*I,St[M]=wt*U,St[y]=ut,g.push(St.x,St.y,St.z),St[A]=0,St[M]=0,St[y]=O>0?1:-1,v.push(St.x,St.y,St.z),m.push(te/z),m.push(1-Et/G),at+=1}}for(let Et=0;Et<G;Et++)for(let wt=0;wt<z;wt++){const te=_+wt+ct*Et,fe=_+wt+ct*(Et+1),D=_+(wt+1)+ct*(Et+1),j=_+(wt+1)+ct*Et;p.push(te,fe,j),p.push(fe,D,j),Q+=6}d.addGroup(S,Q,L),S+=Q,_+=at}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function po(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function Xn(o){const e={};for(let i=0;i<o.length;i++){const r=po(o[i]);for(const l in r)e[l]=r[l]}return e}function BT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function ry(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ue.workingColorSpace}const bl={clone:po,merge:Xn};var IT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,FT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qn extends Ul{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=IT,this.fragmentShader=FT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=po(e.uniforms),this.uniformsGroups=BT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class sy extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=Ra}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const cr=new $,j_=new Lt,Q_=new Lt;class Si extends sy{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Tl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_l*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tl*2*Math.atan(Math.tan(_l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,i){return this.getViewBounds(e,j_,Q_),i.subVectors(Q_,j_)}setViewOffset(e,i,r,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(_l*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,g=h.fullHeight;c+=h.offsetX*l/p,i-=h.offsetY*r/g,l*=h.width/p,r*=h.height/g}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Ks=-90,Js=1;class HT extends Nn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Si(Ks,Js,e,i);l.layers=this.layers,this.add(l);const c=new Si(Ks,Js,e,i);c.layers=this.layers,this.add(c);const h=new Si(Ks,Js,e,i);h.layers=this.layers,this.add(h);const d=new Si(Ks,Js,e,i);d.layers=this.layers,this.add(d);const p=new Si(Ks,Js,e,i);p.layers=this.layers,this.add(p);const g=new Si(Ks,Js,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,c,h,d,p]=i;for(const g of i)this.remove(g);if(e===Ra)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Pc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,g,v]=this.children,m=e.getRenderTarget(),_=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const A=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,c),e.setRenderTarget(r,1,l),e.render(i,h),e.setRenderTarget(r,2,l),e.render(i,d),e.setRenderTarget(r,3,l),e.render(i,p),e.setRenderTarget(r,4,l),e.render(i,g),r.texture.generateMipmaps=A,e.setRenderTarget(r,5,l),e.render(i,v),e.setRenderTarget(m,_,S),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class oy extends Jn{constructor(e,i,r,l,c,h,d,p,g,v){e=e!==void 0?e:[],i=i!==void 0?i:lo,super(e,i,r,l,c,h,d,p,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class GT extends Mi{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new oy(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ki}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Nl(5,5,5),c=new qn({name:"CubemapFromEquirect",uniforms:po(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Kn,blending:Ca});c.uniforms.tEquirect.value=i;const h=new kn(l,c),d=i.minFilter;return i.minFilter===Qr&&(i.minFilter=Ki),new HT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,r,l){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,l);e.setRenderTarget(c)}}class xc extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const VT={type:"move"};class Hd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,c=null,h=null;const d=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const A of e.hand.values()){const M=i.getJointPose(A,r),y=this._getHandJoint(g,A);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const v=g.joints["index-finger-tip"],m=g.joints["thumb-tip"],_=v.position.distanceTo(m.position),S=.02,E=.005;g.inputState.pinching&&_>S+E?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&_<=S-E&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,r),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(VT)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new xc;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class ly extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ta,this.environmentIntensity=1,this.environmentRotation=new ta,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Gd=new $,XT=new $,kT=new me;class qr{constructor(e=new $(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=Gd.subVectors(r,i).cross(XT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Gd),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||kT.getNormalMatrix(e),l=this.coplanarPoint(Gd).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gr=new im,yc=new $;class am{constructor(e=new qr,i=new qr,r=new qr,l=new qr,c=new qr,h=new qr){this.planes=[e,i,r,l,c,h]}set(e,i,r,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Ra){const r=this.planes,l=e.elements,c=l[0],h=l[1],d=l[2],p=l[3],g=l[4],v=l[5],m=l[6],_=l[7],S=l[8],E=l[9],A=l[10],M=l[11],y=l[12],I=l[13],U=l[14],w=l[15];if(r[0].setComponents(p-c,_-g,M-S,w-y).normalize(),r[1].setComponents(p+c,_+g,M+S,w+y).normalize(),r[2].setComponents(p+h,_+v,M+E,w+I).normalize(),r[3].setComponents(p-h,_-v,M-E,w-I).normalize(),r[4].setComponents(p-d,_-m,M-A,w-U).normalize(),i===Ra)r[5].setComponents(p+d,_+m,M+A,w+U).normalize();else if(i===Pc)r[5].setComponents(d,m,A,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Gr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){return Gr.center.set(0,0,0),Gr.radius=.7071067811865476,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(yc.x=l.normal.x>0?e.max.x:e.min.x,yc.y=l.normal.y>0?e.max.y:e.min.y,yc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(yc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class uy extends Jn{constructor(e,i,r,l,c,h,d,p,g,v=ro){if(v!==ro&&v!==fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&v===ro&&(r=Kr),r===void 0&&v===fo&&(r=co),super(null,l,c,h,d,p,v,r,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:Oi,this.minFilter=p!==void 0?p:Oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class na{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,i){const r=this.getUtoTmapping(e);return this.getPoint(r,i)}getPoints(e=5){const i=[];for(let r=0;r<=e;r++)i.push(this.getPoint(r/e));return i}getSpacedPoints(e=5){const i=[];for(let r=0;r<=e;r++)i.push(this.getPointAt(r/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let r,l=this.getPoint(0),c=0;i.push(0);for(let h=1;h<=e;h++)r=this.getPoint(h/e),c+=r.distanceTo(l),i.push(c),l=r;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){const r=this.getLengths();let l=0;const c=r.length;let h;i?h=i:h=e*r[c-1];let d=0,p=c-1,g;for(;d<=p;)if(l=Math.floor(d+(p-d)/2),g=r[l]-h,g<0)d=l+1;else if(g>0)p=l-1;else{p=l;break}if(l=p,r[l]===h)return l/(c-1);const v=r[l],_=r[l+1]-v,S=(h-v)/_;return(l+S)/(c-1)}getTangent(e,i){let l=e-1e-4,c=e+1e-4;l<0&&(l=0),c>1&&(c=1);const h=this.getPoint(l),d=this.getPoint(c),p=i||(h.isVector2?new Lt:new $);return p.copy(d).sub(h).normalize(),p}getTangentAt(e,i){const r=this.getUtoTmapping(e);return this.getTangent(r,i)}computeFrenetFrames(e,i=!1){const r=new $,l=[],c=[],h=[],d=new $,p=new tn;for(let S=0;S<=e;S++){const E=S/e;l[S]=this.getTangentAt(E,new $)}c[0]=new $,h[0]=new $;let g=Number.MAX_VALUE;const v=Math.abs(l[0].x),m=Math.abs(l[0].y),_=Math.abs(l[0].z);v<=g&&(g=v,r.set(1,0,0)),m<=g&&(g=m,r.set(0,1,0)),_<=g&&r.set(0,0,1),d.crossVectors(l[0],r).normalize(),c[0].crossVectors(l[0],d),h[0].crossVectors(l[0],c[0]);for(let S=1;S<=e;S++){if(c[S]=c[S-1].clone(),h[S]=h[S-1].clone(),d.crossVectors(l[S-1],l[S]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(xe(l[S-1].dot(l[S]),-1,1));c[S].applyMatrix4(p.makeRotationAxis(d,E))}h[S].crossVectors(l[S],c[S])}if(i===!0){let S=Math.acos(xe(c[0].dot(c[e]),-1,1));S/=e,l[0].dot(d.crossVectors(c[0],c[e]))>0&&(S=-S);for(let E=1;E<=e;E++)c[E].applyMatrix4(p.makeRotationAxis(l[E],S*E)),h[E].crossVectors(l[E],c[E])}return{tangents:l,normals:c,binormals:h}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class rm extends na{constructor(e=0,i=0,r=1,l=1,c=0,h=Math.PI*2,d=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=i,this.xRadius=r,this.yRadius=l,this.aStartAngle=c,this.aEndAngle=h,this.aClockwise=d,this.aRotation=p}getPoint(e,i=new Lt){const r=i,l=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const h=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=l;for(;c>l;)c-=l;c<Number.EPSILON&&(h?c=0:c=l),this.aClockwise===!0&&!h&&(c===l?c=-l:c=c-l);const d=this.aStartAngle+e*c;let p=this.aX+this.xRadius*Math.cos(d),g=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const v=Math.cos(this.aRotation),m=Math.sin(this.aRotation),_=p-this.aX,S=g-this.aY;p=_*v-S*m+this.aX,g=_*m+S*v+this.aY}return r.set(p,g)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class qT extends rm{constructor(e,i,r,l,c,h){super(e,i,r,r,l,c,h),this.isArcCurve=!0,this.type="ArcCurve"}}function sm(){let o=0,e=0,i=0,r=0;function l(c,h,d,p){o=c,e=d,i=-3*c+3*h-2*d-p,r=2*c-2*h+d+p}return{initCatmullRom:function(c,h,d,p,g){l(h,d,g*(d-c),g*(p-h))},initNonuniformCatmullRom:function(c,h,d,p,g,v,m){let _=(h-c)/g-(d-c)/(g+v)+(d-h)/v,S=(d-h)/v-(p-h)/(v+m)+(p-d)/m;_*=v,S*=v,l(h,d,_,S)},calc:function(c){const h=c*c,d=h*c;return o+e*c+i*h+r*d}}}const Sc=new $,Vd=new sm,Xd=new sm,kd=new sm;class YT extends na{constructor(e=[],i=!1,r="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=r,this.tension=l}getPoint(e,i=new $){const r=i,l=this.points,c=l.length,h=(c-(this.closed?0:1))*e;let d=Math.floor(h),p=h-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/c)+1)*c:p===0&&d===c-1&&(d=c-2,p=1);let g,v;this.closed||d>0?g=l[(d-1)%c]:(Sc.subVectors(l[0],l[1]).add(l[0]),g=Sc);const m=l[d%c],_=l[(d+1)%c];if(this.closed||d+2<c?v=l[(d+2)%c]:(Sc.subVectors(l[c-1],l[c-2]).add(l[c-1]),v=Sc),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let E=Math.pow(g.distanceToSquared(m),S),A=Math.pow(m.distanceToSquared(_),S),M=Math.pow(_.distanceToSquared(v),S);A<1e-4&&(A=1),E<1e-4&&(E=A),M<1e-4&&(M=A),Vd.initNonuniformCatmullRom(g.x,m.x,_.x,v.x,E,A,M),Xd.initNonuniformCatmullRom(g.y,m.y,_.y,v.y,E,A,M),kd.initNonuniformCatmullRom(g.z,m.z,_.z,v.z,E,A,M)}else this.curveType==="catmullrom"&&(Vd.initCatmullRom(g.x,m.x,_.x,v.x,this.tension),Xd.initCatmullRom(g.y,m.y,_.y,v.y,this.tension),kd.initCatmullRom(g.z,m.z,_.z,v.z,this.tension));return r.set(Vd.calc(p),Xd.calc(p),kd.calc(p)),r}copy(e){super.copy(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,r=this.points.length;i<r;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(new $().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function K_(o,e,i,r,l){const c=(r-e)*.5,h=(l-i)*.5,d=o*o,p=o*d;return(2*i-2*r+c+h)*p+(-3*i+3*r-2*c-h)*d+c*o+i}function WT(o,e){const i=1-o;return i*i*e}function ZT(o,e){return 2*(1-o)*o*e}function jT(o,e){return o*o*e}function yl(o,e,i,r){return WT(o,e)+ZT(o,i)+jT(o,r)}function QT(o,e){const i=1-o;return i*i*i*e}function KT(o,e){const i=1-o;return 3*i*i*o*e}function JT(o,e){return 3*(1-o)*o*o*e}function $T(o,e){return o*o*o*e}function Sl(o,e,i,r,l){return QT(o,e)+KT(o,i)+JT(o,r)+$T(o,l)}class cy extends na{constructor(e=new Lt,i=new Lt,r=new Lt,l=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=i,this.v2=r,this.v3=l}getPoint(e,i=new Lt){const r=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return r.set(Sl(e,l.x,c.x,h.x,d.x),Sl(e,l.y,c.y,h.y,d.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class t1 extends na{constructor(e=new $,i=new $,r=new $,l=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=i,this.v2=r,this.v3=l}getPoint(e,i=new $){const r=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return r.set(Sl(e,l.x,c.x,h.x,d.x),Sl(e,l.y,c.y,h.y,d.y),Sl(e,l.z,c.z,h.z,d.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class fy extends na{constructor(e=new Lt,i=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=i}getPoint(e,i=new Lt){const r=i;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new Lt){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class e1 extends na{constructor(e=new $,i=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=i}getPoint(e,i=new $){const r=i;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new $){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hy extends na{constructor(e=new Lt,i=new Lt,r=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=i,this.v2=r}getPoint(e,i=new Lt){const r=i,l=this.v0,c=this.v1,h=this.v2;return r.set(yl(e,l.x,c.x,h.x),yl(e,l.y,c.y,h.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class n1 extends na{constructor(e=new $,i=new $,r=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=i,this.v2=r}getPoint(e,i=new $){const r=i,l=this.v0,c=this.v1,h=this.v2;return r.set(yl(e,l.x,c.x,h.x),yl(e,l.y,c.y,h.y),yl(e,l.z,c.z,h.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dy extends na{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,i=new Lt){const r=i,l=this.points,c=(l.length-1)*e,h=Math.floor(c),d=c-h,p=l[h===0?h:h-1],g=l[h],v=l[h>l.length-2?l.length-1:h+1],m=l[h>l.length-3?l.length-1:h+2];return r.set(K_(d,p.x,g.x,v.x,m.x),K_(d,p.y,g.y,v.y,m.y)),r}copy(e){super.copy(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(l.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,r=this.points.length;i<r;i++){const l=this.points[i];e.points.push(l.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(new Lt().fromArray(l))}return this}}var Hp=Object.freeze({__proto__:null,ArcCurve:qT,CatmullRomCurve3:YT,CubicBezierCurve:cy,CubicBezierCurve3:t1,EllipseCurve:rm,LineCurve:fy,LineCurve3:e1,QuadraticBezierCurve:hy,QuadraticBezierCurve3:n1,SplineCurve:dy});class i1 extends na{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(i)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hp[r](i,e))}return this}getPoint(e,i){const r=e*this.getLength(),l=this.getCurveLengths();let c=0;for(;c<l.length;){if(l[c]>=r){const h=l[c]-r,d=this.curves[c],p=d.getLength(),g=p===0?0:1-h/p;return d.getPointAt(g,i)}c++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let i=0;for(let r=0,l=this.curves.length;r<l;r++)i+=this.curves[r].getLength(),e.push(i);return this.cacheLengths=e,e}getSpacedPoints(e=40){const i=[];for(let r=0;r<=e;r++)i.push(this.getPoint(r/e));return this.autoClose&&i.push(i[0]),i}getPoints(e=12){const i=[];let r;for(let l=0,c=this.curves;l<c.length;l++){const h=c[l],d=h.isEllipseCurve?e*2:h.isLineCurve||h.isLineCurve3?1:h.isSplineCurve?e*h.points.length:e,p=h.getPoints(d);for(let g=0;g<p.length;g++){const v=p[g];r&&r.equals(v)||(i.push(v),r=v)}}return this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0])&&i.push(i[0]),i}copy(e){super.copy(e),this.curves=[];for(let i=0,r=e.curves.length;i<r;i++){const l=e.curves[i];this.curves.push(l.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let i=0,r=this.curves.length;i<r;i++){const l=this.curves[i];e.curves.push(l.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let i=0,r=e.curves.length;i<r;i++){const l=e.curves[i];this.curves.push(new Hp[l.type]().fromJSON(l))}return this}}class Gp extends i1{constructor(e){super(),this.type="Path",this.currentPoint=new Lt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let i=1,r=e.length;i<r;i++)this.lineTo(e[i].x,e[i].y);return this}moveTo(e,i){return this.currentPoint.set(e,i),this}lineTo(e,i){const r=new fy(this.currentPoint.clone(),new Lt(e,i));return this.curves.push(r),this.currentPoint.set(e,i),this}quadraticCurveTo(e,i,r,l){const c=new hy(this.currentPoint.clone(),new Lt(e,i),new Lt(r,l));return this.curves.push(c),this.currentPoint.set(r,l),this}bezierCurveTo(e,i,r,l,c,h){const d=new cy(this.currentPoint.clone(),new Lt(e,i),new Lt(r,l),new Lt(c,h));return this.curves.push(d),this.currentPoint.set(c,h),this}splineThru(e){const i=[this.currentPoint.clone()].concat(e),r=new dy(i);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,i,r,l,c,h){const d=this.currentPoint.x,p=this.currentPoint.y;return this.absarc(e+d,i+p,r,l,c,h),this}absarc(e,i,r,l,c,h){return this.absellipse(e,i,r,r,l,c,h),this}ellipse(e,i,r,l,c,h,d,p){const g=this.currentPoint.x,v=this.currentPoint.y;return this.absellipse(e+g,i+v,r,l,c,h,d,p),this}absellipse(e,i,r,l,c,h,d,p){const g=new rm(e,i,r,l,c,h,d,p);if(this.curves.length>0){const m=g.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(g);const v=g.getPoint(1);return this.currentPoint.copy(v),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class py extends Gp{constructor(e){super(e),this.uuid=$r(),this.type="Shape",this.holes=[]}getPointsHoles(e){const i=[];for(let r=0,l=this.holes.length;r<l;r++)i[r]=this.holes[r].getPoints(e);return i}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let i=0,r=e.holes.length;i<r;i++){const l=e.holes[i];this.holes.push(l.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let i=0,r=this.holes.length;i<r;i++){const l=this.holes[i];e.holes.push(l.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let i=0,r=e.holes.length;i<r;i++){const l=e.holes[i];this.holes.push(new Gp().fromJSON(l))}return this}}class a1{static triangulate(e,i,r=2){const l=i&&i.length,c=l?i[0]*r:e.length;let h=my(e,0,c,r,!0);const d=[];if(!h||h.next===h.prev)return d;let p,g,v,m,_,S,E;if(l&&(h=u1(e,i,h,r)),e.length>80*r){p=v=e[0],g=m=e[1];for(let A=r;A<c;A+=r)_=e[A],S=e[A+1],_<p&&(p=_),S<g&&(g=S),_>v&&(v=_),S>m&&(m=S);E=Math.max(v-p,m-g),E=E!==0?32767/E:0}return Al(h,d,r,p,g,E,0),d}}function my(o,e,i,r,l){let c,h;if(l===y1(o,e,i,r)>0)for(c=e;c<i;c+=r)h=J_(c,o[c],o[c+1],h);else for(c=i-r;c>=e;c-=r)h=J_(c,o[c],o[c+1],h);return h&&Fc(h,h.next)&&(Cl(h),h=h.next),h}function Jr(o,e){if(!o)return o;e||(e=o);let i=o,r;do if(r=!1,!i.steiner&&(Fc(i,i.next)||$e(i.prev,i,i.next)===0)){if(Cl(i),i=e=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==e);return e}function Al(o,e,i,r,l,c,h){if(!o)return;!h&&c&&p1(o,r,l,c);let d=o,p,g;for(;o.prev!==o.next;){if(p=o.prev,g=o.next,c?s1(o,r,l,c):r1(o)){e.push(p.i/i|0),e.push(o.i/i|0),e.push(g.i/i|0),Cl(o),o=g.next,d=g.next;continue}if(o=g,o===d){h?h===1?(o=o1(Jr(o),e,i),Al(o,e,i,r,l,c,2)):h===2&&l1(o,e,i,r,l,c):Al(Jr(o),e,i,r,l,c,1);break}}}function r1(o){const e=o.prev,i=o,r=o.next;if($e(e,i,r)>=0)return!1;const l=e.x,c=i.x,h=r.x,d=e.y,p=i.y,g=r.y,v=l<c?l<h?l:h:c<h?c:h,m=d<p?d<g?d:g:p<g?p:g,_=l>c?l>h?l:h:c>h?c:h,S=d>p?d>g?d:g:p>g?p:g;let E=r.next;for(;E!==e;){if(E.x>=v&&E.x<=_&&E.y>=m&&E.y<=S&&no(l,d,c,p,h,g,E.x,E.y)&&$e(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function s1(o,e,i,r){const l=o.prev,c=o,h=o.next;if($e(l,c,h)>=0)return!1;const d=l.x,p=c.x,g=h.x,v=l.y,m=c.y,_=h.y,S=d<p?d<g?d:g:p<g?p:g,E=v<m?v<_?v:_:m<_?m:_,A=d>p?d>g?d:g:p>g?p:g,M=v>m?v>_?v:_:m>_?m:_,y=Vp(S,E,e,i,r),I=Vp(A,M,e,i,r);let U=o.prevZ,w=o.nextZ;for(;U&&U.z>=y&&w&&w.z<=I;){if(U.x>=S&&U.x<=A&&U.y>=E&&U.y<=M&&U!==l&&U!==h&&no(d,v,p,m,g,_,U.x,U.y)&&$e(U.prev,U,U.next)>=0||(U=U.prevZ,w.x>=S&&w.x<=A&&w.y>=E&&w.y<=M&&w!==l&&w!==h&&no(d,v,p,m,g,_,w.x,w.y)&&$e(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;U&&U.z>=y;){if(U.x>=S&&U.x<=A&&U.y>=E&&U.y<=M&&U!==l&&U!==h&&no(d,v,p,m,g,_,U.x,U.y)&&$e(U.prev,U,U.next)>=0)return!1;U=U.prevZ}for(;w&&w.z<=I;){if(w.x>=S&&w.x<=A&&w.y>=E&&w.y<=M&&w!==l&&w!==h&&no(d,v,p,m,g,_,w.x,w.y)&&$e(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function o1(o,e,i){let r=o;do{const l=r.prev,c=r.next.next;!Fc(l,c)&&gy(l,r,r.next,c)&&Rl(l,c)&&Rl(c,l)&&(e.push(l.i/i|0),e.push(r.i/i|0),e.push(c.i/i|0),Cl(r),Cl(r.next),r=o=c),r=r.next}while(r!==o);return Jr(r)}function l1(o,e,i,r,l,c){let h=o;do{let d=h.next.next;for(;d!==h.prev;){if(h.i!==d.i&&v1(h,d)){let p=vy(h,d);h=Jr(h,h.next),p=Jr(p,p.next),Al(h,e,i,r,l,c,0),Al(p,e,i,r,l,c,0);return}d=d.next}h=h.next}while(h!==o)}function u1(o,e,i,r){const l=[];let c,h,d,p,g;for(c=0,h=e.length;c<h;c++)d=e[c]*r,p=c<h-1?e[c+1]*r:o.length,g=my(o,d,p,r,!1),g===g.next&&(g.steiner=!0),l.push(g1(g));for(l.sort(c1),c=0;c<l.length;c++)i=f1(l[c],i);return i}function c1(o,e){return o.x-e.x}function f1(o,e){const i=h1(o,e);if(!i)return e;const r=vy(i,o);return Jr(r,r.next),Jr(i,i.next)}function h1(o,e){let i=e,r=-1/0,l;const c=o.x,h=o.y;do{if(h<=i.y&&h>=i.next.y&&i.next.y!==i.y){const _=i.x+(h-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(_<=c&&_>r&&(r=_,l=i.x<i.next.x?i:i.next,_===c))return l}i=i.next}while(i!==e);if(!l)return null;const d=l,p=l.x,g=l.y;let v=1/0,m;i=l;do c>=i.x&&i.x>=p&&c!==i.x&&no(h<g?c:r,h,p,g,h<g?r:c,h,i.x,i.y)&&(m=Math.abs(h-i.y)/(c-i.x),Rl(i,o)&&(m<v||m===v&&(i.x>l.x||i.x===l.x&&d1(l,i)))&&(l=i,v=m)),i=i.next;while(i!==d);return l}function d1(o,e){return $e(o.prev,o,e.prev)<0&&$e(e.next,o,o.next)<0}function p1(o,e,i,r){let l=o;do l.z===0&&(l.z=Vp(l.x,l.y,e,i,r)),l.prevZ=l.prev,l.nextZ=l.next,l=l.next;while(l!==o);l.prevZ.nextZ=null,l.prevZ=null,m1(l)}function m1(o){let e,i,r,l,c,h,d,p,g=1;do{for(i=o,o=null,c=null,h=0;i;){for(h++,r=i,d=0,e=0;e<g&&(d++,r=r.nextZ,!!r);e++);for(p=g;d>0||p>0&&r;)d!==0&&(p===0||!r||i.z<=r.z)?(l=i,i=i.nextZ,d--):(l=r,r=r.nextZ,p--),c?c.nextZ=l:o=l,l.prevZ=c,c=l;i=r}c.nextZ=null,g*=2}while(h>1);return o}function Vp(o,e,i,r,l){return o=(o-i)*l|0,e=(e-r)*l|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,o|e<<1}function g1(o){let e=o,i=o;do(e.x<i.x||e.x===i.x&&e.y<i.y)&&(i=e),e=e.next;while(e!==o);return i}function no(o,e,i,r,l,c,h,d){return(l-h)*(e-d)>=(o-h)*(c-d)&&(o-h)*(r-d)>=(i-h)*(e-d)&&(i-h)*(c-d)>=(l-h)*(r-d)}function v1(o,e){return o.next.i!==e.i&&o.prev.i!==e.i&&!_1(o,e)&&(Rl(o,e)&&Rl(e,o)&&x1(o,e)&&($e(o.prev,o,e.prev)||$e(o,e.prev,e))||Fc(o,e)&&$e(o.prev,o,o.next)>0&&$e(e.prev,e,e.next)>0)}function $e(o,e,i){return(e.y-o.y)*(i.x-e.x)-(e.x-o.x)*(i.y-e.y)}function Fc(o,e){return o.x===e.x&&o.y===e.y}function gy(o,e,i,r){const l=Ec($e(o,e,i)),c=Ec($e(o,e,r)),h=Ec($e(i,r,o)),d=Ec($e(i,r,e));return!!(l!==c&&h!==d||l===0&&Mc(o,i,e)||c===0&&Mc(o,r,e)||h===0&&Mc(i,o,r)||d===0&&Mc(i,e,r))}function Mc(o,e,i){return e.x<=Math.max(o.x,i.x)&&e.x>=Math.min(o.x,i.x)&&e.y<=Math.max(o.y,i.y)&&e.y>=Math.min(o.y,i.y)}function Ec(o){return o>0?1:o<0?-1:0}function _1(o,e){let i=o;do{if(i.i!==o.i&&i.next.i!==o.i&&i.i!==e.i&&i.next.i!==e.i&&gy(i,i.next,o,e))return!0;i=i.next}while(i!==o);return!1}function Rl(o,e){return $e(o.prev,o,o.next)<0?$e(o,e,o.next)>=0&&$e(o,o.prev,e)>=0:$e(o,e,o.prev)<0||$e(o,o.next,e)<0}function x1(o,e){let i=o,r=!1;const l=(o.x+e.x)/2,c=(o.y+e.y)/2;do i.y>c!=i.next.y>c&&i.next.y!==i.y&&l<(i.next.x-i.x)*(c-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==o);return r}function vy(o,e){const i=new Xp(o.i,o.x,o.y),r=new Xp(e.i,e.x,e.y),l=o.next,c=e.prev;return o.next=e,e.prev=o,i.next=l,l.prev=i,r.next=i,i.prev=r,c.next=r,r.prev=c,r}function J_(o,e,i,r){const l=new Xp(o,e,i);return r?(l.next=r.next,l.prev=r,r.next.prev=l,r.next=l):(l.prev=l,l.next=l),l}function Cl(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function Xp(o,e,i){this.i=o,this.x=e,this.y=i,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function y1(o,e,i,r){let l=0;for(let c=e,h=i-r;c<i;c+=r)l+=(o[h]-o[c])*(o[c+1]+o[h+1]),h=c;return l}class Ml{static area(e){const i=e.length;let r=0;for(let l=i-1,c=0;c<i;l=c++)r+=e[l].x*e[c].y-e[c].x*e[l].y;return r*.5}static isClockWise(e){return Ml.area(e)<0}static triangulateShape(e,i){const r=[],l=[],c=[];$_(e),tx(r,e);let h=e.length;i.forEach($_);for(let p=0;p<i.length;p++)l.push(h),h+=i[p].length,tx(r,i[p]);const d=a1.triangulate(r,l);for(let p=0;p<d.length;p+=3)c.push(d.slice(p,p+3));return c}}function $_(o){const e=o.length;e>2&&o[e-1].equals(o[0])&&o.pop()}function tx(o,e){for(let i=0;i<e.length;i++)o.push(e[i].x),o.push(e[i].y)}class om extends ea{constructor(e=new py([new Lt(.5,.5),new Lt(-.5,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:i},e=Array.isArray(e)?e:[e];const r=this,l=[],c=[];for(let d=0,p=e.length;d<p;d++){const g=e[d];h(g)}this.setAttribute("position",new $n(l,3)),this.setAttribute("uv",new $n(c,2)),this.computeVertexNormals();function h(d){const p=[],g=i.curveSegments!==void 0?i.curveSegments:12,v=i.steps!==void 0?i.steps:1,m=i.depth!==void 0?i.depth:1;let _=i.bevelEnabled!==void 0?i.bevelEnabled:!0,S=i.bevelThickness!==void 0?i.bevelThickness:.2,E=i.bevelSize!==void 0?i.bevelSize:S-.1,A=i.bevelOffset!==void 0?i.bevelOffset:0,M=i.bevelSegments!==void 0?i.bevelSegments:3;const y=i.extrudePath,I=i.UVGenerator!==void 0?i.UVGenerator:S1;let U,w=!1,V,O,z,G;y&&(U=y.getSpacedPoints(v),w=!0,_=!1,V=y.computeFrenetFrames(v,!1),O=new $,z=new $,G=new $),_||(M=0,S=0,E=0,A=0);const L=d.extractPoints(g);let R=L.shape;const F=L.holes;if(!Ml.isClockWise(R)){R=R.reverse();for(let ot=0,xt=F.length;ot<xt;ot++){const P=F[ot];Ml.isClockWise(P)&&(F[ot]=P.reverse())}}const K=Ml.triangulateShape(R,F),ut=R;for(let ot=0,xt=F.length;ot<xt;ot++){const P=F[ot];R=R.concat(P)}function ct(ot,xt,P){return xt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(xt,P)}const X=R.length,at=K.length;function Q(ot,xt,P){let Zt,Tt,Ut;const _t=ot.x-xt.x,Kt=ot.y-xt.y,Bt=P.x-ot.x,N=P.y-ot.y,b=_t*_t+Kt*Kt,nt=_t*N-Kt*Bt;if(Math.abs(nt)>Number.EPSILON){const pt=Math.sqrt(b),Mt=Math.sqrt(Bt*Bt+N*N),gt=xt.x-Kt/pt,Qt=xt.y+_t/pt,It=P.x-N/Mt,Ft=P.y+Bt/Mt,ge=((It-gt)*N-(Ft-Qt)*Bt)/(_t*N-Kt*Bt);Zt=gt+_t*ge-ot.x,Tt=Qt+Kt*ge-ot.y;const At=Zt*Zt+Tt*Tt;if(At<=2)return new Lt(Zt,Tt);Ut=Math.sqrt(At/2)}else{let pt=!1;_t>Number.EPSILON?Bt>Number.EPSILON&&(pt=!0):_t<-Number.EPSILON?Bt<-Number.EPSILON&&(pt=!0):Math.sign(Kt)===Math.sign(N)&&(pt=!0),pt?(Zt=-Kt,Tt=_t,Ut=Math.sqrt(b)):(Zt=_t,Tt=Kt,Ut=Math.sqrt(b/2))}return new Lt(Zt/Ut,Tt/Ut)}const St=[];for(let ot=0,xt=ut.length,P=xt-1,Zt=ot+1;ot<xt;ot++,P++,Zt++)P===xt&&(P=0),Zt===xt&&(Zt=0),St[ot]=Q(ut[ot],ut[P],ut[Zt]);const Et=[];let wt,te=St.concat();for(let ot=0,xt=F.length;ot<xt;ot++){const P=F[ot];wt=[];for(let Zt=0,Tt=P.length,Ut=Tt-1,_t=Zt+1;Zt<Tt;Zt++,Ut++,_t++)Ut===Tt&&(Ut=0),_t===Tt&&(_t=0),wt[Zt]=Q(P[Zt],P[Ut],P[_t]);Et.push(wt),te=te.concat(wt)}for(let ot=0;ot<M;ot++){const xt=ot/M,P=S*Math.cos(xt*Math.PI/2),Zt=E*Math.sin(xt*Math.PI/2)+A;for(let Tt=0,Ut=ut.length;Tt<Ut;Tt++){const _t=ct(ut[Tt],St[Tt],Zt);lt(_t.x,_t.y,-P)}for(let Tt=0,Ut=F.length;Tt<Ut;Tt++){const _t=F[Tt];wt=Et[Tt];for(let Kt=0,Bt=_t.length;Kt<Bt;Kt++){const N=ct(_t[Kt],wt[Kt],Zt);lt(N.x,N.y,-P)}}}const fe=E+A;for(let ot=0;ot<X;ot++){const xt=_?ct(R[ot],te[ot],fe):R[ot];w?(z.copy(V.normals[0]).multiplyScalar(xt.x),O.copy(V.binormals[0]).multiplyScalar(xt.y),G.copy(U[0]).add(z).add(O),lt(G.x,G.y,G.z)):lt(xt.x,xt.y,0)}for(let ot=1;ot<=v;ot++)for(let xt=0;xt<X;xt++){const P=_?ct(R[xt],te[xt],fe):R[xt];w?(z.copy(V.normals[ot]).multiplyScalar(P.x),O.copy(V.binormals[ot]).multiplyScalar(P.y),G.copy(U[ot]).add(z).add(O),lt(G.x,G.y,G.z)):lt(P.x,P.y,m/v*ot)}for(let ot=M-1;ot>=0;ot--){const xt=ot/M,P=S*Math.cos(xt*Math.PI/2),Zt=E*Math.sin(xt*Math.PI/2)+A;for(let Tt=0,Ut=ut.length;Tt<Ut;Tt++){const _t=ct(ut[Tt],St[Tt],Zt);lt(_t.x,_t.y,m+P)}for(let Tt=0,Ut=F.length;Tt<Ut;Tt++){const _t=F[Tt];wt=Et[Tt];for(let Kt=0,Bt=_t.length;Kt<Bt;Kt++){const N=ct(_t[Kt],wt[Kt],Zt);w?lt(N.x,N.y+U[v-1].y,U[v-1].x+P):lt(N.x,N.y,m+P)}}}D(),j();function D(){const ot=l.length/3;if(_){let xt=0,P=X*xt;for(let Zt=0;Zt<at;Zt++){const Tt=K[Zt];Dt(Tt[2]+P,Tt[1]+P,Tt[0]+P)}xt=v+M*2,P=X*xt;for(let Zt=0;Zt<at;Zt++){const Tt=K[Zt];Dt(Tt[0]+P,Tt[1]+P,Tt[2]+P)}}else{for(let xt=0;xt<at;xt++){const P=K[xt];Dt(P[2],P[1],P[0])}for(let xt=0;xt<at;xt++){const P=K[xt];Dt(P[0]+X*v,P[1]+X*v,P[2]+X*v)}}r.addGroup(ot,l.length/3-ot,0)}function j(){const ot=l.length/3;let xt=0;vt(ut,xt),xt+=ut.length;for(let P=0,Zt=F.length;P<Zt;P++){const Tt=F[P];vt(Tt,xt),xt+=Tt.length}r.addGroup(ot,l.length/3-ot,1)}function vt(ot,xt){let P=ot.length;for(;--P>=0;){const Zt=P;let Tt=P-1;Tt<0&&(Tt=ot.length-1);for(let Ut=0,_t=v+M*2;Ut<_t;Ut++){const Kt=X*Ut,Bt=X*(Ut+1),N=xt+Zt+Kt,b=xt+Tt+Kt,nt=xt+Tt+Bt,pt=xt+Zt+Bt;Yt(N,b,nt,pt)}}}function lt(ot,xt,P){p.push(ot),p.push(xt),p.push(P)}function Dt(ot,xt,P){Ct(ot),Ct(xt),Ct(P);const Zt=l.length/3,Tt=I.generateTopUV(r,l,Zt-3,Zt-2,Zt-1);Rt(Tt[0]),Rt(Tt[1]),Rt(Tt[2])}function Yt(ot,xt,P,Zt){Ct(ot),Ct(xt),Ct(Zt),Ct(xt),Ct(P),Ct(Zt);const Tt=l.length/3,Ut=I.generateSideWallUV(r,l,Tt-6,Tt-3,Tt-2,Tt-1);Rt(Ut[0]),Rt(Ut[1]),Rt(Ut[3]),Rt(Ut[1]),Rt(Ut[2]),Rt(Ut[3])}function Ct(ot){l.push(p[ot*3+0]),l.push(p[ot*3+1]),l.push(p[ot*3+2])}function Rt(ot){c.push(ot.x),c.push(ot.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return M1(i,r,e)}static fromJSON(e,i){const r=[];for(let c=0,h=e.shapes.length;c<h;c++){const d=i[e.shapes[c]];r.push(d)}const l=e.options.extrudePath;return l!==void 0&&(e.options.extrudePath=new Hp[l.type]().fromJSON(l)),new om(r,e.options)}}const S1={generateTopUV:function(o,e,i,r,l){const c=e[i*3],h=e[i*3+1],d=e[r*3],p=e[r*3+1],g=e[l*3],v=e[l*3+1];return[new Lt(c,h),new Lt(d,p),new Lt(g,v)]},generateSideWallUV:function(o,e,i,r,l,c){const h=e[i*3],d=e[i*3+1],p=e[i*3+2],g=e[r*3],v=e[r*3+1],m=e[r*3+2],_=e[l*3],S=e[l*3+1],E=e[l*3+2],A=e[c*3],M=e[c*3+1],y=e[c*3+2];return Math.abs(d-v)<Math.abs(h-g)?[new Lt(h,1-p),new Lt(g,1-m),new Lt(_,1-E),new Lt(A,1-y)]:[new Lt(d,1-p),new Lt(v,1-m),new Lt(S,1-E),new Lt(M,1-y)]}};function M1(o,e,i){if(i.shapes=[],Array.isArray(o))for(let r=0,l=o.length;r<l;r++){const c=o[r];i.shapes.push(c.uuid)}else i.shapes.push(o.uuid);return i.options=Object.assign({},e),e.extrudePath!==void 0&&(i.options.extrudePath=e.extrudePath.toJSON()),i}class vo extends ea{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(r),p=Math.floor(l),g=d+1,v=p+1,m=e/d,_=i/p,S=[],E=[],A=[],M=[];for(let y=0;y<v;y++){const I=y*_-h;for(let U=0;U<g;U++){const w=U*m-c;E.push(w,-I,0),A.push(0,0,1),M.push(U/d),M.push(1-y/p)}}for(let y=0;y<p;y++)for(let I=0;I<d;I++){const U=I+g*y,w=I+g*(y+1),V=I+1+g*(y+1),O=I+1+g*y;S.push(U,w,O),S.push(w,V,O)}this.setIndex(S),this.setAttribute("position",new $n(E,3)),this.setAttribute("normal",new $n(A,3)),this.setAttribute("uv",new $n(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vo(e.width,e.height,e.widthSegments,e.heightSegments)}}class lm extends ea{constructor(e=1,i=32,r=16,l=0,c=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:l,phiLength:c,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const p=Math.min(h+d,Math.PI);let g=0;const v=[],m=new $,_=new $,S=[],E=[],A=[],M=[];for(let y=0;y<=r;y++){const I=[],U=y/r;let w=0;y===0&&h===0?w=.5/i:y===r&&p===Math.PI&&(w=-.5/i);for(let V=0;V<=i;V++){const O=V/i;m.x=-e*Math.cos(l+O*c)*Math.sin(h+U*d),m.y=e*Math.cos(h+U*d),m.z=e*Math.sin(l+O*c)*Math.sin(h+U*d),E.push(m.x,m.y,m.z),_.copy(m).normalize(),A.push(_.x,_.y,_.z),M.push(O+w,1-U),I.push(g++)}v.push(I)}for(let y=0;y<r;y++)for(let I=0;I<i;I++){const U=v[y][I+1],w=v[y][I],V=v[y+1][I],O=v[y+1][I+1];(y!==0||h>0)&&S.push(U,w,O),(y!==r-1||p<Math.PI)&&S.push(w,V,O)}this.setIndex(S),this.setAttribute("position",new $n(E,3)),this.setAttribute("normal",new $n(A,3)),this.setAttribute("uv",new $n(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lm(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class E1 extends qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class _y extends Ul{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kx,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class T1 extends _y{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class b1 extends Ul{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=XE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class A1 extends Ul{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class xy extends Nn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class R1 extends xy{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const qd=new tn,ex=new $,nx=new $;class C1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new am,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;ex.setFromMatrixPosition(e.matrixWorld),i.position.copy(ex),nx.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(nx),i.updateMatrixWorld(),qd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(qd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class um extends sy{constructor(e=-1,i=1,r=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-e,h=r+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=g*this.view.offsetX,h=c+g*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class w1 extends C1{constructor(){super(new um(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class D1 extends xy{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new w1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class U1 extends Si{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class N1{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ix(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=ix();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function ix(){return performance.now()}function ax(o,e,i,r){const l=L1(r);switch(i){case kx:return o*e;case Yx:return o*e;case Wx:return o*e*2;case Zx:return o*e/l.components*l.byteLength;case Jp:return o*e/l.components*l.byteLength;case jx:return o*e*2/l.components*l.byteLength;case $p:return o*e*2/l.components*l.byteLength;case qx:return o*e*3/l.components*l.byteLength;case Li:return o*e*4/l.components*l.byteLength;case tm:return o*e*4/l.components*l.byteLength;case Rc:case Cc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case wc:case Dc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case mp:case vp:return Math.max(o,16)*Math.max(e,8)/4;case pp:case gp:return Math.max(o,8)*Math.max(e,8)/2;case _p:case xp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case yp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Sp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Mp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Ep:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Tp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case bp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Ap:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Rp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Cp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case wp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Dp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Up:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Np:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Lp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Op:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Uc:case Pp:case zp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Qx:case Bp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Ip:case Fp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function L1(o){switch(o){case Da:case Gx:return{byteLength:1,components:1};case El:case Vx:case Ji:return{byteLength:2,components:1};case Qp:case Kp:return{byteLength:2,components:4};case Kr:case jp:case Aa:return{byteLength:4,components:1};case Xx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yy(){let o=null,e=!1,i=null,r=null;function l(c,h){i(c,h),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function O1(o){const e=new WeakMap;function i(d,p){const g=d.array,v=d.usage,m=g.byteLength,_=o.createBuffer();o.bindBuffer(p,_),o.bufferData(p,g,v),d.onUploadCallback();let S;if(g instanceof Float32Array)S=o.FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)S=o.SHORT;else if(g instanceof Uint32Array)S=o.UNSIGNED_INT;else if(g instanceof Int32Array)S=o.INT;else if(g instanceof Int8Array)S=o.BYTE;else if(g instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:_,type:S,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:m}}function r(d,p,g){const v=p.array,m=p.updateRanges;if(o.bindBuffer(g,d),m.length===0)o.bufferSubData(g,0,v);else{m.sort((S,E)=>S.start-E.start);let _=0;for(let S=1;S<m.length;S++){const E=m[_],A=m[S];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++_,m[_]=A)}m.length=_+1;for(let S=0,E=m.length;S<E;S++){const A=m[S];o.bufferSubData(g,A.start*v.BYTES_PER_ELEMENT,v,A.start,A.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,i(d,p));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,d,p),g.version=d.version}}return{get:l,remove:c,update:h}}var P1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z1=`#ifdef USE_ALPHAHASH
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
#endif`,B1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,I1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G1=`#ifdef USE_AOMAP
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
#endif`,V1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X1=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,k1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z1=`#ifdef USE_IRIDESCENCE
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
#endif`,j1=`#ifdef USE_BUMPMAP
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
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ib=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ab=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,rb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,sb=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ob=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ub=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fb="gl_FragColor = linearToOutputTexel( gl_FragColor );",hb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,db=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,pb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mb=`#ifdef USE_ENVMAP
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
#endif`,gb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_b=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mb=`#ifdef USE_GRADIENTMAP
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
}`,Eb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ab=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Rb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Cb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Db=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ub=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Lb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ob=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ib=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kb=`#if defined( USE_POINTS_UV )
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
#endif`,qb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qb=`#ifdef USE_MORPHTARGETS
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
#endif`,Kb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$b=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eA=`#ifndef FLAT_SHADED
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
#endif`,aA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oA=`#ifdef USE_IRIDESCENCEMAP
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,cA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hA=`#ifdef DITHERING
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
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,vA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,_A=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
#endif`,SA=`#ifdef USE_SKINNING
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
#endif`,MA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,EA=`#ifdef USE_SKINNING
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
#endif`,TA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bA=`#ifdef USE_SPECULARMAP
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,CA=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wA=`#ifdef USE_TRANSMISSION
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
#endif`,DA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const OA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,PA=`uniform sampler2D t2D;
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
}`,zA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BA=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HA=`#include <common>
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
}`,GA=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,VA=`#define DISTANCE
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
}`,XA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,kA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qA=`uniform sampler2D tEquirect;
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
}`,WA=`uniform vec3 diffuse;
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
}`,ZA=`#include <common>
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
}`,jA=`uniform vec3 diffuse;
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
}`,QA=`#define LAMBERT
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
}`,KA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,JA=`#define MATCAP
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
}`,$A=`#define MATCAP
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
}`,t2=`#define NORMAL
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
}`,e2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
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
#include <packing>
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
}`,a2=`#define STANDARD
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
}`,r2=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,s2=`#define TOON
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
}`,o2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,f2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,h2=`uniform float rotation;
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
}`,ve={alphahash_fragment:P1,alphahash_pars_fragment:z1,alphamap_fragment:B1,alphamap_pars_fragment:I1,alphatest_fragment:F1,alphatest_pars_fragment:H1,aomap_fragment:G1,aomap_pars_fragment:V1,batching_pars_vertex:X1,batching_vertex:k1,begin_vertex:q1,beginnormal_vertex:Y1,bsdfs:W1,iridescence_fragment:Z1,bumpmap_pars_fragment:j1,clipping_planes_fragment:Q1,clipping_planes_pars_fragment:K1,clipping_planes_pars_vertex:J1,clipping_planes_vertex:$1,color_fragment:tb,color_pars_fragment:eb,color_pars_vertex:nb,color_vertex:ib,common:ab,cube_uv_reflection_fragment:rb,defaultnormal_vertex:sb,displacementmap_pars_vertex:ob,displacementmap_vertex:lb,emissivemap_fragment:ub,emissivemap_pars_fragment:cb,colorspace_fragment:fb,colorspace_pars_fragment:hb,envmap_fragment:db,envmap_common_pars_fragment:pb,envmap_pars_fragment:mb,envmap_pars_vertex:gb,envmap_physical_pars_fragment:Rb,envmap_vertex:vb,fog_vertex:_b,fog_pars_vertex:xb,fog_fragment:yb,fog_pars_fragment:Sb,gradientmap_pars_fragment:Mb,lightmap_pars_fragment:Eb,lights_lambert_fragment:Tb,lights_lambert_pars_fragment:bb,lights_pars_begin:Ab,lights_toon_fragment:Cb,lights_toon_pars_fragment:wb,lights_phong_fragment:Db,lights_phong_pars_fragment:Ub,lights_physical_fragment:Nb,lights_physical_pars_fragment:Lb,lights_fragment_begin:Ob,lights_fragment_maps:Pb,lights_fragment_end:zb,logdepthbuf_fragment:Bb,logdepthbuf_pars_fragment:Ib,logdepthbuf_pars_vertex:Fb,logdepthbuf_vertex:Hb,map_fragment:Gb,map_pars_fragment:Vb,map_particle_fragment:Xb,map_particle_pars_fragment:kb,metalnessmap_fragment:qb,metalnessmap_pars_fragment:Yb,morphinstance_vertex:Wb,morphcolor_vertex:Zb,morphnormal_vertex:jb,morphtarget_pars_vertex:Qb,morphtarget_vertex:Kb,normal_fragment_begin:Jb,normal_fragment_maps:$b,normal_pars_fragment:tA,normal_pars_vertex:eA,normal_vertex:nA,normalmap_pars_fragment:iA,clearcoat_normal_fragment_begin:aA,clearcoat_normal_fragment_maps:rA,clearcoat_pars_fragment:sA,iridescence_pars_fragment:oA,opaque_fragment:lA,packing:uA,premultiplied_alpha_fragment:cA,project_vertex:fA,dithering_fragment:hA,dithering_pars_fragment:dA,roughnessmap_fragment:pA,roughnessmap_pars_fragment:mA,shadowmap_pars_fragment:gA,shadowmap_pars_vertex:vA,shadowmap_vertex:_A,shadowmask_pars_fragment:xA,skinbase_vertex:yA,skinning_pars_vertex:SA,skinning_vertex:MA,skinnormal_vertex:EA,specularmap_fragment:TA,specularmap_pars_fragment:bA,tonemapping_fragment:AA,tonemapping_pars_fragment:RA,transmission_fragment:CA,transmission_pars_fragment:wA,uv_pars_fragment:DA,uv_pars_vertex:UA,uv_vertex:NA,worldpos_vertex:LA,background_vert:OA,background_frag:PA,backgroundCube_vert:zA,backgroundCube_frag:BA,cube_vert:IA,cube_frag:FA,depth_vert:HA,depth_frag:GA,distanceRGBA_vert:VA,distanceRGBA_frag:XA,equirect_vert:kA,equirect_frag:qA,linedashed_vert:YA,linedashed_frag:WA,meshbasic_vert:ZA,meshbasic_frag:jA,meshlambert_vert:QA,meshlambert_frag:KA,meshmatcap_vert:JA,meshmatcap_frag:$A,meshnormal_vert:t2,meshnormal_frag:e2,meshphong_vert:n2,meshphong_frag:i2,meshphysical_vert:a2,meshphysical_frag:r2,meshtoon_vert:s2,meshtoon_frag:o2,points_vert:l2,points_frag:u2,shadow_vert:c2,shadow_frag:f2,sprite_vert:h2,sprite_frag:d2},Ht={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},ji={basic:{uniforms:Xn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Xn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new ce(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Xn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Xn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Xn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new ce(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Xn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Xn([Ht.points,Ht.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Xn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Xn([Ht.common,Ht.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Xn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Xn([Ht.sprite,Ht.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:Xn([Ht.common,Ht.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:Xn([Ht.lights,Ht.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};ji.physical={uniforms:Xn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const Tc={r:0,b:0,g:0},Vr=new ta,p2=new tn;function m2(o,e,i,r,l,c,h){const d=new ce(0);let p=c===!0?0:1,g,v,m=null,_=0,S=null;function E(U){let w=U.isScene===!0?U.background:null;return w&&w.isTexture&&(w=(U.backgroundBlurriness>0?i:e).get(w)),w}function A(U){let w=!1;const V=E(U);V===null?y(d,p):V&&V.isColor&&(y(V,1),w=!0);const O=o.xr.getEnvironmentBlendMode();O==="additive"?r.buffers.color.setClear(0,0,0,1,h):O==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||w)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(U,w){const V=E(w);V&&(V.isCubeTexture||V.mapping===Bc)?(v===void 0&&(v=new kn(new Nl(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:po(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(O,z,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Vr.copy(w.backgroundRotation),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),v.material.uniforms.envMap.value=V,v.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(p2.makeRotationFromEuler(Vr)),v.material.toneMapped=Ue.getTransfer(V.colorSpace)!==Ie,(m!==V||_!==V.version||S!==o.toneMapping)&&(v.material.needsUpdate=!0,m=V,_=V.version,S=o.toneMapping),v.layers.enableAll(),U.unshift(v,v.geometry,v.material,0,0,null)):V&&V.isTexture&&(g===void 0&&(g=new kn(new vo(2,2),new qn({name:"BackgroundMaterial",uniforms:po(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=V,g.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,g.material.toneMapped=Ue.getTransfer(V.colorSpace)!==Ie,V.matrixAutoUpdate===!0&&V.updateMatrix(),g.material.uniforms.uvTransform.value.copy(V.matrix),(m!==V||_!==V.version||S!==o.toneMapping)&&(g.material.needsUpdate=!0,m=V,_=V.version,S=o.toneMapping),g.layers.enableAll(),U.unshift(g,g.geometry,g.material,0,0,null))}function y(U,w){U.getRGB(Tc,ry(o)),r.buffers.color.setClear(Tc.r,Tc.g,Tc.b,w,h)}function I(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(U,w=1){d.set(U),p=w,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(U){p=U,y(d,p)},render:A,addToRenderList:M,dispose:I}}function g2(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=_(null);let c=l,h=!1;function d(R,F,ft,K,ut){let ct=!1;const X=m(K,ft,F);c!==X&&(c=X,g(c.object)),ct=S(R,K,ft,ut),ct&&E(R,K,ft,ut),ut!==null&&e.update(ut,o.ELEMENT_ARRAY_BUFFER),(ct||h)&&(h=!1,w(R,F,ft,K),ut!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ut).buffer))}function p(){return o.createVertexArray()}function g(R){return o.bindVertexArray(R)}function v(R){return o.deleteVertexArray(R)}function m(R,F,ft){const K=ft.wireframe===!0;let ut=r[R.id];ut===void 0&&(ut={},r[R.id]=ut);let ct=ut[F.id];ct===void 0&&(ct={},ut[F.id]=ct);let X=ct[K];return X===void 0&&(X=_(p()),ct[K]=X),X}function _(R){const F=[],ft=[],K=[];for(let ut=0;ut<i;ut++)F[ut]=0,ft[ut]=0,K[ut]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:ft,attributeDivisors:K,object:R,attributes:{},index:null}}function S(R,F,ft,K){const ut=c.attributes,ct=F.attributes;let X=0;const at=ft.getAttributes();for(const Q in at)if(at[Q].location>=0){const Et=ut[Q];let wt=ct[Q];if(wt===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(wt=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(wt=R.instanceColor)),Et===void 0||Et.attribute!==wt||wt&&Et.data!==wt.data)return!0;X++}return c.attributesNum!==X||c.index!==K}function E(R,F,ft,K){const ut={},ct=F.attributes;let X=0;const at=ft.getAttributes();for(const Q in at)if(at[Q].location>=0){let Et=ct[Q];Et===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(Et=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(Et=R.instanceColor));const wt={};wt.attribute=Et,Et&&Et.data&&(wt.data=Et.data),ut[Q]=wt,X++}c.attributes=ut,c.attributesNum=X,c.index=K}function A(){const R=c.newAttributes;for(let F=0,ft=R.length;F<ft;F++)R[F]=0}function M(R){y(R,0)}function y(R,F){const ft=c.newAttributes,K=c.enabledAttributes,ut=c.attributeDivisors;ft[R]=1,K[R]===0&&(o.enableVertexAttribArray(R),K[R]=1),ut[R]!==F&&(o.vertexAttribDivisor(R,F),ut[R]=F)}function I(){const R=c.newAttributes,F=c.enabledAttributes;for(let ft=0,K=F.length;ft<K;ft++)F[ft]!==R[ft]&&(o.disableVertexAttribArray(ft),F[ft]=0)}function U(R,F,ft,K,ut,ct,X){X===!0?o.vertexAttribIPointer(R,F,ft,ut,ct):o.vertexAttribPointer(R,F,ft,K,ut,ct)}function w(R,F,ft,K){A();const ut=K.attributes,ct=ft.getAttributes(),X=F.defaultAttributeValues;for(const at in ct){const Q=ct[at];if(Q.location>=0){let St=ut[at];if(St===void 0&&(at==="instanceMatrix"&&R.instanceMatrix&&(St=R.instanceMatrix),at==="instanceColor"&&R.instanceColor&&(St=R.instanceColor)),St!==void 0){const Et=St.normalized,wt=St.itemSize,te=e.get(St);if(te===void 0)continue;const fe=te.buffer,D=te.type,j=te.bytesPerElement,vt=D===o.INT||D===o.UNSIGNED_INT||St.gpuType===jp;if(St.isInterleavedBufferAttribute){const lt=St.data,Dt=lt.stride,Yt=St.offset;if(lt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<Q.locationSize;Ct++)y(Q.location+Ct,lt.meshPerAttribute);R.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ct=0;Ct<Q.locationSize;Ct++)M(Q.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,fe);for(let Ct=0;Ct<Q.locationSize;Ct++)U(Q.location+Ct,wt/Q.locationSize,D,Et,Dt*j,(Yt+wt/Q.locationSize*Ct)*j,vt)}else{if(St.isInstancedBufferAttribute){for(let lt=0;lt<Q.locationSize;lt++)y(Q.location+lt,St.meshPerAttribute);R.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let lt=0;lt<Q.locationSize;lt++)M(Q.location+lt);o.bindBuffer(o.ARRAY_BUFFER,fe);for(let lt=0;lt<Q.locationSize;lt++)U(Q.location+lt,wt/Q.locationSize,D,Et,wt*j,wt/Q.locationSize*lt*j,vt)}}else if(X!==void 0){const Et=X[at];if(Et!==void 0)switch(Et.length){case 2:o.vertexAttrib2fv(Q.location,Et);break;case 3:o.vertexAttrib3fv(Q.location,Et);break;case 4:o.vertexAttrib4fv(Q.location,Et);break;default:o.vertexAttrib1fv(Q.location,Et)}}}}I()}function V(){G();for(const R in r){const F=r[R];for(const ft in F){const K=F[ft];for(const ut in K)v(K[ut].object),delete K[ut];delete F[ft]}delete r[R]}}function O(R){if(r[R.id]===void 0)return;const F=r[R.id];for(const ft in F){const K=F[ft];for(const ut in K)v(K[ut].object),delete K[ut];delete F[ft]}delete r[R.id]}function z(R){for(const F in r){const ft=r[F];if(ft[R.id]===void 0)continue;const K=ft[R.id];for(const ut in K)v(K[ut].object),delete K[ut];delete ft[R.id]}}function G(){L(),h=!0,c!==l&&(c=l,g(c.object))}function L(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:G,resetDefaultState:L,dispose:V,releaseStatesOfGeometry:O,releaseStatesOfProgram:z,initAttributes:A,enableAttribute:M,disableUnusedAttributes:I}}function v2(o,e,i){let r;function l(g){r=g}function c(g,v){o.drawArrays(r,g,v),i.update(v,r,1)}function h(g,v,m){m!==0&&(o.drawArraysInstanced(r,g,v,m),i.update(v,r,m))}function d(g,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,v,0,m);let S=0;for(let E=0;E<m;E++)S+=v[E];i.update(S,r,1)}function p(g,v,m,_){if(m===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<g.length;E++)h(g[E],v[E],_[E]);else{S.multiDrawArraysInstancedWEBGL(r,g,0,v,0,_,0,m);let E=0;for(let A=0;A<m;A++)E+=v[A]*_[A];i.update(E,r,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function _2(o,e,i,r){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(z){return!(z!==Li&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const G=z===Ji&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==Da&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Aa&&!G)}function p(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const v=p(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const m=i.logarithmicDepthBuffer===!0,_=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),I=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),U=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=E>0,O=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:m,reverseDepthBuffer:_,maxTextures:S,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:I,maxVaryings:U,maxFragmentUniforms:w,vertexTextures:V,maxSamples:O}}function x2(o){const e=this;let i=null,r=0,l=!1,c=!1;const h=new qr,d=new me,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,_){const S=m.length!==0||_||r!==0||l;return l=_,r=m.length,S},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(m,_){i=v(m,_,0)},this.setState=function(m,_,S){const E=m.clippingPlanes,A=m.clipIntersection,M=m.clipShadows,y=o.get(m);if(!l||E===null||E.length===0||c&&!M)c?v(null):g();else{const I=c?0:r,U=I*4;let w=y.clippingState||null;p.value=w,w=v(E,_,U,S);for(let V=0;V!==U;++V)w[V]=i[V];y.clippingState=w,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=I}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(m,_,S,E){const A=m!==null?m.length:0;let M=null;if(A!==0){if(M=p.value,E!==!0||M===null){const y=S+A*4,I=_.matrixWorldInverse;d.getNormalMatrix(I),(M===null||M.length<y)&&(M=new Float32Array(y));for(let U=0,w=S;U!==A;++U,w+=4)h.copy(m[U]).applyMatrix4(I,d),h.normal.toArray(M,w),M[w+3]=h.constant}p.value=M,p.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,M}}function y2(o){let e=new WeakMap;function i(h,d){return d===cp?h.mapping=lo:d===fp&&(h.mapping=uo),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===cp||d===fp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new GT(p.height);return g.fromEquirectangularTexture(o,h),e.set(h,g),h.addEventListener("dispose",l),i(g.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function c(){e=new WeakMap}return{get:r,dispose:c}}const io=4,rx=[.125,.215,.35,.446,.526,.582],Zr=20,Yd=new um,sx=new ce;let Wd=null,Zd=0,jd=0,Qd=!1;const Yr=(1+Math.sqrt(5))/2,$s=1/Yr,ox=[new $(-Yr,$s,0),new $(Yr,$s,0),new $(-$s,0,Yr),new $($s,0,Yr),new $(0,Yr,-$s),new $(0,Yr,$s),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],S2=new $;class kp{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,l=100,c={}){const{size:h=256,position:d=S2}=c;Wd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),jd=this._renderer.getActiveMipmapLevel(),Qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,r,l,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ux(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wd,Zd,jd),this._renderer.xr.enabled=Qd,e.scissorTest=!1,bc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===lo||e.mapping===uo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),jd=this._renderer.getActiveMipmapLevel(),Qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Ki,minFilter:Ki,generateMipmaps:!1,type:Ji,format:Li,colorSpace:ho,depthBuffer:!1},l=lx(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lx(e,i,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M2(c)),this._blurMaterial=E2(c,e,i)}return l}_compileMaterial(e){const i=new kn(this._lodPlanes[0],e);this._renderer.compile(i,Yd)}_sceneToCubeUV(e,i,r,l,c){const p=new Si(90,1,i,r),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,_=m.autoClear,S=m.toneMapping;m.getClearColor(sx),m.toneMapping=hr,m.autoClear=!1;const E=new Ic({name:"PMREM.Background",side:Kn,depthWrite:!1,depthTest:!1}),A=new kn(new Nl,E);let M=!1;const y=e.background;y?y.isColor&&(E.color.copy(y),e.background=null,M=!0):(E.color.copy(sx),M=!0);for(let I=0;I<6;I++){const U=I%3;U===0?(p.up.set(0,g[I],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x+v[I],c.y,c.z)):U===1?(p.up.set(0,0,g[I]),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y+v[I],c.z)):(p.up.set(0,g[I],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y,c.z+v[I]));const w=this._cubeSize;bc(l,U*w,I>2?w:0,w,w),m.setRenderTarget(l),M&&m.render(A,p),m.render(e,p)}A.geometry.dispose(),A.material.dispose(),m.toneMapping=S,m.autoClear=_,e.background=y}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===lo||e.mapping===uo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=cx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ux());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new kn(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const p=this._cubeSize;bc(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(h,Yd)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=ox[(l-c-1)%ox.length];this._blur(e,c-1,c,h,d)}i.autoClear=r}_blur(e,i,r,l,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,l,"latitudinal",c),this._halfBlur(h,e,r,r,l,"longitudinal",c)}_halfBlur(e,i,r,l,c,h,d){const p=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new kn(this._lodPlanes[l],g),_=g.uniforms,S=this._sizeLods[r]-1,E=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*Zr-1),A=c/E,M=isFinite(c)?1+Math.floor(v*A):Zr;M>Zr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Zr}`);const y=[];let I=0;for(let z=0;z<Zr;++z){const G=z/A,L=Math.exp(-G*G/2);y.push(L),z===0?I+=L:z<M&&(I+=2*L)}for(let z=0;z<y.length;z++)y[z]=y[z]/I;_.envMap.value=e.texture,_.samples.value=M,_.weights.value=y,_.latitudinal.value=h==="latitudinal",d&&(_.poleAxis.value=d);const{_lodMax:U}=this;_.dTheta.value=E,_.mipInt.value=U-r;const w=this._sizeLods[l],V=3*w*(l>U-io?l-U+io:0),O=4*(this._cubeSize-w);bc(i,V,O,3*w,2*w),p.setRenderTarget(i),p.render(m,Yd)}}function M2(o){const e=[],i=[],r=[];let l=o;const c=o-io+1+rx.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-io?p=rx[h-o+io-1]:h===0&&(p=0),r.push(p);const g=1/(d-2),v=-g,m=1+g,_=[v,v,m,v,m,m,v,v,m,m,v,m],S=6,E=6,A=3,M=2,y=1,I=new Float32Array(A*E*S),U=new Float32Array(M*E*S),w=new Float32Array(y*E*S);for(let O=0;O<S;O++){const z=O%3*2/3-1,G=O>2?0:-1,L=[z,G,0,z+2/3,G,0,z+2/3,G+1,0,z,G,0,z+2/3,G+1,0,z,G+1,0];I.set(L,A*E*O),U.set(_,M*E*O);const R=[O,O,O,O,O,O];w.set(R,y*E*O)}const V=new ea;V.setAttribute("position",new $i(I,A)),V.setAttribute("uv",new $i(U,M)),V.setAttribute("faceIndex",new $i(w,y)),e.push(V),l>io&&l--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function lx(o,e,i){const r=new Mi(o,e,i);return r.texture.mapping=Bc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function bc(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function E2(o,e,i){const r=new Float32Array(Zr),l=new $(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:Zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ca,depthTest:!1,depthWrite:!1})}function ux(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ca,depthTest:!1,depthWrite:!1})}function cx(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ca,depthTest:!1,depthWrite:!1})}function cm(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function T2(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const p=d.mapping,g=p===cp||p===fp,v=p===lo||p===uo;if(g||v){let m=e.get(d);const _=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return i===null&&(i=new kp(o)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const S=d.image;return g&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new kp(o)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function l(d){let p=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&p++;return p===g}function c(d){const p=d.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function b2(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&kr("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function A2(o,e,i,r){const l={},c=new WeakMap;function h(m){const _=m.target;_.index!==null&&e.remove(_.index);for(const E in _.attributes)e.remove(_.attributes[E]);_.removeEventListener("dispose",h),delete l[_.id];const S=c.get(_);S&&(e.remove(S),c.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function d(m,_){return l[_.id]===!0||(_.addEventListener("dispose",h),l[_.id]=!0,i.memory.geometries++),_}function p(m){const _=m.attributes;for(const S in _)e.update(_[S],o.ARRAY_BUFFER)}function g(m){const _=[],S=m.index,E=m.attributes.position;let A=0;if(S!==null){const I=S.array;A=S.version;for(let U=0,w=I.length;U<w;U+=3){const V=I[U+0],O=I[U+1],z=I[U+2];_.push(V,O,O,z,z,V)}}else if(E!==void 0){const I=E.array;A=E.version;for(let U=0,w=I.length/3-1;U<w;U+=3){const V=U+0,O=U+1,z=U+2;_.push(V,O,O,z,z,V)}}else return;const M=new($x(_)?ay:iy)(_,1);M.version=A;const y=c.get(m);y&&e.remove(y),c.set(m,M)}function v(m){const _=c.get(m);if(_){const S=m.index;S!==null&&_.version<S.version&&g(m)}else g(m);return c.get(m)}return{get:d,update:p,getWireframeAttribute:v}}function R2(o,e,i){let r;function l(_){r=_}let c,h;function d(_){c=_.type,h=_.bytesPerElement}function p(_,S){o.drawElements(r,S,c,_*h),i.update(S,r,1)}function g(_,S,E){E!==0&&(o.drawElementsInstanced(r,S,c,_*h,E),i.update(S,r,E))}function v(_,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,c,_,0,E);let M=0;for(let y=0;y<E;y++)M+=S[y];i.update(M,r,1)}function m(_,S,E,A){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let y=0;y<_.length;y++)g(_[y]/h,S[y],A[y]);else{M.multiDrawElementsInstancedWEBGL(r,S,0,c,_,0,A,0,E);let y=0;for(let I=0;I<E;I++)y+=S[I]*A[I];i.update(y,r,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function C2(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function w2(o,e,i){const r=new WeakMap,l=new rn;function c(h,d,p){const g=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let _=r.get(d);if(_===void 0||_.count!==m){let R=function(){G.dispose(),r.delete(d),d.removeEventListener("dispose",R)};var S=R;_!==void 0&&_.texture.dispose();const E=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],I=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let w=0;E===!0&&(w=1),A===!0&&(w=2),M===!0&&(w=3);let V=d.attributes.position.count*w,O=1;V>e.maxTextureSize&&(O=Math.ceil(V/e.maxTextureSize),V=e.maxTextureSize);const z=new Float32Array(V*O*4*m),G=new ty(z,V,O,m);G.type=Aa,G.needsUpdate=!0;const L=w*4;for(let F=0;F<m;F++){const ft=y[F],K=I[F],ut=U[F],ct=V*O*4*F;for(let X=0;X<ft.count;X++){const at=X*L;E===!0&&(l.fromBufferAttribute(ft,X),z[ct+at+0]=l.x,z[ct+at+1]=l.y,z[ct+at+2]=l.z,z[ct+at+3]=0),A===!0&&(l.fromBufferAttribute(K,X),z[ct+at+4]=l.x,z[ct+at+5]=l.y,z[ct+at+6]=l.z,z[ct+at+7]=0),M===!0&&(l.fromBufferAttribute(ut,X),z[ct+at+8]=l.x,z[ct+at+9]=l.y,z[ct+at+10]=l.z,z[ct+at+11]=ut.itemSize===4?l.w:1)}}_={count:m,texture:G,size:new Lt(V,O)},r.set(d,_),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let M=0;M<g.length;M++)E+=g[M];const A=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",A),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",_.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:c}}function D2(o,e,i,r){let l=new WeakMap;function c(p){const g=r.render.frame,v=p.geometry,m=e.get(p,v);if(l.get(m)!==g&&(e.update(m),l.set(m,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==g&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const _=p.skeleton;l.get(_)!==g&&(_.update(),l.set(_,g))}return m}function h(){l=new WeakMap}function d(p){const g=p.target;g.removeEventListener("dispose",d),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:c,dispose:h}}const Sy=new Jn,fx=new uy(1,1),My=new ty,Ey=new TT,Ty=new oy,hx=[],dx=[],px=new Float32Array(16),mx=new Float32Array(9),gx=new Float32Array(4);function _o(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let c=hx[l];if(c===void 0&&(c=new Float32Array(l),hx[l]=c),e!==0){r.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(c,d)}return c}function mn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function gn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Hc(o,e){let i=dx[e];i===void 0&&(i=new Int32Array(e),dx[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function U2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function N2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(mn(i,e))return;o.uniform2fv(this.addr,e),gn(i,e)}}function L2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(mn(i,e))return;o.uniform3fv(this.addr,e),gn(i,e)}}function O2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(mn(i,e))return;o.uniform4fv(this.addr,e),gn(i,e)}}function P2(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(mn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),gn(i,e)}else{if(mn(i,r))return;gx.set(r),o.uniformMatrix2fv(this.addr,!1,gx),gn(i,r)}}function z2(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(mn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),gn(i,e)}else{if(mn(i,r))return;mx.set(r),o.uniformMatrix3fv(this.addr,!1,mx),gn(i,r)}}function B2(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(mn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),gn(i,e)}else{if(mn(i,r))return;px.set(r),o.uniformMatrix4fv(this.addr,!1,px),gn(i,r)}}function I2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function F2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(mn(i,e))return;o.uniform2iv(this.addr,e),gn(i,e)}}function H2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(mn(i,e))return;o.uniform3iv(this.addr,e),gn(i,e)}}function G2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(mn(i,e))return;o.uniform4iv(this.addr,e),gn(i,e)}}function V2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function X2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(mn(i,e))return;o.uniform2uiv(this.addr,e),gn(i,e)}}function k2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(mn(i,e))return;o.uniform3uiv(this.addr,e),gn(i,e)}}function q2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(mn(i,e))return;o.uniform4uiv(this.addr,e),gn(i,e)}}function Y2(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(fx.compareFunction=Jx,c=fx):c=Sy,i.setTexture2D(e||c,l)}function W2(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||Ey,l)}function Z2(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||Ty,l)}function j2(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||My,l)}function Q2(o){switch(o){case 5126:return U2;case 35664:return N2;case 35665:return L2;case 35666:return O2;case 35674:return P2;case 35675:return z2;case 35676:return B2;case 5124:case 35670:return I2;case 35667:case 35671:return F2;case 35668:case 35672:return H2;case 35669:case 35673:return G2;case 5125:return V2;case 36294:return X2;case 36295:return k2;case 36296:return q2;case 35678:case 36198:case 36298:case 36306:case 35682:return Y2;case 35679:case 36299:case 36307:return W2;case 35680:case 36300:case 36308:case 36293:return Z2;case 36289:case 36303:case 36311:case 36292:return j2}}function K2(o,e){o.uniform1fv(this.addr,e)}function J2(o,e){const i=_o(e,this.size,2);o.uniform2fv(this.addr,i)}function $2(o,e){const i=_o(e,this.size,3);o.uniform3fv(this.addr,i)}function tR(o,e){const i=_o(e,this.size,4);o.uniform4fv(this.addr,i)}function eR(o,e){const i=_o(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function nR(o,e){const i=_o(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function iR(o,e){const i=_o(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function aR(o,e){o.uniform1iv(this.addr,e)}function rR(o,e){o.uniform2iv(this.addr,e)}function sR(o,e){o.uniform3iv(this.addr,e)}function oR(o,e){o.uniform4iv(this.addr,e)}function lR(o,e){o.uniform1uiv(this.addr,e)}function uR(o,e){o.uniform2uiv(this.addr,e)}function cR(o,e){o.uniform3uiv(this.addr,e)}function fR(o,e){o.uniform4uiv(this.addr,e)}function hR(o,e,i){const r=this.cache,l=e.length,c=Hc(i,l);mn(r,c)||(o.uniform1iv(this.addr,c),gn(r,c));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||Sy,c[h])}function dR(o,e,i){const r=this.cache,l=e.length,c=Hc(i,l);mn(r,c)||(o.uniform1iv(this.addr,c),gn(r,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||Ey,c[h])}function pR(o,e,i){const r=this.cache,l=e.length,c=Hc(i,l);mn(r,c)||(o.uniform1iv(this.addr,c),gn(r,c));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||Ty,c[h])}function mR(o,e,i){const r=this.cache,l=e.length,c=Hc(i,l);mn(r,c)||(o.uniform1iv(this.addr,c),gn(r,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||My,c[h])}function gR(o){switch(o){case 5126:return K2;case 35664:return J2;case 35665:return $2;case 35666:return tR;case 35674:return eR;case 35675:return nR;case 35676:return iR;case 5124:case 35670:return aR;case 35667:case 35671:return rR;case 35668:case 35672:return sR;case 35669:case 35673:return oR;case 5125:return lR;case 36294:return uR;case 36295:return cR;case 36296:return fR;case 35678:case 36198:case 36298:case 36306:case 35682:return hR;case 35679:case 36299:case 36307:return dR;case 35680:case 36300:case 36308:case 36293:return pR;case 36289:case 36303:case 36311:case 36292:return mR}}class vR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=Q2(i.type)}}class _R{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=gR(i.type)}}class xR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],r)}}}const Kd=/(\w+)(\])?(\[|\.)?/g;function vx(o,e){o.seq.push(e),o.map[e.id]=e}function yR(o,e,i){const r=o.name,l=r.length;for(Kd.lastIndex=0;;){const c=Kd.exec(r),h=Kd.lastIndex;let d=c[1];const p=c[2]==="]",g=c[3];if(p&&(d=d|0),g===void 0||g==="["&&h+2===l){vx(i,g===void 0?new vR(d,o,e):new _R(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new xR(d),vx(i,m)),i=m}}}class Nc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const c=e.getActiveUniform(i,l),h=e.getUniformLocation(i,c.name);yR(c,h,this)}}setValue(e,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],p=r[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&r.push(h)}return r}}function _x(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const SR=37297;let MR=0;function ER(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const xx=new me;function TR(o){Ue._getMatrix(xx,Ue.workingColorSpace,o);const e=`mat3( ${xx.elements.map(i=>i.toFixed(4))} )`;switch(Ue.getTransfer(o)){case Oc:return[e,"LinearTransferOETF"];case Ie:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function yx(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const h=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+ER(o.getShaderSource(e),h)}else return l}function bR(o,e){const i=TR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function AR(o,e){let i;switch(e){case Ox:i="Linear";break;case Px:i="Reinhard";break;case zx:i="Cineon";break;case Bx:i="ACESFilmic";break;case Zp:i="AgX";break;case Fx:i="Neutral";break;case Ix:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Ac=new $;function RR(){Ue.getLuminanceCoefficients(Ac);const o=Ac.x.toFixed(4),e=Ac.y.toFixed(4),i=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function wR(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function DR(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=o.getActiveAttrib(e,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function vl(o){return o!==""}function Sx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const UR=/^[ \t]*#include +<([\w\d./]+)>/gm;function qp(o){return o.replace(UR,LR)}const NR=new Map;function LR(o,e){let i=ve[e];if(i===void 0){const r=NR.get(e);if(r!==void 0)i=ve[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return qp(i)}const OR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ex(o){return o.replace(OR,PR)}function PR(o,e,i,r){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Tx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function zR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Nx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===SE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Zi&&(e="SHADOWMAP_TYPE_VSM"),e}function BR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case lo:case uo:e="ENVMAP_TYPE_CUBE";break;case Bc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function IR(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case uo:e="ENVMAP_MODE_REFRACTION";break}return e}function FR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Lx:e="ENVMAP_BLENDING_MULTIPLY";break;case HE:e="ENVMAP_BLENDING_MIX";break;case GE:e="ENVMAP_BLENDING_ADD";break}return e}function HR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function GR(o,e,i,r){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=zR(i),g=BR(i),v=IR(i),m=FR(i),_=HR(i),S=CR(i),E=wR(c),A=l.createProgram();let M,y,I=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(vl).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(vl).join(`
`),y.length>0&&(y+=`
`)):(M=[Tx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),y=[Tx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==hr?"#define TONE_MAPPING":"",i.toneMapping!==hr?ve.tonemapping_pars_fragment:"",i.toneMapping!==hr?AR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,bR("linearToOutputTexel",i.outputColorSpace),RR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(vl).join(`
`)),h=qp(h),h=Sx(h,i),h=Mx(h,i),d=qp(d),d=Sx(d,i),d=Mx(d,i),h=Ex(h),d=Ex(d),i.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",i.glslVersion===N_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===N_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const U=I+M+h,w=I+y+d,V=_x(l,l.VERTEX_SHADER,U),O=_x(l,l.FRAGMENT_SHADER,w);l.attachShader(A,V),l.attachShader(A,O),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function z(F){if(o.debug.checkShaderErrors){const ft=l.getProgramInfoLog(A).trim(),K=l.getShaderInfoLog(V).trim(),ut=l.getShaderInfoLog(O).trim();let ct=!0,X=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(ct=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,A,V,O);else{const at=yx(l,V,"vertex"),Q=yx(l,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+ft+`
`+at+`
`+Q)}else ft!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ft):(K===""||ut==="")&&(X=!1);X&&(F.diagnostics={runnable:ct,programLog:ft,vertexShader:{log:K,prefix:M},fragmentShader:{log:ut,prefix:y}})}l.deleteShader(V),l.deleteShader(O),G=new Nc(l,A),L=DR(l,A)}let G;this.getUniforms=function(){return G===void 0&&z(this),G};let L;this.getAttributes=function(){return L===void 0&&z(this),L};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=l.getProgramParameter(A,SR)),R},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=MR++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=V,this.fragmentShader=O,this}let VR=0;class XR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new kR(e),i.set(e,r)),r}}class kR{constructor(e){this.id=VR++,this.code=e,this.usedTimes=0}}function qR(o,e,i,r,l,c,h){const d=new ey,p=new XR,g=new Set,v=[],m=l.logarithmicDepthBuffer,_=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(L){return g.add(L),L===0?"uv":`uv${L}`}function M(L,R,F,ft,K){const ut=ft.fog,ct=K.geometry,X=L.isMeshStandardMaterial?ft.environment:null,at=(L.isMeshStandardMaterial?i:e).get(L.envMap||X),Q=at&&at.mapping===Bc?at.image.height:null,St=E[L.type];L.precision!==null&&(S=l.getMaxPrecision(L.precision),S!==L.precision&&console.warn("THREE.WebGLProgram.getParameters:",L.precision,"not supported, using",S,"instead."));const Et=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,wt=Et!==void 0?Et.length:0;let te=0;ct.morphAttributes.position!==void 0&&(te=1),ct.morphAttributes.normal!==void 0&&(te=2),ct.morphAttributes.color!==void 0&&(te=3);let fe,D,j,vt;if(St){const Re=ji[St];fe=Re.vertexShader,D=Re.fragmentShader}else fe=L.vertexShader,D=L.fragmentShader,p.update(L),j=p.getVertexShaderID(L),vt=p.getFragmentShaderID(L);const lt=o.getRenderTarget(),Dt=o.state.buffers.depth.getReversed(),Yt=K.isInstancedMesh===!0,Ct=K.isBatchedMesh===!0,Rt=!!L.map,ot=!!L.matcap,xt=!!at,P=!!L.aoMap,Zt=!!L.lightMap,Tt=!!L.bumpMap,Ut=!!L.normalMap,_t=!!L.displacementMap,Kt=!!L.emissiveMap,Bt=!!L.metalnessMap,N=!!L.roughnessMap,b=L.anisotropy>0,nt=L.clearcoat>0,pt=L.dispersion>0,Mt=L.iridescence>0,gt=L.sheen>0,Qt=L.transmission>0,It=b&&!!L.anisotropyMap,Ft=nt&&!!L.clearcoatMap,ge=nt&&!!L.clearcoatNormalMap,At=nt&&!!L.clearcoatRoughnessMap,Wt=Mt&&!!L.iridescenceMap,ie=Mt&&!!L.iridescenceThicknessMap,re=gt&&!!L.sheenColorMap,qt=gt&&!!L.sheenRoughnessMap,ye=!!L.specularMap,he=!!L.specularColorMap,Fe=!!L.specularIntensityMap,k=Qt&&!!L.transmissionMap,Gt=Qt&&!!L.thicknessMap,ht=!!L.gradientMap,yt=!!L.alphaMap,Vt=L.alphaTest>0,Xt=!!L.alphaHash,ue=!!L.extensions;let je=hr;L.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(je=o.toneMapping);const vn={shaderID:St,shaderType:L.type,shaderName:L.name,vertexShader:fe,fragmentShader:D,defines:L.defines,customVertexShaderID:j,customFragmentShaderID:vt,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:S,batching:Ct,batchingColor:Ct&&K._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&K.instanceColor!==null,instancingMorph:Yt&&K.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:lt===null?o.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:ho,alphaToCoverage:!!L.alphaToCoverage,map:Rt,matcap:ot,envMap:xt,envMapMode:xt&&at.mapping,envMapCubeUVHeight:Q,aoMap:P,lightMap:Zt,bumpMap:Tt,normalMap:Ut,displacementMap:_&&_t,emissiveMap:Kt,normalMapObjectSpace:Ut&&L.normalMapType===qE,normalMapTangentSpace:Ut&&L.normalMapType===Kx,metalnessMap:Bt,roughnessMap:N,anisotropy:b,anisotropyMap:It,clearcoat:nt,clearcoatMap:Ft,clearcoatNormalMap:ge,clearcoatRoughnessMap:At,dispersion:pt,iridescence:Mt,iridescenceMap:Wt,iridescenceThicknessMap:ie,sheen:gt,sheenColorMap:re,sheenRoughnessMap:qt,specularMap:ye,specularColorMap:he,specularIntensityMap:Fe,transmission:Qt,transmissionMap:k,thicknessMap:Gt,gradientMap:ht,opaque:L.transparent===!1&&L.blending===ao&&L.alphaToCoverage===!1,alphaMap:yt,alphaTest:Vt,alphaHash:Xt,combine:L.combine,mapUv:Rt&&A(L.map.channel),aoMapUv:P&&A(L.aoMap.channel),lightMapUv:Zt&&A(L.lightMap.channel),bumpMapUv:Tt&&A(L.bumpMap.channel),normalMapUv:Ut&&A(L.normalMap.channel),displacementMapUv:_t&&A(L.displacementMap.channel),emissiveMapUv:Kt&&A(L.emissiveMap.channel),metalnessMapUv:Bt&&A(L.metalnessMap.channel),roughnessMapUv:N&&A(L.roughnessMap.channel),anisotropyMapUv:It&&A(L.anisotropyMap.channel),clearcoatMapUv:Ft&&A(L.clearcoatMap.channel),clearcoatNormalMapUv:ge&&A(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&A(L.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&A(L.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&A(L.iridescenceThicknessMap.channel),sheenColorMapUv:re&&A(L.sheenColorMap.channel),sheenRoughnessMapUv:qt&&A(L.sheenRoughnessMap.channel),specularMapUv:ye&&A(L.specularMap.channel),specularColorMapUv:he&&A(L.specularColorMap.channel),specularIntensityMapUv:Fe&&A(L.specularIntensityMap.channel),transmissionMapUv:k&&A(L.transmissionMap.channel),thicknessMapUv:Gt&&A(L.thicknessMap.channel),alphaMapUv:yt&&A(L.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(Ut||b),vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!ct.attributes.uv&&(Rt||yt),fog:!!ut,useFog:L.fog===!0,fogExp2:!!ut&&ut.isFogExp2,flatShading:L.flatShading===!0,sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Dt,skinning:K.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:te,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:L.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:je,decodeVideoTexture:Rt&&L.map.isVideoTexture===!0&&Ue.getTransfer(L.map.colorSpace)===Ie,decodeVideoTextureEmissive:Kt&&L.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(L.emissiveMap.colorSpace)===Ie,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===Qi,flipSided:L.side===Kn,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:ue&&L.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&L.extensions.multiDraw===!0||Ct)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return vn.vertexUv1s=g.has(1),vn.vertexUv2s=g.has(2),vn.vertexUv3s=g.has(3),g.clear(),vn}function y(L){const R=[];if(L.shaderID?R.push(L.shaderID):(R.push(L.customVertexShaderID),R.push(L.customFragmentShaderID)),L.defines!==void 0)for(const F in L.defines)R.push(F),R.push(L.defines[F]);return L.isRawShaderMaterial===!1&&(I(R,L),U(R,L),R.push(o.outputColorSpace)),R.push(L.customProgramCacheKey),R.join()}function I(L,R){L.push(R.precision),L.push(R.outputColorSpace),L.push(R.envMapMode),L.push(R.envMapCubeUVHeight),L.push(R.mapUv),L.push(R.alphaMapUv),L.push(R.lightMapUv),L.push(R.aoMapUv),L.push(R.bumpMapUv),L.push(R.normalMapUv),L.push(R.displacementMapUv),L.push(R.emissiveMapUv),L.push(R.metalnessMapUv),L.push(R.roughnessMapUv),L.push(R.anisotropyMapUv),L.push(R.clearcoatMapUv),L.push(R.clearcoatNormalMapUv),L.push(R.clearcoatRoughnessMapUv),L.push(R.iridescenceMapUv),L.push(R.iridescenceThicknessMapUv),L.push(R.sheenColorMapUv),L.push(R.sheenRoughnessMapUv),L.push(R.specularMapUv),L.push(R.specularColorMapUv),L.push(R.specularIntensityMapUv),L.push(R.transmissionMapUv),L.push(R.thicknessMapUv),L.push(R.combine),L.push(R.fogExp2),L.push(R.sizeAttenuation),L.push(R.morphTargetsCount),L.push(R.morphAttributeCount),L.push(R.numDirLights),L.push(R.numPointLights),L.push(R.numSpotLights),L.push(R.numSpotLightMaps),L.push(R.numHemiLights),L.push(R.numRectAreaLights),L.push(R.numDirLightShadows),L.push(R.numPointLightShadows),L.push(R.numSpotLightShadows),L.push(R.numSpotLightShadowsWithMaps),L.push(R.numLightProbes),L.push(R.shadowMapType),L.push(R.toneMapping),L.push(R.numClippingPlanes),L.push(R.numClipIntersection),L.push(R.depthPacking)}function U(L,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),L.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reverseDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),L.push(d.mask)}function w(L){const R=E[L.type];let F;if(R){const ft=ji[R];F=bl.clone(ft.uniforms)}else F=L.uniforms;return F}function V(L,R){let F;for(let ft=0,K=v.length;ft<K;ft++){const ut=v[ft];if(ut.cacheKey===R){F=ut,++F.usedTimes;break}}return F===void 0&&(F=new GR(o,R,L,c),v.push(F)),F}function O(L){if(--L.usedTimes===0){const R=v.indexOf(L);v[R]=v[v.length-1],v.pop(),L.destroy()}}function z(L){p.remove(L)}function G(){p.dispose()}return{getParameters:M,getProgramCacheKey:y,getUniforms:w,acquireProgram:V,releaseProgram:O,releaseShaderCache:z,programs:v,dispose:G}}function YR(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function c(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:c}}function WR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function bx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Ax(){const o=[];let e=0;const i=[],r=[],l=[];function c(){e=0,i.length=0,r.length=0,l.length=0}function h(m,_,S,E,A,M){let y=o[e];return y===void 0?(y={id:m.id,object:m,geometry:_,material:S,groupOrder:E,renderOrder:m.renderOrder,z:A,group:M},o[e]=y):(y.id=m.id,y.object=m,y.geometry=_,y.material=S,y.groupOrder=E,y.renderOrder=m.renderOrder,y.z=A,y.group=M),e++,y}function d(m,_,S,E,A,M){const y=h(m,_,S,E,A,M);S.transmission>0?r.push(y):S.transparent===!0?l.push(y):i.push(y)}function p(m,_,S,E,A,M){const y=h(m,_,S,E,A,M);S.transmission>0?r.unshift(y):S.transparent===!0?l.unshift(y):i.unshift(y)}function g(m,_){i.length>1&&i.sort(m||WR),r.length>1&&r.sort(_||bx),l.length>1&&l.sort(_||bx)}function v(){for(let m=e,_=o.length;m<_;m++){const S=o[m];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:d,unshift:p,finish:v,sort:g}}function ZR(){let o=new WeakMap;function e(r,l){const c=o.get(r);let h;return c===void 0?(h=new Ax,o.set(r,[h])):l>=c.length?(h=new Ax,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function jR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new $,color:new ce};break;case"SpotLight":i={position:new $,direction:new $,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new $,color:new ce,distance:0,decay:0};break;case"HemisphereLight":i={direction:new $,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":i={color:new ce,position:new $,halfWidth:new $,halfHeight:new $};break}return o[e.id]=i,i}}}function QR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let KR=0;function JR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function $R(o){const e=new jR,i=QR(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new $);const l=new $,c=new tn,h=new tn;function d(g){let v=0,m=0,_=0;for(let L=0;L<9;L++)r.probe[L].set(0,0,0);let S=0,E=0,A=0,M=0,y=0,I=0,U=0,w=0,V=0,O=0,z=0;g.sort(JR);for(let L=0,R=g.length;L<R;L++){const F=g[L],ft=F.color,K=F.intensity,ut=F.distance,ct=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)v+=ft.r*K,m+=ft.g*K,_+=ft.b*K;else if(F.isLightProbe){for(let X=0;X<9;X++)r.probe[X].addScaledVector(F.sh.coefficients[X],K);z++}else if(F.isDirectionalLight){const X=e.get(F);if(X.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const at=F.shadow,Q=i.get(F);Q.shadowIntensity=at.intensity,Q.shadowBias=at.bias,Q.shadowNormalBias=at.normalBias,Q.shadowRadius=at.radius,Q.shadowMapSize=at.mapSize,r.directionalShadow[S]=Q,r.directionalShadowMap[S]=ct,r.directionalShadowMatrix[S]=F.shadow.matrix,I++}r.directional[S]=X,S++}else if(F.isSpotLight){const X=e.get(F);X.position.setFromMatrixPosition(F.matrixWorld),X.color.copy(ft).multiplyScalar(K),X.distance=ut,X.coneCos=Math.cos(F.angle),X.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),X.decay=F.decay,r.spot[A]=X;const at=F.shadow;if(F.map&&(r.spotLightMap[V]=F.map,V++,at.updateMatrices(F),F.castShadow&&O++),r.spotLightMatrix[A]=at.matrix,F.castShadow){const Q=i.get(F);Q.shadowIntensity=at.intensity,Q.shadowBias=at.bias,Q.shadowNormalBias=at.normalBias,Q.shadowRadius=at.radius,Q.shadowMapSize=at.mapSize,r.spotShadow[A]=Q,r.spotShadowMap[A]=ct,w++}A++}else if(F.isRectAreaLight){const X=e.get(F);X.color.copy(ft).multiplyScalar(K),X.halfWidth.set(F.width*.5,0,0),X.halfHeight.set(0,F.height*.5,0),r.rectArea[M]=X,M++}else if(F.isPointLight){const X=e.get(F);if(X.color.copy(F.color).multiplyScalar(F.intensity),X.distance=F.distance,X.decay=F.decay,F.castShadow){const at=F.shadow,Q=i.get(F);Q.shadowIntensity=at.intensity,Q.shadowBias=at.bias,Q.shadowNormalBias=at.normalBias,Q.shadowRadius=at.radius,Q.shadowMapSize=at.mapSize,Q.shadowCameraNear=at.camera.near,Q.shadowCameraFar=at.camera.far,r.pointShadow[E]=Q,r.pointShadowMap[E]=ct,r.pointShadowMatrix[E]=F.shadow.matrix,U++}r.point[E]=X,E++}else if(F.isHemisphereLight){const X=e.get(F);X.skyColor.copy(F.color).multiplyScalar(K),X.groundColor.copy(F.groundColor).multiplyScalar(K),r.hemi[y]=X,y++}}M>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ht.LTC_FLOAT_1,r.rectAreaLTC2=Ht.LTC_FLOAT_2):(r.rectAreaLTC1=Ht.LTC_HALF_1,r.rectAreaLTC2=Ht.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=m,r.ambient[2]=_;const G=r.hash;(G.directionalLength!==S||G.pointLength!==E||G.spotLength!==A||G.rectAreaLength!==M||G.hemiLength!==y||G.numDirectionalShadows!==I||G.numPointShadows!==U||G.numSpotShadows!==w||G.numSpotMaps!==V||G.numLightProbes!==z)&&(r.directional.length=S,r.spot.length=A,r.rectArea.length=M,r.point.length=E,r.hemi.length=y,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.pointShadow.length=U,r.pointShadowMap.length=U,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=I,r.pointShadowMatrix.length=U,r.spotLightMatrix.length=w+V-O,r.spotLightMap.length=V,r.numSpotLightShadowsWithMaps=O,r.numLightProbes=z,G.directionalLength=S,G.pointLength=E,G.spotLength=A,G.rectAreaLength=M,G.hemiLength=y,G.numDirectionalShadows=I,G.numPointShadows=U,G.numSpotShadows=w,G.numSpotMaps=V,G.numLightProbes=z,r.version=KR++)}function p(g,v){let m=0,_=0,S=0,E=0,A=0;const M=v.matrixWorldInverse;for(let y=0,I=g.length;y<I;y++){const U=g[y];if(U.isDirectionalLight){const w=r.directional[m];w.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(M),m++}else if(U.isSpotLight){const w=r.spot[S];w.position.setFromMatrixPosition(U.matrixWorld),w.position.applyMatrix4(M),w.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(M),S++}else if(U.isRectAreaLight){const w=r.rectArea[E];w.position.setFromMatrixPosition(U.matrixWorld),w.position.applyMatrix4(M),h.identity(),c.copy(U.matrixWorld),c.premultiply(M),h.extractRotation(c),w.halfWidth.set(U.width*.5,0,0),w.halfHeight.set(0,U.height*.5,0),w.halfWidth.applyMatrix4(h),w.halfHeight.applyMatrix4(h),E++}else if(U.isPointLight){const w=r.point[_];w.position.setFromMatrixPosition(U.matrixWorld),w.position.applyMatrix4(M),_++}else if(U.isHemisphereLight){const w=r.hemi[A];w.direction.setFromMatrixPosition(U.matrixWorld),w.direction.transformDirection(M),A++}}}return{setup:d,setupView:p,state:r}}function Rx(o){const e=new $R(o),i=[],r=[];function l(v){g.camera=v,i.length=0,r.length=0}function c(v){i.push(v)}function h(v){r.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const g={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:d,setupLightsView:p,pushLight:c,pushShadow:h}}function tC(o){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new Rx(o),e.set(l,[d])):c>=h.length?(d=new Rx(o),h.push(d)):d=h[c],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const eC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function iC(o,e,i){let r=new am;const l=new Lt,c=new Lt,h=new rn,d=new b1({depthPacking:kE}),p=new A1,g={},v=i.maxTextureSize,m={[dr]:Kn,[Kn]:dr,[Qi]:Qi},_=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:eC,fragmentShader:nC}),S=_.clone();S.defines.HORIZONTAL_PASS=1;const E=new ea;E.setAttribute("position",new $i(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new kn(E,_),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nx;let y=this.type;this.render=function(O,z,G){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||O.length===0)return;const L=o.getRenderTarget(),R=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),ft=o.state;ft.setBlending(Ca),ft.buffers.color.setClear(1,1,1,1),ft.buffers.depth.setTest(!0),ft.setScissorTest(!1);const K=y!==Zi&&this.type===Zi,ut=y===Zi&&this.type!==Zi;for(let ct=0,X=O.length;ct<X;ct++){const at=O[ct],Q=at.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;l.copy(Q.mapSize);const St=Q.getFrameExtents();if(l.multiply(St),c.copy(Q.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/St.x),l.x=c.x*St.x,Q.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/St.y),l.y=c.y*St.y,Q.mapSize.y=c.y)),Q.map===null||K===!0||ut===!0){const wt=this.type!==Zi?{minFilter:Oi,magFilter:Oi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Mi(l.x,l.y,wt),Q.map.texture.name=at.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const Et=Q.getViewportCount();for(let wt=0;wt<Et;wt++){const te=Q.getViewport(wt);h.set(c.x*te.x,c.y*te.y,c.x*te.z,c.y*te.w),ft.viewport(h),Q.updateMatrices(at,wt),r=Q.getFrustum(),w(z,G,Q.camera,at,this.type)}Q.isPointLightShadow!==!0&&this.type===Zi&&I(Q,G),Q.needsUpdate=!1}y=this.type,M.needsUpdate=!1,o.setRenderTarget(L,R,F)};function I(O,z){const G=e.update(A);_.defines.VSM_SAMPLES!==O.blurSamples&&(_.defines.VSM_SAMPLES=O.blurSamples,S.defines.VSM_SAMPLES=O.blurSamples,_.needsUpdate=!0,S.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new Mi(l.x,l.y)),_.uniforms.shadow_pass.value=O.map.texture,_.uniforms.resolution.value=O.mapSize,_.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(z,null,G,_,A,null),S.uniforms.shadow_pass.value=O.mapPass.texture,S.uniforms.resolution.value=O.mapSize,S.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(z,null,G,S,A,null)}function U(O,z,G,L){let R=null;const F=G.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(F!==void 0)R=F;else if(R=G.isPointLight===!0?p:d,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const ft=R.uuid,K=z.uuid;let ut=g[ft];ut===void 0&&(ut={},g[ft]=ut);let ct=ut[K];ct===void 0&&(ct=R.clone(),ut[K]=ct,z.addEventListener("dispose",V)),R=ct}if(R.visible=z.visible,R.wireframe=z.wireframe,L===Zi?R.side=z.shadowSide!==null?z.shadowSide:z.side:R.side=z.shadowSide!==null?z.shadowSide:m[z.side],R.alphaMap=z.alphaMap,R.alphaTest=z.alphaTest,R.map=z.map,R.clipShadows=z.clipShadows,R.clippingPlanes=z.clippingPlanes,R.clipIntersection=z.clipIntersection,R.displacementMap=z.displacementMap,R.displacementScale=z.displacementScale,R.displacementBias=z.displacementBias,R.wireframeLinewidth=z.wireframeLinewidth,R.linewidth=z.linewidth,G.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const ft=o.properties.get(R);ft.light=G}return R}function w(O,z,G,L,R){if(O.visible===!1)return;if(O.layers.test(z.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&R===Zi)&&(!O.frustumCulled||r.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,O.matrixWorld);const K=e.update(O),ut=O.material;if(Array.isArray(ut)){const ct=K.groups;for(let X=0,at=ct.length;X<at;X++){const Q=ct[X],St=ut[Q.materialIndex];if(St&&St.visible){const Et=U(O,St,L,R);O.onBeforeShadow(o,O,z,G,K,Et,Q),o.renderBufferDirect(G,null,K,Et,O,Q),O.onAfterShadow(o,O,z,G,K,Et,Q)}}}else if(ut.visible){const ct=U(O,ut,L,R);O.onBeforeShadow(o,O,z,G,K,ct,null),o.renderBufferDirect(G,null,K,ct,O,null),O.onAfterShadow(o,O,z,G,K,ct,null)}}const ft=O.children;for(let K=0,ut=ft.length;K<ut;K++)w(ft[K],z,G,L,R)}function V(O){O.target.removeEventListener("dispose",V);for(const G in g){const L=g[G],R=O.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}const aC={[ip]:ap,[rp]:lp,[sp]:up,[oo]:op,[ap]:ip,[lp]:rp,[up]:sp,[op]:oo};function rC(o,e){function i(){let k=!1;const Gt=new rn;let ht=null;const yt=new rn(0,0,0,0);return{setMask:function(Vt){ht!==Vt&&!k&&(o.colorMask(Vt,Vt,Vt,Vt),ht=Vt)},setLocked:function(Vt){k=Vt},setClear:function(Vt,Xt,ue,je,vn){vn===!0&&(Vt*=je,Xt*=je,ue*=je),Gt.set(Vt,Xt,ue,je),yt.equals(Gt)===!1&&(o.clearColor(Vt,Xt,ue,je),yt.copy(Gt))},reset:function(){k=!1,ht=null,yt.set(-1,0,0,0)}}}function r(){let k=!1,Gt=!1,ht=null,yt=null,Vt=null;return{setReversed:function(Xt){if(Gt!==Xt){const ue=e.get("EXT_clip_control");Gt?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT);const je=Vt;Vt=null,this.setClear(je)}Gt=Xt},getReversed:function(){return Gt},setTest:function(Xt){Xt?lt(o.DEPTH_TEST):Dt(o.DEPTH_TEST)},setMask:function(Xt){ht!==Xt&&!k&&(o.depthMask(Xt),ht=Xt)},setFunc:function(Xt){if(Gt&&(Xt=aC[Xt]),yt!==Xt){switch(Xt){case ip:o.depthFunc(o.NEVER);break;case ap:o.depthFunc(o.ALWAYS);break;case rp:o.depthFunc(o.LESS);break;case oo:o.depthFunc(o.LEQUAL);break;case sp:o.depthFunc(o.EQUAL);break;case op:o.depthFunc(o.GEQUAL);break;case lp:o.depthFunc(o.GREATER);break;case up:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}yt=Xt}},setLocked:function(Xt){k=Xt},setClear:function(Xt){Vt!==Xt&&(Gt&&(Xt=1-Xt),o.clearDepth(Xt),Vt=Xt)},reset:function(){k=!1,ht=null,yt=null,Vt=null,Gt=!1}}}function l(){let k=!1,Gt=null,ht=null,yt=null,Vt=null,Xt=null,ue=null,je=null,vn=null;return{setTest:function(Re){k||(Re?lt(o.STENCIL_TEST):Dt(o.STENCIL_TEST))},setMask:function(Re){Gt!==Re&&!k&&(o.stencilMask(Re),Gt=Re)},setFunc:function(Re,We,_n){(ht!==Re||yt!==We||Vt!==_n)&&(o.stencilFunc(Re,We,_n),ht=Re,yt=We,Vt=_n)},setOp:function(Re,We,_n){(Xt!==Re||ue!==We||je!==_n)&&(o.stencilOp(Re,We,_n),Xt=Re,ue=We,je=_n)},setLocked:function(Re){k=Re},setClear:function(Re){vn!==Re&&(o.clearStencil(Re),vn=Re)},reset:function(){k=!1,Gt=null,ht=null,yt=null,Vt=null,Xt=null,ue=null,je=null,vn=null}}}const c=new i,h=new r,d=new l,p=new WeakMap,g=new WeakMap;let v={},m={},_=new WeakMap,S=[],E=null,A=!1,M=null,y=null,I=null,U=null,w=null,V=null,O=null,z=new ce(0,0,0),G=0,L=!1,R=null,F=null,ft=null,K=null,ut=null;const ct=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,at=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Q)[1]),X=at>=1):Q.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),X=at>=2);let St=null,Et={};const wt=o.getParameter(o.SCISSOR_BOX),te=o.getParameter(o.VIEWPORT),fe=new rn().fromArray(wt),D=new rn().fromArray(te);function j(k,Gt,ht,yt){const Vt=new Uint8Array(4),Xt=o.createTexture();o.bindTexture(k,Xt),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ue=0;ue<ht;ue++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(Gt,0,o.RGBA,1,1,yt,0,o.RGBA,o.UNSIGNED_BYTE,Vt):o.texImage2D(Gt+ue,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Vt);return Xt}const vt={};vt[o.TEXTURE_2D]=j(o.TEXTURE_2D,o.TEXTURE_2D,1),vt[o.TEXTURE_CUBE_MAP]=j(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[o.TEXTURE_2D_ARRAY]=j(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),vt[o.TEXTURE_3D]=j(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),lt(o.DEPTH_TEST),h.setFunc(oo),Tt(!1),Ut(R_),lt(o.CULL_FACE),P(Ca);function lt(k){v[k]!==!0&&(o.enable(k),v[k]=!0)}function Dt(k){v[k]!==!1&&(o.disable(k),v[k]=!1)}function Yt(k,Gt){return m[k]!==Gt?(o.bindFramebuffer(k,Gt),m[k]=Gt,k===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Gt),k===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Gt),!0):!1}function Ct(k,Gt){let ht=S,yt=!1;if(k){ht=_.get(Gt),ht===void 0&&(ht=[],_.set(Gt,ht));const Vt=k.textures;if(ht.length!==Vt.length||ht[0]!==o.COLOR_ATTACHMENT0){for(let Xt=0,ue=Vt.length;Xt<ue;Xt++)ht[Xt]=o.COLOR_ATTACHMENT0+Xt;ht.length=Vt.length,yt=!0}}else ht[0]!==o.BACK&&(ht[0]=o.BACK,yt=!0);yt&&o.drawBuffers(ht)}function Rt(k){return E!==k?(o.useProgram(k),E=k,!0):!1}const ot={[Wr]:o.FUNC_ADD,[EE]:o.FUNC_SUBTRACT,[TE]:o.FUNC_REVERSE_SUBTRACT};ot[bE]=o.MIN,ot[AE]=o.MAX;const xt={[RE]:o.ZERO,[CE]:o.ONE,[wE]:o.SRC_COLOR,[ep]:o.SRC_ALPHA,[PE]:o.SRC_ALPHA_SATURATE,[LE]:o.DST_COLOR,[UE]:o.DST_ALPHA,[DE]:o.ONE_MINUS_SRC_COLOR,[np]:o.ONE_MINUS_SRC_ALPHA,[OE]:o.ONE_MINUS_DST_COLOR,[NE]:o.ONE_MINUS_DST_ALPHA,[zE]:o.CONSTANT_COLOR,[BE]:o.ONE_MINUS_CONSTANT_COLOR,[IE]:o.CONSTANT_ALPHA,[FE]:o.ONE_MINUS_CONSTANT_ALPHA};function P(k,Gt,ht,yt,Vt,Xt,ue,je,vn,Re){if(k===Ca){A===!0&&(Dt(o.BLEND),A=!1);return}if(A===!1&&(lt(o.BLEND),A=!0),k!==ME){if(k!==M||Re!==L){if((y!==Wr||w!==Wr)&&(o.blendEquation(o.FUNC_ADD),y=Wr,w=Wr),Re)switch(k){case ao:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case tp:o.blendFunc(o.ONE,o.ONE);break;case C_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case w_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ao:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case tp:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case C_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case w_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}I=null,U=null,V=null,O=null,z.set(0,0,0),G=0,M=k,L=Re}return}Vt=Vt||Gt,Xt=Xt||ht,ue=ue||yt,(Gt!==y||Vt!==w)&&(o.blendEquationSeparate(ot[Gt],ot[Vt]),y=Gt,w=Vt),(ht!==I||yt!==U||Xt!==V||ue!==O)&&(o.blendFuncSeparate(xt[ht],xt[yt],xt[Xt],xt[ue]),I=ht,U=yt,V=Xt,O=ue),(je.equals(z)===!1||vn!==G)&&(o.blendColor(je.r,je.g,je.b,vn),z.copy(je),G=vn),M=k,L=!1}function Zt(k,Gt){k.side===Qi?Dt(o.CULL_FACE):lt(o.CULL_FACE);let ht=k.side===Kn;Gt&&(ht=!ht),Tt(ht),k.blending===ao&&k.transparent===!1?P(Ca):P(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),h.setFunc(k.depthFunc),h.setTest(k.depthTest),h.setMask(k.depthWrite),c.setMask(k.colorWrite);const yt=k.stencilWrite;d.setTest(yt),yt&&(d.setMask(k.stencilWriteMask),d.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),d.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Kt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?lt(o.SAMPLE_ALPHA_TO_COVERAGE):Dt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(k){R!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),R=k)}function Ut(k){k!==xE?(lt(o.CULL_FACE),k!==F&&(k===R_?o.cullFace(o.BACK):k===yE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Dt(o.CULL_FACE),F=k}function _t(k){k!==ft&&(X&&o.lineWidth(k),ft=k)}function Kt(k,Gt,ht){k?(lt(o.POLYGON_OFFSET_FILL),(K!==Gt||ut!==ht)&&(o.polygonOffset(Gt,ht),K=Gt,ut=ht)):Dt(o.POLYGON_OFFSET_FILL)}function Bt(k){k?lt(o.SCISSOR_TEST):Dt(o.SCISSOR_TEST)}function N(k){k===void 0&&(k=o.TEXTURE0+ct-1),St!==k&&(o.activeTexture(k),St=k)}function b(k,Gt,ht){ht===void 0&&(St===null?ht=o.TEXTURE0+ct-1:ht=St);let yt=Et[ht];yt===void 0&&(yt={type:void 0,texture:void 0},Et[ht]=yt),(yt.type!==k||yt.texture!==Gt)&&(St!==ht&&(o.activeTexture(ht),St=ht),o.bindTexture(k,Gt||vt[k]),yt.type=k,yt.texture=Gt)}function nt(){const k=Et[St];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function pt(){try{o.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{o.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{o.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Qt(){try{o.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function It(){try{o.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ft(){try{o.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ge(){try{o.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function At(){try{o.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Wt(){try{o.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{o.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function re(k){fe.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),fe.copy(k))}function qt(k){D.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),D.copy(k))}function ye(k,Gt){let ht=g.get(Gt);ht===void 0&&(ht=new WeakMap,g.set(Gt,ht));let yt=ht.get(k);yt===void 0&&(yt=o.getUniformBlockIndex(Gt,k.name),ht.set(k,yt))}function he(k,Gt){const yt=g.get(Gt).get(k);p.get(Gt)!==yt&&(o.uniformBlockBinding(Gt,yt,k.__bindingPointIndex),p.set(Gt,yt))}function Fe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},St=null,Et={},m={},_=new WeakMap,S=[],E=null,A=!1,M=null,y=null,I=null,U=null,w=null,V=null,O=null,z=new ce(0,0,0),G=0,L=!1,R=null,F=null,ft=null,K=null,ut=null,fe.set(0,0,o.canvas.width,o.canvas.height),D.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:lt,disable:Dt,bindFramebuffer:Yt,drawBuffers:Ct,useProgram:Rt,setBlending:P,setMaterial:Zt,setFlipSided:Tt,setCullFace:Ut,setLineWidth:_t,setPolygonOffset:Kt,setScissorTest:Bt,activeTexture:N,bindTexture:b,unbindTexture:nt,compressedTexImage2D:pt,compressedTexImage3D:Mt,texImage2D:Wt,texImage3D:ie,updateUBOMapping:ye,uniformBlockBinding:he,texStorage2D:ge,texStorage3D:At,texSubImage2D:gt,texSubImage3D:Qt,compressedTexSubImage2D:It,compressedTexSubImage3D:Ft,scissor:re,viewport:qt,reset:Fe}}function sC(o,e,i,r,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Lt,v=new WeakMap;let m;const _=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(N,b){return S?new OffscreenCanvas(N,b):zc("canvas")}function A(N,b,nt){let pt=1;const Mt=Bt(N);if((Mt.width>nt||Mt.height>nt)&&(pt=nt/Math.max(Mt.width,Mt.height)),pt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const gt=Math.floor(pt*Mt.width),Qt=Math.floor(pt*Mt.height);m===void 0&&(m=E(gt,Qt));const It=b?E(gt,Qt):m;return It.width=gt,It.height=Qt,It.getContext("2d").drawImage(N,0,0,gt,Qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+gt+"x"+Qt+")."),It}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),N;return N}function M(N){return N.generateMipmaps}function y(N){o.generateMipmap(N)}function I(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(N,b,nt,pt,Mt=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let gt=b;if(b===o.RED&&(nt===o.FLOAT&&(gt=o.R32F),nt===o.HALF_FLOAT&&(gt=o.R16F),nt===o.UNSIGNED_BYTE&&(gt=o.R8)),b===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(gt=o.R8UI),nt===o.UNSIGNED_SHORT&&(gt=o.R16UI),nt===o.UNSIGNED_INT&&(gt=o.R32UI),nt===o.BYTE&&(gt=o.R8I),nt===o.SHORT&&(gt=o.R16I),nt===o.INT&&(gt=o.R32I)),b===o.RG&&(nt===o.FLOAT&&(gt=o.RG32F),nt===o.HALF_FLOAT&&(gt=o.RG16F),nt===o.UNSIGNED_BYTE&&(gt=o.RG8)),b===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(gt=o.RG8UI),nt===o.UNSIGNED_SHORT&&(gt=o.RG16UI),nt===o.UNSIGNED_INT&&(gt=o.RG32UI),nt===o.BYTE&&(gt=o.RG8I),nt===o.SHORT&&(gt=o.RG16I),nt===o.INT&&(gt=o.RG32I)),b===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),nt===o.UNSIGNED_INT&&(gt=o.RGB32UI),nt===o.BYTE&&(gt=o.RGB8I),nt===o.SHORT&&(gt=o.RGB16I),nt===o.INT&&(gt=o.RGB32I)),b===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),nt===o.UNSIGNED_INT&&(gt=o.RGBA32UI),nt===o.BYTE&&(gt=o.RGBA8I),nt===o.SHORT&&(gt=o.RGBA16I),nt===o.INT&&(gt=o.RGBA32I)),b===o.RGB&&nt===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),b===o.RGBA){const Qt=Mt?Oc:Ue.getTransfer(pt);nt===o.FLOAT&&(gt=o.RGBA32F),nt===o.HALF_FLOAT&&(gt=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(gt=Qt===Ie?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),gt}function w(N,b){let nt;return N?b===null||b===Kr||b===co?nt=o.DEPTH24_STENCIL8:b===Aa?nt=o.DEPTH32F_STENCIL8:b===El&&(nt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Kr||b===co?nt=o.DEPTH_COMPONENT24:b===Aa?nt=o.DEPTH_COMPONENT32F:b===El&&(nt=o.DEPTH_COMPONENT16),nt}function V(N,b){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==Oi&&N.minFilter!==Ki?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function O(N){const b=N.target;b.removeEventListener("dispose",O),G(b),b.isVideoTexture&&v.delete(b)}function z(N){const b=N.target;b.removeEventListener("dispose",z),R(b)}function G(N){const b=r.get(N);if(b.__webglInit===void 0)return;const nt=N.source,pt=_.get(nt);if(pt){const Mt=pt[b.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&L(N),Object.keys(pt).length===0&&_.delete(nt)}r.remove(N)}function L(N){const b=r.get(N);o.deleteTexture(b.__webglTexture);const nt=N.source,pt=_.get(nt);delete pt[b.__cacheKey],h.memory.textures--}function R(N){const b=r.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),r.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(b.__webglFramebuffer[pt]))for(let Mt=0;Mt<b.__webglFramebuffer[pt].length;Mt++)o.deleteFramebuffer(b.__webglFramebuffer[pt][Mt]);else o.deleteFramebuffer(b.__webglFramebuffer[pt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[pt])}else{if(Array.isArray(b.__webglFramebuffer))for(let pt=0;pt<b.__webglFramebuffer.length;pt++)o.deleteFramebuffer(b.__webglFramebuffer[pt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let pt=0;pt<b.__webglColorRenderbuffer.length;pt++)b.__webglColorRenderbuffer[pt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[pt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const nt=N.textures;for(let pt=0,Mt=nt.length;pt<Mt;pt++){const gt=r.get(nt[pt]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),h.memory.textures--),r.remove(nt[pt])}r.remove(N)}let F=0;function ft(){F=0}function K(){const N=F;return N>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+l.maxTextures),F+=1,N}function ut(N){const b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function ct(N,b){const nt=r.get(N);if(N.isVideoTexture&&_t(N),N.isRenderTargetTexture===!1&&N.version>0&&nt.__version!==N.version){const pt=N.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(nt,N,b);return}}i.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+b)}function X(N,b){const nt=r.get(N);if(N.version>0&&nt.__version!==N.version){D(nt,N,b);return}i.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+b)}function at(N,b){const nt=r.get(N);if(N.version>0&&nt.__version!==N.version){D(nt,N,b);return}i.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+b)}function Q(N,b){const nt=r.get(N);if(N.version>0&&nt.__version!==N.version){j(nt,N,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+b)}const St={[hp]:o.REPEAT,[jr]:o.CLAMP_TO_EDGE,[dp]:o.MIRRORED_REPEAT},Et={[Oi]:o.NEAREST,[VE]:o.NEAREST_MIPMAP_NEAREST,[nc]:o.NEAREST_MIPMAP_LINEAR,[Ki]:o.LINEAR,[yd]:o.LINEAR_MIPMAP_NEAREST,[Qr]:o.LINEAR_MIPMAP_LINEAR},wt={[YE]:o.NEVER,[JE]:o.ALWAYS,[WE]:o.LESS,[Jx]:o.LEQUAL,[ZE]:o.EQUAL,[KE]:o.GEQUAL,[jE]:o.GREATER,[QE]:o.NOTEQUAL};function te(N,b){if(b.type===Aa&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Ki||b.magFilter===yd||b.magFilter===nc||b.magFilter===Qr||b.minFilter===Ki||b.minFilter===yd||b.minFilter===nc||b.minFilter===Qr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,St[b.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,St[b.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,St[b.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,Et[b.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,Et[b.minFilter]),b.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,wt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Oi||b.minFilter!==nc&&b.minFilter!==Qr||b.type===Aa&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const nt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(N,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function fe(N,b){let nt=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",O));const pt=b.source;let Mt=_.get(pt);Mt===void 0&&(Mt={},_.set(pt,Mt));const gt=ut(b);if(gt!==N.__cacheKey){Mt[gt]===void 0&&(Mt[gt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,nt=!0),Mt[gt].usedTimes++;const Qt=Mt[N.__cacheKey];Qt!==void 0&&(Mt[N.__cacheKey].usedTimes--,Qt.usedTimes===0&&L(b)),N.__cacheKey=gt,N.__webglTexture=Mt[gt].texture}return nt}function D(N,b,nt){let pt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(pt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(pt=o.TEXTURE_3D);const Mt=fe(N,b),gt=b.source;i.bindTexture(pt,N.__webglTexture,o.TEXTURE0+nt);const Qt=r.get(gt);if(gt.version!==Qt.__version||Mt===!0){i.activeTexture(o.TEXTURE0+nt);const It=Ue.getPrimaries(Ue.workingColorSpace),Ft=b.colorSpace===fr?null:Ue.getPrimaries(b.colorSpace),ge=b.colorSpace===fr||It===Ft?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let At=A(b.image,!1,l.maxTextureSize);At=Kt(b,At);const Wt=c.convert(b.format,b.colorSpace),ie=c.convert(b.type);let re=U(b.internalFormat,Wt,ie,b.colorSpace,b.isVideoTexture);te(pt,b);let qt;const ye=b.mipmaps,he=b.isVideoTexture!==!0,Fe=Qt.__version===void 0||Mt===!0,k=gt.dataReady,Gt=V(b,At);if(b.isDepthTexture)re=w(b.format===fo,b.type),Fe&&(he?i.texStorage2D(o.TEXTURE_2D,1,re,At.width,At.height):i.texImage2D(o.TEXTURE_2D,0,re,At.width,At.height,0,Wt,ie,null));else if(b.isDataTexture)if(ye.length>0){he&&Fe&&i.texStorage2D(o.TEXTURE_2D,Gt,re,ye[0].width,ye[0].height);for(let ht=0,yt=ye.length;ht<yt;ht++)qt=ye[ht],he?k&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,qt.width,qt.height,Wt,ie,qt.data):i.texImage2D(o.TEXTURE_2D,ht,re,qt.width,qt.height,0,Wt,ie,qt.data);b.generateMipmaps=!1}else he?(Fe&&i.texStorage2D(o.TEXTURE_2D,Gt,re,At.width,At.height),k&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,At.width,At.height,Wt,ie,At.data)):i.texImage2D(o.TEXTURE_2D,0,re,At.width,At.height,0,Wt,ie,At.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){he&&Fe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,re,ye[0].width,ye[0].height,At.depth);for(let ht=0,yt=ye.length;ht<yt;ht++)if(qt=ye[ht],b.format!==Li)if(Wt!==null)if(he){if(k)if(b.layerUpdates.size>0){const Vt=ax(qt.width,qt.height,b.format,b.type);for(const Xt of b.layerUpdates){const ue=qt.data.subarray(Xt*Vt/qt.data.BYTES_PER_ELEMENT,(Xt+1)*Vt/qt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,Xt,qt.width,qt.height,1,Wt,ue)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,0,qt.width,qt.height,At.depth,Wt,qt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ht,re,qt.width,qt.height,At.depth,0,qt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?k&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,0,qt.width,qt.height,At.depth,Wt,ie,qt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ht,re,qt.width,qt.height,At.depth,0,Wt,ie,qt.data)}else{he&&Fe&&i.texStorage2D(o.TEXTURE_2D,Gt,re,ye[0].width,ye[0].height);for(let ht=0,yt=ye.length;ht<yt;ht++)qt=ye[ht],b.format!==Li?Wt!==null?he?k&&i.compressedTexSubImage2D(o.TEXTURE_2D,ht,0,0,qt.width,qt.height,Wt,qt.data):i.compressedTexImage2D(o.TEXTURE_2D,ht,re,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?k&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,qt.width,qt.height,Wt,ie,qt.data):i.texImage2D(o.TEXTURE_2D,ht,re,qt.width,qt.height,0,Wt,ie,qt.data)}else if(b.isDataArrayTexture)if(he){if(Fe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,re,At.width,At.height,At.depth),k)if(b.layerUpdates.size>0){const ht=ax(At.width,At.height,b.format,b.type);for(const yt of b.layerUpdates){const Vt=At.data.subarray(yt*ht/At.data.BYTES_PER_ELEMENT,(yt+1)*ht/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,yt,At.width,At.height,1,Wt,ie,Vt)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Wt,ie,At.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,re,At.width,At.height,At.depth,0,Wt,ie,At.data);else if(b.isData3DTexture)he?(Fe&&i.texStorage3D(o.TEXTURE_3D,Gt,re,At.width,At.height,At.depth),k&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Wt,ie,At.data)):i.texImage3D(o.TEXTURE_3D,0,re,At.width,At.height,At.depth,0,Wt,ie,At.data);else if(b.isFramebufferTexture){if(Fe)if(he)i.texStorage2D(o.TEXTURE_2D,Gt,re,At.width,At.height);else{let ht=At.width,yt=At.height;for(let Vt=0;Vt<Gt;Vt++)i.texImage2D(o.TEXTURE_2D,Vt,re,ht,yt,0,Wt,ie,null),ht>>=1,yt>>=1}}else if(ye.length>0){if(he&&Fe){const ht=Bt(ye[0]);i.texStorage2D(o.TEXTURE_2D,Gt,re,ht.width,ht.height)}for(let ht=0,yt=ye.length;ht<yt;ht++)qt=ye[ht],he?k&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,Wt,ie,qt):i.texImage2D(o.TEXTURE_2D,ht,re,Wt,ie,qt);b.generateMipmaps=!1}else if(he){if(Fe){const ht=Bt(At);i.texStorage2D(o.TEXTURE_2D,Gt,re,ht.width,ht.height)}k&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Wt,ie,At)}else i.texImage2D(o.TEXTURE_2D,0,re,Wt,ie,At);M(b)&&y(pt),Qt.__version=gt.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function j(N,b,nt){if(b.image.length!==6)return;const pt=fe(N,b),Mt=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+nt);const gt=r.get(Mt);if(Mt.version!==gt.__version||pt===!0){i.activeTexture(o.TEXTURE0+nt);const Qt=Ue.getPrimaries(Ue.workingColorSpace),It=b.colorSpace===fr?null:Ue.getPrimaries(b.colorSpace),Ft=b.colorSpace===fr||Qt===It?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const ge=b.isCompressedTexture||b.image[0].isCompressedTexture,At=b.image[0]&&b.image[0].isDataTexture,Wt=[];for(let yt=0;yt<6;yt++)!ge&&!At?Wt[yt]=A(b.image[yt],!0,l.maxCubemapSize):Wt[yt]=At?b.image[yt].image:b.image[yt],Wt[yt]=Kt(b,Wt[yt]);const ie=Wt[0],re=c.convert(b.format,b.colorSpace),qt=c.convert(b.type),ye=U(b.internalFormat,re,qt,b.colorSpace),he=b.isVideoTexture!==!0,Fe=gt.__version===void 0||pt===!0,k=Mt.dataReady;let Gt=V(b,ie);te(o.TEXTURE_CUBE_MAP,b);let ht;if(ge){he&&Fe&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Gt,ye,ie.width,ie.height);for(let yt=0;yt<6;yt++){ht=Wt[yt].mipmaps;for(let Vt=0;Vt<ht.length;Vt++){const Xt=ht[Vt];b.format!==Li?re!==null?he?k&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt,0,0,Xt.width,Xt.height,re,Xt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt,ye,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt,0,0,Xt.width,Xt.height,re,qt,Xt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt,ye,Xt.width,Xt.height,0,re,qt,Xt.data)}}}else{if(ht=b.mipmaps,he&&Fe){ht.length>0&&Gt++;const yt=Bt(Wt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Gt,ye,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(At){he?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Wt[yt].width,Wt[yt].height,re,qt,Wt[yt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ye,Wt[yt].width,Wt[yt].height,0,re,qt,Wt[yt].data);for(let Vt=0;Vt<ht.length;Vt++){const ue=ht[Vt].image[yt].image;he?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt+1,0,0,ue.width,ue.height,re,qt,ue.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt+1,ye,ue.width,ue.height,0,re,qt,ue.data)}}else{he?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,re,qt,Wt[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ye,re,qt,Wt[yt]);for(let Vt=0;Vt<ht.length;Vt++){const Xt=ht[Vt];he?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt+1,0,0,re,qt,Xt.image[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt+1,ye,re,qt,Xt.image[yt])}}}M(b)&&y(o.TEXTURE_CUBE_MAP),gt.__version=Mt.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function vt(N,b,nt,pt,Mt,gt){const Qt=c.convert(nt.format,nt.colorSpace),It=c.convert(nt.type),Ft=U(nt.internalFormat,Qt,It,nt.colorSpace),ge=r.get(b),At=r.get(nt);if(At.__renderTarget=b,!ge.__hasExternalTextures){const Wt=Math.max(1,b.width>>gt),ie=Math.max(1,b.height>>gt);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,gt,Ft,Wt,ie,b.depth,0,Qt,It,null):i.texImage2D(Mt,gt,Ft,Wt,ie,0,Qt,It,null)}i.bindFramebuffer(o.FRAMEBUFFER,N),Ut(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,pt,Mt,At.__webglTexture,0,Tt(b)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,pt,Mt,At.__webglTexture,gt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function lt(N,b,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,N),b.depthBuffer){const pt=b.depthTexture,Mt=pt&&pt.isDepthTexture?pt.type:null,gt=w(b.stencilBuffer,Mt),Qt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,It=Tt(b);Ut(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,It,gt,b.width,b.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,It,gt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,gt,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Qt,o.RENDERBUFFER,N)}else{const pt=b.textures;for(let Mt=0;Mt<pt.length;Mt++){const gt=pt[Mt],Qt=c.convert(gt.format,gt.colorSpace),It=c.convert(gt.type),Ft=U(gt.internalFormat,Qt,It,gt.colorSpace),ge=Tt(b);nt&&Ut(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ge,Ft,b.width,b.height):Ut(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ge,Ft,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Ft,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Dt(N,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pt=r.get(b.depthTexture);pt.__renderTarget=b,(!pt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ct(b.depthTexture,0);const Mt=pt.__webglTexture,gt=Tt(b);if(b.depthTexture.format===ro)Ut(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(b.depthTexture.format===fo)Ut(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Yt(N){const b=r.get(N),nt=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){const pt=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),pt){const Mt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,pt.removeEventListener("dispose",Mt)};pt.addEventListener("dispose",Mt),b.__depthDisposeCallback=Mt}b.__boundDepthTexture=pt}if(N.depthTexture&&!b.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");Dt(b.__webglFramebuffer,N)}else if(nt){b.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[pt]),b.__webglDepthbuffer[pt]===void 0)b.__webglDepthbuffer[pt]=o.createRenderbuffer(),lt(b.__webglDepthbuffer[pt],N,!1);else{const Mt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=b.__webglDepthbuffer[pt];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,gt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),lt(b.__webglDepthbuffer,N,!1);else{const pt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Mt=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,pt,o.RENDERBUFFER,Mt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ct(N,b,nt){const pt=r.get(N);b!==void 0&&vt(pt.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&Yt(N)}function Rt(N){const b=N.texture,nt=r.get(N),pt=r.get(b);N.addEventListener("dispose",z);const Mt=N.textures,gt=N.isWebGLCubeRenderTarget===!0,Qt=Mt.length>1;if(Qt||(pt.__webglTexture===void 0&&(pt.__webglTexture=o.createTexture()),pt.__version=b.version,h.memory.textures++),gt){nt.__webglFramebuffer=[];for(let It=0;It<6;It++)if(b.mipmaps&&b.mipmaps.length>0){nt.__webglFramebuffer[It]=[];for(let Ft=0;Ft<b.mipmaps.length;Ft++)nt.__webglFramebuffer[It][Ft]=o.createFramebuffer()}else nt.__webglFramebuffer[It]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){nt.__webglFramebuffer=[];for(let It=0;It<b.mipmaps.length;It++)nt.__webglFramebuffer[It]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(Qt)for(let It=0,Ft=Mt.length;It<Ft;It++){const ge=r.get(Mt[It]);ge.__webglTexture===void 0&&(ge.__webglTexture=o.createTexture(),h.memory.textures++)}if(N.samples>0&&Ut(N)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let It=0;It<Mt.length;It++){const Ft=Mt[It];nt.__webglColorRenderbuffer[It]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[It]);const ge=c.convert(Ft.format,Ft.colorSpace),At=c.convert(Ft.type),Wt=U(Ft.internalFormat,ge,At,Ft.colorSpace,N.isXRRenderTarget===!0),ie=Tt(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,ie,Wt,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,nt.__webglColorRenderbuffer[It])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),lt(nt.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){i.bindTexture(o.TEXTURE_CUBE_MAP,pt.__webglTexture),te(o.TEXTURE_CUBE_MAP,b);for(let It=0;It<6;It++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ft=0;Ft<b.mipmaps.length;Ft++)vt(nt.__webglFramebuffer[It][Ft],N,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ft);else vt(nt.__webglFramebuffer[It],N,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);M(b)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Qt){for(let It=0,Ft=Mt.length;It<Ft;It++){const ge=Mt[It],At=r.get(ge);i.bindTexture(o.TEXTURE_2D,At.__webglTexture),te(o.TEXTURE_2D,ge),vt(nt.__webglFramebuffer,N,ge,o.COLOR_ATTACHMENT0+It,o.TEXTURE_2D,0),M(ge)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let It=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(It=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(It,pt.__webglTexture),te(It,b),b.mipmaps&&b.mipmaps.length>0)for(let Ft=0;Ft<b.mipmaps.length;Ft++)vt(nt.__webglFramebuffer[Ft],N,b,o.COLOR_ATTACHMENT0,It,Ft);else vt(nt.__webglFramebuffer,N,b,o.COLOR_ATTACHMENT0,It,0);M(b)&&y(It),i.unbindTexture()}N.depthBuffer&&Yt(N)}function ot(N){const b=N.textures;for(let nt=0,pt=b.length;nt<pt;nt++){const Mt=b[nt];if(M(Mt)){const gt=I(N),Qt=r.get(Mt).__webglTexture;i.bindTexture(gt,Qt),y(gt),i.unbindTexture()}}}const xt=[],P=[];function Zt(N){if(N.samples>0){if(Ut(N)===!1){const b=N.textures,nt=N.width,pt=N.height;let Mt=o.COLOR_BUFFER_BIT;const gt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Qt=r.get(N),It=b.length>1;if(It)for(let Ft=0;Ft<b.length;Ft++)i.bindFramebuffer(o.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Ft=0;Ft<b.length;Ft++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),It){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Qt.__webglColorRenderbuffer[Ft]);const ge=r.get(b[Ft]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ge,0)}o.blitFramebuffer(0,0,nt,pt,0,0,nt,pt,Mt,o.NEAREST),p===!0&&(xt.length=0,P.length=0,xt.push(o.COLOR_ATTACHMENT0+Ft),N.depthBuffer&&N.resolveDepthBuffer===!1&&(xt.push(gt),P.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,P)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,xt))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),It)for(let Ft=0;Ft<b.length;Ft++){i.bindFramebuffer(o.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.RENDERBUFFER,Qt.__webglColorRenderbuffer[Ft]);const ge=r.get(b[Ft]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.TEXTURE_2D,ge,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&p){const b=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function Tt(N){return Math.min(l.maxSamples,N.samples)}function Ut(N){const b=r.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function _t(N){const b=h.render.frame;v.get(N)!==b&&(v.set(N,b),N.update())}function Kt(N,b){const nt=N.colorSpace,pt=N.format,Mt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||nt!==ho&&nt!==fr&&(Ue.getTransfer(nt)===Ie?(pt!==Li||Mt!==Da)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),b}function Bt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(g.width=N.naturalWidth||N.width,g.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(g.width=N.displayWidth,g.height=N.displayHeight):(g.width=N.width,g.height=N.height),g}this.allocateTextureUnit=K,this.resetTextureUnits=ft,this.setTexture2D=ct,this.setTexture2DArray=X,this.setTexture3D=at,this.setTextureCube=Q,this.rebindTextures=Ct,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Ut}function oC(o,e){function i(r,l=fr){let c;const h=Ue.getTransfer(l);if(r===Da)return o.UNSIGNED_BYTE;if(r===Qp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Kp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Xx)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Gx)return o.BYTE;if(r===Vx)return o.SHORT;if(r===El)return o.UNSIGNED_SHORT;if(r===jp)return o.INT;if(r===Kr)return o.UNSIGNED_INT;if(r===Aa)return o.FLOAT;if(r===Ji)return o.HALF_FLOAT;if(r===kx)return o.ALPHA;if(r===qx)return o.RGB;if(r===Li)return o.RGBA;if(r===Yx)return o.LUMINANCE;if(r===Wx)return o.LUMINANCE_ALPHA;if(r===ro)return o.DEPTH_COMPONENT;if(r===fo)return o.DEPTH_STENCIL;if(r===Zx)return o.RED;if(r===Jp)return o.RED_INTEGER;if(r===jx)return o.RG;if(r===$p)return o.RG_INTEGER;if(r===tm)return o.RGBA_INTEGER;if(r===Rc||r===Cc||r===wc||r===Dc)if(h===Ie)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Rc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Cc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===wc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Dc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Rc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Cc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===wc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Dc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===pp||r===mp||r===gp||r===vp)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===pp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===mp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===gp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===vp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===_p||r===xp||r===yp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===_p||r===xp)return h===Ie?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===yp)return h===Ie?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Sp||r===Mp||r===Ep||r===Tp||r===bp||r===Ap||r===Rp||r===Cp||r===wp||r===Dp||r===Up||r===Np||r===Lp||r===Op)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Sp)return h===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Mp)return h===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ep)return h===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Tp)return h===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===bp)return h===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ap)return h===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Rp)return h===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Cp)return h===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===wp)return h===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Dp)return h===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Up)return h===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Np)return h===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Lp)return h===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Op)return h===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Uc||r===Pp||r===zp)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Uc)return h===Ie?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Pp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===zp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Qx||r===Bp||r===Ip||r===Fp)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Uc)return c.COMPRESSED_RED_RGTC1_EXT;if(r===Bp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ip)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Fp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===co?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const lC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uC=`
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

}`;class cC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,r){if(this.texture===null){const l=new Jn,c=e.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!==r.depthNear||i.depthFar!==r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new qn({vertexShader:lC,fragmentShader:uC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new kn(new vo(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fC extends go{constructor(e,i){super();const r=this;let l=null,c=1,h=null,d="local-floor",p=1,g=null,v=null,m=null,_=null,S=null,E=null;const A=new cC,M=i.getContextAttributes();let y=null,I=null;const U=[],w=[],V=new Lt;let O=null;const z=new Si;z.viewport=new rn;const G=new Si;G.viewport=new rn;const L=[z,G],R=new U1;let F=null,ft=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let j=U[D];return j===void 0&&(j=new Hd,U[D]=j),j.getTargetRaySpace()},this.getControllerGrip=function(D){let j=U[D];return j===void 0&&(j=new Hd,U[D]=j),j.getGripSpace()},this.getHand=function(D){let j=U[D];return j===void 0&&(j=new Hd,U[D]=j),j.getHandSpace()};function K(D){const j=w.indexOf(D.inputSource);if(j===-1)return;const vt=U[j];vt!==void 0&&(vt.update(D.inputSource,D.frame,g||h),vt.dispatchEvent({type:D.type,data:D.inputSource}))}function ut(){l.removeEventListener("select",K),l.removeEventListener("selectstart",K),l.removeEventListener("selectend",K),l.removeEventListener("squeeze",K),l.removeEventListener("squeezestart",K),l.removeEventListener("squeezeend",K),l.removeEventListener("end",ut),l.removeEventListener("inputsourceschange",ct);for(let D=0;D<U.length;D++){const j=w[D];j!==null&&(w[D]=null,U[D].disconnect(j))}F=null,ft=null,A.reset(),e.setRenderTarget(y),S=null,_=null,m=null,l=null,I=null,fe.stop(),r.isPresenting=!1,e.setPixelRatio(O),e.setSize(V.width,V.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){c=D,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){d=D,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(D){g=D},this.getBaseLayer=function(){return _!==null?_:S},this.getBinding=function(){return m},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(D){if(l=D,l!==null){if(y=e.getRenderTarget(),l.addEventListener("select",K),l.addEventListener("selectstart",K),l.addEventListener("selectend",K),l.addEventListener("squeeze",K),l.addEventListener("squeezestart",K),l.addEventListener("squeezeend",K),l.addEventListener("end",ut),l.addEventListener("inputsourceschange",ct),M.xrCompatible!==!0&&await i.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(V),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,lt=null,Dt=null;M.depth&&(Dt=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,vt=M.stencil?fo:ro,lt=M.stencil?co:Kr);const Yt={colorFormat:i.RGBA8,depthFormat:Dt,scaleFactor:c};m=new XRWebGLBinding(l,i),_=m.createProjectionLayer(Yt),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),I=new Mi(_.textureWidth,_.textureHeight,{format:Li,type:Da,depthTexture:new uy(_.textureWidth,_.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const vt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(l,i,vt),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),I=new Mi(S.framebufferWidth,S.framebufferHeight,{format:Li,type:Da,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(p),g=null,h=await l.requestReferenceSpace(d),fe.setContext(l),fe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function ct(D){for(let j=0;j<D.removed.length;j++){const vt=D.removed[j],lt=w.indexOf(vt);lt>=0&&(w[lt]=null,U[lt].disconnect(vt))}for(let j=0;j<D.added.length;j++){const vt=D.added[j];let lt=w.indexOf(vt);if(lt===-1){for(let Yt=0;Yt<U.length;Yt++)if(Yt>=w.length){w.push(vt),lt=Yt;break}else if(w[Yt]===null){w[Yt]=vt,lt=Yt;break}if(lt===-1)break}const Dt=U[lt];Dt&&Dt.connect(vt)}}const X=new $,at=new $;function Q(D,j,vt){X.setFromMatrixPosition(j.matrixWorld),at.setFromMatrixPosition(vt.matrixWorld);const lt=X.distanceTo(at),Dt=j.projectionMatrix.elements,Yt=vt.projectionMatrix.elements,Ct=Dt[14]/(Dt[10]-1),Rt=Dt[14]/(Dt[10]+1),ot=(Dt[9]+1)/Dt[5],xt=(Dt[9]-1)/Dt[5],P=(Dt[8]-1)/Dt[0],Zt=(Yt[8]+1)/Yt[0],Tt=Ct*P,Ut=Ct*Zt,_t=lt/(-P+Zt),Kt=_t*-P;if(j.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(Kt),D.translateZ(_t),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),Dt[10]===-1)D.projectionMatrix.copy(j.projectionMatrix),D.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Bt=Ct+_t,N=Rt+_t,b=Tt-Kt,nt=Ut+(lt-Kt),pt=ot*Rt/N*Bt,Mt=xt*Rt/N*Bt;D.projectionMatrix.makePerspective(b,nt,pt,Mt,Bt,N),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function St(D,j){j===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(j.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(l===null)return;let j=D.near,vt=D.far;A.texture!==null&&(A.depthNear>0&&(j=A.depthNear),A.depthFar>0&&(vt=A.depthFar)),R.near=G.near=z.near=j,R.far=G.far=z.far=vt,(F!==R.near||ft!==R.far)&&(l.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,ft=R.far),z.layers.mask=D.layers.mask|2,G.layers.mask=D.layers.mask|4,R.layers.mask=z.layers.mask|G.layers.mask;const lt=D.parent,Dt=R.cameras;St(R,lt);for(let Yt=0;Yt<Dt.length;Yt++)St(Dt[Yt],lt);Dt.length===2?Q(R,z,G):R.projectionMatrix.copy(z.projectionMatrix),Et(D,R,lt)};function Et(D,j,vt){vt===null?D.matrix.copy(j.matrixWorld):(D.matrix.copy(vt.matrixWorld),D.matrix.invert(),D.matrix.multiply(j.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(j.projectionMatrix),D.projectionMatrixInverse.copy(j.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Tl*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(_===null&&S===null))return p},this.setFoveation=function(D){p=D,_!==null&&(_.fixedFoveation=D),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=D)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(R)};let wt=null;function te(D,j){if(v=j.getViewerPose(g||h),E=j,v!==null){const vt=v.views;S!==null&&(e.setRenderTargetFramebuffer(I,S.framebuffer),e.setRenderTarget(I));let lt=!1;vt.length!==R.cameras.length&&(R.cameras.length=0,lt=!0);for(let Ct=0;Ct<vt.length;Ct++){const Rt=vt[Ct];let ot=null;if(S!==null)ot=S.getViewport(Rt);else{const P=m.getViewSubImage(_,Rt);ot=P.viewport,Ct===0&&(e.setRenderTargetTextures(I,P.colorTexture,_.ignoreDepthValues?void 0:P.depthStencilTexture),e.setRenderTarget(I))}let xt=L[Ct];xt===void 0&&(xt=new Si,xt.layers.enable(Ct),xt.viewport=new rn,L[Ct]=xt),xt.matrix.fromArray(Rt.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(Rt.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(ot.x,ot.y,ot.width,ot.height),Ct===0&&(R.matrix.copy(xt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),lt===!0&&R.cameras.push(xt)}const Dt=l.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&m){const Ct=m.getDepthInformation(vt[0]);Ct&&Ct.isValid&&Ct.texture&&A.init(e,Ct,l.renderState)}}for(let vt=0;vt<U.length;vt++){const lt=w[vt],Dt=U[vt];lt!==null&&Dt!==void 0&&Dt.update(lt,j,g||h)}wt&&wt(D,j),j.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:j}),E=null}const fe=new yy;fe.setAnimationLoop(te),this.setAnimationLoop=function(D){wt=D},this.dispose=function(){}}}const Xr=new ta,hC=new tn;function dC(o,e){function i(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function r(M,y){y.color.getRGB(M.fogColor.value,ry(o)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function l(M,y,I,U,w){y.isMeshBasicMaterial||y.isMeshLambertMaterial?c(M,y):y.isMeshToonMaterial?(c(M,y),m(M,y)):y.isMeshPhongMaterial?(c(M,y),v(M,y)):y.isMeshStandardMaterial?(c(M,y),_(M,y),y.isMeshPhysicalMaterial&&S(M,y,w)):y.isMeshMatcapMaterial?(c(M,y),E(M,y)):y.isMeshDepthMaterial?c(M,y):y.isMeshDistanceMaterial?(c(M,y),A(M,y)):y.isMeshNormalMaterial?c(M,y):y.isLineBasicMaterial?(h(M,y),y.isLineDashedMaterial&&d(M,y)):y.isPointsMaterial?p(M,y,I,U):y.isSpriteMaterial?g(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function c(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,i(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===Kn&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,i(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===Kn&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,i(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,i(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const I=e.get(y),U=I.envMap,w=I.envMapRotation;U&&(M.envMap.value=U,Xr.copy(w),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),M.envMapRotation.value.setFromMatrix4(hC.makeRotationFromEuler(Xr)),M.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,M.aoMapTransform))}function h(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform))}function d(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function p(M,y,I,U){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*I,M.scale.value=U*.5,y.map&&(M.map.value=y.map,i(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function g(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function v(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function m(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function _(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function S(M,y,I){M.ior.value=y.ior,y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Kn&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=I.texture,M.transmissionSamplerSize.value.set(I.width,I.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,y){y.matcap&&(M.matcap.value=y.matcap)}function A(M,y){const I=e.get(y).light;M.referencePosition.value.setFromMatrixPosition(I.matrixWorld),M.nearDistance.value=I.shadow.camera.near,M.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function pC(o,e,i,r){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(I,U){const w=U.program;r.uniformBlockBinding(I,w)}function g(I,U){let w=l[I.id];w===void 0&&(E(I),w=v(I),l[I.id]=w,I.addEventListener("dispose",M));const V=U.program;r.updateUBOMapping(I,V);const O=e.render.frame;c[I.id]!==O&&(_(I),c[I.id]=O)}function v(I){const U=m();I.__bindingPointIndex=U;const w=o.createBuffer(),V=I.__size,O=I.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,V,O),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,U,w),w}function m(){for(let I=0;I<d;I++)if(h.indexOf(I)===-1)return h.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(I){const U=l[I.id],w=I.uniforms,V=I.__cache;o.bindBuffer(o.UNIFORM_BUFFER,U);for(let O=0,z=w.length;O<z;O++){const G=Array.isArray(w[O])?w[O]:[w[O]];for(let L=0,R=G.length;L<R;L++){const F=G[L];if(S(F,O,L,V)===!0){const ft=F.__offset,K=Array.isArray(F.value)?F.value:[F.value];let ut=0;for(let ct=0;ct<K.length;ct++){const X=K[ct],at=A(X);typeof X=="number"||typeof X=="boolean"?(F.__data[0]=X,o.bufferSubData(o.UNIFORM_BUFFER,ft+ut,F.__data)):X.isMatrix3?(F.__data[0]=X.elements[0],F.__data[1]=X.elements[1],F.__data[2]=X.elements[2],F.__data[3]=0,F.__data[4]=X.elements[3],F.__data[5]=X.elements[4],F.__data[6]=X.elements[5],F.__data[7]=0,F.__data[8]=X.elements[6],F.__data[9]=X.elements[7],F.__data[10]=X.elements[8],F.__data[11]=0):(X.toArray(F.__data,ut),ut+=at.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ft,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(I,U,w,V){const O=I.value,z=U+"_"+w;if(V[z]===void 0)return typeof O=="number"||typeof O=="boolean"?V[z]=O:V[z]=O.clone(),!0;{const G=V[z];if(typeof O=="number"||typeof O=="boolean"){if(G!==O)return V[z]=O,!0}else if(G.equals(O)===!1)return G.copy(O),!0}return!1}function E(I){const U=I.uniforms;let w=0;const V=16;for(let z=0,G=U.length;z<G;z++){const L=Array.isArray(U[z])?U[z]:[U[z]];for(let R=0,F=L.length;R<F;R++){const ft=L[R],K=Array.isArray(ft.value)?ft.value:[ft.value];for(let ut=0,ct=K.length;ut<ct;ut++){const X=K[ut],at=A(X),Q=w%V,St=Q%at.boundary,Et=Q+St;w+=St,Et!==0&&V-Et<at.storage&&(w+=V-Et),ft.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),ft.__offset=w,w+=at.storage}}}const O=w%V;return O>0&&(w+=V-O),I.__size=w,I.__cache={},this}function A(I){const U={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(U.boundary=4,U.storage=4):I.isVector2?(U.boundary=8,U.storage=8):I.isVector3||I.isColor?(U.boundary=16,U.storage=12):I.isVector4?(U.boundary=16,U.storage=16):I.isMatrix3?(U.boundary=48,U.storage=48):I.isMatrix4?(U.boundary=64,U.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),U}function M(I){const U=I.target;U.removeEventListener("dispose",M);const w=h.indexOf(U.__bindingPointIndex);h.splice(w,1),o.deleteBuffer(l[U.id]),delete l[U.id],delete c[U.id]}function y(){for(const I in l)o.deleteBuffer(l[I]);h=[],l={},c={}}return{bind:p,update:g,dispose:y}}class mC{constructor(e={}){const{canvas:i=mT(),context:r=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=h;const E=new Uint32Array(4),A=new Int32Array(4);let M=null,y=null;const I=[],U=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ci,this.toneMapping=hr,this.toneMappingExposure=1;const w=this;let V=!1,O=0,z=0,G=null,L=-1,R=null;const F=new rn,ft=new rn;let K=null;const ut=new ce(0);let ct=0,X=i.width,at=i.height,Q=1,St=null,Et=null;const wt=new rn(0,0,X,at),te=new rn(0,0,X,at);let fe=!1;const D=new am;let j=!1,vt=!1;this.transmissionResolutionScale=1;const lt=new tn,Dt=new tn,Yt=new $,Ct=new rn,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function xt(){return G===null?Q:1}let P=r;function Zt(C,Z){return i.getContext(C,Z)}try{const C={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Wp}`),i.addEventListener("webglcontextlost",yt,!1),i.addEventListener("webglcontextrestored",Vt,!1),i.addEventListener("webglcontextcreationerror",Xt,!1),P===null){const Z="webgl2";if(P=Zt(Z,C),P===null)throw Zt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Tt,Ut,_t,Kt,Bt,N,b,nt,pt,Mt,gt,Qt,It,Ft,ge,At,Wt,ie,re,qt,ye,he,Fe,k;function Gt(){Tt=new b2(P),Tt.init(),he=new oC(P,Tt),Ut=new _2(P,Tt,e,he),_t=new rC(P,Tt),Ut.reverseDepthBuffer&&_&&_t.buffers.depth.setReversed(!0),Kt=new C2(P),Bt=new YR,N=new sC(P,Tt,_t,Bt,Ut,he,Kt),b=new y2(w),nt=new T2(w),pt=new O1(P),Fe=new g2(P,pt),Mt=new A2(P,pt,Kt,Fe),gt=new D2(P,Mt,pt,Kt),re=new w2(P,Ut,N),At=new x2(Bt),Qt=new qR(w,b,nt,Tt,Ut,Fe,At),It=new dC(w,Bt),Ft=new ZR,ge=new tC(Tt),ie=new m2(w,b,nt,_t,gt,S,p),Wt=new iC(w,gt,Ut),k=new pC(P,Kt,Ut,_t),qt=new v2(P,Tt,Kt),ye=new R2(P,Tt,Kt),Kt.programs=Qt.programs,w.capabilities=Ut,w.extensions=Tt,w.properties=Bt,w.renderLists=Ft,w.shadowMap=Wt,w.state=_t,w.info=Kt}Gt();const ht=new fC(w,P);this.xr=ht,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const C=Tt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Tt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(C){C!==void 0&&(Q=C,this.setSize(X,at,!1))},this.getSize=function(C){return C.set(X,at)},this.setSize=function(C,Z,rt=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=C,at=Z,i.width=Math.floor(C*Q),i.height=Math.floor(Z*Q),rt===!0&&(i.style.width=C+"px",i.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(X*Q,at*Q).floor()},this.setDrawingBufferSize=function(C,Z,rt){X=C,at=Z,Q=rt,i.width=Math.floor(C*rt),i.height=Math.floor(Z*rt),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(F)},this.getViewport=function(C){return C.copy(wt)},this.setViewport=function(C,Z,rt,st){C.isVector4?wt.set(C.x,C.y,C.z,C.w):wt.set(C,Z,rt,st),_t.viewport(F.copy(wt).multiplyScalar(Q).round())},this.getScissor=function(C){return C.copy(te)},this.setScissor=function(C,Z,rt,st){C.isVector4?te.set(C.x,C.y,C.z,C.w):te.set(C,Z,rt,st),_t.scissor(ft.copy(te).multiplyScalar(Q).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(C){_t.setScissorTest(fe=C)},this.setOpaqueSort=function(C){St=C},this.setTransparentSort=function(C){Et=C},this.getClearColor=function(C){return C.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,rt=!0){let st=0;if(C){let J=!1;if(G!==null){const bt=G.texture.format;J=bt===tm||bt===$p||bt===Jp}if(J){const bt=G.texture.type,Ot=bt===Da||bt===Kr||bt===El||bt===co||bt===Qp||bt===Kp,Nt=ie.getClearColor(),zt=ie.getClearAlpha(),ne=Nt.r,oe=Nt.g,ee=Nt.b;Ot?(E[0]=ne,E[1]=oe,E[2]=ee,E[3]=zt,P.clearBufferuiv(P.COLOR,0,E)):(A[0]=ne,A[1]=oe,A[2]=ee,A[3]=zt,P.clearBufferiv(P.COLOR,0,A))}else st|=P.COLOR_BUFFER_BIT}Z&&(st|=P.DEPTH_BUFFER_BIT),rt&&(st|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",yt,!1),i.removeEventListener("webglcontextrestored",Vt,!1),i.removeEventListener("webglcontextcreationerror",Xt,!1),ie.dispose(),Ft.dispose(),ge.dispose(),Bt.dispose(),b.dispose(),nt.dispose(),gt.dispose(),Fe.dispose(),k.dispose(),Qt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Ln),ht.removeEventListener("sessionend",Ll),ia.stop()};function yt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const C=Kt.autoReset,Z=Wt.enabled,rt=Wt.autoUpdate,st=Wt.needsUpdate,J=Wt.type;Gt(),Kt.autoReset=C,Wt.enabled=Z,Wt.autoUpdate=rt,Wt.needsUpdate=st,Wt.type=J}function Xt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ue(C){const Z=C.target;Z.removeEventListener("dispose",ue),je(Z)}function je(C){vn(C),Bt.remove(C)}function vn(C){const Z=Bt.get(C).programs;Z!==void 0&&(Z.forEach(function(rt){Qt.releaseProgram(rt)}),C.isShaderMaterial&&Qt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,rt,st,J,bt){Z===null&&(Z=Rt);const Ot=J.isMesh&&J.matrixWorld.determinant()<0,Nt=Gc(C,Z,rt,st,J);_t.setMaterial(st,Ot);let zt=rt.index,ne=1;if(st.wireframe===!0){if(zt=Mt.getWireframeAttribute(rt),zt===void 0)return;ne=2}const oe=rt.drawRange,ee=rt.attributes.position;let Ce=oe.start*ne,De=(oe.start+oe.count)*ne;bt!==null&&(Ce=Math.max(Ce,bt.start*ne),De=Math.min(De,(bt.start+bt.count)*ne)),zt!==null?(Ce=Math.max(Ce,0),De=Math.min(De,zt.count)):ee!=null&&(Ce=Math.max(Ce,0),De=Math.min(De,ee.count));const ke=De-Ce;if(ke<0||ke===1/0)return;Fe.setup(J,st,Nt,rt,zt);let Ge,Se=qt;if(zt!==null&&(Ge=pt.get(zt),Se=ye,Se.setIndex(Ge)),J.isMesh)st.wireframe===!0?(_t.setLineWidth(st.wireframeLinewidth*xt()),Se.setMode(P.LINES)):Se.setMode(P.TRIANGLES);else if(J.isLine){let Jt=st.linewidth;Jt===void 0&&(Jt=1),_t.setLineWidth(Jt*xt()),J.isLineSegments?Se.setMode(P.LINES):J.isLineLoop?Se.setMode(P.LINE_LOOP):Se.setMode(P.LINE_STRIP)}else J.isPoints?Se.setMode(P.POINTS):J.isSprite&&Se.setMode(P.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)kr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Se.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Tt.get("WEBGL_multi_draw"))Se.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const Jt=J._multiDrawStarts,Qe=J._multiDrawCounts,Te=J._multiDrawCount,xn=zt?pt.get(zt).bytesPerElement:1,Ze=Bt.get(st).currentProgram.getUniforms();for(let On=0;On<Te;On++)Ze.setValue(P,"_gl_DrawID",On),Se.render(Jt[On]/xn,Qe[On])}else if(J.isInstancedMesh)Se.renderInstances(Ce,ke,J.count);else if(rt.isInstancedBufferGeometry){const Jt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Qe=Math.min(rt.instanceCount,Jt);Se.renderInstances(Ce,ke,Qe)}else Se.render(Ce,ke)};function Re(C,Z,rt){C.transparent===!0&&C.side===Qi&&C.forceSinglePass===!1?(C.side=Kn,C.needsUpdate=!0,ra(C,Z,rt),C.side=dr,C.needsUpdate=!0,ra(C,Z,rt),C.side=Qi):ra(C,Z,rt)}this.compile=function(C,Z,rt=null){rt===null&&(rt=C),y=ge.get(rt),y.init(Z),U.push(y),rt.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(y.pushLight(J),J.castShadow&&y.pushShadow(J))}),C!==rt&&C.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(y.pushLight(J),J.castShadow&&y.pushShadow(J))}),y.setupLights();const st=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const bt=J.material;if(bt)if(Array.isArray(bt))for(let Ot=0;Ot<bt.length;Ot++){const Nt=bt[Ot];Re(Nt,rt,J),st.add(Nt)}else Re(bt,rt,J),st.add(bt)}),y=U.pop(),st},this.compileAsync=function(C,Z,rt=null){const st=this.compile(C,Z,rt);return new Promise(J=>{function bt(){if(st.forEach(function(Ot){Bt.get(Ot).currentProgram.isReady()&&st.delete(Ot)}),st.size===0){J(C);return}setTimeout(bt,10)}Tt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let We=null;function _n(C){We&&We(C)}function Ln(){ia.stop()}function Ll(){ia.start()}const ia=new yy;ia.setAnimationLoop(_n),typeof self<"u"&&ia.setContext(self),this.setAnimationLoop=function(C){We=C,ht.setAnimationLoop(C),C===null?ia.stop():ia.start()},ht.addEventListener("sessionstart",Ln),ht.addEventListener("sessionend",Ll),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(Z),Z=ht.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,Z,G),y=ge.get(C,U.length),y.init(Z),U.push(y),Dt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),D.setFromProjectionMatrix(Dt),vt=this.localClippingEnabled,j=At.init(this.clippingPlanes,vt),M=Ft.get(C,I.length),M.init(),I.push(M),ht.enabled===!0&&ht.isPresenting===!0){const bt=w.xr.getDepthSensingMesh();bt!==null&&yo(bt,Z,-1/0,w.sortObjects)}yo(C,Z,0,w.sortObjects),M.finish(),w.sortObjects===!0&&M.sort(St,Et),ot=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,ot&&ie.addToRenderList(M,C),this.info.render.frame++,j===!0&&At.beginShadows();const rt=y.state.shadowsArray;Wt.render(rt,C,Z),j===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=M.opaque,J=M.transmissive;if(y.setupLights(),Z.isArrayCamera){const bt=Z.cameras;if(J.length>0)for(let Ot=0,Nt=bt.length;Ot<Nt;Ot++){const zt=bt[Ot];mr(st,J,C,zt)}ot&&ie.render(C);for(let Ot=0,Nt=bt.length;Ot<Nt;Ot++){const zt=bt[Ot];pr(M,C,zt,zt.viewport)}}else J.length>0&&mr(st,J,C,Z),ot&&ie.render(C),pr(M,C,Z);G!==null&&z===0&&(N.updateMultisampleRenderTarget(G),N.updateRenderTargetMipmap(G)),C.isScene===!0&&C.onAfterRender(w,C,Z),Fe.resetDefaultState(),L=-1,R=null,U.pop(),U.length>0?(y=U[U.length-1],j===!0&&At.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,I.pop(),I.length>0?M=I[I.length-1]:M=null};function yo(C,Z,rt,st){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)rt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||D.intersectsSprite(C)){st&&Ct.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Dt);const Ot=gt.update(C),Nt=C.material;Nt.visible&&M.push(C,Ot,Nt,rt,Ct.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||D.intersectsObject(C))){const Ot=gt.update(C),Nt=C.material;if(st&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ct.copy(C.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Ct.copy(Ot.boundingSphere.center)),Ct.applyMatrix4(C.matrixWorld).applyMatrix4(Dt)),Array.isArray(Nt)){const zt=Ot.groups;for(let ne=0,oe=zt.length;ne<oe;ne++){const ee=zt[ne],Ce=Nt[ee.materialIndex];Ce&&Ce.visible&&M.push(C,Ot,Ce,rt,Ct.z,ee)}}else Nt.visible&&M.push(C,Ot,Nt,rt,Ct.z,null)}}const bt=C.children;for(let Ot=0,Nt=bt.length;Ot<Nt;Ot++)yo(bt[Ot],Z,rt,st)}function pr(C,Z,rt,st){const J=C.opaque,bt=C.transmissive,Ot=C.transparent;y.setupLightsView(rt),j===!0&&At.setGlobalState(w.clippingPlanes,rt),st&&_t.viewport(F.copy(st)),J.length>0&&aa(J,Z,rt),bt.length>0&&aa(bt,Z,rt),Ot.length>0&&aa(Ot,Z,rt),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function mr(C,Z,rt,st){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[st.id]===void 0&&(y.state.transmissionRenderTarget[st.id]=new Mi(1,1,{generateMipmaps:!0,type:Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float")?Ji:Da,minFilter:Qr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));const bt=y.state.transmissionRenderTarget[st.id],Ot=st.viewport||F;bt.setSize(Ot.z*w.transmissionResolutionScale,Ot.w*w.transmissionResolutionScale);const Nt=w.getRenderTarget();w.setRenderTarget(bt),w.getClearColor(ut),ct=w.getClearAlpha(),ct<1&&w.setClearColor(16777215,.5),w.clear(),ot&&ie.render(rt);const zt=w.toneMapping;w.toneMapping=hr;const ne=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),y.setupLightsView(st),j===!0&&At.setGlobalState(w.clippingPlanes,st),aa(C,rt,st),N.updateMultisampleRenderTarget(bt),N.updateRenderTargetMipmap(bt),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let ee=0,Ce=Z.length;ee<Ce;ee++){const De=Z[ee],ke=De.object,Ge=De.geometry,Se=De.material,Jt=De.group;if(Se.side===Qi&&ke.layers.test(st.layers)){const Qe=Se.side;Se.side=Kn,Se.needsUpdate=!0,Pi(ke,rt,st,Ge,Se,Jt),Se.side=Qe,Se.needsUpdate=!0,oe=!0}}oe===!0&&(N.updateMultisampleRenderTarget(bt),N.updateRenderTargetMipmap(bt))}w.setRenderTarget(Nt),w.setClearColor(ut,ct),ne!==void 0&&(st.viewport=ne),w.toneMapping=zt}function aa(C,Z,rt){const st=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,bt=C.length;J<bt;J++){const Ot=C[J],Nt=Ot.object,zt=Ot.geometry,ne=st===null?Ot.material:st,oe=Ot.group;Nt.layers.test(rt.layers)&&Pi(Nt,Z,rt,zt,ne,oe)}}function Pi(C,Z,rt,st,J,bt){C.onBeforeRender(w,Z,rt,st,J,bt),C.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(w,Z,rt,st,C,bt),J.transparent===!0&&J.side===Qi&&J.forceSinglePass===!1?(J.side=Kn,J.needsUpdate=!0,w.renderBufferDirect(rt,Z,st,J,C,bt),J.side=dr,J.needsUpdate=!0,w.renderBufferDirect(rt,Z,st,J,C,bt),J.side=Qi):w.renderBufferDirect(rt,Z,st,J,C,bt),C.onAfterRender(w,Z,rt,st,J,bt)}function ra(C,Z,rt){Z.isScene!==!0&&(Z=Rt);const st=Bt.get(C),J=y.state.lights,bt=y.state.shadowsArray,Ot=J.state.version,Nt=Qt.getParameters(C,J.state,bt,Z,rt),zt=Qt.getProgramCacheKey(Nt);let ne=st.programs;st.environment=C.isMeshStandardMaterial?Z.environment:null,st.fog=Z.fog,st.envMap=(C.isMeshStandardMaterial?nt:b).get(C.envMap||st.environment),st.envMapRotation=st.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,ne===void 0&&(C.addEventListener("dispose",ue),ne=new Map,st.programs=ne);let oe=ne.get(zt);if(oe!==void 0){if(st.currentProgram===oe&&st.lightsStateVersion===Ot)return So(C,Nt),oe}else Nt.uniforms=Qt.getUniforms(C),C.onBeforeCompile(Nt,w),oe=Qt.acquireProgram(Nt,zt),ne.set(zt,oe),st.uniforms=Nt.uniforms;const ee=st.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ee.clippingPlanes=At.uniform),So(C,Nt),st.needsLights=Mo(C),st.lightsStateVersion=Ot,st.needsLights&&(ee.ambientLightColor.value=J.state.ambient,ee.lightProbe.value=J.state.probe,ee.directionalLights.value=J.state.directional,ee.directionalLightShadows.value=J.state.directionalShadow,ee.spotLights.value=J.state.spot,ee.spotLightShadows.value=J.state.spotShadow,ee.rectAreaLights.value=J.state.rectArea,ee.ltc_1.value=J.state.rectAreaLTC1,ee.ltc_2.value=J.state.rectAreaLTC2,ee.pointLights.value=J.state.point,ee.pointLightShadows.value=J.state.pointShadow,ee.hemisphereLights.value=J.state.hemi,ee.directionalShadowMap.value=J.state.directionalShadowMap,ee.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ee.spotShadowMap.value=J.state.spotShadowMap,ee.spotLightMatrix.value=J.state.spotLightMatrix,ee.spotLightMap.value=J.state.spotLightMap,ee.pointShadowMap.value=J.state.pointShadowMap,ee.pointShadowMatrix.value=J.state.pointShadowMatrix),st.currentProgram=oe,st.uniformsList=null,oe}function Ua(C){if(C.uniformsList===null){const Z=C.currentProgram.getUniforms();C.uniformsList=Nc.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function So(C,Z){const rt=Bt.get(C);rt.outputColorSpace=Z.outputColorSpace,rt.batching=Z.batching,rt.batchingColor=Z.batchingColor,rt.instancing=Z.instancing,rt.instancingColor=Z.instancingColor,rt.instancingMorph=Z.instancingMorph,rt.skinning=Z.skinning,rt.morphTargets=Z.morphTargets,rt.morphNormals=Z.morphNormals,rt.morphColors=Z.morphColors,rt.morphTargetsCount=Z.morphTargetsCount,rt.numClippingPlanes=Z.numClippingPlanes,rt.numIntersection=Z.numClipIntersection,rt.vertexAlphas=Z.vertexAlphas,rt.vertexTangents=Z.vertexTangents,rt.toneMapping=Z.toneMapping}function Gc(C,Z,rt,st,J){Z.isScene!==!0&&(Z=Rt),N.resetTextureUnits();const bt=Z.fog,Ot=st.isMeshStandardMaterial?Z.environment:null,Nt=G===null?w.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ho,zt=(st.isMeshStandardMaterial?nt:b).get(st.envMap||Ot),ne=st.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,oe=!!rt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),ee=!!rt.morphAttributes.position,Ce=!!rt.morphAttributes.normal,De=!!rt.morphAttributes.color;let ke=hr;st.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ke=w.toneMapping);const Ge=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Se=Ge!==void 0?Ge.length:0,Jt=Bt.get(st),Qe=y.state.lights;if(j===!0&&(vt===!0||C!==R)){const Tn=C===R&&st.id===L;At.setState(st,C,Tn)}let Te=!1;st.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Qe.state.version||Jt.outputColorSpace!==Nt||J.isBatchedMesh&&Jt.batching===!1||!J.isBatchedMesh&&Jt.batching===!0||J.isBatchedMesh&&Jt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Jt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Jt.instancing===!1||!J.isInstancedMesh&&Jt.instancing===!0||J.isSkinnedMesh&&Jt.skinning===!1||!J.isSkinnedMesh&&Jt.skinning===!0||J.isInstancedMesh&&Jt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Jt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Jt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Jt.instancingMorph===!1&&J.morphTexture!==null||Jt.envMap!==zt||st.fog===!0&&Jt.fog!==bt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==At.numPlanes||Jt.numIntersection!==At.numIntersection)||Jt.vertexAlphas!==ne||Jt.vertexTangents!==oe||Jt.morphTargets!==ee||Jt.morphNormals!==Ce||Jt.morphColors!==De||Jt.toneMapping!==ke||Jt.morphTargetsCount!==Se)&&(Te=!0):(Te=!0,Jt.__version=st.version);let xn=Jt.currentProgram;Te===!0&&(xn=ra(st,Z,J));let Ze=!1,On=!1,Na=!1;const Ve=xn.getUniforms(),on=Jt.uniforms;if(_t.useProgram(xn.program)&&(Ze=!0,On=!0,Na=!0),st.id!==L&&(L=st.id,On=!0),Ze||R!==C){_t.buffers.depth.getReversed()?(lt.copy(C.projectionMatrix),vT(lt),_T(lt),Ve.setValue(P,"projectionMatrix",lt)):Ve.setValue(P,"projectionMatrix",C.projectionMatrix),Ve.setValue(P,"viewMatrix",C.matrixWorldInverse);const bn=Ve.map.cameraPosition;bn!==void 0&&bn.setValue(P,Yt.setFromMatrixPosition(C.matrixWorld)),Ut.logarithmicDepthBuffer&&Ve.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Ve.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),R!==C&&(R=C,On=!0,Na=!0)}if(J.isSkinnedMesh){Ve.setOptional(P,J,"bindMatrix"),Ve.setOptional(P,J,"bindMatrixInverse");const Tn=J.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Ve.setValue(P,"boneTexture",Tn.boneTexture,N))}J.isBatchedMesh&&(Ve.setOptional(P,J,"batchingTexture"),Ve.setValue(P,"batchingTexture",J._matricesTexture,N),Ve.setOptional(P,J,"batchingIdTexture"),Ve.setValue(P,"batchingIdTexture",J._indirectTexture,N),Ve.setOptional(P,J,"batchingColorTexture"),J._colorsTexture!==null&&Ve.setValue(P,"batchingColorTexture",J._colorsTexture,N));const dn=rt.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&re.update(J,rt,xn),(On||Jt.receiveShadow!==J.receiveShadow)&&(Jt.receiveShadow=J.receiveShadow,Ve.setValue(P,"receiveShadow",J.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(on.envMap.value=zt,on.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&Z.environment!==null&&(on.envMapIntensity.value=Z.environmentIntensity),On&&(Ve.setValue(P,"toneMappingExposure",w.toneMappingExposure),Jt.needsLights&&Ol(on,Na),bt&&st.fog===!0&&It.refreshFogUniforms(on,bt),It.refreshMaterialUniforms(on,st,Q,at,y.state.transmissionRenderTarget[C.id]),Nc.upload(P,Ua(Jt),on,N)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Nc.upload(P,Ua(Jt),on,N),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Ve.setValue(P,"center",J.center),Ve.setValue(P,"modelViewMatrix",J.modelViewMatrix),Ve.setValue(P,"normalMatrix",J.normalMatrix),Ve.setValue(P,"modelMatrix",J.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const Tn=st.uniformsGroups;for(let bn=0,ts=Tn.length;bn<ts;bn++){const sa=Tn[bn];k.update(sa,xn),k.bind(sa,xn)}}return xn}function Ol(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Mo(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(C,Z,rt){Bt.get(C.texture).__webglTexture=Z,Bt.get(C.depthTexture).__webglTexture=rt;const st=Bt.get(C);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=rt===void 0,st.__autoAllocateDepthBuffer||Tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Z){const rt=Bt.get(C);rt.__webglFramebuffer=Z,rt.__useDefaultFramebuffer=Z===void 0};const gr=P.createFramebuffer();this.setRenderTarget=function(C,Z=0,rt=0){G=C,O=Z,z=rt;let st=!0,J=null,bt=!1,Ot=!1;if(C){const zt=Bt.get(C);if(zt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(P.FRAMEBUFFER,null),st=!1;else if(zt.__webglFramebuffer===void 0)N.setupRenderTarget(C);else if(zt.__hasExternalTextures)N.rebindTextures(C,Bt.get(C.texture).__webglTexture,Bt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ee=C.depthTexture;if(zt.__boundDepthTexture!==ee){if(ee!==null&&Bt.has(ee)&&(C.width!==ee.image.width||C.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(C)}}const ne=C.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Ot=!0);const oe=Bt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(oe[Z])?J=oe[Z][rt]:J=oe[Z],bt=!0):C.samples>0&&N.useMultisampledRTT(C)===!1?J=Bt.get(C).__webglMultisampledFramebuffer:Array.isArray(oe)?J=oe[rt]:J=oe,F.copy(C.viewport),ft.copy(C.scissor),K=C.scissorTest}else F.copy(wt).multiplyScalar(Q).floor(),ft.copy(te).multiplyScalar(Q).floor(),K=fe;if(rt!==0&&(J=gr),_t.bindFramebuffer(P.FRAMEBUFFER,J)&&st&&_t.drawBuffers(C,J),_t.viewport(F),_t.scissor(ft),_t.setScissorTest(K),bt){const zt=Bt.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+Z,zt.__webglTexture,rt)}else if(Ot){const zt=Bt.get(C.texture),ne=Z;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,zt.__webglTexture,rt,ne)}else if(C!==null&&rt!==0){const zt=Bt.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,zt.__webglTexture,rt)}L=-1},this.readRenderTargetPixels=function(C,Z,rt,st,J,bt,Ot){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Bt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ot!==void 0&&(Nt=Nt[Ot]),Nt){_t.bindFramebuffer(P.FRAMEBUFFER,Nt);try{const zt=C.texture,ne=zt.format,oe=zt.type;if(!Ut.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-st&&rt>=0&&rt<=C.height-J&&P.readPixels(Z,rt,st,J,he.convert(ne),he.convert(oe),bt)}finally{const zt=G!==null?Bt.get(G).__webglFramebuffer:null;_t.bindFramebuffer(P.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(C,Z,rt,st,J,bt,Ot){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Bt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ot!==void 0&&(Nt=Nt[Ot]),Nt){const zt=C.texture,ne=zt.format,oe=zt.type;if(!Ut.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=C.width-st&&rt>=0&&rt<=C.height-J){_t.bindFramebuffer(P.FRAMEBUFFER,Nt);const ee=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ee),P.bufferData(P.PIXEL_PACK_BUFFER,bt.byteLength,P.STREAM_READ),P.readPixels(Z,rt,st,J,he.convert(ne),he.convert(oe),0);const Ce=G!==null?Bt.get(G).__webglFramebuffer:null;_t.bindFramebuffer(P.FRAMEBUFFER,Ce);const De=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await gT(P,De,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ee),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,bt),P.deleteBuffer(ee),P.deleteSync(De),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Z=null,rt=0){C.isTexture!==!0&&(kr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,C=arguments[1]);const st=Math.pow(2,-rt),J=Math.floor(C.image.width*st),bt=Math.floor(C.image.height*st),Ot=Z!==null?Z.x:0,Nt=Z!==null?Z.y:0;N.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,rt,0,0,Ot,Nt,J,bt),_t.unbindTexture()};const Vc=P.createFramebuffer(),Pl=P.createFramebuffer();this.copyTextureToTexture=function(C,Z,rt=null,st=null,J=0,bt=null){C.isTexture!==!0&&(kr("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,C=arguments[1],Z=arguments[2],bt=arguments[3]||0,rt=null),bt===null&&(J!==0?(kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=J,J=0):bt=0);let Ot,Nt,zt,ne,oe,ee,Ce,De,ke;const Ge=C.isCompressedTexture?C.mipmaps[bt]:C.image;if(rt!==null)Ot=rt.max.x-rt.min.x,Nt=rt.max.y-rt.min.y,zt=rt.isBox3?rt.max.z-rt.min.z:1,ne=rt.min.x,oe=rt.min.y,ee=rt.isBox3?rt.min.z:0;else{const dn=Math.pow(2,-J);Ot=Math.floor(Ge.width*dn),Nt=Math.floor(Ge.height*dn),C.isDataArrayTexture?zt=Ge.depth:C.isData3DTexture?zt=Math.floor(Ge.depth*dn):zt=1,ne=0,oe=0,ee=0}st!==null?(Ce=st.x,De=st.y,ke=st.z):(Ce=0,De=0,ke=0);const Se=he.convert(Z.format),Jt=he.convert(Z.type);let Qe;Z.isData3DTexture?(N.setTexture3D(Z,0),Qe=P.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(N.setTexture2DArray(Z,0),Qe=P.TEXTURE_2D_ARRAY):(N.setTexture2D(Z,0),Qe=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,Z.unpackAlignment);const Te=P.getParameter(P.UNPACK_ROW_LENGTH),xn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ze=P.getParameter(P.UNPACK_SKIP_PIXELS),On=P.getParameter(P.UNPACK_SKIP_ROWS),Na=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ge.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ge.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ne),P.pixelStorei(P.UNPACK_SKIP_ROWS,oe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ee);const Ve=C.isDataArrayTexture||C.isData3DTexture,on=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){const dn=Bt.get(C),Tn=Bt.get(Z),bn=Bt.get(dn.__renderTarget),ts=Bt.get(Tn.__renderTarget);_t.bindFramebuffer(P.READ_FRAMEBUFFER,bn.__webglFramebuffer),_t.bindFramebuffer(P.DRAW_FRAMEBUFFER,ts.__webglFramebuffer);for(let sa=0;sa<zt;sa++)Ve&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Bt.get(C).__webglTexture,J,ee+sa),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Bt.get(Z).__webglTexture,bt,ke+sa)),P.blitFramebuffer(ne,oe,Ot,Nt,Ce,De,Ot,Nt,P.DEPTH_BUFFER_BIT,P.NEAREST);_t.bindFramebuffer(P.READ_FRAMEBUFFER,null),_t.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||Bt.has(C)){const dn=Bt.get(C),Tn=Bt.get(Z);_t.bindFramebuffer(P.READ_FRAMEBUFFER,Vc),_t.bindFramebuffer(P.DRAW_FRAMEBUFFER,Pl);for(let bn=0;bn<zt;bn++)Ve?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,dn.__webglTexture,J,ee+bn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,dn.__webglTexture,J),on?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Tn.__webglTexture,bt,ke+bn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Tn.__webglTexture,bt),J!==0?P.blitFramebuffer(ne,oe,Ot,Nt,Ce,De,Ot,Nt,P.COLOR_BUFFER_BIT,P.NEAREST):on?P.copyTexSubImage3D(Qe,bt,Ce,De,ke+bn,ne,oe,Ot,Nt):P.copyTexSubImage2D(Qe,bt,Ce,De,ne,oe,Ot,Nt);_t.bindFramebuffer(P.READ_FRAMEBUFFER,null),_t.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else on?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(Qe,bt,Ce,De,ke,Ot,Nt,zt,Se,Jt,Ge.data):Z.isCompressedArrayTexture?P.compressedTexSubImage3D(Qe,bt,Ce,De,ke,Ot,Nt,zt,Se,Ge.data):P.texSubImage3D(Qe,bt,Ce,De,ke,Ot,Nt,zt,Se,Jt,Ge):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,bt,Ce,De,Ot,Nt,Se,Jt,Ge.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,bt,Ce,De,Ge.width,Ge.height,Se,Ge.data):P.texSubImage2D(P.TEXTURE_2D,bt,Ce,De,Ot,Nt,Se,Jt,Ge);P.pixelStorei(P.UNPACK_ROW_LENGTH,Te),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ze),P.pixelStorei(P.UNPACK_SKIP_ROWS,On),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Na),bt===0&&Z.generateMipmaps&&P.generateMipmap(Qe),_t.unbindTexture()},this.copyTextureToTexture3D=function(C,Z,rt=null,st=null,J=0){return C.isTexture!==!0&&(kr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,st=arguments[1]||null,C=arguments[2],Z=arguments[3],J=arguments[4]||0),kr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Z,rt,st,J)},this.initRenderTarget=function(C){Bt.get(C).__webglFramebuffer===void 0&&N.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?N.setTextureCube(C,0):C.isData3DTexture?N.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?N.setTexture2DArray(C,0):N.setTexture2D(C,0),_t.unbindTexture()},this.resetState=function(){O=0,z=0,G=null,_t.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ra}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Ue._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ue._getUnpackColorSpace()}}const by={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class xo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const gC=new um(-1,1,1,-1,0,1);class vC extends ea{constructor(){super(),this.setAttribute("position",new $n([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $n([0,2,0,0,2,0],2))}}const _C=new vC;class fm{constructor(e){this._mesh=new kn(_C,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gC)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class xC extends xo{constructor(e,i){super(),this.textureID=i!==void 0?i:"tDiffuse",e instanceof qn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=bl.clone(e.uniforms),this.material=new qn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new fm(this.material)}render(e,i,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Cx extends xo{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,r){const l=e.getContext(),c=e.state;c.buffers.color.setMask(!1),c.buffers.depth.setMask(!1),c.buffers.color.setLocked(!0),c.buffers.depth.setLocked(!0);let h,d;this.inverse?(h=0,d=1):(h=1,d=0),c.buffers.stencil.setTest(!0),c.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),c.buffers.stencil.setFunc(l.ALWAYS,h,4294967295),c.buffers.stencil.setClear(d),c.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),c.buffers.color.setLocked(!1),c.buffers.depth.setLocked(!1),c.buffers.color.setMask(!0),c.buffers.depth.setMask(!0),c.buffers.stencil.setLocked(!1),c.buffers.stencil.setFunc(l.EQUAL,1,4294967295),c.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),c.buffers.stencil.setLocked(!0)}}class yC extends xo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class SC{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const r=e.getSize(new Lt);this._width=r.width,this._height=r.height,i=new Mi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ji}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xC(by),this.copyPass.material.blending=Ca,this.clock=new N1}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const i=this.renderer.getRenderTarget();let r=!1;for(let l=0,c=this.passes.length;l<c;l++){const h=this.passes[l];if(h.enabled!==!1){if(h.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),h.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),h.needsSwap){if(r){const d=this.renderer.getContext(),p=this.renderer.state.buffers.stencil;p.setFunc(d.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),p.setFunc(d.EQUAL,1,4294967295)}this.swapBuffers()}Cx!==void 0&&(h instanceof Cx?r=!0:h instanceof yC&&(r=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new Lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const r=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(r,l),this.renderTarget2.setSize(r,l);for(let c=0;c<this.passes.length;c++)this.passes[c].setSize(r,l)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class MC extends xo{constructor(e,i,r=null,l=null,c=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=r,this.clearColor=l,this.clearAlpha=c,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ce}render(e,i,r){const l=e.autoClear;e.autoClear=!1;let c,h;this.overrideMaterial!==null&&(h=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(c=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(c),this.overrideMaterial!==null&&(this.scene.overrideMaterial=h),e.autoClear=l}}const EC={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ce(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class mo extends xo{constructor(e,i,r,l){super(),this.strength=i!==void 0?i:1,this.radius=r,this.threshold=l,this.resolution=e!==void 0?new Lt(e.x,e.y):new Lt(256,256),this.clearColor=new ce(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let c=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);this.renderTargetBright=new Mi(c,h,{type:Ji}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){const _=new Mi(c,h,{type:Ji});_.texture.name="UnrealBloomPass.h"+m,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);const S=new Mi(c,h,{type:Ji});S.texture.name="UnrealBloomPass.v"+m,S.texture.generateMipmaps=!1,this.renderTargetsVertical.push(S),c=Math.round(c/2),h=Math.round(h/2)}const d=EC;this.highPassUniforms=bl.clone(d.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qn({uniforms:this.highPassUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader}),this.separableBlurMaterials=[];const p=[3,5,7,9,11];c=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(p[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new Lt(1/c,1/h),c=Math.round(c/2),h=Math.round(h/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const g=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=g,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const v=by;this.copyUniforms=bl.clone(v.uniforms),this.blendMaterial=new qn({uniforms:this.copyUniforms,vertexShader:v.vertexShader,fragmentShader:v.fragmentShader,blending:tp,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ce,this.oldClearAlpha=1,this.basic=new Ic,this.fsQuad=new fm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,i){let r=Math.round(e/2),l=Math.round(i/2);this.renderTargetBright.setSize(r,l);for(let c=0;c<this.nMips;c++)this.renderTargetsHorizontal[c].setSize(r,l),this.renderTargetsVertical[c].setSize(r,l),this.separableBlurMaterials[c].uniforms.invSize.value=new Lt(1/r,1/l),r=Math.round(r/2),l=Math.round(l/2)}render(e,i,r,l,c){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const h=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),c&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let d=this.renderTargetBright;for(let p=0;p<this.nMips;p++)this.fsQuad.material=this.separableBlurMaterials[p],this.separableBlurMaterials[p].uniforms.colorTexture.value=d.texture,this.separableBlurMaterials[p].uniforms.direction.value=mo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[p]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[p].uniforms.colorTexture.value=this.renderTargetsHorizontal[p].texture,this.separableBlurMaterials[p].uniforms.direction.value=mo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[p]),e.clear(),this.fsQuad.render(e),d=this.renderTargetsVertical[p];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,c&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(r),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=h}getSeparableBlurMaterial(e){const i=[];for(let r=0;r<e;r++)i.push(.39894*Math.exp(-.5*r*r/(e*e))/e);return new qn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Lt(.5,.5)},direction:{value:new Lt(.5,.5)},gaussianCoefficients:{value:i}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new qn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}mo.BlurDirectionX=new Lt(1,0);mo.BlurDirectionY=new Lt(0,1);const TC={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class bC extends xo{constructor(){super();const e=TC;this.uniforms=bl.clone(e.uniforms),this.material=new E1({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new fm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,i,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ue.getTransfer(this._outputColorSpace)===Ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ox?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Px?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zx?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Bx?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Zp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fx?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ix&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const to=1.44,Jd=.2,wx=1.065,$d=.8,AC=[[15394006,1.35,22,22,0,0,-10.5],[658189,1,24,24,0,0,10.5],[1447706,1,24,24,-10,0,1],[1316120,1,24,24,10,0,1],[1842464,1,24,24,0,10,1],[1447705,1,24,24,0,-10,1],[10196618,1.15,16,2.4,.5,4.8,7.2,.18],[9275517,1.1,2.8,15,-6.8,-.4,5.2,-.14],[8749432,1.05,2.8,15,7.2,.8,4.8,.16],[9867396,1.15,15,2.6,-.4,-6.5,5,-.08],[14209474,1.1,14,14,-9.2,0,-5.5],[13814717,1.05,14,14,9.2,0,-5.5],[14472904,1.1,14,14,0,9.2,-5.5],[14078146,1.1,14,14,0,-9.2,-5.5],[16776694,7.2,2.8,2.6,-4.4,3,6.2],[12773119,4.2,5.6,2.5,.8,-.6,7.2,.44],[13429503,3.8,4.2,2.2,-3.2,-2.8,6.6,.3],[16777215,7.8,1.5,1.5,-1.2,-6.4,4.8],[15004415,4.6,2.4,2.2,4.4,4.6,5.2],[14674160,3.2,2.2,4.6,-7.6,1.2,2.4],[15591644,2.8,2,3.6,7.8,-1.8,2.2]],RC=[[1314344,.65,28,28,0,0,-10],[4131376,.9,20,18,-10.2,0,1],[728914,.9,20,18,10.2,0,1],[1643820,.72,20,16,0,10.2,1],[1051680,.58,20,16,0,-10.2,1],[2499384,.72,18,2.8,0,5,9.2,.12],[2038832,.68,18,2.8,0,-5,9.2,-.1],[16715144,6.2,2.2,2.2,-5.2,.4,6.4],[16774888,6.4,2,2,2.8,3.6,6.8],[1989887,6.6,2.2,2.2,4.6,-3.4,6.4]];function Dx(o,e,i,r){const l=new ly;l.background=new ce(e);const c=new vo(1,1),h=i.map(([p,g,v,m,_,S,E,A=0])=>{const M=new Ic({color:new ce(p).multiplyScalar(g),side:Qi}),y=new kn(c,M);return y.scale.set(v,m,1),y.position.set(_,S,E),y.lookAt(0,0,0),A&&y.rotateZ(A),l.add(y),M}),d=o.fromScene(l,r);return c.dispose(),h.forEach(p=>p.dispose()),d}const CC=`
  varying vec3 vWp, vWn;
  uniform vec3 uBallCenter;
  uniform float uBallYaw, uDarkT, uBeat;
  float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*0.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(0.1031,0.1030,0.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
  float sdCap(vec2 p){return length(vec2(p.x-clamp(p.x,-1.44,1.44),p.y))-1.065;}
  float facet(vec3 rel,float yaw,float beat,float seed,float dens,float dk,float jit){
    float r=length(rel.xy), dz=mix(-rel.z,mix(-rel.z,0.48,0.68),dk);
    float rc=atan(r,max(dz,0.20))*mix(19.5,25.0,dk)-beat*0.28, ri=floor(rc), rv=fract(rc)-0.5;
    float cols=mix(34.0,36.0,dk)+floor(h12(vec2(ri,seed+3.1))*8.0);
    float cc=(atan(rel.y,rel.x)+yaw+h12(vec2(ri,seed))*6.2831853)/6.2831853*cols;
    vec2 cell=vec2(floor(mod(cc,cols)),ri), rnd=h22(cell+seed*7.13);
    float act=smoothstep(1.0-dens,1.16-dens,rnd.x);
    if(act<0.001) return 0.0;
    vec2 uv=vec2(fract(cc)-0.5,rv)+(rnd-0.5)*jit;
    float t=(rnd.y-0.5)*mix(0.22,0.72,dk), c=cos(t), s=sin(t);
    uv=vec2(uv.x*c-uv.y*s,uv.x*s+uv.y*c);
    uv.x+=uv.y*(rnd.x-0.5)*mix(0.12,0.44,dk);
    float dn=clamp((r-1.02)/3.4,0.0,1.0);
    vec2 hw=vec2(mix(mix(0.21,0.155,dk),mix(0.25,0.205,dk),rnd.y),mix(mix(0.20,0.155,dk),mix(0.24,0.215,dk),rnd.x)+dn*0.045+beat*0.055);
    vec2 q=abs(uv)-hw;
    float d=length(max(q,0.0))+min(max(q.x,q.y),0.0)-0.012, f=mix(0.052,0.140,dn)+beat*0.032;
    return (1.0-smoothstep(-f,f,d))*act*mix(0.62,1.32,h12(cell*2.71+seed));
  }
  vec3 caustics(vec3 P,vec3 N){
    vec3 rel=P-uBallCenter;
    float r=length(rel.xy), outerR=mix(3.6,8.2,uDarkT)*(1.0+uBeat*0.16);
    if(r<0.94||r>outerR) return vec3(0.0);
    float env=smoothstep(0.96,1.22,r)*smoothstep(outerR,1.12,r)/(0.68+0.15*r*r);
    vec2 d2=rel.xy/r;
    float dn=clamp((r-1.02)/3.4,0.0,1.0), sd=sdCap(P.xy);
    vec3 col=vec3(0.0);
    if(uDarkT<0.995){
      float f=facet(rel,uBallYaw*0.62,0.0,1.7,0.72,0.0,0.14);
      float ul=smoothstep(-0.35,0.85,dot(d2,vec2(-0.597,0.802)))*0.78+0.22;
      float sh=1.0-0.72*smoothstep(0.15,0.85,dot(d2,vec2(0.520,-0.854)))*smoothstep(2.6,1.1,r);
      float uw=1.0+1.15*smoothstep(0.25,0.95,P.y)*smoothstep(0.05,-0.15,sd);
      col+=vec3(1.0,0.99,0.92)*f*(1.0-uDarkT)*ul*sh*uw*env*0.56;
    }
    if(uDarkT>0.005){
      float pz=smoothstep(-0.22,0.55,dot(d2,vec2(-0.973,0.232))), bz=smoothstep(-0.22,0.55,dot(d2,vec2(0.862,-0.507))), wz=smoothstep(0.30,0.92,dot(d2,vec2(0.254,0.967)));
      float fA=facet(rel,uBallYaw*0.65,uBeat,11.3,0.64,uDarkT,0.28);
      float fB=facet(rel*vec3(1.06,1.06,1.0),uBallYaw*0.48+0.35,uBeat*1.12,29.7,0.40,uDarkT,0.28);
      float tail=(dn>0.12&&(fA>0.005||uBeat>0.04))?facet(vec3(rel.xy*(1.0-(0.048+uBeat*0.088)*dn),rel.z),uBallYaw*0.65,uBeat,11.3,0.64,uDarkT,0.28)*(0.28+uBeat*0.36)*smoothstep(0.12,0.65,dn):0.0;
      float fP=fA*pz+fB*smoothstep(0.02,0.82,-d2.x)*0.72+tail*pz, fBl=fA*bz+fB*smoothstep(0.02,0.82,d2.x)*0.72+tail*bz, fW=fB*(wz*1.05+0.10)+(fA+tail)*wz*0.42;
      float lf=1.0-0.35*exp(-pow((sd+0.04)*7.5,2.0))*smoothstep(0.5,-0.8,P.x), cap=1.0-0.45*smoothstep(-1.95,-2.58,P.x)*smoothstep(1.15,0.0,abs(P.y));
      float pw=(0.76+uBeat*0.54)*(1.0+0.12*(1.0-clamp(N.z,0.0,1.0)))*cap*lf;
      vec3 cP=vec3(0.96,0.045,0.54), cB=vec3(0.09,0.30,1.00);
      col+=(cP*fP+cB*fBl+vec3(0.92,0.86,0.96)*fW)*uDarkT*env*pw+(cP*pz*0.55+cB*bz*0.65)*exp(-r*0.65)*(0.028+uBeat*0.048)*uDarkT;
    }
    return col;
  }
`,wC=`
  vec3 dL=normalize(vObjP);
  float lat=asin(clamp(dL.y,-1.0,1.0)), lon=atan(dL.z,dL.x), rowF=(lat/3.14159265+0.5)*24.0;
  float row=clamp(floor(rowF),0.0,23.0), lv=fract(rowF)-0.5, rLat=((row+0.5)/24.0-0.5)*3.14159265, cLat=max(0.18,cos(rLat));
  float cols=max(10.0,floor(48.0*cLat+0.5)), colF=(lon/6.2831853+0.5)*cols, col=mod(floor(colF),cols), lu=fract(colF)-0.5;
  vec2 tid=vec2(col,row);
  float jx=(mh(tid+1.3)-0.5)*0.13, jy=(mh(tid+2.7)-0.5)*0.13, cLon=((col+0.5)/cols-0.5)*6.2831853;
  vec3 cN=vec3(cLat*cos(cLon),sin(rLat),cLat*sin(cLon));
  vec3 tg=normalize(cross(abs(cN.y)>0.96?vec3(1.0,0.0,0.0):vec3(0.0,1.0,0.0),cN)), bt=cross(cN,tg);
  float bev=smoothstep(0.37,0.45,max(abs(lu),abs(lv)));
  vec2 bd=vec2(lu,lv)/max(max(abs(lu),abs(lv)),1e-4);
  vec3 fL=normalize(cN+tg*(jx+bd.x*bev*0.15)+bt*(jy+bd.y*bev*0.15));
  vec3 facetViewN=normalize(vBx*fL.x+vBy*fL.y+vBz*fL.z);
  vec2 bq=abs(vec2(lu,lv))-0.448;
  float glassMask=1.0-smoothstep(-0.018,0.018,length(max(bq,0.0))+min(max(bq.x,bq.y),0.0));
  float tone=0.86+mh(tid+5.1)*0.14;
  diffuseColor.rgb*=mix(vec3(0.14),vec3(tone,tone*0.99,tone*0.97),glassMask);
`;function DC(o){const e=new mC({antialias:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Zi,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0,e.toneMapping=Zp,e.toneMappingExposure=1.18,e.outputColorSpace=ci,e.domElement.style.cssText="display:block;width:100%;height:100%",o.appendChild(e.domElement);const i=new ly,r=new ce(15394265),l=new ce(1248550),c=new ce(16183780);i.background=r.clone();const h=new Si(31,4/3,.1,60);h.position.set(0,0,11.4);const d=new kp(e),p=Dx(d,855569,AC,.012),g=Dx(d,394256,RC,.014),v={value:new $(-to,0,Jd)},m={value:.42},_={value:0},S={value:0},E=new _y({color:c.clone(),roughness:.94,metalness:0,envMapIntensity:.1});E.onBeforeCompile=K=>{Object.assign(K.uniforms,{uBallCenter:v,uBallYaw:m,uDarkT:_,uBeat:S}),K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp,vWn;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWp=(modelMatrix*vec4(transformed,1.0)).xyz;
vWn=normalize(mat3(modelMatrix)*objectNormal);`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
${CC}`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=1.0+(h12(floor(vWp.xy*44.0))*0.6+h12(floor(vWp.xy*16.0)+7.1)*0.4-0.5)*mix(0.065,0.09,uDarkT);`).replace("#include <opaque_fragment>",`outgoingLight+=caustics(vWp,normalize(vWn));
#include <opaque_fragment>`)},E.customProgramCacheKey=()=>"disco-wall-gpu-v2";const A=new py().moveTo(-13,-10).lineTo(13,-10).lineTo(13,10).lineTo(-13,10).closePath(),M=new Gp().absarc(-to,0,wx,Math.PI*.5,Math.PI*1.5,!1).absarc(to,0,wx,-Math.PI*.5,Math.PI*.5,!1);A.holes.push(M);const y=.028,I=new om(A,{depth:$d-y*2,bevelEnabled:!0,bevelThickness:y,bevelSize:.02,bevelSegments:4,curveSegments:52});I.translate(0,0,-$d+y),I.computeVertexNormals();const U=new kn(I,E);U.castShadow=U.receiveShadow=!0,i.add(U);const w=new kn(new vo(10,6),E);w.position.z=-$d,w.receiveShadow=!0,i.add(w);const V=new T1({color:16777215,roughness:1,metalness:1,clearcoat:.9,clearcoatRoughness:.025,envMap:p.texture,envMapIntensity:1.28});V.onBeforeCompile=K=>{K.uniforms.uEnvMapOn={value:g.texture},K.uniforms.uDarkT=_,K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vObjP,vBx,vBy,vBz;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vObjP=position;vBx=normalize(normalMatrix*vec3(1.0,0.0,0.0));vBy=normalize(normalMatrix*vec3(0.0,1.0,0.0));vBz=normalize(normalMatrix*vec3(0.0,0.0,1.0));`),K.fragmentShader=K.fragmentShader.replace("#include <envmap_physical_pars_fragment>",`uniform sampler2D uEnvMapOn;uniform float uDarkT;varying vec3 vObjP,vBx,vBy,vBz;
float mh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
#include <envmap_physical_pars_fragment>`).replace("vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );","vec4 envMapColor=mix(textureCubeUV(envMap,envMapRotation*worldNormal,1.0),textureCubeUV(uEnvMapOn,envMapRotation*worldNormal,1.0),uDarkT);").replace("vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );","vec4 envMapColor=mix(textureCubeUV(envMap,envMapRotation*reflectVec,roughness),textureCubeUV(uEnvMapOn,envMapRotation*reflectVec,roughness),uDarkT);").replace("#include <color_fragment>",`#include <color_fragment>
${wC}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(0.92,0.032,glassMask);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=mix(0.05,1.0,glassMask);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(mix(normal,facetViewN,glassMask));`).replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
clearcoatNormal=normalize(mix(clearcoatNormal,facetViewN,glassMask));`)},V.customProgramCacheKey=()=>"disco-mirror-gpu-v2";const O=new kn(new lm(1,64,48),V);O.position.set(-to,0,Jd),O.castShadow=O.receiveShadow=!0,i.add(O);const z=new D1(16775144,4.65);z.position.set(-3,5.4,4.9),z.castShadow=!0,z.shadow.mapSize.set(512,512),Object.assign(z.shadow.camera,{near:1,far:18,left:-5.2,right:5.2,top:4,bottom:-4}),z.shadow.bias=-6e-4,z.shadow.radius=14,z.shadow.blurSamples=20,i.add(z);const G=new R1(16775920,13156786,.72);i.add(G);const L=new Mi(1,1,{type:Ji,samples:4}),R=new SC(e,L),F=new mo(new Lt(1,1),.24,.45,1.35);R.addPass(new MC(i,h)),R.addPass(F),R.addPass(new bC);let ft=-999;return{resize(K,ut){const ct=Math.min(window.devicePixelRatio||1,2),X=K/ut;h.aspect=X,h.fov=X<1.15?31*(1.28/Math.max(X,.55)):31,h.updateProjectionMatrix(),e.setPixelRatio(ct),e.setSize(K,ut,!1),R.setPixelRatio(ct),R.setSize(K,ut),F.resolution.set(Math.max(1,Math.round(K*ct*.5)),Math.max(1,Math.round(ut*ct*.5))),e.shadowMap.needsUpdate=!0},render(K,ut,ct,X,at,Q,St){const Et=Math.max(0,Math.min(1,(K-.18)/.72)),wt=Et*Et*(3-2*Et),te=X*Math.max(0,Math.min(1,(K-.3)/.45));h.position.set(at*.24,-Q*.16,11.4),h.lookAt(0,0,0);const fe=Br.lerp(-to,to,K);O.position.set(fe,0,Jd+St*.02),O.rotation.set(.14+ct,ut,0),Math.abs(fe-ft)>.002&&wt<.94&&(e.shadowMap.needsUpdate=!0,ft=fe),E.color.lerpColors(c,l,wt),E.envMapIntensity=.1*(1-wt),E.roughness=.94+.06*wt,i.background.lerpColors(r,l,wt),v.value.copy(O.position),m.value=ut,_.value=wt,S.value=te,V.envMapIntensity=Br.lerp(1.28,1.05+te*.45,wt),z.intensity=Br.lerp(4.65,.04,wt),G.intensity=Br.lerp(.72,.34,wt),F.threshold=Br.lerp(1.35,1.18,wt),F.strength=Br.lerp(.24,.36+te*.24,wt),F.radius=Br.lerp(.45,.55,wt),R.render()},dispose(){R.dispose(),L.dispose(),p.dispose(),g.dispose(),d.dispose(),i.traverse(K=>{K instanceof kn&&(K.geometry.dispose(),(Array.isArray(K.material)?K.material:[K.material]).forEach(ut=>ut.dispose()))}),e.dispose(),e.domElement.remove()}}}const UC=60/122,NC=({checked:o,onChange:e,soundEnabled:i=!0,trackId:r="70s-funk"})=>{const l=an.useRef(null),c=an.useRef(null),h=an.useRef(()=>{}),d=an.useRef(e);d.current=e;const p=an.useRef({target:o?1:0,progress:o?1:0,vel:0,yaw:.42,pitch:0,lastBeat:0,px:0,py:0,tPx:0,tPy:0,hover:0,tHover:0,drag:!1,moved:!1,startX:0,startP:0,sound:i}),g=v=>{var m,_;(m=c.current)==null||m.unlock(),(_=c.current)==null||_.playSwitchClick(v),p.current.target=v?1:0,h.current(),d.current(v)};return an.useEffect(()=>{var m,_;const v=o?1:0;p.current.target!==v&&(p.current.target=v,(m=c.current)==null||m.unlock(),(_=c.current)==null||_.playSwitchClick(o),h.current())},[o]),an.useEffect(()=>{var v;p.current.sound=i,(v=c.current)==null||v.setMuted(!i)},[i]),an.useEffect(()=>{var v;(v=c.current)==null||v.selectTrack(r)},[r]),an.useEffect(()=>{const v=l.current;if(!v)return;const m=new _E;m.setMuted(!p.current.sound),c.current=m;const _=DC(v);let S=0,E=performance.now()*.001;const A=()=>{if(S=0,document.hidden)return;const w=performance.now()*.001,V=Math.min(.05,Math.max(.001,w-E));E=w;const O=p.current,z=O.progress;O.drag||(O.vel+=(31.36*(O.target-O.progress)-11.2*O.vel)*V,O.progress+=O.vel*V,Math.abs(O.target-O.progress)<4e-4&&Math.abs(O.vel)<.001&&(O.progress=O.target,O.vel=0),O.progress=Math.max(0,Math.min(1,O.progress))),m.updateProgress(O.progress),O.progress>.55&&!O.sound&&w-O.lastBeat>=UC&&(m.injectVisualBeat(.92),O.lastBeat=w);const G=m.sampleBeatPulse(V);O.yaw+=(O.progress-z)*2.55+O.progress*O.progress*.68*V,O.pitch=Math.sin(w*1.15)*.03*O.progress;const L=1-Math.exp(-V*7.5);O.px+=(O.tPx-O.px)*L,O.py+=(O.tPy-O.py)*L,O.hover+=(O.tHover-O.hover)*(1-Math.exp(-V*10)),_.render(O.progress,O.yaw,O.pitch,G,O.px,O.py,O.hover),!O.drag&&O.progress===0&&O.target===0&&O.vel===0&&Math.abs(O.tPx-O.px)<.001&&Math.abs(O.tPy-O.py)<.001&&Math.abs(O.tHover-O.hover)<.002||(S=requestAnimationFrame(A))},M=()=>{!S&&!document.hidden&&(E=performance.now()*.001,S=requestAnimationFrame(A))};h.current=M;const y=()=>{_.resize(Math.max(1,v.clientWidth),Math.max(1,v.clientHeight)),M()};y();const I=new ResizeObserver(y);I.observe(v);const U=()=>{document.hidden||M()};return document.addEventListener("visibilitychange",U),()=>{cancelAnimationFrame(S),document.removeEventListener("visibilitychange",U),I.disconnect(),m.dispose(),c.current=null,_.dispose()}},[]),se.jsx("div",{ref:l,className:`disco-stage ${o?"is-on":"is-off"}`,onPointerDown:v=>{var _;if(v.button!==0)return;(_=c.current)==null||_.unlock(),v.currentTarget.setPointerCapture(v.pointerId);const m=p.current;m.drag=!0,m.moved=!1,m.startX=v.clientX,m.startP=m.progress,m.vel=0,h.current()},onPointerMove:v=>{const m=v.currentTarget.getBoundingClientRect(),_=p.current;if(_.tPx=Math.max(-1,Math.min(1,(v.clientX-m.left)/m.width*2-1)),_.tPy=Math.max(-1,Math.min(1,(v.clientY-m.top)/m.height*2-1)),_.drag){const S=v.clientX-_.startX;Math.abs(S)>5&&(_.moved=!0),_.moved&&(_.progress=Math.max(0,Math.min(1,_.startP+S/Math.max(120,Math.min(m.width*.42,m.height*.56)))))}h.current()},onPointerUp:v=>{const m=p.current;m.drag&&(m.drag=!1,v.currentTarget.hasPointerCapture(v.pointerId)&&v.currentTarget.releasePointerCapture(v.pointerId),g(m.moved?m.progress>=.5:m.target<.5))},onPointerCancel:()=>{p.current.drag=!1},onPointerEnter:()=>{p.current.tHover=1,h.current()},onPointerLeave:()=>{p.current.tHover=p.current.tPx=p.current.tPy=0,h.current()},children:se.jsx("button",{type:"button",role:"switch","aria-checked":o,"aria-label":o?"Disco On":"Disco Off",className:"disco-a11y-switch",onKeyDown:v=>{(v.key===" "||v.key==="Enter")&&(v.preventDefault(),g(!o))},onClick:v=>{v.detail===0&&g(!o)}})})};function LC(o,e,i){const r=Math.max(28,Math.round(o*.5)),l=Math.max(20,Math.round(e*.5)),c=Math.min(i*.5,r*.5,l*.5),h=Math.min(9,c*.74),d=document.createElement("canvas");d.width=r,d.height=l;const p=d.getContext("2d"),g=p.createImageData(r,l),v=r*.5,m=l*.5,_=Math.max(0,v-c),S=Math.max(0,m-c);for(let E=0;E<l;E++)for(let A=0;A<r;A++){const M=A+.5-v,y=E+.5-m,I=Math.abs(M)-_,U=Math.abs(y)-S,w=Math.max(I,0),V=Math.max(U,0),O=Math.hypot(w,V),z=c-(O+Math.min(Math.max(I,U),0));let G=0,L=0;if(z>0&&z<h){const F=O>.001?w/O*(M<0?-1:1):I>U?M<0?-1:1:0,ft=O>.001?V/O*(y<0?-1:1):I>U?0:y<0?-1:1,K=1-z/h,ut=Math.pow(K,2.2)*(1-.14*K);G=-F*ut,L=-ft*ut}const R=(E*r+A)*4;g.data[R]=Math.max(0,Math.min(255,Math.round(128+G*127))),g.data[R+1]=Math.max(0,Math.min(255,Math.round(128+L*127))),g.data[R+2]=128,g.data[R+3]=255}return p.putImageData(g,0,0),d.toDataURL("image/png")}const Ux=({darkMode:o,radius:e=999,scale:i=22,className:r="",children:l})=>{const c=`lg-${an.useId().replace(/:/g,"")}`,h=an.useRef(null),[d,p]=an.useState(null);return an.useEffect(()=>{const g=h.current;if(!g)return;const v=()=>{const{width:_,height:S}=g.getBoundingClientRect(),E=Math.round(_),A=Math.round(S);E>=40&&A>=28&&p({url:LC(E,A,e),w:E,h:A})};v();const m=new ResizeObserver(v);return m.observe(g),()=>m.disconnect()},[e]),se.jsxs(se.Fragment,{children:[d&&se.jsx("svg",{className:"lg-svg","aria-hidden":"true",width:"0",height:"0",children:se.jsx("defs",{children:se.jsxs("filter",{id:c,x:"0%",y:"0%",width:"100%",height:"100%",colorInterpolationFilters:"sRGB",children:[se.jsx("feImage",{href:d.url,x:"0",y:"0",width:d.w,height:d.h,result:"m",preserveAspectRatio:"none"}),se.jsx("feDisplacementMap",{in:"SourceGraphic",in2:"m",scale:i,xChannelSelector:"R",yChannelSelector:"G",result:"d"}),se.jsx("feGaussianBlur",{in:"d",stdDeviation:"0.5"})]})})}),se.jsxs("div",{ref:h,className:`lg-surface ${o?"is-dark":"is-light"} ${r}`,style:{borderRadius:e>=999?"999px":`${e}px`,...d?{"--lg-filter":`url(#${c})`}:{}},children:[se.jsx("div",{className:"lg-refract","aria-hidden":"true"}),se.jsx("div",{className:"lg-rim","aria-hidden":"true"}),se.jsx("div",{className:"lg-inner",children:l})]})]})};function OC(){const[o,e]=an.useState(!1),[i,r]=an.useState(!0),[l,c]=an.useState(Lc[0].id),[h,d]=an.useState(!1),p=an.useRef(null),g=an.useRef(null),v=an.useRef(!1);return an.useEffect(()=>{if(!h)return;const m=_=>{p.current&&!p.current.contains(_.target)&&d(!1)};return window.addEventListener("pointerdown",m),()=>window.removeEventListener("pointerdown",m)},[h]),se.jsxs("main",{className:`app-root ${o?"mode-on":"mode-off"}`,children:[se.jsx(NC,{checked:o,onChange:e,soundEnabled:i,trackId:l}),se.jsxs("div",{ref:p,className:"dock-anchor",onPointerDown:m=>{g.current=m.clientY,v.current=!1},onPointerMove:m=>{if(g.current===null)return;const _=g.current-m.clientY;_>16&&!h?(v.current=!0,d(!0),g.current=null):_<-16&&h&&(v.current=!0,d(!1),g.current=null)},onPointerUp:()=>{g.current=null},onPointerCancel:()=>{g.current=null},children:[se.jsx("div",{className:`track-drawer ${h?"is-open":""}`,children:se.jsxs(Ux,{darkMode:o,radius:24,scale:20,className:"track-drawer-box",children:[se.jsx("div",{className:"drawer-handle","aria-hidden":"true"}),se.jsx("div",{className:"track-list",role:"listbox","aria-label":"AI Tracks",children:Lc.map(m=>{const _=m.id===l;return se.jsxs("button",{type:"button",role:"option","aria-selected":_,className:`track-item ${_?"is-selected":""} ${_&&o&&i?"is-playing":""}`,style:{"--accent":m.accent},onClick:()=>{c(m.id),r(!0),o||e(!0)},children:[se.jsxs("span",{className:"track-eq","aria-hidden":"true",children:[se.jsx("span",{className:"eq b1"}),se.jsx("span",{className:"eq b2"}),se.jsx("span",{className:"eq b3"})]}),se.jsx("span",{className:"track-title",children:m.title}),se.jsx("span",{className:"track-bpm",children:m.bpm})]},m.id)})})]})}),se.jsx(Ux,{darkMode:o,radius:999,scale:22,className:"dock-pill",children:se.jsxs("div",{className:"dock-row",children:[se.jsx("button",{type:"button",className:`icon-btn ${i?"":"is-muted"} ${o&&i?"is-playing":""}`,"aria-pressed":i,"aria-label":i?"Mute":"Unmute",onClick:()=>!v.current&&r(m=>!m),children:se.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.85",strokeLinecap:"round",strokeLinejoin:"round",children:[se.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5",fill:"currentColor",fillOpacity:i?"0.18":"0"}),i?se.jsxs(se.Fragment,{children:[se.jsx("path",{className:"w1",d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),se.jsx("path",{className:"w2",d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]}):se.jsxs(se.Fragment,{children:[se.jsx("line",{x1:"22",y1:"9",x2:"16",y2:"15"}),se.jsx("line",{x1:"16",y1:"9",x2:"22",y2:"15"})]})]})}),se.jsx("span",{className:"dock-sep","aria-hidden":"true"}),se.jsx("button",{type:"button",className:`icon-btn ${h?"is-active":""}`,"aria-expanded":h,"aria-label":"Tracks",onClick:()=>!v.current&&d(m=>!m),children:se.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.85",strokeLinecap:"round",strokeLinejoin:"round",children:[se.jsx("path",{d:"M9 18V5l12-2v13"}),se.jsx("circle",{cx:"6",cy:"18",r:"3",fill:"currentColor",fillOpacity:"0.18"}),se.jsx("circle",{cx:"18",cy:"16",r:"3",fill:"currentColor",fillOpacity:"0.18"})]})})]})})]})]})}vE.createRoot(document.getElementById("root")).render(se.jsx(an.StrictMode,{children:se.jsx(OC,{})}));
