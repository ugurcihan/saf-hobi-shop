"use strict";(()=>{var RT=Object.create;var Zv=Object.defineProperty;var CT=Object.getOwnPropertyDescriptor;var NT=Object.getOwnPropertyNames;var DT=Object.getPrototypeOf,LT=Object.prototype.hasOwnProperty;var ss=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var UT=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of NT(t))!LT.call(e,s)&&s!==n&&Zv(e,s,{get:()=>t[s],enumerable:!(i=CT(t,s))||i.enumerable});return e};var Wr=(e,t,n)=>(n=e!=null?RT(DT(e)):{},UT(t||!e||!e.__esModule?Zv(n,"default",{value:e,enumerable:!0}):n,e));var s_=ss(Be=>{"use strict";function vp(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<Mu(s,t))e[i]=t,e[n]=s,n=i;else break t}}function as(e){return e.length===0?null:e[0]}function Tu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>Mu(o,n))l<s&&0>Mu(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>Mu(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function Mu(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Be.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Jv=performance,Be.unstable_now=function(){return Jv.now()}):(pp=Date,Kv=pp.now(),Be.unstable_now=function(){return pp.now()-Kv});var Jv,pp,Kv,Ds=[],la=[],OT=1,Mi=null,wn=3,_p=!1,bl=!1,Tl=!1,yp=!1,$v=typeof setTimeout=="function"?setTimeout:null,t_=typeof clearTimeout=="function"?clearTimeout:null,Qv=typeof setImmediate<"u"?setImmediate:null;function bu(e){for(var t=as(la);t!==null;){if(t.callback===null)Tu(la);else if(t.startTime<=e)Tu(la),t.sortIndex=t.expirationTime,vp(Ds,t);else break;t=as(la)}}function xp(e){if(Tl=!1,bu(e),!bl)if(as(Ds)!==null)bl=!0,Yr||(Yr=!0,qr());else{var t=as(la);t!==null&&Sp(xp,t.startTime-e)}}var Yr=!1,El=-1,e_=5,n_=-1;function i_(){return yp?!0:!(Be.unstable_now()-n_<e_)}function mp(){if(yp=!1,Yr){var e=Be.unstable_now();n_=e;var t=!0;try{t:{bl=!1,Tl&&(Tl=!1,t_(El),El=-1),_p=!0;var n=wn;try{e:{for(bu(e),Mi=as(Ds);Mi!==null&&!(Mi.expirationTime>e&&i_());){var i=Mi.callback;if(typeof i=="function"){Mi.callback=null,wn=Mi.priorityLevel;var s=i(Mi.expirationTime<=e);if(e=Be.unstable_now(),typeof s=="function"){Mi.callback=s,bu(e),t=!0;break e}Mi===as(Ds)&&Tu(Ds),bu(e)}else Tu(Ds);Mi=as(Ds)}if(Mi!==null)t=!0;else{var a=as(la);a!==null&&Sp(xp,a.startTime-e),t=!1}}break t}finally{Mi=null,wn=n,_p=!1}t=void 0}}finally{t?qr():Yr=!1}}}var qr;typeof Qv=="function"?qr=function(){Qv(mp)}:typeof MessageChannel<"u"?(gp=new MessageChannel,jv=gp.port2,gp.port1.onmessage=mp,qr=function(){jv.postMessage(null)}):qr=function(){$v(mp,0)};var gp,jv;function Sp(e,t){El=$v(function(){e(Be.unstable_now())},t)}Be.unstable_IdlePriority=5;Be.unstable_ImmediatePriority=1;Be.unstable_LowPriority=4;Be.unstable_NormalPriority=3;Be.unstable_Profiling=null;Be.unstable_UserBlockingPriority=2;Be.unstable_cancelCallback=function(e){e.callback=null};Be.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):e_=0<e?Math.floor(1e3/e):5};Be.unstable_getCurrentPriorityLevel=function(){return wn};Be.unstable_next=function(e){switch(wn){case 1:case 2:case 3:var t=3;break;default:t=wn}var n=wn;wn=t;try{return e()}finally{wn=n}};Be.unstable_requestPaint=function(){yp=!0};Be.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=wn;wn=e;try{return t()}finally{wn=n}};Be.unstable_scheduleCallback=function(e,t,n){var i=Be.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:OT++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,vp(la,e),as(Ds)===null&&e===as(la)&&(Tl?(t_(El),El=-1):Tl=!0,Sp(xp,n-i))):(e.sortIndex=s,vp(Ds,e),bl||_p||(bl=!0,Yr||(Yr=!0,qr()))),e};Be.unstable_shouldYield=i_;Be.unstable_wrapCallback=function(e){var t=wn;return function(){var n=wn;wn=t;try{return e.apply(this,arguments)}finally{wn=n}}}});var r_=ss((TL,a_)=>{"use strict";a_.exports=s_()});var y_=ss(Zt=>{"use strict";var Tp=Symbol.for("react.transitional.element"),IT=Symbol.for("react.portal"),PT=Symbol.for("react.fragment"),BT=Symbol.for("react.strict_mode"),zT=Symbol.for("react.profiler"),FT=Symbol.for("react.consumer"),HT=Symbol.for("react.context"),GT=Symbol.for("react.forward_ref"),VT=Symbol.for("react.suspense"),kT=Symbol.for("react.memo"),f_=Symbol.for("react.lazy"),XT=Symbol.for("react.activity"),WT=Symbol.for("react.view_transition"),o_=Symbol.iterator;function qT(e){return e===null||typeof e!="object"?null:(e=o_&&e[o_]||e["@@iterator"],typeof e=="function"?e:null)}var h_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},d_=Object.assign,p_={};function Jr(e,t,n){this.props=e,this.context=t,this.refs=p_,this.updater=n||h_}Jr.prototype.isReactComponent={};Jr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Jr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function m_(){}m_.prototype=Jr.prototype;function Ep(e,t,n){this.props=e,this.context=t,this.refs=p_,this.updater=n||h_}var Ap=Ep.prototype=new m_;Ap.constructor=Ep;d_(Ap,Jr.prototype);Ap.isPureReactComponent=!0;var l_=Array.isArray;function bp(){}var Le={H:null,A:null,T:null,S:null},g_=Object.prototype.hasOwnProperty;function wp(e,t,n){var i=n.ref;return{$$typeof:Tp,type:e,key:t,ref:i!==void 0?i:null,props:n}}function YT(e,t){return wp(e.type,t,e.props)}function Rp(e){return typeof e=="object"&&e!==null&&e.$$typeof===Tp}function ZT(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var c_=/\/+/g;function Mp(e,t){return typeof e=="object"&&e!==null&&e.key!=null?ZT(""+e.key):t.toString(36)}function JT(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(bp,bp):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Zr(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Tp:case IT:r=!0;break;case f_:return r=e._init,Zr(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+Mp(e,0):i,l_(s)?(n="",r!=null&&(n=r.replace(c_,"$&/")+"/"),Zr(s,t,n,"",function(c){return c})):s!=null&&(Rp(s)&&(s=YT(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(c_,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(l_(e))for(var l=0;l<e.length;l++)i=e[l],a=o+Mp(i,l),r+=Zr(i,t,n,a,s);else if(l=qT(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+Mp(i,l++),r+=Zr(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return Zr(JT(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function Eu(e,t,n){if(e==null)return e;var i=[],s=0;return Zr(e,i,"","",function(a){return t.call(n,a,s++)}),i}function KT(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var u_=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function v_(e){var t=Le.T,n={};n.types=t!==null?t.types:null,Le.T=n;try{var i=e(),s=Le.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(bp,u_)}catch(a){u_(a)}finally{t!==null&&n.types!==null&&(t.types=n.types),Le.T=t}}function __(e){var t=Le.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else v_(__.bind(null,e))}var QT={map:Eu,forEach:function(e,t,n){Eu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Eu(e,function(){t++}),t},toArray:function(e){return Eu(e,function(t){return t})||[]},only:function(e){if(!Rp(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Zt.Activity=XT;Zt.Children=QT;Zt.Component=Jr;Zt.Fragment=PT;Zt.Profiler=zT;Zt.PureComponent=Ep;Zt.StrictMode=BT;Zt.Suspense=VT;Zt.ViewTransition=WT;Zt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Le;Zt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Le.H.useMemoCache(e)}};Zt.addTransitionType=__;Zt.cache=function(e){return function(){return e.apply(null,arguments)}};Zt.cacheSignal=function(){return null};Zt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=d_({},e.props),s=e.key;if(t!=null)for(a in t.key!==void 0&&(s=""+t.key),t)!g_.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(i[a]=t[a]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var r=Array(a),o=0;o<a;o++)r[o]=arguments[o+2];i.children=r}return wp(e.type,s,i)};Zt.createContext=function(e){return e={$$typeof:HT,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:FT,_context:e},e};Zt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)g_.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return wp(e,a,s)};Zt.createRef=function(){return{current:null}};Zt.forwardRef=function(e){return{$$typeof:GT,render:e}};Zt.isValidElement=Rp;Zt.lazy=function(e){return{$$typeof:f_,_payload:{_status:-1,_result:e},_init:KT}};Zt.memo=function(e,t){return{$$typeof:kT,type:e,compare:t===void 0?null:t}};Zt.startTransition=v_;Zt.unstable_useCacheRefresh=function(){return Le.H.useCacheRefresh()};Zt.use=function(e){return Le.H.use(e)};Zt.useActionState=function(e,t,n){return Le.H.useActionState(e,t,n)};Zt.useCallback=function(e,t){return Le.H.useCallback(e,t)};Zt.useContext=function(e){return Le.H.useContext(e)};Zt.useDebugValue=function(){};Zt.useDeferredValue=function(e,t){return Le.H.useDeferredValue(e,t)};Zt.useEffect=function(e,t){return Le.H.useEffect(e,t)};Zt.useEffectEvent=function(e){return Le.H.useEffectEvent(e)};Zt.useId=function(){return Le.H.useId()};Zt.useImperativeHandle=function(e,t,n){return Le.H.useImperativeHandle(e,t,n)};Zt.useInsertionEffect=function(e,t){return Le.H.useInsertionEffect(e,t)};Zt.useLayoutEffect=function(e,t){return Le.H.useLayoutEffect(e,t)};Zt.useMemo=function(e,t){return Le.H.useMemo(e,t)};Zt.useOptimistic=function(e,t){return Le.H.useOptimistic(e,t)};Zt.useReducer=function(e,t,n){return Le.H.useReducer(e,t,n)};Zt.useRef=function(e){return Le.H.useRef(e)};Zt.useState=function(e){return Le.H.useState(e)};Zt.useSyncExternalStore=function(e,t,n){return Le.H.useSyncExternalStore(e,t,n)};Zt.useTransition=function(){return Le.H.useTransition()};Zt.version="19.3.1"});var Au=ss((AL,x_)=>{"use strict";x_.exports=y_()});var b_=ss(Rn=>{"use strict";var jT=Au();function M_(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ca(){}var In={d:{f:ca,r:function(){throw Error(M_(522))},D:ca,C:ca,L:ca,m:ca,X:ca,S:ca,M:ca},p:0,findDOMNode:null},$T=Symbol.for("react.portal"),tE=Symbol.for("react.recoverable"),S_=Symbol.for("react.optimistic_key");function eE(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:$T,key:i==null?null:i===S_?S_:""+i,children:e,containerInfo:t,implementation:n}}var Al=jT.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function wu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=In;Rn.browser=function(e){return{$$typeof:tE,_reason:e}};Rn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(M_(299));return eE(e,t,null,n)};Rn.flushSync=function(e){var t=Al.T,n=In.p;try{if(Al.T=null,In.p=2,e)return e()}finally{Al.T=t,In.p=n,In.d.f()}};Rn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,In.d.C(e,t))};Rn.prefetchDNS=function(e){typeof e=="string"&&In.d.D(e)};Rn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=wu(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?In.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&In.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Rn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=wu(t.as,t.crossOrigin);In.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&In.d.M(e)};Rn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=wu(n,t.crossOrigin);In.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Rn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=wu(t.as,t.crossOrigin);In.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else In.d.m(e)};Rn.requestFormReset=function(e){In.d.r(e)};Rn.unstable_batchedUpdates=function(e,t){return e(t)};Rn.useFormState=function(e,t,n){return Al.H.useFormState(e,t,n)};Rn.useFormStatus=function(){return Al.H.useHostTransitionStatus()};Rn.version="19.3.1"});var A_=ss((RL,E_)=>{"use strict";function T_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(T_)}catch(e){console.error(e)}}T_(),E_.exports=b_()});var hb=ss(ch=>{"use strict";var nn=r_(),fx=Au(),nE=A_();function at(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function hx(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function dc(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function dx(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function px(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function w_(e){if(dc(e)!==e)throw Error(at(188))}function iE(e){var t=e.alternate;if(!t){if(t=dc(e),t===null)throw Error(at(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return w_(s),e;if(a===i)return w_(s),t;a=a.sibling}throw Error(at(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(at(189))}}if(n.alternate!==i)throw Error(at(190))}if(n.tag!==3)throw Error(at(188));return n.stateNode.current===n?e:t}function mx(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=mx(e),t!==null)return t;e=e.sibling}return null}function Kn(e,t,n,i,s,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,s,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Kn(e.child,t,n,i,s,a))return!0;e=e.sibling}return!1}function xr(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function R_(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function gx(e){var t=[null,null],n=xr(e);return n===null||vx(t,e,n.child,{foundSelf:!1}),t}function vx(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&vx(e,t,n.child,i))return!0;n=n.sibling}return!1}function en(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(at(559))}}var no=null,rm=null;function sE(e,t,n){return e===n?!0:e===t?(no=e,!0):!1}function aE(e,t,n){return e===n?(rm=e,!1):e===t?(rm!==null&&(no=e),!0):!1}function C_(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function om(e,t,n){for(var i=0,s=e;s;s=n(s))i++;s=0;for(var a=t;a;a=n(a))s++;for(;0<i-s;)e=n(e),i--;for(;0<s-i;)t=n(t),s--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Ce=Object.assign,rE=Symbol.for("react.element"),Ru=Symbol.for("react.transitional.element"),Ul=Symbol.for("react.portal"),io=Symbol.for("react.fragment"),_x=Symbol.for("react.strict_mode"),lm=Symbol.for("react.profiler"),yx=Symbol.for("react.consumer"),fs=Symbol.for("react.context"),vg=Symbol.for("react.forward_ref"),cm=Symbol.for("react.suspense"),um=Symbol.for("react.suspense_list"),_g=Symbol.for("react.memo"),da=Symbol.for("react.lazy"),fm=Symbol.for("react.activity"),oE=Symbol.for("react.legacy_hidden"),lE=Symbol.for("react.memo_cache_sentinel"),hm=Symbol.for("react.view_transition"),cE=Symbol.for("react.recoverable"),N_=Symbol.iterator;function wl(e){return e===null||typeof e!="object"?null:(e=N_&&e[N_]||e["@@iterator"],typeof e=="function"?e:null)}var uE=Symbol.for("react.client.reference");function dm(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===uE?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case io:return"Fragment";case lm:return"Profiler";case _x:return"StrictMode";case cm:return"Suspense";case um:return"SuspenseList";case fm:return"Activity";case hm:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Ul:return"Portal";case fs:return e.displayName||"Context";case yx:return(e._context.displayName||"Context")+".Consumer";case vg:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case _g:return t=e.displayName||null,t!==null?t:dm(e.type)||"Memo";case da:t=e._payload,e=e._init;try{return dm(e(t))}catch{}}return null}var Ol=Array.isArray,Xt=fx.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,_e=nE.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,or={pending:!1,data:null,method:null,action:null},pm=[],so=-1;function _s(e){return{current:e}}function yn(e){0>so||(e.current=pm[so],pm[so]=null,so--)}function Ie(e,t){so++,pm[so]=e.current,e.current=t}var ms=_s(null),Ql=_s(null),Ma=_s(null),mf=_s(null);function gf(e,t){switch(Ie(Ma,t),Ie(Ql,e),Ie(ms,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Xy(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Xy(t),e=GM(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}yn(ms),Ie(ms,e)}function Eo(){yn(ms),yn(Ql),yn(Ma)}function mm(e){var t=e.memoizedState;t!==null&&(Io._currentValue=t.memoizedState,Ie(mf,e)),t=ms.current;var n=GM(t,e.type);t!==n&&(Ie(Ql,e),Ie(ms,n))}function vf(e){Ql.current===e&&(yn(ms),yn(Ql)),mf.current===e&&(yn(mf),Io._currentValue=or)}var Cp,D_;function fa(e){if(Cp===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Cp=t&&t[1]||"",D_=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Cp+e+D_}var Np=!1;function Dp(e,t){if(!e||Np)return"";Np=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(v){var f=v}Reflect.construct(e,[],p)}else{try{p.call()}catch(v){f=v}p=!1;try{var d=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(d!==void 0?Object.defineProperty(e.prototype,"props",d):delete e.prototype.props)}}}else{try{throw Error()}catch(v){f=v}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(v){if(v&&f&&typeof v.stack=="string")return[v.stack,f.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var u=`
`+l[i].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=i&&0<=s);break}}}finally{Np=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?fa(n):""}function fE(e,t){switch(e.tag){case 26:case 27:case 5:return fa(e.type);case 16:return fa("Lazy");case 13:return e.child!==t&&t!==null?fa("Suspense Fallback"):fa("Suspense");case 19:return fa("SuspenseList");case 0:case 15:return Dp(e.type,!1);case 11:return Dp(e.type.render,!1);case 1:return Dp(e.type,!0);case 31:return fa("Activity");case 30:return fa("ViewTransition");default:return""}}function L_(e){try{var t="",n=null;do t+=fE(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var gm=Object.prototype.hasOwnProperty,yg=nn.unstable_scheduleCallback,Lp=nn.unstable_cancelCallback,hE=nn.unstable_shouldYield,dE=nn.unstable_requestPaint,ri=nn.unstable_now,pE=nn.unstable_getCurrentPriorityLevel,xx=nn.unstable_ImmediatePriority,Sx=nn.unstable_UserBlockingPriority,_f=nn.unstable_NormalPriority,mE=nn.unstable_LowPriority,Mx=nn.unstable_IdlePriority,gE=nn.log,vE=nn.unstable_setDisableYieldValue,pc=null,oi=null;function ga(e){if(typeof gE=="function"&&vE(e),oi&&typeof oi.setStrictMode=="function")try{oi.setStrictMode(pc,e)}catch{}}var li=Math.clz32?Math.clz32:xE,_E=Math.log,yE=Math.LN2;function xE(e){return e>>>=0,e===0?32:31-(_E(e)/yE|0)|0}var Cu=256,Nu=262144,Du=4194304;function nr(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Xf(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=nr(i):(r&=o,r!==0?s=nr(r):n||(n=o&~e,n!==0&&(s=nr(n))))):(o=i&~a,o!==0?s=nr(o):r!==0?s=nr(r):n||(n=i&~e,n!==0&&(s=nr(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function mc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function bx(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-li(n),s=1<<i;t|=e[i],n&=~s}return t}function SE(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Tx(){var e=Du;return Du<<=1,(Du&62914560)===0&&(Du=4194304),e}function Up(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function gc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ME(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var u=31-li(n),p=1<<u;o[u]=0,l[u]=-1;var f=c[u];if(f!==null)for(c[u]=null,u=0;u<f.length;u++){var d=f[u];d!==null&&(d.lane&=-536870913)}n&=~p}i!==0&&Ex(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function Ex(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-li(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function Ax(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-li(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function wx(e,t){var n=t&-t;return n=(n&42)!==0?1:xg(n),(n&(e.suspendedLanes|t))!==0?0:n}function xg(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Sg(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Rx(){var e=_e.p;return e!==0?e:(e=window.event,e===void 0?32:cb(e.type))}function U_(e,t){var n=_e.p;try{return _e.p=e,t()}finally{_e.p=n}}var Xs=Math.random().toString(36).slice(2),vn="__reactFiber$"+Xs,Qn="__reactProps$"+Xs,zo="__reactContainer$"+Xs,O_="__reactEvents$"+Xs,bE="__reactListeners$"+Xs,TE="__reactHandles$"+Xs,I_="__reactResources$"+Xs,vc="__reactMarker$"+Xs,yf="__reactLoad$"+Xs;function Wf(e){delete e[vn],delete e[Qn],delete e[bE],delete e[TE]}function ar(e){var t;if(t=e[vn])return t;for(var n=e.parentNode;n;){if(t=n[zo]||n[vn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=jy(e);e!==null;){if(n=e[vn])return n;e=jy(e)}return t}e=n,n=e.parentNode}return null}function Fo(e){if(e=e[vn]||e[zo]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Il(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(at(33))}function mo(e){var t=e[I_];return t||(t=e[I_]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function fn(e){e[vc]=!0}function Cx(e){e[yf]=void 0}var Nx=new Set,Dx={};function Sr(e,t){Ao(e,t),Ao(e+"Capture",t)}function Ao(e,t){for(Dx[e]=t,e=0;e<t.length;e++)Nx.add(t[e])}var EE=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),P_={},B_={};function AE(e){return gm.call(B_,e)?!0:gm.call(P_,e)?!1:EE.test(e)?B_[e]=!0:(P_[e]=!0,!1)}var me=!1;function z_(){var e=me;return me=!1,e}function Ju(e,t,n){if(AE(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Lu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Ls(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function ni(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Lx(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function wE(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,a=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function vm(e){if(!e._valueTracker){var t=Lx(e)?"checked":"value";e._valueTracker=wE(e,t,""+e[t])}}function Ux(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=Lx(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var RE=/[\n"\\]/g;function wi(e){return e.replace(RE,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function _m(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ni(t)):e.value!==""+ni(t)&&(e.value=""+ni(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?Op(e,ni(e.value)):Op(e,ni(t)):n!=null?Op(e,ni(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+ni(o):e.removeAttribute("name")}function Ox(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){vm(e);return}n=n!=null?""+ni(n):"",t=t!=null?""+ni(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),vm(e)}function Op(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function go(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+ni(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function Ix(e,t,n){if(t!=null&&(t=""+ni(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ni(n):""}function Px(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(at(92));if(Ol(i)){if(1<i.length)throw Error(at(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=ni(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),vm(e)}function wo(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var CE=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function F_(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||CE.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Bx(e,t,n){if(t!=null&&typeof t!="object")throw Error(at(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",me=!0);for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&(F_(e,s,i),me=!0)}else for(var a in t)t.hasOwnProperty(a)&&F_(e,a,t[a])}function Mg(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var NE=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),DE=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ku(e){return DE.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function hs(){}var ym=null;function bg(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ao=null,vo=null;function H_(e){var t=Fo(e);if(t&&(e=t.stateNode)){var n=e[Qn]||null;t:switch(e=t.stateNode,t.type){case"input":if(_m(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+wi(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[Qn]||null;if(!s)throw Error(at(90));_m(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&Ux(i)}break t;case"textarea":Ix(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&go(e,!!n.multiple,t,!1)}}}var Ip=!1;function zx(e,t,n){if(Ip)return e(t,n);Ip=!0;try{var i=e(t);return i}finally{if(Ip=!1,(ao!==null||vo!==null)&&(ah(),ao&&(t=ao,e=vo,vo=ao=null,H_(t),e)))for(t=0;t<e.length;t++)H_(e[t])}}function jl(e,t){var n=e.stateNode;if(n===null)return null;var i=n[Qn]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(at(231,t,typeof n));return n}var zs=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),xm=!1;if(zs)try{Kr={},Object.defineProperty(Kr,"passive",{get:function(){xm=!0}}),window.addEventListener("test",Kr,Kr),window.removeEventListener("test",Kr,Kr)}catch{xm=!1}var Kr,va=null,Tg=null,Qu=null;function Fx(){if(Qu)return Qu;var e,t=Tg,n=t.length,i,s="value"in va?va.value:va.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return Qu=s.slice(e,1<i?1-i:void 0)}function ju(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Uu(){return!0}function G_(){return!1}function Fn(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Uu:G_,this.isPropagationStopped=G_,this}return Ce(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Uu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Uu)},persist:function(){},isPersistent:Uu}),t}var Ba={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qf=Fn(Ba),_c=Ce({},Ba,{view:0,detail:0}),LE=Fn(_c),Pp,Bp,Rl,Yf=Ce({},_c,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Eg,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Rl&&(Rl&&e.type==="mousemove"?(Pp=e.screenX-Rl.screenX,Bp=e.screenY-Rl.screenY):Bp=Pp=0,Rl=e),Pp)},movementY:function(e){return"movementY"in e?e.movementY:Bp}}),V_=Fn(Yf),UE=Ce({},Yf,{dataTransfer:0}),OE=Fn(UE),IE=Ce({},_c,{relatedTarget:0}),zp=Fn(IE),PE=Ce({},Ba,{animationName:0,elapsedTime:0,pseudoElement:0}),BE=Fn(PE),zE=Ce({},Ba,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),FE=Fn(zE),HE=Ce({},Ba,{data:0}),k_=Fn(HE),GE={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},VE={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},kE={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function XE(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=kE[e])?!!t[e]:!1}function Eg(){return XE}var WE=Ce({},_c,{key:function(e){if(e.key){var t=GE[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ju(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?VE[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Eg,charCode:function(e){return e.type==="keypress"?ju(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ju(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),qE=Fn(WE),YE=Ce({},Yf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),X_=Fn(YE),ZE=Ce({},Ba,{submitter:0}),JE=Fn(ZE),KE=Ce({},_c,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Eg}),QE=Fn(KE),jE=Ce({},Ba,{propertyName:0,elapsedTime:0,pseudoElement:0}),$E=Fn(jE),tA=Ce({},Yf,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),eA=Fn(tA),nA=Ce({},Ba,{newState:0,oldState:0,source:0}),iA=Fn(nA),sA=[9,13,27,32],Ag=zs&&"CompositionEvent"in window,zl=null;zs&&"documentMode"in document&&(zl=document.documentMode);var aA=zs&&"TextEvent"in window&&!zl,Hx=zs&&(!Ag||zl&&8<zl&&11>=zl),W_=" ",q_=!1;function Gx(e,t){switch(e){case"keyup":return sA.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Vx(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ro=!1;function rA(e,t){switch(e){case"compositionend":return Vx(t);case"keypress":return t.which!==32?null:(q_=!0,W_);case"textInput":return e=t.data,e===W_&&q_?null:e;default:return null}}function oA(e,t){if(ro)return e==="compositionend"||!Ag&&Gx(e,t)?(e=Fx(),Qu=Tg=va=null,ro=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Hx&&t.locale!=="ko"?null:t.data;default:return null}}var lA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Y_(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!lA[e.type]:t==="textarea"}function kx(e,t,n,i){ao?vo?vo.push(i):vo=[i]:ao=i,t=Gf(t,"onChange"),0<t.length&&(n=new qf("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Fl=null,$l=null;function cA(e){zM(e,0)}function Zf(e){var t=Il(e);if(Ux(t))return e}function Z_(e,t){if(e==="change")return t}var Xx=!1;zs&&(zs?(Iu="oninput"in document,Iu||(Fp=document.createElement("div"),Fp.setAttribute("oninput","return;"),Iu=typeof Fp.oninput=="function"),Ou=Iu):Ou=!1,Xx=Ou&&(!document.documentMode||9<document.documentMode));var Ou,Iu,Fp;function J_(){Fl&&(Fl.detachEvent("onpropertychange",Wx),$l=Fl=null)}function Wx(e){if(e.propertyName==="value"&&Zf($l)){var t=[];kx(t,$l,e,bg(e)),zx(cA,t)}}function uA(e,t,n){e==="focusin"?(J_(),Fl=t,$l=n,Fl.attachEvent("onpropertychange",Wx)):e==="focusout"&&J_()}function fA(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Zf($l)}function hA(e,t){if(e==="click")return Zf(t)}function dA(e,t){if(e==="input"||e==="change")return Zf(t)}function pA(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ui=typeof Object.is=="function"?Object.is:pA;function tc(e,t){if(ui(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!gm.call(t,s)||!ui(e[s],t[s]))return!1}return!0}function Sm(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function K_(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Q_(e,t){var n=K_(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=K_(n)}}function qx(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?qx(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Yx(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Sm(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Sm(e.document)}return t}function wg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var mA=zs&&"documentMode"in document&&11>=document.documentMode,oo=null,Mm=null,Hl=null,bm=!1;function j_(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;bm||oo==null||oo!==Sm(i)||(i=oo,"selectionStart"in i&&wg(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Hl&&tc(Hl,i)||(Hl=i,i=Gf(Mm,"onSelect"),0<i.length&&(t=new qf("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=oo)))}function tr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var lo={animationend:tr("Animation","AnimationEnd"),animationiteration:tr("Animation","AnimationIteration"),animationstart:tr("Animation","AnimationStart"),transitionrun:tr("Transition","TransitionRun"),transitionstart:tr("Transition","TransitionStart"),transitioncancel:tr("Transition","TransitionCancel"),transitionend:tr("Transition","TransitionEnd")},Hp={},Zx={};zs&&(Zx=document.createElement("div").style,"AnimationEvent"in window||(delete lo.animationend.animation,delete lo.animationiteration.animation,delete lo.animationstart.animation),"TransitionEvent"in window||delete lo.transitionend.transition);function Mr(e){if(Hp[e])return Hp[e];if(!lo[e])return e;var t=lo[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Zx)return Hp[e]=t[n];return e}var Jx=Mr("animationend"),Kx=Mr("animationiteration"),Qx=Mr("animationstart"),gA=Mr("transitionrun"),vA=Mr("transitionstart"),_A=Mr("transitioncancel"),jx=Mr("transitionend"),$x=new Map,Tm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Tm.push("scrollEnd");function Wi(e,t){$x.set(e,t),Sr(t,[e])}var yA=0;function Fs(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Xi.identifierPrefix;var n=yA++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function $_(e){if(e==null||typeof e=="string")return e;var t=null,n=To;if(n!==null)for(var i=0;i<n.length;i++){var s=e[n[i]];if(s!=null){if(s==="none")return"none";t=t==null?s:t+(" "+s)}}return t??e.default}function Ws(e,t){return e=$_(e),t=$_(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var xf=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ti=[],co=0,Rg=0;function Jf(){for(var e=co,t=Rg=co=0;t<e;){var n=Ti[t];Ti[t++]=null;var i=Ti[t];Ti[t++]=null;var s=Ti[t];Ti[t++]=null;var a=Ti[t];if(Ti[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&tS(n,s,a)}}function Kf(e,t,n,i){Ti[co++]=e,Ti[co++]=t,Ti[co++]=n,Ti[co++]=i,Rg|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Cg(e,t,n,i){return Kf(e,t,n,i),Sf(e)}function br(e,t){return Kf(e,null,null,t),Sf(e)}function tS(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-li(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function Sf(e){if(50<Kl)throw Kl=0,cf=null,Error(at(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var uo={};function xA(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(e,t,n,i){return new xA(e,t,n,i)}function Ng(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ps(e,t){var n=e.alternate;return n===null?(n=Zn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function eS(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function $u(e,t,n,i,s,a){var r=0;if(i=e,typeof i=="function")Ng(i)&&(r=1);else if(typeof i=="string")r=qw(e,n,ms.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case fm:return e=Zn(31,n,t,s),e.elementType=fm,e.lanes=a,e;case io:return lr(n.children,s,a,t);case _x:r=8,s|=24;break;case lm:return e=Zn(12,n,t,s|2),e.elementType=lm,e.lanes=a,e;case cm:return e=Zn(13,n,t,s),e.elementType=cm,e.lanes=a,e;case um:return e=Zn(19,n,t,s),e.elementType=um,e.lanes=a,e;case oE:case hm:return e=s|32,e=Zn(30,n,t,e),e.elementType=hm,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case fs:r=10;break t;case yx:r=9;break t;case vg:r=11;break t;case _g:r=14;break t;case da:r=16,i=null;break t}r=29,n=Error(at(130,e===null?"null":typeof e,"")),i=null}return t=Zn(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function lr(e,t,n,i){return e=Zn(7,e,i,t),e.lanes=n,e}function Gp(e,t,n){return e=Zn(6,e,null,t),e.lanes=n,e}function nS(e){var t=Zn(18,null,null,0);return t.stateNode=e,t}function Vp(e,t,n){return t=Zn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var ty=new WeakMap;function Ri(e,t){if(typeof e=="object"&&e!==null){var n=ty.get(e);return n!==void 0?n:(t={value:e,source:t,stack:L_(t)},ty.set(e,t),t)}return{value:e,source:t,stack:L_(t)}}var fo=[],ho=0,Mf=null,ec=0,Ei=[],Ai=0,La=null,ds=1,ps="";function Os(e,t){fo[ho++]=ec,fo[ho++]=Mf,Mf=e,ec=t}function iS(e,t,n){Ei[Ai++]=ds,Ei[Ai++]=ps,Ei[Ai++]=La,La=e;var i=ds;e=ps;var s=32-li(i)-1;i&=~(1<<s),n+=1;var a=32-li(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,ds=1<<32-li(t)+s|n<<s|i,ps=a+e}else ds=1<<a|n<<s|i,ps=e}function Qf(e){e.return!==null&&(Os(e,1),iS(e,1,0))}function Dg(e){for(;e===Mf;)Mf=fo[--ho],fo[ho]=null,ec=fo[--ho],fo[ho]=null;for(;e===La;)La=Ei[--Ai],Ei[Ai]=null,ps=Ei[--Ai],Ei[Ai]=null,ds=Ei[--Ai],Ei[Ai]=null}function sS(e,t){Ei[Ai++]=ds,Ei[Ai++]=ps,Ei[Ai++]=La,ds=t.id,ps=t.overflow,La=e}var hn=null,Oe=null,ie=!1,ba=null,Ci=!1,Em=Error(at(519));function Ua(e){var t=Error(at(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw nc(Ri(t,e)),Em}function ey(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[vn]=e,t[Qn]=i,n){case"dialog":re("cancel",t),re("close",t);break;case"iframe":case"object":case"embed":re("load",t);break;case"video":case"audio":for(n=0;n<rc.length;n++)re(rc[n],t);break;case"source":re("error",t);break;case"img":case"image":case"link":re("error",t),re("load",t);break;case"details":re("toggle",t);break;case"input":re("invalid",t),Ox(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":re("invalid",t);break;case"textarea":re("invalid",t),Px(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||HM(t.textContent,n)?(i.popover!=null&&(re("beforetoggle",t),re("toggle",t)),i.onScroll!=null&&re("scroll",t),i.onScrollEnd!=null&&re("scrollend",t),i.onClick!=null&&(t.onclick=hs),t=!0):t=!1,t||Ua(e,!0)}function bf(e){for(hn=e.return;hn;)switch(hn.tag){case 5:case 31:case 13:Ci=!1;return;case 27:case 3:Ci=!0;return;default:hn=hn.return}}function Qr(e){if(e!==hn)return!1;if(!ie)return bf(e),ie=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||cg(e.type,e.memoizedProps)),n=!n),n&&Oe&&Ua(e),bf(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(at(317));Oe=Qy(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(at(317));Oe=Qy(e)}else t===27?(t=Oe,za(e.type)?(e=dg,dg=null,Oe=e):Oe=t):Oe=hn?Ni(e.stateNode.nextSibling):null;return!0}function hr(){Oe=hn=null,ie=!1}function kp(){var e=ba;return e!==null&&(qn===null?qn=e:qn.push.apply(qn,e),ba=null),e}function nc(e){ba===null?ba=[e]:ba.push(e)}var Am=_s(null),Tr=null,Is=null;function _a(e,t,n){Ie(Am,t._currentValue),t._currentValue=n}function Bs(e){e._currentValue=Am.current,yn(Am)}function tf(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function wm(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),tf(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(at(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),tf(r,n,e),r=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),tf(s.return,n,e),r=s.child,r=r!==null?r.sibling:null):r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function dr(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(at(387));if(r=r.memoizedProps,r!==null){var o=s.type;ui(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===mf.current){if(r=s.alternate,r===null)throw Error(at(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Io):e=[Io])}s=s.return}return e!==null&&wm(t,e,n,i),t.flags|=262144,e!==null}function Tf(e){for(e=e.firstContext;e!==null;){if(!ui(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function pr(e){Tr=e,Is=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function _n(e){return aS(Tr,e)}function Pu(e,t){return Tr===null&&pr(e),aS(e,t)}function aS(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Is===null){if(e===null)throw Error(at(308));Is=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Is=Is.next=t;return n}var SA=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},MA=nn.unstable_scheduleCallback,bA=nn.unstable_NormalPriority,Qe={$$typeof:fs,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Lg(){return{controller:new SA,data:new Map,refCount:0}}function yc(e){e.refCount--,e.refCount===0&&MA(bA,function(){e.controller.abort()})}function ny(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var Pl=null;function TA(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Gl=null,Rm=0,mr=0,_o=null;function EA(e,t){if(Gl===null){var n=Gl=[];Rm=0,mr=r0(),_o={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Rm++,t.then(iy,iy),t}function iy(){if(--Rm===0&&(Pl=null,Gl!==null)){_o!==null&&(_o.status="fulfilled");var e=Gl;Gl=null,mr=0,_o=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function AA(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var sy=Xt.S;Xt.S=function(e,t){if(bM=ri(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&EA(e,t),Pl!==null)for(var n=Lo;n!==null;)ny(n,Pl),n=n.next;if(n=e.types,n!==null){for(var i=Lo;i!==null;)ny(i,n),i=i.next;if(mr!==0){i=Pl,i===null&&(i=Pl=[]);for(var s=0;s<n.length;s++){var a=n[s];i.indexOf(a)===-1&&i.push(a)}}}sy!==null&&sy(e,t)};var cr=_s(null);function Ug(){var e=cr.current;return e!==null?e:Re.pooledCache}function ef(e,t){t===null?Ie(cr,cr.current):Ie(cr,t.pool)}function rS(){var e=Ug();return e===null?null:{parent:Qe._currentValue,pool:e}}var Ho=Error(at(460)),Og=Error(at(474)),jf=Error(at(542)),Ef={then:function(){}};function ay(e){return e=e.status,e==="fulfilled"||e==="rejected"}function oS(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(hs,hs),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,oy(e),e===void 0&&!("reason"in t)?Error(at(600)):e;default:if(typeof t.status=="string")t.then(hs,hs);else{if(e=Re,e!==null&&100<e.shellSuspendCounter)throw Error(at(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,oy(e),e}throw ur=t,Ho}}function ir(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(ur=n,Ho):n}}var ur=null;function ry(){if(ur===null)throw Error(at(459));var e=ur;return ur=null,e}function oy(e){if(e===Ho||e===jf)throw Error(at(483))}var yo=null,ic=0;function Bu(e){var t=ic;return ic+=1,yo===null&&(yo=[]),oS(yo,e,t)}function ua(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function zu(e,t){throw t.$$typeof===rE?Error(at(525)):(e=Object.prototype.toString.call(t),Error(at(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function lS(e){function t(h,m){if(e){var y=h.deletions;y===null?(h.deletions=[m],h.flags|=16):y.push(m)}}function n(h,m){if(!e)return null;for(;m!==null;)t(h,m),m=m.sibling;return null}function i(h){for(var m=new Map;h!==null;)h.key===null?m.set(h.index,h):m.set(h.key,h),h=h.sibling;return m}function s(h,m){return h=Ps(h,m),h.index=0,h.sibling=null,h}function a(h,m,y){return h.index=y,e?(y=h.alternate,y!==null?(y=y.index,y<m?(h.flags|=2,m):y):(h.flags|=134217730,m)):(h.flags|=1048576,m)}function r(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function o(h,m,y,x){return m===null||m.tag!==6?(m=Gp(y,h.mode,x),m.return=h,m):(m=s(m,y),m.return=h,m)}function l(h,m,y,x){var E=y.type;return E===io?(h=u(h,m,y.props.children,x,y.key),ua(h,y),h):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===da&&ir(E)===m.type)?(m=s(m,y.props),ua(m,y),m.return=h,m):(m=$u(y.type,y.key,y.props,null,h.mode,x),ua(m,y),m.return=h,m)}function c(h,m,y,x){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=Vp(y,h.mode,x),m.return=h,m):(m=s(m,y.children||[]),m.return=h,m)}function u(h,m,y,x,E){return m===null||m.tag!==7?(m=lr(y,h.mode,x,E),m.return=h,m):(m=s(m,y),m.return=h,m)}function p(h,m,y){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Gp(""+m,h.mode,y),m.return=h,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Ru:return y=$u(m.type,m.key,m.props,null,h.mode,y),ua(y,m),y.return=h,y;case Ul:return m=Vp(m,h.mode,y),m.return=h,m;case da:return m=ir(m),p(h,m,y)}if(Ol(m)||wl(m))return m=lr(m,h.mode,y,null),m.return=h,m;if(typeof m.then=="function")return p(h,Bu(m),y);if(m.$$typeof===fs)return p(h,Pu(h,m),y);zu(h,m)}return null}function f(h,m,y,x){var E=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return E!==null?null:o(h,m,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Ru:return y.key===E?l(h,m,y,x):null;case Ul:return y.key===E?c(h,m,y,x):null;case da:return y=ir(y),f(h,m,y,x)}if(Ol(y)||wl(y))return E!==null?null:u(h,m,y,x,null);if(typeof y.then=="function")return f(h,m,Bu(y),x);if(y.$$typeof===fs)return f(h,m,Pu(h,y),x);zu(h,y)}return null}function d(h,m,y,x,E){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return h=h.get(y)||null,o(m,h,""+x,E);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Ru:return h=h.get(x.key===null?y:x.key)||null,l(m,h,x,E);case Ul:return h=h.get(x.key===null?y:x.key)||null,c(m,h,x,E);case da:return x=ir(x),d(h,m,y,x,E)}if(Ol(x)||wl(x))return h=h.get(y)||null,u(m,h,x,E,null);if(typeof x.then=="function")return d(h,m,y,Bu(x),E);if(x.$$typeof===fs)return d(h,m,y,Pu(m,x),E);zu(m,x)}return null}function v(h,m,y,x){for(var E=null,A=null,_=m,T=m=0,O=null;_!==null&&T<y.length;T++){_.index>T?(O=_,_=null):O=_.sibling;var R=f(h,_,y[T],x);if(R===null){_===null&&(_=O);break}e&&_&&R.alternate===null&&t(h,_),m=a(R,m,T),A===null?E=R:A.sibling=R,A=R,_=O}if(T===y.length)return n(h,_),ie&&Os(h,T),E;if(_===null){for(;T<y.length;T++)_=p(h,y[T],x),_!==null&&(m=a(_,m,T),A===null?E=_:A.sibling=_,A=_);return ie&&Os(h,T),E}for(_=i(_);T<y.length;T++)O=d(_,h,T,y[T],x),O!==null&&(e&&(R=O.alternate,R!==null&&_.delete(R.key===null?T:R.key)),m=a(O,m,T),A===null?E=O:A.sibling=O,A=O);return e&&_.forEach(function(U){return t(h,U)}),ie&&Os(h,T),E}function S(h,m,y,x){if(y==null)throw Error(at(151));for(var E=null,A=null,_=m,T=m=0,O=null,R=y.next();_!==null&&!R.done;T++,R=y.next()){_.index>T?(O=_,_=null):O=_.sibling;var U=f(h,_,R.value,x);if(U===null){_===null&&(_=O);break}e&&_&&U.alternate===null&&t(h,_),m=a(U,m,T),A===null?E=U:A.sibling=U,A=U,_=O}if(R.done)return n(h,_),ie&&Os(h,T),E;if(_===null){for(;!R.done;T++,R=y.next())R=p(h,R.value,x),R!==null&&(m=a(R,m,T),A===null?E=R:A.sibling=R,A=R);return ie&&Os(h,T),E}for(_=i(_);!R.done;T++,R=y.next())R=d(_,h,T,R.value,x),R!==null&&(e&&(O=R.alternate,O!==null&&_.delete(O.key===null?T:O.key)),m=a(R,m,T),A===null?E=R:A.sibling=R,A=R);return e&&_.forEach(function(k){return t(h,k)}),ie&&Os(h,T),E}function g(h,m,y,x){if(typeof y=="object"&&y!==null&&y.type===io&&y.key===null&&y.props.ref===void 0&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Ru:t:{for(var E=y.key;m!==null;){if(m.key===E){if(E=y.type,E===io){if(m.tag===7){n(h,m.sibling),x=s(m,y.props.children),ua(x,y),x.return=h,h=x;break t}}else if(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===da&&ir(E)===m.type){n(h,m.sibling),x=s(m,y.props),ua(x,y),x.return=h,h=x;break t}n(h,m);break}else t(h,m);m=m.sibling}y.type===io?(x=lr(y.props.children,h.mode,x,y.key),ua(x,y),x.return=h,h=x):(x=$u(y.type,y.key,y.props,null,h.mode,x),ua(x,y),x.return=h,h=x)}return r(h);case Ul:t:{for(E=y.key;m!==null;){if(m.key===E)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){n(h,m.sibling),x=s(m,y.children||[]),x.return=h,h=x;break t}else{n(h,m);break}else t(h,m);m=m.sibling}x=Vp(y,h.mode,x),x.return=h,h=x}return r(h);case da:return y=ir(y),g(h,m,y,x)}if(Ol(y))return v(h,m,y,x);if(wl(y)){if(E=wl(y),typeof E!="function")throw Error(at(150));return y=E.call(y),S(h,m,y,x)}if(typeof y.then=="function")return g(h,m,Bu(y),x);if(y.$$typeof===fs)return g(h,m,Pu(h,y),x);zu(h,y)}return typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint"?(y=""+y,m!==null&&m.tag===6?(n(h,m.sibling),x=s(m,y),x.return=h,h=x):(n(h,m),x=Gp(y,h.mode,x),x.return=h,h=x),r(h)):n(h,m)}return function(h,m,y,x){try{ic=0;var E=g(h,m,y,x);return yo=null,E}catch(_){if(_===Ho||_===jf)throw _;var A=Zn(29,_,null,h.mode);return A.lanes=x,A.return=h,A}}}var gr=lS(!0),cS=lS(!1),pa=!1;function Ig(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Cm(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ta(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ea(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(ve&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=Sf(e),tS(e,null,n),t}return Kf(e,i,t,n),Sf(e)}function Vl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Ax(e,n)}}function Xp(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Nm=!1;function kl(){if(Nm){var e=_o;if(e!==null)throw e}}function Xl(e,t,n,i){Nm=!1;var s=e.updateQueue;pa=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var u=e.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==r&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(a!==null){var p=s.baseState;r=0,u=c=l=null,o=a;do{var f=o.lane&-536870913,d=f!==o.lane;if(d?(fe&f)===f:(i&f)===f){f!==0&&f===mr&&(Nm=!0),u!==null&&(u=u.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var v=e,S=o;f=t;var g=n;switch(S.tag){case 1:if(v=S.payload,typeof v=="function"){p=v.call(g,p,f);break t}p=v;break t;case 3:v.flags=v.flags&-65537|128;case 0:if(v=S.payload,f=typeof v=="function"?v.call(g,p,f):v,f==null)break t;p=Ce({},p,f);break t;case 2:pa=!0}}f=o.callback,f!==null&&(e.flags|=64,d&&(e.flags|=8192),d=s.callbacks,d===null?s.callbacks=[f]:d.push(f))}else d={lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=d,l=p):u=u.next=d,r|=f;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;d=o,o=d.next,d.next=null,s.lastBaseUpdate=d,s.shared.pending=null}}while(!0);u===null&&(l=p),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=u,a===null&&(s.shared.lanes=0),Pa|=r,e.lanes=r,e.memoizedState=p}}function uS(e,t){if(typeof e!="function")throw Error(at(191,e));e.call(t)}function fS(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)uS(n[e],t)}var Oa=_s(null),Af=_s(0);function ly(e,t){e=ks,Ie(Af,e),Ie(Oa,t),ks=e|t.baseLanes}function Dm(){Ie(Af,ks),Ie(Oa,Oa.current)}function Pg(){ks=Af.current,yn(Oa),yn(Af)}var Mn=_s(null),Cn=null;function Aa(e){var t=e.alternate;Ie(xn,xn.current&1),Ie(Mn,e),Cn===null&&(t===null||Oa.current!==null||t.memoizedState!==null)&&(Cn=e)}function Lm(e){Ie(xn,xn.current),Ie(Mn,e),Cn===null&&(Cn=e)}function hS(e){e.tag===22?(Ie(xn,xn.current),Ie(Mn,e),Cn===null&&(Cn=e)):wa()}function wa(){Ie(xn,xn.current),Ie(Mn,Mn.current)}function ii(e){yn(Mn),Cn===e&&(Cn=null),yn(xn)}var xn=_s(0);function sc(e,t){Ie(Mn,Mn.current),Ie(xn,t)}function Bg(e){yn(xn),yn(Mn),Cn===e&&(Cn=null)}function wf(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||hg(n)||u0(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Hs=0,$t=null,Ee=null,Ke=null,Rf=!1,xo=!1,vr=!1,Cf=0,ac=0,So=null,wA=0;function qe(){throw Error(at(321))}function zg(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!ui(e[n],t[n]))return!1;return!0}function Fg(e,t,n,i,s,a){return Hs=a,$t=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Xt.H=e===null||e.memoizedState===null?kS:XS,vr=!1,a=n(i,s),vr=!1,xo&&(a=pS(t,n,i,s)),dS(e),a}function dS(e){Xt.H=Nf;var t=Ee!==null&&Ee.next!==null;if(Hs=0,Ke=Ee=$t=null,Rf=!1,ac=0,So=null,t)throw Error(at(300));e===null||je||(e=e.dependencies,e!==null&&Tf(e)&&(je=!0))}function pS(e,t,n,i){$t=e;var s=0;do{if(xo&&(So=null),ac=0,xo=!1,25<=s)throw Error(at(301));if(s+=1,Ke=Ee=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}Xt.H=IA,a=t(n,i)}while(xo);return a}function RA(){var e=Xt.H,t=e.useState()[0];return t=typeof t.then=="function"?xc(t):t,e=e.useState()[0],(Ee!==null?Ee.memoizedState:null)!==e&&($t.flags|=1024),t}function Hg(){var e=Cf!==0;return Cf=0,e}function Gg(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Vg(e){if(Rf){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Rf=!1}Hs=0,Ke=Ee=$t=null,xo=!1,ac=Cf=0,So=null}function zn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ke===null?$t.memoizedState=Ke=e:Ke=Ke.next=e,Ke}function Ze(){if(Ee===null){var e=$t.alternate;e=e!==null?e.memoizedState:null}else e=Ee.next;var t=Ke===null?$t.memoizedState:Ke.next;if(t!==null)Ke=t,Ee=e;else{if(e===null)throw $t.alternate===null?Error(at(467)):Error(at(310));Ee=e,e={memoizedState:Ee.memoizedState,baseState:Ee.baseState,baseQueue:Ee.baseQueue,queue:Ee.queue,next:null},Ke===null?$t.memoizedState=Ke=e:Ke=Ke.next=e}return Ke}function $f(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function xc(e){var t=ac;return ac+=1,So===null&&(So=[]),e=oS(So,e,t),t=$t,(Ke===null?t.memoizedState:Ke.next)===null&&(t=t.alternate,Xt.H=t===null||t.memoizedState===null?kS:XS),e}function th(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return xc(e);if(e.$$typeof===cE)return;if(e.$$typeof===fs)return _n(e)}throw Error(at(438,String(e)))}function kg(e){var t=null,n=$t.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=$t.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=$f(),$t.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=lE;return t.index++,n}function Gs(e,t){return typeof t=="function"?t(e):t}function nf(e){var t=Ze();return Xg(t,Ee,e)}function Xg(e,t,n){var i=e.queue;if(i===null)throw Error(at(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,u=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(fe&p)===p:(Hs&p)===p){var f=c.revertLane;if(f===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===mr&&(u=!0);else if((Hs&f)===f){c=c.next,f===mr&&(u=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,r=a):l=l.next=p,$t.lanes|=f,Pa|=f;p=c.action,vr&&n(a,p),a=c.hasEagerState?c.eagerState:n(a,p)}else f={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=f,r=a):l=l.next=f,$t.lanes|=p,Pa|=p;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!ui(a,e.memoizedState)&&(je=!0,u&&(n=_o,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function Wp(e){var t=Ze(),n=t.queue;if(n===null)throw Error(at(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);ui(a,t.memoizedState)||(je=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function mS(e,t,n){var i=$t,s=Ze(),a=ie;if(a){if(n===void 0)throw Error(at(407));n=n()}else n=t();var r=!ui((Ee||s).memoizedState,n);if(r&&(s.memoizedState=n,je=!0),s=s.queue,Wg(_S.bind(null,i,s,e),[e]),e=s.getSnapshot!==t||r||Ke!==null&&(Ke.memoizedState.tag&1)!==0,Ro(e?9:8,{destroy:void 0},vS.bind(null,i,s,n,t),null),e){if(i.flags|=2048,Re===null)throw Error(at(349));a||(Hs&127)!==0||gS(i,t,n)}return n}function gS(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=$t.updateQueue,t===null?(t=$f(),$t.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function vS(e,t,n,i){t.value=n,t.getSnapshot=i,yS(t)&&xS(e)}function _S(e,t,n){return n(function(){yS(t)&&xS(e)})}function yS(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!ui(e,n)}catch{return!0}}function xS(e){var t=br(e,2);t!==null&&Jn(t,e,2)}function Um(e){var t=zn();if(typeof e=="function"){var n=e;if(e=n(),vr){ga(!0);try{n()}finally{ga(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gs,lastRenderedState:e},t}function SS(e,t,n,i){return e.baseState=n,Xg(e,Ee,typeof i=="function"?i:Gs)}function CA(e,t,n,i,s){if(nh(e))throw Error(at(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};Xt.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,MS(t,a)):(a.next=n.next,t.pending=n.next=a)}}function MS(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=Xt.T,r={};r.types=a!==null?a.types:null,Xt.T=r;try{var o=n(s,i),l=Xt.S;l!==null&&l(r,o),cy(e,t,o)}catch(c){Om(e,t,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),Xt.T=a}}else try{a=n(s,i),cy(e,t,a)}catch(c){Om(e,t,c)}}function cy(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){uy(e,t,i)},function(i){return Om(e,t,i)}):uy(e,t,n)}function uy(e,t,n){t.status="fulfilled",t.value=n,bS(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,MS(e,n)))}function Om(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,bS(t),t=t.next;while(t!==i)}e.action=null}function bS(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function TS(e,t){return t}function fy(e,t){if(ie){var n=Re.formState;if(n!==null){t:{var i=$t;if(ie){if(Oe){e:{for(var s=Oe,a=Ci;s.nodeType!==8;){if(!a){s=null;break e}if(s=Ni(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Oe=Ni(s.nextSibling),i=s.data==="F!";break t}}Ua(i)}i=!1}i&&(t=n[0])}}return n=zn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:TS,lastRenderedState:t},n.queue=i,n=HS.bind(null,$t,i),i.dispatch=n,i=Um(!1),a=Jg.bind(null,$t,!1,i.queue),i=zn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=CA.bind(null,$t,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function hy(e){var t=Ze();return ES(t,Ee,e)}function ES(e,t,n){if(t=Xg(e,t,TS)[0],e=nf(Gs)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=xc(t)}catch(r){throw r===Ho?jf:r}else i=t;t=Ze();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&($t.flags|=2048,Ro(9,{destroy:void 0},NA.bind(null,s,n),null)),[i,a,e]}function NA(e,t){e.action=t}function dy(e){var t=Ze(),n=Ee;if(n!==null)return ES(t,n,e);Ze(),t=t.memoizedState,n=Ze();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Ro(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=$t.updateQueue,t===null&&(t=$f(),$t.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function AS(){return Ze().memoizedState}function sf(e,t,n,i){var s=zn();$t.flags|=e,s.memoizedState=Ro(1|t,{destroy:void 0},n,i===void 0?null:i)}function eh(e,t,n,i){var s=Ze();i=i===void 0?null:i;var a=s.memoizedState.inst;Ee!==null&&i!==null&&zg(i,Ee.memoizedState.deps)?s.memoizedState=Ro(t,a,n,i):($t.flags|=e,s.memoizedState=Ro(1|t,a,n,i))}function py(e,t){sf(8390656,8,e,t)}function Wg(e,t){eh(2048,8,e,t)}function DA(e){$t.flags|=4;var t=$t.updateQueue;if(t===null)t=$f(),$t.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function wS(e){var t=Ze().memoizedState;return DA({ref:t,nextImpl:e}),function(){if((ve&2)!==0)throw Error(at(440));return t.impl.apply(void 0,arguments)}}function RS(e,t){return eh(4,2,e,t)}function CS(e,t){return eh(4,4,e,t)}function NS(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function DS(e,t,n){n=n!=null?n.concat([e]):null,eh(4,4,NS.bind(null,t,e),n)}function qg(){}function LS(e,t){var n=Ze();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&zg(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function US(e,t){var n=Ze();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&zg(t,i[1]))return i[0];if(i=e(),vr){ga(!0);try{e()}finally{ga(!1)}}return n.memoizedState=[i,t],i}function Yg(e,t,n){return n===void 0||(Hs&1073741824)!==0&&(fe&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=EM(),$t.lanes|=e,Pa|=e,n)}function OS(e,t,n,i){return ui(n,t)?n:Oa.current!==null?(e=Yg(e,n,i),ui(e,t)||(je=!0),e):(Hs&106)===0||(Hs&1073741824)!==0&&(fe&261930)===0?(je=!0,e.memoizedState=n):(e=EM(),$t.lanes|=e,Pa|=e,t)}function IS(e,t,n,i,s){var a=_e.p;_e.p=a!==0&&8>a?a:8;var r=Xt.T,o={};o.types=r!==null?r.types:null,Xt.T=o,Jg(e,!1,t,n);try{var l=s(),c=Xt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=AA(l,i);Wl(e,t,u,ci(e))}else Wl(e,t,i,ci(e))}catch(p){Wl(e,t,{then:function(){},status:"rejected",reason:p},ci())}finally{_e.p=a,r!==null&&o.types!==null&&(r.types=o.types),Xt.T=r}}function LA(){}function Im(e,t,n,i){if(e.tag!==5)throw Error(at(476));var s=PS(e).queue;IS(e,s,t,or,n===null?LA:function(){return BS(e),n(i)})}function PS(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:or,baseState:or,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gs,lastRenderedState:or},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function BS(e){var t=PS(e);t.next===null&&(t=e.alternate.memoizedState),Wl(e,t.next.queue,{},ci())}function Zg(){return _n(Io)}function zS(){return Ze().memoizedState}function FS(){return Ze().memoizedState}function UA(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=ci();e=Ta(n);var i=Ea(t,e,n);i!==null&&(Jn(i,t,n),Vl(i,t,n)),t={cache:Lg()},e.payload=t;return}t=t.return}}function OA(e,t,n){var i=ci();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},nh(e)?GS(t,n):(n=Cg(e,t,n,i),n!==null&&(Jn(n,e,i),VS(n,t,i)))}function HS(e,t,n){var i=ci();Wl(e,t,n,i)}function Wl(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(nh(e))GS(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,ui(o,r))return Kf(e,t,s,0),Re===null&&Jf(),!1}catch{}if(n=Cg(e,t,s,i),n!==null)return Jn(n,e,i),VS(n,t,i),!0}return!1}function Jg(e,t,n,i){if(i={lane:2,revertLane:r0(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},nh(e)){if(t)throw Error(at(479))}else t=Cg(e,n,i,2),t!==null&&Jn(t,e,2)}function nh(e){var t=e.alternate;return e===$t||t!==null&&t===$t}function GS(e,t){xo=Rf=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function VS(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Ax(e,n)}}var Nf={readContext:_n,use:th,useCallback:qe,useContext:qe,useEffect:qe,useImperativeHandle:qe,useLayoutEffect:qe,useInsertionEffect:qe,useMemo:qe,useReducer:qe,useRef:qe,useState:qe,useDebugValue:qe,useDeferredValue:qe,useTransition:qe,useSyncExternalStore:qe,useId:qe,useHostTransitionStatus:qe,useFormState:qe,useActionState:qe,useOptimistic:qe,useMemoCache:qe,useCacheRefresh:qe,useEffectEvent:qe},kS={readContext:_n,use:th,useCallback:function(e,t){return zn().memoizedState=[e,t===void 0?null:t],e},useContext:_n,useEffect:py,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,sf(4194308,4,NS.bind(null,t,e),n)},useLayoutEffect:function(e,t){return sf(4194308,4,e,t)},useInsertionEffect:function(e,t){sf(4,2,e,t)},useMemo:function(e,t){var n=zn();t=t===void 0?null:t;var i=e();if(vr){ga(!0);try{e()}finally{ga(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=zn();if(n!==void 0){var s=n(t);if(vr){ga(!0);try{n(t)}finally{ga(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=OA.bind(null,$t,e),[i.memoizedState,e]},useRef:function(e){var t=zn();return e={current:e},t.memoizedState=e},useState:function(e){e=Um(e);var t=e.queue,n=HS.bind(null,$t,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:qg,useDeferredValue:function(e,t){var n=zn();return Yg(n,e,t)},useTransition:function(){var e=Um(!1);return e=IS.bind(null,$t,e.queue,!0,!1),zn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=$t,s=zn();if(ie){if(n===void 0)throw Error(at(407));n=n()}else{if(n=t(),Re===null)throw Error(at(349));(fe&127)!==0||gS(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,py(_S.bind(null,i,a,e),[e]),i.flags|=2048,Ro(9,{destroy:void 0},vS.bind(null,i,a,n,t),null),n},useId:function(){var e=zn(),t=Re.identifierPrefix;if(ie){var n=ps,i=ds;n=(i&~(1<<32-li(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Cf++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=wA++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Zg,useFormState:fy,useActionState:fy,useOptimistic:function(e){var t=zn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Jg.bind(null,$t,!0,n),n.dispatch=t,[e,t]},useMemoCache:kg,useCacheRefresh:function(){return zn().memoizedState=UA.bind(null,$t)},useEffectEvent:function(e){var t=zn(),n={impl:e};return t.memoizedState=n,function(){if((ve&2)!==0)throw Error(at(440));return n.impl.apply(void 0,arguments)}}},XS={readContext:_n,use:th,useCallback:LS,useContext:_n,useEffect:Wg,useImperativeHandle:DS,useInsertionEffect:RS,useLayoutEffect:CS,useMemo:US,useReducer:nf,useRef:AS,useState:function(){return nf(Gs)},useDebugValue:qg,useDeferredValue:function(e,t){var n=Ze();return OS(n,Ee.memoizedState,e,t)},useTransition:function(){var e=nf(Gs)[0],t=Ze().memoizedState;return[typeof e=="boolean"?e:xc(e),t]},useSyncExternalStore:mS,useId:zS,useHostTransitionStatus:Zg,useFormState:hy,useActionState:hy,useOptimistic:function(e,t){var n=Ze();return SS(n,Ee,e,t)},useMemoCache:kg,useCacheRefresh:FS,useEffectEvent:wS},IA={readContext:_n,use:th,useCallback:LS,useContext:_n,useEffect:Wg,useImperativeHandle:DS,useInsertionEffect:RS,useLayoutEffect:CS,useMemo:US,useReducer:Wp,useRef:AS,useState:function(){return Wp(Gs)},useDebugValue:qg,useDeferredValue:function(e,t){var n=Ze();return Ee===null?Yg(n,e,t):OS(n,Ee.memoizedState,e,t)},useTransition:function(){var e=Wp(Gs)[0],t=Ze().memoizedState;return[typeof e=="boolean"?e:xc(e),t]},useSyncExternalStore:mS,useId:zS,useHostTransitionStatus:Zg,useFormState:dy,useActionState:dy,useOptimistic:function(e,t){var n=Ze();return Ee!==null?SS(n,Ee,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:kg,useCacheRefresh:FS,useEffectEvent:wS};function qp(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Ce({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Pm={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=ci(),s=Ta(i);s.payload=t,n!=null&&(s.callback=n),t=Ea(e,s,i),t!==null&&(Jn(t,e,i),Vl(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=ci(),s=Ta(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=Ea(e,s,i),t!==null&&(Jn(t,e,i),Vl(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ci(),i=Ta(n);i.tag=2,t!=null&&(i.callback=t),t=Ea(e,i,n),t!==null&&(Jn(t,e,n),Vl(t,e,n))}};function my(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!tc(n,i)||!tc(s,a):!0}function gy(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&Pm.enqueueReplaceState(t,t.state,null)}function _r(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Ce({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function WS(e){xf(e)}function qS(e){console.error(e)}function YS(e){xf(e)}function Df(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function vy(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function Bm(e,t,n){return n=Ta(n),n.tag=3,n.payload={element:null},n.callback=function(){Df(e,t)},n}function ZS(e){return e=Ta(e),e.tag=3,e}function JS(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){vy(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){vy(t,n,i),typeof s!="function"&&(Ra===null?Ra=new Set([this]):Ra.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function PA(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&dr(t,n,s,!0),n=Mn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Cn===null?Ff():n.alternate===null&&Ye===0&&(Ye=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===Ef?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),$p(e,i,s)),!1;case 22:return n.flags|=65536,i===Ef?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),$p(e,i,s)),!1}throw Error(at(435,n.tag))}return $p(e,i,s),Ff(),!1}if(ie)return t=Mn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==Em&&(e=Error(at(422),{cause:i}),nc(Ri(e,n)))):(i!==Em&&(t=Error(at(423),{cause:i}),nc(Ri(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=Ri(i,n),s=Bm(e.stateNode,i,s),Xp(e,s),Ye!==4&&(Ye=2)),!1;var a=Error(at(520),{cause:i});if(a=Ri(a,n),Jl===null?Jl=[a]:Jl.push(a),Ye!==4&&(Ye=2),t===null)return!0;i=Ri(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=Bm(n.stateNode,i,e),Xp(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Ra===null||!Ra.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=ZS(s),JS(s,e,n,i),Xp(n,s),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Kg=Error(at(461)),je=!1;function tn(e,t,n,i){t.child=e===null?cS(t,null,n,i):gr(t,e.child,n,i)}function _y(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return pr(t),i=Fg(e,t,n,r,a,s),o=Hg(),e!==null&&!je?(Gg(e,t,s),Vs(e,t,s)):(ie&&o&&Qf(t),t.flags|=1,tn(e,t,i,s),t.child)}function yy(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!Ng(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,KS(e,t,a,i,s)):(e=$u(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!jg(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:tc,n(r,i)&&e.ref===t.ref)return Vs(e,t,s)}return t.flags|=1,e=Ps(a,i),e.ref=t.ref,e.return=t,t.child=e}function KS(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(tc(a,i)&&e.ref===t.ref)if(je=!1,t.pendingProps=i=a,jg(e,s))(e.flags&131072)!==0&&(je=!0);else return t.lanes=e.lanes,Vs(e,t,s)}return zm(e,t,n,i,s)}function QS(e,t,n,i){var s=i.children,a=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,t.child=null;return xy(e,t,a,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&ef(t,a!==null?a.cachePool:null),a!==null?ly(t,a):Dm(),hS(t);else return i=t.lanes=536870912,xy(e,t,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(ef(t,a.cachePool),ly(t,a),wa(),t.memoizedState=null):(e!==null&&ef(t,null),Dm(),wa());return tn(e,t,s,n),t.child}function ql(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function xy(e,t,n,i,s){var a=Ug();return a=a===null?null:{parent:Qe._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&ef(t,null),Dm(),hS(t),e!==null&&dr(e,t,i,!0),t.childLanes=s,null}function af(e,t){return t=ih({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Sy(e,t,n){return gr(t,e.child,null,n),e=af(t,t.pendingProps),e.flags|=2,ii(t),t.memoizedState=null,e}function BA(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ie){if(i.mode==="hidden")return e=af(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ql(null,e);if(Lm(t),(e=Oe)?(e=QM(e,Ci),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:La!==null?{id:ds,overflow:ps}:null,retryLane:536870912,hydrationErrors:null},n=nS(e),n.return=t,t.child=n,hn=t,Oe=null)):e=null,e===null)throw Ua(t);return t.lanes=536870912,null}return af(t,i)}var a=e.memoizedState;if(a!==null){var r=a.dehydrated;if(Lm(t),s)if(t.flags&256)t.flags&=-257,t=Sy(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(at(558));else if(je||dr(e,t,n,!1),s=(n&e.childLanes)!==0,je||s){if(Oa.current===null){if(i=Re,i!==null&&(r=wx(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,br(e,r),Jn(i,e,r),Kg;Ff()}t=Sy(e,t,n)}else e=a.treeContext,Oe=Ni(r.nextSibling),hn=t,ie=!0,ba=null,Ci=!1,e!==null&&sS(t,e),t=af(t,i),t.flags|=134221824;return t}return e=Ps(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function $r(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(at(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function zm(e,t,n,i,s){return pr(t),n=Fg(e,t,n,i,void 0,s),i=Hg(),e!==null&&!je?(Gg(e,t,s),Vs(e,t,s)):(ie&&i&&Qf(t),t.flags|=1,tn(e,t,n,s),t.child)}function My(e,t,n,i,s,a){return pr(t),t.updateQueue=null,n=pS(t,i,n,s),dS(e),i=Hg(),e!==null&&!je?(Gg(e,t,a),Vs(e,t,a)):(ie&&i&&Qf(t),t.flags|=1,tn(e,t,n,a),t.child)}function by(e,t,n,i,s){if(pr(t),t.stateNode===null){var a=uo,r=n.contextType;typeof r=="object"&&r!==null&&(a=_n(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Pm,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},Ig(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?_n(r):uo,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(qp(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&Pm.enqueueReplaceState(a,a.state,null),Xl(t,i,a,s),kl(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=_r(n,o);a.props=l;var c=a.context,u=n.contextType;r=uo,typeof u=="object"&&u!==null&&(r=_n(u));var p=n.getDerivedStateFromProps;u=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,u||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&gy(t,a,i,r),pa=!1;var f=t.memoizedState;a.state=f,Xl(t,i,a,s),kl(),c=t.memoizedState,o||f!==c||pa?(typeof p=="function"&&(qp(t,n,p,i),c=t.memoizedState),(l=pa||my(t,n,l,i,f,c,r))?(u||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,Cm(e,t),r=t.memoizedProps,u=_r(n,r),a.props=u,p=t.pendingProps,f=a.context,c=n.contextType,l=uo,typeof c=="object"&&c!==null&&(l=_n(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==p||f!==l)&&gy(t,a,i,l),pa=!1,f=t.memoizedState,a.state=f,Xl(t,i,a,s),kl();var d=t.memoizedState;r!==p||f!==d||pa||e!==null&&e.dependencies!==null&&Tf(e.dependencies)?(typeof o=="function"&&(qp(t,n,o,i),d=t.memoizedState),(u=pa||my(t,n,u,i,f,d,l)||e!==null&&e.dependencies!==null&&Tf(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,d,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,d,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=d),a.props=i,a.state=d,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,$r(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=gr(t,e.child,null,s),t.child=gr(t,null,n,s)):tn(e,t,n,s),t.memoizedState=a.state,e=t.child):e=Vs(e,t,s),e}function Ty(e,t,n,i){return hr(),t.flags|=256,tn(e,t,n,i),t.child}var Fm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Hm(e){return{baseLanes:e,cachePool:rS()}}function Gm(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=ai),e}function jS(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(xn.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(ie){if(s?Aa(t):wa(),(e=Oe)?(e=QM(e,Ci),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:La!==null?{id:ds,overflow:ps}:null,retryLane:536870912,hydrationErrors:null},n=nS(e),n.return=t,t.child=n,hn=t,Oe=null)):e=null,e===null)throw Ua(t);return u0(e)?t.lanes=32:t.lanes=536870912,null}return a=i.children,i=i.fallback,s?(wa(),s=t.mode,a=ih({mode:"hidden",children:a},s),i=lr(i,s,n,null),a.return=t,i.return=t,a.sibling=i,t.child=a,i=t.child,i.memoizedState=Hm(n),i.childLanes=Gm(e,r,n),t.memoizedState=Fm,ql(null,i)):(Aa(t),Qg(t,a))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return zA(e,t,a,r,i,l,o,n)}return s?(wa(),s=i.fallback,a=t.mode,o=e.child,l=o.sibling,i=Ps(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?s=Ps(l,s):(s=lr(s,a,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,ql(null,i),i=t.child,s=e.child.memoizedState,s===null?s=Hm(n):(a=s.cachePool,a!==null?(o=Qe._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=rS(),s={baseLanes:s.baseLanes|n,cachePool:a}),i.memoizedState=s,i.childLanes=Gm(e,r,n),t.memoizedState=Fm,ql(e.child,i)):(Aa(t),n=e.child,e=n.sibling,n=Ps(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Qg(e,t){return t=ih({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function ih(e,t){return e=Zn(22,e,null,t),e.lanes=0,e}function Fu(e,t,n){return gr(t,e.child,null,n),e=Qg(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function zA(e,t,n,i,s,a,r,o){if(n)return t.flags&256?(Aa(t),t.flags&=-257,Fu(e,t,o)):t.memoizedState!==null?(wa(),t.child=e.child,t.flags|=128,null):(wa(),a=s.fallback,r=t.mode,s=ih({mode:"visible",children:s.children},r),a=lr(a,r,o,null),a.flags|=2,s.return=t,a.return=t,s.sibling=a,t.child=s,gr(t,e.child,null,o),s=t.child,s.memoizedState=Hm(o),s.childLanes=Gm(e,i,o),t.memoizedState=Fm,ql(null,s));if(Aa(t),u0(a)){if(i=a.nextSibling&&a.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(s=Error(at(419)),s.stack="",s.digest=i,nc({value:s,source:null,stack:null})),Fu(e,t,o)}if(je||dr(e,t,o,!1),i=(o&e.childLanes)!==0,je||i){if(Oa.current!==null)return Fu(e,t,o);if(i=Re,i!==null&&(s=wx(i,o),s!==0&&s!==r.retryLane))throw r.retryLane=s,br(e,s),Jn(i,e,s),Kg;return hg(a)||Ff(),Fu(e,t,o)}return hg(a)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,Oe=Ni(a.nextSibling),hn=t,ie=!0,ba=null,Ci=!1,e!==null&&sS(t,e),t=Qg(t,s.children),t.flags|=134221824,t)}function Ey(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),tf(e.return,t,n)}function Ay(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&wf(n)===null&&(t=e),e=e.sibling}return t}function Hu(e,t,n,i,s,a){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function Yp(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Vm(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=xn.current;if(t.flags&128)return sc(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,sc(t,r),s==="backwards"&&e!==null?(Yp(e),tn(e,t,i,n),Yp(e)):tn(e,t,i,n),i=ie?ec:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ey(e,n,t);else if(e.tag===19)Ey(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"backwards":n=Ay(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null,Yp(t)),Hu(t,!0,s,null,a,i);break;case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&wf(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Hu(t,!0,n,null,a,i);break;case"together":Hu(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=Ay(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),Hu(t,!1,s,n,a,i)}return t.child}function wy(e,t,n){var i=t.pendingProps;return _a(t,t.type,i.value),tn(e,t,i.children,n),t.child}function Vs(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Pa|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(dr(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(at(153));if(t.child!==null){for(e=t.child,n=Ps(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ps(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function jg(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Tf(e)))}function FA(e,t,n){switch(t.tag){case 3:gf(t,t.stateNode.containerInfo),_a(t,Qe,e.memoizedState.cache),hr();break;case 27:case 5:mm(t);break;case 4:gf(t,t.stateNode.containerInfo);break;case 10:_a(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Lm(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return Aa(t),t.flags|=128,null;i=dr(e,t,n,!1);var s=t.child.childLanes;return i||(n&s)!==0?jS(e,t,n):(Aa(t),e=Vs(e,t,n),e!==null?e.sibling:null)}Aa(t);break;case 19:if(t.flags&128)return Vm(e,t,n);if(s=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(dr(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return Vm(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),sc(t,xn.current),i)break;return null;case 22:return t.lanes=0,QS(e,t,n,t.pendingProps);case 24:_a(t,Qe,e.memoizedState.cache)}return Vs(e,t,n)}function $S(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)je=!0;else{if(!jg(e,n)&&(t.flags&128)===0)return je=!1,FA(e,t,n);je=(e.flags&131072)!==0}else je=!1,ie&&(t.flags&1048576)!==0&&iS(t,ec,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=ir(t.elementType),t.type=e,typeof e=="function")Ng(e)?(i=_r(e,i),t.tag=1,t=by(null,t,e,i,n)):(t.tag=0,t=zm(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===vg){t.tag=11,t=_y(null,t,e,i,n);break t}else if(s===_g){t.tag=14,t=yy(null,t,e,i,n);break t}else if(s===fs){t.tag=10,t.type=e,t=wy(null,t,n);break t}}throw t=dm(e)||e,Error(at(306,t,""))}}return t;case 0:return zm(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=_r(i,t.pendingProps),by(e,t,i,s,n);case 3:t:{if(gf(t,t.stateNode.containerInfo),e===null)throw Error(at(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,Cm(e,t),Xl(t,i,null,n);var r=t.memoizedState;if(i=r.cache,_a(t,Qe,i),i!==a.cache&&wm(t,[Qe],n,!0),kl(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Ty(e,t,i,n);break t}else if(i!==s){s=Ri(Error(at(424)),t),nc(s),t=Ty(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Oe=Ni(e.firstChild),hn=t,ie=!0,ba=null,Ci=!0,n=cS(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(hr(),i===s){t=Vs(e,t,n);break t}tn(e,t,i,n)}t=t.child}return t;case 26:return $r(e,t),e===null?(n=tx(t.type,null,t.pendingProps,null))?t.memoizedState=n:ie||(t.stateNode=VM(t.type,t.pendingProps,Ma.current,t)):t.memoizedState=tx(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return mm(t),e===null&&ie&&(i=t.stateNode=jM(t.type,t.pendingProps,Ma.current),hn=t,Ci=!0,s=Oe,za(t.type)?(dg=s,Oe=Ni(i.firstChild)):Oe=s),tn(e,t,t.pendingProps.children,n),$r(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ie&&((s=i=Oe)&&(i=Dw(i,t.type,t.pendingProps,Ci),i!==null?(t.stateNode=i,hn=t,Oe=Ni(i.firstChild),Ci=!1,s=!0):s=!1),s||Ua(t)),mm(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,cg(s,a)?i=null:r!==null&&cg(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=Fg(e,t,RA,null,null,n),Io._currentValue=s),$r(e,t),tn(e,t,i,n),t.child;case 6:return e===null&&ie&&((e=n=Oe)&&(n=Lw(n,t.pendingProps,Ci),n!==null?(t.stateNode=n,hn=t,Oe=null,e=!0):e=!1),e||Ua(t)),null;case 13:return jS(e,t,n);case 4:return gf(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=gr(t,null,i,n):tn(e,t,i,n),t.child;case 11:return _y(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,$r(e,t),tn(e,t,i,n),t.child;case 8:return tn(e,t,t.pendingProps.children,n),t.child;case 12:return tn(e,t,t.pendingProps.children,n),t.child;case 10:return wy(e,t,n);case 9:return s=t.type._context,i=t.pendingProps.children,pr(t),s=_n(s),i=i(s),t.flags|=1,tn(e,t,i,n),t.child;case 14:return yy(e,t,t.type,t.pendingProps,n);case 15:return KS(e,t,t.type,t.pendingProps,n);case 19:return Vm(e,t,n);case 31:return BA(e,t,n);case 22:return QS(e,t,n,t.pendingProps);case 24:return pr(t),i=_n(Qe),e===null?(s=Ug(),s===null&&(s=Re,a=Lg(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},Ig(t),_a(t,Qe,s)):((e.lanes&n)!==0&&(Cm(e,t),Xl(t,null,null,n),kl()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),_a(t,Qe,i)):(i=a.cache,_a(t,Qe,i),i!==s.cache&&wm(t,[Qe],n,!0))),tn(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:ie&&Qf(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:$r(e,t),tn(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(at(156,t.tag))}function Us(e){e.flags|=4}function Zp(e,t,n,i,s){var a;if((a=(e.mode&32)!==0)&&(a=n===null?ix(t,i):ix(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(RM())e.flags|=8192;else throw ur=Ef,Og}else e.flags&=-16777217}function Ry(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!nb(t))if(RM())e.flags|=8192;else throw ur=Ef,Og}function Gu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Tx():536870912,e.lanes|=t,Co|=t)}function Cl(e,t){if(!ie)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ue(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&1206910976,i|=s.flags&1206910976,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function HA(e,t,n){var i=t.pendingProps;switch(Dg(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ue(t),null;case 1:return Ue(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Bs(Qe),Eo(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Qr(t)?Us(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,kp())),Ue(t),null;case 26:var s=t.type,a=t.memoizedState;return e===null?(Us(t),a!==null?(Ue(t),Ry(t,a)):(Ue(t),Zp(t,s,null,i,n))):a?a!==e.memoizedState?(Us(t),Ue(t),Ry(t,a)):(Ue(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&Us(t),Ue(t),Zp(t,s,e,i,n)),null;case 27:if(vf(t),n=Ma.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Us(t);else{if(!i){if(t.stateNode===null)throw Error(at(166));return Ue(t),t.subtreeFlags&=-33554433,null}e=ms.current,Qr(t)?ey(t,e):(e=jM(s,i,n),t.stateNode=e,Us(t))}return Ue(t),t.subtreeFlags&=-33554433,null;case 5:if(vf(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Us(t);else{if(!i){if(t.stateNode===null)throw Error(at(166));return Ue(t),t.subtreeFlags&=-33554433,null}if(a=ms.current,Qr(t))ey(t,a);else{var r=lc(Ma.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is=="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[vn]=t,a[Qn]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=a;t:switch(Sn(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Us(t)}}return Ue(t),t.subtreeFlags&=-33554433,Zp(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Us(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(at(166));if(e=Ma.current,Qr(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=hn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[vn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||HM(e.nodeValue,n)),e||Ua(t,!0)}else e=lc(e).createTextNode(i),e[vn]=t,t.stateNode=e}return Ue(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=Qr(t),n!==null){if(e===null){if(!i)throw Error(at(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(at(557));e[vn]=t}else hr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),e=!1}else n=kp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ii(t),t):(ii(t),null);if((t.flags&128)!==0)throw Error(at(558))}return Ue(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=Qr(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(at(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(at(317));s[vn]=t}else hr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),s=!1}else s=kp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(ii(t),t):(ii(t),null)}return ii(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Gu(t,t.updateQueue),Ue(t),null);case 4:return Eo(),e===null&&o0(t.stateNode.containerInfo),t.flags|=67108864,Ue(t),null;case 10:return Bs(t.type),Ue(t),null;case 19:if(Bg(t),i=t.memoizedState,i===null)return Ue(t),null;if(s=(t.flags&128)!==0,a=i.rendering,a===null)if(s)Cl(i,!1);else{if(Ye!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=wf(e),a!==null){for(t.flags|=128,Cl(i,!1),e=a.updateQueue,t.updateQueue=e,Gu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)eS(n,e),n=n.sibling;return sc(t,xn.current&1|2),ie&&Os(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&ri()>Bf&&(t.flags|=128,s=!0,Cl(i,!1),t.lanes=4194304)}else{if(!s)if(e=wf(a),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,Gu(t,e),Cl(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!a.alternate&&!ie)return Ue(t),null}else 2*ri()-i.renderingStartTime>Bf&&n!==536870912&&(t.flags|=128,s=!0,Cl(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(e=i.last,e!==null?e.sibling=a:t.child=a,i.last=a)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=ri(),e.sibling=null,a=xn.current,a=s?a&1|2:a&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||ie?sc(t,a):(n=a,Ie(Mn,t),Ie(xn,n),Cn===null&&(Cn=t)),ie&&Os(t,i.treeForkCount),e}return Ue(t),null;case 22:case 23:return ii(t),Pg(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Ue(t),t.subtreeFlags&6&&(t.flags|=8192)):Ue(t),n=t.updateQueue,n!==null&&Gu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&yn(cr),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Bs(Qe),Ue(t),null;case 25:return null;case 30:return t.flags|=33554432,Ue(t),null}throw Error(at(156,t.tag))}function GA(e,t){switch(Dg(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Bs(Qe),Eo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return vf(t),null;case 31:if(t.memoizedState!==null){if(ii(t),t.alternate===null)throw Error(at(340));hr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ii(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(at(340));hr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Bg(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Eo(),null;case 10:return Bs(t.type),null;case 22:case 23:return ii(t),Pg(),e!==null&&yn(cr),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Bs(Qe),null;case 25:return null;default:return null}}function tM(e,t){switch(Dg(t),t.tag){case 3:Bs(Qe),Eo();break;case 26:case 27:case 5:vf(t);break;case 4:Eo();break;case 31:t.memoizedState!==null&&ii(t);break;case 13:ii(t);break;case 19:Bg(t);break;case 10:Bs(t.type);break;case 22:case 23:ii(t),Pg(),e!==null&&yn(cr);break;case 24:Bs(Qe)}}function Sc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Te(t,t.return,o)}}function Ia(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(u){Te(s,l,u)}}}i=i.next}while(i!==a)}}catch(u){Te(t,t.return,u)}}function eM(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{fS(t,n)}catch(i){Te(e,e.return,i)}}}function nM(e,t,n){n.props=_r(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Te(e,t,i)}}function cs(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var s=e.stateNode,a=Fs(e.memoizedProps,s);(s.ref===null||s.ref.name!==a)&&(s.ref=qM(a)),i=s.ref;break;case 7:if(e.stateNode===null){var r=new fi(e);Kn(e.child,!1,Cw,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){Te(e,t,o)}}function gn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){Te(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){Te(e,t,s)}else n.current=null}function Lf(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)KM(e.stateNode,t[n])}function Cy(e){for(var t=e.return;t!==null&&(t0(t)&&KM(e.stateNode,t.stateNode),!$g(t));)t=t.return}function Yl(e){for(var t=e.return;t!==null&&(t0(t)&&Nw(e.stateNode,t.stateNode),!$g(t));)t=t.return}function $g(e){return e.tag===5||e.tag===3||e.tag===27}function t0(e){return e&&e.tag===7&&e.stateNode!==null}function km(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Te(e,e.return,s)}}function Jp(e,t,n){try{var i=e.stateNode;fw(i,e.type,n,t),i[Qn]=t}catch(s){Te(e,e.return,s)}}function iM(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&za(e.type)||e.tag===4}function Kp(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||iM(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&za(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Xm(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(s,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(s),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=hs)),Lf(e,i),me=!0;else if(s!==4&&(s===27&&(Lf(e,i),i=null,za(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Xm(e,t,n,i),e=e.sibling;e!==null;)Xm(e,t,n,i),e=e.sibling}function Uf(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?n.insertBefore(s,t):n.appendChild(s),Lf(e,i),me=!0;else if(s!==4&&(s===27&&(Lf(e,i),i=null,za(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Uf(e,t,n,i),e=e.sibling;e!==null;)Uf(e,t,n,i),e=e.sibling}function sM(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);Sn(t,i,n),t[vn]=e,t[Qn]=n}catch(a){Te(e,e.return,a)}}var Of=!1,si=null;function Ny(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Of=!0)}var us=null;function Dy(){var e=us;return us=null,e}var Yn=0;function Go(e,t,n,i,s){return Yn=0,aM(e.child,t,n,i,s)}function aM(e,t,n,i,s){for(var a=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=ug(r);i.push(o),o.view&&(a=!0)}else a||ug(r).view&&(a=!0);Of=!0,kM(r,Yn===0?t:t+"_"+Yn,n),Yn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s||aM(e.child,t,n,i,s)&&(a=!0));e=e.sibling}return a}function vs(e,t){for(;e!==null;)e.tag===5?XM(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||vs(e.child,t)),e=e.sibling}function rf(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(rf(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(at(544));var n=t.name;t=Ws(t.default,t.share),t!=="none"&&(Go(e,n,t,null,!1)||vs(e.child,!1))}e=e.sibling}}function Wm(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,s=Fs(i,n),a=Ws(i.default,n.paired?i.share:i.enter);a!=="none"?Go(e,s,a,null,!1)?(rf(e),n.paired||t||No(e,i.onEnter)):vs(e.child,!1):rf(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Wm(e,t),e=e.sibling;else rf(e)}function qm(e){if(si!==null&&si.size!==0){var t=si;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var s=t.get(i);if(s!==void 0){var a=Ws(n.default,n.share);if(a!=="none"&&(Go(e,i,a,null,!1)?(a=e.stateNode,s.paired=a,a.paired=s,No(e,n.onShare)):vs(e.child,!1)),t.delete(i),t.size===0)break}}}qm(e)}e=e.sibling}}}function Ym(e){if(e.tag===30){var t=e.memoizedProps,n=Fs(t,e.stateNode),i=si!==null?si.get(n):void 0,s=Ws(t.default,i!==void 0?t.share:t.exit);s!=="none"&&(Go(e,n,s,null,!1)?i!==void 0?(s=e.stateNode,i.paired=s,s.paired=i,si.delete(n),No(e,t.onShare)):No(e,t.onExit):vs(e.child,!1)),si!==null&&qm(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ym(e),e=e.sibling;else si!==null&&qm(e)}function rM(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Fs(t,e.stateNode);t=Ws(t.default,t.update),e.flags&=-5,t!=="none"&&Go(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&rM(e);e=e.sibling}}function Zm(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,vs(e.child,!1))}Zm(e)}e=e.sibling}}function of(e){if(e.tag===30)e.stateNode.paired=null,vs(e.child,!1),Zm(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)of(e),e=e.sibling;else Zm(e)}function oM(e){for(e=e.child;e!==null;)e.tag===30?vs(e.child,!1):(e.subtreeFlags&33554432)!==0&&oM(e),e=e.sibling}function e0(e,t,n,i,s,a,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(a!==null&&Yn<a.length){var c=a[Yn],u=ug(l);(c.view||u.view)&&(o=!0);var p;if(p=(e.flags&4)===0)if(u.clip)p=!0;else{p=c.rect;var f=u.rect;p=p.y!==f.y||p.x!==f.x||p.height!==f.height||p.width!==f.width}p&&(e.flags|=4),u.abs?u=!c.abs:(c=c.rect,u=u.rect,u=c.height!==u.height||c.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&kM(l,Yn===0?n:n+"_"+Yn,s),o&&(e.flags&4)!==0||(us===null&&(us=[]),us.push(l,Yn===0?i:i+"_"+Yn,t.memoizedProps)),Yn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:e0(e,t.child,n,i,s,a,r)&&(o=!0));t=t.sibling}return o}function lM(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,s=Fs(n,i),a=Ws(n.default,n.update);if(t){i=i.clones;var r=i===null?null:i.map(vw)}else r=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;Yn=0,s=e0(i,o,s,s,a,r,!1),(e.flags&4)!==0&&s&&(t||No(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&lM(e,t);e=e.sibling}}var cn=!1,ye=!1,rs=!1,Qp=!1,Ly=typeof WeakSet=="function"?WeakSet:Set,un=null,os=!1,Bl=!1,If=!1,Jm=!1;function VA(e,t,n){if(e=e.containerInfo,og=Po,e=Yx(e),wg(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var s=i.getSelection&&i.getSelection();if(s&&s.rangeCount!==0){i=s.anchorNode;var a=s.anchorOffset,r=s.focusNode;s=s.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,u=0,p=0,f=e,d=null;e:for(;;){for(var v;f!==i||a!==0&&f.nodeType!==3||(l=o+a),f!==r||s!==0&&f.nodeType!==3||(c=o+s),f.nodeType===3&&(o+=f.nodeValue.length),(v=f.firstChild)!==null;)d=f,f=v;for(;;){if(f===e)break e;if(d===i&&++u===a&&(l=o),d===r&&++p===s&&(c=o),(v=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=v}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(lg={focusedElem:e,selectionRange:i},Po=!1,n=(n&335544064)===n,un=t,t=n?9270:1024;un!==null;){if(e=un,n&&(i=e.deletions,i!==null))for(a=0;a<i.length;a++)n&&Ym(i[a]);if(e.alternate===null&&(e.flags&2)!==0)n&&Ny(e),Vu(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&Ym(i),Vu(n);continue}else if(i!==null&&i.memoizedState!==null){n&&Ny(e),Vu(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,un=i):(n&&rM(e),Vu(n))}}si=null}function Vu(e){for(;un!==null;){var t=un,n=e,i=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&i!==null){n=void 0,s=i.memoizedProps,i=i.memoizedState;var a=t.stateNode;try{var r=_r(t.type,s);n=a.getSnapshotBeforeUpdate(r,i),a.__reactInternalSnapshotBeforeUpdate=n}catch(o){Te(t,t.return,o)}}break;case 3:if((s&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)fg(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":fg(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Fs(i.memoizedProps,i.stateNode),s=t.memoizedProps,s=Ws(s.default,s.update),s!=="none"&&Go(i,n,s,i.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error(at(163))}if(i=t.sibling,i!==null){i.return=t.return,un=i;break}un=t.return}}function cM(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:ls(e,n),i&4&&Sc(5,n);break;case 1:if(ls(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){Te(n,n.return,r)}else{var s=_r(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Te(n,n.return,r)}}i&64&&eM(n),i&512&&cs(n,n.return);break;case 3:if(ls(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{fS(e,t)}catch(r){Te(n,n.return,r)}}break;case 27:t===null&&i&4&&sM(n);case 26:case 5:ls(e,n),t===null&&i&4&&km(n),i&512&&cs(n,n.return);break;case 12:ls(e,n);break;case 31:ls(e,n),i&4&&dM(e,n);break;case 13:ls(e,n),i&4&&pM(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=tw.bind(null,n),Uw(e,n))));break;case 22:if(i=n.memoizedState!==null||cn,!i){var a=t!==null&&t.memoizedState!==null||ye;t=cn,s=ye,cn=i,(ye=a)&&!s?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),Gi(e,n,i)):ls(e,n),cn=t,ye=s}break;case 30:ls(e,n),i&512&&cs(n,n.return);break;case 7:i&512&&cs(n,n.return);default:ls(e,n)}}function Km(e,t){for(e=e.child;e!==null;)uM(e,t),e=e.sibling}function uM(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var s=e.stateNode,a=e.memoizedProps.style,r=a!=null&&a.hasOwnProperty("display")?a.display:null;s.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){Te(e,e.return,l)}Qm(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,me=!0}catch(l){Te(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?Zy(o,!0):Zy(e.stateNode,!1)}catch(l){Te(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&Km(e,t);break;default:Km(e,t)}}function Qm(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:uM(n,i);break t;case 22:n.memoizedState===null&&Qm(n,i);break t;default:Qm(n,i)}}e=e.sibling}}function fM(e){var t=e.alternate;t!==null&&(e.alternate=null,fM(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Wf(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ze=null,Wn=!1;function Hi(e,t,n){for(n=n.child;n!==null;)hM(e,t,n),n=n.sibling}function hM(e,t,n){if(oi&&typeof oi.onCommitFiberUnmount=="function")try{oi.onCommitFiberUnmount(pc,n)}catch{}switch(n.tag){case 26:ye||gn(n,t),Hi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!ye&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:ye||gn(n,t),Yl(n);var i=ze,s=Wn;za(n.type)&&(ze=n.stateNode,Wn=!1),Hi(e,t,n),$M(n.stateNode,n.type,n.memoizedProps),ze=i,Wn=s;break;case 5:ye||gn(n,t),Yl(n);case 6:if(n.tag===6&&Yl(n),i=ze,s=Wn,ze=null,Hi(e,t,n),ze=i,Wn=s,ze!==null)if(Wn)try{(ze.nodeType===9?ze.body:ze.nodeName==="HTML"?ze.ownerDocument.body:ze).removeChild(n.stateNode),me=!0}catch(a){Te(n,t,a)}else try{ze.removeChild(n.stateNode),me=!0}catch(a){Te(n,t,a)}break;case 18:ze!==null&&(Wn?(e=ze,Yy(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Bo(e)):Yy(ze,n.stateNode));break;case 4:i=ze,s=Wn,ze=n.stateNode.containerInfo,Wn=!0,Hi(e,t,n),ze=i,Wn=s;break;case 0:case 11:case 14:case 15:Ia(2,n,t),ye||Ia(4,n,t),Hi(e,t,n);break;case 1:ye||(gn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&nM(n,t,i)),Hi(e,t,n);break;case 21:Hi(e,t,n);break;case 22:ye=(i=ye)||n.memoizedState!==null,Hi(e,t,n),ye=i;break;case 30:gn(n,t),Hi(e,t,n);break;case 7:ye||gn(n,t),Hi(e,t,n);break;default:Hi(e,t,n)}}function dM(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Bo(e)}catch(n){Te(t,t.return,n)}}}function pM(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Bo(e)}catch(n){Te(t,t.return,n)}}function kA(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Ly),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Ly),t;default:throw Error(at(435,e.tag))}}function ku(e,t){var n=kA(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=ew.bind(null,e,i);i.then(s,s)}})}function Pn(e,t,n){var i=t.deletions;if(i!==null)for(var s=0;s<i.length;s++){var a=i[s],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(za(l.type)){ze=l.stateNode,Wn=!1;break t}break;case 5:ze=l.stateNode,Wn=!1;break t;case 3:case 4:ze=l.stateNode.containerInfo,Wn=!0;break t}l=l.return}if(ze===null)throw Error(at(160));hM(r,o,a),ze=null,Wn=!1,r=a.alternate,r!==null&&(r.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)mM(t,e,n),t=t.sibling}var Vi=null;function mM(e,t,n){var i=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var a=0;a<i.length;a++){var r=i[a];r.ref.impl=r.nextImpl}Pn(t,e,n),Bn(e),s&4&&(Ia(3,e,e.return),Sc(3,e),Ia(5,e,e.return));break;case 1:Pn(t,e,n),Bn(e),s&512&&(ye||i===null||gn(i,i.return)),s&64&&cn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=Vi,Pn(t,e,n),Bn(e),s&512&&(ye||i===null||gn(i,i.return)),s&4)if(s=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(cn)e.stateNode=VM(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,s=a.ownerDocument||a;e:switch(t){case"title":i=s.getElementsByTagName("title")[0],(!i||i[vc]||i[vn]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=s.createElement(t),s.head.insertBefore(i,s.querySelector("head > title"))),Sn(i,t,n),i[vn]=e,fn(i),t=i;break t;case"link":if(a=nx("link","href",s).get(t+(n.href||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(r,1);break e}}i=s.createElement(t),Sn(i,t,n),s.head.appendChild(i);break;case"meta":if(a=nx("meta","content",s).get(t+(n.content||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){a.splice(r,1);break e}}i=s.createElement(t),Sn(i,t,n),s.head.appendChild(i);break;default:throw Error(at(468,t))}i[vn]=e,fn(i),t=i}e.stateNode=t}else cn||pg(a,e.type,e.stateNode);else e.stateNode=ex(a,n,e.memoizedProps);else s!==n?(s===null?(t=i.stateNode,t===null||ye||t.parentNode.removeChild(t)):s.count--,n===null?cn||pg(a,e.type,e.stateNode):ex(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Jp(e,e.memoizedProps,i.memoizedProps);break;case 27:Pn(t,e,n),Bn(e),s&512&&(ye||i===null||gn(i,i.return)),i!==null&&s&4&&Jp(e,e.memoizedProps,i.memoizedProps);break;case 5:if(a=rs,rs=!1,Pn(t,e,n),rs=a,Bn(e),s&512&&(ye||i===null||gn(i,i.return)),e.flags&32){t=e.stateNode;try{wo(t,""),me=!0}catch(u){Te(e,e.return,u)}}s&4&&e.stateNode!=null&&(t=e.memoizedProps,Jp(e,t,i!==null?i.memoizedProps:t)),s&1024&&(Qp=!0);break;case 6:if(Pn(t,e,n),Bn(e),s&4){if(e.stateNode===null)throw Error(at(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,me=!0}catch(u){Te(e,e.return,u)}}break;case 3:if(me=!1,ff=null,a=Vi,Vi=cc(t.containerInfo),Pn(t,e,n),Vi=a,Bn(e),s&4&&i!==null&&i.memoizedState.isDehydrated)try{Bo(t.containerInfo)}catch(u){Te(e,e.return,u)}Qp&&(Qp=!1,gM(e)),me=!1;break;case 4:s=rs,rs=cn,i=z_(),a=Vi,Vi=cc(e.stateNode.containerInfo),Pn(t,e,n),Bn(e),Vi=a,me&&Bl&&(If=!0),me=i,rs=s;break;case 12:Pn(t,e,n),Bn(e);break;case 31:Pn(t,e,n),Bn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 13:Pn(t,e,n),Bn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(sh=ri()),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 22:a=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=cn,l=ye,c=rs;cn=o||a,rs=c||a,ye=l||r,Pn(t,e,n),ye=l,rs=c,cn=o,Bn(e),s&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||i===null||r||cn||ye||(t=r||ye,n=cn,i=ye,cn=a||cn,ye=t,ha(e,2),cn=n,ye=i),!a&&rs||Km(e,a)),s&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ku(e,n))));break;case 19:Pn(t,e,n),Bn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 30:s&512&&(ye||i===null||gn(i,i.return)),s=z_(),a=Bl,r=(n&335544064)===n,o=e.memoizedProps,Bl=r&&Ws(o.default,o.update)!=="none",Pn(t,e,n),Bn(e),r&&i!==null&&me&&(e.flags|=4),Bl=a,me=s;break;case 21:break;case 7:s&512&&(ye||i===null||gn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Pn(t,e,n),Bn(e)}}function Bn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(iM(i)){n=i;break}i=i.return}i=null;for(var s=e.return;s!==null;){if(t0(s)){var a=s.stateNode;i===null?i=[a]:i.push(a)}if($g(s))break;s=s.return}var r=i;if(n==null)throw Error(at(160));switch(n.tag){case 27:var o=n.stateNode,l=Kp(e);Uf(e,l,o,r);break;case 5:var c=n.stateNode;n.flags&32&&(wo(c,""),n.flags&=-33);var u=Kp(e);Uf(e,u,c,r);break;case 3:case 4:var p=n.stateNode.containerInfo,f=Kp(e);Xm(e,f,p,r);break;default:throw Error(at(161))}}catch(d){Te(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function gM(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;gM(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Po=!0,t.reset(),Po=!1),e=e.sibling}}function jr(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)vM(t,e),t=t.sibling;else lM(t,!1)}function vM(e,t){var n=e.alternate;if(n===null)Wm(e,!1);else switch(e.tag){case 3:if(Jm=os=!1,Dy(),jr(t,e),!os&&!If){if(e=us,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var s=e[i+1];XM(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Jm=!0}us=null;break;case 5:jr(t,e);break;case 4:i=os,os=!1,jr(t,e),os&&(If=!0),os=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Wm(e,!1):jr(t,e));break;case 30:i=os,s=Dy(),os=!1,jr(t,e),os&&(e.flags|=4);var a=e.memoizedProps,r=e.stateNode;t=Fs(a,r),r=Fs(n.memoizedProps,r);var o=Ws(a.default,a.update);o==="none"?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Yn=0,t=e0(e,n,t,r,o,a,!0),Yn!==(a===null?0:a.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(No(e,e.memoizedProps.onUpdate),us=s):s!==null&&(s.push.apply(s,us),us=s),os=(e.flags&32)!==0?!0:i;break;default:jr(t,e)}}function ls(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)cM(e,t.alternate,t),t=t.sibling}function ha(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:Ia(4,n,n.return),ha(n,i);break;case 1:gn(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&nM(n,n.return,s),ha(n,i);break;case 27:(i&2)!==0&&$M(n.stateNode,n.type,n.memoizedProps);case 5:gn(n,n.return),n.tag!==5&&n.tag!==27||Yl(n),ha(n,i);break;case 6:Yl(n);break;case 26:gn(n,n.return),s=n.stateNode,n.memoizedState!==null||s===null||ye||s.parentNode.removeChild(s),ha(n,i);break;case 22:n.memoizedState===null&&ha(n,i);break;case 30:gn(n,n.return),ha(n,i);break;case 7:gn(n,n.return);default:ha(n,i)}e=e.sibling}}function Gi(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags,o=(n&1)!==0;switch(a.tag){case 0:case 11:case 15:Gi(s,a,n),Sc(4,a);break;case 1:if(Gi(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(u){Te(i,i.return,u)}if(i=a,s=i.updateQueue,s!==null){var l=i.stateNode;try{var c=s.shared.hiddenCallbacks;if(c!==null)for(s.shared.hiddenCallbacks=null,s=0;s<c.length;s++)uS(c[s],l)}catch(u){Te(i,i.return,u)}}o&&r&64&&eM(a),cs(a,a.return);break;case 27:(n&2)!==0&&sM(a);case 5:a.tag!==5&&a.tag!==27||Cy(a),Gi(s,a,n),o&&i===null&&r&4&&km(a),cs(a,a.return);break;case 6:Cy(a);break;case 26:l=a.stateNode,a.memoizedState!==null||l===null||cn||pg(cc(l.ownerDocument),a.type,l),Gi(s,a,n),o&&i===null&&r&4&&km(a),cs(a,a.return);break;case 12:Gi(s,a,n);break;case 31:Gi(s,a,n),o&&r&4&&dM(s,a);break;case 13:Gi(s,a,n),o&&r&4&&pM(s,a);break;case 22:a.memoizedState===null&&Gi(s,a,n),cs(a,a.return);break;case 30:Gi(s,a,n),cs(a,a.return);break;case 7:cs(a,a.return);default:Gi(s,a,n)}t=t.sibling}}function n0(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&yc(n))}function i0(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&yc(e))}function bi(e,t,n,i){var s=(n&335544064)===n;if(t.subtreeFlags&(s?10262:10256))for(t=t.child;t!==null;)_M(e,t,n,i),t=t.sibling;else s&&oM(t)}function _M(e,t,n,i){var s=(n&335544064)===n;s&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&of(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:bi(e,t,n,i),a&2048&&Sc(9,t);break;case 1:bi(e,t,n,i);break;case 3:bi(e,t,n,i),s&&Jm&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&yc(a)));break;case 12:if(a&2048){bi(e,t,n,i),a=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(c){Te(t,t.return,c)}}else bi(e,t,n,i);break;case 31:bi(e,t,n,i);break;case 13:bi(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(s&&o!==null&&o.memoizedState===null&&of(o),r._visibility&2?bi(e,t,n,i):Zl(e,t)):(s&&o!==null&&o.memoizedState!==null&&of(t),r._visibility&2?bi(e,t,n,i):(r._visibility|=2,to(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),a&2048&&n0(o,t);break;case 24:bi(e,t,n,i),a&2048&&i0(t.alternate,t);break;case 30:s&&(a=t.alternate,a!==null&&(vs(a.child,!0),vs(t.child,!0))),bi(e,t,n,i);break;default:bi(e,t,n,i)}}function to(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:to(a,r,o,l,s),Sc(8,r);break;case 23:break;case 22:var u=r.stateNode;r.memoizedState!==null?u._visibility&2?to(a,r,o,l,s):Zl(a,r):(u._visibility|=2,to(a,r,o,l,s)),s&&c&2048&&n0(r.alternate,r);break;case 24:to(a,r,o,l,s),s&&c&2048&&i0(r.alternate,r);break;default:to(a,r,o,l,s)}t=t.sibling}}function Zl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:Zl(n,i),s&2048&&n0(i.alternate,i);break;case 24:Zl(n,i),s&2048&&i0(i.alternate,i);break;default:Zl(n,i)}t=t.sibling}}var sr=8192;function er(e,t,n){if(e.subtreeFlags&sr)for(e=e.child;e!==null;)yM(e,t,n),e=e.sibling}function yM(e,t,n){switch(e.tag){case 26:er(e,t,n),e.flags&sr&&(e.memoizedState!==null?Yw(n,Vi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&sx(n,e)));break;case 5:er(e,t,n),e.flags&sr&&(e=e.stateNode,(t&335544128)===t&&sx(n,e));break;case 3:case 4:var i=Vi;Vi=cc(e.stateNode.containerInfo),er(e,t,n),Vi=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=sr,sr=16777216,er(e,t,n),sr=i):er(e,t,n));break;case 30:if((e.flags&sr)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var s=e.stateNode;s.paired=null,si===null&&(si=new Map),si.set(i,s)}er(e,t,n);break;default:er(e,t,n)}}function xM(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Nl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];un=i,MM(i,e)}xM(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)SM(e),e=e.sibling}function SM(e){switch(e.tag){case 0:case 11:case 15:Nl(e),e.flags&2048&&Ia(9,e,e.return);break;case 3:Nl(e);break;case 12:Nl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,lf(e)):Nl(e);break;default:Nl(e)}}function lf(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];un=i,MM(i,e)}xM(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ia(8,t,t.return),lf(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,lf(t));break;default:lf(t)}e=e.sibling}}function MM(e,t){for(;un!==null;){var n=un;switch(n.tag){case 0:case 11:case 15:Ia(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:yc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,un=i;else t:for(n=e;un!==null;){i=un;var s=i.sibling,a=i.return;if(fM(i),i===n){un=null;break t}if(s!==null){s.return=a,un=s;break t}un=a}}}var XA={getCacheForType:function(e){var t=_n(Qe),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return _n(Qe).controller.signal}},WA=typeof WeakMap=="function"?WeakMap:Map,ve=0,Re=null,oe=null,fe=0,Me=0,ei=null,ya=!1,Vo=!1,s0=!1,ks=0,Ye=0,Pa=0,fr=0,Pf=0,ai=0,Co=0,Jl=null,qn=null,jm=!1,sh=0,bM=0,Bf=1/0,zf=null,Ra=null,Ge=0,Xi=null,yr=null,gs=0,$m=0,tg=null,TM=null,Mo=null,bo=null,To=null,Kl=0,cf=null;function ci(){return(ve&2)!==0&&fe!==0?fe&-fe:Xt.T!==null?r0():Rx()}function EM(){if(ai===0)if((fe&536870912)===0||ie){var e=Nu;Nu<<=1,(Nu&3932160)===0&&(Nu=262144),ai=e}else ai=536870912;return e=Mn.current,e!==null&&(e.flags|=32),ai}function No(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=qM(Fs(e.memoizedProps,n))),bo===null&&(bo=[]),bo.push(t.bind(null,i))}}function Jn(e,t,n){(e===Re&&(Me===2||Me===9)||e.cancelPendingCommit!==null)&&(Do(e,0),xa(e,fe,ai,!1)),gc(e,n),((ve&2)===0||e!==Re)&&(e===Re&&((ve&2)===0&&(fr|=n),Ye===4&&xa(e,fe,ai,!1)),ys(e))}function AM(e,t,n){if((ve&6)!==0)throw Error(at(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||mc(e,t),s=i?ZA(e,t):jp(e,t,!0),a=i;do{if(s===0){Vo&&!i&&xa(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!qA(n)){s=jp(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=Jl;var l=o.current.memoizedState.isDehydrated;if(l&&(Do(o,r).flags|=256),r=jp(o,r,!1),r!==2&&r!==6){if(s0&&!l){o.errorRecoveryDisabledLanes|=a,fr|=a,s=4;break t}a=qn,qn=s,a!==null&&(qn===null?qn=a:qn.push.apply(qn,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Do(e,0),xa(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(at(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:xa(i,t,ai,!ya);break t;case 2:qn=null;break;case 3:case 5:break;default:throw Error(at(329))}if((t&62914560)===t&&(s=sh+300-ri(),10<s)){if(xa(i,t,ai,!ya),Xf(i,0,!0)!==0)break t;gs=t,i.timeoutHandle=l0(Uy.bind(null,i,n,qn,zf,jm,t,ai,fr,Co,ya,a,"Throttled",-0,0),s);break t}Uy(i,n,qn,zf,jm,t,ai,fr,Co,ya,a,null,-0,0)}}break}while(!0);ys(e)}function Uy(e,t,n,i,s,a,r,o,l,c,u,p,f,d){e.timeoutHandle=-1;var v=t.subtreeFlags,S=(a&335544064)===a;if(p=null,(S||v&8192||(v&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:hs},si=null,yM(t,a,p),S&&(v=p,S=e.containerInfo,S=(S.nodeType===9?S:S.ownerDocument).__reactViewTransition,S!=null&&(v.count++,v.waitingForViewTransition=!0,v=uc.bind(v),S.finished.then(v,v))),v=(a&62914560)===a?sh-ri():(a&4194048)===a?bM-ri():0,v=Zw(p,v),v!==null)){gs=a,e.cancelPendingCommit=v(Iy.bind(null,e,t,a,n,i,s,r,o,l,c,u,p,null,f,d)),xa(e,a,r,!c);return}Iy(e,t,a,n,i,s,r,o,l,c,u,p)}function qA(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!ui(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function xa(e,t,n,i){t=bx(e,t),t&=~Pf,t&=~fr,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-li(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&Ex(e,n,t)}function ah(){return(ve&6)===0?(Mc(0,!1),!1):!0}function a0(){if(oe!==null){if(Me===0)var e=oe.return;else e=oe,Is=Tr=null,Vg(e),yo=null,ic=0,e=oe;for(;e!==null;)tM(e.alternate,e),e=e.return;oe=null}}function Do(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,pw(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),gs=0,a0(),Re=e,oe=n=Ps(e.current,null),fe=t,Me=0,ei=null,ya=!1,Vo=mc(e,t),s0=!1,Co=ai=Pf=fr=Pa=Ye=0,qn=Jl=null,jm=!1,ks=bx(e,t),Jf(),n}function wM(e,t){$t=null,Xt.H=Nf,t===Ho||t===jf?(t=ry(),Me=3):t===Og?(t=ry(),Me=4):Me=t===Kg?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,ei=t,oe===null&&(Ye=1,Df(e,Ri(t,e.current)))}function RM(){var e=Mn.current;return e===null?!0:(fe&4194048)===fe?Cn===null:(fe&62914560)===fe||(fe&536870912)!==0?e===Cn:!1}function CM(){var e=Xt.H;return Xt.H=Nf,e===null?Nf:e}function NM(){var e=Xt.A;return Xt.A=XA,e}function Ff(){Ye=4,ya||(fe&4194048)!==fe&&Mn.current!==null||(Vo=!0),(Pa&134217727)===0&&(fr&134217727)===0||Re===null||xa(Re,fe,ai,!1)}function jp(e,t,n){var i=ve;ve|=2;var s=CM(),a=NM();(Re!==e||fe!==t)&&(zf=null,Do(e,t)),t=!1;var r=Ye;t:do try{if(Me!==0&&oe!==null){var o=oe,l=ei;switch(Me){case 8:a0(),r=6;break t;case 3:case 2:case 9:case 6:Mn.current===null&&(t=!0);var c=Me;if(Me=0,ei=null,po(e,o,l,c),n&&Vo){r=0;break t}break;default:c=Me,Me=0,ei=null,po(e,o,l,c)}}YA(),r=Ye;break}catch(u){wM(e,u)}while(!0);return t&&e.shellSuspendCounter++,Is=Tr=null,ve=i,Xt.H=s,Xt.A=a,oe===null&&(Re=null,fe=0,Jf()),r}function YA(){for(;oe!==null;)DM(oe)}function ZA(e,t){var n=ve;ve|=2;var i=CM(),s=NM();Re!==e||fe!==t?(zf=null,Bf=ri()+500,Do(e,t)):Vo=mc(e,t);t:do try{if(Me!==0&&oe!==null){t=oe;var a=ei;e:switch(Me){case 1:Me=0,ei=null,po(e,t,a,1);break;case 2:case 9:if(ay(a)){Me=0,ei=null,Oy(t);break}t=function(){Me!==2&&Me!==9||Re!==e||(Me=7),ys(e)},a.then(t,t);break t;case 3:Me=7;break t;case 4:Me=5;break t;case 7:ay(a)?(Me=0,ei=null,Oy(t)):(Me=0,ei=null,po(e,t,a,7));break;case 5:var r=null;switch(oe.tag){case 26:r=oe.memoizedState;case 5:case 27:var o=oe;if(r?nb(r):o.stateNode.complete){Me=0,ei=null;var l=o.sibling;if(l!==null)oe=l;else{var c=o.return;c!==null?(oe=c,rh(c)):oe=null}break e}}Me=0,ei=null,po(e,t,a,5);break;case 6:Me=0,ei=null,po(e,t,a,6);break;case 8:a0(),Ye=6;break t;default:throw Error(at(462))}}JA();break}catch(u){wM(e,u)}while(!0);return Is=Tr=null,Xt.H=i,Xt.A=s,ve=n,oe!==null?0:(Re=null,fe=0,Jf(),Ye)}function JA(){for(;oe!==null&&!hE();)DM(oe)}function DM(e){var t=$S(e.alternate,e,ks);e.memoizedProps=e.pendingProps,t===null?rh(e):oe=t}function Oy(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=My(n,t,t.pendingProps,t.type,void 0,fe);break;case 11:t=My(n,t,t.pendingProps,t.type.render,t.ref,fe);break;case 5:Vg(t);var i=t;i===hn&&(ie?(bf(i),i.tag===5&&i.stateNode!=null&&(Oe=i.stateNode)):(bf(i),ie=!0));default:tM(n,t),t=oe=eS(t,ks),t=$S(n,t,ks)}e.memoizedProps=e.pendingProps,t===null?rh(e):oe=t}function po(e,t,n,i){Is=Tr=null,Vg(t),yo=null,ic=0;var s=t.return;try{if(PA(e,s,t,n,fe)){Ye=1,Df(e,Ri(n,e.current)),oe=null;return}}catch(a){if(s!==null)throw oe=s,a;Ye=1,Df(e,Ri(n,e.current)),oe=null;return}t.flags&32768?(ie||i===1?e=!0:Vo||(fe&536870912)!==0?e=!1:(ya=e=!0,(i===2||i===9||i===3||i===6)&&(i=Mn.current,i!==null&&i.tag===13&&(i.flags|=16384))),LM(t,e)):rh(t)}function rh(e){var t=e;do{if((t.flags&32768)!==0){LM(t,ya);return}e=t.return;var n=HA(t.alternate,t,ks);if(n!==null){oe=n;return}if(t=t.sibling,t!==null){oe=t;return}oe=t=e}while(t!==null);Ye===0&&(Ye=5)}function LM(e,t){do{var n=GA(e.alternate,e);if(n!==null){n.flags&=32767,oe=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){oe=e;return}oe=e=n}while(e!==null);Ye=6,oe=null}function Iy(e,t,n,i,s,a,r,o,l,c,u,p){e.cancelPendingCommit=null;do oh();while(Ge!==0);if((ve&6)!==0)throw Error(at(327));if(t!==null){if(t===e.current)throw Error(at(177));e===Re&&(oe=Re=null,fe=0),yr=t,Xi=e,gs=n,tg=s,TM=i,KA(e,t,n,r,o,l,p)}}function KA(e,t,n,i,s,a,r){var o=t.lanes|t.childLanes;if($m=o,o|=Rg,ME(e,n,o,i,s,a),bo=null,(n&335544064)===n?(To=TA(e),i=10262):(To=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,nw(_f,function(){return sg(),null})):(e.callbackNode=null,e.callbackPriority=0),Of=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Xt.T,Xt.T=null,s=_e.p,_e.p=2,a=ve,ve|=4;try{VA(e,t,n)}finally{ve=a,_e.p=s,Xt.T=i}}Ge=1,Of?Mo=xw(r,e.containerInfo,To,eg,ng,jA,ig,sg,QA,null,null):(eg(),ng(),ig())}function QA(e){if(Ge!==0){var t=Xi.onRecoverableError;t(e,{componentStack:null})}}function jA(){Ge===3&&(Ge=0,vM(yr,Xi),Ge=4)}function eg(){if(Ge===1){Ge=0;var e=Xi,t=yr,n=gs,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=Xt.T,Xt.T=null;var s=_e.p;_e.p=2;var a=ve;ve|=4;try{Bl=If=!1,mM(t,e,n),n=lg;var r=Yx(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&qx(o.ownerDocument.documentElement,o)){if(l!==null&&wg(o)){var c=l.start,u=l.end;if(u===void 0&&(u=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(u,o.value.length);else{var p=o.ownerDocument||document,f=p&&p.defaultView||window;if(f.getSelection){var d=f.getSelection(),v=o.textContent.length,S=Math.min(l.start,v),g=l.end===void 0?S:Math.min(l.end,v);!d.extend&&S>g&&(r=g,g=S,S=r);var h=Q_(o,S),m=Q_(o,g);if(h&&m&&(d.rangeCount!==1||d.anchorNode!==h.node||d.anchorOffset!==h.offset||d.focusNode!==m.node||d.focusOffset!==m.offset)){var y=p.createRange();y.setStart(h.node,h.offset),d.removeAllRanges(),S>g?(d.addRange(y),d.extend(m.node,m.offset)):(y.setEnd(m.node,m.offset),d.addRange(y))}}}}for(p=[],d=o;d=d.parentNode;)d.nodeType===1&&p.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var x=p[o];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}Po=!!og,lg=og=null}finally{ve=a,_e.p=s,Xt.T=i}}e.current=t,Ge=2}}function ng(){if(Ge===2){Ge=0;var e=Xi,t=yr,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Xt.T,Xt.T=null;var i=_e.p;_e.p=2;var s=ve;ve|=4;try{cM(e,t.alternate,t)}finally{ve=s,_e.p=i,Xt.T=n}}Ge=3}}function ig(){if(Ge===4||Ge===3){Ge=0;var e=Mo;Mo=null,dE();var t=Xi,n=yr,i=gs,s=TM,a=(i&335544064)===i?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?Ge=5:(Ge=0,yr=Xi=null,UM(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(Ra=null),Sg(i),n=n.stateNode,oi&&typeof oi.onCommitFiberRoot=="function")try{oi.onCommitFiberRoot(pc,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=Xt.T,a=_e.p,_e.p=2,Xt.T=null;try{for(var r=t.onRecoverableError,o=0;o<s.length;o++){var l=s[o];r(l.value,{componentStack:l.stack})}}finally{Xt.T=n,_e.p=a}}if(s=bo,r=To,To=null,s!==null&&(bo=null,r===null&&(r=[]),e!==null))for(l=0;l<s.length;l++)n=(0,s[l])(r),n!==void 0&&e.finished.finally(n);(gs&3)!==0&&oh(),ys(t),a=t.pendingLanes,(i&261930)!==0&&(a&42)!==0?t===cf?Kl++:(Kl=0,cf=t):(Kl=0,cf=null),Mc(0,!1)}}function UM(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,yc(t)))}function oh(){return Mo!==null&&(Mo.skipTransition(),Mo=null),eg(),ng(),ig(),sg()}function sg(){if(Ge!==5)return!1;var e=Xi,t=$m;$m=0;var n=Sg(gs),i=Xt.T,s=_e.p;try{_e.p=32>n?32:n,Xt.T=null,n=tg,tg=null;var a=Xi,r=gs;if(Ge=0,yr=Xi=null,gs=0,(ve&6)!==0)throw Error(at(331));var o=ve;if(ve|=4,SM(a.current),_M(a,a.current,r,n),ve=o,Mc(0,!1),oi&&typeof oi.onPostCommitFiberRoot=="function")try{oi.onPostCommitFiberRoot(pc,a)}catch{}return!0}finally{_e.p=s,Xt.T=i,UM(e,t)}}function Py(e,t,n){t=Ri(n,t),t=Bm(e.stateNode,t,2),e=Ea(e,t,2),e!==null&&(gc(e,2),ys(e))}function Te(e,t,n){if(e.tag===3)Py(e,e,n);else for(;t!==null;){if(t.tag===3){Py(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ra===null||!Ra.has(i))){e=Ri(n,e),n=ZS(2),i=Ea(t,n,2),i!==null&&(JS(n,i,t,e),gc(i,2),ys(i));break}}t=t.return}}function $p(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new WA;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(s0=!0,s.add(n),e=$A.bind(null,e,t,n),t.then(e,e))}function $A(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Re===e&&(fe&n)===n&&((Ye===4||Ye===3&&(fe&62914560)===fe&&300>ri()-sh)&&(ve&2)===0?Do(e,0):Pf|=n,Co===fe&&(Co=0)),ys(e)}function OM(e,t){t===0&&(t=Tx()),e=br(e,t),e!==null&&(gc(e,t),ys(e))}function tw(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),OM(e,n)}function ew(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(at(314))}i!==null&&i.delete(t),OM(e,n)}function nw(e,t){return yg(e,t)}var Lo=null,eo=null,ag=!1,Hf=!1,tm=!1,Sa=0;function ys(e){e!==eo&&e.next===null&&(eo===null?Lo=eo=e:eo=eo.next=e),Hf=!0,ag||(ag=!0,sw())}function Mc(e,t){if(!tm&&Hf){tm=!0;do for(var n=!1,i=Lo;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-li(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,By(i,a))}else a=fe,a=Xf(i,i===Re?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||mc(i,a)||(n=!0,By(i,a));i=i.next}while(n);tm=!1}}function iw(){IM()}function IM(){Hf=ag=!1;var e=0;Sa!==0&&dw()&&(e=Sa);for(var t=ri(),n=null,i=Lo;i!==null;){var s=i.next,a=PM(i,t);a===0?(i.next=null,n===null?Lo=s:n.next=s,s===null&&(eo=n)):(n=i,(e!==0||(a&3)!==0)&&(Hf=!0)),i=s}Ge!==0&&Ge!==5||Mc(e,!1),Sa!==0&&(Sa=0)}function PM(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-li(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=SE(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=Re,n=fe,n=Xf(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(Me===2||Me===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Lp(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||mc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&Lp(i),Sg(n)){case 2:case 8:n=Sx;break;case 32:n=_f;break;case 268435456:n=Mx;break;default:n=_f}return i=BM.bind(null,e),n=yg(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&Lp(i),e.callbackPriority=2,e.callbackNode=null,2}function BM(e,t){if(Ge!==0&&Ge!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(oh()&&e.callbackNode!==n)return null;var i=fe;return i=Xf(e,e===Re?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(AM(e,i,t),PM(e,ri()),e.callbackNode!=null&&e.callbackNode===n?BM.bind(null,e):null)}function By(e,t){if(oh())return null;AM(e,t,!0)}function sw(){mw(function(){(ve&6)!==0?yg(xx,iw):IM()})}function r0(){if(Sa===0){var e=mr;e===0&&(e=Cu,Cu<<=1,(Cu&261888)===0&&(Cu=256)),Sa=e}return Sa}function zy(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ku(e)}function aw(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=zy((s[Qn]||null).action),r=i.submitter;r&&(t=(t=r[Qn]||null)?zy(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new qf("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Sa!==0){var l=new FormData(s,r);Im(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=new FormData(s,r),Im(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Xu=0;Xu<Tm.length;Xu++)Wu=Tm[Xu],Fy=Wu.toLowerCase(),Hy=Wu[0].toUpperCase()+Wu.slice(1),Wi(Fy,"on"+Hy);var Wu,Fy,Hy,Xu;Wi(Jx,"onAnimationEnd");Wi(Kx,"onAnimationIteration");Wi(Qx,"onAnimationStart");Wi("dblclick","onDoubleClick");Wi("focusin","onFocus");Wi("focusout","onBlur");Wi(gA,"onTransitionRun");Wi(vA,"onTransitionStart");Wi(_A,"onTransitionCancel");Wi(jx,"onTransitionEnd");Ao("onMouseEnter",["mouseout","mouseover"]);Ao("onMouseLeave",["mouseout","mouseover"]);Ao("onPointerEnter",["pointerout","pointerover"]);Ao("onPointerLeave",["pointerout","pointerover"]);Sr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Sr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Sr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Sr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Sr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Sr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var rc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),rw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(rc));function zM(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(u){xf(u)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(u){xf(u)}s.currentTarget=null,a=l}}}}function re(e,t){var n=t[O_];n===void 0&&(n=t[O_]=new Set);var i=e+"__bubble";n.has(i)||(FM(t,e,2,!1),n.add(i))}function em(e,t,n){var i=0;t&&(i|=4),FM(n,e,i,t)}var qu="_reactListening"+Math.random().toString(36).slice(2);function o0(e){if(!e[qu]){e[qu]=!0,Nx.forEach(function(n){n!=="selectionchange"&&(rw.has(n)||em(n,!1,e),em(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[qu]||(t[qu]=!0,em("selectionchange",!1,t))}}function FM(e,t,n,i){switch(cb(t)){case 2:var s=jw;break;case 8:s=$w;break;default:s=p0}n=s.bind(null,t,n,e),s=void 0,!xm||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function nm(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=ar(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}zx(function(){var c=a,u=bg(n),p=[];t:{var f=$x.get(e);if(f!==void 0){var d=qf,v=e;switch(e){case"keypress":if(ju(n)===0)break t;case"keydown":case"keyup":d=qE;break;case"focusin":v="focus",d=zp;break;case"focusout":v="blur",d=zp;break;case"beforeblur":case"afterblur":d=zp;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=V_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=OE;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=QE;break;case Jx:case Kx:case Qx:d=BE;break;case jx:d=$E;break;case"scroll":case"scrollend":d=LE;break;case"wheel":d=eA;break;case"copy":case"cut":case"paste":d=FE;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=X_;break;case"submit":d=JE;break;case"toggle":case"beforetoggle":d=iA}var S=(t&4)!==0,g=!S&&(e==="scroll"||e==="scrollend"),h=S?f!==null?f+"Capture":null:f;S=[];for(var m=c,y;m!==null;){var x=m;if(y=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||y===null||h===null||(x=jl(m,h),x!=null&&S.push(oc(m,x,y))),g)break;m=m.return}0<S.length&&(f=new d(f,v,null,n,u),p.push({event:f,listeners:S}))}}if((t&7)===0){t:{if(d=e==="mouseover"||e==="pointerover",f=e==="mouseout"||e==="pointerout",d&&n!==ym&&(v=n.relatedTarget||n.fromElement)&&(ar(v)||v[zo]))break t;(f||d)&&(v=u.window===u?u:(d=u.ownerDocument)?d.defaultView||d.parentWindow:window,f?(d=n.relatedTarget||n.toElement,f=c,d=d?ar(d):null,d!==null&&(g=dc(d),S=d.tag,d!==g||S!==5&&S!==27&&S!==6)&&(d=null)):(f=null,d=c),f!==d&&(S=V_,x="onMouseLeave",h="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(S=X_,x="onPointerLeave",h="onPointerEnter",m="pointer"),g=f==null?v:Il(f),y=d==null?v:Il(d),v=new S(x,m+"leave",f,n,u),v.target=g,v.relatedTarget=y,x=null,ar(u)===c&&(S=new S(h,m+"enter",d,n,u),S.target=y,S.relatedTarget=g,x=S),g=x,S=f&&d?om(f,d,ow):null,f!==null&&Gy(p,v,f,S,!1),d!==null&&g!==null&&Gy(p,g,d,S,!0)))}t:{if(f=c?Il(c):window,d=f.nodeName&&f.nodeName.toLowerCase(),d==="select"||d==="input"&&f.type==="file")var E=Z_;else if(Y_(f))if(Xx)E=dA;else{E=fA;var A=uA}else d=f.nodeName,!d||d.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?c&&Mg(c.elementType)&&(E=Z_):E=hA;if(E&&(E=E(e,c))){kx(p,E,n,u);break t}A&&A(e,f,c)}switch(A=c?Il(c):window,e){case"focusin":(Y_(A)||A.contentEditable==="true")&&(oo=A,Mm=c,Hl=null);break;case"focusout":Hl=Mm=oo=null;break;case"mousedown":bm=!0;break;case"contextmenu":case"mouseup":case"dragend":bm=!1,j_(p,n,u);break;case"selectionchange":if(mA)break;case"keydown":case"keyup":j_(p,n,u)}var _;if(Ag)t:{switch(e){case"compositionstart":var T="onCompositionStart";break t;case"compositionend":T="onCompositionEnd";break t;case"compositionupdate":T="onCompositionUpdate";break t}T=void 0}else ro?Gx(e,n)&&(T="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&(Hx&&n.locale!=="ko"&&(ro||T!=="onCompositionStart"?T==="onCompositionEnd"&&ro&&(_=Fx()):(va=u,Tg="value"in va?va.value:va.textContent,ro=!0)),A=Gf(c,T),0<A.length&&(T=new k_(T,e,null,n,u),p.push({event:T,listeners:A}),_?T.data=_:(_=Vx(n),_!==null&&(T.data=_)))),(_=aA?rA(e,n):oA(e,n))&&(T=Gf(c,"onBeforeInput"),0<T.length&&(A=new k_("onBeforeInput","beforeinput",null,n,u),p.push({event:A,listeners:T}),A.data=_)),aw(p,e,c,n,u)}zM(p,t)})}function oc(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Gf(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=jl(e,n),s!=null&&i.unshift(oc(e,s,a)),s=jl(e,t),s!=null&&i.push(oc(e,s,a))),e.tag===3)return i;e=e.return}return[]}function ow(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Gy(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=jl(n,a),c!=null&&r.unshift(oc(n,c,l))):s||(c=jl(n,a),c!=null&&r.push(oc(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var lw=/\r\n?/g,cw=/\u0000|\uFFFD/g;function Vy(e){return(typeof e=="string"?e:""+e).replace(lw,`
`).replace(cw,"")}function HM(e,t){return t=Vy(t),Vy(e)===t}function be(e,t,n,i,s,a){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||wo(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&wo(e,""+i);else return;break;case"className":Lu(e,"class",i);break;case"tabIndex":Lu(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Lu(e,n,i);break;case"style":Bx(e,i,a);return;case"data":if(t!=="object"){Lu(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Ku(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&be(e,t,"name",s.name,s,null),be(e,t,"formEncType",s.formEncType,s,null),be(e,t,"formMethod",s.formMethod,s,null),be(e,t,"formTarget",s.formTarget,s,null)):(be(e,t,"encType",s.encType,s,null),be(e,t,"method",s.method,s,null),be(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Ku(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=hs);return;case"onScroll":i!=null&&re("scroll",e);return;case"onScrollEnd":i!=null&&re("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(at(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(at(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Ku(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":re("beforetoggle",e),re("toggle",e),Ju(e,"popover",i);break;case"xlinkActuate":Ls(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Ls(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Ls(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Ls(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Ls(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Ls(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Ls(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Ls(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Ls(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Ju(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=NE.get(n)||n,Ju(e,n,i);else return}me=!0}function rg(e,t,n,i,s,a){switch(n){case"style":Bx(e,i,a);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(at(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(at(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")wo(e,i);else if(typeof i=="number"||typeof i=="bigint")wo(e,""+i);else return;break;case"onScroll":i!=null&&re("scroll",e);return;case"onScrollEnd":i!=null&&re("scrollend",e);return;case"onClick":i!=null&&(e.onclick=hs);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Dx.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),a=n.slice(2,s?n.length-7:void 0),t=e[Qn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(a,t,s),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,s);break t}me=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):Ju(e,n,i)}return}me=!0}function Sn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":re("error",e),re("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(at(137,t));default:be(e,t,a,r,n,null)}}s&&be(e,t,"srcSet",n.srcSet,n,null),i&&be(e,t,"src",n.src,n,null);return;case"input":re("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"name":s=u;break;case"type":r=u;break;case"checked":l=u;break;case"defaultChecked":c=u;break;case"value":a=u;break;case"defaultValue":o=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(at(137,t));break;default:be(e,t,i,u,n,null)}}Ox(e,a,o,l,c,r,s,!1);return;case"select":re("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:be(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?go(e,!!i,t,!1):n!=null&&go(e,!!i,n,!0);return;case"textarea":re("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(at(91));break;default:be(e,t,r,o,n,null)}Px(e,i,s,a);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":be(e,t,l,i,n,null));return;case"dialog":re("beforetoggle",e),re("toggle",e),re("cancel",e),re("close",e);break;case"iframe":case"object":re("load",e);break;case"video":case"audio":for(i=0;i<rc.length;i++)re(rc[i],e);break;case"image":re("error",e),re("load",e);break;case"details":re("toggle",e);break;case"embed":case"source":case"link":re("error",e),re("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(at(137,t));default:be(e,t,c,i,n,null)}return;default:if(Mg(t)){for(u in n)n.hasOwnProperty(u)&&(i=n[u],i!==void 0&&rg(e,t,u,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&be(e,t,o,i,n,null))}var uw={};function fw(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,u=null;for(d in n){var p=n[d];if(n.hasOwnProperty(d)&&p!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(d)||be(e,t,d,null,i,p)}}for(var f in i){var d=i[f];if(p=n[f],i.hasOwnProperty(f)&&(d!=null||p!=null))switch(f){case"type":d!==p&&(me=!0),a=d;break;case"name":d!==p&&(me=!0),s=d;break;case"checked":d!==p&&(me=!0),c=d;break;case"defaultChecked":d!==p&&(me=!0),u=d;break;case"value":d!==p&&(me=!0),r=d;break;case"defaultValue":d!==p&&(me=!0),o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(at(137,t));break;default:d!==p&&be(e,t,f,d,i,p)}}_m(e,r,o,l,c,u,a,s);return;case"select":d=r=o=f=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":d=l;default:i.hasOwnProperty(a)||be(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":a!==l&&(me=!0),f=a;break;case"defaultValue":a!==l&&(me=!0),o=a;break;case"multiple":a!==l&&(me=!0),r=a;default:a!==l&&be(e,t,s,a,i,l)}t=o,n=r,i=d,f!=null?go(e,!!n,f,!1):!!i!=!!n&&(t!=null?go(e,!!n,t,!0):go(e,!!n,n?[]:"",!1));return;case"textarea":d=f=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:be(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":s!==a&&(me=!0),f=s;break;case"defaultValue":s!==a&&(me=!0),d=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(at(91));break;default:s!==a&&be(e,t,r,s,i,a)}Ix(e,f,d);return;case"option":for(var v in n)f=n[v],n.hasOwnProperty(v)&&f!=null&&!i.hasOwnProperty(v)&&(v==="selected"?e.selected=!1:be(e,t,v,null,i,f));for(l in i)f=i[l],d=n[l],i.hasOwnProperty(l)&&f!==d&&(f!=null||d!=null)&&(l==="selected"?(f!==d&&(me=!0),e.selected=f&&typeof f!="function"&&typeof f!="symbol"):be(e,t,l,f,i,d));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)f=n[S],n.hasOwnProperty(S)&&f!=null&&!i.hasOwnProperty(S)&&be(e,t,S,null,i,f);for(c in i)if(f=i[c],d=n[c],i.hasOwnProperty(c)&&f!==d&&(f!=null||d!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(at(137,t));break;default:be(e,t,c,f,i,d)}return;default:if(Mg(t)){for(var g in n)f=n[g],n.hasOwnProperty(g)&&f!==void 0&&!i.hasOwnProperty(g)&&rg(e,t,g,void 0,i,f);for(u in i)f=i[u],d=n[u],!i.hasOwnProperty(u)||f===d||f===void 0&&d===void 0||rg(e,t,u,f,i,d);return}}for(var h in n)f=n[h],n.hasOwnProperty(h)&&f!=null&&!i.hasOwnProperty(h)&&be(e,t,h,null,i,f);for(p in i)f=i[p],d=n[p],!i.hasOwnProperty(p)||f===d||f==null&&d==null||be(e,t,p,f,i,d)}function ky(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function hw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],a=s.transferSize,r=s.initiatorType,o=s.duration;if(a&&o&&ky(r)){for(r=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var u=l.transferSize,p=l.initiatorType;u&&ky(p)&&(l=l.responseEnd,r+=u*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(a+r)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var og=null,lg=null;function lc(e){return e.nodeType===9?e:e.ownerDocument}function Xy(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function GM(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function VM(e,t,n,i){return n=lc(n).createElement(e),n[vn]=i,n[Qn]=t,Sn(n,e,t),fn(n),n}function cg(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var im=null;function dw(){var e=window.event;return e&&e.type==="popstate"?e===im?!1:(im=e,!0):(im=null,!1)}var l0=typeof setTimeout=="function"?setTimeout:void 0,pw=typeof clearTimeout=="function"?clearTimeout:void 0,Wy=typeof Promise=="function"?Promise:void 0,qy=typeof requestAnimationFrame=="function"?requestAnimationFrame:l0,mw=typeof queueMicrotask=="function"?queueMicrotask:typeof Wy<"u"?function(e){return Wy.resolve(null).then(e).catch(gw)}:l0;function gw(e){setTimeout(function(){throw e})}function za(e){return e==="head"}function Yy(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),Bo(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")am(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,am(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[vc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&am(e.ownerDocument.body);n=s}while(n);Bo(t)}function Zy(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function kM(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var s=i=0;s<t.length;s++){var a=t[s];0<a.width&&0<a.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function XM(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function WM(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function ug(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return WM(t,n,e)}function vw(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return WM(t,n,e)}function _w(e){return e.documentElement.clientHeight}function yw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function xw(e,t,n,i,s,a,r,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var u=c.startViewTransition({update:function(){var f=c.defaultView,d=f.navigation&&f.navigation.transition,v=c.fonts.status;i();var S=[];if(v==="loaded"&&(_w(c),c.fonts.status==="loading"&&S.push(c.fonts.ready)),v=S.length,e!==null)for(var g=e.suspenseyImages,h=0,m=0;m<g.length;m++){var y=g[m];if(!y.complete){var x=y.getBoundingClientRect();if(0<x.bottom&&0<x.right&&x.top<f.innerHeight&&x.left<f.innerWidth){if(h+=ib(y),h>hf){S.length=v;break}y=new Promise(yw.bind(y)),S.push(y)}}}if(0<S.length)return f=Promise.race([Promise.all(S),new Promise(function(E){return setTimeout(E,500)})]).then(s,s),(d?Promise.allSettled([d.finished,f]):f).then(a,a);if(s(),d)return d.finished.then(a,a);a()},types:n});c.__reactViewTransition=u;var p=[];return u.ready.then(function(){for(var f=c.documentElement.getAnimations({subtree:!0}),d=0;d<f.length;d++){var v=f[d],S=v.effect,g=S.pseudoElement;if(g!=null&&g.startsWith("::view-transition")){p.push(v),v=S.getKeyframes();for(var h=g=void 0,m=!0,y=0;y<v.length;y++){var x=v[y],E=x.width;if(g===void 0)g=E;else if(g!==E){m=!1;break}if(E=x.height,h===void 0)h=E;else if(h!==E){m=!1;break}delete x.width,delete x.height,x.transform==="none"&&delete x.transform}m&&g!==void 0&&h!==void 0&&(S.setKeyframes(v),m=getComputedStyle(S.target,S.pseudoElement),m.width!==g||m.height!==h)&&(m=v[0],m.width=g,m.height=h,m=v[v.length-1],m.width=g,m.height=h,S.setKeyframes(v))}}r()},function(f){c.__reactViewTransition===u&&(c.__reactViewTransition=null);try{typeof f=="object"&&f!==null&&f.name==="InvalidStateError"&&(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null),f!==null&&l(f)}finally{i(),s(),r()}}),u.finished.finally(function(){for(var f=0;f<p.length;f++)p[f].cancel();c.__reactViewTransition===u&&(c.__reactViewTransition=null),o()}),u}catch{return i(),s(),r(),null}}function rr(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}rr.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Ce({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};rr.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],s=0;s<n.length;s++){var a=n[s].effect;a!==null&&a.target===e&&a.pseudoElement===t&&i.push(n[s])}return i};rr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function qM(e){return{name:e,group:new rr("group",e),imagePair:new rr("image-pair",e),old:new rr("old",e),new:new rr("new",e)}}function fi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}fi.prototype.addEventListener=function(e,t,n){var i=null,s=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(YM(a,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(s=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",s,{once:!0}),s=i.removeEventListener.bind(i,"abort",s)),i=Uo(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:s}),Kn(this._fragmentFiber.child,!1,Sw,e,o,i)}this._eventListeners=a}};function Sw(e,t,n,i){return en(e).addEventListener(t,n,i),!1}fi.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=YM(i,e,t,n),t!==-1)){var s=i[t];n=s.attachedListener;var a=s.cleanup;s=Uo(s.optionsOrUseCapture),Kn(this._fragmentFiber.child,!1,Mw,e,n,s),i.splice(t,1),a!==null&&a()}};function Mw(e,t,n,i){return en(e).removeEventListener(t,n,i),!1}function Uo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Jy(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function YM(e,t,n,i){if(e.length===0)return-1;i=Jy(i);for(var s=0;s<e.length;s++){var a=e[s];if(a.type===t&&a.listener===n&&Jy(a.optionsOrUseCapture)===i)return s}return-1}fi.prototype.dispatchEvent=function(e){var t=xr(this._fragmentFiber);if(t===null)return!0;t=en(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var s=0;s<n.length;s++){var a=n[s];i.addEventListener(a.type,a.attachedListener,Uo(a.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(s=0;s<n.length;s++)a=n[s],i.removeEventListener(a.type,a.attachedListener,Uo(a.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};fi.prototype.focus=function(e){Kn(this._fragmentFiber.child,!0,ZM,e,void 0,void 0)};function ZM(e,t){return e.tag===6?!1:(e=en(e),Ow(e,t))}fi.prototype.focusLast=function(e){var t=[];Kn(this._fragmentFiber.child,!0,c0,t,void 0,void 0);for(var n=t.length-1;0<=n&&!ZM(t[n],e);n--);};function c0(e,t){return t.push(e),!1}fi.prototype.blur=function(){var e=xr(this._fragmentFiber);e!==null&&(e=en(e),e=lc(e).activeElement,e!==null&&Kn(this._fragmentFiber.child,!1,bw,e,void 0,void 0))};function bw(e,t){return e.tag===6?!1:(e=en(e),e===t||e.contains(t)?(t.blur(),!0):!1)}fi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Kn(this._fragmentFiber.child,!1,Tw,e,void 0,void 0)};function Tw(e,t){return e.tag===6||(e=en(e),t.observe(e)),!1}fi.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Kn(this._fragmentFiber.child,!1,Ew,e,void 0,void 0);for(var n=t=0;n<ki.length;n++){var i=ki[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):ki[t++]=i}ki.length=t}};function Ew(e,t){return e.tag===6||(e=en(e),t.unobserve(e)),!1}var ki=[],sm=!1;function Aw(e,t,n){ki.push({fragmentInstance:e,observer:t,instance:n}),sm||(sm=!0,Iw(function(){sm=!1;var i=ki;ki=[];for(var s=0;s<i.length;s++){var a=i[s];a.observer.unobserve(a.instance)}}))}fi.prototype.getClientRects=function(){var e=[];return Kn(this._fragmentFiber.child,!1,ww,e,void 0,void 0),e};function ww(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=en(e),t.push.apply(t,e.getClientRects());return!1}fi.prototype.getRootNode=function(e){var t=xr(this._fragmentFiber);return t===null?this:en(t).getRootNode(e)};fi.prototype.compareDocumentPosition=function(e){var t=xr(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Kn(this._fragmentFiber.child,!1,c0,n,void 0,void 0);var i=en(t);if(n.length===0){if(n=i,R_(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var s=i=n.compareDocumentPosition(e);return n===e?s=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=gx(t)[1],n===null?s=Node.DOCUMENT_POSITION_PRECEDING:(e=en(n).compareDocumentPosition(e),s=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=en(n[0]),s=en(n[n.length-1]);var a=R_(this._fragmentFiber)?t.parentElement:i;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=s.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&a&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||a&&s===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!a&&s===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Rw(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Rw(e,t,n,i,s){var a=ar(s);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)t:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break t}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=s.ownerDocument,s===a||s===a.documentElement||s===a.body;t:{for(a=t,t=xr(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break t}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=om(n,a,C_),t===null?t=!1:(Kn(t,!0,sE,a,n),a=no,no=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===i)&&(t=om(i,a,C_),t===null?t=!1:(Kn(t,!0,aE,a,i),a=no,rm=no=null,t=a!==null)),t):!1}function Ky(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}fi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(at(566));var t=[];Kn(this._fragmentFiber.child,!1,c0,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=gx(this._fragmentFiber);if(i=n?i[1]||i[0]||xr(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=en(i),Ky(e,n);return}if(i=en(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var s=t[i];s.tag===6?(s=en(s),Ky(s,n)):en(s).scrollIntoView(e),i+=n?-1:1}};function Cw(e,t){return e=en(e),JM(e,t),!1}function JM(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function KM(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.addEventListener(s.type,s.attachedListener,Uo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){for(var r=0,o=0;o<ki.length;o++){var l=ki[o];(l.fragmentInstance!==t||l.observer!==a||l.instance!==e)&&(ki[r++]=l)}ki.length=r,a.observe(e)}),JM(e,t))}function Nw(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.removeEventListener(s.type,s.attachedListener,Uo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){typeof a.rootMargin=="string"?Aw(t,a,e):a.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function fg(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":fg(n),Wf(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Dw(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[vc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=Ni(e.nextSibling),e===null)break}return null}function Lw(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ni(e.nextSibling),e===null))return null;return e}function QM(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ni(e.nextSibling),e===null))return null;return e}function hg(e){return e.data==="$?"||e.data==="$~"}function u0(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Uw(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Ni(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var dg=null;function Qy(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Ni(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function jy(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Ow(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function Iw(e){qy(function(){qy(function(t){return e(t)})})}function jM(e,t,n){switch(t=lc(n),e){case"html":if(e=t.documentElement,!e)throw Error(at(452));return e;case"head":if(e=t.head,!e)throw Error(at(453));return e;case"body":if(e=t.body,!e)throw Error(at(454));return e;default:throw Error(at(451))}}function $M(e,t,n){for(var i in n){var s=n[i];n.hasOwnProperty(i)&&s!=null&&be(e,t,i,null,uw,s)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===hs&&(e.onclick=null),Wf(e)}function am(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Wf(e)}var Di=new Map,$y=new Set;function cc(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var qs=_e.d;_e.d={f:Pw,r:Bw,D:zw,C:Fw,L:Hw,m:Gw,X:kw,S:Vw,M:Xw};function Pw(){var e=qs.f(),t=ah();return e||t}function Bw(e){var t=Fo(e);t!==null&&t.tag===5&&t.type==="form"?BS(t):qs.r(e)}var ko=typeof document>"u"?null:document;function tb(e,t,n){var i=ko;if(i&&typeof t=="string"&&t){var s=wi(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),$y.has(s)||($y.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),Sn(t,"link",e),fn(t),i.head.appendChild(t)))}}function zw(e){qs.D(e),tb("dns-prefetch",e,null)}function Fw(e,t){qs.C(e,t),tb("preconnect",e,t)}function Hw(e,t,n){qs.L(e,t,n);var i=ko;if(i&&e&&t){var s='link[rel="preload"][as="'+wi(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+wi(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+wi(n.imageSizes)+'"]')):s+='[href="'+wi(e)+'"]';var a=s;switch(t){case"style":a=Oo(e);break;case"script":a=Xo(e)}if(!(Di.has(a)||(e=Ce({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Di.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(bc(a))||t==="script"&&i.querySelector(Tc(a))))){var r=i.createElement("link");Sn(r,"link",e),t==="style"&&(r[yf]=!0,r.onload=r.onerror=function(){Cx(r)}),fn(r),i.head.appendChild(r)}}}function Gw(e,t){qs.m(e,t);var n=ko;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+wi(i)+'"][href="'+wi(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Xo(e)}if(!Di.has(a)&&(e=Ce({rel:"modulepreload",href:e},t),Di.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Tc(a)))return}i=n.createElement("link"),Sn(i,"link",e),fn(i),n.head.appendChild(i)}}}function Vw(e,t,n){qs.S(e,t,n);var i=ko;if(i&&e){var s=mo(i).hoistableStyles,a=Oo(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(bc(a)))o.loading=5;else{e=Ce({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Di.get(a))&&f0(e,n);var l=r=i.createElement("link");fn(l),Sn(l,"link",e),l._p=new Promise(function(c,u){l.onload=c,l.onerror=u}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,uf(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function kw(e,t){qs.X(e,t);var n=ko;if(n&&e){var i=mo(n).hoistableScripts,s=Xo(e),a=i.get(s);a||(a=n.querySelector(Tc(s)),a||(e=Ce({src:e,async:!0},t),(t=Di.get(s))&&h0(e,t),a=n.createElement("script"),fn(a),Sn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Xw(e,t){qs.M(e,t);var n=ko;if(n&&e){var i=mo(n).hoistableScripts,s=Xo(e),a=i.get(s);a||(a=n.querySelector(Tc(s)),a||(e=Ce({src:e,async:!0,type:"module"},t),(t=Di.get(s))&&h0(e,t),a=n.createElement("script"),fn(a),Sn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function tx(e,t,n,i){var s=(s=Ma.current)?cc(s):null;if(!s)throw Error(at(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Oo(n.href),t=mo(s).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Oo(n.href);var a=mo(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(bc(e)))?a._p||(r.instance=a,r.state.loading=5):(a=Di.get(e),a||(a={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Di.set(e,a)),Ww(s,e,a,r.state))),t&&i===null)throw Error(at(528,""));return r}if(t&&i!==null)throw Error(at(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Xo(n),t=mo(s).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(at(444,e))}}function Oo(e){return'href="'+wi(e)+'"'}function bc(e){return'link[rel="stylesheet"]['+e+"]"}function eb(e){return Ce({},e,{"data-precedence":e.precedence,precedence:null})}function Ww(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[yf]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[yf]=!0,t.onload=t.onerror=Cx.bind(null,t),Sn(t,"link",n),fn(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Xo(e){return'[src="'+wi(e)+'"]'}function Tc(e){return"script[async]"+e}function ex(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+wi(n.href)+'"]');if(i)return t.instance=i,fn(i),i;var s=Ce({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),fn(i),Sn(i,"style",s),uf(i,n.precedence,e),t.instance=i;case"stylesheet":s=Oo(n.href);var a=e.querySelector(bc(s));if(a)return t.state.loading|=4,t.instance=a,fn(a),a;i=eb(n),(s=Di.get(s))&&f0(i,s),a=(e.ownerDocument||e).createElement("link"),fn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Sn(a,"link",i),t.state.loading|=4,uf(a,n.precedence,e),t.instance=a;case"script":return a=Xo(n.src),(s=e.querySelector(Tc(a)))?(t.instance=s,fn(s),s):(i=n,(s=Di.get(a))&&(i=Ce({},n),h0(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),fn(s),Sn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(at(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,uf(i,n.precedence,e));return t.instance}function uf(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function f0(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function h0(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var ff=null;function nx(e,t,n){if(ff===null){var i=new Map,s=ff=new Map;s.set(n,i)}else s=ff,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[vc]||a[vn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function pg(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function qw(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function ix(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function nb(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function ib(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function sx(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=ib(t),e.suspenseyImages.push(t)),e=Jw.bind(e),t.decode().then(e,e))}function Yw(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=Oo(i.href),a=t.querySelector(bc(s));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=uc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,fn(a);return}a=t.ownerDocument||t,i=eb(i),(s=Di.get(s))&&f0(i,s),a=a.createElement("link"),fn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Sn(a,"link",i),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=uc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var hf=0;function Zw(e,t){return e.stylesheets&&e.count===0&&df(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&df(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+t);0<e.imgBytes&&hf===0&&(hf=62500*hw());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&df(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>hf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function sb(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)df(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function uc(){this.count--,sb(this)}function Jw(){this.imgCount--,sb(this)}var Vf=null;function df(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Vf=new Map,t.forEach(Kw,e),Vf=null,uc.call(e))}function Kw(e,t){if(!(t.state.loading&4)){var n=Vf.get(e);if(n)var i=n.get(null);else{n=new Map,Vf.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=uc.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var Io={$$typeof:fs,Provider:null,Consumer:null,_currentValue:or,_currentValue2:or,_threadCount:0};function Qw(e,t,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Up(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Up(0),this.hiddenUpdates=Up(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function ab(e,t,n,i,s,a,r,o,l,c,u,p){return e=new Qw(e,t,n,r,l,c,u,p,o),t=1,a===!0&&(t|=24),a=Zn(3,null,null,t),e.current=a,a.stateNode=e,t=Lg(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},Ig(a),e}function rb(e){return e?(e=uo,e):uo}function ob(e,t,n,i,s,a){s=rb(s),i.context===null?i.context=s:i.pendingContext=s,i=Ta(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=Ea(e,i,t),n!==null&&(Jn(n,e,t),Vl(n,e,t))}function ax(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function d0(e,t){ax(e,t),(e=e.alternate)&&ax(e,t)}function lb(e){if(e.tag===13||e.tag===31){var t=br(e,67108864);t!==null&&Jn(t,e,67108864),d0(e,67108864)}}function rx(e){if(e.tag===13||e.tag===31){var t=ci();t=xg(t);var n=br(e,t);n!==null&&Jn(n,e,t),d0(e,t)}}var Po=!0;function jw(e,t,n,i){var s=Xt.T;Xt.T=null;var a=_e.p;try{_e.p=2,p0(e,t,n,i)}finally{_e.p=a,Xt.T=s}}function $w(e,t,n,i){var s=Xt.T;Xt.T=null;var a=_e.p;try{_e.p=8,p0(e,t,n,i)}finally{_e.p=a,Xt.T=s}}function p0(e,t,n,i){if(Po){var s=mg(i);if(s===null)nm(e,t,i,kf,n),ox(e,i);else if(eR(s,e,t,n,i))i.stopPropagation();else if(ox(e,i),t&4&&-1<tR.indexOf(e)){for(;s!==null;){var a=Fo(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=nr(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-li(r);o.entanglements[1]|=l,r&=~l}ys(a),(ve&6)===0&&(Bf=ri()+500,Mc(0,!1))}}break;case 31:case 13:o=br(a,2),o!==null&&Jn(o,a,2),ah(),d0(a,2)}if(a=mg(i),a===null&&nm(e,t,i,kf,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else nm(e,t,i,null,n)}}function mg(e){return e=bg(e),m0(e)}var kf=null;function m0(e){if(kf=null,e=ar(e),e!==null){var t=dc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=dx(t),e!==null)return e;e=null}else if(n===31){if(e=px(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return kf=e,null}function cb(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(pE()){case xx:return 2;case Sx:return 8;case _f:case mE:return 32;case Mx:return 268435456;default:return 32}default:return 32}}var gg=!1,Ca=null,Na=null,Da=null,fc=new Map,hc=new Map,ma=[],tR="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ox(e,t){switch(e){case"focusin":case"focusout":Ca=null;break;case"dragenter":case"dragleave":Na=null;break;case"mouseover":case"mouseout":Da=null;break;case"pointerover":case"pointerout":fc.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":hc.delete(t.pointerId)}}function Dl(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Fo(t),t!==null&&lb(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function eR(e,t,n,i,s){switch(t){case"focusin":return Ca=Dl(Ca,e,t,n,i,s),!0;case"dragenter":return Na=Dl(Na,e,t,n,i,s),!0;case"mouseover":return Da=Dl(Da,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return fc.set(a,Dl(fc.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,hc.set(a,Dl(hc.get(a)||null,e,t,n,i,s)),!0}return!1}function ub(e){var t=ar(e.target);if(t!==null){var n=dc(t);if(n!==null){if(t=n.tag,t===13){if(t=dx(n),t!==null){e.blockedOn=t,U_(e.priority,function(){rx(n)});return}}else if(t===31){if(t=px(n),t!==null){e.blockedOn=t,U_(e.priority,function(){rx(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function pf(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=mg(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);ym=i,n.target.dispatchEvent(i),ym=null}else return t=Fo(n),t!==null&&lb(t),e.blockedOn=n,!1;t.shift()}return!0}function lx(e,t,n){pf(e)&&n.delete(t)}function nR(){gg=!1,Ca!==null&&pf(Ca)&&(Ca=null),Na!==null&&pf(Na)&&(Na=null),Da!==null&&pf(Da)&&(Da=null),fc.forEach(lx),hc.forEach(lx)}function Yu(e,t){e.blockedOn===t&&(e.blockedOn=null,gg||(gg=!0,nn.unstable_scheduleCallback(nn.unstable_NormalPriority,nR)))}var Zu=null;function cx(e){Zu!==e&&(Zu=e,nn.unstable_scheduleCallback(nn.unstable_NormalPriority,function(){Zu===e&&(Zu=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(m0(i||n)===null)continue;break}var a=Fo(n);a!==null&&(e.splice(t,3),t-=3,Im(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function Bo(e){function t(l){return Yu(l,e)}Ca!==null&&Yu(Ca,e),Na!==null&&Yu(Na,e),Da!==null&&Yu(Da,e),fc.forEach(t),hc.forEach(t);for(var n=0;n<ma.length;n++){var i=ma[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<ma.length&&(n=ma[0],n.blockedOn===null);)ub(n),n.blockedOn===null&&ma.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[Qn]||null;if(typeof a=="function")r||cx(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[Qn]||null)o=r.formAction;else if(m0(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),cx(n)}}}function fb(){function e(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function g0(e){this._internalRoot=e}lh.prototype.render=g0.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(at(409));var n=t.current,i=ci();ob(n,i,e,t,null,null)};lh.prototype.unmount=g0.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;ob(e.current,2,null,e,null,null),ah(),t[zo]=null}};function lh(e){this._internalRoot=e}lh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Rx();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ma.length&&t!==0&&t<ma[n].priority;n++);ma.splice(n,0,e),n===0&&ub(e)}};var ux=fx.version;if(ux!=="19.3.1")throw Error(at(527,ux,"19.3.1"));_e.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(at(188)):(e=Object.keys(e).join(","),Error(at(268,e)));return e=iE(t),e=e!==null?mx(e):null,e=e===null?null:e.stateNode,e};var iR={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Xt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ll=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ll.isDisabled&&Ll.supportsFiber))try{pc=Ll.inject(iR),oi=Ll}catch{}var Ll;ch.createRoot=function(e,t){if(!hx(e))throw Error(at(299));var n=!1,i="",s=WS,a=qS,r=YS;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=ab(e,1,!1,null,null,n,i,null,s,a,r,fb),e[zo]=t.current,o0(e),new g0(t)};ch.hydrateRoot=function(e,t,n){if(!hx(e))throw Error(at(299));var i=!1,s="",a=WS,r=qS,o=YS,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=ab(e,1,!0,t,n??null,i,s,l,a,r,o,fb),t.context=rb(null),n=t.current,i=ci(),i=xg(i),s=Ta(i),s.callback=null,Ea(n,s,i),n=i,t.current.lanes=n,gc(t,n),ys(t),e[zo]=t.current,o0(e),new lh(t)};ch.version="19.3.1"});var mb=ss((NL,pb)=>{"use strict";function db(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(db)}catch(e){console.error(e)}}db(),pb.exports=hb()});var yT=ss(hp=>{"use strict";var tL=Symbol.for("react.transitional.element"),eL=Symbol.for("react.fragment");function _T(e,t,n){var i=null;if(n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),"key"in t){n={};for(var s in t)s!=="key"&&(n[s]=t[s])}else n=t;return t=n.ref,{$$typeof:tL,type:e,key:i,ref:t!==void 0?t:null,props:n}}hp.Fragment=eL;hp.jsx=_T;hp.jsxs=_T});var yu=ss((oP,xT)=>{"use strict";xT.exports=yT()});var AT=Wr(mb(),1);var yi=Wr(Au(),1);var kb=0,Q0=1,Xb=2;var ru=1,Wb=2,pl=3,Ka=0,kn=1,Bi=2,Ir=0,ml=1,j0=2,$0=3,tv=4,qb=5;var Pr=100,Yb=101,Zb=102,Jb=103,Kb=104,Qb=200,jb=201,$b=202,t1=203,ev=204,nv=205,e1=206,n1=207,i1=208,s1=209,a1=210,r1=211,o1=212,l1=213,c1=214,Oh=0,Ih=1,Ph=2,al=3,Bh=4,zh=5,Fh=6,Hh=7,iv=0,u1=1,f1=2,As=0,sv=1,av=2,rv=3,ov=4,lv=5,cv=6,uv=7;var fv=300,Br=301,gl=302,_d=303,yd=304,Gh=1e3,Ms=1001,Vh=1002,pn=1003,h1=1004;var ou=1005;var Hn=1006,xd=1007;var na=1008;var _i=1009,hv=1010,dv=1011,vl=1012,Sd=1013,ji=1014,$i=1015,ts=1016,Md=1017,bd=1018,zr=1020,pv=35902,mv=35899,gv=1021,vv=1022,es=1023,$s=1026,ia=1027,_v=1028,Td=1029,Qa=1030,Ed=1031;var Ad=1033,lu=33776,cu=33777,uu=33778,fu=33779,wd=35840,Rd=35841,Cd=35842,Nd=35843,Dd=36196,Ld=37492,Ud=37496,Od=37488,Id=37489,hu=37490,Pd=37491,Bd=37808,zd=37809,Fd=37810,Hd=37811,Gd=37812,Vd=37813,kd=37814,Xd=37815,Wd=37816,qd=37817,Yd=37818,Zd=37819,Jd=37820,Kd=37821,Qd=36492,jd=36494,$d=36495,tp=36283,ep=36284,du=36285,np=36286;var Uc=2300,kh=2301,Lh=2302,G0=2303,V0=2400,k0=2401,X0=2402;var d1=3200;var yv=0,p1=1,sa="",Ln="srgb",Oc="srgb-linear",Ic="linear",xe="srgb";var Uh=7680;var m1=519,g1=512,v1=513,_1=514,xv=515,y1=516,x1=517,Sv=518,Mv=519,S1=35044;var bv="300 es",Ui=2e3,Pc=2001;function sR(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function aR(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Bc(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function M1(){let e=Bc("canvas");return e.style.display="block",e}var gb={},rl=null;function Tv(...e){let t="THREE."+e.shift();rl?rl("log",t,...e):console.log(t,...e)}function b1(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Vt(...e){e=b1(e);let t="THREE."+e.shift();if(rl)rl("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Wt(...e){e=b1(e);let t="THREE."+e.shift();if(rl)rl("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Nc(...e){let t=e.join(" ");t in gb||(gb[t]=!0,Vt(...e))}function T1(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var E1={[Oh]:Oh,[Ph]:Fh,[Bh]:Bh,[al]:zh,[Ih]:Ih,[Fh]:Ph,[Hh]:Hh,[zh]:al},bs=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var v0=Math.PI/180,Xh=180/Math.PI;function _l(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[e&255]+Nn[e>>8&255]+Nn[e>>16&255]+Nn[e>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[n&63|128]+Nn[n>>8&255]+"-"+Nn[n>>16&255]+Nn[n>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function le(e,t,n){return Math.max(t,Math.min(n,e))}function rR(e,t){return(e%t+t)%t}function _0(e,t,n){return(1-n)*e+n*t}function A1(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Ev(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function oR(e,t){if(t.constructor===Float32Array)return e;let n=Ev(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function lR(e,t){if(t.constructor===Float32Array)return e;let n=Ev(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var Dv=class Dv{constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=le(this.x,t.x,n.x),this.y=le(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=le(this.x,t,n),this.y=le(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dv.prototype.isVector2=!0;var Mt=Dv,Ts=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],u=i[s+2],p=i[s+3],f=a[r+0],d=a[r+1],v=a[r+2],S=a[r+3];if(p!==S||l!==f||c!==d||u!==v){let g=l*f+c*d+u*v+p*S;g<0&&(f=-f,d=-d,v=-v,S=-S,g=-g);let h=1-o;if(g<.9995){let m=Math.acos(g),y=Math.sin(m);h=Math.sin(h*m)/y,o=Math.sin(o*m)/y,l=l*h+f*o,c=c*h+d*o,u=u*h+v*o,p=p*h+S*o}else{l=l*h+f*o,c=c*h+d*o,u=u*h+v*o,p=p*h+S*o;let m=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=m,c*=m,u*=m,p*=m}}t[n]=l,t[n+1]=c,t[n+2]=u,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],p=a[r],f=a[r+1],d=a[r+2],v=a[r+3];return t[n]=o*v+u*p+l*d-c*f,t[n+1]=l*v+u*f+c*p-o*d,t[n+2]=c*v+u*d+o*f-l*p,t[n+3]=u*v-o*p-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),p=o(a/2),f=l(i/2),d=l(s/2),v=l(a/2);switch(r){case"XYZ":this._x=f*u*p+c*d*v,this._y=c*d*p-f*u*v,this._z=c*u*v+f*d*p,this._w=c*u*p-f*d*v;break;case"YXZ":this._x=f*u*p+c*d*v,this._y=c*d*p-f*u*v,this._z=c*u*v-f*d*p,this._w=c*u*p+f*d*v;break;case"ZXY":this._x=f*u*p-c*d*v,this._y=c*d*p+f*u*v,this._z=c*u*v+f*d*p,this._w=c*u*p-f*d*v;break;case"ZYX":this._x=f*u*p-c*d*v,this._y=c*d*p+f*u*v,this._z=c*u*v-f*d*p,this._w=c*u*p+f*d*v;break;case"YZX":this._x=f*u*p+c*d*v,this._y=c*d*p+f*u*v,this._z=c*u*v-f*d*p,this._w=c*u*p-f*d*v;break;case"XZY":this._x=f*u*p-c*d*v,this._y=c*d*p-f*u*v,this._z=c*u*v+f*d*p,this._w=c*u*p+f*d*v;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],u=n[6],p=n[10],f=i+o+p;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(a-c)*d,this._z=(r-s)*d}else if(i>o&&i>p){let d=2*Math.sqrt(1+i-o-p);this._w=(u-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-i-p);this._w=(a-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+p-i-o);this._w=(r-s)/d,this._x=(a+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-i*c,this._z=a*u+r*c+i*l-s*o,this._w=r*u-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lv=class Lv{constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(vb.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(vb.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),u=2*(o*n-a*s),p=2*(a*i-r*n);return this.x=n+l*c+r*p-o*u,this.y=i+l*u+o*c-a*p,this.z=s+l*p+a*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=le(this.x,t.x,n.x),this.y=le(this.y,t.y,n.y),this.z=le(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=le(this.x,t,n),this.y=le(this.y,t,n),this.z=le(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return y0.copy(this).projectOnVector(t),this.sub(y0)}reflect(t){return this.sub(y0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lv.prototype.isVector3=!0;var I=Lv,y0=new I,vb=new Ts,Uv=class Uv{constructor(t,n,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=n,u[4]=a,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],p=i[7],f=i[2],d=i[5],v=i[8],S=s[0],g=s[3],h=s[6],m=s[1],y=s[4],x=s[7],E=s[2],A=s[5],_=s[8];return a[0]=r*S+o*m+l*E,a[3]=r*g+o*y+l*A,a[6]=r*h+o*x+l*_,a[1]=c*S+u*m+p*E,a[4]=c*g+u*y+p*A,a[7]=c*h+u*x+p*_,a[2]=f*S+d*m+v*E,a[5]=f*g+d*y+v*A,a[8]=f*h+d*x+v*_,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return n*r*u-n*o*c-i*a*u+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=u*r-o*c,f=o*l-u*a,d=c*a-r*l,v=n*p+i*f+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return t[0]=p*S,t[1]=(s*c-u*i)*S,t[2]=(o*i-s*r)*S,t[3]=f*S,t[4]=(u*n-s*l)*S,t[5]=(s*a-o*n)*S,t[6]=d*S,t[7]=(i*l-c*n)*S,t[8]=(r*n-i*a)*S,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return Nc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(x0.makeScale(t,n)),this}rotate(t){return Nc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(x0.makeRotation(-t)),this}translate(t,n){return Nc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(x0.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Uv.prototype.isMatrix3=!0;var Yt=Uv,x0=new Yt,_b=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yb=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cR(){let e={enabled:!0,workingColorSpace:Oc,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===xe&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===xe&&(s.r=sl(s.r),s.g=sl(s.g),s.b=sl(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===sa?Ic:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Oc]:{primaries:t,whitePoint:i,transfer:Ic,toXYZ:_b,fromXYZ:yb,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:_b,fromXYZ:yb,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),e}var he=cR();function js(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function sl(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Wo,Wh=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Wo===void 0&&(Wo=Bc("canvas")),Wo.width=t.width,Wo.height=t.height;let s=Wo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Wo}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Bc("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=js(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(js(n[i]/255)*255):n[i]=js(n[i]);return{data:n,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},uR=0,ol=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uR++}),this.uuid=_l(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(S0(s[r].image)):a.push(S0(s[r]))}else a=S0(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function S0(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Wh.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var fR=0,M0=new I,Gn=class e extends bs{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Ms,s=Ms,a=Hn,r=na,o=es,l=_i,c=e.DEFAULT_ANISOTROPY,u=sa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fR++}),this.uuid=_l(),this.name="",this.source=new ol(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(M0).x}get height(){return this.source.getSize(M0).y}get depth(){return this.source.getSize(M0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Vt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Vt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fv)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gh:t.x=t.x-Math.floor(t.x);break;case Ms:t.x=t.x<0?0:1;break;case Vh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gh:t.y=t.y-Math.floor(t.y);break;case Ms:t.y=t.y<0?0:1;break;case Vh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=fv;Gn.DEFAULT_ANISOTROPY=1;var Ov=class Ov{constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],u=l[4],p=l[8],f=l[1],d=l[5],v=l[9],S=l[2],g=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(p-S)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(p+S)<.1&&Math.abs(v+g)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let y=(c+1)/2,x=(d+1)/2,E=(h+1)/2,A=(u+f)/4,_=(p+S)/4,T=(v+g)/4;return y>x&&y>E?y<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(y),s=A/i,a=_/i):x>E?x<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),i=A/s,a=T/s):E<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),i=_/a,s=T/a),this.set(i,s,a,n),this}let m=Math.sqrt((g-v)*(g-v)+(p-S)*(p-S)+(f-u)*(f-u));return Math.abs(m)<.001&&(m=1),this.x=(g-v)/m,this.y=(p-S)/m,this.z=(f-u)/m,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=le(this.x,t.x,n.x),this.y=le(this.y,t.y,n.y),this.z=le(this.z,t.z,n.z),this.w=le(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=le(this.x,t,n),this.y=le(this.y,t,n),this.z=le(this.z,t,n),this.w=le(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ov.prototype.isVector4=!0;var Xe=Ov,qh=class extends bs{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Xe(0,0,t,n),this.scissorTest=!1,this.viewport=new Xe(0,0,t,n),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Gn({width:t,height:n,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new ol(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends qh{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},zc=class extends Gn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yh=class extends Gn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var vd=class vd{constructor(t,n,i,s,a,r,o,l,c,u,p,f,d,v,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,u,p,f,d,v,S,g)}set(t,n,i,s,a,r,o,l,c,u,p,f,d,v,S,g){let h=this.elements;return h[0]=t,h[4]=n,h[8]=i,h[12]=s,h[1]=a,h[5]=r,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=p,h[14]=f,h[3]=d,h[7]=v,h[11]=S,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vd().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/qo.setFromMatrixColumn(t,0).length(),a=1/qo.setFromMatrixColumn(t,1).length(),r=1/qo.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let f=r*u,d=r*p,v=o*u,S=o*p;n[0]=l*u,n[4]=-l*p,n[8]=c,n[1]=d+v*c,n[5]=f-S*c,n[9]=-o*l,n[2]=S-f*c,n[6]=v+d*c,n[10]=r*l}else if(t.order==="YXZ"){let f=l*u,d=l*p,v=c*u,S=c*p;n[0]=f+S*o,n[4]=v*o-d,n[8]=r*c,n[1]=r*p,n[5]=r*u,n[9]=-o,n[2]=d*o-v,n[6]=S+f*o,n[10]=r*l}else if(t.order==="ZXY"){let f=l*u,d=l*p,v=c*u,S=c*p;n[0]=f-S*o,n[4]=-r*p,n[8]=v+d*o,n[1]=d+v*o,n[5]=r*u,n[9]=S-f*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let f=r*u,d=r*p,v=o*u,S=o*p;n[0]=l*u,n[4]=v*c-d,n[8]=f*c+S,n[1]=l*p,n[5]=S*c+f,n[9]=d*c-v,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let f=r*l,d=r*c,v=o*l,S=o*c;n[0]=l*u,n[4]=S-f*p,n[8]=v*p+d,n[1]=p,n[5]=r*u,n[9]=-o*u,n[2]=-c*u,n[6]=d*p+v,n[10]=f-S*p}else if(t.order==="XZY"){let f=r*l,d=r*c,v=o*l,S=o*c;n[0]=l*u,n[4]=-p,n[8]=c*u,n[1]=f*p+S,n[5]=r*u,n[9]=d*p-v,n[2]=v*p-d,n[6]=o*u,n[10]=S*p+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hR,t,dR)}lookAt(t,n,i){let s=this.elements;return hi.subVectors(t,n),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Fa.crossVectors(i,hi),Fa.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Fa.crossVectors(i,hi)),Fa.normalize(),uh.crossVectors(hi,Fa),s[0]=Fa.x,s[4]=uh.x,s[8]=hi.x,s[1]=Fa.y,s[5]=uh.y,s[9]=hi.y,s[2]=Fa.z,s[6]=uh.z,s[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],p=i[5],f=i[9],d=i[13],v=i[2],S=i[6],g=i[10],h=i[14],m=i[3],y=i[7],x=i[11],E=i[15],A=s[0],_=s[4],T=s[8],O=s[12],R=s[1],U=s[5],k=s[9],K=s[13],C=s[2],G=s[6],Y=s[10],P=s[14],ot=s[3],W=s[7],Z=s[11],nt=s[15];return a[0]=r*A+o*R+l*C+c*ot,a[4]=r*_+o*U+l*G+c*W,a[8]=r*T+o*k+l*Y+c*Z,a[12]=r*O+o*K+l*P+c*nt,a[1]=u*A+p*R+f*C+d*ot,a[5]=u*_+p*U+f*G+d*W,a[9]=u*T+p*k+f*Y+d*Z,a[13]=u*O+p*K+f*P+d*nt,a[2]=v*A+S*R+g*C+h*ot,a[6]=v*_+S*U+g*G+h*W,a[10]=v*T+S*k+g*Y+h*Z,a[14]=v*O+S*K+g*P+h*nt,a[3]=m*A+y*R+x*C+E*ot,a[7]=m*_+y*U+x*G+E*W,a[11]=m*T+y*k+x*Y+E*Z,a[15]=m*O+y*K+x*P+E*nt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],p=t[6],f=t[10],d=t[14],v=t[3],S=t[7],g=t[11],h=t[15],m=l*d-c*f,y=o*d-c*p,x=o*f-l*p,E=r*d-c*u,A=r*f-l*u,_=r*p-o*u;return n*(S*m-g*y+h*x)-i*(v*m-g*E+h*A)+s*(v*y-S*E+h*_)-a*(v*x-S*A+g*_)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return n*(r*u-o*c)-i*(a*u-o*l)+s*(a*c-r*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=t[9],f=t[10],d=t[11],v=t[12],S=t[13],g=t[14],h=t[15],m=n*o-i*r,y=n*l-s*r,x=n*c-a*r,E=i*l-s*o,A=i*c-a*o,_=s*c-a*l,T=u*S-p*v,O=u*g-f*v,R=u*h-d*v,U=p*g-f*S,k=p*h-d*S,K=f*h-d*g,C=m*K-y*k+x*U+E*R-A*O+_*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/C;return t[0]=(o*K-l*k+c*U)*G,t[1]=(s*k-i*K-a*U)*G,t[2]=(S*_-g*A+h*E)*G,t[3]=(f*A-p*_-d*E)*G,t[4]=(l*R-r*K-c*O)*G,t[5]=(n*K-s*R+a*O)*G,t[6]=(g*x-v*_-h*y)*G,t[7]=(u*_-f*x+d*y)*G,t[8]=(r*k-o*R+c*T)*G,t[9]=(i*R-n*k-a*T)*G,t[10]=(v*A-S*x+h*m)*G,t[11]=(p*x-u*A-d*m)*G,t[12]=(o*O-r*U-l*T)*G,t[13]=(n*U-i*O+s*T)*G,t[14]=(S*y-v*E-g*m)*G,t[15]=(u*E-p*y+f*m)*G,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,u=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,u=r+r,p=o+o,f=a*c,d=a*u,v=a*p,S=r*u,g=r*p,h=o*p,m=l*c,y=l*u,x=l*p,E=i.x,A=i.y,_=i.z;return s[0]=(1-(S+h))*E,s[1]=(d+x)*E,s[2]=(v-y)*E,s[3]=0,s[4]=(d-x)*A,s[5]=(1-(f+h))*A,s[6]=(g+m)*A,s[7]=0,s[8]=(v+y)*_,s[9]=(g-m)*_,s[10]=(1-(f+S))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let r=qo.set(s[0],s[1],s[2]).length(),o=qo.set(s[4],s[5],s[6]).length(),l=qo.set(s[8],s[9],s[10]).length();a<0&&(r=-r),qi.copy(this);let c=1/r,u=1/o,p=1/l;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=u,qi.elements[5]*=u,qi.elements[6]*=u,qi.elements[8]*=p,qi.elements[9]*=p,qi.elements[10]*=p,n.setFromRotationMatrix(qi),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,s,a,r,o=Ui,l=!1){let c=this.elements,u=2*a/(n-t),p=2*a/(i-s),f=(n+t)/(n-t),d=(i+s)/(i-s),v,S;if(l)v=a/(r-a),S=r*a/(r-a);else if(o===Ui)v=-(r+a)/(r-a),S=-2*r*a/(r-a);else if(o===Pc)v=-r/(r-a),S=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Ui,l=!1){let c=this.elements,u=2/(n-t),p=2/(i-s),f=-(n+t)/(n-t),d=-(i+s)/(i-s),v,S;if(l)v=1/(r-a),S=r/(r-a);else if(o===Ui)v=-2/(r-a),S=-(r+a)/(r-a);else if(o===Pc)v=-1/(r-a),S=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}};vd.prototype.isMatrix4=!0;var ke=vd,qo=new I,qi=new ke,hR=new I(0,0,0),dR=new I(1,1,1),Fa=new I,uh=new I,hi=new I,xb=new ke,Sb=new Ts,Es=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],f=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-le(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-le(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return xb.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xb,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Sb.setFromEuler(this),this.setFromQuaternion(Sb,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Es.DEFAULT_ORDER="XYZ";var Fc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pR=0,Mb=new I,Yo=new Ts,Ys=new ke,fh=new I,Ec=new I,mR=new I,gR=new Ts,bb=new I(1,0,0),Tb=new I(0,1,0),Eb=new I(0,0,1),Ab={type:"added"},vR={type:"removed"},Zo={type:"childadded",child:null},b0={type:"childremoved",child:null},Ii=class e extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pR++}),this.uuid=_l(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new I,n=new Es,i=new Ts,s=new I(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new Yt}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Yo.setFromAxisAngle(t,n),this.quaternion.multiply(Yo),this}rotateOnWorldAxis(t,n){return Yo.setFromAxisAngle(t,n),this.quaternion.premultiply(Yo),this}rotateX(t){return this.rotateOnAxis(bb,t)}rotateY(t){return this.rotateOnAxis(Tb,t)}rotateZ(t){return this.rotateOnAxis(Eb,t)}translateOnAxis(t,n){return Mb.copy(t).applyQuaternion(this.quaternion),this.position.add(Mb.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(bb,t)}translateY(t){return this.translateOnAxis(Tb,t)}translateZ(t){return this.translateOnAxis(Eb,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ys.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?fh.copy(t):fh.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ec.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ys.lookAt(Ec,fh,this.up):Ys.lookAt(fh,Ec,this.up),this.quaternion.setFromRotationMatrix(Ys),s&&(Ys.extractRotation(s.matrixWorld),Yo.setFromRotationMatrix(Ys),this.quaternion.premultiply(Yo.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ab),Zo.child=t,this.dispatchEvent(Zo),Zo.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(vR),b0.child=t,this.dispatchEvent(b0),b0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ys.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ys.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ys),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ab),Zo.child=t,this.dispatchEvent(Zo),Zo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ec,t,mR),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ec,gR,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*s,a[13]+=i-a[1]*n-a[5]*i-a[9]*s,a[14]+=s-a[2]*n-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];a(t.shapes,p)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),p=r(t.shapes),f=r(t.skeletons),d=r(t.animations),v=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ii.DEFAULT_UP=new I(0,1,0);Ii.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ii.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oi=class extends Ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},_R={type:"move"},ll=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let S of t.hand.values()){let g=n.getJointPose(S,i),h=this._getHandJoint(c,S);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=u.position.distanceTo(p.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_R)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Oi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},w1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ha={h:0,s:0,l:0},hh={h:0,s:0,l:0};function T0(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var se=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=he.workingColorSpace){return this.r=t,this.g=n,this.b=i,he.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=he.workingColorSpace){if(t=rR(t,1),n=le(n,0,1),i=le(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=T0(r,a,t+1/3),this.g=T0(r,a,t),this.b=T0(r,a,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,n=Ln){function i(a){a!==void 0&&parseFloat(a)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,n);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Ln){let i=w1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}copyLinearToSRGB(t){return this.r=sl(t.r),this.g=sl(t.g),this.b=sl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return he.workingToColorSpace(Dn.copy(this),t),Math.round(le(Dn.r*255,0,255))*65536+Math.round(le(Dn.g*255,0,255))*256+Math.round(le(Dn.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=he.workingColorSpace){he.workingToColorSpace(Dn.copy(this),n);let i=Dn.r,s=Dn.g,a=Dn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,u=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=u<=.5?p/(r+o):p/(2-r-o),r){case i:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-i)/p+2;break;case a:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,n=he.workingColorSpace){return he.workingToColorSpace(Dn.copy(this),n),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=Ln){he.workingToColorSpace(Dn.copy(this),t);let n=Dn.r,i=Dn.g,s=Dn.b;return t!==Ln?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Ha),this.setHSL(Ha.h+t,Ha.s+n,Ha.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Ha),t.getHSL(hh);let i=_0(Ha.h,hh.h,n),s=_0(Ha.s,hh.s,n),a=_0(Ha.l,hh.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new se;se.NAMES=w1;var Hc=class extends Ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Es,this.environmentIntensity=1,this.environmentRotation=new Es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Yi=new I,Zs=new I,E0=new I,Js=new I,Jo=new I,Ko=new I,wb=new I,A0=new I,w0=new I,R0=new I,C0=new Xe,N0=new Xe,D0=new Xe,Ss=class e{constructor(t=new I,n=new I,i=new I){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Yi.subVectors(t,n),s.cross(Yi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){Yi.subVectors(s,n),Zs.subVectors(i,n),E0.subVectors(t,n);let r=Yi.dot(Yi),o=Yi.dot(Zs),l=Yi.dot(E0),c=Zs.dot(Zs),u=Zs.dot(E0),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let f=1/p,d=(c*l-o*u)*f,v=(r*u-o*l)*f;return a.set(1-d-v,v,d)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Js)===null?!1:Js.x>=0&&Js.y>=0&&Js.x+Js.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,Js)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Js.x),l.addScaledVector(r,Js.y),l.addScaledVector(o,Js.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return C0.setScalar(0),N0.setScalar(0),D0.setScalar(0),C0.fromBufferAttribute(t,n),N0.fromBufferAttribute(t,i),D0.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(C0,a.x),r.addScaledVector(N0,a.y),r.addScaledVector(D0,a.z),r}static isFrontFacing(t,n,i,s){return Yi.subVectors(i,n),Zs.subVectors(t,n),Yi.cross(Zs).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),Zs.subVectors(this.a,this.b),Yi.cross(Zs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;Jo.subVectors(s,i),Ko.subVectors(a,i),A0.subVectors(t,i);let l=Jo.dot(A0),c=Ko.dot(A0);if(l<=0&&c<=0)return n.copy(i);w0.subVectors(t,s);let u=Jo.dot(w0),p=Ko.dot(w0);if(u>=0&&p<=u)return n.copy(s);let f=l*p-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),n.copy(i).addScaledVector(Jo,r);R0.subVectors(t,a);let d=Jo.dot(R0),v=Ko.dot(R0);if(v>=0&&d<=v)return n.copy(a);let S=d*c-l*v;if(S<=0&&c>=0&&v<=0)return o=c/(c-v),n.copy(i).addScaledVector(Ko,o);let g=u*v-d*p;if(g<=0&&p-u>=0&&d-v>=0)return wb.subVectors(a,s),o=(p-u)/(p-u+(d-v)),n.copy(s).addScaledVector(wb,o);let h=1/(g+S+f);return r=S*h,o=f*h,n.copy(i).addScaledVector(Jo,r).addScaledVector(Ko,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xa=class{constructor(t=new I(1/0,1/0,1/0),n=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Zi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Zi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Zi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Zi):Zi.fromBufferAttribute(a,r),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dh.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dh.copy(i.boundingBox)),dh.applyMatrix4(t.matrixWorld),this.union(dh)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ac),ph.subVectors(this.max,Ac),Qo.subVectors(t.a,Ac),jo.subVectors(t.b,Ac),$o.subVectors(t.c,Ac),Ga.subVectors(jo,Qo),Va.subVectors($o,jo),Er.subVectors(Qo,$o);let n=[0,-Ga.z,Ga.y,0,-Va.z,Va.y,0,-Er.z,Er.y,Ga.z,0,-Ga.x,Va.z,0,-Va.x,Er.z,0,-Er.x,-Ga.y,Ga.x,0,-Va.y,Va.x,0,-Er.y,Er.x,0];return!L0(n,Qo,jo,$o,ph)||(n=[1,0,0,0,1,0,0,0,1],!L0(n,Qo,jo,$o,ph))?!1:(mh.crossVectors(Ga,Va),n=[mh.x,mh.y,mh.z],L0(n,Qo,jo,$o,ph))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ks[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ks[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ks[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ks[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ks[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ks[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ks[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ks[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ks),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ks=[new I,new I,new I,new I,new I,new I,new I,new I],Zi=new I,dh=new Xa,Qo=new I,jo=new I,$o=new I,Ga=new I,Va=new I,Er=new I,Ac=new I,ph=new I,mh=new I,Ar=new I;function L0(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){Ar.fromArray(e,a);let o=s.x*Math.abs(Ar.x)+s.y*Math.abs(Ar.y)+s.z*Math.abs(Ar.z),l=t.dot(Ar),c=n.dot(Ar),u=i.dot(Ar);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var $e=new I,gh=new Mt,yR=0,Ki=class extends bs{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yR++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=S1,this.updateRanges=[],this.gpuType=$i,this.version=0,this._normalizationScale=t!==void 0?Ev(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)gh.fromBufferAttribute(this,n),gh.applyMatrix3(t),this.setXY(n,gh.x,gh.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.applyMatrix3(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.applyMatrix4(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.applyNormalMatrix(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.transformDirection(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):oR(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):lR(t,this.array)}};var Gc=class extends Ki{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Vc=class extends Ki{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var sn=class extends Ki{constructor(t,n,i){super(new Float32Array(t),n,i)}},xR=new Xa,wc=new I,U0=new I,cl=class{constructor(t=new I,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):xR.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wc.subVectors(t,this.center);let n=wc.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(wc,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(U0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wc.copy(t.center).add(U0)),this.expandByPoint(wc.copy(t.center).sub(U0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},SR=0,Li=new ke,O0=new Ii,tl=new I,di=new Xa,Rc=new Xa,dn=new I,Qi=class e extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:SR++}),this.uuid=_l(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sR(t)?Vc:Gc)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Yt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,n,i){return Li.makeTranslation(t,n,i),this.applyMatrix4(Li),this}scale(t,n,i){return Li.makeScale(t,n,i),this.applyMatrix4(Li),this}lookAt(t){return O0.lookAt(t),O0.updateMatrix(),this.applyMatrix4(O0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tl).negate(),this.translate(tl.x,tl.y,tl.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new sn(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xa);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];di.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cl);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];Rc.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(di.min,Rc.min),di.expandByPoint(dn),dn.addVectors(di.max,Rc.max),di.expandByPoint(dn)):(di.expandByPoint(Rc.min),di.expandByPoint(Rc.max))}di.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)dn.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(dn));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)dn.fromBufferAttribute(o,c),l&&(tl.fromBufferAttribute(t,c),dn.add(tl)),s=Math.max(s,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Ki(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new I,l[O]=new I;let u=new I,p=new I,f=new I,d=new Mt,v=new Mt,S=new Mt,g=new I,h=new I;function m(O,R,U){c[O]=c[R]=c[U]=1,u.fromBufferAttribute(i,O),p.fromBufferAttribute(i,R),f.fromBufferAttribute(i,U),d.fromBufferAttribute(a,O),v.fromBufferAttribute(a,R),S.fromBufferAttribute(a,U),p.sub(u),f.sub(u),v.sub(d),S.sub(d);let k=1/(v.x*S.y-S.x*v.y);isFinite(k)&&(g.copy(p).multiplyScalar(S.y).addScaledVector(f,-v.y).multiplyScalar(k),h.copy(f).multiplyScalar(v.x).addScaledVector(p,-S.x).multiplyScalar(k),o[O].add(g),o[R].add(g),o[U].add(g),l[O].add(h),l[R].add(h),l[U].add(h))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let O=0,R=y.length;O<R;++O){let U=y[O],k=U.start,K=U.count;for(let C=k,G=k+K;C<G;C+=3)m(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let x=new I,E=new I,A=new I,_=new I;function T(O){A.fromBufferAttribute(s,O),_.copy(A);let R=o[O];x.copy(R),x.sub(A.multiplyScalar(A.dot(R))).normalize(),E.crossVectors(_,R);let k=E.dot(l[O])<0?-1:1;r.setXYZW(O,x.x,x.y,x.z,k)}for(let O=0,R=i.count;O<R;++O)c[O]&&T(O);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Ki(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new I,a=new I,r=new I,o=new I,l=new I,c=new I,u=new I,p=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){let v=t.getX(f+0),S=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(n,v),a.fromBufferAttribute(n,S),r.fromBufferAttribute(n,g),u.subVectors(r,a),p.subVectors(s,a),u.cross(p),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=n.count;f<d;f+=3)s.fromBufferAttribute(n,f+0),a.fromBufferAttribute(n,f+1),r.fromBufferAttribute(n,f+2),u.subVectors(r,a),p.subVectors(s,a),u.cross(p),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)dn.fromBufferAttribute(t,n),dn.normalize(),t.setXYZ(n,dn.x,dn.y,dn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,p=o.normalized,f=new c.constructor(l.length*u),d=0,v=0;for(let S=0,g=l.length;S<g;S++){o.isInterleavedBufferAttribute?d=l[S]*o.data.stride+o.offset:d=l[S]*u;for(let h=0;h<u;h++)f[v++]=c[d++]}return new Ki(f,u,p)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,p=c.length;u<p;u++){let f=c[u],d=t(f,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,f=c.length;p<f;p++){let d=c[p];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(n))}let a=t.morphAttributes;for(let c in a){let u=[],p=a[c];for(let f=0,d=p.length;f<d;f++)u.push(p[f].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,u=r.length;c<u;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var I0=new I,MR=new I,bR=new Yt,Ji=class{constructor(t=new I(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=I0.subVectors(i,n).cross(MR.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(I0),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||bR.getNormalMatrix(t),s=this.coplanarPoint(I0).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},TR=0,Nr=class extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:TR++}),this.uuid=_l(),this.name="",this.type="Material",this.blending=ml,this.side=Ka,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ev,this.blendDst=nv,this.blendEquation=Pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=al,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=m1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uh,this.stencilZFail=Uh,this.stencilZPass=Uh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Vt(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Vt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ji().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Mt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Qs=new I,P0=new I,vh=new I,_h=new I,Zh=class{constructor(t=new I,n=new I(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qs)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Qs.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Qs.copy(this.origin).addScaledVector(this.direction,n),Qs.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){P0.copy(t).add(n).multiplyScalar(.5),vh.copy(n).sub(t).normalize(),_h.copy(this.origin).sub(P0);let a=t.distanceTo(n)*.5,r=-this.direction.dot(vh),o=_h.dot(this.direction),l=-_h.dot(vh),c=_h.lengthSq(),u=Math.abs(1-r*r),p,f,d,v;if(u>0)if(p=r*l-o,f=r*o-l,v=a*u,p>=0)if(f>=-v)if(f<=v){let S=1/u;p*=S,f*=S,d=p*(p+r*f+2*o)+f*(r*p+f+2*l)+c}else f=a,p=Math.max(0,-(r*f+o)),d=-p*p+f*(f+2*l)+c;else f=-a,p=Math.max(0,-(r*f+o)),d=-p*p+f*(f+2*l)+c;else f<=-v?(p=Math.max(0,-(-r*a+o)),f=p>0?-a:Math.min(Math.max(-a,-l),a),d=-p*p+f*(f+2*l)+c):f<=v?(p=0,f=Math.min(Math.max(-a,-l),a),d=f*(f+2*l)+c):(p=Math.max(0,-(r*a+o)),f=p>0?a:Math.min(Math.max(-a,-l),a),d=-p*p+f*(f+2*l)+c);else f=r>0?-a:a,p=Math.max(0,-(r*f+o)),d=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(P0).addScaledVector(vh,f),d}intersectSphere(t,n){if(t.radius<0)return null;Qs.subVectors(t.center,this.origin);let i=Qs.dot(this.direction),s=Qs.dot(Qs)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(a=(t.min.y-f.y)*u,r=(t.max.y-f.y)*u):(a=(t.max.y-f.y)*u,r=(t.min.y-f.y)*u),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(o=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Qs)!==null}intersectTriangle(t,n,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=t.x-r.x,f=t.y-r.y,d=t.z-r.z,v=n.x-r.x,S=n.y-r.y,g=n.z-r.z,h=i.x-r.x,m=i.y-r.y,y=i.z-r.z,x=Math.abs(l),E=Math.abs(c),A=Math.abs(u),_,T,O,R,U,k,K,C,G,Y,P,ot;if(x>=E&&x>=A?(O=l,k=p,G=v,ot=h,l>=0?(_=c,T=u,R=f,U=d,K=S,C=g,Y=m,P=y):(_=u,T=c,R=d,U=f,K=g,C=S,Y=y,P=m)):E>=A?(O=c,k=f,G=S,ot=m,c>=0?(_=u,T=l,R=d,U=p,K=g,C=v,Y=y,P=h):(_=l,T=u,R=p,U=d,K=v,C=g,Y=h,P=y)):(O=u,k=d,G=g,ot=y,u>=0?(_=l,T=c,R=p,U=f,K=v,C=S,Y=h,P=m):(_=c,T=l,R=f,U=p,K=S,C=v,Y=m,P=h)),O===0)return null;let W=_/O,Z=T/O,nt=1/O,Tt=R-W*k,Rt=U-Z*k,j=K-W*G,yt=C-Z*G,At=Y-W*ot,Bt=P-Z*ot,St=At*yt-Bt*j,Ot=Tt*Bt-Rt*At,Qt=j*Rt-yt*Tt;if(s){if(St<0||Ot<0||Qt<0)return null}else if((St<0||Ot<0||Qt<0)&&(St>0||Ot>0||Qt>0))return null;let It=St+Ot+Qt;if(It===0)return null;let Ht=nt*(St*k+Ot*G+Qt*ot);return(It>0?Ht<0:Ht>0)?null:this.at(Ht/It,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wa=class extends Nr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Es,this.combine=iv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rb=new ke,wr=new Zh,yh=new cl,Cb=new I,xh=new I,Sh=new I,Mh=new I,B0=new I,bh=new I,Nb=new I,Th=new I,Vn=class extends Ii{constructor(t=new Qi,n=new Wa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){bh.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],p=a[l];u!==0&&(B0.fromBufferAttribute(p,t),r?bh.addScaledVector(B0,u):bh.addScaledVector(B0.sub(n),u))}n.add(bh)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yh.copy(i.boundingSphere),yh.applyMatrix4(a),wr.copy(t.ray).recast(t.near),!(yh.containsPoint(wr.origin)===!1&&(wr.intersectSphere(yh,Cb)===null||wr.origin.distanceToSquared(Cb)>(t.far-t.near)**2))&&(Rb.copy(a).invert(),wr.copy(t.ray).applyMatrix4(Rb),!(i.boundingBox!==null&&wr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,wr)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,p=a.attributes.normal,f=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,S=f.length;v<S;v++){let g=f[v],h=r[g.materialIndex],m=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=m,E=y;x<E;x+=3){let A=o.getX(x),_=o.getX(x+1),T=o.getX(x+2);s=Eh(this,h,t,i,c,u,p,A,_,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let v=Math.max(0,d.start),S=Math.min(o.count,d.start+d.count);for(let g=v,h=S;g<h;g+=3){let m=o.getX(g),y=o.getX(g+1),x=o.getX(g+2);s=Eh(this,r,t,i,c,u,p,m,y,x),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,S=f.length;v<S;v++){let g=f[v],h=r[g.materialIndex],m=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=m,E=y;x<E;x+=3){let A=x,_=x+1,T=x+2;s=Eh(this,h,t,i,c,u,p,A,_,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let v=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let g=v,h=S;g<h;g+=3){let m=g,y=g+1,x=g+2;s=Eh(this,r,t,i,c,u,p,m,y,x),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function ER(e,t,n,i,s,a,r,o){let l;if(t.side===kn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===Ka,o),l===null)return null;Th.copy(o),Th.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Th);return c<n.near||c>n.far?null:{distance:c,point:Th.clone(),object:e}}function Eh(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,xh),e.getVertexPosition(l,Sh),e.getVertexPosition(c,Mh);let u=ER(e,t,n,i,xh,Sh,Mh,Nb);if(u){let p=new I;Ss.getBarycoord(Nb,xh,Sh,Mh,p),s&&(u.uv=Ss.getInterpolatedAttribute(s,o,l,c,p,new Mt)),a&&(u.uv1=Ss.getInterpolatedAttribute(a,o,l,c,p,new Mt)),r&&(u.normal=Ss.getInterpolatedAttribute(r,o,l,c,p,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new I,materialIndex:0};Ss.getNormal(xh,Sh,Mh,f.normal),u.face=f,u.barycoord=p}return u}var Jh=class extends Gn{constructor(t=null,n=1,i=1,s,a,r,o,l,c=pn,u=pn,p,f){super(null,r,o,l,c,u,s,a,p,f),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dr=class extends Ki{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Rr=new cl,AR=new Mt(.5,.5),Ah=new I,Lr=class{constructor(t=new Ji,n=new Ji,i=new Ji,s=new Ji,a=new Ji,r=new Ji){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ui,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],u=a[4],p=a[5],f=a[6],d=a[7],v=a[8],S=a[9],g=a[10],h=a[11],m=a[12],y=a[13],x=a[14],E=a[15];if(s[0].setComponents(c-r,d-u,h-v,E-m).normalize(),s[1].setComponents(c+r,d+u,h+v,E+m).normalize(),s[2].setComponents(c+o,d+p,h+S,E+y).normalize(),s[3].setComponents(c-o,d-p,h-S,E-y).normalize(),i)s[4].setComponents(l,f,g,x).normalize(),s[5].setComponents(c-l,d-f,h-g,E-x).normalize();else if(s[4].setComponents(c-l,d-f,h-g,E-x).normalize(),n===Ui)s[5].setComponents(c+l,d+f,h+g,E+x).normalize();else if(n===Pc)s[5].setComponents(l,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(t){Rr.center.set(0,0,0);let n=AR.distanceTo(t.center);return Rr.radius=.7071067811865476+n,Rr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Ah.x=s.normal.x>0?t.max.x:t.min.x,Ah.y=s.normal.y>0?t.max.y:t.min.y,Ah.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ah)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Db=new ke,Kh=class e{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let a=n[s];Db.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Lr),i[s].setFromProjectionMatrix(Db,a.coordinateSystem,a.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new Lr),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}};var kc=class extends Gn{constructor(t=[],n=Br,i,s,a,r,o,l,c,u){super(t,n,i,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xc=class extends Gn{constructor(t,n,i,s,a,r,o,l,c){super(t,n,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ta=class extends Gn{constructor(t,n,i=ji,s,a,r,o=pn,l=pn,c,u=$s,p=1){if(u!==$s&&u!==ia)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:n,depth:p};super(f,s,a,r,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ol(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},Wc=class extends ta{constructor(t,n=ji,i=Br,s,a,r=pn,o=pn,l,c=$s){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,n,i,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qc=class extends Gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qa=class e extends Qi{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],u=[],p=[],f=0,d=0;v("z","y","x",-1,-1,i,n,t,r,a,0),v("z","y","x",1,-1,i,n,-t,r,a,1),v("x","z","y",1,1,t,i,n,s,r,2),v("x","z","y",1,-1,t,i,-n,s,r,3),v("x","y","z",1,-1,t,n,i,s,a,4),v("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new sn(c,3)),this.setAttribute("normal",new sn(u,3)),this.setAttribute("uv",new sn(p,2));function v(S,g,h,m,y,x,E,A,_,T,O){let R=x/_,U=E/T,k=x/2,K=E/2,C=A/2,G=_+1,Y=T+1,P=0,ot=0,W=new I;for(let Z=0;Z<Y;Z++){let nt=Z*U-K;for(let Tt=0;Tt<G;Tt++){let Rt=Tt*R-k;W[S]=Rt*m,W[g]=nt*y,W[h]=C,c.push(W.x,W.y,W.z),W[S]=0,W[g]=0,W[h]=A>0?1:-1,u.push(W.x,W.y,W.z),p.push(Tt/_),p.push(1-Z/T),P+=1}}for(let Z=0;Z<T;Z++)for(let nt=0;nt<_;nt++){let Tt=f+nt+G*Z,Rt=f+nt+G*(Z+1),j=f+(nt+1)+G*(Z+1),yt=f+(nt+1)+G*Z;l.push(Tt,Rt,yt),l.push(Rt,j,yt),ot+=6}o.addGroup(d,ot,O),d+=ot,f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Yc=class e extends Qi{constructor(t=1,n=1,i=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:n,capSegments:i,radialSegments:s,heightSegments:a},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));let r=[],o=[],l=[],c=[],u=n/2,p=Math.PI/2*t,f=n,d=2*p+f,v=i*2+a,S=s+1,g=new I,h=new I;for(let m=0;m<=v;m++){let y=0,x=0,E=0,A=0;if(m<=i){let O=m/i,R=O*Math.PI/2;x=-u-t*Math.cos(R),E=t*Math.sin(R),A=-t*Math.cos(R),y=O*p}else if(m<=i+a){let O=(m-i)/a;x=-u+O*n,E=t,A=0,y=p+O*f}else{let O=(m-i-a)/i,R=O*Math.PI/2;x=u+t*Math.sin(R),E=t*Math.cos(R),A=t*Math.sin(R),y=p+f+O*p}let _=Math.max(0,Math.min(1,y/d)),T=0;m===0?T=.5/s:m===v&&(T=-.5/s);for(let O=0;O<=s;O++){let R=O/s,U=R*Math.PI*2,k=Math.sin(U),K=Math.cos(U);h.x=-E*K,h.y=x,h.z=E*k,o.push(h.x,h.y,h.z),g.set(-E*K,A,E*k),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+T,_)}if(m>0){let O=(m-1)*S;for(let R=0;R<s;R++){let U=O+R,k=O+R+1,K=m*S+R,C=m*S+R+1;r.push(U,k,K),r.push(k,C,K)}}}this.setIndex(r),this.setAttribute("position",new sn(o,3)),this.setAttribute("normal",new sn(l,3)),this.setAttribute("uv",new sn(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),a=0;n.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),a+=i.distanceTo(s),n.push(a),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),s=0,a=i.length,r;n?r=n:r=t*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(a-1);let u=i[s],f=i[s+1]-u,d=(r-u)/f;return(s+d)/(a-1)}getTangent(t,n){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);let r=this.getPoint(s),o=this.getPoint(a),l=n||(r.isVector2?new Mt:new I);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new I,s=[],a=[],r=[],o=new I,l=new ke;for(let d=0;d<=t;d++){let v=d/t;s[d]=this.getTangentAt(v,new I)}a[0]=new I,r[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let d=1;d<=t;d++){if(a[d]=a[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(le(s[d-1].dot(s[d]),-1,1));a[d].applyMatrix4(l.makeRotationAxis(o,v))}r[d].crossVectors(s[d],a[d])}if(n===!0){let d=Math.acos(le(a[0].dot(a[t]),-1,1));d/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(d=-d);for(let v=1;v<=t;v++)a[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),r[v].crossVectors(s[v],a[v])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ul=class extends gi{constructor(t=0,n=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,n=new Mt){let i=n,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);let o=this.aStartAngle+t*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*p+this.aX,c=f*p+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qh=class extends ul{constructor(t,n,i,s,a,r){super(t,n,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Av(){let e=0,t=0,n=0,i=0;function s(a,r,o,l){e=a,t=o,n=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,u,p){let f=(r-a)/c-(o-a)/(c+u)+(o-r)/u,d=(o-r)/u-(l-r)/(u+p)+(l-o)/p;f*=u,d*=u,s(r,o,f,d)},calc:function(a){let r=a*a,o=r*a;return e+t*a+n*r+i*o}}}var Lb=new I,Ub=new I,z0=new Av,F0=new Av,H0=new Av,jh=class extends gi{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new I){let i=n,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%a]:(Ub.subVectors(s[0],s[1]).add(s[0]),c=Ub);let p=s[o%a],f=s[(o+1)%a];if(this.closed||o+2<a?u=s[(o+2)%a]:(Lb.subVectors(s[a-1],s[a-2]).add(s[a-1]),u=Lb),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(p),d),S=Math.pow(p.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);S<1e-4&&(S=1),v<1e-4&&(v=S),g<1e-4&&(g=S),z0.initNonuniformCatmullRom(c.x,p.x,f.x,u.x,v,S,g),F0.initNonuniformCatmullRom(c.y,p.y,f.y,u.y,v,S,g),H0.initNonuniformCatmullRom(c.z,p.z,f.z,u.z,v,S,g)}else this.curveType==="catmullrom"&&(z0.initCatmullRom(c.x,p.x,f.x,u.x,this.tension),F0.initCatmullRom(c.y,p.y,f.y,u.y,this.tension),H0.initCatmullRom(c.z,p.z,f.z,u.z,this.tension));return i.set(z0.calc(l),F0.calc(l),H0.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ob(e,t,n,i,s){let a=(i-t)*.5,r=(s-n)*.5,o=e*e,l=e*o;return(2*n-2*i+a+r)*l+(-3*n+3*i-2*a-r)*o+a*e+n}function wR(e,t){let n=1-e;return n*n*t}function RR(e,t){return 2*(1-e)*e*t}function CR(e,t){return e*e*t}function Dc(e,t,n,i){return wR(e,t)+RR(e,n)+CR(e,i)}function NR(e,t){let n=1-e;return n*n*n*t}function DR(e,t){let n=1-e;return 3*n*n*e*t}function LR(e,t){return 3*(1-e)*e*e*t}function UR(e,t){return e*e*e*t}function Lc(e,t,n,i,s){return NR(e,t)+DR(e,n)+LR(e,i)+UR(e,s)}var Zc=class extends gi{constructor(t=new Mt,n=new Mt,i=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new Mt){let i=n,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Lc(t,s.x,a.x,r.x,o.x),Lc(t,s.y,a.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$h=class extends gi{constructor(t=new I,n=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new I){let i=n,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Lc(t,s.x,a.x,r.x,o.x),Lc(t,s.y,a.y,r.y,o.y),Lc(t,s.z,a.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jc=class extends gi{constructor(t=new Mt,n=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new Mt){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new Mt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},td=class extends gi{constructor(t=new I,n=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new I){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new I){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kc=class extends gi{constructor(t=new Mt,n=new Mt,i=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new Mt){let i=n,s=this.v0,a=this.v1,r=this.v2;return i.set(Dc(t,s.x,a.x,r.x),Dc(t,s.y,a.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ed=class extends gi{constructor(t=new I,n=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new I){let i=n,s=this.v0,a=this.v1,r=this.v2;return i.set(Dc(t,s.x,a.x,r.x),Dc(t,s.y,a.y,r.y),Dc(t,s.z,a.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qc=class extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new Mt){let i=n,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],u=s[r>s.length-2?s.length-1:r+1],p=s[r>s.length-3?s.length-1:r+2];return i.set(Ob(o,l.x,c.x,u.x,p.x),Ob(o,l.y,c.y,u.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new Mt().fromArray(s))}return this}},W0=Object.freeze({__proto__:null,ArcCurve:Qh,CatmullRomCurve3:jh,CubicBezierCurve:Zc,CubicBezierCurve3:$h,EllipseCurve:ul,LineCurve:Jc,LineCurve3:td,QuadraticBezierCurve:Kc,QuadraticBezierCurve3:ed,SplineCurve:Qc}),nd=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new W0[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=i){let r=s[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,n)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,a=this.curves;s<a.length;s++){let r=a[s],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new W0[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},jc=class extends nd{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new Jc(this.currentPoint.clone(),new Mt(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let a=new Kc(this.currentPoint.clone(),new Mt(t,n),new Mt(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,a,r){let o=new Zc(this.currentPoint.clone(),new Mt(t,n),new Mt(i,s),new Mt(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new Qc(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,a,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,n+l,i,s,a,r),this}absarc(t,n,i,s,a,r){return this.absellipse(t,n,i,i,s,a,r),this}ellipse(t,n,i,s,a,r,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,n+u,i,s,a,r,o,l),this}absellipse(t,n,i,s,a,r,o,l){let c=new ul(t,n,i,s,a,r,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ea=class extends jc{constructor(t){super(t),this.uuid=_l(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new jc().fromJSON(s))}return this}};function OR(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,a=R1(e,0,s,n,!0),r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(i&&(a=FR(e,t,a,n)),e.length>80*n){o=e[0],l=e[1];let u=o,p=l;for(let f=n;f<s;f+=n){let d=e[f],v=e[f+1];d<o&&(o=d),v<l&&(l=v),d>u&&(u=d),v>p&&(p=v)}c=Math.max(u-o,p-l),c=c!==0?32767/c:0}return $c(a,r,n,o,l,c,0),r}function R1(e,t,n,i,s){let a;if(s===KR(e,t,n,i)>0)for(let r=t;r<n;r+=i)a=Ib(r/i|0,e[r],e[r+1],a);else for(let r=n-i;r>=t;r-=i)a=Ib(r/i|0,e[r],e[r+1],a);return a&&fl(a,a.next)&&(eu(a),a=a.next),a}function Ur(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(fl(n,n.next)||Ve(n.prev,n,n.next)===0)){if(eu(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function $c(e,t,n,i,s,a,r){if(!e)return;!r&&a&&XR(e,i,s,a);let o=e;for(;e.prev!==e.next;){let l=e.prev,c=e.next;if(a?PR(e,i,s,a):IR(e)){t.push(l.i,e.i,c.i),eu(e),e=c.next,o=c.next;continue}if(e=c,e===o){r?r===1?(e=BR(Ur(e),t),$c(e,t,n,i,s,a,2)):r===2&&zR(e,t,n,i,s,a):$c(Ur(e),t,n,i,s,a,1);break}}}function IR(e){let t=e.prev,n=e,i=e.next;if(Ve(t,n,i)>=0)return!1;let s=t.x,a=n.x,r=i.x,o=t.y,l=n.y,c=i.y,u=Math.min(s,a,r),p=Math.min(o,l,c),f=Math.max(s,a,r),d=Math.max(o,l,c),v=i.next;for(;v!==t;){if(v.x>=u&&v.x<=f&&v.y>=p&&v.y<=d&&Cc(s,o,a,l,r,c,v.x,v.y)&&Ve(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function PR(e,t,n,i){let s=e.prev,a=e,r=e.next;if(Ve(s,a,r)>=0)return!1;let o=s.x,l=a.x,c=r.x,u=s.y,p=a.y,f=r.y,d=Math.min(o,l,c),v=Math.min(u,p,f),S=Math.max(o,l,c),g=Math.max(u,p,f),h=q0(d,v,t,n,i),m=q0(S,g,t,n,i),y=e.prevZ,x=e.nextZ;for(;y&&y.z>=h&&x&&x.z<=m;){if(y.x>=d&&y.x<=S&&y.y>=v&&y.y<=g&&y!==s&&y!==r&&Cc(o,u,l,p,c,f,y.x,y.y)&&Ve(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=S&&x.y>=v&&x.y<=g&&x!==s&&x!==r&&Cc(o,u,l,p,c,f,x.x,x.y)&&Ve(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=h;){if(y.x>=d&&y.x<=S&&y.y>=v&&y.y<=g&&y!==s&&y!==r&&Cc(o,u,l,p,c,f,y.x,y.y)&&Ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=m;){if(x.x>=d&&x.x<=S&&x.y>=v&&x.y<=g&&x!==s&&x!==r&&Cc(o,u,l,p,c,f,x.x,x.y)&&Ve(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function BR(e,t){let n=e;do{let i=n.prev,s=n.next.next;!fl(i,s)&&N1(i,n,n.next,s)&&tu(i,s)&&tu(s,i)&&(t.push(i.i,n.i,s.i),eu(n),eu(n.next),n=e=s),n=n.next}while(n!==e);return Ur(n)}function zR(e,t,n,i,s,a){let r=e;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&YR(r,o)){let l=D1(r,o);r=Ur(r,r.next),l=Ur(l,l.next),$c(r,t,n,i,s,a,0),$c(l,t,n,i,s,a,0);return}o=o.next}r=r.next}while(r!==e)}function FR(e,t,n,i){let s=[];for(let a=0,r=t.length;a<r;a++){let o=t[a]*i,l=a<r-1?t[a+1]*i:e.length,c=R1(e,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(qR(c))}s.sort(HR);for(let a=0;a<s.length;a++)n=GR(s[a],n);return n}function HR(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function GR(e,t){let n=VR(e,t);if(!n)return t;let i=D1(n,e);return Ur(i,i.next),Ur(n,n.next)}function VR(e,t){let n=t,i=e.x,s=e.y,a=-1/0,r;if(fl(e,n))return n;do{if(fl(e,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let p=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(p<=i&&p>a&&(a=p,r=n.x<n.next.x?n:n.next,p===i))return r}n=n.next}while(n!==t);if(!r)return null;let o=r,l=r.x,c=r.y,u=1/0;n=r;do{if(i>=n.x&&n.x>=l&&i!==n.x&&C1(s<c?i:a,s,l,c,s<c?a:i,s,n.x,n.y)){let p=Math.abs(s-n.y)/(i-n.x);tu(n,e)&&(p<u||p===u&&(n.x>r.x||n.x===r.x&&kR(r,n)))&&(r=n,u=p)}n=n.next}while(n!==o);return r}function kR(e,t){return Ve(e.prev,e,t.prev)<0&&Ve(t.next,e,e.next)<0}function XR(e,t,n,i){let s=e;do s.z===0&&(s.z=q0(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,WR(s)}function WR(e){let t,n=1;do{let i=e,s;e=null;let a=null;for(t=0;i;){t++;let r=i,o=0;for(let c=0;c<n&&(o++,r=r.nextZ,!!r);c++);let l=n;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:e=s,s.prevZ=a,a=s;i=r}a.nextZ=null,n*=2}while(t>1);return e}function q0(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function qR(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function C1(e,t,n,i,s,a,r,o){return(s-r)*(t-o)>=(e-r)*(a-o)&&(e-r)*(i-o)>=(n-r)*(t-o)&&(n-r)*(a-o)>=(s-r)*(i-o)}function Cc(e,t,n,i,s,a,r,o){return!(e===r&&t===o)&&C1(e,t,n,i,s,a,r,o)}function YR(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ZR(e,t)&&(tu(e,t)&&tu(t,e)&&JR(e,t)&&(Ve(e.prev,e,t.prev)||Ve(e,t.prev,t))||fl(e,t)&&Ve(e.prev,e,e.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function fl(e,t){return e.x===t.x&&e.y===t.y}function N1(e,t,n,i){let s=Rh(Ve(e,t,n)),a=Rh(Ve(e,t,i)),r=Rh(Ve(n,i,e)),o=Rh(Ve(n,i,t));return!!(s!==a&&r!==o||s===0&&wh(e,n,t)||a===0&&wh(e,i,t)||r===0&&wh(n,e,i)||o===0&&wh(n,t,i))}function wh(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Rh(e){return e>0?1:e<0?-1:0}function ZR(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&N1(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function tu(e,t){return Ve(e.prev,e,e.next)<0?Ve(e,t,e.next)>=0&&Ve(e,e.prev,t)>=0:Ve(e,t,e.prev)<0||Ve(e,e.next,t)<0}function JR(e,t){let n=e,i=!1,s=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&s<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function D1(e,t){let n=Y0(e.i,e.x,e.y),i=Y0(t.i,t.x,t.y),s=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,a.next=i,i.prev=a,i}function Ib(e,t,n,i){let s=Y0(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function eu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Y0(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function KR(e,t,n,i){let s=0;for(let a=t,r=n-i;a<n;a+=i)s+=(e[r]-e[a])*(e[a+1]+e[r+1]),r=a;return s}var Z0=class{static triangulate(t,n,i=2){return OR(t,n,i)}},Cr=class e{static area(t){let n=t.length,i=0;for(let s=n-1,a=0;a<n;s=a++)i+=t[s].x*t[a].y-t[a].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],a=[];Pb(t),Bb(i,t);let r=t.length;n.forEach(Pb);for(let l=0;l<n.length;l++)s.push(r),r+=n[l].length,Bb(i,n[l]);let o=Z0.triangulate(i,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Pb(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Bb(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var nu=class e extends Qi{constructor(t=new ea([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],a=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];r(c)}this.setAttribute("position",new sn(s,3)),this.setAttribute("uv",new sn(a,2)),this.computeVertexNormals();function r(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,p=n.depth!==void 0?n.depth:1,f=n.bevelEnabled!==void 0?n.bevelEnabled:!0,d=n.bevelThickness!==void 0?n.bevelThickness:.2,v=n.bevelSize!==void 0?n.bevelSize:d-.1,S=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,h=n.extrudePath,m=n.UVGenerator!==void 0?n.UVGenerator:QR,y,x=!1,E,A,_,T;if(h){y=h.getSpacedPoints(u),x=!0,f=!1;let st=h.isCatmullRomCurve3?h.closed:!1;E=h.computeFrenetFrames(u,st),A=new I,_=new I,T=new I}f||(g=0,d=0,v=0,S=0);let O=o.extractPoints(c),R=O.shape,U=O.holes;if(!Cr.isClockWise(R)){R=R.reverse();for(let st=0,ht=U.length;st<ht;st++){let ct=U[st];Cr.isClockWise(ct)&&(U[st]=ct.reverse())}}function K(st){let ct=10000000000000001e-36,wt=st[0];for(let gt=1;gt<=st.length;gt++){let kt=gt%st.length,Lt=st[kt],Kt=Lt.x-wt.x,qt=Lt.y-wt.y,jt=Kt*Kt+qt*qt,L=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(wt.x),Math.abs(wt.y)),Ae=ct*L*L;if(jt<=Ae){st.splice(kt,1),gt--;continue}wt=Lt}}K(R),U.forEach(K);let C=U.length,G=R;for(let st=0;st<C;st++){let ht=U[st];R=R.concat(ht)}function Y(st,ht,ct){return ht||Wt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(ht,ct)}let P=R.length;function ot(st,ht,ct){let wt,gt,kt,Lt=st.x-ht.x,Kt=st.y-ht.y,qt=ct.x-st.x,jt=ct.y-st.y,L=Lt*Lt+Kt*Kt,Ae=Lt*jt-Kt*qt;if(Math.abs(Ae)>Number.EPSILON){let te=Math.sqrt(L),de=Math.sqrt(qt*qt+jt*jt),mt=ht.x-Kt/te,Ne=ht.y+Lt/te,zt=ct.x-jt/de,Gt=ct.y+qt/de,w=((zt-mt)*jt-(Gt-Ne)*qt)/(Lt*jt-Kt*qt);wt=mt+Lt*w-st.x,gt=Ne+Kt*w-st.y;let M=wt*wt+gt*gt;if(M<=2)return new Mt(wt,gt);kt=Math.sqrt(M/2)}else{let te=!1;Lt>Number.EPSILON?qt>Number.EPSILON&&(te=!0):Lt<-Number.EPSILON?qt<-Number.EPSILON&&(te=!0):Math.sign(Kt)===Math.sign(jt)&&(te=!0),te?(wt=-Kt,gt=Lt,kt=Math.sqrt(L)):(wt=Lt,gt=Kt,kt=Math.sqrt(L/2))}return new Mt(wt/kt,gt/kt)}let W=[];for(let st=0,ht=G.length,ct=ht-1,wt=st+1;st<ht;st++,ct++,wt++)ct===ht&&(ct=0),wt===ht&&(wt=0),W[st]=ot(G[st],G[ct],G[wt]);let Z=[],nt,Tt=W.concat();for(let st=0,ht=C;st<ht;st++){let ct=U[st];nt=[];for(let wt=0,gt=ct.length,kt=gt-1,Lt=wt+1;wt<gt;wt++,kt++,Lt++)kt===gt&&(kt=0),Lt===gt&&(Lt=0),nt[wt]=ot(ct[wt],ct[kt],ct[Lt]);Z.push(nt),Tt=Tt.concat(nt)}let Rt;if(g===0)Rt=Cr.triangulateShape(G,U);else{let st=[],ht=[];for(let ct=0;ct<g;ct++){let wt=ct/g,gt=d*Math.cos(wt*Math.PI/2),kt=v*Math.sin(wt*Math.PI/2)+S;for(let Lt=0,Kt=G.length;Lt<Kt;Lt++){let qt=Y(G[Lt],W[Lt],kt);Ot(qt.x,qt.y,-gt),wt===0&&st.push(qt)}for(let Lt=0,Kt=C;Lt<Kt;Lt++){let qt=U[Lt];nt=Z[Lt];let jt=[];for(let L=0,Ae=qt.length;L<Ae;L++){let te=Y(qt[L],nt[L],kt);Ot(te.x,te.y,-gt),wt===0&&jt.push(te)}wt===0&&ht.push(jt)}}Rt=Cr.triangulateShape(st,ht)}let j=Rt.length,yt=v+S;for(let st=0;st<P;st++){let ht=f?Y(R[st],Tt[st],yt):R[st];x?(_.copy(E.normals[0]).multiplyScalar(ht.x),A.copy(E.binormals[0]).multiplyScalar(ht.y),T.copy(y[0]).add(_).add(A),Ot(T.x,T.y,T.z)):Ot(ht.x,ht.y,0)}for(let st=1;st<=u;st++)for(let ht=0;ht<P;ht++){let ct=f?Y(R[ht],Tt[ht],yt):R[ht];x?(_.copy(E.normals[st]).multiplyScalar(ct.x),A.copy(E.binormals[st]).multiplyScalar(ct.y),T.copy(y[st]).add(_).add(A),Ot(T.x,T.y,T.z)):Ot(ct.x,ct.y,p/u*st)}for(let st=g-1;st>=0;st--){let ht=st/g,ct=d*Math.cos(ht*Math.PI/2),wt=v*Math.sin(ht*Math.PI/2)+S;for(let gt=0,kt=G.length;gt<kt;gt++){let Lt=Y(G[gt],W[gt],wt);Ot(Lt.x,Lt.y,p+ct)}for(let gt=0,kt=U.length;gt<kt;gt++){let Lt=U[gt];nt=Z[gt];for(let Kt=0,qt=Lt.length;Kt<qt;Kt++){let jt=Y(Lt[Kt],nt[Kt],wt);x?Ot(jt.x,jt.y+y[u-1].y,y[u-1].x+ct):Ot(jt.x,jt.y,p+ct)}}}At(),Bt();function At(){let st=s.length/3;if(f){let ht=0,ct=P*ht;for(let wt=0;wt<j;wt++){let gt=Rt[wt];Qt(gt[2]+ct,gt[1]+ct,gt[0]+ct)}ht=u+g*2,ct=P*ht;for(let wt=0;wt<j;wt++){let gt=Rt[wt];Qt(gt[0]+ct,gt[1]+ct,gt[2]+ct)}}else{for(let ht=0;ht<j;ht++){let ct=Rt[ht];Qt(ct[2],ct[1],ct[0])}for(let ht=0;ht<j;ht++){let ct=Rt[ht];Qt(ct[0]+P*u,ct[1]+P*u,ct[2]+P*u)}}i.addGroup(st,s.length/3-st,0)}function Bt(){let st=s.length/3,ht=0;St(G,ht),ht+=G.length;for(let ct=0,wt=U.length;ct<wt;ct++){let gt=U[ct];St(gt,ht),ht+=gt.length}i.addGroup(st,s.length/3-st,1)}function St(st,ht){let ct=st.length;for(;--ct>=0;){let wt=ct,gt=ct-1;gt<0&&(gt=st.length-1);for(let kt=0,Lt=u+g*2;kt<Lt;kt++){let Kt=P*kt,qt=P*(kt+1),jt=ht+wt+Kt,L=ht+gt+Kt,Ae=ht+gt+qt,te=ht+wt+qt;It(jt,L,Ae,te)}}}function Ot(st,ht,ct){l.push(st),l.push(ht),l.push(ct)}function Qt(st,ht,ct){Ht(st),Ht(ht),Ht(ct);let wt=s.length/3,gt=m.generateTopUV(i,s,wt-3,wt-2,wt-1);ne(gt[0]),ne(gt[1]),ne(gt[2])}function It(st,ht,ct,wt){Ht(st),Ht(ht),Ht(wt),Ht(ht),Ht(ct),Ht(wt);let gt=s.length/3,kt=m.generateSideWallUV(i,s,gt-6,gt-3,gt-2,gt-1);ne(kt[0]),ne(kt[1]),ne(kt[3]),ne(kt[1]),ne(kt[2]),ne(kt[3])}function Ht(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function ne(st){a.push(st.x),a.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return jR(n,i,t)}static fromJSON(t,n){let i=[];for(let a=0,r=t.shapes.length;a<r;a++){let o=n[t.shapes[a]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new W0[s.type]().fromJSON(s)),new e(i,t.options)}},QR={generateTopUV:function(e,t,n,i,s){let a=t[n*3],r=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new Mt(a,r),new Mt(o,l),new Mt(c,u)]},generateSideWallUV:function(e,t,n,i,s,a){let r=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],u=t[i*3+1],p=t[i*3+2],f=t[s*3],d=t[s*3+1],v=t[s*3+2],S=t[a*3],g=t[a*3+1],h=t[a*3+2];return Math.abs(o-u)<Math.abs(r-c)?[new Mt(r,1-l),new Mt(c,1-p),new Mt(f,1-v),new Mt(S,1-h)]:[new Mt(o,1-l),new Mt(u,1-p),new Mt(d,1-v),new Mt(g,1-h)]}};function jR(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let a=e[i];n.shapes.push(a.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Or=class e extends Qi{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,p=t/o,f=n/l,d=[],v=[],S=[],g=[];for(let h=0;h<u;h++){let m=h*f-r;for(let y=0;y<c;y++){let x=y*p-a;v.push(x,-m,0),S.push(0,0,1),g.push(y/o),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let m=0;m<o;m++){let y=m+c*h,x=m+c*(h+1),E=m+1+c*(h+1),A=m+1+c*h;d.push(y,x,A),d.push(x,E,A)}this.setIndex(d),this.setAttribute("position",new sn(v,3)),this.setAttribute("normal",new sn(S,3)),this.setAttribute("uv",new sn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function Fr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(zb(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(zb(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[n][i]=a}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Un(e){let t={};for(let n=0;n<e.length;n++){let i=Fr(e[n]);for(let s in i)t[s]=i[s]}return t}function zb(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function $R(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function wv(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var L1={clone:Fr,merge:Un},tC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pi=class extends Nr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tC,this.fragmentShader=eC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fr(t.uniforms),this.uniformsGroups=$R(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new se().setHex(s.value);break;case"v2":this.uniforms[i].value=new Mt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},id=class extends Pi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var sd=class extends Nr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=d1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ad=class extends Nr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function el(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Ch(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ya=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rd=class extends Ya{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:V0,endingEnd:V0}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case k0:a=t,o=2*n-i;break;case X0:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case k0:r=t,l=2*i-n;break;case X0:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(i-n)/(s-n),S=v*v,g=S*v,h=-f*g+2*f*S-f*v,m=(1+f)*g+(-1.5-2*f)*S+(-.5+f)*v+1,y=(-1-d)*g+(1.5+d)*S+.5*v,x=d*g-d*S;for(let E=0;E!==o;++E)a[E]=h*r[u+E]+m*r[c+E]+y*r[l+E]+x*r[p+E];return a}},od=class extends Ya{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-n)/(s-n),p=1-u;for(let f=0;f!==o;++f)a[f]=r[c+f]*p+r[l+f]*u;return a}},ld=class extends Ya{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cd=class extends Ya{interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let v=(i-n)/(s-n),S=1-v;for(let g=0;g!==o;++g)a[g]=r[c+g]*S+r[l+g]*v;return a}let f=o*2,d=t-1;for(let v=0;v!==o;++v){let S=r[c+v],g=r[l+v],h=d*f+v*2,m=p[h],y=p[h+1],x=t*f+v*2,E=u[x],A=u[x+1],_=iC(i,n,m,E,s);a[v]=U1(_,S,y,A,g)}return a}};function U1(e,t,n,i,s){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*i+e*e*e*s}function nC(e,t,n,i,s){let a=1-e;return 3*a*a*(n-t)+6*a*e*(i-n)+3*e*e*(s-i)}function iC(e,t,n,i,s){let a=(e-t)/(s-t);for(let r=0;r<8;r++){let o=U1(a,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=nC(a,t,n,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var vi=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=el(n,this.TimeBufferType),this.values=el(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:el(t.times,Array),values:el(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ch(t.settings)&&(i.settings={inTangents:el(t.settings.inTangents,Array),outTangents:el(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ld(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new od(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new cd(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Uc:n=this.InterpolantFactoryMethodDiscrete;break;case kh:n=this.InterpolantFactoryMethodLinear;break;case Lh:n=this.InterpolantFactoryMethodSmooth;break;case G0:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uc;case this.InterpolantFactoryMethodLinear:return kh;case this.InterpolantFactoryMethodSmooth:return Lh;case this.InterpolantFactoryMethodBezier:return G0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;Ch(this.settings)&&(Fb(this.settings.inTangents,t),Fb(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;Ch(this.settings)&&(Hb(this.settings.inTangents,t),Hb(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&aR(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Lh,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*i,f=p-i,d=p+i;for(let v=0;v!==i;++v){let S=n[p+v];if(S!==n[f+v]||S!==n[d+v]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let p=o*i,f=r*i;for(let d=0;d!==i;++d)n[f+d]=n[p+d]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,Ch(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fb(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Hb(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=kh;var Za=class extends vi{constructor(t,n,i){super(t,n,i)}};Za.prototype.ValueTypeName="bool";Za.prototype.ValueBufferType=Array;Za.prototype.DefaultInterpolation=Uc;Za.prototype.InterpolantFactoryMethodLinear=void 0;Za.prototype.InterpolantFactoryMethodSmooth=void 0;var ud=class extends vi{constructor(t,n,i,s){super(t,n,i,s)}};ud.prototype.ValueTypeName="color";var fd=class extends vi{constructor(t,n,i,s){super(t,n,i,s)}};fd.prototype.ValueTypeName="number";var hd=class extends Ya{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let u=c+o;c!==u;c+=4)Ts.slerpFlat(a,0,r,c-o,r,c,l);return a}},iu=class extends vi{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new hd(this.times,this.values,this.getValueSize(),t)}};iu.prototype.ValueTypeName="quaternion";iu.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends vi{constructor(t,n,i){super(t,n,i)}};Ja.prototype.ValueTypeName="string";Ja.prototype.ValueBufferType=Array;Ja.prototype.DefaultInterpolation=Uc;Ja.prototype.InterpolantFactoryMethodLinear=void 0;Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var dd=class extends vi{constructor(t,n,i,s){super(t,n,i,s)}};dd.prototype.ValueTypeName="vector";var pd=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,f=c.length;p<f;p+=2){let d=c[p],v=c[p+1];if(d.global&&(d.lastIndex=0),d.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},O1=new pd,md=class{constructor(t){this.manager=t!==void 0?t:O1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};md.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nh=new I,Dh=new Ts,xs=new I,su=class extends Ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Nh,Dh,xs),xs.x===1&&xs.y===1&&xs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nh,Dh,xs.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(Nh,Dh,xs),xs.x===1&&xs.y===1&&xs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nh,Dh,xs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ka=new I,Gb=new Mt,Vb=new Mt,pi=class extends su{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Xh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(v0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xh*2*Math.atan(Math.tan(v0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){ka.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ka.x,ka.y).multiplyScalar(-t/ka.z),ka.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ka.x,ka.y).multiplyScalar(-t/ka.z)}getViewSize(t,n){return this.getViewBounds(t,Gb,Vb),n.subVectors(Vb,Gb)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(v0*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var hl=class extends su{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var au=class extends Qi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var nl=-90,il=1,dl=class extends Ii{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pi(nl,il,t,n);s.layers=this.layers,this.add(s);let a=new pi(nl,il,t,n);a.layers=this.layers,this.add(a);let r=new pi(nl,il,t,n);r.layers=this.layers,this.add(r);let o=new pi(nl,il,t,n);o.layers=this.layers,this.add(o);let l=new pi(nl,il,t,n);l.layers=this.layers,this.add(l);let c=new pi(nl,il,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,u]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),t.setRenderTarget(p,f,d),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},gd=class extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rv="\\[\\]\\.:\\/",sC=new RegExp("["+Rv+"]","g"),Cv="[^"+Rv+"]",aC="[^"+Rv.replace("\\.","")+"]",rC=/((?:WC+[\/:])*)/.source.replace("WC",Cv),oC=/(WCOD+)?/.source.replace("WCOD",aC),lC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cv),cC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cv),uC=new RegExp("^"+rC+oC+lC+cC+"$"),fC=["material","materials","bones","map"],J0=class{constructor(t,n,i){let s=i||Pe.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Pe=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sC,"")}static parseTrackName(t){let n=uC.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);fC.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=J0;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DL=new Float32Array(1);var Iv=class Iv{constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let a=this.elements;return a[0]=t,a[2]=n,a[1]=i,a[3]=s,this}};Iv.prototype.isMatrix2=!0;var K0=Iv;function Nv(e,t,n,i){let s=hC(i);switch(n){case gv:return e*t;case _v:return e*t/s.components*s.byteLength;case Td:return e*t/s.components*s.byteLength;case Qa:return e*t*2/s.components*s.byteLength;case Ed:return e*t*2/s.components*s.byteLength;case vv:return e*t*3/s.components*s.byteLength;case es:return e*t*4/s.components*s.byteLength;case Ad:return e*t*4/s.components*s.byteLength;case lu:case cu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case uu:case fu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Rd:case Nd:return Math.max(e,16)*Math.max(t,8)/4;case wd:case Cd:return Math.max(e,8)*Math.max(t,8)/2;case Dd:case Ld:case Od:case Id:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ud:case hu:case Pd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Bd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case zd:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Fd:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Hd:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Gd:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Vd:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case kd:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Xd:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Wd:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case qd:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Yd:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Zd:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Jd:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Kd:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Qd:case jd:case $d:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tp:case ep:return Math.ceil(e/4)*Math.ceil(t/4)*8;case du:case np:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function hC(e){switch(e){case _i:case hv:return{byteLength:1,components:1};case vl:case dv:case ts:return{byteLength:2,components:1};case Md:case bd:return{byteLength:2,components:4};case ji:case Sd:case $i:return{byteLength:4,components:1};case pv:case mv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function nT(){let e=null,t=!1,n=null,i=null;function s(a,r){i=e.requestAnimationFrame(s),n(a,r)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function pC(e){let t=new WeakMap;function n(o,l){let c=o.array,u=o.usage,p=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let u=l.array,p=l.updateRanges;if(e.bindBuffer(c,o),p.length===0)e.bufferSubData(c,0,u);else{p.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<p.length;d++){let v=p[f],S=p[d];S.start<=v.start+v.count+1?v.count=Math.max(v.count,S.start+S.count-v.start):(++f,p[f]=S)}p.length=f+1;for(let d=0,v=p.length;d<v;d++){let S=p[d];e.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var mC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gC=`#ifdef USE_ALPHAHASH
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
#endif`,vC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_C=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,SC=`#ifdef USE_AOMAP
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
#endif`,MC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bC=`#ifdef USE_BATCHING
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
#endif`,TC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,EC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,AC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,RC=`#ifdef USE_IRIDESCENCE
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
#endif`,CC=`#ifdef USE_BUMPMAP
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
#endif`,NC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,DC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,LC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,UC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,OC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,IC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,PC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,BC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zC=`#define PI 3.141592653589793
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
} // validated`,FC=`vec3 transformedNormal = objectNormal;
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
#endif`,HC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,GC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,VC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,XC="gl_FragColor = linearToOutputTexel( gl_FragColor );",WC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qC=`#ifdef USE_ENVMAP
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
#endif`,YC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ZC=`#ifdef USE_ENVMAP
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
#endif`,JC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,KC=`#ifdef USE_ENVMAP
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
#endif`,QC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$C=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e3=`#ifdef USE_GRADIENTMAP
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
}`,n3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,r3=`#ifdef USE_ENVMAP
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
#endif`,o3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f3=`PhysicalMaterial material;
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
#endif`,h3=`uniform sampler2D dfgLUT;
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
}`,d3=`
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
#endif`,p3=`#if defined( RE_IndirectDiffuse )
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
#endif`,m3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g3=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,v3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T3=`#if defined( USE_POINTS_UV )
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
#endif`,E3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R3=`#if defined( USE_MORPHCOLORS )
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
#endif`,C3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N3=`#ifdef USE_MORPHTARGETS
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
#endif`,D3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,B3=`#ifdef USE_NORMALMAP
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
#endif`,z3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$3=`float getShadowMask() {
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
}`,t2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e2=`#ifdef USE_SKINNING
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
#endif`,n2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i2=`#ifdef USE_SKINNING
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
#endif`,s2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l2=`#ifdef USE_TRANSMISSION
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
#endif`,c2=`#ifdef USE_TRANSMISSION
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
#endif`,u2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,p2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m2=`uniform sampler2D t2D;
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
}`,g2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v2=`uniform float backgroundBlurriness;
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
}`,_2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x2=`#include <common>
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
}`,S2=`#if DEPTH_PACKING == 3200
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
}`,M2=`#define DISTANCE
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
}`,b2=`#define DISTANCE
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
}`,T2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A2=`uniform float scale;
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
}`,w2=`uniform vec3 diffuse;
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
}`,R2=`#include <common>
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
}`,C2=`uniform vec3 diffuse;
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
}`,N2=`#define LAMBERT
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
}`,D2=`#define LAMBERT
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
}`,L2=`#define MATCAP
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
}`,U2=`#define MATCAP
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
}`,O2=`#define NORMAL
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
}`,I2=`#define NORMAL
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
}`,P2=`#define PHONG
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
}`,B2=`#define PHONG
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
}`,z2=`#define STANDARD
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
}`,F2=`#define STANDARD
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
}`,H2=`#define TOON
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
}`,G2=`#define TOON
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
}`,V2=`uniform float size;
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
}`,k2=`uniform vec3 diffuse;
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
}`,X2=`#include <common>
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
}`,W2=`uniform vec3 color;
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
}`,q2=`uniform float rotation;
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
}`,Y2=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:mC,alphahash_pars_fragment:gC,alphamap_fragment:vC,alphamap_pars_fragment:_C,alphatest_fragment:yC,alphatest_pars_fragment:xC,aomap_fragment:SC,aomap_pars_fragment:MC,batching_pars_vertex:bC,batching_vertex:TC,begin_vertex:EC,beginnormal_vertex:AC,bsdfs:wC,iridescence_fragment:RC,bumpmap_pars_fragment:CC,clipping_planes_fragment:NC,clipping_planes_pars_fragment:DC,clipping_planes_pars_vertex:LC,clipping_planes_vertex:UC,color_fragment:OC,color_pars_fragment:IC,color_pars_vertex:PC,color_vertex:BC,common:zC,defaultnormal_vertex:FC,displacementmap_pars_vertex:HC,displacementmap_vertex:GC,emissivemap_fragment:VC,emissivemap_pars_fragment:kC,colorspace_fragment:XC,colorspace_pars_fragment:WC,envmap_fragment:qC,envmap_common_pars_fragment:YC,envmap_pars_fragment:ZC,envmap_pars_vertex:JC,envmap_physical_pars_fragment:r3,envmap_vertex:KC,fog_vertex:QC,fog_pars_vertex:jC,fog_fragment:$C,fog_pars_fragment:t3,gradientmap_pars_fragment:e3,lightmap_pars_fragment:n3,lights_lambert_fragment:i3,lights_lambert_pars_fragment:s3,lights_pars_begin:a3,lights_toon_fragment:o3,lights_toon_pars_fragment:l3,lights_phong_fragment:c3,lights_phong_pars_fragment:u3,lights_physical_fragment:f3,lights_physical_pars_fragment:h3,lights_fragment_begin:d3,lights_fragment_maps:p3,lights_fragment_end:m3,lightprobes_pars_fragment:g3,logdepthbuf_fragment:v3,logdepthbuf_pars_fragment:_3,logdepthbuf_pars_vertex:y3,logdepthbuf_vertex:x3,map_fragment:S3,map_pars_fragment:M3,map_particle_fragment:b3,map_particle_pars_fragment:T3,metalnessmap_fragment:E3,metalnessmap_pars_fragment:A3,morphinstance_vertex:w3,morphcolor_vertex:R3,morphnormal_vertex:C3,morphtarget_pars_vertex:N3,morphtarget_vertex:D3,normal_fragment_begin:L3,normal_fragment_maps:U3,normal_pars_fragment:O3,normal_pars_vertex:I3,normal_vertex:P3,normalmap_pars_fragment:B3,clearcoat_normal_fragment_begin:z3,clearcoat_normal_fragment_maps:F3,clearcoat_pars_fragment:H3,iridescence_pars_fragment:G3,opaque_fragment:V3,packing:k3,premultiplied_alpha_fragment:X3,project_vertex:W3,dithering_fragment:q3,dithering_pars_fragment:Y3,roughnessmap_fragment:Z3,roughnessmap_pars_fragment:J3,shadowmap_pars_fragment:K3,shadowmap_pars_vertex:Q3,shadowmap_vertex:j3,shadowmask_pars_fragment:$3,skinbase_vertex:t2,skinning_pars_vertex:e2,skinning_vertex:n2,skinnormal_vertex:i2,specularmap_fragment:s2,specularmap_pars_fragment:a2,tonemapping_fragment:r2,tonemapping_pars_fragment:o2,transmission_fragment:l2,transmission_pars_fragment:c2,uv_pars_fragment:u2,uv_pars_vertex:f2,uv_vertex:h2,worldpos_vertex:d2,background_vert:p2,background_frag:m2,backgroundCube_vert:g2,backgroundCube_frag:v2,cube_vert:_2,cube_frag:y2,depth_vert:x2,depth_frag:S2,distance_vert:M2,distance_frag:b2,equirect_vert:T2,equirect_frag:E2,linedashed_vert:A2,linedashed_frag:w2,meshbasic_vert:R2,meshbasic_frag:C2,meshlambert_vert:N2,meshlambert_frag:D2,meshmatcap_vert:L2,meshmatcap_frag:U2,meshnormal_vert:O2,meshnormal_frag:I2,meshphong_vert:P2,meshphong_frag:B2,meshphysical_vert:z2,meshphysical_frag:F2,meshtoon_vert:H2,meshtoon_frag:G2,points_vert:V2,points_frag:k2,shadow_vert:X2,shadow_frag:W2,sprite_vert:q2,sprite_frag:Y2},bt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Rs={basic:{uniforms:Un([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Un([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Un([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Un([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Un([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new se(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Un([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Un([bt.points,bt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Un([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Un([bt.common,bt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Un([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Un([bt.sprite,bt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:Un([bt.common,bt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:Un([bt.lights,bt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Rs.physical={uniforms:Un([Rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var ip={r:0,b:0,g:0},Z2=new ke,iT=new Yt;iT.set(-1,0,0,0,1,0,0,0,1);function J2(e,t,n,i,s,a){let r=new se(0),o=s===!0?0:1,l,c,u=null,p=0,f=null;function d(m){let y=m.isScene===!0?m.background:null;if(y&&y.isTexture){let x=m.backgroundBlurriness>0;y=t.get(y,x)}return y}function v(m){let y=!1,x=d(m);x===null?g(r,o):x&&x.isColor&&(g(x,1),y=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(m,y){let x=d(y);x&&x.isCubeTexture?(c===void 0&&(c=new Vn(new qa(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:Fr(Rs.backgroundCube.uniforms),vertexShader:Rs.backgroundCube.vertexShader,fragmentShader:Rs.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Z2.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(iT),c.material.toneMapped=he.getTransfer(x.colorSpace)!==xe,(u!==x||p!==x.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=x,p=x.version,f=e.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Vn(new Or(2,2),new Pi({name:"BackgroundMaterial",uniforms:Fr(Rs.background.uniforms),vertexShader:Rs.background.vertexShader,fragmentShader:Rs.background.fragmentShader,side:Ka,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=he.getTransfer(x.colorSpace)!==xe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||p!==x.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=x,p=x.version,f=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,y){m.getRGB(ip,wv(e)),n.buffers.color.setClear(ip.r,ip.g,ip.b,y,a)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,y=1){r.set(m),o=y,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:v,addToRenderList:S,dispose:h}}function K2(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=f(null),a=s,r=!1;function o(U,k,K,C,G){let Y=!1,P=p(U,C,K,k);a!==P&&(a=P,c(a.object)),Y=d(U,C,K,G),Y&&v(U,C,K,G),G!==null&&t.update(G,e.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,x(U,k,K,C),G!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return e.createVertexArray()}function c(U){return e.bindVertexArray(U)}function u(U){return e.deleteVertexArray(U)}function p(U,k,K,C){let G=C.wireframe===!0,Y=i[k.id];Y===void 0&&(Y={},i[k.id]=Y);let P=U.isInstancedMesh===!0?U.id:0,ot=Y[P];ot===void 0&&(ot={},Y[P]=ot);let W=ot[K.id];W===void 0&&(W={},ot[K.id]=W);let Z=W[G];return Z===void 0&&(Z=f(l()),W[G]=Z),Z}function f(U){let k=[],K=[],C=[];for(let G=0;G<n;G++)k[G]=0,K[G]=0,C[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:K,attributeDivisors:C,object:U,attributes:{},index:null}}function d(U,k,K,C){let G=a.attributes,Y=k.attributes,P=0,ot=K.getAttributes();for(let W in ot)if(ot[W].location>=0){let nt=G[W],Tt=Y[W];if(Tt===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(Tt=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(Tt=U.instanceColor)),nt===void 0||nt.attribute!==Tt||Tt&&nt.data!==Tt.data)return!0;P++}return a.attributesNum!==P||a.index!==C}function v(U,k,K,C){let G={},Y=k.attributes,P=0,ot=K.getAttributes();for(let W in ot)if(ot[W].location>=0){let nt=Y[W];nt===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(nt=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(nt=U.instanceColor));let Tt={};Tt.attribute=nt,nt&&nt.data&&(Tt.data=nt.data),G[W]=Tt,P++}a.attributes=G,a.attributesNum=P,a.index=C}function S(){let U=a.newAttributes;for(let k=0,K=U.length;k<K;k++)U[k]=0}function g(U){h(U,0)}function h(U,k){let K=a.newAttributes,C=a.enabledAttributes,G=a.attributeDivisors;K[U]=1,C[U]===0&&(e.enableVertexAttribArray(U),C[U]=1),G[U]!==k&&(e.vertexAttribDivisor(U,k),G[U]=k)}function m(){let U=a.newAttributes,k=a.enabledAttributes;for(let K=0,C=k.length;K<C;K++)k[K]!==U[K]&&(e.disableVertexAttribArray(K),k[K]=0)}function y(U,k,K,C,G,Y,P){P===!0?e.vertexAttribIPointer(U,k,K,G,Y):e.vertexAttribPointer(U,k,K,C,G,Y)}function x(U,k,K,C){S();let G=C.attributes,Y=K.getAttributes(),P=k.defaultAttributeValues;for(let ot in Y){let W=Y[ot];if(W.location>=0){let Z=G[ot];if(Z===void 0&&(ot==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),ot==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor)),Z!==void 0){let nt=Z.normalized,Tt=Z.itemSize,Rt=t.get(Z);if(Rt===void 0)continue;let j=Rt.buffer,yt=Rt.type,At=Rt.bytesPerElement,Bt=yt===e.INT||yt===e.UNSIGNED_INT||Z.gpuType===Sd;if(Z.isInterleavedBufferAttribute){let St=Z.data,Ot=St.isInterleavedBuffer===!0?St.stride:St.itemSize,Qt=Z.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let It=0;It<W.locationSize;It++)h(W.location+It,St.meshPerAttribute);U.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let It=0;It<W.locationSize;It++)g(W.location+It);e.bindBuffer(e.ARRAY_BUFFER,j);for(let It=0;It<W.locationSize;It++)y(W.location+It,Tt/W.locationSize,yt,nt,Ot*At,(Qt+Tt/W.locationSize*It)*At,Bt)}else{if(Z.isInstancedBufferAttribute){for(let St=0;St<W.locationSize;St++)h(W.location+St,Z.meshPerAttribute);U.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let St=0;St<W.locationSize;St++)g(W.location+St);e.bindBuffer(e.ARRAY_BUFFER,j);for(let St=0;St<W.locationSize;St++)y(W.location+St,Tt/W.locationSize,yt,nt,Tt*At,Tt/W.locationSize*St*At,Bt)}}else if(P!==void 0){let nt=P[ot];if(nt!==void 0)switch(nt.length){case 2:e.vertexAttrib2fv(W.location,nt);break;case 3:e.vertexAttrib3fv(W.location,nt);break;case 4:e.vertexAttrib4fv(W.location,nt);break;default:e.vertexAttrib1fv(W.location,nt)}}}}m()}function E(){O();for(let U in i){let k=i[U];for(let K in k){let C=k[K];for(let G in C){let Y=C[G];for(let P in Y)u(Y[P].object),delete Y[P];delete C[G]}}delete i[U]}}function A(U){if(i[U.id]===void 0)return;let k=i[U.id];for(let K in k){let C=k[K];for(let G in C){let Y=C[G];for(let P in Y)u(Y[P].object),delete Y[P];delete C[G]}}delete i[U.id]}function _(U){for(let k in i){let K=i[k];for(let C in K){let G=K[C];if(G[U.id]===void 0)continue;let Y=G[U.id];for(let P in Y)u(Y[P].object),delete Y[P];delete G[U.id]}}}function T(U){for(let k in i){let K=i[k],C=U.isInstancedMesh===!0?U.id:0,G=K[C];if(G!==void 0){for(let Y in G){let P=G[Y];for(let ot in P)u(P[ot].object),delete P[ot];delete G[Y]}delete K[C],Object.keys(K).length===0&&delete i[k]}}}function O(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:g,disableUnusedAttributes:m}}function Q2(e,t,n){let i;function s(l){i=l}function a(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,u){u!==0&&(e.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];n.update(f,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function j2(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(_){return!(_!==es&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===ts&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==_i&&_!==$i&&!T&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);u!==c&&(Vt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:x,maxSamples:E,samples:A}}function $2(e){let t=this,n=null,i=0,s=!1,a=!1,r=new Ji,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let d=p.length!==0||f||i!==0||s;return s=f,i=p.length,d},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,f){n=u(p,f,0)},this.setState=function(p,f,d){let v=p.clippingPlanes,S=p.clipIntersection,g=p.clipShadows,h=e.get(p);if(!s||v===null||v.length===0||a&&!g)a?u(null):c();else{let m=a?0:i,y=m*4,x=h.clippingState||null;l.value=x,x=u(v,f,y,d);for(let E=0;E!==y;++E)x[E]=n[E];h.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(p,f,d,v){let S=p!==null?p.length:0,g=null;if(S!==0){if(g=l.value,v!==!0||g===null){let h=d+S*4,m=f.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<h)&&(g=new Float32Array(h));for(let y=0,x=d;y!==S;++y,x+=4)r.copy(p[y]).applyMatrix4(m,o),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}var gu=class extends mi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new kc(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qa(5,5,5),a=new Pi({name:"CubemapFromEquirect",uniforms:Fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kn,blending:Ir});a.uniforms.tEquirect.value=n;let r=new Vn(s,a),o=n.minFilter;return n.minFilter===na&&(n.minFilter=Hn),new dl(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},I1=256,tN=3,eN=20,sT=256,aT=16,nN=3,iN=new I,sN=new se,ap=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dl(1,10,null),this._boxMesh=new Vn(new qa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=iN}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(sN));let g=new dl(i,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=v,t.background=S,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=z1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=B1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(I1,A1(t))}_fromTexture(t,n){t.mapping===Br||t.mapping===gl?this._setSize(t.image.length===0?I1:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=P1(t,!1,!1),i=Math.log2(t)-tN;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=P1(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=t,a.activeMipmapLevel=n;let r=t.width>>n;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Br||t.mapping===gl?(this._cubemapMaterial===null&&(this._cubemapMaterial=z1()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=B1()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=aN(),this._integrationMaterial=rN());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/aT);for(let r=0;r<=i;r++){let o=e.lodToRoughness(r,i);if(r>i-nN)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(sT*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=oN());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(a,0,i)}};function P1(e,t,n){return new gu(e,{minFilter:na,generateMipmaps:t,type:ts,colorSpace:Oc,depthBuffer:n})}function vu(e,t,n){return new Pi({name:e,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:n,side:kn,blending:Ir,depthTest:!1,depthWrite:!1})}function aN(){return vu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sT}u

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
	`)}function rN(){return vu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:aT}},`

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
	`)}function oN(){return vu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eN}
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
	`)}function B1(){return vu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function z1(){return vu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function lN(e){let t=new WeakMap,n=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?r(f):a(f)}function a(f){if(f&&f.isTexture){let d=f.mapping;if(d===_d||d===yd)if(t.has(f)){let v=t.get(f).texture;return o(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let S=new gu(v.height);return S.fromEquirectangularTexture(e,f),t.set(f,S),f.addEventListener("dispose",c),o(S.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,v=d===_d||d===yd,S=d===Br||d===gl;if(v||S){let g=n.get(f),h=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return i===null&&(i=new ap(e)),g=v?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),g.texture;if(g!==void 0)return g.texture;{let m=f.image;return v&&m&&m.height>0||S&&m&&l(m)?(i===null&&(i=new ap(e)),g=v?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===_d?f.mapping=Br:d===yd&&(f.mapping=gl),f}function l(f){let d=0,v=6;for(let S=0;S<v;S++)f[S]!==void 0&&d++;return d===v}function c(f){let d=f.target;d.removeEventListener("dispose",c);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let v=n.get(d);v!==void 0&&(n.delete(d),v.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function cN(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Nc("WebGLRenderer: "+i+" extension not supported."),s}}}function uN(e,t,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let g in v.attributes)t.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],r.unregister(v);let S=a.get(v);S&&(t.remove(S),a.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function c(v,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),r.register(S,S.id,S),n.memory.geometries++),S}function u(v){let S=v.attributes;for(let g in S)t.update(S[g],e.ARRAY_BUFFER)}function p(v){let S=v.index,g=v.attributes.position,h=0;if(g===void 0)return;let m=S!==null?S.array.length:g.array.length/3-1,y=g.count>=65535?Vc:Gc,x=new y(Math.ceil(m/3)*6,1),E=x.array;if(S!==null){let _=S.array;h=S.version;for(let T=0,O=0;T<m;T+=3){let R=_[T+0],U=_[T+1],k=_[T+2];E[O++]=R,E[O++]=U,E[O++]=U,E[O++]=k,E[O++]=k,E[O++]=R}}else{h=g.version;for(let _=0,T=0;_<m;_+=3){let O=_+0,R=_+1,U=_+2;E[T++]=O,E[T++]=R,E[T++]=R,E[T++]=U,E[T++]=U,E[T++]=O}}x.version=h;let A=a.get(v);A&&t.remove(A),a.set(v,x)}function f(v){let S=a.get(v);if(S){let g=v.index;g!==null&&S.version<g.version&&p(v)}else p(v);return a.get(v)}function d(){for(let v in s){let S=s[v].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function fN(e,t,n){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,f){e.drawElements(i,f,a,p*r),n.update(f,i,1)}function c(p,f,d){d!==0&&(e.drawElementsInstanced(i,f,a,p*r,d),n.update(f,i,d))}function u(p,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,p,0,d);let S=0;for(let g=0;g<d;g++)S+=f[g];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function hN(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:Wt("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function dN(e,t,n){let i=new WeakMap,s=new Xe;function a(r,o,l){let c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==p){let O=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],y=0;d===!0&&(y=1),v===!0&&(y=2),S===!0&&(y=3);let x=o.attributes.position.count*y,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let A=new Float32Array(x*E*4*p),_=new zc(A,x,E,p);_.type=$i,_.needsUpdate=!0;let T=y*4;for(let R=0;R<p;R++){let U=g[R],k=h[R],K=m[R],C=x*E*4*R;for(let G=0;G<U.count;G++){let Y=G*T;d===!0&&(s.fromBufferAttribute(U,G),A[C+Y+0]=s.x,A[C+Y+1]=s.y,A[C+Y+2]=s.z,A[C+Y+3]=0),v===!0&&(s.fromBufferAttribute(k,G),A[C+Y+4]=s.x,A[C+Y+5]=s.y,A[C+Y+6]=s.z,A[C+Y+7]=0),S===!0&&(s.fromBufferAttribute(K,G),A[C+Y+8]=s.x,A[C+Y+9]=s.y,A[C+Y+10]=s.z,A[C+Y+11]=K.itemSize===4?s.w:1)}}f={count:p,texture:_,size:new Mt(x,E)},i.set(o,f),o.addEventListener("dispose",O)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let d=0;for(let S=0;S<c.length;S++)d+=c[S];let v=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:a}}function pN(e,t,n,i,s){let a=new WeakMap;function r(c){let u=s.render.frame,p=c.geometry,f=t.get(c,p);if(a.get(f)!==u&&(t.update(f),a.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;a.get(d)!==u&&(d.update(),a.set(d,u))}return f}function o(){a=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:r,dispose:o}}var mN={[sv]:"LINEAR_TONE_MAPPING",[av]:"REINHARD_TONE_MAPPING",[rv]:"CINEON_TONE_MAPPING",[ov]:"ACES_FILMIC_TONE_MAPPING",[cv]:"AGX_TONE_MAPPING",[uv]:"NEUTRAL_TONE_MAPPING",[lv]:"CUSTOM_TONE_MAPPING"};function gN(e,t,n,i,s,a){let r=new mi(t,n,{type:e,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Qi;u.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new sn([0,2,0,0,2,0],2));let p=new id({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Vn(u,p),d=new hl(-1,1,1,-1,0,1),v=null,S=null,g=!1,h,m=null,y=[],x=!1;this.setSize=function(E,A){r.setSize(E,A),o!==null&&o.setSize(E,A),l!==null&&l.setSize(E,A);for(let _=0;_<y.length;_++){let T=y[_];T.setSize&&T.setSize(E,A)}},this.setEffects=function(E){y=E,x=y.length>0&&y[0].isRenderPass===!0;let A=r.width,_=r.height;y.length>0&&o===null&&(o=new mi(A,_,{type:ts,depthBuffer:!1,stencilBuffer:!1}),l=new mi(A,_,{type:ts,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&y.some(O=>O.needsDepthTexture===!0);T!==(r.depthTexture!==null)&&(T===!0&&c===null&&(c=new ta(A,_),a===!0&&(c.format=ia,c.type=zr)),r.dispose(),r.depthTexture=T?c:null,r.resolveDepthBuffer=T,r.storeMultisampledDepthBuffer=T);for(let O=0;O<y.length;O++){let R=y[O];R.setSize&&R.setSize(A,_),T&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,A){if(g||E.toneMapping===As&&y.length===0)return!1;if(m=A,A!==null){let _=A.width,T=A.height;(r.width!==_||r.height!==T)&&this.setSize(_,T)}return x===!1&&E.setRenderTarget(r),h=E.toneMapping,E.toneMapping=As,!0},this.hasRenderPass=function(){return x},this.end=function(E,A){E.toneMapping=h,g=!0;let _=r,T=o;for(let O=0;O<y.length;O++){let R=y[O];R.enabled!==!1&&(R.render(E,T,_,A),R.needsSwap!==!1&&(_=T,T=T===o?l:o))}if(v!==E.outputColorSpace||S!==E.toneMapping){v=E.outputColorSpace,S=E.toneMapping,p.defines={},he.getTransfer(v)===xe&&(p.defines.SRGB_TRANSFER="");let O=mN[S];O&&(p.defines[O]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(m),E.render(f,d),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var rT=new Gn,oT=new ta(1,1),lT=new Wc(1),cT=new zc,uT=new Yh,fT=new kc,F1=[],H1=[],G1=new Float32Array(16),V1=new Float32Array(9),k1=new Float32Array(4);function xl(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=F1[s];if(a===void 0&&(a=new Float32Array(s),F1[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function an(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function rn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function op(e,t){let n=H1[t];n===void 0&&(n=new Int32Array(t),H1[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function vN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _N(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(an(n,t))return;e.uniform2fv(this.addr,t),rn(n,t)}}function yN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(an(n,t))return;e.uniform3fv(this.addr,t),rn(n,t)}}function xN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(an(n,t))return;e.uniform4fv(this.addr,t),rn(n,t)}}function SN(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(an(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),rn(n,t)}else{if(an(n,i))return;k1.set(i),e.uniformMatrix2fv(this.addr,!1,k1),rn(n,i)}}function MN(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(an(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),rn(n,t)}else{if(an(n,i))return;V1.set(i),e.uniformMatrix3fv(this.addr,!1,V1),rn(n,i)}}function bN(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(an(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),rn(n,t)}else{if(an(n,i))return;G1.set(i),e.uniformMatrix4fv(this.addr,!1,G1),rn(n,i)}}function TN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function EN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(an(n,t))return;e.uniform2iv(this.addr,t),rn(n,t)}}function AN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(an(n,t))return;e.uniform3iv(this.addr,t),rn(n,t)}}function wN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(an(n,t))return;e.uniform4iv(this.addr,t),rn(n,t)}}function RN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function CN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(an(n,t))return;e.uniform2uiv(this.addr,t),rn(n,t)}}function NN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(an(n,t))return;e.uniform3uiv(this.addr,t),rn(n,t)}}function DN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(an(n,t))return;e.uniform4uiv(this.addr,t),rn(n,t)}}function lp(e){return e.version===0&&(e.compareFunction=Mv,e.needsUpdate=!0),e}function LN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?a=lp(oT):a=rT,n.setTexture2D(t||a,s)}function UN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||uT,s)}function ON(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=lp(lT):a=fT,n.setTextureCube(t||a,s)}function IN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||cT,s)}function PN(e){switch(e){case 5126:return vN;case 35664:return _N;case 35665:return yN;case 35666:return xN;case 35674:return SN;case 35675:return MN;case 35676:return bN;case 5124:case 35670:return TN;case 35667:case 35671:return EN;case 35668:case 35672:return AN;case 35669:case 35673:return wN;case 5125:return RN;case 36294:return CN;case 36295:return NN;case 36296:return DN;case 35678:case 36198:case 36298:case 36306:case 35682:return LN;case 35679:case 36299:case 36307:return UN;case 35680:case 36300:case 36308:case 36293:return ON;case 36289:case 36303:case 36311:case 36292:return IN}}function BN(e,t){e.uniform1fv(this.addr,t)}function zN(e,t){let n=xl(t,this.size,2);e.uniform2fv(this.addr,n)}function FN(e,t){let n=xl(t,this.size,3);e.uniform3fv(this.addr,n)}function HN(e,t){let n=xl(t,this.size,4);e.uniform4fv(this.addr,n)}function GN(e,t){let n=xl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function VN(e,t){let n=xl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function kN(e,t){let n=xl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function XN(e,t){e.uniform1iv(this.addr,t)}function WN(e,t){e.uniform2iv(this.addr,t)}function qN(e,t){e.uniform3iv(this.addr,t)}function YN(e,t){e.uniform4iv(this.addr,t)}function ZN(e,t){e.uniform1uiv(this.addr,t)}function JN(e,t){e.uniform2uiv(this.addr,t)}function KN(e,t){e.uniform3uiv(this.addr,t)}function QN(e,t){e.uniform4uiv(this.addr,t)}function jN(e,t,n){let i=this.cache,s=t.length,a=op(n,s);an(i,a)||(e.uniform1iv(this.addr,a),rn(i,a));let r;this.type===e.SAMPLER_2D_SHADOW?r=lp(oT):r=rT;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||r,a[o])}function $N(e,t,n){let i=this.cache,s=t.length,a=op(n,s);an(i,a)||(e.uniform1iv(this.addr,a),rn(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||uT,a[r])}function tD(e,t,n){let i=this.cache,s=t.length,a=op(n,s);an(i,a)||(e.uniform1iv(this.addr,a),rn(i,a));let r;this.type===e.SAMPLER_CUBE_SHADOW?r=lp(lT):r=fT;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||r,a[o])}function eD(e,t,n){let i=this.cache,s=t.length,a=op(n,s);an(i,a)||(e.uniform1iv(this.addr,a),rn(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||cT,a[r])}function nD(e){switch(e){case 5126:return BN;case 35664:return zN;case 35665:return FN;case 35666:return HN;case 35674:return GN;case 35675:return VN;case 35676:return kN;case 5124:case 35670:return XN;case 35667:case 35671:return WN;case 35668:case 35672:return qN;case 35669:case 35673:return YN;case 5125:return ZN;case 36294:return JN;case 36295:return KN;case 36296:return QN;case 35678:case 36198:case 36298:case 36306:case 35682:return jN;case 35679:case 36299:case 36307:return $N;case 35680:case 36300:case 36308:case 36293:return tD;case 36289:case 36303:case 36311:case 36292:return eD}}var zv=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=PN(n.type)}},Fv=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=nD(n.type)}},Hv=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},Pv=/(\w+)(\])?(\[|\.)?/g;function X1(e,t){e.seq.push(t),e.map[t.id]=t}function iD(e,t,n){let i=e.name,s=i.length;for(Pv.lastIndex=0;;){let a=Pv.exec(i),r=Pv.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){X1(n,c===void 0?new zv(o,e,t):new Fv(o,e,t));break}else{let p=n.map[o];p===void 0&&(p=new Hv(o),X1(n,p)),n=p}}}var yl=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);iD(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function W1(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var sD=37297,aD=0;function rD(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var q1=new Yt;function oD(e){he._getMatrix(q1,he.workingColorSpace,e);let t=`mat3( ${q1.elements.map(n=>n.toFixed(4))} )`;switch(he.getTransfer(e)){case Ic:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Y1(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+rD(e.getShaderSource(t),o)}else return a}function lD(e,t){let n=oD(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cD={[sv]:"Linear",[av]:"Reinhard",[rv]:"Cineon",[ov]:"ACESFilmic",[cv]:"AgX",[uv]:"Neutral",[lv]:"Custom"};function uD(e,t){let n=cD[t];return n===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var sp=new I;function fD(){he.getLuminanceCoefficients(sp);let e=sp.x.toFixed(4),t=sp.y.toFixed(4),n=sp.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hD(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mu).join(`
`)}function dD(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function pD(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function mu(e){return e!==""}function Z1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function J1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mD=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gv(e){return e.replace(mD,gD)}function gD(e,t){let n=ee[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gv(n)}var vD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function K1(e){return e.replace(vD,_D)}function _D(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Q1(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var yD={[ru]:"SHADOWMAP_TYPE_PCF",[pl]:"SHADOWMAP_TYPE_VSM"};function xD(e){return yD[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var SD={[gl]:"ENVMAP_MODE_REFRACTION"};function MD(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":SD[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bD={[iv]:"ENVMAP_BLENDING_MULTIPLY",[u1]:"ENVMAP_BLENDING_MIX",[f1]:"ENVMAP_BLENDING_ADD"};function TD(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":bD[e.combine]||"ENVMAP_BLENDING_NONE"}function ED(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=xD(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=MD(n),p=TD(n),f=hD(n),d=dD(a),v=s.createProgram(),S,g,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(mu).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(mu).join(`
`),g.length>0&&(g+=`
`)):(S=[Q1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mu).join(`
`),g=[Q1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==As?"#define TONE_MAPPING":"",n.toneMapping!==As?ee.tonemapping_pars_fragment:"",n.toneMapping!==As?uD("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,lD("linearToOutputTexel",n.outputColorSpace),fD(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(mu).join(`
`)),r=Gv(r),r=Z1(r,n),r=J1(r,n),o=Gv(o),o=Z1(o,n),o=J1(o,n),r=K1(r),o=K1(o),n.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",n.glslVersion===bv?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===bv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let m=h+S+r,y=h+g+o,x=W1(s,s.VERTEX_SHADER,m),E=W1(s,s.FRAGMENT_SHADER,y);s.attachShader(v,x),s.attachShader(v,E),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(e.debug.checkShaderErrors){let U=s.getProgramInfoLog(v)||"",k=s.getShaderInfoLog(x)||"",K=s.getShaderInfoLog(E)||"",C=U.trim(),G=k.trim(),Y=K.trim(),P=!0,ot=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(P=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,v,x,E);else{let W=Y1(s,x,"vertex"),Z=Y1(s,E,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+W+`
`+Z)}else C!==""?Vt("WebGLProgram: Program Info Log:",C):(G===""||Y==="")&&(ot=!1);ot&&(R.diagnostics={runnable:P,programLog:C,vertexShader:{log:G,prefix:S},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(x),s.deleteShader(E),_=new yl(s,v),T=pD(s,v)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let O=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(v,sD)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=aD++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=x,this.fragmentShader=E,this}var AD=0,Vv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new kv(t),n.set(t,i)),i}},kv=class{constructor(t){this.id=AD++,this.code=t,this.usedTimes=0}};function wD(e){return e===Qa||e===hu||e===du}function RD(e,t,n,i,s,a){let r=new Fc,o=new Vv,l=new Set,c=[],u=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,T,O,R,U,k){let K=R.fog,C=U.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,P=t.get(_.envMap||G,Y),ot=f[_.type],W=i.precision;_.precision!==null&&(W=i.getMaxPrecision(_.precision),W!==_.precision&&Vt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let Z=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,nt=Z!==void 0?Z.length:0,Tt=0;C.morphAttributes.position!==void 0&&(Tt=1),C.morphAttributes.normal!==void 0&&(Tt=2),C.morphAttributes.color!==void 0&&(Tt=3);let Rt,j,yt,At;if(ot){let ft=Rs[ot];Rt=ft.vertexShader,j=ft.fragmentShader}else{Rt=_.vertexShader,j=_.fragmentShader;let ft=o.getVertexShaderStage(_),ae=o.getFragmentShaderStage(_);o.update(_,ft,ae),yt=ft.id,At=ae.id}let Bt=e.getRenderTarget(),St=e.state.buffers.depth.getReversed(),Ot=U.isInstancedMesh===!0,Qt=U.isBatchedMesh===!0,It=!!_.map,Ht=!!_.matcap,ne=!!P,st=ne&&P.isPMREMTexture===!0,ht=!!_.aoMap,ct=!!_.lightMap,wt=!!_.bumpMap&&_.wireframe===!1,gt=!!_.normalMap,kt=!!_.displacementMap,Lt=!!_.emissiveMap,Kt=!!_.metalnessMap,qt=!!_.roughnessMap,jt=_.anisotropy>0,L=_.clearcoat>0,Ae=_.diffuseRoughness>0,te=_.dispersion>0,de=_.retroreflectivity>0,mt=_.iridescence>0,Ne=_.sheen>0,zt=_.transmission>0,Gt=jt&&!!_.anisotropyMap,w=L&&!!_.clearcoatMap,M=L&&!!_.clearcoatNormalMap,F=L&&!!_.clearcoatRoughnessMap,lt=Ae&&!!_.diffuseRoughnessMap,it=mt&&!!_.iridescenceMap,ut=mt&&!!_.iridescenceThicknessMap,dt=Ne&&!!_.sheenColorMap,$=Ne&&!!_.sheenRoughnessMap,Q=!!_.specularMap,pt=!!_.specularColorMap,N=!!_.specularIntensityMap,et=zt&&!!_.transmissionMap,J=zt&&!!_.thicknessMap,X=!!_.gradientMap,z=!!_.alphaMap,tt=_.alphaTest>0,rt=!!_.alphaHash,Pt=!!_.extensions,B=As;_.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(B=e.toneMapping);let vt=st?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Ft={shaderID:ot,shaderType:_.type,shaderName:_.name,vertexShader:Rt,fragmentShader:j,defines:_.defines,customVertexShaderID:yt,customFragmentShaderID:At,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:Qt,batchingColor:Qt&&U._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&U.instanceColor!==null,instancingMorph:Ot&&U.morphTexture!==null,outputColorSpace:Bt===null?e.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:It,matcap:Ht,envMap:ne,envMapMode:ne&&P.mapping,envMapPMREM:st,envMapMaxLod:st?vt.length-1:null,envMapSize:st?vt[0].width:null,aoMap:ht,lightMap:ct,bumpMap:wt,normalMap:gt,displacementMap:kt,emissiveMap:Lt,normalMapObjectSpace:gt&&_.normalMapType===p1,normalMapTangentSpace:gt&&_.normalMapType===yv,packedNormalMap:gt&&_.normalMapType===yv&&wD(_.normalMap.format),metalnessMap:Kt,roughnessMap:qt,anisotropy:jt,anisotropyMap:Gt,clearcoat:L,clearcoatMap:w,clearcoatNormalMap:M,clearcoatRoughnessMap:F,diffuseRoughness:Ae,diffuseRoughnessMap:lt,dispersion:te,retroreflection:de,iridescence:mt,iridescenceMap:it,iridescenceThicknessMap:ut,sheen:Ne,sheenColorMap:dt,sheenRoughnessMap:$,specularMap:Q,specularColorMap:pt,specularIntensityMap:N,transmission:zt,transmissionMap:et,thicknessMap:J,gradientMap:X,opaque:_.transparent===!1&&_.blending===ml&&_.alphaToCoverage===!1,alphaMap:z,alphaTest:tt,alphaHash:rt,combine:_.combine,mapUv:It&&d(_.map.channel),aoMapUv:ht&&d(_.aoMap.channel),lightMapUv:ct&&d(_.lightMap.channel),bumpMapUv:wt&&d(_.bumpMap.channel),normalMapUv:gt&&d(_.normalMap.channel),displacementMapUv:kt&&d(_.displacementMap.channel),emissiveMapUv:Lt&&d(_.emissiveMap.channel),metalnessMapUv:Kt&&d(_.metalnessMap.channel),roughnessMapUv:qt&&d(_.roughnessMap.channel),anisotropyMapUv:Gt&&d(_.anisotropyMap.channel),clearcoatMapUv:w&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(_.sheenRoughnessMap.channel),specularMapUv:Q&&d(_.specularMap.channel),specularColorMapUv:pt&&d(_.specularColorMap.channel),specularIntensityMapUv:N&&d(_.specularIntensityMap.channel),transmissionMapUv:et&&d(_.transmissionMap.channel),thicknessMapUv:J&&d(_.thicknessMap.channel),alphaMapUv:z&&d(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(gt||jt),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!C.attributes.uv&&(It||z),fog:!!K,useFog:_.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&gt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:St,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:Tt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:k.filter(ft=>ft.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&O.length>0,shadowMapType:e.shadowMap.type,toneMapping:B,decodeVideoTexture:It&&_.map.isVideoTexture===!0&&he.getTransfer(_.map.colorSpace)===xe,decodeVideoTextureEmissive:Lt&&_.emissiveMap.isVideoTexture===!0&&he.getTransfer(_.emissiveMap.colorSpace)===xe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Bi,flipSided:_.side===kn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Pt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&_.extensions.multiDraw===!0||Qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function S(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let O in _.defines)T.push(O),T.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(g(T,_),h(T,_),T.push(e.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function g(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function h(_,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.retroreflection&&r.enable(24),T.diffuseRoughness&&r.enable(25),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function m(_){let T=f[_.type],O;if(T){let R=Rs[T];O=L1.clone(R.uniforms)}else O=_.uniforms;return O}function y(_,T){let O=u.get(T);return O!==void 0?++O.usedTimes:(O=new ED(e,T,_,s),c.push(O),u.set(T,O)),O}function x(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:S,getUniforms:m,acquireProgram:y,releaseProgram:x,releaseShaderCache:E,programs:c,dispose:A}}function CD(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function ND(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function j1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function $1(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,v,S,g,h){let m=e[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:v,materialVariant:r(f),groupOrder:S,renderOrder:f.renderOrder,z:g,group:h},e[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=v,m.materialVariant=r(f),m.groupOrder=S,m.renderOrder=f.renderOrder,m.z=g,m.group=h),t++,m}function l(f,d,v,S,g,h,m){m.reversedDepth===!0&&(g=-g);let y=o(f,d,v,S,g,h);v.transmission>0?i.push(y):v.transparent===!0?s.push(y):n.push(y)}function c(f,d,v,S,g,h){let m=o(f,d,v,S,g,h);v.transmission>0?i.unshift(m):v.transparent===!0?s.unshift(m):n.unshift(m)}function u(f,d){n.length>1&&n.sort(f||ND),i.length>1&&i.sort(d||j1),s.length>1&&s.sort(d||j1)}function p(){for(let f=t,d=e.length;f<d;f++){let v=e[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:p,sort:u}}function DD(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new $1,e.set(i,[r])):s>=a.length?(r=new $1,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function LD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new I,color:new se};break;case"SpotLight":n={position:new I,direction:new I,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new I,color:new se,distance:0,decay:0};break;case"HemisphereLight":n={direction:new I,skyColor:new se,groundColor:new se};break;case"RectAreaLight":n={color:new se,position:new I,halfWidth:new I,halfHeight:new I};break}return e[t.id]=n,n}}}function UD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var OD=0;function ID(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function PD(e){let t=new LD,n=UD(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let s=new I,a=new ke,r=new ke;function o(c){let u=0,p=0,f=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let d=0,v=0,S=0,g=0,h=0,m=0,y=0,x=0,E=0,A=0,_=0,T=0,O=0,R=0;c.sort(ID);for(let k=0,K=c.length;k<K;k++){let C=c[k],G=C.color,Y=C.intensity,P=C.distance,ot=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Qa?ot=C.shadow.map.texture:ot=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=G.r*Y,p+=G.g*Y,f+=G.b*Y;else if(C.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(C.sh.coefficients[W],Y);R++}else if(C.isSunLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,nt=n.get(C);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[v]=nt,i.sunShadowMap[v]=ot;let Tt=Z.getViewportCount();for(let Rt=0;Rt<Tt;Rt++)i.sunShadowMatrix[S+Rt]=Z.getMatrix(Rt),i.sunShadowCascade[S+Rt]=Z._cascadeData[Rt];S+=Tt,v++}i.sun[d]=W,d++}else if(C.isDirectionalLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,nt=n.get(C);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,i.directionalShadow[g]=nt,i.directionalShadowMap[g]=ot,i.directionalShadowMatrix[g]=C.shadow.matrix,E++}i.directional[g]=W,g++}else if(C.isSpotLight){let W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(G).multiplyScalar(Y),W.distance=P,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[m]=W;let Z=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,Z.updateMatrices(C),C.castShadow&&O++),i.spotLightMatrix[m]=Z.matrix,C.castShadow){let nt=n.get(C);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,i.spotShadow[m]=nt,i.spotShadowMap[m]=ot,_++}m++}else if(C.isRectAreaLight){let W=t.get(C);W.color.copy(G).multiplyScalar(Y),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),i.rectArea[y]=W,y++}else if(C.isPointLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let Z=C.shadow,nt=n.get(C);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,nt.shadowCameraNear=Z.camera.near,nt.shadowCameraFar=Z.camera.far,i.pointShadow[h]=nt,i.pointShadowMap[h]=ot,i.pointShadowMatrix[h]=C.shadow.matrix,A++}i.point[h]=W,h++}else if(C.isHemisphereLight){let W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(Y),W.groundColor.copy(C.groundColor).multiplyScalar(Y),i.hemi[x]=W,x++}}y>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=f;let U=i.hash;(U.sunLength!==d||U.directionalLength!==g||U.pointLength!==h||U.spotLength!==m||U.rectAreaLength!==y||U.hemiLength!==x||U.numSunShadows!==v||U.numDirectionalShadows!==E||U.numPointShadows!==A||U.numSpotShadows!==_||U.numSpotMaps!==T||U.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=g,i.spot.length=m,i.rectArea.length=y,i.point.length=h,i.hemi.length=x,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-O,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=R,U.sunLength=d,U.directionalLength=g,U.pointLength=h,U.spotLength=m,U.rectAreaLength=y,U.hemiLength=x,U.numSunShadows=v,U.numDirectionalShadows=E,U.numPointShadows=A,U.numSpotShadows=_,U.numSpotMaps=T,U.numLightProbes=R,i.version=OD++)}function l(c,u){let p=0,f=0,d=0,v=0,S=0,g=0,h=u.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let x=c[m];if(x.isSunLight){let E=i.sun[p];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(h),p++}else if(x.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),f++}else if(x.isSpotLight){let E=i.spot[v];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),v++}else if(x.isRectAreaLight){let E=i.rectArea[S];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(h),r.identity(),a.copy(x.matrixWorld),a.premultiply(h),r.extractRotation(a),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),S++}else if(x.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(h),d++}else if(x.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(h),g++}}}return{setup:o,setupView:l,state:i}}function tT(e){let t=new PD(e),n=[],i=[],s=[];function a(p){u.camera=p,n.length=0,i.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(n,p)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function BD(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new tT(e),t.set(s,[o])):a>=r.length?(o=new tT(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var zD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,FD=`uniform sampler2D shadow_pass;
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
}`,HD=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],GD=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],eT=new ke,pu=new I,Bv=new I;function VD(e,t,n){let i=new Lr,s=new Mt,a=new Mt,r=new Xe,o=new sd,l=new ad,c={},u=n.maxTextureSize,p={[Ka]:kn,[kn]:Ka,[Bi]:Bi},f=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:zD,fragmentShader:FD}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let v=new Qi;v.setAttribute("position",new Ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Vn(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ru;let h=this.type;this.render=function(A,_,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Wb&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ru);let O=e.getRenderTarget(),R=e.getActiveCubeFace(),U=e.getActiveMipmapLevel(),k=e.state;k.setBlending(Ir),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let K=h!==this.type;K&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(G=>G.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,G=A.length;C<G;C++){let Y=A[C],P=Y.shadow;if(P===void 0){Vt("WebGLShadowMap:",Y,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let ot=P.getFrameExtents();s.multiply(ot),a.copy(P.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/ot.x),s.x=a.x*ot.x,P.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/ot.y),s.y=a.y*ot.y,P.mapSize.y=a.y));let W=e.state.buffers.depth.getReversed();if(P.camera._reversedDepth=W,P.map===null||K===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===pl){if(Y.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new mi(s.x,s.y,{format:Qa,type:ts,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),P.map.texture.name=Y.name+".shadowMap",P.map.depthTexture=new ta(s.x,s.y,$i),P.map.depthTexture.name=Y.name+".shadowMapDepth",P.map.depthTexture.format=$s,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=pn,P.map.depthTexture.magFilter=pn}else Y.isPointLight?(P.map=new gu(s.x),P.map.depthTexture=new Wc(s.x,ji)):(P.map=new mi(s.x,s.y),P.map.depthTexture=new ta(s.x,s.y,ji)),P.map.depthTexture.name=Y.name+".shadowMap",P.map.depthTexture.format=$s,this.type===ru?(P.map.depthTexture.compareFunction=W?Sv:xv,P.map.depthTexture.minFilter=Hn,P.map.depthTexture.magFilter=Hn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=pn,P.map.depthTexture.magFilter=pn);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let Z=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();Y.isPointLight!==!0&&P.updateMatrices(Y,T);let nt=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:T.layers;for(let Tt=0;Tt<Z;Tt++){let Rt=P.getCamera(Tt);if(Y.isPointLight){let j=P.camera,yt=P.matrix,At=Y.distance||j.far;At!==j.far&&(j.far=At,j.updateProjectionMatrix()),pu.setFromMatrixPosition(Y.matrixWorld),j.position.copy(pu),Bv.copy(j.position),Bv.add(HD[Tt]),j.up.copy(GD[Tt]),j.lookAt(Bv),j.updateMatrixWorld(),yt.makeTranslation(-pu.x,-pu.y,-pu.z),eT.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),P._frustum.setFromProjectionMatrix(eT,j.coordinateSystem,j.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)e.setRenderTarget(P.map,Tt),e.clear();else{Tt===0&&(e.setRenderTarget(P.map),e.clear());let j=P.getViewport(Tt);r.set(a.x*j.x,a.y*j.y,a.x*j.z,a.y*j.w),k.viewport(r)}i=P.getFrustum(Tt),x(_,T,Rt,Y,nt,this.type)}P.isPointLightShadow!==!0&&this.type===pl&&m(P,T),P.needsUpdate=!1}h=this.type,g.needsUpdate=!1,e.setRenderTarget(O,R,U)};function m(A,_){let T=t.update(S);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new mi(s.x,s.y,{format:Qa,type:ts}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(_,null,T,f,S,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(_,null,T,d,S,null)}function y(A,_,T,O){let R=null,U=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)R=U;else if(R=T.isPointLight===!0?l:o,e.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=R.uuid,K=_.uuid,C=c[k];C===void 0&&(C={},c[k]=C);let G=C[K];G===void 0&&(G=R.clone(),C[K]=G,_.addEventListener("dispose",E)),R=G}if(R.visible=_.visible,R.wireframe=_.wireframe,O===pl?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:p[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=e.properties.get(R);k.light=T}return R}function x(A,_,T,O,R,U){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&U===pl)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let C=t.update(A),G=A.material;if(Array.isArray(G)){let Y=C.groups;for(let P=0,ot=Y.length;P<ot;P++){let W=Y[P],Z=G[W.materialIndex];if(Z&&Z.visible){let nt=y(A,Z,O,U);A.onBeforeShadow(e,A,_,T,C,nt,W),e.renderBufferDirect(T,null,C,nt,A,W),A.onAfterShadow(e,A,_,T,C,nt,W)}}}else if(G.visible){let Y=y(A,G,O,U);A.onBeforeShadow(e,A,_,T,C,Y,null),e.renderBufferDirect(T,null,C,Y,A,null),A.onAfterShadow(e,A,_,T,C,Y,null)}}let K=A.children;for(let C=0,G=K.length;C<G;C++)x(K[C],_,T,O,R,U)}function E(A){A.target.removeEventListener("dispose",E);for(let T in c){let O=c[T],R=A.target.uuid;R in O&&(O[R].dispose(),delete O[R])}}}function kD(e,t){function n(){let N=!1,et=new Xe,J=null,X=new Xe(0,0,0,0);return{setMask:function(z){J!==z&&!N&&(e.colorMask(z,z,z,z),J=z)},setLocked:function(z){N=z},setClear:function(z,tt,rt,Pt,B){B===!0&&(z*=Pt,tt*=Pt,rt*=Pt),et.set(z,tt,rt,Pt),X.equals(et)===!1&&(e.clearColor(z,tt,rt,Pt),X.copy(et))},reset:function(){N=!1,J=null,X.set(-1,0,0,0)}}}function i(){let N=!1,et=!1,J=null,X=null,z=null;return{setReversed:function(tt){if(et!==tt){let rt=t.get("EXT_clip_control");tt?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT),et=tt;let Pt=z;z=null,this.setClear(Pt)}},getReversed:function(){return et},setTest:function(tt){tt?St(e.DEPTH_TEST):Ot(e.DEPTH_TEST)},setMask:function(tt){J!==tt&&!N&&(e.depthMask(tt),J=tt)},setFunc:function(tt){if(et&&(tt=E1[tt]),X!==tt){switch(tt){case Oh:e.depthFunc(e.NEVER);break;case Ih:e.depthFunc(e.ALWAYS);break;case Ph:e.depthFunc(e.LESS);break;case al:e.depthFunc(e.LEQUAL);break;case Bh:e.depthFunc(e.EQUAL);break;case zh:e.depthFunc(e.GEQUAL);break;case Fh:e.depthFunc(e.GREATER);break;case Hh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}X=tt}},setLocked:function(tt){N=tt},setClear:function(tt){z!==tt&&(z=tt,et&&(tt=1-tt),e.clearDepth(tt))},reset:function(){N=!1,J=null,X=null,z=null,et=!1}}}function s(){let N=!1,et=null,J=null,X=null,z=null,tt=null,rt=null,Pt=null,B=null;return{setTest:function(vt){N||(vt?St(e.STENCIL_TEST):Ot(e.STENCIL_TEST))},setMask:function(vt){et!==vt&&!N&&(e.stencilMask(vt),et=vt)},setFunc:function(vt,Ft,ft){(J!==vt||X!==Ft||z!==ft)&&(e.stencilFunc(vt,Ft,ft),J=vt,X=Ft,z=ft)},setOp:function(vt,Ft,ft){(tt!==vt||rt!==Ft||Pt!==ft)&&(e.stencilOp(vt,Ft,ft),tt=vt,rt=Ft,Pt=ft)},setLocked:function(vt){N=vt},setClear:function(vt){B!==vt&&(e.clearStencil(vt),B=vt)},reset:function(){N=!1,et=null,J=null,X=null,z=null,tt=null,rt=null,Pt=null,B=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,u={},p={},f={},d=new WeakMap,v=[],S=null,g=!1,h=null,m=null,y=null,x=null,E=null,A=null,_=null,T=new se(0,0,0),O=0,R=!1,U=null,k=null,K=null,C=null,G=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,ot=0,W=e.getParameter(e.VERSION);W.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(W)[1]),P=ot>=1):W.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),P=ot>=2);let Z=null,nt={},Tt=e.getParameter(e.SCISSOR_BOX),Rt=e.getParameter(e.VIEWPORT),j=new Xe().fromArray(Tt),yt=new Xe().fromArray(Rt);function At(N,et,J,X){let z=new Uint8Array(4),tt=e.createTexture();e.bindTexture(N,tt),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let rt=0;rt<J;rt++)N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY?e.texImage3D(et,0,e.RGBA,1,1,X,0,e.RGBA,e.UNSIGNED_BYTE,z):e.texImage2D(et+rt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,z);return tt}let Bt={};Bt[e.TEXTURE_2D]=At(e.TEXTURE_2D,e.TEXTURE_2D,1),Bt[e.TEXTURE_CUBE_MAP]=At(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[e.TEXTURE_2D_ARRAY]=At(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Bt[e.TEXTURE_3D]=At(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),St(e.DEPTH_TEST),r.setFunc(al),wt(!1),gt(Q0),St(e.CULL_FACE),ht(Ir);function St(N){u[N]!==!0&&(e.enable(N),u[N]=!0)}function Ot(N){u[N]!==!1&&(e.disable(N),u[N]=!1)}function Qt(N,et){return f[N]!==et?(e.bindFramebuffer(N,et),f[N]=et,N===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=et),N===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=et),!0):!1}function It(N,et){let J=v,X=!1;if(N){J=d.get(et),J===void 0&&(J=[],d.set(et,J));let z=N.textures;if(J.length!==z.length||J[0]!==e.COLOR_ATTACHMENT0){for(let tt=0,rt=z.length;tt<rt;tt++)J[tt]=e.COLOR_ATTACHMENT0+tt;J.length=z.length,X=!0}}else J[0]!==e.BACK&&(J[0]=e.BACK,X=!0);X&&e.drawBuffers(J)}function Ht(N){return S!==N?(e.useProgram(N),S=N,!0):!1}let ne={[Pr]:e.FUNC_ADD,[Yb]:e.FUNC_SUBTRACT,[Zb]:e.FUNC_REVERSE_SUBTRACT};ne[Jb]=e.MIN,ne[Kb]=e.MAX;let st={[Qb]:e.ZERO,[jb]:e.ONE,[$b]:e.SRC_COLOR,[ev]:e.SRC_ALPHA,[a1]:e.SRC_ALPHA_SATURATE,[i1]:e.DST_COLOR,[e1]:e.DST_ALPHA,[t1]:e.ONE_MINUS_SRC_COLOR,[nv]:e.ONE_MINUS_SRC_ALPHA,[s1]:e.ONE_MINUS_DST_COLOR,[n1]:e.ONE_MINUS_DST_ALPHA,[r1]:e.CONSTANT_COLOR,[o1]:e.ONE_MINUS_CONSTANT_COLOR,[l1]:e.CONSTANT_ALPHA,[c1]:e.ONE_MINUS_CONSTANT_ALPHA};function ht(N,et,J,X,z,tt,rt,Pt,B,vt){if(N===Ir){g===!0&&(Ot(e.BLEND),g=!1);return}if(g===!1&&(St(e.BLEND),g=!0),N!==qb){if(N!==h||vt!==R){if((m!==Pr||E!==Pr)&&(e.blendEquation(e.FUNC_ADD),m=Pr,E=Pr),vt)switch(N){case ml:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case j0:e.blendFunc(e.ONE,e.ONE);break;case $0:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case tv:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Wt("WebGLState: Invalid blending: ",N);break}else switch(N){case ml:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case j0:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case $0:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tv:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",N);break}y=null,x=null,A=null,_=null,T.set(0,0,0),O=0,h=N,R=vt}return}z=z||et,tt=tt||J,rt=rt||X,(et!==m||z!==E)&&(e.blendEquationSeparate(ne[et],ne[z]),m=et,E=z),(J!==y||X!==x||tt!==A||rt!==_)&&(e.blendFuncSeparate(st[J],st[X],st[tt],st[rt]),y=J,x=X,A=tt,_=rt),(Pt.equals(T)===!1||B!==O)&&(e.blendColor(Pt.r,Pt.g,Pt.b,B),T.copy(Pt),O=B),h=N,R=!1}function ct(N,et){N.side===Bi?Ot(e.CULL_FACE):St(e.CULL_FACE);let J=N.side===kn;et&&(J=!J),wt(J),N.blending===ml&&N.transparent===!1?ht(Ir):ht(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);let X=N.stencilWrite;o.setTest(X),X&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Lt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?St(e.SAMPLE_ALPHA_TO_COVERAGE):Ot(e.SAMPLE_ALPHA_TO_COVERAGE)}function wt(N){U!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),U=N)}function gt(N){N!==kb?(St(e.CULL_FACE),N!==k&&(N===Q0?e.cullFace(e.BACK):N===Xb?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ot(e.CULL_FACE),k=N}function kt(N){N!==K&&(P&&e.lineWidth(N),K=N)}function Lt(N,et,J){N?(St(e.POLYGON_OFFSET_FILL),(C!==et||G!==J)&&(C=et,G=J,r.getReversed()&&(et=-et,J=-J),e.polygonOffset(et,J))):Ot(e.POLYGON_OFFSET_FILL)}function Kt(N){N?St(e.SCISSOR_TEST):Ot(e.SCISSOR_TEST)}function qt(N){N===void 0&&(N=e.TEXTURE0+Y-1),Z!==N&&(e.activeTexture(N),Z=N)}function jt(N,et,J){J===void 0&&(Z===null?J=e.TEXTURE0+Y-1:J=Z);let X=nt[J];X===void 0&&(X={type:void 0,texture:void 0},nt[J]=X),(X.type!==N||X.texture!==et)&&(Z!==J&&(e.activeTexture(J),Z=J),e.bindTexture(N,et||Bt[N]),X.type=N,X.texture=et)}function L(){let N=nt[Z];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ae(){try{e.compressedTexImage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function te(){try{e.compressedTexImage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function de(){try{e.texSubImage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function mt(){try{e.texSubImage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function Ne(){try{e.compressedTexSubImage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function zt(){try{e.compressedTexSubImage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function Gt(){try{e.texStorage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function w(){try{e.texStorage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function M(){try{e.texImage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function F(){try{e.texImage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function lt(N){return p[N]!==void 0?p[N]:e.getParameter(N)}function it(N,et){p[N]!==et&&(e.pixelStorei(N,et),p[N]=et)}function ut(N){j.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function dt(N){yt.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),yt.copy(N))}function $(N,et){let J=c.get(et);J===void 0&&(J=new WeakMap,c.set(et,J));let X=J.get(N);X===void 0&&(X=e.getUniformBlockIndex(et,N.name),e.uniformBlockBinding(et,X,X),J.set(N,X))}function Q(N,et,J){let z=c.get(et).get(N);l[z]!==J&&(e.bindBufferBase(e.UNIFORM_BUFFER,z,J),l[z]=J)}function pt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},p={},Z=null,nt={},f={},l={},d=new WeakMap,v=[],S=null,g=!1,h=null,m=null,y=null,x=null,E=null,A=null,_=null,T=new se(0,0,0),O=0,R=!1,U=null,k=null,K=null,C=null,G=null,j.set(0,0,e.canvas.width,e.canvas.height),yt.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:St,disable:Ot,bindFramebuffer:Qt,drawBuffers:It,useProgram:Ht,setBlending:ht,setMaterial:ct,setFlipSided:wt,setCullFace:gt,setLineWidth:kt,setPolygonOffset:Lt,setScissorTest:Kt,activeTexture:qt,bindTexture:jt,unbindTexture:L,compressedTexImage2D:Ae,compressedTexImage3D:te,texImage2D:M,texImage3D:F,pixelStorei:it,getParameter:lt,updateUBOMapping:$,uniformBlockBinding:Q,texStorage2D:Gt,texStorage3D:w,texSubImage2D:de,texSubImage3D:mt,compressedTexSubImage2D:Ne,compressedTexSubImage3D:zt,scissor:ut,viewport:dt,reset:pt}}function XD(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,u=new WeakMap,p=new Set,f,d=new WeakMap,v=new Set,S=new FinalizationRegistry(w=>v.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(w,M){return g?new OffscreenCanvas(w,M):Bc("canvas")}function m(w,M,F){let lt=1,it=Gt(w);if((it.width>F||it.height>F)&&(lt=F/Math.max(it.width,it.height)),lt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ut=Math.floor(lt*it.width),dt=Math.floor(lt*it.height);f===void 0&&(f=h(ut,dt));let $=M?h(ut,dt):f;return $.width=ut,$.height=dt,$.getContext("2d").drawImage(w,0,0,ut,dt),Vt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ut+"x"+dt+")."),$}else return"data"in w&&Vt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),w;return w}function y(w){return w.generateMipmaps}function x(w){e.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(w,M,F,lt,it,ut=!1){if(w!==null){if(e[w]!==void 0)return e[w];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let dt;lt&&(dt=t.get("EXT_texture_norm16"),dt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=M;if(M===e.RED&&(F===e.FLOAT&&($=e.R32F),F===e.HALF_FLOAT&&($=e.R16F),F===e.UNSIGNED_BYTE&&($=e.R8),F===e.UNSIGNED_SHORT&&dt&&($=dt.R16_EXT),F===e.SHORT&&dt&&($=dt.R16_SNORM_EXT)),M===e.RED_INTEGER&&(F===e.UNSIGNED_BYTE&&($=e.R8UI),F===e.UNSIGNED_SHORT&&($=e.R16UI),F===e.UNSIGNED_INT&&($=e.R32UI),F===e.BYTE&&($=e.R8I),F===e.SHORT&&($=e.R16I),F===e.INT&&($=e.R32I)),M===e.RG&&(F===e.FLOAT&&($=e.RG32F),F===e.HALF_FLOAT&&($=e.RG16F),F===e.UNSIGNED_BYTE&&($=e.RG8),F===e.UNSIGNED_SHORT&&dt&&($=dt.RG16_EXT),F===e.SHORT&&dt&&($=dt.RG16_SNORM_EXT)),M===e.RG_INTEGER&&(F===e.UNSIGNED_BYTE&&($=e.RG8UI),F===e.UNSIGNED_SHORT&&($=e.RG16UI),F===e.UNSIGNED_INT&&($=e.RG32UI),F===e.BYTE&&($=e.RG8I),F===e.SHORT&&($=e.RG16I),F===e.INT&&($=e.RG32I)),M===e.RGB_INTEGER&&(F===e.UNSIGNED_BYTE&&($=e.RGB8UI),F===e.UNSIGNED_SHORT&&($=e.RGB16UI),F===e.UNSIGNED_INT&&($=e.RGB32UI),F===e.BYTE&&($=e.RGB8I),F===e.SHORT&&($=e.RGB16I),F===e.INT&&($=e.RGB32I)),M===e.RGBA_INTEGER&&(F===e.UNSIGNED_BYTE&&($=e.RGBA8UI),F===e.UNSIGNED_SHORT&&($=e.RGBA16UI),F===e.UNSIGNED_INT&&($=e.RGBA32UI),F===e.BYTE&&($=e.RGBA8I),F===e.SHORT&&($=e.RGBA16I),F===e.INT&&($=e.RGBA32I)),M===e.RGB&&(F===e.UNSIGNED_SHORT&&dt&&($=dt.RGB16_EXT),F===e.SHORT&&dt&&($=dt.RGB16_SNORM_EXT),F===e.UNSIGNED_INT_5_9_9_9_REV&&($=e.RGB9_E5),F===e.UNSIGNED_INT_10F_11F_11F_REV&&($=e.R11F_G11F_B10F)),M===e.RGBA){let Q=ut?Ic:he.getTransfer(it);F===e.FLOAT&&($=e.RGBA32F),F===e.HALF_FLOAT&&($=e.RGBA16F),F===e.UNSIGNED_BYTE&&($=Q===xe?e.SRGB8_ALPHA8:e.RGBA8),F===e.UNSIGNED_SHORT&&dt&&($=dt.RGBA16_EXT),F===e.SHORT&&dt&&($=dt.RGBA16_SNORM_EXT),F===e.UNSIGNED_SHORT_4_4_4_4&&($=e.RGBA4),F===e.UNSIGNED_SHORT_5_5_5_1&&($=e.RGB5_A1)}return($===e.R16F||$===e.R32F||$===e.RG16F||$===e.RG32F||$===e.RGBA16F||$===e.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(w,M){let F;return w?M===null||M===ji||M===zr?F=e.DEPTH24_STENCIL8:M===$i?F=e.DEPTH32F_STENCIL8:M===vl&&(F=e.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ji||M===zr?F=e.DEPTH_COMPONENT24:M===$i?F=e.DEPTH_COMPONENT32F:M===vl&&(F=e.DEPTH_COMPONENT16),F}function T(w,M){return y(w)===!0||w.isFramebufferTexture&&w.minFilter!==pn&&w.minFilter!==Hn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function O(w){let M=new WeakRef(w);i.get(w).__ref=M,v.add(M),S.register(w,M,M)}function R(w){let M=i.get(w).__ref;M!==void 0&&(v.delete(M),S.unregister(M))}function U(w){K(w.target)}function k(w){C(w.target)}function K(w){w.removeEventListener("dispose",U),R(w),Y(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&p.delete(w)}function C(w){w.removeEventListener("dispose",k),R(w),ot(w)}function G(){for(let w of v){let M=w.deref();M!==void 0&&(M.isRenderTarget===!0?C(M):K(M))}v.clear(),p.clear()}function Y(w){let M=i.get(w);if(M.__webglInit===void 0)return;let F=w.source,lt=d.get(F);if(lt){let it=lt[M.__cacheKey];it.usedTimes--,it.usedTimes===0&&P(w),Object.keys(lt).length===0&&d.delete(F)}i.remove(w)}function P(w){let M=i.get(w);e.deleteTexture(M.__webglTexture);let F=w.source,lt=d.get(F);delete lt[M.__cacheKey],r.memory.textures--}function ot(w){let M=i.get(w);M.__depthDisposeCallback&&M.__depthDisposeCallback();let F=w.depthTexture;if(F&&F.renderTarget===w&&K(F),w.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(M.__webglFramebuffer[it]))for(let ut=0;ut<M.__webglFramebuffer[it].length;ut++)e.deleteFramebuffer(M.__webglFramebuffer[it][ut]);else e.deleteFramebuffer(M.__webglFramebuffer[it]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[it])}else{if(Array.isArray(M.__webglFramebuffer))for(let it=0;it<M.__webglFramebuffer.length;it++)e.deleteFramebuffer(M.__webglFramebuffer[it]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let it=0;it<M.__webglColorRenderbuffer.length;it++)M.__webglColorRenderbuffer[it]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[it]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let lt=w.textures;for(let it=0,ut=lt.length;it<ut;it++){let dt=i.get(lt[it]);dt.__webglTexture&&(e.deleteTexture(dt.__webglTexture),r.memory.textures--),i.remove(lt[it])}i.remove(w)}let W=0;function Z(){W=0}function nt(){return W}function Tt(w){W=w}function Rt(){let w=W;return w>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,w}function j(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.mipmapsAutoUpdate),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function yt(w,M){let F=i.get(w);if(w.isVideoTexture&&Ne(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){let lt=w.image;if(lt===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(F,w,M);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,F.__webglTexture,e.TEXTURE0+M)}function At(w,M){let F=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){ct(F,w,M);return}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,F.__webglTexture,e.TEXTURE0+M)}function Bt(w,M){let F=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){ct(F,w,M);return}n.bindTexture(e.TEXTURE_3D,F.__webglTexture,e.TEXTURE0+M)}function St(w,M){let F=i.get(w);if(w.version>0&&F.__version!==w.version){wt(F,w,M);return}n.bindTexture(e.TEXTURE_CUBE_MAP,F.__webglTexture,e.TEXTURE0+M)}let Ot={[Gh]:e.REPEAT,[Ms]:e.CLAMP_TO_EDGE,[Vh]:e.MIRRORED_REPEAT},Qt={[pn]:e.NEAREST,[h1]:e.NEAREST_MIPMAP_NEAREST,[ou]:e.NEAREST_MIPMAP_LINEAR,[Hn]:e.LINEAR,[xd]:e.LINEAR_MIPMAP_NEAREST,[na]:e.LINEAR_MIPMAP_LINEAR},It={[g1]:e.NEVER,[Mv]:e.ALWAYS,[v1]:e.LESS,[xv]:e.LEQUAL,[_1]:e.EQUAL,[Sv]:e.GEQUAL,[y1]:e.GREATER,[x1]:e.NOTEQUAL};function Ht(w,M){if(M.type===$i&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Hn||M.magFilter===xd||M.magFilter===ou||M.magFilter===na||M.minFilter===Hn||M.minFilter===xd||M.minFilter===ou||M.minFilter===na)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(w,e.TEXTURE_WRAP_S,Ot[M.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,Ot[M.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,Ot[M.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,Qt[M.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,Qt[M.minFilter]),M.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,It[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===pn||M.minFilter!==ou&&M.minFilter!==na||M.type===$i&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ne(w,M){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",U),O(M));let lt=M.source,it=d.get(lt);it===void 0&&(it={},d.set(lt,it));let ut=j(M);if(ut!==w.__cacheKey){it[ut]===void 0&&(it[ut]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,F=!0),it[ut].usedTimes++;let dt=it[w.__cacheKey];dt!==void 0&&(it[w.__cacheKey].usedTimes--,dt.usedTimes===0&&P(M)),w.__cacheKey=ut,w.__webglTexture=it[ut].texture}return F}function st(w,M,F){return Math.floor(Math.floor(w/F)/M)}function ht(w,M,F,lt){let ut=w.updateRanges;if(ut.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,F,lt,M.data);else{ut.sort((N,et)=>N.start-et.start);let dt=0;for(let N=1;N<ut.length;N++){let et=ut[dt],J=ut[N],X=et.start+et.count,z=st(J.start,M.width,4),tt=st(et.start,M.width,4);J.start<=X+1&&z===tt&&st(J.start+J.count-1,M.width,4)===z?et.count=Math.max(et.count,J.start+J.count-et.start):(++dt,ut[dt]=J)}ut.length=dt+1;let $=n.getParameter(e.UNPACK_ROW_LENGTH),Q=n.getParameter(e.UNPACK_SKIP_PIXELS),pt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let N=0,et=ut.length;N<et;N++){let J=ut[N],X=Math.floor(J.start/4),z=Math.ceil(J.count/4),tt=X%M.width,rt=Math.floor(X/M.width),Pt=z,B=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,tt),n.pixelStorei(e.UNPACK_SKIP_ROWS,rt),n.texSubImage2D(e.TEXTURE_2D,0,tt,rt,Pt,B,F,lt,M.data)}w.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,$),n.pixelStorei(e.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(e.UNPACK_SKIP_ROWS,pt)}}function ct(w,M,F){let lt=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(lt=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(lt=e.TEXTURE_3D);let it=ne(w,M),ut=M.source;n.bindTexture(lt,w.__webglTexture,e.TEXTURE0+F);let dt=i.get(ut);if(ut.version!==dt.__version||it===!0){if(n.activeTexture(e.TEXTURE0+F),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let B=he.getPrimaries(he.workingColorSpace),vt=M.colorSpace===sa?null:he.getPrimaries(M.colorSpace),Ft=M.colorSpace===sa||B===vt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=m(M.image,!1,s.maxTextureSize);Q=zt(M,Q);let pt=a.convert(M.format,M.colorSpace),N=a.convert(M.type),et=A(M.internalFormat,pt,N,M.normalized,M.colorSpace,M.isVideoTexture);Ht(lt,M);let J,X=M.mipmaps,z=M.isVideoTexture!==!0,tt=dt.__version===void 0||it===!0,rt=ut.dataReady,Pt=T(M,Q);if(M.isDepthTexture)et=_(M.format===ia,M.type),tt&&(z?n.texStorage2D(e.TEXTURE_2D,1,et,Q.width,Q.height):n.texImage2D(e.TEXTURE_2D,0,et,Q.width,Q.height,0,pt,N,null));else if(M.isDataTexture)if(X.length>0){z&&tt&&n.texStorage2D(e.TEXTURE_2D,Pt,et,X[0].width,X[0].height);for(let B=0,vt=X.length;B<vt;B++)J=X[B],z?rt&&n.texSubImage2D(e.TEXTURE_2D,B,0,0,J.width,J.height,pt,N,J.data):n.texImage2D(e.TEXTURE_2D,B,et,J.width,J.height,0,pt,N,J.data);M.generateMipmaps=!1}else z?(tt&&n.texStorage2D(e.TEXTURE_2D,Pt,et,Q.width,Q.height),rt&&ht(M,Q,pt,N)):n.texImage2D(e.TEXTURE_2D,0,et,Q.width,Q.height,0,pt,N,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){z&&tt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Pt,et,X[0].width,X[0].height,Q.depth);for(let B=0,vt=X.length;B<vt;B++)if(J=X[B],M.format!==es)if(pt!==null)if(z){if(rt)if(M.layerUpdates.size>0){let Ft=Nv(J.width,J.height,M.format,M.type);for(let ft of M.layerUpdates){let ae=J.data.subarray(ft*Ft/J.data.BYTES_PER_ELEMENT,(ft+1)*Ft/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,B,0,0,ft,J.width,J.height,1,pt,ae)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,B,0,0,0,J.width,J.height,Q.depth,pt,J.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,B,et,J.width,J.height,Q.depth,0,J.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?rt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,B,0,0,0,J.width,J.height,Q.depth,pt,N,J.data):n.texImage3D(e.TEXTURE_2D_ARRAY,B,et,J.width,J.height,Q.depth,0,pt,N,J.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{z&&tt&&n.texStorage2D(e.TEXTURE_2D,Pt,et,X[0].width,X[0].height);for(let B=0,vt=X.length;B<vt;B++)J=X[B],M.format!==es?pt!==null?z?rt&&n.compressedTexSubImage2D(e.TEXTURE_2D,B,0,0,J.width,J.height,pt,J.data):n.compressedTexImage2D(e.TEXTURE_2D,B,et,J.width,J.height,0,J.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?rt&&n.texSubImage2D(e.TEXTURE_2D,B,0,0,J.width,J.height,pt,N,J.data):n.texImage2D(e.TEXTURE_2D,B,et,J.width,J.height,0,pt,N,J.data)}else if(M.isDataArrayTexture)if(z){if(tt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Pt,et,Q.width,Q.height,Q.depth),rt)if(M.layerUpdates.size>0){let B=Nv(Q.width,Q.height,M.format,M.type);for(let vt of M.layerUpdates){let Ft=Q.data.subarray(vt*B/Q.data.BYTES_PER_ELEMENT,(vt+1)*B/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,vt,Q.width,Q.height,1,pt,N,Ft)}M.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pt,N,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,et,Q.width,Q.height,Q.depth,0,pt,N,Q.data);else if(M.isData3DTexture)z?(tt&&n.texStorage3D(e.TEXTURE_3D,Pt,et,Q.width,Q.height,Q.depth),rt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pt,N,Q.data)):n.texImage3D(e.TEXTURE_3D,0,et,Q.width,Q.height,Q.depth,0,pt,N,Q.data);else if(M.isFramebufferTexture){if(tt)if(z)n.texStorage2D(e.TEXTURE_2D,Pt,et,Q.width,Q.height);else{let B=Q.width,vt=Q.height;for(let Ft=0;Ft<Pt;Ft++)n.texImage2D(e.TEXTURE_2D,Ft,et,B,vt,0,pt,N,null),B>>=1,vt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in e){let B=e.canvas;if(B.hasAttribute("layoutsubtree")||B.setAttribute("layoutsubtree","true"),Q.parentNode!==B){B.appendChild(Q),p.add(M),B.onpaint=vt=>{let Ft=vt.changedElements;for(let ft of p)Ft.includes(ft.image)&&(ft.needsUpdate=!0)},B.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,Q);else{let Ft=e.RGBA,ft=e.RGBA,ae=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Ft,ft,ae,Q)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(X.length>0){if(z&&tt){let B=Gt(X[0]);n.texStorage2D(e.TEXTURE_2D,Pt,et,B.width,B.height)}for(let B=0,vt=X.length;B<vt;B++)J=X[B],z?rt&&n.texSubImage2D(e.TEXTURE_2D,B,0,0,pt,N,J):n.texImage2D(e.TEXTURE_2D,B,et,pt,N,J);M.generateMipmaps=!1}else if(z){if(tt){let B=Gt(Q);n.texStorage2D(e.TEXTURE_2D,Pt,et,B.width,B.height)}rt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,pt,N,Q)}else n.texImage2D(e.TEXTURE_2D,0,et,pt,N,Q);y(M)&&M.mipmapsAutoUpdate===!0&&x(lt),dt.__version=ut.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function wt(w,M,F){if(M.image.length!==6)return;let lt=ne(w,M),it=M.source;n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+F);let ut=i.get(it);if(it.version!==ut.__version||lt===!0){n.activeTexture(e.TEXTURE0+F);let dt=he.getPrimaries(he.workingColorSpace),$=M.colorSpace===sa?null:he.getPrimaries(M.colorSpace),Q=M.colorSpace===sa||dt===$?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let pt=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,et=[];for(let ft=0;ft<6;ft++)!pt&&!N?et[ft]=m(M.image[ft],!0,s.maxCubemapSize):et[ft]=N?M.image[ft].image:M.image[ft],et[ft]=zt(M,et[ft]);let J=et[0],X=a.convert(M.format,M.colorSpace),z=a.convert(M.type),tt=A(M.internalFormat,X,z,M.normalized,M.colorSpace),rt=M.isVideoTexture!==!0,Pt=ut.__version===void 0||lt===!0,B=it.dataReady,vt=T(M,J);Ht(e.TEXTURE_CUBE_MAP,M);let Ft;if(M.isDepthTexture){if(tt=_(M.format===ia,M.type),Pt)if(rt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,tt,J.width,J.height);else for(let ft=0;ft<6;ft++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,tt,J.width,J.height,0,X,z,null)}else if(pt){rt&&Pt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,vt,tt,J.width,J.height);for(let ft=0;ft<6;ft++){Ft=et[ft].mipmaps;for(let ae=0;ae<Ft.length;ae++){let Fe=Ft[ae];M.format!==es?X!==null?rt?B&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ae,0,0,Fe.width,Fe.height,X,Fe.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ae,tt,Fe.width,Fe.height,0,Fe.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?B&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ae,0,0,Fe.width,Fe.height,X,z,Fe.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ae,tt,Fe.width,Fe.height,0,X,z,Fe.data)}}}else{if(Ft=M.mipmaps,rt&&Pt){Ft.length>0&&vt++;let ft=Gt(et[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,vt,tt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(N){rt?B&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,et[ft].width,et[ft].height,X,z,et[ft].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,tt,et[ft].width,et[ft].height,0,X,z,et[ft].data);for(let ae=0;ae<Ft.length;ae++){let bn=Ft[ae].image[ft].image;rt?B&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ae+1,0,0,bn.width,bn.height,X,z,bn.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ae+1,tt,bn.width,bn.height,0,X,z,bn.data)}}else{rt?B&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,X,z,et[ft]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,tt,X,z,et[ft]);for(let ae=0;ae<Ft.length;ae++){let Fe=Ft[ae];rt?B&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ae+1,0,0,X,z,Fe.image[ft]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ae+1,tt,X,z,Fe.image[ft])}}}y(M)&&M.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),ut.__version=it.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function gt(w,M,F,lt,it,ut){let dt=a.convert(F.format,F.colorSpace),$=a.convert(F.type),Q=A(F.internalFormat,dt,$,F.normalized,F.colorSpace),pt=i.get(M),N=i.get(F);if(N.__renderTarget=M,!pt.__hasExternalTextures){let et=Math.max(1,M.width>>ut),J=Math.max(1,M.height>>ut);it===e.TEXTURE_3D||it===e.TEXTURE_2D_ARRAY?n.texImage3D(it,ut,Q,et,J,M.depth,0,dt,$,null):n.texImage2D(it,ut,Q,et,J,0,dt,$,null)}n.bindFramebuffer(e.FRAMEBUFFER,w),mt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,lt,it,N.__webglTexture,0,de(M)):(it===e.TEXTURE_2D||it>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,lt,it,N.__webglTexture,ut),n.bindFramebuffer(e.FRAMEBUFFER,null)}function kt(w,M,F){if(e.bindRenderbuffer(e.RENDERBUFFER,w),M.depthBuffer){let lt=M.depthTexture,it=lt&&lt.isDepthTexture?lt.type:null,ut=_(M.stencilBuffer,it),dt=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;mt(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(M),ut,M.width,M.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(M),ut,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,ut,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,dt,e.RENDERBUFFER,w)}else{let lt=M.textures;for(let it=0;it<lt.length;it++){let ut=lt[it],dt=a.convert(ut.format,ut.colorSpace),$=a.convert(ut.type),Q=A(ut.internalFormat,dt,$,ut.normalized,ut.colorSpace);mt(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(M),Q,M.width,M.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(M),Q,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,Q,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Lt(w,M,F){let lt=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(M.depthTexture);it.__renderTarget=M;let ut=lt?M.depthTexture.image[0]:M.depthTexture.image;(!it.__webglTexture||ut.width!==M.width||ut.height!==M.height)&&(ut.width=M.width,ut.height=M.height,M.depthTexture.needsUpdate=!0),lt?St(M.depthTexture,0):yt(M.depthTexture,0);let dt=it.__webglTexture,$=de(M),Q=lt?e.TEXTURE_CUBE_MAP_POSITIVE_X+F:e.TEXTURE_2D,pt=M.depthTexture.format===ia?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===$s)mt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,pt,Q,dt,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,pt,Q,dt,0);else if(M.depthTexture.format===ia)mt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,pt,Q,dt,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,pt,Q,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(w){let M=i.get(w),F=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let lt=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),lt){let it=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,lt.removeEventListener("dispose",it)};lt.addEventListener("dispose",it),M.__depthDisposeCallback=it}M.__boundDepthTexture=lt}if(w.depthTexture&&!M.__autoAllocateDepthBuffer)if(F)for(let lt=0;lt<6;lt++)Lt(M.__webglFramebuffer[lt],w,lt);else w.texture.mipmaps.length>0?Lt(M.__webglFramebuffer[0],w,0):Lt(M.__webglFramebuffer,w,0);else if(F){M.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[lt]),M.__webglDepthbuffer[lt]===void 0)M.__webglDepthbuffer[lt]=e.createRenderbuffer(),kt(M.__webglDepthbuffer[lt],w,!1);else{let it=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer[lt];e.bindRenderbuffer(e.RENDERBUFFER,ut),e.framebufferRenderbuffer(e.FRAMEBUFFER,it,e.RENDERBUFFER,ut)}}else if(w.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),kt(M.__webglDepthbuffer,w,!1);else{let it=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ut),e.framebufferRenderbuffer(e.FRAMEBUFFER,it,e.RENDERBUFFER,ut)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function qt(w,M,F){let lt=i.get(w);M!==void 0&&gt(lt.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),F!==void 0&&Kt(w)}function jt(w){let M=w.texture,F=i.get(w),lt=i.get(M);w.addEventListener("dispose",k),O(w);let it=w.textures,ut=w.isWebGLCubeRenderTarget===!0,dt=it.length>1;if(dt||(lt.__webglTexture===void 0&&(lt.__webglTexture=e.createTexture()),lt.__version=M.version,r.memory.textures++),ut){F.__webglFramebuffer=[];for(let $=0;$<6;$++)if(M.mipmaps.length>0){F.__webglFramebuffer[$]=[];for(let Q=0;Q<M.mipmaps.length;Q++)F.__webglFramebuffer[$][Q]=e.createFramebuffer()}else F.__webglFramebuffer[$]=e.createFramebuffer()}else{if(M.mipmaps.length>0){F.__webglFramebuffer=[];for(let $=0;$<M.mipmaps.length;$++)F.__webglFramebuffer[$]=e.createFramebuffer()}else F.__webglFramebuffer=e.createFramebuffer();if(dt)for(let $=0,Q=it.length;$<Q;$++){let pt=i.get(it[$]);pt.__webglTexture===void 0&&(pt.__webglTexture=e.createTexture(),r.memory.textures++)}if(w.samples>0&&mt(w)===!1){F.__webglMultisampledFramebuffer=e.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let $=0;$<it.length;$++){let Q=it[$];F.__webglColorRenderbuffer[$]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,F.__webglColorRenderbuffer[$]);let pt=a.convert(Q.format,Q.colorSpace),N=a.convert(Q.type),et=A(Q.internalFormat,pt,N,Q.normalized,Q.colorSpace,w.isXRRenderTarget===!0),J=de(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,J,et,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.RENDERBUFFER,F.__webglColorRenderbuffer[$])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=e.createRenderbuffer(),kt(F.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ut){n.bindTexture(e.TEXTURE_CUBE_MAP,lt.__webglTexture),Ht(e.TEXTURE_CUBE_MAP,M);for(let $=0;$<6;$++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)gt(F.__webglFramebuffer[$][Q],w,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+$,Q);else gt(F.__webglFramebuffer[$],w,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);y(M)?x(e.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}else if(dt){for(let $=0,Q=it.length;$<Q;$++){let pt=it[$],N=i.get(pt),et=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(et=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(et,N.__webglTexture),Ht(et,pt),gt(F.__webglFramebuffer,w,pt,e.COLOR_ATTACHMENT0+$,et,0),y(pt)&&x(et)}n.unbindTexture()}else{let $=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&($=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture($,lt.__webglTexture),Ht($,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)gt(F.__webglFramebuffer[Q],w,M,e.COLOR_ATTACHMENT0,$,Q);else gt(F.__webglFramebuffer,w,M,e.COLOR_ATTACHMENT0,$,0);y(M)?x($):M.mipmaps.length>0&&e.texParameteri($,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}w.depthBuffer&&Kt(w)}function L(w){let M=w.textures;for(let F=0,lt=M.length;F<lt;F++){let it=M[F];if(y(it)&&it.mipmapsAutoUpdate===!0){let ut=E(w),dt=i.get(it).__webglTexture;n.bindTexture(ut,dt),x(ut),n.unbindTexture()}}}let Ae=[];function te(w){if(w.samples>0){if(mt(w)===!1){let M=w.textures,F=w.width,lt=w.height,it=e.COLOR_BUFFER_BIT,ut=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,dt=i.get(w),$=M.length>1;if($)for(let pt=0;pt<M.length;pt++)n.bindFramebuffer(e.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+pt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,dt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+pt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let pt=0;pt<M.length;pt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(it|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(it|=e.STENCIL_BUFFER_BIT)),$){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,dt.__webglColorRenderbuffer[pt]);let N=i.get(M[pt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,N,0)}e.blitFramebuffer(0,0,F,lt,0,0,F,lt,it,e.NEAREST),l===!0&&(Ae.length=0,Ae.push(e.COLOR_ATTACHMENT0+pt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Ae.push(ut),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ae))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),$)for(let pt=0;pt<M.length;pt++){n.bindFramebuffer(e.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+pt,e.RENDERBUFFER,dt.__webglColorRenderbuffer[pt]);let N=i.get(M[pt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,dt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+pt,e.TEXTURE_2D,N,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let M=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function de(w){return Math.min(s.maxSamples,w.samples)}function mt(w){let M=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ne(w){let M=r.render.frame;u.get(w)!==M&&(u.set(w,M),w.update())}function zt(w,M){let F=w.colorSpace,lt=w.format,it=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==Oc&&F!==sa&&(he.getTransfer(F)===xe?(lt!==es||it!==_i)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",F)),M}function Gt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Rt,this.resetTextureUnits=Z,this.getTextureUnits=nt,this.setTextureUnits=Tt,this.setTexture2D=yt,this.setTexture2DArray=At,this.setTexture3D=Bt,this.setTextureCube=St,this.rebindTextures=qt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=mt,this.dispose=G}function WD(e,t){function n(i,s=sa){let a,r=he.getTransfer(s);if(i===_i)return e.UNSIGNED_BYTE;if(i===Md)return e.UNSIGNED_SHORT_4_4_4_4;if(i===bd)return e.UNSIGNED_SHORT_5_5_5_1;if(i===pv)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===mv)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===hv)return e.BYTE;if(i===dv)return e.SHORT;if(i===vl)return e.UNSIGNED_SHORT;if(i===Sd)return e.INT;if(i===ji)return e.UNSIGNED_INT;if(i===$i)return e.FLOAT;if(i===ts)return e.HALF_FLOAT;if(i===gv)return e.ALPHA;if(i===vv)return e.RGB;if(i===es)return e.RGBA;if(i===$s)return e.DEPTH_COMPONENT;if(i===ia)return e.DEPTH_STENCIL;if(i===_v)return e.RED;if(i===Td)return e.RED_INTEGER;if(i===Qa)return e.RG;if(i===Ed)return e.RG_INTEGER;if(i===Ad)return e.RGBA_INTEGER;if(i===lu||i===cu||i===uu||i===fu)if(r===xe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===lu)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===uu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===lu)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cu)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===uu)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fu)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wd||i===Rd||i===Cd||i===Nd)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===wd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dd||i===Ld||i===Ud||i===Od||i===Id||i===hu||i===Pd)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Dd||i===Ld)return r===xe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ud)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Od)return a.COMPRESSED_R11_EAC;if(i===Id)return a.COMPRESSED_SIGNED_R11_EAC;if(i===hu)return a.COMPRESSED_RG11_EAC;if(i===Pd)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Bd||i===zd||i===Fd||i===Hd||i===Gd||i===Vd||i===kd||i===Xd||i===Wd||i===qd||i===Yd||i===Zd||i===Jd||i===Kd)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Bd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qd||i===jd||i===$d)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Qd)return r===xe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$d)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tp||i===ep||i===du||i===np)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===tp)return a.COMPRESSED_RED_RGTC1_EXT;if(i===ep)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===du)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===np)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var qD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YD=`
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

}`,Xv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new qc(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Pi({vertexShader:qD,fragmentShader:YD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Vn(new Or(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wv=class extends bs{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,p=null,f=null,d=null,v=null,S=typeof XRWebGLBinding<"u",g=new Xv,h={},m=n.getContextAttributes(),y=null,x=null,E=[],A=[],_=new Mt,T=null,O=null,R=new pi;R.viewport=new Xe;let U=new pi;U.viewport=new Xe;let k=[R,U],K=new gd,C=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let yt=E[j];return yt===void 0&&(yt=new ll,E[j]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(j){let yt=E[j];return yt===void 0&&(yt=new ll,E[j]=yt),yt.getGripSpace()},this.getHand=function(j){let yt=E[j];return yt===void 0&&(yt=new ll,E[j]=yt),yt.getHandSpace()};function Y(j){let yt=A.indexOf(j.inputSource);if(yt===-1)return;let At=E[yt];At!==void 0&&(At.update(j.inputSource,j.frame,c||r),At.dispatchEvent({type:j.type,data:j.inputSource}))}function P(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",ot);for(let j=0;j<E.length;j++){let yt=A[j];yt!==null&&(A[j]=null,E[j].disconnect(yt))}C=null,G=null,g.reset();for(let j in h)delete h[j];if(t.setRenderTarget(y),d=null,f=null,p=null,s=null,x=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),O!==null){let j=O.camera;j.fov=O.fov,j.zoom=O.zoom,j.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,i.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,n)),p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",P),s.addEventListener("inputsourceschange",ot),m.xrCompatible!==!0&&await n.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Bt=null,St=null;m.depth&&(St=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,At=m.stencil?ia:$s,Bt=m.stencil?zr:ji);let Ot={colorFormat:n.RGBA8,depthFormat:St,scaleFactor:a};p=this.getBinding(),f=p.createProjectionLayer(Ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new mi(f.textureWidth,f.textureHeight,{format:es,type:_i,depthTexture:new ta(f.textureWidth,f.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let At={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,n,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new mi(d.framebufferWidth,d.framebufferHeight,{format:es,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Rt.setContext(s),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ot(j){for(let yt=0;yt<j.removed.length;yt++){let At=j.removed[yt],Bt=A.indexOf(At);Bt>=0&&(A[Bt]=null,E[Bt].disconnect(At))}for(let yt=0;yt<j.added.length;yt++){let At=j.added[yt],Bt=A.indexOf(At);if(Bt===-1){for(let Ot=0;Ot<E.length;Ot++)if(Ot>=A.length){A.push(At),Bt=Ot;break}else if(A[Ot]===null){A[Ot]=At,Bt=Ot;break}if(Bt===-1)break}let St=E[Bt];St&&St.connect(At)}}function W(j,yt){yt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(yt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let yt=j.near,At=j.far;g.texture!==null&&(g.depthNear>0&&(yt=g.depthNear),g.depthFar>0&&(At=g.depthFar)),K.near=U.near=R.near=yt,K.far=U.far=R.far=At,(C!==K.near||G!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),C=K.near,G=K.far),K.layers.mask=j.layers.mask|6,R.layers.mask=K.layers.mask&-5,U.layers.mask=K.layers.mask&-3;let Bt=j.parent,St=K.cameras;W(K,Bt);for(let Ot=0;Ot<St.length;Ot++)W(St[Ot],Bt);K.projectionMatrix.copy(R.projectionMatrix),K.projectionMatrixInverse.copy(R.projectionMatrixInverse),O===null&&j.isPerspectiveCamera&&(O={camera:j,fov:j.fov,zoom:j.zoom}),Z(j,K,Bt)};function Z(j,yt,At){At===null?j.matrix.copy(yt.matrixWorld):(j.matrix.copy(At.matrixWorld),j.matrix.invert(),j.matrix.multiply(yt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(yt.projectionMatrix),j.projectionMatrixInverse.copy(yt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Xh*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(K)},this.getCameraTexture=function(j){return h[j]};let nt=null;function Tt(j,yt){if(u=yt.getViewerPose(c||r),v=yt,u!==null){let At=u.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Bt=!1;At.length!==K.cameras.length&&(K.cameras.length=0,Bt=!0);for(let It=0;It<At.length;It++){let Ht=At[It],ne=null;if(d!==null)ne=d.getViewport(Ht);else{let ht=p.getViewSubImage(f,Ht);ne=ht.viewport,It===0&&(t.setRenderTargetTextures(x,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(x))}let st=k[It];st===void 0&&(st=new pi,st.layers.enable(It),st.viewport=new Xe,k[It]=st),st.matrix.fromArray(Ht.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Ht.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ne.x,ne.y,ne.width,ne.height),It===0&&(K.matrix.copy(st.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),Bt===!0&&K.cameras.push(st)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=i.getBinding();let It=p.getDepthInformation(At[0]);It&&It.isValid&&It.texture&&g.init(It,s.renderState)}if(St&&St.includes("camera-access")&&S){t.state.unbindTexture(),p=i.getBinding();for(let It=0;It<At.length;It++){let Ht=At[It].camera;if(Ht){let ne=h[Ht];ne||(ne=new qc,h[Ht]=ne);let st=p.getCameraImage(Ht);ne.sourceTexture=st}}}}for(let At=0;At<E.length;At++){let Bt=A[At],St=E[At];Bt!==null&&St!==void 0&&St.update(Bt,yt,c||r)}nt&&nt(j,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),v=null}let Rt=new nT;Rt.setAnimationLoop(Tt),this.setAnimationLoop=function(j){nt=j},this.dispose=function(){}}},ZD=new ke,hT=new Yt;hT.set(-1,0,0,0,1,0,0,0,1);function JD(e,t){function n(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,wv(e)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function s(g,h,m,y,x){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?a(g,h):h.isMeshLambertMaterial?(a(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(a(g,h),p(g,h)):h.isMeshPhongMaterial?(a(g,h),u(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(a(g,h),f(g,h),h.isMeshPhysicalMaterial&&d(g,h,x)):h.isMeshMatcapMaterial?(a(g,h),v(g,h)):h.isMeshDepthMaterial?a(g,h):h.isMeshDistanceMaterial?(a(g,h),S(g,h)):h.isMeshNormalMaterial?a(g,h):h.isLineBasicMaterial?(r(g,h),h.isLineDashedMaterial&&o(g,h)):h.isPointsMaterial?l(g,h,m,y):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,n(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===kn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,n(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===kn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,n(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,n(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let m=t.get(h),y=m.envMap,x=m.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(ZD.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(hT),g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,g.aoMapTransform))}function r(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform))}function o(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,m,y){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*m,g.scale.value=y*.5,h.map&&(g.map.value=h.map,n(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function u(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function p(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function f(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function d(g,h,m){g.ior.value=h.ior,h.diffuseRoughness>0&&(g.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===kn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.retroreflectivity>0&&(g.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,h){h.matcap&&(g.matcap.value=h.matcap)}function S(g,h){let m=t.get(h).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function KD(e,t,n,i){let s={},a={};function r(m,y){let x=y.program;i.uniformBlockBinding(m,x,s[m.id])}function o(m,y){let x=s[m.id];x===void 0&&(v(m),x=l(m),s[m.id]=x,m.addEventListener("dispose",g));let E=y.program;i.updateUBOMapping(m,E);let A=t.render.frame;a[m.id]!==A&&(c(m),a[m.id]=A)}function l(m){let y=e.createBuffer(),x=m.__size,E=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,x,E),e.bindBuffer(e.UNIFORM_BUFFER,null),y}function c(m){let y=s[m.id],x=m.uniforms,E=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let A=0,_=x.length;A<_;A++){let T=x[A];if(Array.isArray(T))for(let O=0,R=T.length;O<R;O++)u(T[O],A,O,E);else u(T,A,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(m,y,x,E){if(f(m,y,x,E)===!0){let A=m.__offset,_=m.value;if(Array.isArray(_)){let T=0;for(let O=0;O<_.length;O++){let R=_[O],U=S(R,!0);p(R,m.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,m.__data)}}function p(m,y,x){typeof m=="number"||typeof m=="boolean"?y[x]=m:m.isMatrix3?(y[x]=m.elements[0],y[x+1]=m.elements[1],y[x+2]=m.elements[2],y[x+3]=0,y[x+4]=m.elements[3],y[x+5]=m.elements[4],y[x+6]=m.elements[5],y[x+7]=0,y[x+8]=m.elements[6],y[x+9]=m.elements[7],y[x+10]=m.elements[8],y[x+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-x),x):m.toArray(y,x)}function f(m,y,x,E){let A=m.value,_=y+"_"+x;if(Array.isArray(A)){E[_]===void 0&&(E[_]=[]);let T=E[_],O=!1;for(let R=0;R<A.length;R++)d(A[R],T,R)===!0&&(O=!0);return O}return d(A,E,_)}function d(m,y,x){if(y[x]===void 0)return typeof m=="number"||typeof m=="boolean"?y[x]=m:ArrayBuffer.isView(m)?y[x]=m.slice():y[x]=m.clone(),!0;{let E=y[x];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return y[x]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function v(m){let y=m.uniforms,x=0,E=16;for(let _=0,T=y.length;_<T;_++){let O=Array.isArray(y[_])?y[_]:[y[_]];for(let R=0,U=O.length;R<U;R++){let k=O[R],K=Array.isArray(k.value)?k.value:[k.value],C=Array.isArray(y[_])||Array.isArray(k.value),G=x;for(let P=0,ot=K.length;P<ot;P++){let W=K[P],Z=S(W,C),nt=x%E,Tt=nt%Z.boundary,Rt=nt+Tt;x+=Tt,Rt!==0&&E-Rt<Z.storage&&(x+=E-Rt),P===0&&(G=x),x+=Z.storage}let Y=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Y((x-G)/Float32Array.BYTES_PER_ELEMENT),k.__offset=G}}let A=x%E;return A>0&&(x+=E-A),m.__size=x,m.__cache={},this}function S(m,y){let x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=16,x.storage=48):m.isMatrix4?(x.boundary=16,x.storage=64):m.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(x.boundary=16,x.storage=m.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(m){let y=m.target;y.removeEventListener("dispose",g),e.deleteBuffer(s[y.id]),delete s[y.id],delete a[y.id]}function h(){for(let m in s)e.deleteBuffer(s[m]);s={},a={}}return{bind:r,update:o,dispose:h}}var QD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ws=null;function jD(){return ws===null&&(ws=new Jh(QD,16,16,Qa,ts),ws.name="DFG_LUT",ws.minFilter=Hn,ws.magFilter=Hn,ws.wrapS=Ms,ws.wrapT=Ms,ws.generateMipmaps=!1,ws.needsUpdate=!0),ws}var rp=class{constructor(t={}){let{canvas:n=M1(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:d=_i}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=r;let S=d,g=new Set([Ad,Ed,Td]),h=new Set([_i,ji,vl,zr,Md,bd]),m=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},E=null,A=null,_=[],T=[],O=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=As,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,k=null,K=null,C=null,G=null;this._outputColorSpace=Ln;let Y=0,P=0,ot=null,W=-1,Z=null,nt=new Xe,Tt=new Xe,Rt=null,j=new se(0),yt=0,At=n.width,Bt=n.height,St=1,Ot=null,Qt=null,It=new Xe(0,0,At,Bt),Ht=new Xe(0,0,At,Bt),ne=!1,st=new Lr,ht=new Kh,ct=!1,wt=!1,gt=new ke,kt=new I,Lt=new Xe,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function jt(){return ot===null?St:1}let L=i;function Ae(b,D){return n.getContext(b,D)}let te,de,mt,Ne,zt,Gt,w,M,F,lt,it,ut,dt,$,Q,pt,N,et,J,X,z,tt,rt;try{let b={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",vt,!1),n.addEventListener("webglcontextrestored",Ft,!1),n.addEventListener("webglcontextcreationerror",ft,!1),L===null){let D="webgl2";if(L=Ae(D,b),L===null)throw Ae(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(b){throw n.removeEventListener("webglcontextlost",vt,!1),n.removeEventListener("webglcontextrestored",Ft,!1),n.removeEventListener("webglcontextcreationerror",ft,!1),Wt("WebGLRenderer: "+b.message),b}function Pt(){te=new cN(L),te.init(),z=new WD(L,te),de=new j2(L,te,t,z),mt=new kD(L,te),de.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),K=L.createFramebuffer(),C=L.createFramebuffer(),G=L.createFramebuffer(),Ne=new hN(L),zt=new CD,Gt=new XD(L,te,mt,zt,de,z,Ne),w=new lN(R),M=new pC(L),tt=new K2(L,M),F=new uN(L,M,Ne,tt),lt=new pN(L,F,M,tt,Ne),et=new dN(L,de,Gt),Q=new $2(zt),it=new RD(R,w,te,de,tt,Q),ut=new JD(R,zt),dt=new DD,$=new BD(te),N=new J2(R,w,mt,lt,v,l),pt=new VD(R,lt,de),rt=new KD(L,Ne,de,mt),J=new Q2(L,te,Ne),X=new fN(L,te,Ne),Ne.programs=it.programs,R.capabilities=de,R.extensions=te,R.properties=zt,R.renderLists=dt,R.shadowMap=pt,R.state=mt,R.info=Ne}S!==_i&&(O=new gN(S,n.width,n.height,o,s,a));let B=new Wv(R,L);this.xr=B,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let b=te.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=te.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(b){b!==void 0&&(St=b,this.setSize(At,Bt,!1))},this.getSize=function(b){return b.set(At,Bt)},this.setSize=function(b,D,q=!0){if(B.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=b,Bt=D,n.width=Math.floor(b*St),n.height=Math.floor(D*St),q===!0&&(n.style.width=b+"px",n.style.height=D+"px"),O!==null&&O.setSize(n.width,n.height),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(At*St,Bt*St).floor()},this.setDrawingBufferSize=function(b,D,q){At=b,Bt=D,St=q,n.width=Math.floor(b*q),n.height=Math.floor(D*q),this.setViewport(0,0,b,D)},this.setEffects=function(b){if(S===_i){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let D=0;D<b.length;D++)if(b[D].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(nt)},this.getViewport=function(b){return b.copy(It)},this.setViewport=function(b,D,q,H){b.isVector4?It.set(b.x,b.y,b.z,b.w):It.set(b,D,q,H),mt.viewport(nt.copy(It).multiplyScalar(jt()).round())},this.getScissor=function(b){return b.copy(Ht)},this.setScissor=function(b,D,q,H){b.isVector4?Ht.set(b.x,b.y,b.z,b.w):Ht.set(b,D,q,H),mt.scissor(Tt.copy(Ht).multiplyScalar(jt()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(b){mt.setScissorTest(ne=b)},this.setOpaqueSort=function(b){Ot=b},this.setTransparentSort=function(b){Qt=b},this.getClearColor=function(b){return b.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(b=!0,D=!0,q=!0){let H=0;if(b){let V=!1;if(ot!==null){let xt=ot.texture.format;V=g.has(xt)}if(V){let xt=ot.texture.type,Ct=h.has(xt),_t=N.getClearColor(),Et=N.getClearAlpha(),Ut=_t.r,Jt=_t.g,ce=_t.b;Ct?(m[0]=Ut,m[1]=Jt,m[2]=ce,m[3]=Et,L.clearBufferuiv(L.COLOR,0,m)):(y[0]=Ut,y[1]=Jt,y[2]=ce,y[3]=Et,L.clearBufferiv(L.COLOR,0,y))}else H|=L.COLOR_BUFFER_BIT}D&&(H|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),k=b},this.dispose=function(){n.removeEventListener("webglcontextlost",vt,!1),n.removeEventListener("webglcontextrestored",Ft,!1),n.removeEventListener("webglcontextcreationerror",ft,!1),N.dispose(),dt.dispose(),$.dispose(),Gt.dispose(),zt.dispose(),w.dispose(),lt.dispose(),F.dispose(),tt.dispose(),rt.dispose(),it.dispose(),B.dispose(),B.removeEventListener("sessionstart",aa),B.removeEventListener("sessionend",ra),jn.stop()};function vt(b){b.preventDefault(),Tv("WebGLRenderer: Context Lost."),U=!0}function Ft(){Tv("WebGLRenderer: Context Restored."),U=!1;let b=Ne.autoReset,D=pt.enabled,q=pt.autoUpdate,H=pt.needsUpdate,V=pt.type;Pt(),Ne.autoReset=b,pt.enabled=D,pt.autoUpdate=q,pt.needsUpdate=H,pt.type=V}function ft(b){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ae(b){let D=b.target;D.removeEventListener("dispose",ae),Fe(D)}function Fe(b){bn(b),zt.remove(b)}function bn(b){let D=zt.get(b).programs;D!==void 0&&(D.forEach(function(q){it.releaseProgram(q)}),b.isShaderMaterial&&it.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,q,H,V,xt){D===null&&(D=Kt);let Ct=V.isMesh&&V.matrixWorld.determinantAffine()<0,_t=Vr(b,D,q,H,V);mt.setMaterial(H,Ct);let Et=q.index,Ut=1;if(H.wireframe===!0){if(Et=F.getWireframeAttribute(q),Et===void 0)return;Ut=2}let Jt=q.drawRange,ce=q.attributes.position,Nt=Jt.start*Ut,ue=(Jt.start+Jt.count)*Ut;xt!==null&&(Nt=Math.max(Nt,xt.start*Ut),ue=Math.min(ue,(xt.start+xt.count)*Ut)),Et!==null?(Nt=Math.max(Nt,0),ue=Math.min(ue,Et.count)):ce!=null&&(Nt=Math.max(Nt,0),ue=Math.min(ue,ce.count));let Je=ue-Nt;if(Je<0||Je===1/0)return;tt.setup(V,H,_t,q,Et);let De,we=J;if(Et!==null&&(De=M.get(Et),we=X,we.setIndex(De)),V.isMesh)H.wireframe===!0?(mt.setLineWidth(H.wireframeLinewidth*jt()),we.setMode(L.LINES)):we.setMode(L.TRIANGLES);else if(V.isLine){let En=H.linewidth;En===void 0&&(En=1),mt.setLineWidth(En*jt()),V.isLineSegments?we.setMode(L.LINES):V.isLineLoop?we.setMode(L.LINE_LOOP):we.setMode(L.LINE_STRIP)}else V.isPoints?we.setMode(L.POINTS):V.isSprite&&we.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(te.get("WEBGL_multi_draw"))we.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let En=V._multiDrawStarts,Dt=V._multiDrawCounts,On=V._multiDrawCount,ge=Et?M.get(Et).bytesPerElement:1,ja=zt.get(H).currentProgram.getUniforms();for(let An=0;An<On;An++)ja.setValue(L,"_gl_DrawID",An),we.render(En[An]/ge,Dt[An])}else if(V.isInstancedMesh)we.renderInstances(Nt,Je,V.count);else if(q.isInstancedBufferGeometry){let En=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Dt=Math.min(q.instanceCount,En);we.renderInstances(Nt,Je,Dt)}else we.render(Nt,Je)};function ns(b,D,q,H){k!==null&&b.isNodeMaterial&&k.setObject(H,b),ct===!0&&Q.setState(b,q,!1),b.transparent===!0&&b.side===Bi&&b.forceSinglePass===!1?(b.side=kn,b.needsUpdate=!0,$n(b,D,H),b.side=Ka,b.needsUpdate=!0,$n(b,D,H),b.side=Bi):$n(b,D,H)}this.compile=function(b,D,q=null){q===null&&(q=b),k!==null&&k.renderStart(b,D,q),A=$.get(q),A.init(D),T.push(A),q.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),b!==q&&b.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),A.setupLights(),k!==null&&k.updateLights(A.state.lightsArray),wt=this.localClippingEnabled,ct=Q.init(this.clippingPlanes,wt),ct===!0&&Q.setGlobalState(this.clippingPlanes,D),k!==null&&pt.render(A.state.shadowsArray,q,D);let H=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let xt=V.material;if(xt)if(Array.isArray(xt))for(let Ct=0;Ct<xt.length;Ct++){let _t=xt[Ct];ns(_t,q,D,V),H.add(_t)}else ns(xt,q,D,V),H.add(xt)}),A=T.pop(),k!==null&&k.renderEnd(),H},this.compileAsync=function(b,D,q=null){let H=this.compile(b,D,q);return new Promise(V=>{function xt(){if(H.forEach(function(Ct){let Et=zt.get(Ct).currentProgram;(Et===void 0||Et.isReady())&&H.delete(Ct)}),H.size===0){V(b);return}setTimeout(xt,10)}te.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let xi=null;function Gr(b){xi&&xi(b)}function aa(){jn.stop()}function ra(){jn.start()}let jn=new nT;jn.setAnimationLoop(Gr),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(b){xi=b,B.setAnimationLoop(b),b===null?jn.stop():jn.start()},B.addEventListener("sessionstart",aa),B.addEventListener("sessionend",ra),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;k!==null&&k.renderStart(b,D);let q=B.enabled===!0&&B.isPresenting===!0,H=O!==null&&(ot===null||q)&&O.begin(R,ot);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(B.cameraAutoUpdate===!0&&B.updateCamera(D),D=B.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,D,ot),A=$.get(b,T.length),A.init(D),A.state.textureUnits=Gt.getTextureUnits(),T.push(A),gt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ht.setFromArrayCamera(D):st.setFromProjectionMatrix(gt,Ui,D.reversedDepth),wt=this.localClippingEnabled,ct=Q.init(this.clippingPlanes,wt),E=dt.get(b,_.length),E.init(),_.push(E),this.info.render.frame++,B.enabled===!0&&B.isPresenting===!0){let Ct=R.xr.getDepthSensingMesh();Ct!==null&&Tn(Ct,D,-1/0,R.sortObjects)}Tn(b,D,0,R.sortObjects),E.finish(),k!==null&&k.updateLights(A.state.lightsArray),R.sortObjects===!0&&E.sort(Ot,Qt),qt=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,qt&&N.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),ct===!0&&Q.beginShadows();let V=A.state.shadowsArray;if(pt.render(V,b,D),ct===!0&&Q.endShadows(),(H&&O.hasRenderPass())===!1){let Ct=E.opaque,_t=E.transmissive;if(A.setupLights(),D.isArrayCamera){let Et=D.cameras;if(_t.length>0)for(let Ut=0,Jt=Et.length;Ut<Jt;Ut++){let ce=Et[Ut];Si(Ct,_t,b,ce)}qt&&N.render(b);for(let Ut=0,Jt=Et.length;Ut<Jt;Ut++){let ce=Et[Ut];on(E,b,ce,ce.viewport)}}else _t.length>0&&Si(Ct,_t,b,D),qt&&N.render(b),on(E,b,D)}ot!==null&&P===0&&(Gt.updateMultisampleRenderTarget(ot),Gt.updateRenderTargetMipmap(ot)),H&&O.end(R),b.isScene===!0&&b.onAfterRender(R,b,D),tt.resetDefaultState(),W=-1,Z=null,T.pop(),T.length>0?(A=T[T.length-1],Gt.setTextureUnits(A.state.textureUnits),ct===!0&&Q.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,k!==null&&k.renderEnd()};function Tn(b,D,q,H){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){let Ct=D.isArrayCamera?ht:st;if(!b.frustumCulled||b.intersectsFrustum(Ct)){H&&Lt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(gt);let _t=lt.update(b),Et=b.material;Et.visible&&E.push(b,_t,Et,q,Lt.z,null,D)}}else if(b.isMesh||b.isLine||b.isPoints){let Ct=D.isArrayCamera?ht:st;if(!b.frustumCulled||b.intersectsFrustum(Ct)){let _t=lt.update(b),Et=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Lt.copy(b.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Lt.copy(_t.boundingSphere.center)),Lt.applyMatrix4(b.matrixWorld).applyMatrix4(gt)),Array.isArray(Et)){let Ut=_t.groups;for(let Jt=0,ce=Ut.length;Jt<ce;Jt++){let Nt=Ut[Jt],ue=Et[Nt.materialIndex];ue&&ue.visible&&E.push(b,_t,ue,q,Lt.z,Nt,D)}}else Et.visible&&E.push(b,_t,Et,q,Lt.z,null,D)}}}let xt=b.children;for(let Ct=0,_t=xt.length;Ct<_t;Ct++)Tn(xt[Ct],D,q,H)}function on(b,D,q,H){let{opaque:V,transmissive:xt,transparent:Ct}=b;A.setupLightsView(q),ct===!0&&Q.setGlobalState(R.clippingPlanes,q),H&&mt.viewport(nt.copy(H)),V.length>0&&Xn(V,D,q),xt.length>0&&Xn(xt,D,q),Ct.length>0&&Xn(Ct,D,q),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Si(b,D,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){let Nt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new mi(1,1,{generateMipmaps:!0,type:Nt?ts:_i,minFilter:na,samples:Math.max(4,de.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let xt=A.state.transmissionRenderTarget[H.id],Ct=H.viewport||nt;xt.setSize(Ct.z*R.transmissionResolutionScale,Ct.w*R.transmissionResolutionScale);let _t=R.getRenderTarget(),Et=R.getActiveCubeFace(),Ut=R.getActiveMipmapLevel();R.setRenderTarget(xt),R.getClearColor(j),yt=R.getClearAlpha(),yt<1&&R.setClearColor(16777215,.5),R.clear(),qt&&N.render(q);let Jt=R.toneMapping;R.toneMapping=As;let ce=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),ct===!0&&Q.setGlobalState(R.clippingPlanes,H),Xn(b,q,H),Gt.updateMultisampleRenderTarget(xt),Gt.updateRenderTargetMipmap(xt),te.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let ue=0,Je=D.length;ue<Je;ue++){let De=D[ue],{object:we,geometry:En,material:Dt,group:On}=De;if(Dt.side===Bi&&we.layers.test(H.layers)){let ge=Dt.side;Dt.side=kn,Dt.needsUpdate=!0,is(we,q,H,En,Dt,On),Dt.side=ge,Dt.needsUpdate=!0,Nt=!0}}Nt===!0&&(Gt.updateMultisampleRenderTarget(xt),Gt.updateRenderTargetMipmap(xt))}R.setRenderTarget(_t,Et,Ut),R.setClearColor(j,yt),ce!==void 0&&(H.viewport=ce),R.toneMapping=Jt}function Xn(b,D,q){let H=D.isScene===!0?D.overrideMaterial:null;for(let V=0,xt=b.length;V<xt;V++){let Ct=b[V],{object:_t,geometry:Et,group:Ut}=Ct,Jt=Ct.material;Jt.allowOverride===!0&&H!==null&&(Jt=H),_t.layers.test(q.layers)&&is(_t,D,q,Et,Jt,Ut)}}function is(b,D,q,H,V,xt){k!==null&&V.isNodeMaterial&&k.setObject(b,V),b.onBeforeRender(R,D,q,H,V,xt),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(R,D,q,H,b,xt),V.transparent===!0&&V.side===Bi&&V.forceSinglePass===!1?(V.side=kn,V.needsUpdate=!0,R.renderBufferDirect(q,D,H,V,b,xt),V.side=Ka,V.needsUpdate=!0,R.renderBufferDirect(q,D,H,V,b,xt),V.side=Bi):R.renderBufferDirect(q,D,H,V,b,xt),b.onAfterRender(R,D,q,H,V,xt)}function Cs(b){let D=0;for(let q of b)q.texture!==null&&D++;return D}function $n(b,D,q){D.isScene!==!0&&(D=Kt);let H=zt.get(b),V=A.state.lights,xt=A.state.shadowsArray,Ct=V.state.version,_t=it.getParameters(b,V.state,xt,D,q,A.state.lightProbeGridArray),Et=it.getProgramCacheKey(_t),Ut=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let Jt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=w.get(b.envMap||H.environment,Jt),H.envMapRotation=H.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Ut===void 0&&(b.addEventListener("dispose",ae),Ut=new Map,H.programs=Ut,H.programVariants=new Map);let ce=Ut.get(Et);if(ce!==void 0){if(H.currentProgram===ce&&H.lightsStateVersion===Ct)return Ml(b,_t),ce}else _t.uniforms=it.getUniforms(b),k!==null&&b.isNodeMaterial&&k.build(b,q,_t),b.onBeforeCompile(_t,R),ce=it.acquireProgram(_t,Et),Ut.set(Et,ce),H.uniforms=_t.uniforms;let Nt=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Nt.clippingPlanes=Q.uniform),Ml(b,_t),H.needsLights=Xr(b),H.lightsStateVersion=Ct,H.needsLights&&(Nt.ambientLightColor.value=V.state.ambient,Nt.lightProbe.value=V.state.probe,Nt.sunLights.value=V.state.sun,Nt.sunLightShadows.value=V.state.sunShadow,Nt.directionalLights.value=V.state.directional,Nt.directionalLightShadows.value=V.state.directionalShadow,Nt.spotLights.value=V.state.spot,Nt.spotLightShadows.value=V.state.spotShadow,Nt.rectAreaLights.value=V.state.rectArea,Nt.ltc_1.value=V.state.rectAreaLTC1,Nt.ltc_2.value=V.state.rectAreaLTC2,Nt.pointLights.value=V.state.point,Nt.pointLightShadows.value=V.state.pointShadow,Nt.hemisphereLights.value=V.state.hemi,Nt.sunShadowMatrix.value=V.state.sunShadowMatrix,Nt.sunShadowCascade.value=V.state.sunShadowCascade,Nt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Nt.spotLightMatrix.value=V.state.spotLightMatrix,Nt.spotLightMap.value=V.state.spotLightMap,Nt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Cs(A.state.lightProbeGridArray),H.currentProgram=ce,H.uniformsList=null,ce}function dp(b,D,q,H,V){let xt=zt.get(b),Ct=xt.currentProgram.id+","+H+","+V,_t=xt.programVariants.get(Ct);return _t===void 0?(_t=$n(b,D,q),xt.programVariants.set(Ct,_t)):(xt.currentProgram=_t,xt.uniformsList=null,xt.outputColorSpace=H,xt.toneMapping=V),_t}function Sl(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=yl.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function Ml(b,D){let q=zt.get(b);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function Vr(b,D,q,H,V){D.isScene!==!0&&(D=Kt),Gt.resetTextureUnits();let xt=D.fog,Ct=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,_t=ot===null?R.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:he.workingColorSpace,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ut=w.get(H.envMap||Ct,Et),Jt=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ce=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Nt=!!q.morphAttributes.position,ue=!!q.morphAttributes.normal,Je=!!q.morphAttributes.color,De=As;H.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(De=R.toneMapping);let we=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,En=we!==void 0?we.length:0,Dt=zt.get(H),On=A.state.lights;if(ct===!0&&(wt===!0||b!==Z)){let He=b===Z&&H.id===W;Q.setState(H,b,He)}let ge=!1,ja=!1;H.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==On.state.version||V.isBatchedMesh&&Dt.batching===!1||!V.isBatchedMesh&&Dt.batching===!0||V.isBatchedMesh&&Dt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Dt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Dt.instancing===!1||!V.isInstancedMesh&&Dt.instancing===!0||V.isSkinnedMesh&&Dt.skinning===!1||!V.isSkinnedMesh&&Dt.skinning===!0||V.isInstancedMesh&&Dt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Dt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Dt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Dt.instancingMorph===!1&&V.morphTexture!==null||Dt.envMap!==Ut||H.fog===!0&&Dt.fog!==xt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==Q.numPlanes||Dt.numIntersection!==Q.numIntersection)||Dt.vertexAlphas!==Jt||Dt.vertexTangents!==ce||Dt.morphTargets!==Nt||Dt.morphNormals!==ue||Dt.morphColors!==Je||Dt.morphTargetsCount!==En||Dt.numLightProbeGrids!==Cs(A.state.lightProbeGridArray)?ge=!0:(Dt.outputColorSpace!==_t||Dt.toneMapping!==De)&&(ja=!0):(ge=!0,Dt.__version=H.version);let An=Dt.currentProgram;(ge===!0||ja===!0)&&(An=ja===!0?dp(H,D,V,_t,De):$n(H,D,V),k&&H.isNodeMaterial&&k.onUpdateProgram(H,An,Dt));let Su=!1,oa=!1,$a=!1,pe=An.getUniforms(),mn=Dt.uniforms;if(mt.useProgram(An.program)&&(Su=!0,oa=!0,$a=!0),H.id!==W&&(W=H.id,oa=!0),Su||Z!==b){mt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),pe.setValue(L,"projectionMatrix",b.projectionMatrix),pe.setValue(L,"viewMatrix",b.matrixWorldInverse);let ln=pe.map.cameraPosition;ln!==void 0&&ln.setValue(L,kt.setFromMatrixPosition(b.matrixWorld)),de.logarithmicDepthBuffer&&pe.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&pe.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),Z!==b&&(Z=b,oa=!0,$a=!0)}if(Dt.needsLights&&(On.state.sunShadowMap.length>0&&pe.setValue(L,"sunShadowMap",On.state.sunShadowMap,Gt),On.state.directionalShadowMap.length>0&&pe.setValue(L,"directionalShadowMap",On.state.directionalShadowMap,Gt),On.state.spotShadowMap.length>0&&pe.setValue(L,"spotShadowMap",On.state.spotShadowMap,Gt),On.state.pointShadowMap.length>0&&pe.setValue(L,"pointShadowMap",On.state.pointShadowMap,Gt)),V.isSkinnedMesh){pe.setOptional(L,V,"bindMatrix"),pe.setOptional(L,V,"bindMatrixInverse");let He=V.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),pe.setValue(L,"boneTexture",He.boneTexture,Gt))}V.isBatchedMesh&&(pe.setOptional(L,V,"batchingTexture"),pe.setValue(L,"batchingTexture",V._matricesTexture,Gt),pe.setOptional(L,V,"batchingIdTexture"),pe.setValue(L,"batchingIdTexture",V._indirectTexture,Gt),pe.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&pe.setValue(L,"batchingColorTexture",V._colorsTexture,Gt));let Fi=q.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&et.update(V,q,An),(oa||Dt.receiveShadow!==V.receiveShadow)&&(Dt.receiveShadow=V.receiveShadow,pe.setValue(L,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null&&(mn.envMapIntensity.value=D.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=jD()),oa){if(pe.setValue(L,"toneMappingExposure",R.toneMappingExposure),Dt.needsLights&&kr(mn,$a),xt&&H.fog===!0&&ut.refreshFogUniforms(mn,xt),ut.refreshMaterialUniforms(mn,H,St,Bt,A.state.transmissionRenderTarget[b.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let He=x,ln=0;for(let Ns of A.state.lightProbeGridArray)Ns.texture!==null&&(He.textures[ln]=Ns.texture,He.min[ln]=Ns.boundingBox.min,He.max[ln]=Ns.boundingBox.max,He.resolution[ln]=Ns.resolution,ln++);for(let Ns in He)He[Ns].length=ln;mn.probesSH.value=He.textures,mn.probesMin.value=He.min,mn.probesMax.value=He.max,mn.probesResolution.value=He.resolution}yl.upload(L,Sl(Dt),mn,Gt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(yl.upload(L,Sl(Dt),mn,Gt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&pe.setValue(L,"center",V.center),pe.setValue(L,"modelViewMatrix",V.modelViewMatrix),pe.setValue(L,"normalMatrix",V.normalMatrix),pe.setValue(L,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let He=H.uniformsGroups;for(let ln=0,Ns=He.length;ln<Ns;ln++){let Yv=He[ln];rt.update(Yv,An),rt.bind(Yv,An)}}return An}function kr(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.sunLights.needsUpdate=D,b.sunLightShadows.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function Xr(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(b,D,q){let H=zt.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),zt.get(b.texture).__webglTexture=D,zt.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,D){let q=zt.get(b);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,q=0){ot=b,Y=D,P=q;let H=null,V=!1,xt=!1;if(b){let _t=zt.get(b);if(_t.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(L.FRAMEBUFFER,_t.__webglFramebuffer),nt.copy(b.viewport),Tt.copy(b.scissor),Rt=b.scissorTest,mt.viewport(nt),mt.scissor(Tt),mt.setScissorTest(Rt),W=-1;return}else if(_t.__webglFramebuffer===void 0)Gt.setupRenderTarget(b);else if(_t.__hasExternalTextures)Gt.rebindTextures(b,zt.get(b.texture).__webglTexture,zt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Jt=b.depthTexture;if(_t.__boundDepthTexture!==Jt){if(Jt!==null&&zt.has(Jt)&&(b.width!==Jt.image.width||b.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(b)}}let Et=b.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(xt=!0);let Ut=zt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ut[D])?H=Ut[D][q]:H=Ut[D],V=!0):b.samples>0&&Gt.useMultisampledRTT(b)===!1?H=zt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ut)?H=Ut[q]:H=Ut,nt.copy(b.viewport),Tt.copy(b.scissor),Rt=b.scissorTest}else nt.copy(It).multiplyScalar(St).floor(),Tt.copy(Ht).multiplyScalar(St).floor(),Rt=ne;if(q!==0&&(H=K),mt.bindFramebuffer(L.FRAMEBUFFER,H)&&mt.drawBuffers(b,H),mt.viewport(nt),mt.scissor(Tt),mt.setScissorTest(Rt),V){let _t=zt.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,_t.__webglTexture,q)}else if(xt){let _t=D;for(let Et=0;Et<b.textures.length;Et++){let Ut=zt.get(b.textures[Et]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Et,Ut.__webglTexture,q,_t)}}else if(b!==null&&q!==0){let _t=zt.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_t.__webglTexture,q)}W=-1};function ti(b){let D=zt.get(b);return(D.__readFormat!==b.format||D.__readType!==b.type)&&(D.__readFormat=b.format,D.__readType=b.type,D.__formatReadable=de.textureFormatReadable(b.format),D.__typeReadable=de.textureTypeReadable(b.type)),D}this.readRenderTargetPixels=function(b,D,q,H,V,xt,Ct,_t=0){if(!(b&&b.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=zt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ct!==void 0&&(Et=Et[Ct],Array.isArray(Et)&&(Et=Et[0])),Et){mt.bindFramebuffer(L.FRAMEBUFFER,Et);try{let Ut=b.textures[_t],Jt=Ut.format,ce=Ut.type;b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_t);let Nt=ti(Ut);if(Nt.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-H&&q>=0&&q<=b.height-V&&L.readPixels(D,q,H,V,z.convert(Jt),z.convert(ce),xt)}finally{let Ut=ot!==null?zt.get(ot).__webglFramebuffer:null;mt.bindFramebuffer(L.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(b,D,q,H,V,xt,Ct,_t=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=zt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ct!==void 0&&(Et=Et[Ct],Array.isArray(Et)&&(Et=Et[0])),Et)if(D>=0&&D<=b.width-H&&q>=0&&q<=b.height-V){mt.bindFramebuffer(L.FRAMEBUFFER,Et);let Ut=b.textures[_t],Jt=Ut.format,ce=Ut.type;b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_t);let Nt=ti(Ut);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ue),L.bufferData(L.PIXEL_PACK_BUFFER,xt.byteLength,L.STREAM_READ),L.readPixels(D,q,H,V,z.convert(Jt),z.convert(ce),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let Je=ot!==null?zt.get(ot).__webglFramebuffer:null;mt.bindFramebuffer(L.FRAMEBUFFER,Je);let De=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await T1(L,De,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ue),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,xt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(ue),L.deleteSync(De),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,D=null,q=0){let H=Math.pow(2,-q),V=Math.floor(b.image.width*H),xt=Math.floor(b.image.height*H),Ct=D!==null?D.x:0,_t=D!==null?D.y:0;Gt.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,Ct,_t,V,xt),mt.unbindTexture()},this.copyTextureToTexture=function(b,D,q=null,H=null,V=0,xt=0){let Ct,_t,Et,Ut,Jt,ce,Nt,ue,Je,De=b.isCompressedTexture?b.mipmaps[xt]:b.image;if(q!==null)Ct=q.max.x-q.min.x,_t=q.max.y-q.min.y,Et=q.isBox3?q.max.z-q.min.z:1,Ut=q.min.x,Jt=q.min.y,ce=q.isBox3?q.min.z:0;else{let pe=Math.pow(2,-V);Ct=Math.floor(De.width*pe),_t=Math.floor(De.height*pe),b.isDataArrayTexture?Et=De.depth:b.isData3DTexture?Et=Math.floor(De.depth*pe):Et=1,Ut=0,Jt=0,ce=0}H!==null?(Nt=H.x,ue=H.y,Je=H.z):(Nt=0,ue=0,Je=0);let we=z.convert(D.format),En=z.convert(D.type),Dt;D.isData3DTexture?(Gt.setTexture3D(D,0),Dt=L.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Gt.setTexture2DArray(D,0),Dt=L.TEXTURE_2D_ARRAY):(Gt.setTexture2D(D,0),Dt=L.TEXTURE_2D),mt.activeTexture(L.TEXTURE0),mt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),mt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),mt.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);let On=mt.getParameter(L.UNPACK_ROW_LENGTH),ge=mt.getParameter(L.UNPACK_IMAGE_HEIGHT),ja=mt.getParameter(L.UNPACK_SKIP_PIXELS),An=mt.getParameter(L.UNPACK_SKIP_ROWS),Su=mt.getParameter(L.UNPACK_SKIP_IMAGES);mt.pixelStorei(L.UNPACK_ROW_LENGTH,De.width),mt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,De.height),mt.pixelStorei(L.UNPACK_SKIP_PIXELS,Ut),mt.pixelStorei(L.UNPACK_SKIP_ROWS,Jt),mt.pixelStorei(L.UNPACK_SKIP_IMAGES,ce);let oa=b.isDataArrayTexture||b.isData3DTexture,$a=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){let pe=zt.get(b),mn=zt.get(D),Fi=zt.get(pe.__renderTarget),He=zt.get(mn.__renderTarget);mt.bindFramebuffer(L.READ_FRAMEBUFFER,Fi.__webglFramebuffer),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let ln=0;ln<Et;ln++)oa&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zt.get(b).__webglTexture,V,ce+ln),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zt.get(D).__webglTexture,xt,Je+ln)),L.blitFramebuffer(Ut,Jt,Ut+Ct,Jt+_t,Nt,ue,Nt+Ct,ue+_t,L.DEPTH_BUFFER_BIT,L.NEAREST);mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||zt.has(b)){let pe=zt.get(b),mn=zt.get(D);mt.bindFramebuffer(L.READ_FRAMEBUFFER,C),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,G);for(let Fi=0;Fi<Et;Fi++)oa?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pe.__webglTexture,V,ce+Fi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pe.__webglTexture,V),$a?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mn.__webglTexture,xt,Je+Fi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,mn.__webglTexture,xt),V!==0?L.blitFramebuffer(Ut,Jt,Ut+Ct,Jt+_t,Nt,ue,Nt+Ct,ue+_t,L.COLOR_BUFFER_BIT,L.NEAREST):$a?L.copyTexSubImage3D(Dt,xt,Nt,ue,Je+Fi,Ut,Jt,Ct,_t):L.copyTexSubImage2D(Dt,xt,Nt,ue,Ut,Jt,Ct,_t);mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else $a?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Dt,xt,Nt,ue,Je,Ct,_t,Et,we,En,De.data):D.isCompressedArrayTexture?L.compressedTexSubImage3D(Dt,xt,Nt,ue,Je,Ct,_t,Et,we,De.data):L.texSubImage3D(Dt,xt,Nt,ue,Je,Ct,_t,Et,we,En,De):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,xt,Nt,ue,Ct,_t,we,En,De.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,xt,Nt,ue,De.width,De.height,we,De.data):L.texSubImage2D(L.TEXTURE_2D,xt,Nt,ue,Ct,_t,we,En,De);mt.pixelStorei(L.UNPACK_ROW_LENGTH,On),mt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ge),mt.pixelStorei(L.UNPACK_SKIP_PIXELS,ja),mt.pixelStorei(L.UNPACK_SKIP_ROWS,An),mt.pixelStorei(L.UNPACK_SKIP_IMAGES,Su),xt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&L.generateMipmap(Dt),mt.unbindTexture()},this.initRenderTarget=function(b){zt.get(b).__webglFramebuffer===void 0&&Gt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Gt.setTextureCube(b,0):b.isData3DTexture?Gt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Gt.setTexture2DArray(b,0):Gt.setTexture2D(b,0),mt.unbindTexture()},this.resetState=function(){Y=0,P=0,ot=null,mt.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),n.unpackColorSpace=he._getUnpackColorSpace()}};var _u=new I;function zi(e,t,n,i,s,a){let r=2*Math.PI*s/4,o=Math.max(a-2*s,0),l=Math.PI/4;_u.copy(t),_u[i]=0,_u.normalize();let c=.5*r/(r+o),u=1-_u.angleTo(e)/l;return Math.sign(_u[n])===1?u*c:o/(r+o)+c+c*(1-u)}var cp=class e extends qa{constructor(t=1,n=1,i=1,s=2,a=.1){let r=s*2+1;if(a=Math.min(t/2,n/2,i/2,a),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:i,segments:s,radius:a},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,c=new I,u=new I(t,n,i).divideScalar(2).subScalar(a),p=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,v=p.length/6,S=new I,g=.5/r;for(let h=0,m=0;h<p.length;h+=3,m+=2)switch(l.fromArray(p,h),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),p[h+0]=u.x*Math.sign(l.x)+c.x*a,p[h+1]=u.y*Math.sign(l.y)+c.y*a,p[h+2]=u.z*Math.sign(l.z)+c.z*a,f[h+0]=c.x,f[h+1]=c.y,f[h+2]=c.z,Math.floor(h/v)){case 0:S.set(1,0,0),d[m+0]=zi(S,c,"z","y",a,i),d[m+1]=1-zi(S,c,"y","z",a,n);break;case 1:S.set(-1,0,0),d[m+0]=1-zi(S,c,"z","y",a,i),d[m+1]=1-zi(S,c,"y","z",a,n);break;case 2:S.set(0,1,0),d[m+0]=1-zi(S,c,"x","z",a,t),d[m+1]=zi(S,c,"z","x",a,i);break;case 3:S.set(0,-1,0),d[m+0]=1-zi(S,c,"x","z",a,t),d[m+1]=1-zi(S,c,"z","x",a,i);break;case 4:S.set(0,0,1),d[m+0]=1-zi(S,c,"x","y",a,t),d[m+1]=1-zi(S,c,"y","x",a,n);break;case 5:S.set(0,0,-1),d[m+0]=zi(S,c,"x","y",a,t),d[m+1]=1-zi(S,c,"y","x",a,n);break}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};var We=new Ss,up=new I,dT=new Mt,pT=new Mt,mT=new Mt,fp=class{constructor(t){this.geometry=t.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(t){return this.weightAttribute=t?this.geometry.getAttribute(t):null,this}build(){let t=this.indexAttribute,n=this.positionAttribute,i=this.weightAttribute,s=t?t.count/3:n.count/3,a=new Float32Array(s);for(let l=0;l<s;l++){let c=1,u=3*l,p=3*l+1,f=3*l+2;t&&(u=t.getX(u),p=t.getX(p),f=t.getX(f)),i&&(c=i.getX(u)+i.getX(p)+i.getX(f)),We.a.fromBufferAttribute(n,u),We.b.fromBufferAttribute(n,p),We.c.fromBufferAttribute(n,f),c*=We.getArea(),a[l]=c}let r=new Float32Array(s),o=0;for(let l=0;l<s;l++)o+=a[l],r[l]=o;return this.distribution=r,this}setRandomGenerator(t){return this.randomFunction=t,this}sample(t,n,i,s){let a=this._sampleFaceIndex();return this._sampleFace(a,t,n,i,s)}_sampleFaceIndex(){let t=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*t)}_binarySearch(t){let n=this.distribution,i=0,s=n.length-1,a=-1;for(;i<=s;){let r=Math.ceil((i+s)/2);if(r===0||n[r-1]<=t&&n[r]>t){a=r;break}else t<n[r]?s=r-1:i=r+1}return a}_sampleFace(t,n,i,s,a){let r=this.randomFunction(),o=this.randomFunction();r+o>1&&(r=1-r,o=1-o);let l=this.indexAttribute,c=t*3,u=t*3+1,p=t*3+2;return l&&(c=l.getX(c),u=l.getX(u),p=l.getX(p)),We.a.fromBufferAttribute(this.positionAttribute,c),We.b.fromBufferAttribute(this.positionAttribute,u),We.c.fromBufferAttribute(this.positionAttribute,p),n.set(0,0,0).addScaledVector(We.a,r).addScaledVector(We.b,o).addScaledVector(We.c,1-(r+o)),i!==void 0&&(this.normalAttribute!==void 0?(We.a.fromBufferAttribute(this.normalAttribute,c),We.b.fromBufferAttribute(this.normalAttribute,u),We.c.fromBufferAttribute(this.normalAttribute,p),i.set(0,0,0).addScaledVector(We.a,r).addScaledVector(We.b,o).addScaledVector(We.c,1-(r+o)).normalize()):We.getNormal(i)),s!==void 0&&this.colorAttribute!==void 0&&(We.a.fromBufferAttribute(this.colorAttribute,c),We.b.fromBufferAttribute(this.colorAttribute,u),We.c.fromBufferAttribute(this.colorAttribute,p),up.set(0,0,0).addScaledVector(We.a,r).addScaledVector(We.b,o).addScaledVector(We.c,1-(r+o)),s.r=up.x,s.g=up.y,s.b=up.z),a!==void 0&&this.uvAttribute!==void 0&&(dT.fromBufferAttribute(this.uvAttribute,c),pT.fromBufferAttribute(this.uvAttribute,u),mT.fromBufferAttribute(this.uvAttribute,p),a.set(0,0).addScaledVector(dT,r).addScaledVector(pT,o).addScaledVector(mT,1-(r+o))),this}};function vT(e,t=1e-4){t=Math.max(t,Number.EPSILON);let n={},i=e.getIndex(),s=e.getAttribute("position"),a=i?i.count:s.count,r=0,o=Object.keys(e.attributes),l=[],c=new Map,u=[],p=["getX","getY","getZ","getW"],f=t*.5,d=Math.log10(1/t),v=Math.pow(10,d),S=f*v;for(let h=0;h<a;h++){let m=i?i.getX(h):h,y="";for(let x=0,E=o.length;x<E;x++){let A=o[x],_=e.getAttribute(A),T=_.itemSize;for(let O=0;O<T;O++)y+=`${Math.trunc(_[p[O]](m)*v+S)},`}y in n?u.push(n[y]):(l.push(m),n[y]=r,u.push(r),r++)}let g=e.clone();for(let h in e.attributes)g.setAttribute(h,gT(e.attributes[h],l,c));for(let h in e.morphAttributes)g.morphAttributes[h]=e.morphAttributes[h].map(m=>gT(m,l,c));return g.setIndex(u),g}function gT(e,t,n=new Map){let i=e.isInterleavedBufferAttribute,s=i?e.data:e,a=i?s.stride:e.itemSize,r=i?n.get(s):void 0;if(r===void 0){let l=new s.array.constructor(t.length*a);for(let c=0;c<t.length;c++)for(let u=0;u<a;u++)l[c*a+u]=s.array[t[c]*a+u];r=i?new s.constructor(l,a,s.meshPerAttribute):new e.constructor(l,e.itemSize,e.normalized,e.meshPerAttribute),r.setUsage(s.usage),i&&n.set(s,r)}let o=i?new e.constructor(r,e.itemSize,e.offset,e.normalized):r;return o.name=e.name,i||(o.gpuType=e.gpuType),o}var Se=Wr(yu(),1),nL=".fcf-root{position:relative;overflow:hidden;width:100%;box-sizing:border-box;padding:72px clamp(20px,5vw,64px) 0;border-top:1px solid var(--color-border);background:var(--color-background);color:var(--color-foreground);font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased}.fcf-root *,.fcf-root *::before,.fcf-root *::after{box-sizing:border-box}.fcf-top{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,2fr);gap:48px}.fcf-name{margin:0;font-size:22px;line-height:1.2;font-weight:500;letter-spacing:-.02em}.fcf-tag{margin:8px 0 0;max-width:26ch;font-size:15px;line-height:1.5;color:var(--color-muted-foreground)}.fcf-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.fcf-ct{margin:0 0 14px;font-size:13px;line-height:1.2;color:var(--color-muted-foreground)}.fcf-list{margin:0;padding:0;list-style:none}.fcf-list li{margin:0;line-height:1.3}.fcf-list li+li{margin-top:10px}.fcf-link{position:relative;z-index:3;color:var(--color-foreground);text-decoration:none;font-size:15px;transition:color .2s ease}.fcf-link:hover{color:var(--color-muted-foreground)}.fcf-link:focus-visible,.fcf-again:focus-visible{outline:2px solid var(--color-primary);outline-offset:3px;border-radius:2px}.fcf-bottom{position:relative;z-index:3;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:12px 24px;margin-top:64px;padding-top:20px;border-top:1px solid var(--color-border);font-size:13px;line-height:1.3;color:var(--color-muted-foreground)}.fcf-legal{display:inline-flex;flex-wrap:wrap;align-items:baseline;gap:20px}.fcf-legal .fcf-link{font-size:13px;color:var(--color-muted-foreground)}.fcf-legal .fcf-link:hover{color:var(--color-foreground)}.fcf-again{margin:0;padding:0;border:0;background:none;font:inherit;line-height:inherit;color:var(--color-foreground);cursor:pointer;text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--color-border);transition:text-decoration-color .2s ease}.fcf-again:hover{text-decoration-color:currentColor}.fcf-word{position:relative;z-index:1;display:block;left:50%;width:max-content;margin:clamp(48px,7vw,110px) 0 0;padding:0 .065em .05em 0;transform:translateX(-50%);font-size:22vw;font-weight:400;letter-spacing:-.065em;line-height:.82;white-space:nowrap;color:var(--color-foreground);user-select:none;-webkit-user-select:none}.fcf-ch{display:inline-block;transform-origin:50% 0}.fcf-stage{position:absolute;left:0;right:0;top:0;bottom:0;z-index:2;pointer-events:none;opacity:0;transition:opacity .4s ease}.fcf-stage.fcf-ready{opacity:1}.fcf-canvas{position:absolute;inset:0;width:100%;height:100%;max-width:none;display:block}.fcf-haze{position:absolute;left:0;right:0;top:0;height:150px;z-index:2;pointer-events:none}.fcf-haze i{position:absolute;inset:0}.fcf-haze i:nth-child(1){-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);-webkit-mask-image:linear-gradient(#000 0%,#000 55%,transparent 100%);mask-image:linear-gradient(#000 0%,#000 55%,transparent 100%)}.fcf-haze i:nth-child(2){-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);-webkit-mask-image:linear-gradient(#000 0%,#000 30%,transparent 70%);mask-image:linear-gradient(#000 0%,#000 30%,transparent 70%)}.fcf-haze i:nth-child(3){-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);-webkit-mask-image:linear-gradient(#000 0%,transparent 45%);mask-image:linear-gradient(#000 0%,transparent 45%)}.fcf-haze::after{content:'';position:absolute;inset:0;background:linear-gradient(var(--color-background),transparent 38%)}.fcf-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}@media (hover:hover) and (pointer:fine){.fcf-root.fcf-over{cursor:grab}}.fcf-root.fcf-grab,.fcf-root.fcf-grab *{cursor:grabbing !important;user-select:none;-webkit-user-select:none}@media (max-width:760px){.fcf-top{grid-template-columns:minmax(0,1fr);gap:36px}.fcf-cols{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:32px}}@media (prefers-reduced-motion:reduce){.fcf-stage,.fcf-link,.fcf-again{transition:none}}",iL=[{title:"Product",links:[{label:"Overview",href:"#"},{label:"Pricing",href:"#"},{label:"Changelog",href:"#"},{label:"Roadmap",href:"#"}]},{title:"Company",links:[{label:"About",href:"#"},{label:"Careers",href:"#"},{label:"Press",href:"#"},{label:"Contact",href:"#"}]},{title:"Elsewhere",links:[{label:"Journal",href:"#"},{label:"Newsletter",href:"#"},{label:"Community",href:"#"},{label:"Press kit",href:"#"}]}],sL=[{label:"Privacy",href:"#"},{label:"Terms",href:"#"}],aL=[{shape:"cloud",colors:["#f0bc14","#ffdc64"],eyes:"dashes",size:1.08},{shape:"flower",colors:["#e26a9d","#ffbdd9"],eyes:"short",size:.86},{shape:"cube",colors:["#2e7ed6","#b3e0ff"],eyes:"pills",size:1.22},{shape:"triangle",colors:["#fc3b2f","#ffa89c"],eyes:"short",size:1.05},{shape:"bean",colors:["#32b763","#baf3ca"],eyes:"big",size:.96},{shape:"puff",colors:["#a88cf0","#e6dcff"],eyes:"pills",size:.95}];function rL(e){return Math.max(40,Math.min(150,e<640?e/8.8:e/9.4))}function oL(e){return 10+e*.16}function lL(e,t=e){return{x:0,y:-9999,vx:0,vy:0,a:0,va:0,r:e,wall:t,live:!1,held:!1,onFloor:!1}}function cL(e,t,n,i,s){let a=(t+.5+(s()-.5)*.6)/n;e.live=!0,e.held=!1,e.onFloor=!1,e.x=Math.min(i.w-e.wall,Math.max(e.wall,a*i.w)),e.y=i.h+e.r+40+s()*160,e.vx=(s()-.5)*140,e.vy=-60-s()*120,e.a=(s()-.5)*1.2,e.va=(s()-.5)*3}function ST(e,t){let n=t.w/(e.length+1);e.forEach((i,s)=>{i.live=!0,i.x=n*(s+1),i.y=t.floor+i.r,i.vx=i.vy=i.a=i.va=0,i.onFloor=!0})}function uL(e,t,n,i){let s=[],a=Math.max(0,Math.min(.9,t.bounce));for(let r=0;r<e.length;r++){let o=e[r];if(s[r]=0,!!o.live){if(o.held&&i){let l=Math.min(t.w-o.wall,Math.max(o.wall,i.x)),c=Math.min(t.h-o.r*.6,Math.max(t.floor+o.r,i.y));o.vx=(l-o.x)*18,o.vy=(c-o.y)*18,o.va+=(-o.vx*25e-5-o.va)*4*n}else o.vy-=t.gravity*n;if(o.x+=o.vx*n,o.y+=o.vy*n,o.a+=o.va*n,o.onFloor=!1,o.y-o.r<t.floor&&(o.y=t.floor+o.r,o.vy<-80&&(s[r]=Math.min(1,-o.vy/1400)),o.vy=-o.vy*a,Math.abs(o.vy)<60&&(o.vy=0),o.onFloor=!0,o.vx*=1-3*n,o.va+=(-o.vx/o.r-o.va)*Math.min(1,3*n)),o.x-o.wall<0&&(o.x=o.wall,o.vx=Math.abs(o.vx)*a),o.x+o.wall>t.w&&(o.x=t.w-o.wall,o.vx=-Math.abs(o.vx)*a),o.va*=1-.6*n,o.onFloor){let l=Math.atan2(Math.sin(o.a),Math.cos(o.a));o.va+=-l*38*n,o.va*=1-4*n}}}for(let r=0;r<e.length;r++)for(let o=r+1;o<e.length;o++){let l=e[r],c=e[o];if(!l.live||!c.live)continue;let u=c.x-l.x,p=c.y-l.y,f=Math.hypot(u,p),d=(l.r+c.r)*.92;if(f<=0||f>=d)continue;let v=u/f,S=p/f,g=(d-f)/2;l.x-=v*g,l.y-=S*g,c.x+=v*g,c.y+=S*g;let h=(c.vx-l.vx)*v+(c.vy-l.vy)*S;if(h<0){let m=-(1+a)*h/2;l.vx-=m*v,l.vy-=m*S,c.vx+=m*v,c.vy+=m*S;let y=(c.vx-l.vx)*-S+(c.vy-l.vy)*v;l.va+=y*.002,c.va-=y*.002}}for(let r of e)r.live&&(r.x-r.wall<0&&(r.x=r.wall),r.x+r.wall>t.w&&(r.x=t.w-r.wall),r.y-r.r<t.floor&&(r.y=t.floor+r.r,r.vy<0&&(r.vy=0)),r.held&&i&&r.y>t.h-r.r*.6&&(r.y=t.h-r.r*.6));return s}function MT(e,t,n){for(let i=e.length-1;i>=0;i--){let s=e[i];if(s.live&&Math.hypot(s.x-t,s.y-n)<s.r*.95)return i}return-1}function fL(e,t,n){let i=t>1?e/(t-1)*2-1:0;return{x:n*.14*i,y:n*.2*i*i,deg:n*13*i}}function bT(e,t,n){let i=(n-e)/Math.max(1,t);return 1-Math.min(1,Math.max(0,i))}var hL="attribute vec3 aRoot;attribute vec3 aNrm;attribute vec4 aHair;uniform float uTime,uWind,uJolt,uStroke;uniform vec3 uHand;varying float vS;varying float vTint;varying vec3 vN;void main(){float s=position.y;float s2=s*s;vec3 n=normalize(aNrm);vec3 ref=abs(n.y)<0.9?vec3(0.,1.,0.):vec3(1.,0.,0.);vec3 u=normalize(cross(n,ref));vec3 v=cross(n,u);float cs=cos(aHair.x),sn=sin(aHair.x);vec3 side=u*cs+v*sn;vec3 lean=v*cs-u*sn;float len=aHair.y;vec3 p=aRoot+side*position.x+n*s*len+lean*aHair.z*s2*len;float sway=0.7*sin(uTime*1.1+dot(aRoot,vec3(1.6,1.2,1.4)))+0.3*sin(uTime*1.7+dot(aRoot,vec3(-2.,2.5,.6)));vec3 wd=normalize(vec3(1.,0.,.45));wd-=n*dot(wd,n);p+=wd*(sway*uWind*s2*len*.55);p+=side*(sin(uTime*32.+aHair.w*40.)*uJolt*s2*len*.45);vec3 off=aRoot-uHand;float f=uStroke*smoothstep(.42,0.,length(off));vec3 tang=off-n*dot(off,n);tang=length(tang)>1e-4?normalize(tang):side;p+=tang*(f*s2*len*1.5)-n*(f*s*len*.35);vS=s;vTint=aHair.w;vN=normalize(mat3(modelMatrix)*n);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",dL="uniform vec3 uRoot,uMid,uTip,uSun;varying float vS;varying float vTint;varying vec3 vN;void main(){vec3 c=mix(uRoot,uMid,smoothstep(0.,.45,vS));c=mix(c,uTip,smoothstep(.5,1.,vS));c*=.94+vTint*.12;float lit=max(dot(normalize(vN),normalize(uSun)),0.)*.32+.8;c*=lit*mix(.86,1.,smoothstep(0.,.5,vS));gl_FragColor=vec4(c,1.);}",pL={pills:[.055,.11,0,.13],short:[.04,.06,0,.1],dashes:[.038,.13,1.2,.15],big:[.068,.11,0,.115]},mL={cloud:.05,flower:.05,cube:.05,triangle:-.16,bean:.02,puff:-.03},Hr=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)};function gL(e,t){let n={r:0,g:0,b:0};return new se(e).getRGB(n,Ln),new se().setRGB(n.r*(1-t),n.g*(1-t),n.b*(1-t),Ln)}function xu(e){let t=new nu(e,{depth:.3,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:6,curveSegments:24});return t.center(),vL(t)}function vL(e){e.deleteAttribute("normal"),e.deleteAttribute("uv");let t=vT(e,.001);return t.computeVertexNormals(),e.dispose(),t}function TT(e,t=1,n=1,i=180){let s=new ea;for(let a=0;a<=i;a++){let r=a/i*Math.PI*2,o=e(r),l=Math.cos(r+Math.PI/2)*o*t,c=Math.sin(r+Math.PI/2)*o*n;a?s.lineTo(l,c):s.moveTo(l,c)}return s}function _L(e){if(e==="cube")return new cp(1,1,1,8,.24);if(e==="cloud")return xu(TT(s=>.5+.055*Math.cos(5*s+.6)+.03*Math.cos(3*s+1.4)));if(e==="flower")return xu(TT(s=>.47+.15*Math.cos(5*s)));if(e==="puff"){let s=new ea;for(let a=0;a<=200;a++){let r=a/200*Math.PI*2,o=Math.min(1,Math.max(0,Math.sin(r)*1.6)),l=.46+.08*Math.cos(6*r+Math.PI)*o,c=Math.cos(r)*l*1.32,u=Math.sin(r)*l*.82;a?s.lineTo(c,u):s.moveTo(c,u)}return xu(s)}if(e==="bean"){let s=new ea,a=.64,r=.36;return s.moveTo(-a+r,-r),s.lineTo(a-r,-r*.92),s.absarc(a-r,0,r*.97,-Math.PI/2,Math.PI/2,!1),s.lineTo(-a+r,r),s.absarc(-a+r,0,r,Math.PI/2,Math.PI*3/2,!1),xu(s)}let t=[[0,.6],[-.66,-.46],[.66,-.46]],n=.16,i=new ea;return t.forEach((s,a)=>{let r=t[(a+2)%3],o=t[(a+1)%3],l=Math.hypot(r[0]-s[0],r[1]-s[1]),c=Math.hypot(o[0]-s[0],o[1]-s[1]),u=[s[0]+(r[0]-s[0])*n/l,s[1]+(r[1]-s[1])*n/l],p=[s[0]+(o[0]-s[0])*n/c,s[1]+(o[1]-s[1])*n/c];a?i.lineTo(u[0],u[1]):i.moveTo(u[0],u[1]),i.quadraticCurveTo(s[0],s[1],p[0],p[1])}),i.closePath(),xu(i)}function yL(e,t,n){let i=e.getAttribute("position"),s=new I,a=new Es(t,n,0),r=0;for(let o=0;o<i.count;o++)r=Math.max(r,Math.abs(s.fromBufferAttribute(i,o).applyEuler(a).x));return r}function xL(){let t=[],n=[];for(let i=0;i<=5;i++){let s=i/5,a=.019*Math.pow(1-s,.85)+8e-4;t.push(-a,s,0,a,s,0)}for(let i=0;i<5;i++){let s=i*2;n.push(s,s+1,s+2,s+1,s+3,s+2)}return{pos:t,idx:n}}function qv({wordmark:e="Tuftworks",name:t="Tuftworks",tagline:n="Soft little things that sit on your desk.",columns:i=iL,legal:s=sL,copyright:a="\xA9 2026 Tuftworks",critters:r=aL,gravity:o=2600,bounce:l=.32,wind:c=1,density:u=1,sound:p=!0,volume:f=.4,curve:d=!0,idleHops:v=!0,dropLabel:S="Drop them again",onDrop:g,onCritterClick:h,className:m,bare:y=!1,srText:x="Six fuzzy creatures sit along the bottom of the footer. Drag them around, or click one to make it hop."}){let E=yi.useRef(null),A=yi.useRef(null),_=yi.useRef(null),T=yi.useRef(null),O=yi.useRef(()=>{}),R=yi.useRef({onDrop:g,onCritterClick:h,sound:p,volume:f});R.current={onDrop:g,onCritterClick:h,sound:p,volume:f};let[U,k]=yi.useState(!1);return yi.useEffect(()=>{let C=E.current,G=_.current;if(!C||!G)return;let Y=window.matchMedia("(prefers-reduced-motion: reduce)").matches,P;try{P=new rp({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return}P.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),P.setClearColor(0,0),P.domElement.className="fcf-canvas",G.appendChild(P.domElement);let ot=new Hc,W=new hl(0,1,1,0,-2e3,2e3);W.position.z=1e3;let Z={w:1,h:1,floor:10,gravity:o,bounce:l},nt=100,Tt=()=>{let X=C.querySelector(".fcf-bottom"),z=A.current,tt=T.current;if(X){let rt=X.offsetTop+X.offsetHeight+6;G.style.top=rt+"px",tt&&(tt.style.top=rt+"px",tt.style.height=Math.max(36,(z?z.offsetTop:rt+150)-rt-4)+"px")}else tt&&z&&(tt.style.height=Math.max(36,z.offsetTop-4)+"px");Z.w=Math.max(1,G.clientWidth),Z.h=Math.max(1,G.clientHeight),P.setSize(Z.w,Z.h,!1),W.right=Z.w,W.top=Z.h,W.updateProjectionMatrix(),nt=rL(Z.w),Z.floor=oL(nt)};Tt();let Rt={value:0},j={value:Y?0:c},yt={value:new I(.4,1,.8)},At=(()=>{let X=document.createElement("canvas");X.width=X.height=64;let z=X.getContext("2d");if(z){let tt=z.createRadialGradient(32,32,2,32,32,32);tt.addColorStop(0,"rgba(20,20,30,0.34)"),tt.addColorStop(.5,"rgba(20,20,30,0.14)"),tt.addColorStop(1,"rgba(20,20,30,0)"),z.fillStyle=tt,z.fillRect(0,0,64,64)}return new Xc(X)})(),Bt=xL(),St=new Wa({color:16777215}),Ot=Math.round(1e4*Math.max(.2,u)*(Z.w<640?.6:1)),Qt=[],It=r.map((X,z)=>{let tt=Math.max(.5,Math.min(1.8,X.size??1)),rt=_L(X.shape);rt.computeBoundingBox();let Pt=rt.boundingBox?rt.boundingBox.max.z:.3,B=-.22+Hr(z*3.3)*.3,vt=yL(rt,.16,B)+.24,Ft=new Vn(rt,new Wa({color:new se(X.colors[0])})),[ft,ae,Fe,bn]=pL[X.eyes],ns=mL[X.shape],xi=ft+ae/2+.09,Gr=new fp(Ft).build(),aa=new Float32Array(Ot*3),ra=new Float32Array(Ot*3),jn=new Float32Array(Ot*4),Tn=new I,on=new I;for(let ti=0;ti<Ot;ti++){let b=ti*7.13+z*97;Gr.sample(Tn,on),on.normalize();let D=.15*(.86+Hr(b+3.1)*.28);if(on.z>.4&&Tn.z>Pt-.2){let H=Math.min(Math.hypot(Tn.x-bn,Tn.y-ns),Math.hypot(Tn.x+bn,Tn.y-ns));H<xi&&(D*=.08+.92*(H/xi)**2)}let q=on.z>.55?(.42+Hr(b+7.9)*.36)*Math.min(1,D/.12):(Hr(b+7.9)-.5)*.38;aa.set([Tn.x,Tn.y,Tn.z],ti*3),ra.set([on.x,on.y,on.z],ti*3),jn.set([Hr(b+5.3)*Math.PI*2,D,q,Hr(b+9.2)],ti*4)}let Si=new au;Si.setAttribute("position",new sn(Bt.pos,3)),Si.setIndex(Bt.idx),Si.setAttribute("aRoot",new Dr(aa,3)),Si.setAttribute("aNrm",new Dr(ra,3)),Si.setAttribute("aHair",new Dr(jn,4)),Si.instanceCount=Ot;let Xn={uJolt:{value:0},uStroke:{value:0},uHand:{value:new I(9,9,9)}},is=ti=>ti.clone().convertLinearToSRGB(),Cs=new Vn(Si,new Pi({vertexShader:hL,fragmentShader:dL,side:Bi,uniforms:{uTime:Rt,uWind:j,uSun:yt,uRoot:{value:is(gL(X.colors[0],.2))},uMid:{value:is(new se(X.colors[0]))},uTip:{value:is(new se(X.colors[1]))},...Xn}}));Cs.frustumCulled=!1;let $n=new Oi;$n.position.set(0,ns,Pt+.13);let dp=new Yc(ft,ae,6,16),Sl=[],Ml=[];for(let ti of[-1,1]){let b=new Oi;b.position.x=ti*bn;let D=new Vn(dp,St);D.rotation.z=-Fe,D.scale.z=.45,b.add(D),$n.add(b),Sl.push(b),Ml.push(D)}let Vr=new Oi;Vr.add(Ft,Cs,$n),Vr.rotation.set(.16,B,0);let kr=new Oi;kr.add(Vr),kr.scale.setScalar(nt*tt),ot.add(kr);let Xr=new Vn(new Or(1,1),new Wa({map:At,transparent:!0,depthWrite:!1}));return Xr.position.z=-900,Xr.visible=!1,ot.add(Xr),Qt.push(lL(nt*.68*tt,nt*vt*tt)),{shape:X.shape,reach:vt,outer:kr,inner:Vr,eyes:Sl,pupils:Ml,shadow:Xr,u:Xn,k:tt,yaw:B,spin:0,spinV:0,sq:0,sqV:0,jx:0,jy:0,jvx:0,jvy:0,blinkAt:1+Hr(z*5.5)*4,blink:-1,lastThud:0}}),Ht=null,ne=()=>{if(R.current.sound)try{Ht||(Ht=new AudioContext),Ht.state==="suspended"&&Ht.resume()}catch{Ht=null}},st=(X,z,tt,rt,Pt="sine")=>{if(!Ht||Ht.state!=="running"||!R.current.sound)return;let B=Ht.currentTime,vt=Ht.createOscillator(),Ft=Ht.createGain(),ft=Math.max(0,Math.min(1,R.current.volume))*rt;vt.type=Pt,vt.frequency.setValueAtTime(X,B),vt.frequency.exponentialRampToValueAtTime(Math.max(30,z),B+tt),Ft.gain.setValueAtTime(0,B),Ft.gain.linearRampToValueAtTime(ft,B+.008),Ft.gain.exponentialRampToValueAtTime(1e-4,B+tt),vt.connect(Ft).connect(Ht.destination),vt.start(B),vt.stop(B+tt+.02)},ht=[],ct=(X,z)=>{ht.push(window.setTimeout(z,X))},wt=()=>{if(ht.forEach(clearTimeout),ht.length=0,Y){ST(Qt,Z),R.current.onDrop?.();return}let X=performance.now();Qt.forEach((z,tt)=>{let rt=tt*260+Math.random()*120;if(!z.live){z.y=-9999,ct(rt,()=>gt(tt));return}ct(tt*70,()=>{de===tt&&F(),z.onFloor=!1,z.vy=1.25*Math.sqrt(2*Z.gravity*Math.max(0,Z.h-z.y+z.r*1.5+60)),z.vx+=(Math.random()-.5)*120,z.va+=(Math.random()-.5)*6,kt[tt]=X+520+rt})}),R.current.onDrop?.()},gt=X=>{kt[X]=0,cL(Qt[X],X,Qt.length,Z,Math.random);let z=It[X];z.spin=(Math.random()-.5)*2,z.spinV=(Math.random()<.5?-1:1)*(3+Math.random()*4),z.sq=z.sqV=0},kt=Qt.map(()=>0);O.current=wt;let Lt=!1,Kt=()=>{if(Lt)return;let X=C.getBoundingClientRect();(bT(X.top,X.height,window.innerHeight)<=.015||X.bottom<=window.innerHeight+2)&&(Lt=!0,ct(d&&!Y?260:0,wt))};window.addEventListener("scroll",Kt,{passive:!0}),window.addEventListener("resize",Kt);let qt=-1e4,jt=-1e4,L=0,Ae=0,te=0,de=-1,mt={x:0,y:0},Ne=!1,zt=X=>{let z=G.getBoundingClientRect();return{x:X.clientX-z.left,y:z.bottom-X.clientY}},Gt=X=>{let z=zt(X),tt=performance.now(),rt=Math.max(8,tt-te)/1e3;L=(z.x-qt)/rt,Ae=(z.y-jt)/rt,qt=z.x,jt=z.y,te=tt,(Math.abs(L)>4e3||Math.abs(Ae)>4e3)&&(L=Ae=0),de<0&&C.classList.toggle("fcf-over",MT(Qt,z.x,z.y)>=0)},w=()=>{qt=jt=-1e4,C.classList.remove("fcf-over")},M=X=>{Gt(X),Math.hypot(qt-mt.x,jt-mt.y)>6&&(Ne=!0)},F=()=>{window.removeEventListener("pointermove",M),window.removeEventListener("pointerup",F),window.removeEventListener("pointercancel",F),C.classList.remove("fcf-grab");let X=de;if(de=-1,X<0)return;let z=Qt[X];if(z.held=!1,!Ne)z.vy=950+Math.random()*250,z.vx+=(Math.random()-.5)*300,z.va+=(Math.random()-.5)*9,z.onFloor=!1,st(220,520,.12,.35),ct(90,()=>st(520,240,.18,.25)),R.current.onCritterClick?.(It[X].shape);else{let tt=Math.hypot(z.vx,z.vy),rt=2600;tt>rt&&(z.vx*=rt/tt,z.vy*=rt/tt)}},lt=X=>{if(Y||X.target.closest("a,button,input"))return;let z=zt(X),tt=MT(Qt,z.x,z.y);tt<0||(X.preventDefault(),ne(),st(520,980,.07,.35),de=tt,Qt[tt].held=!0,mt=z,Ne=!1,qt=z.x,jt=z.y,C.classList.add("fcf-grab"),window.addEventListener("pointermove",M),window.addEventListener("pointerup",F),window.addEventListener("pointercancel",F))};C.addEventListener("pointermove",Gt),C.addEventListener("pointerleave",w),C.addEventListener("pointerdown",lt);let it=new ResizeObserver(()=>{Tt(),Qt.forEach((X,z)=>{X.r=nt*.68*It[z].k,X.wall=nt*It[z].reach*It[z].k,X.x=Math.min(Z.w-X.wall,Math.max(X.wall,X.x)),X.live&&X.y-X.r<Z.floor&&(X.y=Z.floor+X.r)}),Y&&Lt&&ST(Qt,Z)});it.observe(G),it.observe(C);let ut=!1,dt=0,$=performance.now(),Q=0,pt=4,N=new I,et=X=>{if(dt=0,!ut)return;let z=Math.min(.033,(X-$)/1e3);if($=X,Q+=z,Rt.value=Q,!Y){let rt=de>=0?{x:qt,y:jt}:null;for(let Pt=0;Pt<3;Pt++)uL(Qt,Z,z/3,rt).forEach((vt,Ft)=>{if(vt<=0)return;let ft=It[Ft];ft.u.uJolt.value=vt,ft.sqV-=vt*9,ft.jvy-=vt*2.4;let ae=performance.now();vt>=.12&&ae-ft.lastThud>140&&(ft.lastThud=ae,st(150-ft.k*30,60,.16,.5*vt,"triangle"))});kt.forEach((Pt,B)=>{let vt=Qt[B];Pt<=0||!vt.live||(vt.y-vt.r*1.5>Z.h||X>Pt+400)&&(vt.live=!1,vt.y=-9999,vt.vx=vt.vy=0,kt[B]=-1,ct(Math.max(0,Pt-X),()=>gt(B)))})}let tt=qt>-1e3;if(Qt.forEach((rt,Pt)=>{let B=It[Pt];if(B.shadow.visible=rt.live,B.outer.visible=rt.live,!rt.live)return;if(!Y){de<0&&tt&&Math.hypot(rt.x-qt,rt.y-jt)<rt.r*1.05&&(rt.vx+=L*.06,Ae>0&&(rt.vy+=Ae*.05),rt.va-=L*6e-4,B.inner.worldToLocal(N.set(qt,jt,nt*.5)),B.u.uHand.value.copy(N),B.u.uStroke.value=Math.min(1,B.u.uStroke.value+.2)),B.u.uStroke.value*=Math.pow(.05,z),B.u.uJolt.value*=Math.pow(.03,z),B.blink<0&&Q>B.blinkAt&&(B.blink=0);let Fe=1;B.blink>=0&&(B.blink+=z/.15,Fe=1-Math.sin(Math.min(1,B.blink)*Math.PI)*.9,B.blink>=1&&(B.blink=-1,B.blinkAt=Q+2+Math.random()*4)),B.eyes.forEach(Xn=>Xn.scale.y=Fe);let bn=tt?qt-rt.x:0,ns=tt?jt-rt.y:0,xi=Math.hypot(bn,ns)||1,Gr=tt?Math.min(1,xi/220):0,aa=Math.cos(-rt.a),ra=Math.sin(-rt.a),jn=(bn/xi*aa-ns/xi*ra)*Gr,Tn=(bn/xi*ra+ns/xi*aa)*Gr;B.jvx+=(-B.jx*140-B.jvx*7-rt.vx*9e-4)*z,B.jvy+=(-B.jy*140-B.jvy*7-rt.vy*9e-4)*z,B.jx+=B.jvx*z,B.jy+=B.jvy*z;let on=.035;B.pupils.forEach(Xn=>{let is=jn*on+B.jx*on*3,Cs=Tn*on+B.jy*on*3,$n=Math.hypot(is,Cs);$n>on&&(is*=on/$n,Cs*=on/$n),Xn.position.x+=(is-Xn.position.x)*Math.min(1,z*14),Xn.position.y+=(Cs-Xn.position.y)*Math.min(1,z*14)}),B.inner.rotation.x=.16-Tn*.12,B.inner.rotation.y=B.yaw+B.spin+jn*.18,rt.onFloor||rt.y-rt.r<Z.floor+3?B.spinV+=(-B.spin*60-B.spinV*9)*z:B.spinV*=1-.3*z,B.spin+=B.spinV*z;let Si=rt.onFloor?0:Math.min(.14,Math.abs(rt.vy)/6e3);B.sqV+=((Si-B.sq)*220-B.sqV*11)*z,B.sq+=B.sqV*z}let vt=Y?1:1+Math.sin(Q*2+rt.r)*.015,Ft=vt*(1+B.sq),ft=(2-vt)*(1-B.sq*.55);B.outer.position.set(rt.x,rt.y-(1-Ft)*rt.r*.55,0),B.outer.rotation.z=rt.a,B.outer.scale.set(nt*B.k*ft,nt*B.k*Ft,nt*B.k);let ae=Math.max(0,rt.y-rt.r-Z.floor);B.shadow.position.set(rt.x,Z.floor-1,-900),B.shadow.scale.set(rt.r*2.1*(1-Math.min(.55,ae/500)),rt.r*.42,1),B.shadow.material.opacity=.9-Math.min(.75,ae/420)}),L*=.6,Ae*=.6,v&&!Y&&Q>pt){pt=Q+3.5+Math.random()*3;let rt=Qt.filter(B=>B.live&&B.onFloor&&!B.held),Pt=rt[Math.floor(Math.random()*rt.length)];Pt&&(Pt.vy=650+Math.random()*300,Pt.va+=(Math.random()-.5)*5)}P.render(ot,W),dt=requestAnimationFrame(et)},J=new IntersectionObserver(([X])=>{ut=X.isIntersecting,ut&&Kt(),ut&&!dt&&($=performance.now(),dt=requestAnimationFrame(et))},{threshold:[0,.2,.4]});return J.observe(C),k(!0),()=>{ht.forEach(clearTimeout),cancelAnimationFrame(dt),J.disconnect(),it.disconnect(),window.removeEventListener("scroll",Kt),window.removeEventListener("resize",Kt),C.removeEventListener("pointermove",Gt),C.removeEventListener("pointerleave",w),C.removeEventListener("pointerdown",lt),window.removeEventListener("pointermove",M),window.removeEventListener("pointerup",F),window.removeEventListener("pointercancel",F),C.classList.remove("fcf-over","fcf-grab"),ot.traverse(X=>{let z=X;z.geometry?.dispose();let tt=z.material;Array.isArray(tt)?tt.forEach(rt=>rt.dispose()):tt?.dispose()}),At.dispose(),P.dispose(),P.forceContextLoss(),P.domElement.remove(),Ht&&Ht.close(),k(!1)}},[r,o,l,c,u,v,d]),yi.useEffect(()=>{let C=A.current,G=E.current;if(!C||!G)return;let Y=()=>{C.style.fontSize="100px";let W=C.scrollWidth;W>0&&(C.style.fontSize=Math.max(40,100*G.clientWidth*.965/W)+"px")};Y();let P=new ResizeObserver(Y);P.observe(G);let ot=!0;return document.fonts?.ready.then(()=>{ot&&Y()}).catch(()=>{}),()=>{ot=!1,P.disconnect()}},[e]),yi.useEffect(()=>{let C=A.current,G=E.current;if(!C||!G||!d||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let Y=Array.from(C.querySelectorAll(".fcf-ch")),P=1,ot=0,W=()=>{let Rt=G.getBoundingClientRect();return bT(Rt.top,Rt.height,window.innerHeight)},Z=Rt=>{Y.forEach((j,yt)=>{let At=fL(yt,Y.length,Rt);j.style.transform=Rt<.001?"":"translate("+At.x.toFixed(4)+"em,"+At.y.toFixed(4)+"em) rotate("+At.deg.toFixed(2)+"deg)"})},nt=()=>{ot=0;let Rt=W();P+=(Rt-P)*.14,Math.abs(Rt-P)<.001&&(P=Rt),Z(P),P!==Rt&&(ot=requestAnimationFrame(nt))},Tt=()=>{ot||(ot=requestAnimationFrame(nt))};return P=W(),Z(P),window.addEventListener("scroll",Tt,{passive:!0}),window.addEventListener("resize",Tt),()=>{cancelAnimationFrame(ot),window.removeEventListener("scroll",Tt),window.removeEventListener("resize",Tt),Y.forEach(Rt=>Rt.style.transform="")}},[e,d]),(0,Se.jsxs)(y?"div":"footer",{ref:E,className:"fcf-root"+(m?" "+m:""),children:[(0,Se.jsx)("style",{children:nL}),y?null:(0,Se.jsxs)(Se.Fragment,{children:[(0,Se.jsxs)("div",{className:"fcf-top",children:[(0,Se.jsxs)("div",{children:[(0,Se.jsx)("p",{className:"fcf-name",children:t}),(0,Se.jsx)("p",{className:"fcf-tag",children:n})]}),(0,Se.jsx)("nav",{className:"fcf-cols","aria-label":"Footer",children:i.map(C=>(0,Se.jsxs)("div",{children:[(0,Se.jsx)("p",{className:"fcf-ct",children:C.title}),(0,Se.jsx)("ul",{className:"fcf-list",children:C.links.map(G=>(0,Se.jsx)("li",{children:(0,Se.jsx)("a",{className:"fcf-link",href:G.href,children:G.label})},G.label))})]},C.title))})]}),(0,Se.jsxs)("div",{className:"fcf-bottom",children:[(0,Se.jsx)("span",{children:a}),(0,Se.jsxs)("span",{className:"fcf-legal",children:[s.map(C=>(0,Se.jsx)("a",{className:"fcf-link",href:C.href,children:C.label},C.label)),S?(0,Se.jsx)("button",{type:"button",className:"fcf-again",onClick:()=>O.current(),children:S}):null]})]})]}),(0,Se.jsx)("div",{ref:A,className:"fcf-word","aria-label":e,role:"img",children:Array.from(e).map((C,G)=>(0,Se.jsx)("span",{className:"fcf-ch","aria-hidden":"true",children:C},G))}),(0,Se.jsx)("div",{ref:_,className:"fcf-stage"+(U?" fcf-ready":""),"aria-hidden":"true"}),(0,Se.jsxs)("div",{ref:T,className:"fcf-haze","aria-hidden":"true",children:[(0,Se.jsx)("i",{}),(0,Se.jsx)("i",{}),(0,Se.jsx)("i",{})]}),(0,Se.jsx)("p",{className:"fcf-sr",children:x})]})}var wT=Wr(yu(),1),SL=[{shape:"cloud",colors:["#e9a23b","#ffd9a8"],eyes:"dashes",size:1.08},{shape:"flower",colors:["#e8559a","#ffbdd9"],eyes:"short",size:.9},{shape:"cube",colors:["#8a3a68","#d99ac0"],eyes:"pills",size:1.18},{shape:"triangle",colors:["#e0533d","#ffb09c"],eyes:"short",size:1.05},{shape:"bean",colors:["#6f9a6a","#cfe6c4"],eyes:"big",size:.96},{shape:"puff",colors:["#d9c3a5","#fff4e4"],eyes:"pills",size:.95}],ET=document.getElementById("critterMount");ET&&(0,AT.createRoot)(ET).render((0,wT.jsx)(qv,{bare:!0,className:"footer-fuzzy",wordmark:"Saf\xA0Hobi",critters:SL,srText:"Footer'\u0131n alt\u0131nda alt\u0131 t\xFCyl\xFC yarat\u0131k duruyor. S\xFCr\xFCkleyebilir ya da z\u0131platmak i\xE7in t\u0131klayabilirsiniz."}));})();
/*! Bundled license information:

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
